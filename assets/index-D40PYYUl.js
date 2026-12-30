(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="186",Hh=0,rf=1,Gh=2,zo=1,Wh=2,gs=3,tr=0,tn=1,At=2,wn=0,Gr=1,Si=2,sf=3,of=4,Xh=5,Nr=100,qh=101,Yh=102,$h=103,Zh=104,Kh=200,Jh=201,Qh=202,jh=203,wu=204,Eu=205,ed=206,td=207,nd=208,id=209,rd=210,sd=211,od=212,ad=213,ld=214,ll=0,cl=1,fl=2,Ps=3,ul=4,hl=5,dl=6,pl=7,uc=0,cd=1,fd=2,Qn=0,hc=1,dc=2,pc=3,mc=4,gc=5,sa=6,vc=7,Tu=300,nr=301,Zr=302,Bo=303,Sa=304,oa=306,Zo=1e3,zn=1001,ml=1002,Bt=1003,ud=1004,ro=1005,Rt=1006,ba=1007,zi=1008,mn=1009,Au=1010,Cu=1011,Ls=1012,xc=1013,jn=1014,gn=1015,Vt=1016,_c=1017,yc=1018,Is=1020,Ru=35902,Pu=35899,Lu=1021,Iu=1022,bn=1023,bi=1026,Qi=1027,aa=1028,Mc=1029,ir=1030,Sc=1031,bc=1033,ko=33776,Vo=33777,Ho=33778,Go=33779,gl=35840,vl=35841,xl=35842,_l=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ko=37490,El=37491,Tl=37808,Al=37809,Cl=37810,Rl=37811,Pl=37812,Ll=37813,Il=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,zl=37820,Bl=37821,kl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Jo=36285,Xl=36286,hd=3200,Qo=0,dd=1,gi="",an="srgb",Ds="srgb-linear",jo="linear",vt="srgb",wa=7680,pd=519,md=512,gd=513,vd=514,la=515,xd=516,_d=517,wc=518,yd=519,Md=35044,af=35048,lf="300 es",Kn=2e3,Ns=2001;function Sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){const i=Us("canvas");return i.style.display="block",i}const cf={};function ff(...i){const e="THREE."+i.shift();console.log(e,...i)}function Du(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Du(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Du(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wr(...i){const e=i.join(" ");e in cf||(cf[e]=!0,qe(...i))}function wd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ed={[ll]:cl,[fl]:dl,[ul]:pl,[Ps]:hl,[cl]:ll,[dl]:fl,[pl]:ul,[hl]:Ps};class cr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uf=1234567;const Ms=Math.PI/180,Fs=180/Math.PI;function fr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ec(i,e){return(i%e+e)%e}function Td(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ad(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Cd(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(Ec(i,e*2)-e)}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Id(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dd(i,e){return i+Math.random()*(e-i)}function Nd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fd(i){return i*Ms}function Od(i){return i*Fs}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),f=o((e+n)/2),h=s((e-n)/2),p=o((e-n)/2),u=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*f,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*f,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const _t={DEG2RAD:Ms,RAD2DEG:Fs,generateUUID:fr,clamp:je,euclideanModulo:Ec,mapLinear:Td,inverseLerp:Ad,lerp:Ss,damp:Cd,pingpong:Rd,smoothstep:Pd,smootherstep:Ld,randInt:Id,randFloat:Dd,randFloatSpread:Nd,seededRandom:Ud,degToRad:Fd,radToDeg:Od,isPowerOfTwo:zd,ceilPowerOfTwo:Bd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Vd,normalize:sn,denormalize:Ur},Hc=class Hc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;let oe=Hc;class Ei{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],f=n[r+2],h=n[r+3],p=s[o+0],u=s[o+1],g=s[o+2],v=s[o+3];if(h!==v||l!==p||c!==u||f!==g){let m=l*p+c*u+f*g+h*v;m<0&&(p=-p,u=-u,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){const M=Math.acos(m),b=Math.sin(M);d=Math.sin(d*M)/b,a=Math.sin(a*M)/b,l=l*d+p*a,c=c*d+u*a,f=f*d+g*a,h=h*d+v*a}else{l=l*d+p*a,c=c*d+u*a,f=f*d+g*a,h=h*d+v*a;const M=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=M,c*=M,f*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],f=n[r+3],h=s[o],p=s[o+1],u=s[o+2],g=s[o+3];return e[t]=a*g+f*h+l*u-c*p,e[t+1]=l*g+f*p+c*h-a*u,e[t+2]=c*g+f*u+a*p-l*h,e[t+3]=f*g-a*h-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(r/2),h=a(s/2),p=l(n/2),u=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*f*h+c*u*g,this._y=c*u*h-p*f*g,this._z=c*f*g+p*u*h,this._w=c*f*h-p*u*g;break;case"YXZ":this._x=p*f*h+c*u*g,this._y=c*u*h-p*f*g,this._z=c*f*g-p*u*h,this._w=c*f*h+p*u*g;break;case"ZXY":this._x=p*f*h-c*u*g,this._y=c*u*h+p*f*g,this._z=c*f*g+p*u*h,this._w=c*f*h-p*u*g;break;case"ZYX":this._x=p*f*h-c*u*g,this._y=c*u*h+p*f*g,this._z=c*f*g-p*u*h,this._w=c*f*h+p*u*g;break;case"YZX":this._x=p*f*h+c*u*g,this._y=c*u*h+p*f*g,this._z=c*f*g-p*u*h,this._w=c*f*h-p*u*g;break;case"XZY":this._x=p*f*h-c*u*g,this._y=c*u*h-p*f*g,this._z=c*f*g+p*u*h,this._w=c*f*h+p*u*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],p=n+a+h;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(f-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(n>a&&n>h){const u=2*Math.sqrt(1+n-a-h);this._w=(f-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>h){const u=2*Math.sqrt(1+a-n-h);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+h-n-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-r*a,this._w=o*f-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gc=class Gc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),f=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*f,this.y=n+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gc.prototype.isVector3=!0;let k=Gc;const Ea=new k,hf=new Ei,Wc=class Wc{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],p=n[2],u=n[5],g=n[8],v=r[0],m=r[3],d=r[6],M=r[1],b=r[4],x=r[7],y=r[2],S=r[5],E=r[8];return s[0]=o*v+a*M+l*y,s[3]=o*m+a*b+l*S,s[6]=o*d+a*x+l*E,s[1]=c*v+f*M+h*y,s[4]=c*m+f*b+h*S,s[7]=c*d+f*x+h*E,s[2]=p*v+u*M+g*y,s[5]=p*m+u*b+g*S,s[8]=p*d+u*x+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*s*f+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,p=a*l-f*s,u=c*s-o*l,g=t*h+n*p+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-f*n)*v,e[2]=(a*n-r*o)*v,e[3]=p*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;let $e=Wc;const Ta=new $e,df=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){const i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const st=Hd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vr;class Gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Us("canvas")),vr.width=e.width,vr.height=e.height;const r=vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class Tc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Aa(r[o].image)):s.push(Aa(r[o]))}else s=Aa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let Xd=0;const Ca=new k;class qt extends cr{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=zn,r=zn,s=Rt,o=zi,a=bn,l=mn,c=qt.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=fr(),this.name="",this.source=new Tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Tu;qt.DEFAULT_ANISOTROPY=1;const Xc=class Xc{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],u=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,x=(u+1)/2,y=(d+1)/2,S=(f+p)/4,E=(h+v)/4,_=(g+m)/4;return b>x&&b>y?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=S/n,s=E/n):x>y?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=S/r,s=_/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=_/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-f)*(p-f));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(p-f)/M,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;let Pt=Xc;class qd extends cr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new qt(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Tc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nu extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ra=class ra{constructor(e,t,n,r,s,o,a,l,c,f,h,p,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,f,h,p,u,g,v,m)}set(e,t,n,r,s,o,a,l,c,f,h,p,u,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=p,d[3]=u,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ra().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=o*f,u=o*h,g=a*f,v=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=u+g*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){const p=l*f,u=l*h,g=c*f,v=c*h;t[0]=p+v*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=u*a-g,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){const p=l*f,u=l*h,g=c*f,v=c*h;t[0]=p-v*a,t[4]=-o*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*f,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const p=o*f,u=o*h,g=a*f,v=a*h;t[0]=l*f,t[4]=g*c-u,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=v-p*h,t[8]=g*h+u,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=u*h+g,t[10]=p-v*h}else if(e.order==="XZY"){const p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=p*h+v,t[5]=o*f,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*f,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Zd)}lookAt(e,t,n){const r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Pi.crossVectors(n,fn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Pi.crossVectors(n,fn)),Pi.normalize(),so.crossVectors(fn,Pi),r[0]=Pi.x,r[4]=so.x,r[8]=fn.x,r[1]=Pi.y,r[5]=so.y,r[9]=fn.y,r[2]=Pi.z,r[6]=so.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],p=n[9],u=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],b=n[7],x=n[11],y=n[15],S=r[0],E=r[4],_=r[8],w=r[12],T=r[1],A=r[5],L=r[9],R=r[13],P=r[2],D=r[6],U=r[10],O=r[14],X=r[3],N=r[7],F=r[11],B=r[15];return s[0]=o*S+a*T+l*P+c*X,s[4]=o*E+a*A+l*D+c*N,s[8]=o*_+a*L+l*U+c*F,s[12]=o*w+a*R+l*O+c*B,s[1]=f*S+h*T+p*P+u*X,s[5]=f*E+h*A+p*D+u*N,s[9]=f*_+h*L+p*U+u*F,s[13]=f*w+h*R+p*O+u*B,s[2]=g*S+v*T+m*P+d*X,s[6]=g*E+v*A+m*D+d*N,s[10]=g*_+v*L+m*U+d*F,s[14]=g*w+v*R+m*O+d*B,s[3]=M*S+b*T+x*P+y*X,s[7]=M*E+b*A+x*D+y*N,s[11]=M*_+b*L+x*U+y*F,s[15]=M*w+b*R+x*O+y*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],p=e[10],u=e[14],g=e[3],v=e[7],m=e[11],d=e[15],M=l*u-c*p,b=a*u-c*h,x=a*p-l*h,y=o*u-c*f,S=o*p-l*f,E=o*h-a*f;return t*(v*M-m*b+d*x)-n*(g*M-m*y+d*S)+r*(g*b-v*y+d*E)-s*(g*x-v*S+m*E)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],p=e[10],u=e[11],g=e[12],v=e[13],m=e[14],d=e[15],M=t*a-n*o,b=t*l-r*o,x=t*c-s*o,y=n*l-r*a,S=n*c-s*a,E=r*c-s*l,_=f*v-h*g,w=f*m-p*g,T=f*d-u*g,A=h*m-p*v,L=h*d-u*v,R=p*d-u*m,P=M*R-b*L+x*A+y*T-S*w+E*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=(a*R-l*L+c*A)*D,e[1]=(r*L-n*R-s*A)*D,e[2]=(v*E-m*S+d*y)*D,e[3]=(p*S-h*E-u*y)*D,e[4]=(l*T-o*R-c*w)*D,e[5]=(t*R-r*T+s*w)*D,e[6]=(m*x-g*E-d*b)*D,e[7]=(f*E-p*x+u*b)*D,e[8]=(o*L-a*T+c*_)*D,e[9]=(n*T-t*L-s*_)*D,e[10]=(g*S-v*x+d*M)*D,e[11]=(h*x-f*S-u*M)*D,e[12]=(a*w-o*A-l*_)*D,e[13]=(t*A-n*w+r*_)*D,e[14]=(v*b-g*y-m*M)*D,e[15]=(f*y-h*b+p*M)*D,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+n,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,p=s*c,u=s*f,g=s*h,v=o*f,m=o*h,d=a*h,M=l*c,b=l*f,x=l*h,y=n.x,S=n.y,E=n.z;return r[0]=(1-(v+d))*y,r[1]=(u+x)*y,r[2]=(g-b)*y,r[3]=0,r[4]=(u-x)*S,r[5]=(1-(p+d))*S,r[6]=(m+M)*S,r[7]=0,r[8]=(g+b)*E,r[9]=(m-M)*E,r[10]=(1-(p+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(r[0],r[1],r[2]).length();const a=xr.set(r[4],r[5],r[6]).length(),l=xr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Cn.copy(this);const c=1/o,f=1/a,h=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Kn,l=!1){const c=this.elements,f=2*s/(t-e),h=2*s/(n-r),p=(t+e)/(t-e),u=(n+r)/(n-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Kn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ns)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Kn,l=!1){const c=this.elements,f=2/(t-e),h=2/(n-r),p=-(t+e)/(t-e),u=-(n+r)/(n-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Kn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ns)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ra.prototype.isMatrix4=!0;let Ke=ra;const xr=new k,Cn=new Ke,$d=new k(0,0,0),Zd=new k(1,1,1),Pi=new k,so=new k,fn=new k,mf=new Ke,gf=new Ei;class ei{constructor(e=0,t=0,n=0,r=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,u),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Uu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const vf=new k,_r=new Ei,ri=new Ke,oo=new k,rs=new k,Jd=new k,Qd=new Ei,xf=new k(1,0,0),_f=new k(0,1,0),yf=new k(0,0,1),Mf={type:"added"},jd={type:"removed"},yr={type:"childadded",child:null},Ra={type:"childremoved",child:null};class Nt extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new k,t=new ei,n=new Ei,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new $e}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(rs,oo,this.up):ri.lookAt(oo,rs,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(ri),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),yr.child=e,this.dispatchEvent(yr),yr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new k(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bn extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ep={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=f.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ao={h:0,s:0,l:0};function La(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Ec(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=La(o,s,e+1/3),this.g=La(o,s,e),this.b=La(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return st.workingToColorSpace(Kt.copy(this),e),Math.round(je(Kt.r*255,0,255))*65536+Math.round(je(Kt.g*255,0,255))*256+Math.round(je(Kt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Kt.copy(this),t);const n=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=an){st.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,r=Kt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ao);const n=Ss(Li.h,ao.h,t),r=Ss(Li.s,ao.s,t),s=Ss(Li.l,ao.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Le;Le.NAMES=Fu;class Ac extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new k,si=new k,Ia=new k,oi=new k,Mr=new k,Sr=new k,Sf=new k,Da=new k,Na=new k,Ua=new k,Fa=new Pt,Oa=new Pt,za=new Pt;class Un{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),si.subVectors(n,t),Ia.subVectors(e,t);const o=Rn.dot(Rn),a=Rn.dot(si),l=Rn.dot(Ia),c=si.dot(si),f=si.dot(Ia),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const p=1/h,u=(c*l-a*f)*p,g=(o*f-a*l)*p;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Fa.setScalar(0),Oa.setScalar(0),za.setScalar(0),Fa.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,n),za.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fa,s.x),o.addScaledVector(Oa,s.y),o.addScaledVector(za,s.z),o}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),si.subVectors(e,t),Rn.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Rn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Mr.subVectors(r,n),Sr.subVectors(s,n),Da.subVectors(e,n);const l=Mr.dot(Da),c=Sr.dot(Da);if(l<=0&&c<=0)return t.copy(n);Na.subVectors(e,r);const f=Mr.dot(Na),h=Sr.dot(Na);if(f>=0&&h<=f)return t.copy(r);const p=l*h-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Mr,o);Ua.subVectors(e,s);const u=Mr.dot(Ua),g=Sr.dot(Ua);if(g>=0&&u<=g)return t.copy(s);const v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Sr,a);const m=f*g-u*h;if(m<=0&&h-f>=0&&u-g>=0)return Sf.subVectors(s,r),a=(h-f)/(h-f+(u-g)),t.copy(r).addScaledVector(Sf,a);const d=1/(m+v+p);return o=v*d,a=p*d,t.copy(n).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ur{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),co.subVectors(this.max,ss),br.subVectors(e.a,ss),wr.subVectors(e.b,ss),Er.subVectors(e.c,ss),Ii.subVectors(wr,br),Di.subVectors(Er,wr),Wi.subVectors(br,Er);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Wi.z,Wi.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Wi.z,0,-Wi.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Wi.y,Wi.x,0];return!Ba(t,br,wr,Er,co)||(t=[1,0,0,0,1,0,0,0,1],!Ba(t,br,wr,Er,co))?!1:(fo.crossVectors(Ii,Di),t=[fo.x,fo.y,fo.z],Ba(t,br,wr,Er,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ai=[new k,new k,new k,new k,new k,new k,new k,new k],Pn=new k,lo=new ur,br=new k,wr=new k,Er=new k,Ii=new k,Di=new k,Wi=new k,ss=new k,co=new k,fo=new k,Xi=new k;function Ba(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xi.fromArray(i,s);const a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),f=n.dot(Xi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const vi=tp();function tp(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function np(i){Math.abs(i)>65504&&qe("DataUtils.toHalfFloat(): Value out of range."),i=je(i,-65504,65504),vi.floatView[0]=i;const e=vi.uint32View[0],t=e>>23&511;return vi.baseTable[t]+((e&8388607)>>vi.shiftTable[t])}function ip(i){const e=i>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[e]+(i&1023)]+vi.exponentTable[e],vi.floatView[0]}class Br{static toHalfFloat(e){return np(e)}static fromHalfFloat(e){return ip(e)}}const Ot=new k,uo=new oe;let rp=0;class ln extends cr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ou extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zu extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ue extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}const sp=new ur,os=new k,ka=new k;class wi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ka)),this.expandByPoint(os.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let op=0;const _n=new Ke,Va=new Nt,Tr=new k,un=new ur,as=new ur,Wt=new k;class ht extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?zu:Ou)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(un.min,as.min),un.expandByPoint(Wt),Wt.addVectors(un.max,as.max),un.expandByPoint(Wt)):(un.expandByPoint(as.min),un.expandByPoint(as.max))}un.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Wt.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),Wt.add(Tr)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new k,l[_]=new k;const c=new k,f=new k,h=new k,p=new oe,u=new oe,g=new oe,v=new k,m=new k;function d(_,w,T){c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),p.fromBufferAttribute(s,_),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,T),f.sub(c),h.sub(c),u.sub(p),g.sub(p);const A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(A),m.copy(h).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(A),a[_].add(v),a[w].add(v),a[T].add(v),l[_].add(m),l[w].add(m),l[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,w=M.length;_<w;++_){const T=M[_],A=T.start,L=T.count;for(let R=A,P=A+L;R<P;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const b=new k,x=new k,y=new k,S=new k;function E(_){y.fromBufferAttribute(r,_),S.copy(y);const w=a[_];b.copy(w),b.sub(y.multiplyScalar(y.dot(w))).normalize(),x.crossVectors(S,w);const A=x.dot(l[_])<0?-1:1;o.setXYZW(_,b.x,b.y,b.z,A)}for(let _=0,w=M.length;_<w;++_){const T=M[_],A=T.start,L=T.count;for(let R=A,P=A+L;R<P;R+=3)E(e.getX(R+0)),E(e.getX(R+1)),E(e.getX(R+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,f=new k,h=new k;if(e)for(let p=0,u=e.count;p<u;p+=3){const g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,p=new c.constructor(l.length*f);let u=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*f;for(let d=0;d<f;d++)p[g++]=c[u++]}return new ln(p,f,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const p=c[f],u=e(p,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,p=c.length;h<p;h++){const u=c[h];f.push(u.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let p=0,u=h.length;p<u;p++)f.push(h[p].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ha=new k,ap=new k,lp=new $e;class Oi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ha.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Ha),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lp.getNormalMatrix(e),r=this.coplanarPoint(Ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cp=0;class hr extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Gr,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const li=new k,Ga=new k,ho=new k,po=new k;class Bu{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ga.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Ga);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=po.dot(this.direction),l=-po.dot(ho),c=po.lengthSq(),f=Math.abs(1-o*o);let h,p,u,g;if(f>0)if(h=o*l-a,p=o*a-l,g=s*f,h>=0)if(p>=-g)if(p<=g){const v=1/f;h*=v,p*=v,u=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=s,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ga).addScaledVector(ho,p),u}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);const n=li.dot(this.direction),r=li.dot(li)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),f>=0?(s=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(s=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=e.x-o.x,p=e.y-o.y,u=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,d=n.x-o.x,M=n.y-o.y,b=n.z-o.z,x=Math.abs(l),y=Math.abs(c),S=Math.abs(f);let E,_,w,T,A,L,R,P,D,U,O,X;if(x>=y&&x>=S?(w=l,L=h,D=g,X=d,l>=0?(E=c,_=f,T=p,A=u,R=v,P=m,U=M,O=b):(E=f,_=c,T=u,A=p,R=m,P=v,U=b,O=M)):y>=S?(w=c,L=p,D=v,X=M,c>=0?(E=f,_=l,T=u,A=h,R=m,P=g,U=b,O=d):(E=l,_=f,T=h,A=u,R=g,P=m,U=d,O=b)):(w=f,L=u,D=m,X=b,f>=0?(E=l,_=c,T=h,A=p,R=g,P=v,U=d,O=M):(E=c,_=l,T=p,A=h,R=v,P=g,U=M,O=d)),w===0)return null;const N=E/w,F=_/w,B=1/w,$=T-N*L,Q=A-F*L,le=R-N*D,xe=P-F*D,me=U-N*X,H=O-F*X,q=me*xe-H*le,ee=$*H-Q*me,ye=le*Q-xe*$;if(r){if(q<0||ee<0||ye<0)return null}else if((q<0||ee<0||ye<0)&&(q>0||ee>0||ye>0))return null;const ge=q+ee+ye;if(ge===0)return null;const Ie=B*(q*L+ee*D+ye*X);return(ge>0?Ie<0:Ie>0)?null:this.at(Ie/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ks extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bf=new Ke,qi=new Bu,mo=new wi,wf=new k,go=new k,vo=new k,xo=new k,Wa=new k,_o=new k,Ef=new k,yo=new k;class Tt extends Nt{constructor(e=new ht,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Wa.fromBufferAttribute(h,e),o?_o.addScaledVector(Wa,f):_o.addScaledVector(Wa.sub(t),f))}t.add(_o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(mo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(mo,wf)===null||qi.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(bf.copy(s).invert(),qi.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,p=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],M=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,y=b;x<y;x+=3){const S=a.getX(x),E=a.getX(x+1),_=a.getX(x+2);r=Mo(this,d,e,n,c,f,h,S,E,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){const M=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);r=Mo(this,o,e,n,c,f,h,M,b,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],M=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,y=b;x<y;x+=3){const S=x,E=x+1,_=x+2;r=Mo(this,d,e,n,c,f,h,S,E,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){const M=m,b=m+1,x=m+2;r=Mo(this,o,e,n,c,f,h,M,b,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function fp(i,e,t,n,r,s,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===tr,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,go),i.getVertexPosition(l,vo),i.getVertexPosition(c,xo);const f=fp(i,e,t,n,go,vo,xo,Ef);if(f){const h=new k;Un.getBarycoord(Ef,go,vo,xo,h),r&&(f.uv=Un.getInterpolatedAttribute(r,a,l,c,h,new oe)),s&&(f.uv1=Un.getInterpolatedAttribute(s,a,l,c,h,new oe)),o&&(f.normal=Un.getInterpolatedAttribute(o,a,l,c,h,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new k,materialIndex:0};Un.getNormal(go,vo,xo,p.normal),f.face=p,f.barycoord=h}return f}class Os extends qt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Bt,f=Bt,h,p){super(null,o,a,l,c,f,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ea extends ln{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ar=new Ke,Tf=new Ke,So=[],Af=new ur,up=new Ke,ls=new Tt,cs=new wi;class Ti extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,up)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Af.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),cs.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),Tf.multiplyMatrices(n,Ar),ls.matrixWorld=Tf,ls.raycast(e,So);for(let o=0,a=So.length;o<a;o++){const l=So[o];l.instanceId=s,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(r*this.count),r,this.count,aa,gn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yi=new wi,hp=new oe(.5,.5),bo=new k;class ca{constructor(e=new Oi,t=new Oi,n=new Oi,r=new Oi,s=new Oi,o=new Oi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],p=s[6],u=s[7],g=s[8],v=s[9],m=s[10],d=s[11],M=s[12],b=s[13],x=s[14],y=s[15];if(r[0].setComponents(c-o,u-f,d-g,y-M).normalize(),r[1].setComponents(c+o,u+f,d+g,y+M).normalize(),r[2].setComponents(c+a,u+h,d+v,y+b).normalize(),r[3].setComponents(c-a,u-h,d-v,y-b).normalize(),n)r[4].setComponents(l,p,m,x).normalize(),r[5].setComponents(c-l,u-p,d-m,y-x).normalize();else if(r[4].setComponents(c-l,u-p,d-m,y-x).normalize(),t===Kn)r[5].setComponents(c+l,u+p,d+m,y+x).normalize();else if(t===Ns)r[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=hp.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dp extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cf=new Ke,ql=new Bu,wo=new wi,Eo=new k;class Cc extends Nt{constructor(e=new ht,t=new dp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),wo.radius+=s,e.ray.intersectsSphere(wo)===!1)return;Cf.copy(r).invert(),ql.copy(e.ray).applyMatrix4(Cf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=p,v=u;g<v;g++){const m=c.getX(g);Eo.fromBufferAttribute(h,m),Rf(Eo,m,l,r,e,t,this)}}else{const p=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let g=p,v=u;g<v;g++)Eo.fromBufferAttribute(h,g),Rf(Eo,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rf(i,e,t,n,r,s,o){const a=ql.distanceSqToPoint(i);if(a<t){const l=new k;ql.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class pp extends qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}}class ku extends qt{constructor(e=[],t=nr,n,r,s,o,a,l,c,f){super(e,t,n,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mp extends qt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rr extends qt{constructor(e,t,n=jn,r,s,o,a=Bt,l=Bt,c,f=bi,h=1){if(f!==bi&&f!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,r,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gp extends rr{constructor(e,t=jn,n=nr,r,s,o=Bt,a=Bt,l,c=bi){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,n,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vu extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zt extends ht{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let p=0,u=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(h,2));function g(v,m,d,M,b,x,y,S,E,_,w){const T=x/E,A=y/_,L=x/2,R=y/2,P=S/2,D=E+1,U=_+1;let O=0,X=0;const N=new k;for(let F=0;F<U;F++){const B=F*A-R;for(let $=0;$<D;$++){const Q=$*T-L;N[v]=Q*M,N[m]=B*b,N[d]=P,c.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[d]=S>0?1:-1,f.push(N.x,N.y,N.z),h.push($/E),h.push(1-F/_),O+=1}}for(let F=0;F<_;F++)for(let B=0;B<E;B++){const $=p+B+D*F,Q=p+B+D*(F+1),le=p+(B+1)+D*(F+1),xe=p+(B+1)+D*F;l.push($,Q,xe),l.push(Q,le,xe),X+=6}a.addGroup(u,X,w),u+=X,p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rc extends ht{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new k,f=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const u=n+h/t*r;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends ht{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],p=[],u=[];let g=0;const v=[],m=n/2;let d=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(p,3)),this.setAttribute("uv",new Ue(u,2));function M(){const x=new k,y=new k;let S=0;const E=(t-e)/n;for(let _=0;_<=s;_++){const w=[],T=_/s,A=T*(t-e)+e;for(let L=0;L<=r;L++){const R=L/r,P=R*l+a,D=Math.sin(P),U=Math.cos(P);y.x=A*D,y.y=-T*n+m,y.z=A*U,h.push(y.x,y.y,y.z),x.set(D,E,U).normalize(),p.push(x.x,x.y,x.z),u.push(R,1-T),w.push(g++)}v.push(w)}for(let _=0;_<r;_++)for(let w=0;w<s;w++){const T=v[w][_],A=v[w+1][_],L=v[w+1][_+1],R=v[w][_+1];(e>0||w!==0)&&(f.push(T,A,R),S+=3),(t>0||w!==s-1)&&(f.push(A,L,R),S+=3)}c.addGroup(d,S,0),d+=S}function b(x){const y=g,S=new oe,E=new k;let _=0;const w=x===!0?e:t,T=x===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*T,0),p.push(0,T,0),u.push(.5,.5),g++;const A=g;for(let L=0;L<=r;L++){const P=L/r*l+a,D=Math.cos(P),U=Math.sin(P);E.x=w*U,E.y=m*T,E.z=w*D,h.push(E.x,E.y,E.z),p.push(0,T,0),S.x=D*.5+.5,S.y=U*.5*T+.5,u.push(S.x,S.y),g++}for(let L=0;L<r;L++){const R=y+L,P=A+L;x===!0?f.push(P,P+1,R):f.push(P+1,P,R),_+=3}c.addGroup(d,_,x===!0?1:2),d+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends ht{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),f(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new k,x=new k,y=new k;for(let S=0;S<t.length;S+=3)u(t[S+0],b),u(t[S+1],x),u(t[S+2],y),l(b,x,y,M)}function l(M,b,x,y){const S=y+1,E=[];for(let _=0;_<=S;_++){E[_]=[];const w=M.clone().lerp(x,_/S),T=b.clone().lerp(x,_/S),A=S-_;for(let L=0;L<=A;L++)L===0&&_===S?E[_][L]=w:E[_][L]=w.clone().lerp(T,L/A)}for(let _=0;_<S;_++)for(let w=0;w<2*(S-_)-1;w++){const T=Math.floor(w/2);w%2===0?(p(E[_][T+1]),p(E[_+1][T]),p(E[_][T])):(p(E[_][T+1]),p(E[_+1][T+1]),p(E[_+1][T]))}}function c(M){const b=new k;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(M),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function f(){const M=new k;for(let b=0;b<s.length;b+=3){M.x=s[b+0],M.y=s[b+1],M.z=s[b+2];const x=m(M)/2/Math.PI+.5,y=d(M)/Math.PI+.5;o.push(x,1-y)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const b=o[M+0],x=o[M+2],y=o[M+4],S=Math.max(b,x,y),E=Math.min(b,x,y);S>.9&&E<.1&&(b<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function p(M){s.push(M.x,M.y,M.z)}function u(M,b){const x=M*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){const M=new k,b=new k,x=new k,y=new k,S=new oe,E=new oe,_=new oe;for(let w=0,T=0;w<s.length;w+=9,T+=6){M.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),S.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),_.set(o[T+4],o[T+5]),y.copy(M).add(b).add(x).divideScalar(3);const A=m(y);v(S,T+0,M,A),v(E,T+2,b,A),v(_,T+4,x,A)}}function v(M,b,x,y){y<0&&M.x===1&&(o[b]=M.x-1),x.x===0&&x.z===0&&(o[b]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.vertices,e.indices,e.radius,e.detail)}}class Pc extends Js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Pc(e.radius,e.detail)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const f=n[r],p=n[r+1]-f,u=(o-f)/p;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new oe:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,r=[],s=[],o=[],a=new k,l=new Ke;for(let u=0;u<=e;u++){const g=u/e;r[u]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(je(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(je(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Lc extends ii{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*f-u*h+this.aX,c=p*h+u*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vp extends Lc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,h){let p=(o-s)/c-(a-s)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+h)+(l-a)/h;p*=f,u*=f,r(o,a,p,u)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Pf=new k,Lf=new k,Xa=new Ic,qa=new Ic,Ya=new Ic;class ti extends ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:(Lf.subVectors(r[0],r[1]).add(r[0]),c=Lf);const h=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Pf.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(f),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xa.initNonuniformCatmullRom(c.x,h.x,p.x,f.x,g,v,m),qa.initNonuniformCatmullRom(c.y,h.y,p.y,f.y,g,v,m),Ya.initNonuniformCatmullRom(c.z,h.z,p.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,h.x,p.x,f.x,this.tension),qa.initCatmullRom(c.y,h.y,p.y,f.y,this.tension),Ya.initCatmullRom(c.z,h.z,p.z,f.z,this.tension));return n.set(Xa.calc(l),qa.calc(l),Ya.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function If(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function xp(i,e){const t=1-i;return t*t*e}function _p(i,e){return 2*(1-i)*i*e}function yp(i,e){return i*i*e}function bs(i,e,t,n){return xp(i,e)+_p(i,t)+yp(i,n)}function Mp(i,e){const t=1-i;return t*t*t*e}function Sp(i,e){const t=1-i;return 3*t*t*i*e}function bp(i,e){return 3*(1-i)*i*i*e}function wp(i,e){return i*i*i*e}function ws(i,e,t,n,r){return Mp(i,e)+Sp(i,t)+bp(i,n)+wp(i,r)}class Hu extends ii{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ws(e,r.x,s.x,o.x,a.x),ws(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ep extends ii{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ws(e,r.x,s.x,o.x,a.x),ws(e,r.y,s.y,o.y,a.y),ws(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gu extends ii{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tp extends ii{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wu extends ii{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xu extends ii{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y),bs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(If(a,l.x,c.x,f.x,h.x),If(a,l.y,c.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new oe().fromArray(r))}return this}}var ta=Object.freeze({__proto__:null,ArcCurve:vp,CatmullRomCurve3:ti,CubicBezierCurve:Hu,CubicBezierCurve3:Ep,EllipseCurve:Lc,LineCurve:Gu,LineCurve3:Tp,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:Xu,SplineCurve:qu});class Ap extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ta[r.type]().fromJSON(r))}return this}}class Df extends Ap{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gu(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Wu(this.currentPoint.clone(),new oe(e,t),new oe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Hu(this.currentPoint.clone(),new oe(e,t),new oe(n,r),new oe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Lc(e,t,n,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jr extends Df{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Df().fromJSON(r))}return this}}function Cp(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Yu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Dp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let f=a,h=l;for(let p=t;p<r;p+=t){const u=i[p],g=i[p+1];u<a&&(a=u),g<l&&(l=g),u>f&&(f=u),g>h&&(h=g)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return zs(s,o,t,a,l,c,0),o}function Yu(i,e,t,n,r){let s;if(r===Wp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nf(o/n|0,i[o],i[o+1],s);return s&&Kr(s,s.next)&&(ks(s),s=s.next),s}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&zp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Pp(i,n,r,s):Rp(i)){e.push(l.i,i.i,c.i),ks(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lp(sr(i),e),zs(i,e,t,n,r,s,2)):o===2&&Ip(i,e,t,n,r,s):zs(sr(i),e,t,n,r,s,1);break}}}function Rp(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(r,s,o),h=Math.min(a,l,c),p=Math.max(r,s,o),u=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=p&&g.y>=h&&g.y<=u&&vs(r,a,s,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pp(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Lt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,f=r.y,h=s.y,p=o.y,u=Math.min(a,l,c),g=Math.min(f,h,p),v=Math.max(a,l,c),m=Math.max(f,h,p),d=Yl(u,g,e,t,n),M=Yl(v,m,e,t,n);let b=i.prevZ,x=i.nextZ;for(;b&&b.z>=d&&x&&x.z<=M;){if(b.x>=u&&b.x<=v&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&vs(a,f,l,h,c,p,b.x,b.y)&&Lt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&vs(a,f,l,h,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=d;){if(b.x>=u&&b.x<=v&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&vs(a,f,l,h,c,p,b.x,b.y)&&Lt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&vs(a,f,l,h,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lp(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Kr(n,r)&&Zu(n,t,t.next,r)&&Bs(n,r)&&Bs(r,n)&&(e.push(n.i,t.i,r.i),ks(t),ks(t.next),t=i=r),t=t.next}while(t!==i);return sr(t)}function Ip(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=Ku(o,a);o=sr(o,o.next),l=sr(l,l.next),zs(o,e,t,n,r,s,0),zs(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Yu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(kp(c))}r.sort(Np);for(let s=0;s<r.length;s++)t=Up(r[s],t);return t}function Np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Up(i,e){const t=Fp(i,e);if(!t)return e;const n=Ku(t,i);return sr(n,n.next),sr(t,t.next)}function Fp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$u(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);Bs(t,i)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&Op(o,t)))&&(o=t,f=h)}t=t.next}while(t!==a);return o}function Op(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function zp(i,e,t,n){let r=i;do r.z===0&&(r.z=Yl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Bp(r)}function Bp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $u(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function vs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&$u(i,e,t,n,r,s,o,a)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hp(i,e)&&(Bs(i,e)&&Bs(e,i)&&Gp(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Kr(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function Zu(i,e,t,n){const r=Ao(Lt(i,e,t)),s=Ao(Lt(i,e,n)),o=Ao(Lt(t,n,i)),a=Ao(Lt(t,n,e));return!!(r!==s&&o!==a||r===0&&To(i,t,e)||s===0&&To(i,n,e)||o===0&&To(t,i,n)||a===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function Hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bs(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Gp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ku(i,e){const t=$l(i.i,i.x,i.y),n=$l(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nf(i,e,t,n){const r=$l(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Xp{static triangulate(e,t,n=2){return Cp(e,t,n)}}class kr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return kr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Uf(e),Ff(n,e);let o=e.length;t.forEach(Uf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ff(n,t[l]);const a=Xp.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Uf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ff(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class dr extends ht{constructor(e=new jr([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:qp;let b,x=!1,y,S,E,_;if(d){b=d.getSpacedPoints(f),x=!0,p=!1;const re=d.isCatmullRomCurve3?d.closed:!1;y=d.computeFrenetFrames(f,re),S=new k,E=new k,_=new k}p||(m=0,u=0,g=0,v=0);const w=a.extractPoints(c);let T=w.shape;const A=w.holes;if(!kr.isClockWise(T)){T=T.reverse();for(let re=0,ce=A.length;re<ce;re++){const fe=A[re];kr.isClockWise(fe)&&(A[re]=fe.reverse())}}function R(re){const fe=10000000000000001e-36;let ue=re[0];for(let _e=1;_e<=re.length;_e++){const We=_e%re.length,Ge=re[We],Ye=Ge.x-ue.x,Ze=Ge.y-ue.y,V=Ye*Ye+Ze*Ze,pt=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(ue.x),Math.abs(ue.y)),it=fe*pt*pt;if(V<=it){re.splice(We,1),_e--;continue}ue=Ge}}R(T),A.forEach(R);const P=A.length,D=T;for(let re=0;re<P;re++){const ce=A[re];T=T.concat(ce)}function U(re,ce,fe){return ce||at("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ce,fe)}const O=T.length;function X(re,ce,fe){let ue,_e,We;const Ge=re.x-ce.x,Ye=re.y-ce.y,Ze=fe.x-re.x,V=fe.y-re.y,pt=Ge*Ge+Ye*Ye,it=Ge*V-Ye*Ze;if(Math.abs(it)>Number.EPSILON){const z=Math.sqrt(pt),C=Math.sqrt(Ze*Ze+V*V),Y=ce.x-Ye/z,J=ce.y+Ge/z,te=fe.x-V/C,he=fe.y+Ze/C,ve=((te-Y)*V-(he-J)*Ze)/(Ge*V-Ye*Ze);ue=Y+Ge*ve-re.x,_e=J+Ye*ve-re.y;const ne=ue*ue+_e*_e;if(ne<=2)return new oe(ue,_e);We=Math.sqrt(ne/2)}else{let z=!1;Ge>Number.EPSILON?Ze>Number.EPSILON&&(z=!0):Ge<-Number.EPSILON?Ze<-Number.EPSILON&&(z=!0):Math.sign(Ye)===Math.sign(V)&&(z=!0),z?(ue=-Ye,_e=Ge,We=Math.sqrt(pt)):(ue=Ge,_e=Ye,We=Math.sqrt(pt/2))}return new oe(ue/We,_e/We)}const N=[];for(let re=0,ce=D.length,fe=ce-1,ue=re+1;re<ce;re++,fe++,ue++)fe===ce&&(fe=0),ue===ce&&(ue=0),N[re]=X(D[re],D[fe],D[ue]);const F=[];let B,$=N.concat();for(let re=0,ce=P;re<ce;re++){const fe=A[re];B=[];for(let ue=0,_e=fe.length,We=_e-1,Ge=ue+1;ue<_e;ue++,We++,Ge++)We===_e&&(We=0),Ge===_e&&(Ge=0),B[ue]=X(fe[ue],fe[We],fe[Ge]);F.push(B),$=$.concat(B)}let Q;if(m===0)Q=kr.triangulateShape(D,A);else{const re=[],ce=[];for(let fe=0;fe<m;fe++){const ue=fe/m,_e=u*Math.cos(ue*Math.PI/2),We=g*Math.sin(ue*Math.PI/2)+v;for(let Ge=0,Ye=D.length;Ge<Ye;Ge++){const Ze=U(D[Ge],N[Ge],We);ee(Ze.x,Ze.y,-_e),ue===0&&re.push(Ze)}for(let Ge=0,Ye=P;Ge<Ye;Ge++){const Ze=A[Ge];B=F[Ge];const V=[];for(let pt=0,it=Ze.length;pt<it;pt++){const z=U(Ze[pt],B[pt],We);ee(z.x,z.y,-_e),ue===0&&V.push(z)}ue===0&&ce.push(V)}}Q=kr.triangulateShape(re,ce)}const le=Q.length,xe=g+v;for(let re=0;re<O;re++){const ce=p?U(T[re],$[re],xe):T[re];x?(E.copy(y.normals[0]).multiplyScalar(ce.x),S.copy(y.binormals[0]).multiplyScalar(ce.y),_.copy(b[0]).add(E).add(S),ee(_.x,_.y,_.z)):ee(ce.x,ce.y,0)}for(let re=1;re<=f;re++)for(let ce=0;ce<O;ce++){const fe=p?U(T[ce],$[ce],xe):T[ce];x?(E.copy(y.normals[re]).multiplyScalar(fe.x),S.copy(y.binormals[re]).multiplyScalar(fe.y),_.copy(b[re]).add(E).add(S),ee(_.x,_.y,_.z)):ee(fe.x,fe.y,h/f*re)}for(let re=m-1;re>=0;re--){const ce=re/m,fe=u*Math.cos(ce*Math.PI/2),ue=g*Math.sin(ce*Math.PI/2)+v;for(let _e=0,We=D.length;_e<We;_e++){const Ge=U(D[_e],N[_e],ue);ee(Ge.x,Ge.y,h+fe)}for(let _e=0,We=A.length;_e<We;_e++){const Ge=A[_e];B=F[_e];for(let Ye=0,Ze=Ge.length;Ye<Ze;Ye++){const V=U(Ge[Ye],B[Ye],ue);x?ee(V.x,V.y+b[f-1].y,b[f-1].x+fe):ee(V.x,V.y,h+fe)}}}me(),H();function me(){const re=r.length/3;if(p){let ce=0,fe=O*ce;for(let ue=0;ue<le;ue++){const _e=Q[ue];ye(_e[2]+fe,_e[1]+fe,_e[0]+fe)}ce=f+m*2,fe=O*ce;for(let ue=0;ue<le;ue++){const _e=Q[ue];ye(_e[0]+fe,_e[1]+fe,_e[2]+fe)}}else{for(let ce=0;ce<le;ce++){const fe=Q[ce];ye(fe[2],fe[1],fe[0])}for(let ce=0;ce<le;ce++){const fe=Q[ce];ye(fe[0]+O*f,fe[1]+O*f,fe[2]+O*f)}}n.addGroup(re,r.length/3-re,0)}function H(){const re=r.length/3;let ce=0;q(D,ce),ce+=D.length;for(let fe=0,ue=A.length;fe<ue;fe++){const _e=A[fe];q(_e,ce),ce+=_e.length}n.addGroup(re,r.length/3-re,1)}function q(re,ce){let fe=re.length;for(;--fe>=0;){const ue=fe;let _e=fe-1;_e<0&&(_e=re.length-1);for(let We=0,Ge=f+m*2;We<Ge;We++){const Ye=O*We,Ze=O*(We+1),V=ce+ue+Ye,pt=ce+_e+Ye,it=ce+_e+Ze,z=ce+ue+Ze;ge(V,pt,it,z)}}}function ee(re,ce,fe){l.push(re),l.push(ce),l.push(fe)}function ye(re,ce,fe){Ie(re),Ie(ce),Ie(fe);const ue=r.length/3,_e=M.generateTopUV(n,r,ue-3,ue-2,ue-1);ct(_e[0]),ct(_e[1]),ct(_e[2])}function ge(re,ce,fe,ue){Ie(re),Ie(ce),Ie(ue),Ie(ce),Ie(fe),Ie(ue);const _e=r.length/3,We=M.generateSideWallUV(n,r,_e-6,_e-3,_e-2,_e-1);ct(We[0]),ct(We[1]),ct(We[3]),ct(We[1]),ct(We[2]),ct(We[3])}function Ie(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function ct(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ta[r.type]().fromJSON(r)),new dr(n,e.options)}}const qp={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],f=e[r*3+1];return[new oe(s,o),new oe(a,l),new oe(c,f)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],h=e[n*3+2],p=e[r*3],u=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-h),new oe(p,1-g),new oe(v,1-d)]:[new oe(a,1-l),new oe(f,1-h),new oe(u,1-g),new oe(m,1-d)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class fa extends Js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fa(e.radius,e.detail)}}class ua extends ht{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=je(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],f=1/t,h=new k,p=new oe,u=new k,g=new k,v=new k;let m=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,u.x=d*1,u.y=-m,u.z=d*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let M=0;M<=t;M++){const b=n+M*f*r,x=Math.sin(b),y=Math.cos(b);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*y,o.push(h.x,h.y,h.z),p.x=M/t,p.y=S/(e.length-1),a.push(p.x,p.y);const E=l[3*S+0]*x,_=l[3*S+1],w=l[3*S+0]*y;c.push(E,_,w)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){const x=b+M*e.length,y=x,S=x+e.length,E=x+e.length+1,_=x+1;s.push(y,S,_),s.push(E,_,S)}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(a,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.points,e.segments,e.phiStart,e.phiLength)}}class En extends Js{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new En(e.radius,e.detail)}}class vn extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,f=l+1,h=e/a,p=t/l,u=[],g=[],v=[],m=[];for(let d=0;d<f;d++){const M=d*p-o;for(let b=0;b<c;b++){const x=b*h-s;g.push(x,-M,0),v.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){const b=M+c*d,x=M+c*(d+1),y=M+1+c*(d+1),S=M+1+c*d;u.push(b,x,S),u.push(x,y,S)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ni extends ht{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new k,p=new k,u=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const M=[],b=d/n,x=o+b*a,y=e*Math.cos(x),S=Math.sqrt(e*e-y*y);let E=0;d===0&&o===0?E=.5/t:d===n&&l===Math.PI&&(E=-.5/t);for(let _=0;_<=t;_++){const w=_/t,T=r+w*s;h.x=-S*Math.cos(T),h.y=y,h.z=S*Math.sin(T),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(w+E,1-b),M.push(c++)}f.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){const b=f[d][M+1],x=f[d][M],y=f[d+1][M],S=f[d+1][M+1];(d!==0||o>0)&&u.push(b,x,S),(d!==n-1||l<Math.PI)&&u.push(x,y,S)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hi extends ht{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],f=[],h=[],p=new k,u=new k,g=new k;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let d=0;d<=r;d++){const M=d/r*s;u.x=(e+t*Math.cos(m))*Math.cos(M),u.y=(e+t*Math.cos(m))*Math.sin(M),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),g.subVectors(u,p).normalize(),f.push(g.x,g.y,g.z),h.push(d/r),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=r;m++){const d=(r+1)*v+m-1,M=(r+1)*(v-1)+m-1,b=(r+1)*(v-1)+m,x=(r+1)*v+m;l.push(d,M,x),l.push(M,b,x)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Qs extends ht{constructor(e=new Xu(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,l=new k,c=new oe;let f=new k;const h=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(p,3)),this.setAttribute("uv",new Ue(u,2));function v(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),M(),d()}function m(b){f=e.getPointAt(b/t,f);const x=o.normals[b],y=o.binormals[b];for(let S=0;S<=r;S++){const E=S/r*Math.PI*2,_=Math.sin(E),w=-Math.cos(E);l.x=w*x.x+_*y.x,l.y=w*x.y+_*y.y,l.z=w*x.z+_*y.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let x=1;x<=r;x++){const y=(r+1)*(b-1)+(x-1),S=(r+1)*b+(x-1),E=(r+1)*b+x,_=(r+1)*(b-1)+x;g.push(y,S,_),g.push(S,E,_)}}function M(){for(let b=0;b<=t;b++)for(let x=0;x<=r;x++)c.x=b/t,c.y=x/r,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qs(new ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Jr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Of(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Of(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Jr(i[t]);for(const r in n)e[r]=n[r]}return e}function Of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Vs={clone:Jr,merge:on};var Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lt extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(r.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new k().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qu extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hs extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Jp extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ju extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qp extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zf(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jp{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){const h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,p=c.length;h<p;h+=2){const u=c[h],g=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const em=new jp;class ha{constructor(e){this.manager=e!==void 0?e:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ha.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class tm extends Error{constructor(e,t){super(e),this.response=t}}class nm extends ha{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Es.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:r});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const f=ci[e],h=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=p?parseInt(p):0,g=u!==0;let v=0;const m=new ReadableStream({start(d){M();function M(){h.read().then(({done:b,value:x})=>{if(b)d.close();else{v+=x.byteLength;const y=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:u});for(let S=0,E=f.length;S<E;S++){const _=f[S];_.onProgress&&_.onProgress(y)}d.enqueue(x),M()}},b=>{d.error(b)})}}});return new Response(m)}else throw new tm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),p=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(p);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{Es.add(`file:${e}`,c);const f=ci[e];delete ci[e];for(let h=0,p=f.length;h<p;h++){const u=f[h];u.onLoad&&u.onLoad(c)}}).catch(c=>{const f=ci[e];if(f===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let h=0,p=f.length;h<p;h++){const u=f[h];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cr=new WeakMap;class im extends ha{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Es.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Cr.get(o);h===void 0&&(h=[],Cr.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=Us("img");function l(){f(),t&&t(this);const h=Cr.get(this)||[];for(let p=0;p<h.length;p++){const u=h[p];u.onLoad&&u.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function c(h){f(),r&&r(h),Es.remove(`image:${e}`);const p=Cr.get(this)||[];for(let u=0;u<p.length;u++){const g=p[u];g.onError&&g.onError(h)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Es.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class rm extends ha{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Os,a=new nm(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(f){r!==void 0?r(f):at(f);return}s._applyTexData(o,c),t&&t(o,c)},n,r),o}createDataTexture(e){const t=new Os;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:zn,e.wrapT=t.wrapT!==void 0?t.wrapT:zn,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=zi),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class Dc extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sm extends Dc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $a=new Ke,Bf=new k,kf=new k;class eh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Co=new k,Ro=new Ei,Gn=new k;class th extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Ro,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Co,Ro,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new k,Vf=new oe,Hf=new oe;class pn extends th{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Hf),t.subVectors(Hf,Vf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class om extends eh{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class am extends Dc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class js extends th{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lm extends eh{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gf extends Dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Rr=-90,Pr=1;class cm extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(Rr,Pr,e,t);r.layers=this.layers,this.add(r);const s=new pn(Rr,Pr,e,t);s.layers=this.layers,this.add(s);const o=new pn(Rr,Pr,e,t);o.layers=this.layers,this.add(o);const a=new pn(Rr,Pr,e,t);a.layers=this.layers,this.add(a);const l=new pn(Rr,Pr,e,t);l.layers=this.layers,this.add(l);const c=new pn(Rr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fm extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class nh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=um.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function um(){this._document.hidden===!1&&this.reset()}const qc=class qc{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};qc.prototype.isMatrix2=!0;let Wf=qc;function Xf(i,e,t,n){const r=hm(n);switch(t){case Lu:return i*e;case aa:return i*e/r.components*r.byteLength;case Mc:return i*e/r.components*r.byteLength;case ir:return i*e*2/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case Iu:return i*e*3/r.components*r.byteLength;case bn:return i*e*4/r.components*r.byteLength;case bc:return i*e*4/r.components*r.byteLength;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ko:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case mn:case Au:return{byteLength:1,components:1};case Ls:case Cu:case Vt:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case jn:case xc:case gn:return{byteLength:4,components:1};case Ru:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function dm(i){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<h.length;u++){const g=h[p],v=h[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let u=0,g=h.length;u<g;u++){const v=h[u];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,d0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:vm,alphatest_fragment:xm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Im,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:$m,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:o0,envmap_vertex:Km,fog_vertex:Jm,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:r0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:f0,lights_physical_fragment:u0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:C0,morphnormal_vertex:R0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:I0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:eg,skinning_pars_vertex:tg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:rg,specularmap_pars_fragment:sg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:fg,uv_pars_vertex:ug,uv_vertex:hg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:vg,cube_vert:xg,cube_frag:_g,depth_vert:yg,depth_frag:Mg,distance_vert:Sg,distance_frag:bg,equirect_vert:wg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Cg,meshbasic_frag:Rg,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Ig,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Te={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Yn={basic:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:on([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:on([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Le(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:on([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:on([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:on([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:on([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:on([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:on([Te.lights,Te.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Yn.physical={uniforms:on([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Po={r:0,b:0,g:0},$g=new Ke,rh=new $e;rh.set(-1,0,0,0,1,0,0,0,1);function Zg(i,e,t,n,r,s){const o=new Le(0);let a=r===!0?0:1,l,c,f=null,h=0,p=null;function u(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const x=M.backgroundBlurriness>0;b=e.get(b,x)}return b}function g(M){let b=!1;const x=u(M);x===null?m(o,a):x&&x.isColor&&(m(x,1),b=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){const x=u(b);x&&(x.isCubeTexture||x.mapping===oa)?(c===void 0&&(c=new Tt(new zt(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Jr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rh),c.material.toneMapped=st.getTransfer(x.colorSpace)!==vt,(f!==x||h!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new vn(2,2),new lt({name:"BackgroundMaterial",uniforms:Jr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=st.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(Po,Ju(i)),t.buffers.color.setClear(Po.r,Po.g,Po.b,b,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:v,dispose:d}}function Kg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,o=!1;function a(A,L,R,P,D){let U=!1;const O=h(A,P,R,L);s!==O&&(s=O,c(s.object)),U=u(A,P,R,D),U&&g(A,P,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(A,L,R,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function h(A,L,R,P){const D=P.wireframe===!0;let U=n[L.id];U===void 0&&(U={},n[L.id]=U);const O=A.isInstancedMesh===!0?A.id:0;let X=U[O];X===void 0&&(X={},U[O]=X);let N=X[R.id];N===void 0&&(N={},X[R.id]=N);let F=N[D];return F===void 0&&(F=p(l()),N[D]=F),F}function p(A){const L=[],R=[],P=[];for(let D=0;D<t;D++)L[D]=0,R[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:P,object:A,attributes:{},index:null}}function u(A,L,R,P){const D=s.attributes,U=L.attributes;let O=0;const X=R.getAttributes();for(const N in X)if(X[N].location>=0){const B=D[N];let $=U[N];if($===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;O++}return s.attributesNum!==O||s.index!==P}function g(A,L,R,P){const D={},U=L.attributes;let O=0;const X=R.getAttributes();for(const N in X)if(X[N].location>=0){let B=U[N];B===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(B=A.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),D[N]=$,O++}s.attributes=D,s.attributesNum=O,s.index=P}function v(){const A=s.newAttributes;for(let L=0,R=A.length;L<R;L++)A[L]=0}function m(A){d(A,0)}function d(A,L){const R=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;R[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),D[A]!==L&&(i.vertexAttribDivisor(A,L),D[A]=L)}function M(){const A=s.newAttributes,L=s.enabledAttributes;for(let R=0,P=L.length;R<P;R++)L[R]!==A[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function b(A,L,R,P,D,U,O){O===!0?i.vertexAttribIPointer(A,L,R,D,U):i.vertexAttribPointer(A,L,R,P,D,U)}function x(A,L,R,P){v();const D=P.attributes,U=R.getAttributes(),O=L.defaultAttributeValues;for(const X in U){const N=U[X];if(N.location>=0){let F=D[X];if(F===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),F!==void 0){const B=F.normalized,$=F.itemSize,Q=e.get(F);if(Q===void 0)continue;const le=Q.buffer,xe=Q.type,me=Q.bytesPerElement,H=xe===i.INT||xe===i.UNSIGNED_INT||F.gpuType===xc;if(F.isInterleavedBufferAttribute){const q=F.data,ee=q.stride,ye=F.offset;if(q.isInstancedInterleavedBuffer){for(let ge=0;ge<N.locationSize;ge++)d(N.location+ge,q.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<N.locationSize;ge++)m(N.location+ge);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ge=0;ge<N.locationSize;ge++)b(N.location+ge,$/N.locationSize,xe,B,ee*me,(ye+$/N.locationSize*ge)*me,H)}else{if(F.isInstancedBufferAttribute){for(let q=0;q<N.locationSize;q++)d(N.location+q,F.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let q=0;q<N.locationSize;q++)m(N.location+q);i.bindBuffer(i.ARRAY_BUFFER,le);for(let q=0;q<N.locationSize;q++)b(N.location+q,$/N.locationSize,xe,B,$*me,$/N.locationSize*q*me,H)}}else if(O!==void 0){const B=O[X];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(N.location,B);break;case 3:i.vertexAttrib3fv(N.location,B);break;case 4:i.vertexAttrib4fv(N.location,B);break;default:i.vertexAttrib1fv(N.location,B)}}}}M()}function y(){w();for(const A in n){const L=n[A];for(const R in L){const P=L[R];for(const D in P){const U=P[D];for(const O in U)f(U[O].object),delete U[O];delete P[D]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;const L=n[A.id];for(const R in L){const P=L[R];for(const D in P){const U=P[D];for(const O in U)f(U[O].object),delete U[O];delete P[D]}}delete n[A.id]}function E(A){for(const L in n){const R=n[L];for(const P in R){const D=R[P];if(D[A.id]===void 0)continue;const U=D[A.id];for(const O in U)f(U[O].object),delete U[O];delete D[A.id]}}}function _(A){for(const L in n){const R=n[L],P=A.isInstancedMesh===!0?A.id:0,D=R[P];if(D!==void 0){for(const U in D){const O=D[U];for(const X in O)f(O[X].object),delete O[X];delete D[U]}delete R[P],Object.keys(R).length===0&&delete n[L]}}}function w(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Jg(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let p=0;for(let u=0;u<f;u++)p+=c[u];t.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Qg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const _=E===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==mn&&E!==gn&&!_&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,maxSamples:y,samples:S}}function jg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Oi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const u=h.length!==0||p||n!==0||r;return r=p,n=h.length,u},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=f(h,p,0)},this.setState=function(h,p,u){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{const M=s?0:n,b=M*4;let x=d.clippingState||null;l.value=x,x=f(g,p,b,u);for(let y=0;y!==b;++y)x[y]=t[y];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,p,u,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=u+v*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,x=u;b!==v;++b,x+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Vr=4,e1=6,t1=20,n1=256,fs=new js,qf=new Le;let Za=null,Ka=0,Ja=0,Qa=!1;const i1=new k,$i=new k;class Zl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=i1}=s;Za=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ka,Ja),this._renderer.xr.enabled=Qa,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Vt,format:bn,colorSpace:Ds,depthBuffer:!1},r=Yf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=r1(s)),this._blurMaterial=o1(s,e,t),this._ggxMaterial=s1(s,e,t)}return r}_compileMaterial(e){const t=new Tt(new ht,e);this._renderer.compile(t,fs)}_sceneToCubeUV(e,t,n,r,s){const l=new pn(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(qf),h.toneMapping=Qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tt(new zt,new Ks({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let d=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(qf),d=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[b],s.y,s.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[b]));const y=this._cubeSize;Lr(r,x*y,b>2?y:0,y,y),h.setRenderTarget(r),d&&h.render(v,l),h.render(e,l)}h.toneMapping=u,h.autoClear=p,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===nr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-f*f),p=c*1.25,u=h*p,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-Vr?n-g+Vr:0),d=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=g-t,Lr(s,m,d,3*v,2*v),r.setRenderTarget(s),r.render(a,fs),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Lr(e,m,d,3*v,2*v),r.setRenderTarget(e),r.render(a,fs)}_blur(e,t,n,r){const s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,o),this._blurPass(s,e,n,n,o)}_blurPass(e,t,n,r,s){const o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[r];l.material=a;const c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const f=this._sizeLods[r],h=3*f*(r>this._lodMax-Vr?r-this._lodMax+Vr:0),p=4*(this._cubeSize-f);Lr(t,h,p,3*f,2*f),o.setRenderTarget(t),o.render(l,fs)}}function r1(i){const e=[],t=[];let n=i;const r=i-Vr+1+e1;for(let s=0;s<r;s++){const o=Math.pow(2,n);e.push(o);const a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,p=6,u=3,g=new Float32Array(u*p*h),v=new Float32Array(u*p*h);for(let d=0;d<h;d++){const M=d%3*2/3-1,b=d>2?0:-1,x=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(x,u*p*d);for(let y=0;y<p;y++){const S=f[y*2]*2-1,E=f[y*2+1]*2-1;d===0?$i.set(1,E,S):d===1?$i.set(-S,1,-E):d===2?$i.set(-S,E,1):d===3?$i.set(-1,E,-S):d===4?$i.set(-S,-1,E):$i.set(S,E,-1),$i.toArray(v,(d*p+y)*u)}}const m=new ht;m.setAttribute("position",new ln(g,u)),m.setAttribute("outputDirection",new ln(v,u)),t.push(new Tt(m,null)),n>Vr&&n--}return{lodMeshes:t,sizeLods:e}}function Yf(i,e,t){const n=new nn(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function s1(i,e,t){return new lt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:n1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:da(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function o1(i,e,t){return new lt({name:"SphericalGaussianBlur",defines:{SAMPLES:t1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:da(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function $f(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:da(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Zf(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function da(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class sh extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ku(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zt(5,5,5),s=new lt({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:wn});s.uniforms.tEquirect.value=t;const o=new Tt(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Rt),new cm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}function a1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(p,u=!1){return p==null?null:u?o(p):s(p)}function s(p){if(p&&p.isTexture){const u=p.mapping;if(u===Bo||u===Sa)if(e.has(p)){const g=e.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const v=new sh(g.height);return v.fromEquirectangularTexture(i,p),e.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const u=p.mapping,g=u===Bo||u===Sa,v=u===nr||u===Zr;if(g||v){let m=t.get(p);const d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new Zl(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{const M=p.image;return g&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Zl(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",f),m.texture):null}}}return p}function a(p,u){return u===Bo?p.mapping=nr:u===Sa&&(p.mapping=Zr),p}function l(p){let u=0;const g=6;for(let v=0;v<g;v++)p[v]!==void 0&&u++;return u===g}function c(p){const u=p.target;u.removeEventListener("dispose",c);const g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(p){const u=p.target;u.removeEventListener("dispose",f);const g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function l1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Wr("WebGLRenderer: "+n+" extension not supported."),r}}}function c1(i,e,t,n){const r={},s=new WeakMap;function o(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];const u=s.get(p);u&&(e.remove(u),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const u in p)e.update(p[u],i.ARRAY_BUFFER)}function c(h){const p=[],u=h.index,g=h.attributes.position;let v=0;if(g===void 0)return;if(u!==null){const M=u.array;v=u.version;for(let b=0,x=M.length;b<x;b+=3){const y=M[b+0],S=M[b+1],E=M[b+2];p.push(y,S,S,E,E,y)}}else{const M=g.array;v=g.version;for(let b=0,x=M.length/3-1;b<x;b+=3){const y=b+0,S=b+1,E=b+2;p.push(y,S,S,E,E,y)}}const m=new(g.count>=65535?zu:Ou)(p,1);m.version=v;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function f(h){const p=s.get(h);if(p){const u=h.index;u!==null&&p.version<u.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function f1(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*o),t.update(p,n,1)}function c(h,p,u){u!==0&&(i.drawElementsInstanced(n,p,s,h*o,u),t.update(p,n,u))}function f(h,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,u);let v=0;for(let m=0;m<u;m++)v+=p[m];t.update(v,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function u1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function h1(i,e,t){const n=new WeakMap,r=new Pt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var u=T;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let y=a.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*S*4*h),_=new Nu(E,y,S,h);_.type=gn,_.needsUpdate=!0;const w=x*4;for(let A=0;A<h;A++){const L=d[A],R=M[A],P=b[A],D=y*S*4*A;for(let U=0;U<L.count;U++){const O=U*w;g===!0&&(r.fromBufferAttribute(L,U),E[D+O+0]=r.x,E[D+O+1]=r.y,E[D+O+2]=r.z,E[D+O+3]=0),v===!0&&(r.fromBufferAttribute(R,U),E[D+O+4]=r.x,E[D+O+5]=r.y,E[D+O+6]=r.z,E[D+O+7]=0),m===!0&&(r.fromBufferAttribute(P,U),E[D+O+8]=r.x,E[D+O+9]=r.y,E[D+O+10]=r.z,E[D+O+11]=P.itemSize===4?r.w:1)}}p={count:h,texture:_,size:new oe(y,S)},n.set(a,p),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function d1(i,e,t,n,r){let s=new WeakMap;function o(c){const f=r.render.frame,h=c.geometry,p=e.get(c,h);if(s.get(p)!==f&&(e.update(p),s.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==f&&(u.update(),s.set(u,f))}return p}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const p1={[hc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[sa]:"AGX_TONE_MAPPING",[vc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function m1(i,e,t,n,r,s){const o=new nn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new ht;c.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ue([0,2,0,0,2,0],2));const f=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Tt(c,f),p=new js(-1,1,1,-1,0,1);let u=null,g=null,v=!1,m,d=null,M=[],b=!1;this.setSize=function(x,y){o.setSize(x,y),a!==null&&a.setSize(x,y),l!==null&&l.setSize(x,y);for(let S=0;S<M.length;S++){const E=M[S];E.setSize&&E.setSize(x,y)}},this.setEffects=function(x){M=x,b=M.length>0&&M[0].isRenderPass===!0;const y=o.width,S=o.height;M.length>0&&a===null&&(a=new nn(y,S,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new nn(y,S,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<M.length;E++){const _=M[E];_.setSize&&_.setSize(y,S)}},this.begin=function(x,y){if(v||x.toneMapping===Qn&&M.length===0)return!1;if(d=y,y!==null){const S=y.width,E=y.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return b===!1&&x.setRenderTarget(o),m=x.toneMapping,x.toneMapping=Qn,!0},this.hasRenderPass=function(){return b},this.end=function(x,y){x.toneMapping=m,v=!0;let S=o,E=a;for(let _=0;_<M.length;_++){const w=M[_];w.enabled!==!1&&(w.render(x,E,S,y),w.needsSwap!==!1&&(S=E,E=E===a?l:a))}if(u!==x.outputColorSpace||g!==x.toneMapping){u=x.outputColorSpace,g=x.toneMapping,f.defines={},st.getTransfer(u)===vt&&(f.defines.SRGB_TRANSFER="");const _=p1[g];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(d),x.render(h,p),d=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const oh=new qt,Kl=new rr(1,1),ah=new Nu,lh=new Yd,ch=new ku,Kf=[],Jf=[],Qf=new Float32Array(16),jf=new Float32Array(9),eu=new Float32Array(4);function es(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Kf[r];if(s===void 0&&(s=new Float32Array(r),Kf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pa(i,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function _1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function y1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Gt(t,n)}}function M1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),Gt(t,n)}}function S1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),Gt(t,n)}}function b1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function E1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function T1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function A1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function R1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function L1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=t.isReversedDepthBuffer()?wc:la,s=Kl):s=oh,t.setTexture2D(e||s,r)}function I1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lh,r)}function D1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ch,r)}function N1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ah,r)}function U1(i){switch(i){case 5126:return g1;case 35664:return v1;case 35665:return x1;case 35666:return _1;case 35674:return y1;case 35675:return M1;case 35676:return S1;case 5124:case 35670:return b1;case 35667:case 35671:return w1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return C1;case 36295:return R1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return N1}}function F1(i,e){i.uniform1fv(this.addr,e)}function O1(i,e){const t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function z1(i,e){const t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function B1(i,e){const t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function k1(i,e){const t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V1(i,e){const t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H1(i,e){const t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function q1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function $1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function K1(i,e){i.uniform4uiv(this.addr,e)}function J1(i,e,t){const n=this.cache,r=e.length,s=pa(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kl:o=oh;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Q1(i,e,t){const n=this.cache,r=e.length,s=pa(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||lh,s[o])}function j1(i,e,t){const n=this.cache,r=e.length,s=pa(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ch,s[o])}function ev(i,e,t){const n=this.cache,r=e.length,s=pa(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ah,s[o])}function tv(i){switch(i){case 5126:return F1;case 35664:return O1;case 35665:return z1;case 35666:return B1;case 35674:return k1;case 35675:return V1;case 35676:return H1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return $1;case 36295:return Z1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return ev}}class nv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U1(t.type)}}class iv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tv(t.type)}}class rv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function tu(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){const n=i.name,r=n.length;for(ja.lastIndex=0;;){const s=ja.exec(n),o=ja.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){tu(t,c===void 0?new nv(a,i,e):new iv(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new rv(a),tu(t,h)),t=h}}}class Wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sv(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function nu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ov=37297;let av=0;function lv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const iu=new $e;function cv(i){st._getMatrix(iu,st.workingColorSpace,i);const e=`mat3( ${iu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case jo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ru(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lv(i.getShaderSource(e),a)}else return s}function fv(i,e){const t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const uv={[hc]:"Linear",[dc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[sa]:"AgX",[vc]:"Neutral",[gc]:"Custom"};function hv(i,e){const t=uv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lo=new k;function dv(){st.getLuminanceCoefficients(Lo);const i=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function mv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xs(i){return i!==""}function su(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(vv,_v)}const xv=new Map;function _v(i,e){let t=tt[e];if(t===void 0){const n=xv.get(e);if(n!==void 0)t=tt[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Jl(t)}const yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(yv,Mv)}function Mv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Sv={[zo]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function bv(i){return Sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wv={[nr]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE",[oa]:"ENVMAP_TYPE_CUBE_UV"};function Ev(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":wv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tv={[Zr]:"ENVMAP_MODE_REFRACTION"};function Av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cv={[uc]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function Rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[i.combine]||"ENVMAP_BLENDING_NONE"}function Pv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=bv(t),c=Ev(t),f=Av(t),h=Rv(t),p=Pv(t),u=pv(t),g=mv(s),v=r.createProgram();let m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),d.length>0&&(d+=`
`)):(m=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),d=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,fv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=Jl(o),o=su(o,t),o=ou(o,t),a=Jl(a),a=su(a,t),a=ou(a,t),o=au(o),a=au(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=M+m+o,x=M+d+a,y=nu(r,r.VERTEX_SHADER,b),S=nu(r,r.FRAGMENT_SHADER,x);r.attachShader(v,y),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",R=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(S)||"",D=L.trim(),U=R.trim(),O=P.trim();let X=!0,N=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,S);else{const F=ru(r,y,"vertex"),B=ru(r,S,"fragment");at("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+F+`
`+B)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(U===""||O==="")&&(N=!1);N&&(A.diagnostics={runnable:X,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:d}})}r.deleteShader(y),r.deleteShader(S),_=new Wo(r,v),w=gv(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(v,ov)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=S,this}let Iv=0;class Dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Nv(e),t.set(e,n)),n}}class Nv{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}}function Uv(i){return i===ir||i===Ko||i===Jo}function Fv(i,e,t,n,r,s){const o=new Uu,a=new Dv,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer;let p=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,w,T,A,L,R){const P=A.fog,D=L.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||U,O),N=X&&X.mapping===oa?X.image.height:null,F=u[_.type];_.precision!==null&&(p=n.getMaxPrecision(_.precision),p!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=B!==void 0?B.length:0;let Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let le,xe,me,H;if(F){const St=Yn[F];le=St.vertexShader,xe=St.fragmentShader}else{le=_.vertexShader,xe=_.fragmentShader;const St=a.getVertexShaderStage(_),mt=a.getFragmentShaderStage(_);a.update(_,St,mt),me=St.id,H=mt.id}const q=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),ye=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Ie=!!_.map,ct=!!_.matcap,re=!!X,ce=!!_.aoMap,fe=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,We=!!_.displacementMap,Ge=!!_.emissiveMap,Ye=!!_.metalnessMap,Ze=!!_.roughnessMap,V=_.anisotropy>0,pt=_.clearcoat>0,it=_.dispersion>0,z=_.retroreflectivity>0,C=_.iridescence>0,Y=_.sheen>0,J=_.transmission>0,te=V&&!!_.anisotropyMap,he=pt&&!!_.clearcoatMap,ve=pt&&!!_.clearcoatNormalMap,ne=pt&&!!_.clearcoatRoughnessMap,se=C&&!!_.iridescenceMap,Me=C&&!!_.iridescenceThicknessMap,ke=Y&&!!_.sheenColorMap,Ee=Y&&!!_.sheenRoughnessMap,Se=!!_.specularMap,Ve=!!_.specularColorMap,Xe=!!_.specularIntensityMap,Je=J&&!!_.transmissionMap,W=J&&!!_.thicknessMap,be=!!_.gradientMap,ie=!!_.alphaMap,we=_.alphaTest>0,Pe=!!_.alphaHash,ae=!!_.extensions;let He=Qn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=i.toneMapping);const ze={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:xe,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:ye,instancingColor:ye&&L.instanceColor!==null,instancingMorph:ye&&L.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:ct,envMap:re,envMapMode:re&&X.mapping,envMapCubeUVHeight:N,aoMap:ce,lightMap:fe,bumpMap:ue,normalMap:_e,displacementMap:We,emissiveMap:Ge,normalMapObjectSpace:_e&&_.normalMapType===dd,normalMapTangentSpace:_e&&_.normalMapType===Qo,packedNormalMap:_e&&_.normalMapType===Qo&&Uv(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ze,anisotropy:V,anisotropyMap:te,clearcoat:pt,clearcoatMap:he,clearcoatNormalMap:ve,clearcoatRoughnessMap:ne,dispersion:it,retroreflection:z,iridescence:C,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:Y,sheenColorMap:ke,sheenRoughnessMap:Ee,specularMap:Se,specularColorMap:Ve,specularIntensityMap:Xe,transmission:J,transmissionMap:Je,thicknessMap:W,gradientMap:be,opaque:_.transparent===!1&&_.blending===Gr&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:we,alphaHash:Pe,combine:_.combine,mapUv:Ie&&g(_.map.channel),aoMapUv:ce&&g(_.aoMap.channel),lightMapUv:fe&&g(_.lightMap.channel),bumpMapUv:ue&&g(_.bumpMap.channel),normalMapUv:_e&&g(_.normalMap.channel),displacementMapUv:We&&g(_.displacementMap.channel),emissiveMapUv:Ge&&g(_.emissiveMap.channel),metalnessMapUv:Ye&&g(_.metalnessMap.channel),roughnessMapUv:Ze&&g(_.roughnessMap.channel),anisotropyMapUv:te&&g(_.anisotropyMap.channel),clearcoatMapUv:he&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(_.sheenRoughnessMap.channel),specularMapUv:Se&&g(_.specularMap.channel),specularColorMapUv:Ve&&g(_.specularColorMap.channel),specularIntensityMapUv:Xe&&g(_.specularIntensityMap.channel),transmissionMapUv:Je&&g(_.transmissionMap.channel),thicknessMapUv:W&&g(_.thicknessMap.channel),alphaMapUv:ie&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||V),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ie||ie),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===At,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)w.push(T),w.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(d(w,_),M(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function d(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function M(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){const w=u[_.type];let T;if(w){const A=Yn[w];T=Vs.clone(A.uniforms)}else T=_.uniforms;return T}function x(_,w){let T=f.get(w);return T!==void 0?++T.usedTimes:(T=new Lv(i,w,_,r),c.push(T),f.set(w,T)),T}function y(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function Ov(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,g,v,m,d){let M=i[e];return M===void 0?(M={id:p.id,object:p,geometry:u,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[e]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=g,M.materialVariant=o(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=m,M.group=d),e++,M}function l(p,u,g,v,m,d,M){M.reversedDepth===!0&&(m=-m);const b=a(p,u,g,v,m,d);g.transmission>0?n.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(p,u,g,v,m,d){const M=a(p,u,g,v,m,d);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function f(p,u){t.length>1&&t.sort(p||zv),n.length>1&&n.sort(u||cu),r.length>1&&r.sort(u||cu)}function h(){for(let p=e,u=i.length;p<u;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:f}}function Bv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new fu,i.set(n,[o])):r>=s.length?(o=new fu,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Le};break;case"SpotLight":t={position:new k,direction:new k,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Vv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wv(i){const e=new kv,t=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const r=new k,s=new Ke,o=new Ke;function a(c){let f=0,h=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,v=0,m=0,d=0,M=0,b=0,x=0,y=0,S=0,E=0,_=0,w=0,T=0;c.sort(Gv);for(let L=0,R=c.length;L<R;L++){const P=c[L],D=P.color,U=P.intensity,O=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ir?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=D.r*U,h+=D.g*U,p+=D.b*U;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],U);T++}else if(P.isSunLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=X;const $=F.getViewportCount();for(let Q=0;Q<$;Q++)n.sunShadowMatrix[v+Q]=F.getMatrix(Q),n.sunShadowCascade[v+Q]=F._cascadeData[Q];v+=$,g++}n.sun[u]=N,u++}else if(P.isDirectionalLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=N,m++}else if(P.isSpotLight){const N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(D).multiplyScalar(U),N.distance=O,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[M]=N;const F=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,F.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[M]=F.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[M]=B,n.spotShadowMap[M]=X,E++}M++}else if(P.isRectAreaLight){const N=e.get(P);N.color.copy(D).multiplyScalar(U),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=N,b++}else if(P.isPointLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[d]=B,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=P.shadow.matrix,S++}n.point[d]=N,d++}else if(P.isHemisphereLight){const N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(U),N.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[x]=N,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=p;const A=n.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==d||A.spotLength!==M||A.rectAreaLength!==b||A.hemiLength!==x||A.numSunShadows!==g||A.numDirectionalShadows!==y||A.numPointShadows!==S||A.numSpotShadows!==E||A.numSpotMaps!==_||A.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=d,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.sunLength=u,A.directionalLength=m,A.pointLength=d,A.spotLength=M,A.rectAreaLength=b,A.hemiLength=x,A.numSunShadows=g,A.numDirectionalShadows=y,A.numPointShadows=S,A.numSpotShadows=E,A.numSpotMaps=_,A.numLightProbes=T,n.version=Hv++)}function l(c,f){let h=0,p=0,u=0,g=0,v=0,m=0;const d=f.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){const x=c[M];if(x.isSunLight){const y=n.sun[h];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(d),h++}else if(x.isDirectionalLight){const y=n.directional[p];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),p++}else if(x.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),u++}else if(x.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function uu(i){const e=new Wv(i),t=[],n=[],r=[];function s(p){h.camera=p,t.length=0,n.length=0,r.length=0}function o(p){t.push(p)}function a(p){n.push(p)}function l(p){r.push(p)}function c(){e.setup(t)}function f(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Xv(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new uu(i),e.set(r,[a])):s>=o.length?(a=new uu(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,$v=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],hu=new Ke,us=new k,el=new k;function Kv(i,e,t){let n=new ca;const r=new oe,s=new oe,o=new Pt,a=new ju,l=new Qp,c={},f=t.maxTextureSize,h={[tr]:tn,[tn]:tr,[At]:At},p=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let d=this.type;this.render=function(S,E,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);const w=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(wn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const R=d!==this.type;R&&E.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=S.length;P<D;P++){const U=S[P],O=U.shadow;if(O===void 0){qe("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const X=O.getFrameExtents();r.multiply(X),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/X.x),r.x=s.x*X.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/X.y),r.y=s.y*X.y,O.mapSize.y=s.y));const N=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===gs){if(U.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nn(r.x,r.y,{format:ir,type:Vt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new rr(r.x,r.y,gn),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=bi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt}else U.isPointLight?(O.map=new sh(r.x),O.map.depthTexture=new gp(r.x,jn)):(O.map=new nn(r.x,r.y),O.map.depthTexture=new rr(r.x,r.y,jn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=bi,this.type===zo?(O.map.depthTexture.compareFunction=N?wc:la,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const F=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,_);for(let B=0;B<F;B++){const $=O.getCamera(B);if(U.isPointLight){const Q=O.camera,le=O.matrix,xe=U.distance||Q.far;xe!==Q.far&&(Q.far=xe,Q.updateProjectionMatrix()),us.setFromMatrixPosition(U.matrixWorld),Q.position.copy(us),el.copy(Q.position),el.add($v[B]),Q.up.copy(Zv[B]),Q.lookAt(el),Q.updateMatrixWorld(),le.makeTranslation(-us.x,-us.y,-us.z),hu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hu,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,B),i.clear();else{B===0&&(i.setRenderTarget(O.map),i.clear());const Q=O.getViewport(B);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),L.viewport(o)}n=O.getFrustum(B),x(E,_,$,U,this.type)}O.isPointLightShadow!==!0&&this.type===gs&&M(O,_),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,A)};function M(S,E){const _=e.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new nn(r.x,r.y,{format:ir,type:Vt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,_,p,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,_,u,v,null)}function b(S,E,_,w){let T=null;const A=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=_.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const L=T.uuid,R=E.uuid;let P=c[L];P===void 0&&(P={},c[L]=P);let D=P[R];D===void 0&&(D=T.clone(),P[R]=D,E.addEventListener("dispose",y)),T=D}if(T.visible=E.visible,T.wireframe=E.wireframe,w===gs?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:h[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=i.properties.get(T);L.light=_}return T}function x(S,E,_,w,T){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===gs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const R=e.update(S),P=S.material;if(Array.isArray(P)){const D=R.groups;for(let U=0,O=D.length;U<O;U++){const X=D[U],N=P[X.materialIndex];if(N&&N.visible){const F=b(S,N,w,T);S.onBeforeShadow(i,S,E,_,R,F,X),i.renderBufferDirect(_,null,R,F,S,X),S.onAfterShadow(i,S,E,_,R,F,X)}}}else if(P.visible){const D=b(S,P,w,T);S.onBeforeShadow(i,S,E,_,R,D,null),i.renderBufferDirect(_,null,R,D,S,null),S.onAfterShadow(i,S,E,_,R,D,null)}}const L=S.children;for(let R=0,P=L.length;R<P;R++)x(L[R],E,_,w,T)}function y(S){S.target.removeEventListener("dispose",y);for(const _ in c){const w=c[_],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Jv(i,e){function t(){let W=!1;const be=new Pt;let ie=null;const we=new Pt(0,0,0,0);return{setMask:function(Pe){ie!==Pe&&!W&&(i.colorMask(Pe,Pe,Pe,Pe),ie=Pe)},setLocked:function(Pe){W=Pe},setClear:function(Pe,ae,He,ze,St){St===!0&&(Pe*=ze,ae*=ze,He*=ze),be.set(Pe,ae,He,ze),we.equals(be)===!1&&(i.clearColor(Pe,ae,He,ze),we.copy(be))},reset:function(){W=!1,ie=null,we.set(-1,0,0,0)}}}function n(){let W=!1,be=!1,ie=null,we=null,Pe=null;return{setReversed:function(ae){if(be!==ae){const He=e.get("EXT_clip_control");ae?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),be=ae;const ze=Pe;Pe=null,this.setClear(ze)}},getReversed:function(){return be},setTest:function(ae){ae?q(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(ae){ie!==ae&&!W&&(i.depthMask(ae),ie=ae)},setFunc:function(ae){if(be&&(ae=Ed[ae]),we!==ae){switch(ae){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ae}},setLocked:function(ae){W=ae},setClear:function(ae){Pe!==ae&&(Pe=ae,be&&(ae=1-ae),i.clearDepth(ae))},reset:function(){W=!1,ie=null,we=null,Pe=null,be=!1}}}function r(){let W=!1,be=null,ie=null,we=null,Pe=null,ae=null,He=null,ze=null,St=null;return{setTest:function(mt){W||(mt?q(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(mt){be!==mt&&!W&&(i.stencilMask(mt),be=mt)},setFunc:function(mt,An,Vn){(ie!==mt||we!==An||Pe!==Vn)&&(i.stencilFunc(mt,An,Vn),ie=mt,we=An,Pe=Vn)},setOp:function(mt,An,Vn){(ae!==mt||He!==An||ze!==Vn)&&(i.stencilOp(mt,An,Vn),ae=mt,He=An,ze=Vn)},setLocked:function(mt){W=mt},setClear:function(mt){St!==mt&&(i.clearStencil(mt),St=mt)},reset:function(){W=!1,be=null,ie=null,we=null,Pe=null,ae=null,He=null,ze=null,St=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},p={},u=new WeakMap,g=[],v=null,m=!1,d=null,M=null,b=null,x=null,y=null,S=null,E=null,_=new Le(0,0,0),w=0,T=!1,A=null,L=null,R=null,P=null,D=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=X>=1):N.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=X>=2);let F=null,B={};const $=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),le=new Pt().fromArray($),xe=new Pt().fromArray(Q);function me(W,be,ie,we){const Pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(W,ae),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ie;He++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(be+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return ae}const H={};H[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Ps),ue(!1),_e(rf),q(i.CULL_FACE),ce(wn);function q(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function ee(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function ye(W,be){return p[W]!==be?(i.bindFramebuffer(W,be),p[W]=be,W===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=be),W===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=be),!0):!1}function ge(W,be){let ie=g,we=!1;if(W){ie=u.get(be),ie===void 0&&(ie=[],u.set(be,ie));const Pe=W.textures;if(ie.length!==Pe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,He=Pe.length;ae<He;ae++)ie[ae]=i.COLOR_ATTACHMENT0+ae;ie.length=Pe.length,we=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,we=!0);we&&i.drawBuffers(ie)}function Ie(W){return v!==W?(i.useProgram(W),v=W,!0):!1}const ct={[Nr]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};ct[$h]=i.MIN,ct[Zh]=i.MAX;const re={[Kh]:i.ZERO,[Jh]:i.ONE,[Qh]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(W,be,ie,we,Pe,ae,He,ze,St,mt){if(W===wn){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),W!==Xh){if(W!==d||mt!==T){if((M!==Nr||y!==Nr)&&(i.blendEquation(i.FUNC_ADD),M=Nr,y=Nr),mt)switch(W){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",W);break}else switch(W){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sf:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",W);break}b=null,x=null,S=null,E=null,_.set(0,0,0),w=0,d=W,T=mt}return}Pe=Pe||be,ae=ae||ie,He=He||we,(be!==M||Pe!==y)&&(i.blendEquationSeparate(ct[be],ct[Pe]),M=be,y=Pe),(ie!==b||we!==x||ae!==S||He!==E)&&(i.blendFuncSeparate(re[ie],re[we],re[ae],re[He]),b=ie,x=we,S=ae,E=He),(ze.equals(_)===!1||St!==w)&&(i.blendColor(ze.r,ze.g,ze.b,St),_.copy(ze),w=St),d=W,T=!1}function fe(W,be){W.side===At?ee(i.CULL_FACE):q(i.CULL_FACE);let ie=W.side===tn;be&&(ie=!ie),ue(ie),W.blending===Gr&&W.transparent===!1?ce(wn):ce(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const we=W.stencilWrite;a.setTest(we),we&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(W){A!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),A=W)}function _e(W){W!==Hh?(q(i.CULL_FACE),W!==L&&(W===rf?i.cullFace(i.BACK):W===Gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),L=W}function We(W){W!==R&&(O&&i.lineWidth(W),R=W)}function Ge(W,be,ie){W?(q(i.POLYGON_OFFSET_FILL),(P!==be||D!==ie)&&(P=be,D=ie,o.getReversed()&&(be=-be),i.polygonOffset(be,ie))):ee(i.POLYGON_OFFSET_FILL)}function Ye(W){W?q(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Ze(W){W===void 0&&(W=i.TEXTURE0+U-1),F!==W&&(i.activeTexture(W),F=W)}function V(W,be,ie){ie===void 0&&(F===null?ie=i.TEXTURE0+U-1:ie=F);let we=B[ie];we===void 0&&(we={type:void 0,texture:void 0},B[ie]=we),(we.type!==W||we.texture!==be)&&(F!==ie&&(i.activeTexture(ie),F=ie),i.bindTexture(W,be||H[W]),we.type=W,we.texture=be)}function pt(){const W=B[F];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function C(){try{i.texSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function Y(){try{i.texSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function he(){try{i.texStorage2D(...arguments)}catch(W){at("WebGLState:",W)}}function ve(){try{i.texStorage3D(...arguments)}catch(W){at("WebGLState:",W)}}function ne(){try{i.texImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function se(){try{i.texImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function Me(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function ke(W,be){h[W]!==be&&(i.pixelStorei(W,be),h[W]=be)}function Ee(W){le.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),le.copy(W))}function Se(W){xe.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),xe.copy(W))}function Ve(W,be){let ie=c.get(be);ie===void 0&&(ie=new WeakMap,c.set(be,ie));let we=ie.get(W);we===void 0&&(we=i.getUniformBlockIndex(be,W.name),ie.set(W,we))}function Xe(W,be){const we=c.get(be).get(W);l.get(be)!==we&&(i.uniformBlockBinding(be,we,W.__bindingPointIndex),l.set(be,we))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},F=null,B={},p={},u=new WeakMap,g=[],v=null,m=!1,d=null,M=null,b=null,x=null,y=null,S=null,E=null,_=new Le(0,0,0),w=0,T=!1,A=null,L=null,R=null,P=null,D=null,le.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:ee,bindFramebuffer:ye,drawBuffers:ge,useProgram:Ie,setBlending:ce,setMaterial:fe,setFlipSided:ue,setCullFace:_e,setLineWidth:We,setPolygonOffset:Ge,setScissorTest:Ye,activeTexture:Ze,bindTexture:V,unbindTexture:pt,compressedTexImage2D:it,compressedTexImage3D:z,texImage2D:ne,texImage3D:se,pixelStorei:ke,getParameter:Me,updateUBOMapping:Ve,uniformBlockBinding:Xe,texStorage2D:he,texStorage3D:ve,texSubImage2D:C,texSubImage3D:Y,compressedTexSubImage2D:J,compressedTexSubImage3D:te,scissor:Ee,viewport:Se,reset:Je}}function Qv(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,f=new WeakMap,h=new Set;let p;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(z,C){return g?new OffscreenCanvas(z,C):Us("canvas")}function m(z,C,Y){let J=1;const te=it(z);if((te.width>Y||te.height>Y)&&(J=Y/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const he=Math.floor(J*te.width),ve=Math.floor(J*te.height);p===void 0&&(p=v(he,ve));const ne=C?v(he,ve):p;return ne.width=he,ne.height=ve,ne.getContext("2d").drawImage(z,0,0,he,ve),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ve+")."),ne}else return"data"in z&&qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),z;return z}function d(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(z,C,Y,J,te,he=!1){if(z!==null){if(i[z]!==void 0)return i[z];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ve;J&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&ve&&(ne=ve.R16_EXT),Y===i.SHORT&&ve&&(ne=ve.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&ve&&(ne=ve.RG16_EXT),Y===i.SHORT&&ve&&(ne=ve.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGB16_EXT),Y===i.SHORT&&ve&&(ne=ve.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){const se=he?jo:st.getTransfer(te);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=se===vt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGBA16_EXT),Y===i.SHORT&&ve&&(ne=ve.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(z,C){let Y;return z?C===null||C===jn||C===Is?Y=i.DEPTH24_STENCIL8:C===gn?Y=i.DEPTH32F_STENCIL8:C===Ls&&(Y=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===jn||C===Is?Y=i.DEPTH_COMPONENT24:C===gn?Y=i.DEPTH_COMPONENT32F:C===Ls&&(Y=i.DEPTH_COMPONENT16),Y}function S(z,C){return d(z)===!0||z.isFramebufferTexture&&z.minFilter!==Bt&&z.minFilter!==Rt?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function E(z){const C=z.target;C.removeEventListener("dispose",E),w(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&h.delete(C)}function _(z){const C=z.target;C.removeEventListener("dispose",_),A(C)}function w(z){const C=n.get(z);if(C.__webglInit===void 0)return;const Y=z.source,J=u.get(Y);if(J){const te=J[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(z),Object.keys(J).length===0&&u.delete(Y)}n.remove(z)}function T(z){const C=n.get(z);i.deleteTexture(C.__webglTexture);const Y=z.source,J=u.get(Y);delete J[C.__cacheKey],o.memory.textures--}function A(z){const C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(C.__webglFramebuffer[J]))for(let te=0;te<C.__webglFramebuffer[J].length;te++)i.deleteFramebuffer(C.__webglFramebuffer[J][te]);else i.deleteFramebuffer(C.__webglFramebuffer[J]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[J])}else{if(Array.isArray(C.__webglFramebuffer))for(let J=0;J<C.__webglFramebuffer.length;J++)i.deleteFramebuffer(C.__webglFramebuffer[J]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let J=0;J<C.__webglColorRenderbuffer.length;J++)C.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[J]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Y=z.textures;for(let J=0,te=Y.length;J<te;J++){const he=n.get(Y[J]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(Y[J])}n.remove(z)}let L=0;function R(){L=0}function P(){return L}function D(z){L=z}function U(){const z=L;return z>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,z}function O(z){const C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function X(z,C){const Y=n.get(z);if(z.isVideoTexture&&V(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Y.__version!==z.version){const J=z.image;if(J===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Y,z,C);return}}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function N(z,C){const Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){ee(Y,z,C);return}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function F(z,C){const Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){ee(Y,z,C);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function B(z,C){const Y=n.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&Y.__version!==z.version){ye(Y,z,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}const $={[Zo]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},Q={[Bt]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},le={[md]:i.NEVER,[yd]:i.ALWAYS,[gd]:i.LESS,[la]:i.LEQUAL,[vd]:i.EQUAL,[wc]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function xe(z,C){if(C.type===gn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Rt||C.magFilter===ba||C.magFilter===ro||C.magFilter===zi||C.minFilter===Rt||C.minFilter===ba||C.minFilter===ro||C.minFilter===zi)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,$[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,$[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,$[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Q[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Q[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bt||C.minFilter!==ro&&C.minFilter!==zi||C.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(z,C){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",E));const J=C.source;let te=u.get(J);te===void 0&&(te={},u.set(J,te));const he=O(C);if(he!==z.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),te[he].usedTimes++;const ve=te[z.__cacheKey];ve!==void 0&&(te[z.__cacheKey].usedTimes--,ve.usedTimes===0&&T(C)),z.__cacheKey=he,z.__webglTexture=te[he].texture}return Y}function H(z,C,Y){return Math.floor(Math.floor(z/Y)/C)}function q(z,C,Y,J){const he=z.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,J,C.data);else{he.sort((ke,Ee)=>ke.start-Ee.start);let ve=0;for(let ke=1;ke<he.length;ke++){const Ee=he[ve],Se=he[ke],Ve=Ee.start+Ee.count,Xe=H(Se.start,C.width,4),Je=H(Ee.start,C.width,4);Se.start<=Ve+1&&Xe===Je&&H(Se.start+Se.count-1,C.width,4)===Xe?Ee.count=Math.max(Ee.count,Se.start+Se.count-Ee.start):(++ve,he[ve]=Se)}he.length=ve+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ke=0,Ee=he.length;ke<Ee;ke++){const Se=he[ke],Ve=Math.floor(Se.start/4),Xe=Math.ceil(Se.count/4),Je=Ve%C.width,W=Math.floor(Ve/C.width),be=Xe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,Je,W,be,ie,Y,J,C.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ee(z,C,Y){let J=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(J=i.TEXTURE_3D);const te=me(z,C),he=C.source;t.bindTexture(J,z.__webglTexture,i.TEXTURE0+Y);const ve=n.get(he);if(he.version!==ve.__version||te===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const ie=st.getPrimaries(st.workingColorSpace),we=C.colorSpace===gi?null:st.getPrimaries(C.colorSpace),Pe=C.colorSpace===gi||ie===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let se=m(C.image,!1,r.maxTextureSize);se=pt(C,se);const Me=s.convert(C.format,C.colorSpace),ke=s.convert(C.type);let Ee=x(C.internalFormat,Me,ke,C.normalized,C.colorSpace,C.isVideoTexture);xe(J,C);let Se;const Ve=C.mipmaps,Xe=C.isVideoTexture!==!0,Je=ve.__version===void 0||te===!0,W=he.dataReady,be=S(C,se);if(C.isDepthTexture)Ee=y(C.format===Qi,C.type),Je&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Ee,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ee,se.width,se.height,0,Me,ke,null));else if(C.isDataTexture)if(Ve.length>0){Xe&&Je&&t.texStorage2D(i.TEXTURE_2D,be,Ee,Ve[0].width,Ve[0].height);for(let ie=0,we=Ve.length;ie<we;ie++)Se=Ve[ie],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,ie,Ee,Se.width,Se.height,0,Me,ke,Se.data);C.generateMipmaps=!1}else Xe?(Je&&t.texStorage2D(i.TEXTURE_2D,be,Ee,se.width,se.height),W&&q(C,se,Me,ke)):t.texImage2D(i.TEXTURE_2D,0,Ee,se.width,se.height,0,Me,ke,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Xe&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ee,Ve[0].width,Ve[0].height,se.depth);for(let ie=0,we=Ve.length;ie<we;ie++)if(Se=Ve[ie],C.format!==bn)if(Me!==null)if(Xe){if(W)if(C.layerUpdates.size>0){const Pe=Xf(Se.width,Se.height,C.format,C.type);for(const ae of C.layerUpdates){const He=Se.data.subarray(ae*Pe/Se.data.BYTES_PER_ELEMENT,(ae+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ae,Se.width,Se.height,1,Me,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Se.width,Se.height,se.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ee,Se.width,Se.height,se.depth,0,Se.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Se.width,Se.height,se.depth,Me,ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ee,Se.width,Se.height,se.depth,0,Me,ke,Se.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Xe&&Je&&t.texStorage2D(i.TEXTURE_2D,be,Ee,Ve[0].width,Ve[0].height);for(let ie=0,we=Ve.length;ie<we;ie++)Se=Ve[ie],C.format!==bn?Me!==null?Xe?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ee,Se.width,Se.height,0,Se.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,ie,Ee,Se.width,Se.height,0,Me,ke,Se.data)}else if(C.isDataArrayTexture)if(Xe){if(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ee,se.width,se.height,se.depth),W)if(C.layerUpdates.size>0){const ie=Xf(se.width,se.height,C.format,C.type);for(const we of C.layerUpdates){const Pe=se.data.subarray(we*ie/se.data.BYTES_PER_ELEMENT,(we+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,se.width,se.height,1,Me,ke,Pe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,Me,ke,se.data);else if(C.isData3DTexture)Xe?(Je&&t.texStorage3D(i.TEXTURE_3D,be,Ee,se.width,se.height,se.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,Me,ke,se.data);else if(C.isFramebufferTexture){if(Je)if(Xe)t.texStorage2D(i.TEXTURE_2D,be,Ee,se.width,se.height);else{let ie=se.width,we=se.height;for(let Pe=0;Pe<be;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ee,ie,we,0,Me,ke,null),ie>>=1,we>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){const ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),se.parentNode!==ie){ie.appendChild(se),h.add(C),ie.onpaint=we=>{const Pe=we.changedElements;for(const ae of h)Pe.includes(ae.image)&&(ae.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{const Pe=i.RGBA,ae=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,ae,He,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Xe&&Je){const ie=it(Ve[0]);t.texStorage2D(i.TEXTURE_2D,be,Ee,ie.width,ie.height)}for(let ie=0,we=Ve.length;ie<we;ie++)Se=Ve[ie],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Me,ke,Se):t.texImage2D(i.TEXTURE_2D,ie,Ee,Me,ke,Se);C.generateMipmaps=!1}else if(Xe){if(Je){const ie=it(se);t.texStorage2D(i.TEXTURE_2D,be,Ee,ie.width,ie.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Me,ke,se);d(C)&&M(J),ve.__version=he.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ye(z,C,Y){if(C.image.length!==6)return;const J=me(z,C),te=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Y);const he=n.get(te);if(te.version!==he.__version||J===!0){t.activeTexture(i.TEXTURE0+Y);const ve=st.getPrimaries(st.workingColorSpace),ne=C.colorSpace===gi?null:st.getPrimaries(C.colorSpace),se=C.colorSpace===gi||ve===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Me=C.isCompressedTexture||C.image[0].isCompressedTexture,ke=C.image[0]&&C.image[0].isDataTexture,Ee=[];for(let ae=0;ae<6;ae++)!Me&&!ke?Ee[ae]=m(C.image[ae],!0,r.maxCubemapSize):Ee[ae]=ke?C.image[ae].image:C.image[ae],Ee[ae]=pt(C,Ee[ae]);const Se=Ee[0],Ve=s.convert(C.format,C.colorSpace),Xe=s.convert(C.type),Je=x(C.internalFormat,Ve,Xe,C.normalized,C.colorSpace),W=C.isVideoTexture!==!0,be=he.__version===void 0||J===!0,ie=te.dataReady;let we=S(C,Se);xe(i.TEXTURE_CUBE_MAP,C);let Pe;if(Me){W&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Je,Se.width,Se.height);for(let ae=0;ae<6;ae++){Pe=Ee[ae].mipmaps;for(let He=0;He<Pe.length;He++){const ze=Pe[He];C.format!==bn?Ve!==null?W?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He,0,0,ze.width,ze.height,Ve,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He,Je,ze.width,ze.height,0,ze.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He,0,0,ze.width,ze.height,Ve,Xe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He,Je,ze.width,ze.height,0,Ve,Xe,ze.data)}}}else{if(Pe=C.mipmaps,W&&be){Pe.length>0&&we++;const ae=it(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ke){W?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee[ae].width,Ee[ae].height,Ve,Xe,Ee[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Ee[ae].width,Ee[ae].height,0,Ve,Xe,Ee[ae].data);for(let He=0;He<Pe.length;He++){const St=Pe[He].image[ae].image;W?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He+1,0,0,St.width,St.height,Ve,Xe,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He+1,Je,St.width,St.height,0,Ve,Xe,St.data)}}else{W?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ve,Xe,Ee[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Ve,Xe,Ee[ae]);for(let He=0;He<Pe.length;He++){const ze=Pe[He];W?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He+1,0,0,Ve,Xe,ze.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He+1,Je,Ve,Xe,ze.image[ae])}}}d(C)&&M(i.TEXTURE_CUBE_MAP),he.__version=te.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ge(z,C,Y,J,te,he){const ve=s.convert(Y.format,Y.colorSpace),ne=s.convert(Y.type),se=x(Y.internalFormat,ve,ne,Y.normalized,Y.colorSpace),Me=n.get(C),ke=n.get(Y);if(ke.__renderTarget=C,!Me.__hasExternalTextures){const Ee=Math.max(1,C.width>>he),Se=Math.max(1,C.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,se,Ee,Se,C.depth,0,ve,ne,null):t.texImage2D(te,he,se,Ee,Se,0,ve,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Ze(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,te,ke.__webglTexture,0,Ye(C)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,te,ke.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(z,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){const J=C.depthTexture,te=J&&J.isDepthTexture?J.type:null,he=y(C.stencilBuffer,te),ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ze(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(C),he,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(C),he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,z)}else{const J=C.textures;for(let te=0;te<J.length;te++){const he=J[te],ve=s.convert(he.format,he.colorSpace),ne=s.convert(he.type),se=x(he.internalFormat,ve,ne,he.normalized,he.colorSpace);Ze(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(C),se,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(C),se,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,se,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(z,C,Y){const J=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(C.depthTexture);if(te.__renderTarget=C,(!te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),J){if(te.__webglInit===void 0&&(te.__webglInit=!0,C.depthTexture.addEventListener("dispose",E)),te.__webglTexture===void 0){te.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),xe(i.TEXTURE_CUBE_MAP,C.depthTexture);const Me=s.convert(C.depthTexture.format),ke=s.convert(C.depthTexture.type);let Ee;C.depthTexture.format===bi?Ee=i.DEPTH_COMPONENT24:C.depthTexture.format===Qi&&(Ee=i.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ee,C.width,C.height,0,Me,ke,null)}}else X(C.depthTexture,0);const he=te.__webglTexture,ve=Ye(C),ne=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,se=C.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===bi)Ze(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ne,he,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,se,ne,he,0);else if(C.depthTexture.format===Qi)Ze(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ne,he,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,se,ne,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(z){const C=n.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){const J=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),J){const te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=J}if(z.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let J=0;J<6;J++)ct(C.__webglFramebuffer[J],z,J);else{const J=z.texture.mipmaps;J&&J.length>0?ct(C.__webglFramebuffer[0],z,0):ct(C.__webglFramebuffer,z,0)}else if(Y){C.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[J]),C.__webglDepthbuffer[J]===void 0)C.__webglDepthbuffer[J]=i.createRenderbuffer(),Ie(C.__webglDepthbuffer[J],z,!1);else{const te=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else{const J=z.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ie(C.__webglDepthbuffer,z,!1);else{const te=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(z,C,Y){const J=n.get(z);C!==void 0&&ge(J.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&re(z)}function fe(z){const C=z.texture,Y=n.get(z),J=n.get(C);z.addEventListener("dispose",_);const te=z.textures,he=z.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=C.version,o.memory.textures++),he){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let se=0;se<C.mipmaps.length;se++)Y.__webglFramebuffer[ne][se]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ne=0,se=te.length;ne<se;ne++){const Me=n.get(te[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Ze(z)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<te.length;ne++){const se=te[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);const Me=s.convert(se.format,se.colorSpace),ke=s.convert(se.type),Ee=x(se.internalFormat,Me,ke,se.normalized,se.colorSpace,z.isXRRenderTarget===!0),Se=Ye(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Ee,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),xe(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps&&C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ge(Y.__webglFramebuffer[ne][se],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ge(Y.__webglFramebuffer[ne],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);d(C)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ne=0,se=te.length;ne<se;ne++){const Me=te[ne],ke=n.get(Me);let Ee=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ee=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ke.__webglTexture),xe(Ee,Me),ge(Y.__webglFramebuffer,z,Me,i.COLOR_ATTACHMENT0+ne,Ee,0),d(Me)&&M(Ee)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ne=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),xe(ne,C),C.mipmaps&&C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ge(Y.__webglFramebuffer[se],z,C,i.COLOR_ATTACHMENT0,ne,se);else ge(Y.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,ne,0);d(C)&&M(ne),t.unbindTexture()}z.depthBuffer&&re(z)}function ue(z){const C=z.textures;for(let Y=0,J=C.length;Y<J;Y++){const te=C[Y];if(d(te)){const he=b(z),ve=n.get(te).__webglTexture;t.bindTexture(he,ve),M(he),t.unbindTexture()}}}const _e=[],We=[];function Ge(z){if(z.samples>0){if(Ze(z)===!1){const C=z.textures,Y=z.width,J=z.height;let te=i.COLOR_BUFFER_BIT;const he=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(z),ne=C.length>1;if(ne)for(let Me=0;Me<C.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const se=z.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Me=0;Me<C.length;Me++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);const ke=n.get(C[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,Y,J,0,0,Y,J,te,i.NEAREST),l===!0&&(_e.length=0,We.length=0,_e.push(i.COLOR_ATTACHMENT0+Me),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(_e.push(he),We.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,We)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<C.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);const ke=n.get(C[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){const C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ye(z){return Math.min(r.maxSamples,z.samples)}function Ze(z){const C=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function V(z){const C=o.render.frame;f.get(z)!==C&&(f.set(z,C),z.update())}function pt(z,C){const Y=z.colorSpace,J=z.format,te=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==Ds&&Y!==gi&&(st.getTransfer(Y)===vt?(J!==bn||te!==mn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Y)),C}function it(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=R,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=ce,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function jv(i,e){function t(n,r=gi){let s;const o=st.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Cu)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===bn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===aa)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===ko||n===Vo||n===Ho||n===Go)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===vl||n===xl||n===_l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Ko||n===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yl||n===Ml)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return s.COMPRESSED_R11_EAC;if(n===wl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return s.COMPRESSED_RG11_EAC;if(n===El)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Vl||n===Hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===kl)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Jo||n===Xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`;class nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new lt({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ix extends cr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,p=null,u=null,g=null;const v=typeof XRWebGLBinding<"u",m=new nx,d={},M=t.getContextAttributes();let b=null,x=null;const y=[],S=[],E=new oe;let _=null,w=null;const T=new pn;T.viewport=new Pt;const A=new pn;A.viewport=new Pt;const L=[T,A],R=new fm;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=y[H];return q===void 0&&(q=new Pa,y[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=y[H];return q===void 0&&(q=new Pa,y[H]=q),q.getGripSpace()},this.getHand=function(H){let q=y[H];return q===void 0&&(q=new Pa,y[H]=q),q.getHandSpace()};function U(H){const q=S.indexOf(H.inputSource);if(q===-1)return;const ee=y[q];ee!==void 0&&(ee.update(H.inputSource,H.frame,c||o),ee.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let H=0;H<y.length;H++){const q=S[H];q!==null&&(S[H]=null,y[H].disconnect(q))}P=null,D=null,m.reset();for(const H in d)delete d[H];if(e.setRenderTarget(b),u=null,p=null,h=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(E.width,E.height,!1),w!==null){const H=w.camera;H.fov=w.fov,H.zoom=w.zoom,H.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ye=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=M.stencil?Qi:bi,ye=M.stencil?Is:jn);const Ie={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(Ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new nn(p.textureWidth,p.textureHeight,{format:bn,type:mn,depthTexture:new rr(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new nn(u.framebufferWidth,u.framebufferHeight,{format:bn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(H){for(let q=0;q<H.removed.length;q++){const ee=H.removed[q],ye=S.indexOf(ee);ye>=0&&(S[ye]=null,y[ye].disconnect(ee))}for(let q=0;q<H.added.length;q++){const ee=H.added[q];let ye=S.indexOf(ee);if(ye===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=S.length){S.push(ee),ye=Ie;break}else if(S[Ie]===null){S[Ie]=ee,ye=Ie;break}if(ye===-1)break}const ge=y[ye];ge&&ge.connect(ee)}}const N=new k,F=new k;function B(H,q,ee){N.setFromMatrixPosition(q.matrixWorld),F.setFromMatrixPosition(ee.matrixWorld);const ye=N.distanceTo(F),ge=q.projectionMatrix.elements,Ie=ee.projectionMatrix.elements,ct=ge[14]/(ge[10]-1),re=ge[14]/(ge[10]+1),ce=(ge[9]+1)/ge[5],fe=(ge[9]-1)/ge[5],ue=(ge[8]-1)/ge[0],_e=(Ie[8]+1)/Ie[0],We=ct*ue,Ge=ct*_e,Ye=ye/(-ue+_e),Ze=Ye*-ue;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ze),H.translateZ(Ye),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ge[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const V=ct+Ye,pt=re+Ye,it=We-Ze,z=Ge+(ye-Ze),C=ce*re/pt*V,Y=fe*re/pt*V;H.projectionMatrix.makePerspective(it,z,C,Y,V,pt),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function $(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let q=H.near,ee=H.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),R.near=A.near=T.near=q,R.far=A.far=T.far=ee,(P!==R.near||D!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,D=R.far),R.layers.mask=H.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;const ye=H.parent,ge=R.cameras;$(R,ye);for(let Ie=0;Ie<ge.length;Ie++)$(ge[Ie],ye);ge.length===2?B(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),w===null&&H.isPerspectiveCamera&&(w={camera:H,fov:H.fov,zoom:H.zoom}),Q(H,R,ye)};function Q(H,q,ee){ee===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(ee.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Fs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return d[H]};let le=null;function xe(H,q){if(f=q.getViewerPose(c||o),g=q,f!==null){const ee=f.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let ye=!1;ee.length!==R.cameras.length&&(R.cameras.length=0,ye=!0);for(let re=0;re<ee.length;re++){const ce=ee[re];let fe=null;if(u!==null)fe=u.getViewport(ce);else{const _e=h.getViewSubImage(p,ce);fe=_e.viewport,re===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let ue=L[re];ue===void 0&&(ue=new pn,ue.layers.enable(re),ue.viewport=new Pt,L[re]=ue),ue.matrix.fromArray(ce.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ce.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(fe.x,fe.y,fe.width,fe.height),re===0&&(R.matrix.copy(ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ye===!0&&R.cameras.push(ue)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const re=h.getDepthInformation(ee[0]);re&&re.isValid&&re.texture&&m.init(re,r.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<ee.length;re++){const ce=ee[re].camera;if(ce){let fe=d[ce];fe||(fe=new Vu,d[ce]=fe);const ue=h.getCameraImage(ce);fe.sourceTexture=ue}}}}for(let ee=0;ee<y.length;ee++){const ye=S[ee],ge=y[ee];ye!==null&&ge!==void 0&&ge.update(ye,q,c||o)}le&&le(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}const me=new ih;me.setAnimationLoop(xe),this.setAnimationLoop=function(H){le=H},this.dispose=function(){}}}const rx=new Ke,fh=new $e;fh.set(-1,0,0,0,1,0,0,0,1);function sx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ju(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,b,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),b=M.envMap,x=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fh),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ox(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const S=y.program;n.uniformBlockBinding(x,S)}function c(x,y){let S=r[x.id];S===void 0&&(m(x),S=f(x),r[x.id]=S,x.addEventListener("dispose",M));const E=y.program;n.updateUBOMapping(x,E);const _=e.render.frame;s[x.id]!==_&&(p(x),s[x.id]=_)}function f(x){const y=h();x.__bindingPointIndex=y;const S=i.createBuffer(),E=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const y=r[x.id],S=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let _=0,w=S.length;_<w;_++){const T=S[_];if(Array.isArray(T))for(let A=0,L=T.length;A<L;A++)u(T[A],_,A,E);else u(T,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,S,E){if(v(x,y,S,E)===!0){const _=x.__offset,w=x.value;if(Array.isArray(w)){let T=0;for(let A=0;A<w.length;A++){const L=w[A],R=d(L);g(L,x.__data,T),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(T+=R.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function g(x,y,S){typeof x=="number"||typeof x=="boolean"?y[0]=x:x.isMatrix3?(y[0]=x.elements[0],y[1]=x.elements[1],y[2]=x.elements[2],y[3]=0,y[4]=x.elements[3],y[5]=x.elements[4],y[6]=x.elements[5],y[7]=0,y[8]=x.elements[6],y[9]=x.elements[7],y[10]=x.elements[8],y[11]=0):ArrayBuffer.isView(x)?y.set(new x.constructor(x.buffer,x.byteOffset,y.length)):x.toArray(y,S)}function v(x,y,S,E){const _=x.value,w=y+"_"+S;if(E[w]===void 0)return typeof _=="number"||typeof _=="boolean"?E[w]=_:ArrayBuffer.isView(_)?E[w]=_.slice():E[w]=_.clone(),!0;{const T=E[w];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(x){const y=x.uniforms;let S=0;const E=16;for(let w=0,T=y.length;w<T;w++){const A=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,R=A.length;L<R;L++){const P=A[L],D=Array.isArray(P.value)?P.value:[P.value];for(let U=0,O=D.length;U<O;U++){const X=D[U],N=d(X),F=S%E,B=F%N.boundary,$=F+B;S+=B,$!==0&&E-$<N.storage&&(S+=E-$),P.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=N.storage}}}const _=S%E;return _>0&&(S+=E-_),x.__size=S,x.__cache={},this}function d(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),y}function M(x){const y=x.target;y.removeEventListener("dispose",M);const S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function b(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:b}}const ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function lx(){return Wn===null&&(Wn=new Os(ax,16,16,ir,Vt),Wn.name="DFG_LUT",Wn.minFilter=Rt,Wn.magFilter=Rt,Wn.wrapS=zn,Wn.wrapT=zn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class cx{constructor(e={}){const{canvas:t=bd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:u=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=u,m=new Set([bc,Sc,Mc]),d=new Set([mn,jn,Ls,Is,_c,yc]),M=new Uint32Array(4),b=new Int32Array(4),x=new k;let y=null,S=null;const E=[],_=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let A=!1,L=null,R=null,P=null,D=null;this._outputColorSpace=an;let U=0,O=0,X=null,N=-1,F=null;const B=new Pt,$=new Pt;let Q=null;const le=new Le(0);let xe=0,me=t.width,H=t.height,q=1,ee=null,ye=null;const ge=new Pt(0,0,me,H),Ie=new Pt(0,0,me,H);let ct=!1;const re=new ca;let ce=!1,fe=!1;const ue=new Ke,_e=new k,We=new Pt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function Ze(){return X===null?q:1}let V=n;function pt(I,G){return t.getContext(I,G)}let it,z,C,Y,J,te,he,ve,ne,se,Me,ke,Ee,Se,Ve,Xe,Je,W,be,ie,we,Pe,ae;try{const I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",An,!1),V===null){const G="webgl2";if(V=pt(G,I),V===null)throw pt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(I){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),at("WebGLRenderer: "+I.message),I}function He(){it=new l1(V),it.init(),we=new jv(V,it),z=new Qg(V,it,e,we),C=new Jv(V,it),z.reversedDepthBuffer&&p&&C.buffers.depth.setReversed(!0),R=V.createFramebuffer(),P=V.createFramebuffer(),D=V.createFramebuffer(),Y=new u1(V),J=new Ov,te=new Qv(V,it,C,J,z,we,Y),he=new a1(T),ve=new dm(V),Pe=new Kg(V,ve),ne=new c1(V,ve,Y,Pe),se=new d1(V,ne,ve,Pe,Y),W=new h1(V,z,te),Ve=new jg(J),Me=new Fv(T,he,it,z,Pe,Ve),ke=new sx(T,J),Ee=new Bv,Se=new Xv(it),Je=new Zg(T,he,C,se,g,l),Xe=new Kv(T,se,z),ae=new ox(V,Y,z,C),be=new Jg(V,it,Y),ie=new f1(V,it,Y),Y.programs=Me.programs,T.capabilities=z,T.extensions=it,T.properties=J,T.renderLists=Ee,T.shadowMap=Xe,T.state=C,T.info=Y}v!==mn&&(w=new m1(v,t.width,t.height,a,r,s));const ze=new ix(T,V);this.xr=ze,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const I=it.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=it.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(me,H,!1))},this.getSize=function(I){return I.set(me,H)},this.setSize=function(I,G,j=!0){if(ze.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=I,H=G,t.width=Math.floor(I*q),t.height=Math.floor(G*q),j===!0&&(t.style.width=I+"px",t.style.height=G+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(me*q,H*q).floor()},this.setDrawingBufferSize=function(I,G,j){me=I,H=G,q=j,t.width=Math.floor(I*j),t.height=Math.floor(G*j),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(v===mn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(ge)},this.setViewport=function(I,G,j,Z){I.isVector4?ge.set(I.x,I.y,I.z,I.w):ge.set(I,G,j,Z),C.viewport(B.copy(ge).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(Ie)},this.setScissor=function(I,G,j,Z){I.isVector4?Ie.set(I.x,I.y,I.z,I.w):Ie.set(I,G,j,Z),C.scissor($.copy(Ie).multiplyScalar(q).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(I){C.setScissorTest(ct=I)},this.setOpaqueSort=function(I){ee=I},this.setTransparentSort=function(I){ye=I},this.getClearColor=function(I){return I.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,j=!0){let Z=0;if(I){let K=!1;if(X!==null){const Ce=X.texture.format;K=m.has(Ce)}if(K){const Ce=X.texture.type,Ne=d.has(Ce),Ae=Je.getClearColor(),Fe=Je.getClearAlpha(),Be=Ae.r,et=Ae.g,rt=Ae.b;Ne?(M[0]=Be,M[1]=et,M[2]=rt,M[3]=Fe,V.clearBufferuiv(V.COLOR,0,M)):(b[0]=Be,b[1]=et,b[2]=rt,b[3]=Fe,V.clearBufferiv(V.COLOR,0,b))}else Z|=V.COLOR_BUFFER_BIT}G&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Je.dispose(),Ee.dispose(),Se.dispose(),J.dispose(),he.dispose(),se.dispose(),Pe.dispose(),ae.dispose(),Me.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",$c),ze.removeEventListener("sessionend",Zc),Gi.stop()};function St(I){I.preventDefault(),ff("WebGLRenderer: Context Lost."),A=!0}function mt(){ff("WebGLRenderer: Context Restored."),A=!1;const I=Y.autoReset,G=Xe.enabled,j=Xe.autoUpdate,Z=Xe.needsUpdate,K=Xe.type;He(),Y.autoReset=I,Xe.enabled=G,Xe.autoUpdate=j,Xe.needsUpdate=Z,Xe.type=K}function An(I){at("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Vn(I){const G=I.target;G.removeEventListener("dispose",Vn),Uh(G)}function Uh(I){Fh(I),J.remove(I)}function Fh(I){const G=J.get(I).programs;G!==void 0&&(G.forEach(function(j){Me.releaseProgram(j)}),I.isShaderMaterial&&Me.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,j,Z,K,Ce){G===null&&(G=Ge);const Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ae=Bh(I,G,j,Z,K);C.setMaterial(Z,Ne);let Fe=j.index,Be=1;if(Z.wireframe===!0){if(Fe=ne.getWireframeAttribute(j),Fe===void 0)return;Be=2}const et=j.drawRange,rt=j.attributes.position;let Oe=et.start*Be,gt=(et.start+et.count)*Be;Ce!==null&&(Oe=Math.max(Oe,Ce.start*Be),gt=Math.min(gt,(Ce.start+Ce.count)*Be)),Fe!==null?(Oe=Math.max(Oe,0),gt=Math.min(gt,Fe.count)):rt!=null&&(Oe=Math.max(Oe,0),gt=Math.min(gt,rt.count));const Ft=gt-Oe;if(Ft<0||Ft===1/0)return;Pe.setup(K,Z,Ae,j,Fe);let Et,yt=be;if(Fe!==null&&(Et=ve.get(Fe),yt=ie,yt.setIndex(Et)),K.isMesh)Z.wireframe===!0?(C.setLineWidth(Z.wireframeLinewidth*Ze()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(K.isLine){let $t=Z.linewidth;$t===void 0&&($t=1),C.setLineWidth($t*Ze()),K.isLineSegments?yt.setMode(V.LINES):K.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else K.isPoints?yt.setMode(V.POINTS):K.isSprite&&yt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(it.get("WEBGL_multi_draw"))yt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $t=K._multiDrawStarts,De=K._multiDrawCounts,rn=K._multiDrawCount,ft=Fe?ve.get(Fe).bytesPerElement:1,xn=J.get(Z).currentProgram.getUniforms();for(let Hn=0;Hn<rn;Hn++)xn.setValue(V,"_gl_DrawID",Hn),yt.render($t[Hn]/ft,De[Hn])}else if(K.isInstancedMesh)yt.renderInstances(Oe,Ft,K.count);else if(j.isInstancedBufferGeometry){const $t=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,$t);yt.renderInstances(Oe,Ft,De)}else yt.render(Oe,Ft)};function Yc(I,G,j,Z){L!==null&&I.isNodeMaterial&&L.setObject(Z,I),ce===!0&&Ve.setState(I,j,!1),I.transparent===!0&&I.side===At&&I.forceSinglePass===!1?(I.side=tn,I.needsUpdate=!0,io(I,G,Z),I.side=tr,I.needsUpdate=!0,io(I,G,Z),I.side=At):io(I,G,Z)}this.compile=function(I,G,j=null){j===null&&(j=I),L!==null&&L.renderStart(I,G,j),S=Se.get(j),S.init(G),_.push(S),j.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),I!==j&&I.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),fe=this.localClippingEnabled,ce=Ve.init(this.clippingPlanes,fe),ce===!0&&Ve.setGlobalState(this.clippingPlanes,G),L!==null&&Xe.render(S.state.shadowsArray,j,G);const Z=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){const Ae=Ce[Ne];Yc(Ae,j,G,K),Z.add(Ae)}else Yc(Ce,j,G,K),Z.add(Ce)}),S=_.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(I,G,j=null){const Z=this.compile(I,G,j);return new Promise(K=>{function Ce(){if(Z.forEach(function(Ne){const Fe=J.get(Ne).currentProgram;(Fe===void 0||Fe.isReady())&&Z.delete(Ne)}),Z.size===0){K(I);return}setTimeout(Ce,10)}it.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ya=null;function Oh(I){ya&&ya(I)}function $c(){Gi.stop()}function Zc(){Gi.start()}const Gi=new ih;Gi.setAnimationLoop(Oh),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(I){ya=I,ze.setAnimationLoop(I),I===null?Gi.stop():Gi.start()},ze.addEventListener("sessionstart",$c),ze.addEventListener("sessionend",Zc),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(I,G);const j=ze.enabled===!0&&ze.isPresenting===!0,Z=w!==null&&(X===null||j)&&w.begin(T,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(G),G=ze.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,G,X),S=Se.get(I,_.length),S.init(G),S.state.textureUnits=te.getTextureUnits(),_.push(S),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),re.setFromProjectionMatrix(ue,Kn,G.reversedDepth),fe=this.localClippingEnabled,ce=Ve.init(this.clippingPlanes,fe),y=Ee.get(I,E.length),y.init(),E.push(y),ze.enabled===!0&&ze.isPresenting===!0){const Ne=T.xr.getDepthSensingMesh();Ne!==null&&Ma(Ne,G,-1/0,T.sortObjects)}Ma(I,G,0,T.sortObjects),y.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&y.sort(ee,ye),Ye=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Ye&&Je.addToRenderList(y,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&Ve.beginShadows();const K=S.state.shadowsArray;if(Xe.render(K,I,G),ce===!0&&Ve.endShadows(),(Z&&w.hasRenderPass())===!1){const Ne=y.opaque,Ae=y.transmissive;if(S.setupLights(),G.isArrayCamera){const Fe=G.cameras;if(Ae.length>0)for(let Be=0,et=Fe.length;Be<et;Be++){const rt=Fe[Be];Jc(Ne,Ae,I,rt)}Ye&&Je.render(I);for(let Be=0,et=Fe.length;Be<et;Be++){const rt=Fe[Be];Kc(y,I,rt,rt.viewport)}}else Ae.length>0&&Jc(Ne,Ae,I,G),Ye&&Je.render(I),Kc(y,I,G)}X!==null&&O===0&&(te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X)),Z&&w.end(T),I.isScene===!0&&I.onAfterRender(T,I,G),Pe.resetDefaultState(),N=-1,F=null,_.pop(),_.length>0?(S=_[_.length-1],te.setTextureUnits(S.state.textureUnits),ce===!0&&Ve.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,L!==null&&L.renderEnd()};function Ma(I,G,j,Z){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLightProbeGrid)S.pushLightProbeGrid(I);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(re)){Z&&We.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ue);const Ne=se.update(I),Ae=I.material;Ae.visible&&y.push(I,Ne,Ae,j,We.z,null,G)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(re))){const Ne=se.update(I),Ae=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),We.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),We.copy(Ne.boundingSphere.center)),We.applyMatrix4(I.matrixWorld).applyMatrix4(ue)),Array.isArray(Ae)){const Fe=Ne.groups;for(let Be=0,et=Fe.length;Be<et;Be++){const rt=Fe[Be],Oe=Ae[rt.materialIndex];Oe&&Oe.visible&&y.push(I,Ne,Oe,j,We.z,rt,G)}}else Ae.visible&&y.push(I,Ne,Ae,j,We.z,null,G)}}const Ce=I.children;for(let Ne=0,Ae=Ce.length;Ne<Ae;Ne++)Ma(Ce[Ne],G,j,Z)}function Kc(I,G,j,Z){const{opaque:K,transmissive:Ce,transparent:Ne}=I;S.setupLightsView(j),ce===!0&&Ve.setGlobalState(T.clippingPlanes,j),Z&&C.viewport(B.copy(Z)),K.length>0&&no(K,G,j),Ce.length>0&&no(Ce,G,j),Ne.length>0&&no(Ne,G,j),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Jc(I,G,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Oe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new nn(1,1,{generateMipmaps:!0,type:Oe?Vt:mn,minFilter:zi,samples:Math.max(4,z.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Ce=S.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||B;Ce.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);const Ae=T.getRenderTarget(),Fe=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(Ce),T.getClearColor(le),xe=T.getClearAlpha(),xe<1&&T.setClearColor(16777215,.5),T.clear(),Ye&&Je.render(j);const et=T.toneMapping;T.toneMapping=Qn;const rt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ce===!0&&Ve.setGlobalState(T.clippingPlanes,Z),no(I,j,Z),te.updateMultisampleRenderTarget(Ce),te.updateRenderTargetMipmap(Ce),it.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let gt=0,Ft=G.length;gt<Ft;gt++){const Et=G[gt],{object:yt,geometry:$t,material:De,group:rn}=Et;if(De.side===At&&yt.layers.test(Z.layers)){const ft=De.side;De.side=tn,De.needsUpdate=!0,Qc(yt,j,Z,$t,De,rn),De.side=ft,De.needsUpdate=!0,Oe=!0}}Oe===!0&&(te.updateMultisampleRenderTarget(Ce),te.updateRenderTargetMipmap(Ce))}T.setRenderTarget(Ae,Fe,Be),T.setClearColor(le,xe),rt!==void 0&&(Z.viewport=rt),T.toneMapping=et}function no(I,G,j){const Z=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ce=I.length;K<Ce;K++){const Ne=I[K],{object:Ae,geometry:Fe,group:Be}=Ne;let et=Ne.material;et.allowOverride===!0&&Z!==null&&(et=Z),Ae.layers.test(j.layers)&&Qc(Ae,G,j,Fe,et,Be)}}function Qc(I,G,j,Z,K,Ce){L!==null&&K.isNodeMaterial&&L.setObject(I,K),I.onBeforeRender(T,G,j,Z,K,Ce),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(T,G,j,Z,I,Ce),K.transparent===!0&&K.side===At&&K.forceSinglePass===!1?(K.side=tn,K.needsUpdate=!0,T.renderBufferDirect(j,G,Z,K,I,Ce),K.side=tr,K.needsUpdate=!0,T.renderBufferDirect(j,G,Z,K,I,Ce),K.side=At):T.renderBufferDirect(j,G,Z,K,I,Ce),I.onAfterRender(T,G,j,Z,K,Ce)}function io(I,G,j){G.isScene!==!0&&(G=Ge);const Z=J.get(I),K=S.state.lights,Ce=S.state.shadowsArray,Ne=K.state.version,Ae=Me.getParameters(I,K.state,Ce,G,j,S.state.lightProbeGridArray),Fe=Me.getProgramCacheKey(Ae);let Be=Z.programs;Z.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;const et=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Z.envMap=he.get(I.envMap||Z.environment,et),Z.envMapRotation=Z.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Be===void 0&&(I.addEventListener("dispose",Vn),Be=new Map,Z.programs=Be);let rt=Be.get(Fe);if(rt!==void 0){if(Z.currentProgram===rt&&Z.lightsStateVersion===Ne)return ef(I,Ae),rt}else Ae.uniforms=Me.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,j,Ae),I.onBeforeCompile(Ae,T),rt=Me.acquireProgram(Ae,Fe),Be.set(Fe,rt),Z.uniforms=Ae.uniforms;const Oe=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=Ve.uniform),ef(I,Ae),Z.needsLights=Vh(I),Z.lightsStateVersion=Ne,Z.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.lightProbe.value=K.state.probe,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=S.state.lightProbeGridArray.length>0,Z.currentProgram=rt,Z.uniformsList=null,rt}function jc(I){if(I.uniformsList===null){const G=I.currentProgram.getUniforms();I.uniformsList=Wo.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function ef(I,G){const j=J.get(I);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function zh(I,G){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;x.setFromMatrixPosition(G.matrixWorld);for(let j=0,Z=I.length;j<Z;j++){const K=I[j];if(K.texture!==null&&K.boundingBox.containsPoint(x))return K}return null}function Bh(I,G,j,Z,K){G.isScene!==!0&&(G=Ge),te.resetTextureUnits();const Ce=G.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Ae=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:st.workingColorSpace,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=he.get(Z.envMap||Ne,Fe),et=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,rt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color;let Et=Qn;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Et=T.toneMapping);const yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$t=yt!==void 0?yt.length:0,De=J.get(Z),rn=S.state.lights;if(ce===!0&&(fe===!0||I!==F)){const bt=I===F&&Z.id===N;Ve.setState(Z,I,bt)}let ft=!1;Z.version===De.__version?(De.needsLights&&De.lightsStateVersion!==rn.state.version||De.outputColorSpace!==Ae||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==Be||Z.fog===!0&&De.fog!==Ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ve.numPlanes||De.numIntersection!==Ve.numIntersection)||De.vertexAlphas!==et||De.vertexTangents!==rt||De.morphTargets!==Oe||De.morphNormals!==gt||De.morphColors!==Ft||De.toneMapping!==Et||De.morphTargetsCount!==$t||!!De.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,De.__version=Z.version);let xn=De.currentProgram;ft===!0&&(xn=io(Z,G,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,xn,De));let Hn=!1,Ai=!1,mr=!1;const xt=xn.getUniforms(),It=De.uniforms;if(C.useProgram(xn.program)&&(Hn=!0,Ai=!0,mr=!0),Z.id!==N&&(N=Z.id,Ai=!0),De.needsLights){const bt=zh(S.state.lightProbeGridArray,K);De.lightProbeGrid!==bt&&(De.lightProbeGrid=bt,Ai=!0)}if(Hn||F!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",I.projectionMatrix),xt.setValue(V,"viewMatrix",I.matrixWorldInverse);const Ri=xt.map.cameraPosition;Ri!==void 0&&Ri.setValue(V,_e.setFromMatrixPosition(I.matrixWorld)),z.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),F!==I&&(F=I,Ai=!0,mr=!0)}if(De.needsLights&&(rn.state.sunShadowMap.length>0&&xt.setValue(V,"sunShadowMap",rn.state.sunShadowMap,te),rn.state.directionalShadowMap.length>0&&xt.setValue(V,"directionalShadowMap",rn.state.directionalShadowMap,te),rn.state.spotShadowMap.length>0&&xt.setValue(V,"spotShadowMap",rn.state.spotShadowMap,te),rn.state.pointShadowMap.length>0&&xt.setValue(V,"pointShadowMap",rn.state.pointShadowMap,te)),K.isSkinnedMesh){xt.setOptional(V,K,"bindMatrix"),xt.setOptional(V,K,"bindMatrixInverse");const bt=K.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),xt.setValue(V,"boneTexture",bt.boneTexture,te))}K.isBatchedMesh&&(xt.setOptional(V,K,"batchingTexture"),xt.setValue(V,"batchingTexture",K._matricesTexture,te),xt.setOptional(V,K,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",K._indirectTexture,te),xt.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",K._colorsTexture,te));const Ci=j.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&W.update(K,j,xn),(Ai||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,xt.setValue(V,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(It.envMapIntensity.value=G.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=lx()),Ai){if(xt.setValue(V,"toneMappingExposure",T.toneMappingExposure),De.needsLights&&kh(It,mr),Ce&&Z.fog===!0&&ke.refreshFogUniforms(It,Ce),ke.refreshMaterialUniforms(It,Z,q,H,S.state.transmissionRenderTarget[I.id]),De.needsLights&&De.lightProbeGrid){const bt=De.lightProbeGrid;It.probesSH.value=bt.texture,It.probesMin.value.copy(bt.boundingBox.min),It.probesMax.value.copy(bt.boundingBox.max),It.probesResolution.value.copy(bt.resolution)}Wo.upload(V,jc(De),It,te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Wo.upload(V,jc(De),It,te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(V,"center",K.center),xt.setValue(V,"modelViewMatrix",K.modelViewMatrix),xt.setValue(V,"normalMatrix",K.normalMatrix),xt.setValue(V,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const bt=Z.uniformsGroups;for(let Ri=0,gr=bt.length;Ri<gr;Ri++){const nf=bt[Ri];ae.update(nf,xn),ae.bind(nf,xn)}}return xn}function kh(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Vh(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,G,j){const Z=J.get(I);Z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(I.texture).__webglTexture=G,J.get(I.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){const j=J.get(I);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,j=0){X=I,U=G,O=j;let Z=null,K=!1,Ce=!1;if(I){const Ae=J.get(I);if(Ae.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(V.FRAMEBUFFER,Ae.__webglFramebuffer),B.copy(I.viewport),$.copy(I.scissor),Q=I.scissorTest,C.viewport(B),C.scissor($),C.setScissorTest(Q),N=-1;return}else if(Ae.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(Ae.__hasExternalTextures)te.rebindTextures(I,J.get(I.texture).__webglTexture,J.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const et=I.depthTexture;if(Ae.__boundDepthTexture!==et){if(et!==null&&J.has(et)&&(I.width!==et.image.width||I.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}const Fe=I.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);const Be=J.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Be[G])?Z=Be[G][j]:Z=Be[G],K=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?Z=J.get(I).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[j]:Z=Be,B.copy(I.viewport),$.copy(I.scissor),Q=I.scissorTest}else B.copy(ge).multiplyScalar(q).floor(),$.copy(Ie).multiplyScalar(q).floor(),Q=ct;if(j!==0&&(Z=R),C.bindFramebuffer(V.FRAMEBUFFER,Z)&&C.drawBuffers(I,Z),C.viewport(B),C.scissor($),C.setScissorTest(Q),K){const Ae=J.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,j)}else if(Ce){const Ae=G;for(let Fe=0;Fe<I.textures.length;Fe++){const Be=J.get(I.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,j,Ae)}}else if(I!==null&&j!==0){const Ae=J.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,j)}N=-1};function tf(I){const G=J.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=z.textureFormatReadable(I.format),G.__typeReadable=z.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,j,Z,K,Ce,Ne,Ae=0){if(!(I&&I.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe){C.bindFramebuffer(V.FRAMEBUFFER,Fe);try{const Be=I.textures[Ae],et=Be.format,rt=Be.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);const Oe=tf(Be);if(Oe.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-Z&&j>=0&&j<=I.height-K&&V.readPixels(G,j,Z,K,we.convert(et),we.convert(rt),Ce)}finally{const Be=X!==null?J.get(X).__webglFramebuffer:null;C.bindFramebuffer(V.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(I,G,j,Z,K,Ce,Ne,Ae=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe)if(G>=0&&G<=I.width-Z&&j>=0&&j<=I.height-K){C.bindFramebuffer(V.FRAMEBUFFER,Fe);const Be=I.textures[Ae],et=Be.format,rt=Be.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);const Oe=tf(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,Ce.byteLength,V.STREAM_READ),V.readPixels(G,j,Z,K,we.convert(et),we.convert(rt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Ft=X!==null?J.get(X).__webglFramebuffer:null;C.bindFramebuffer(V.FRAMEBUFFER,Ft);const Et=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wd(V,Et,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ce),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(gt),V.deleteSync(Et),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,j=0){const Z=Math.pow(2,-j),K=Math.floor(I.image.width*Z),Ce=Math.floor(I.image.height*Z),Ne=G!==null?G.x:0,Ae=G!==null?G.y:0;te.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Ne,Ae,K,Ce),C.unbindTexture()},this.copyTextureToTexture=function(I,G,j=null,Z=null,K=0,Ce=0){let Ne,Ae,Fe,Be,et,rt,Oe,gt,Ft;const Et=I.isCompressedTexture?I.mipmaps[Ce]:I.image;if(j!==null)Ne=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,et=j.min.y,rt=j.isBox3?j.min.z:0;else{const It=Math.pow(2,-K);Ne=Math.floor(Et.width*It),Ae=Math.floor(Et.height*It),I.isDataArrayTexture?Fe=Et.depth:I.isData3DTexture?Fe=Math.floor(Et.depth*It):Fe=1,Be=0,et=0,rt=0}Z!==null?(Oe=Z.x,gt=Z.y,Ft=Z.z):(Oe=0,gt=0,Ft=0);const yt=we.convert(G.format),$t=we.convert(G.type);let De;G.isData3DTexture?(te.setTexture3D(G,0),De=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(te.setTexture2DArray(G,0),De=V.TEXTURE_2D_ARRAY):(te.setTexture2D(G,0),De=V.TEXTURE_2D),C.activeTexture(V.TEXTURE0),C.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const rn=C.getParameter(V.UNPACK_ROW_LENGTH),ft=C.getParameter(V.UNPACK_IMAGE_HEIGHT),xn=C.getParameter(V.UNPACK_SKIP_PIXELS),Hn=C.getParameter(V.UNPACK_SKIP_ROWS),Ai=C.getParameter(V.UNPACK_SKIP_IMAGES);C.pixelStorei(V.UNPACK_ROW_LENGTH,Et.width),C.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Et.height),C.pixelStorei(V.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(V.UNPACK_SKIP_ROWS,et),C.pixelStorei(V.UNPACK_SKIP_IMAGES,rt);const mr=I.isDataArrayTexture||I.isData3DTexture,xt=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){const It=J.get(I),Ci=J.get(G),bt=J.get(It.__renderTarget),Ri=J.get(Ci.__renderTarget);C.bindFramebuffer(V.READ_FRAMEBUFFER,bt.__webglFramebuffer),C.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let gr=0;gr<Fe;gr++)mr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,J.get(I).__webglTexture,K,rt+gr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,J.get(G).__webglTexture,Ce,Ft+gr)),V.blitFramebuffer(Be,et,Ne,Ae,Oe,gt,Ne,Ae,V.DEPTH_BUFFER_BIT,V.NEAREST);C.bindFramebuffer(V.READ_FRAMEBUFFER,null),C.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||I.isRenderTargetTexture||J.has(I)){const It=J.get(I),Ci=J.get(G);C.bindFramebuffer(V.READ_FRAMEBUFFER,P),C.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let bt=0;bt<Fe;bt++)mr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,K,rt+bt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,It.__webglTexture,K),xt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ci.__webglTexture,Ce,Ft+bt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ci.__webglTexture,Ce),K!==0?V.blitFramebuffer(Be,et,Ne,Ae,Oe,gt,Ne,Ae,V.COLOR_BUFFER_BIT,V.NEAREST):xt?V.copyTexSubImage3D(De,Ce,Oe,gt,Ft+bt,Be,et,Ne,Ae):V.copyTexSubImage2D(De,Ce,Oe,gt,Be,et,Ne,Ae);C.bindFramebuffer(V.READ_FRAMEBUFFER,null),C.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else xt?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(De,Ce,Oe,gt,Ft,Ne,Ae,Fe,yt,$t,Et.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(De,Ce,Oe,gt,Ft,Ne,Ae,Fe,yt,Et.data):V.texSubImage3D(De,Ce,Oe,gt,Ft,Ne,Ae,Fe,yt,$t,Et):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ce,Oe,gt,Ne,Ae,yt,$t,Et.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ce,Oe,gt,Et.width,Et.height,yt,Et.data):V.texSubImage2D(V.TEXTURE_2D,Ce,Oe,gt,Ne,Ae,yt,$t,Et);C.pixelStorei(V.UNPACK_ROW_LENGTH,rn),C.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft),C.pixelStorei(V.UNPACK_SKIP_PIXELS,xn),C.pixelStorei(V.UNPACK_SKIP_ROWS,Hn),C.pixelStorei(V.UNPACK_SKIP_IMAGES,Ai),Ce===0&&G.generateMipmaps&&V.generateMipmap(De),C.unbindTexture()},this.initRenderTarget=function(I){J.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){U=0,O=0,X=null,C.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class ts{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fx=new js(-1,1,1,-1,0,1);class ux extends ht{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const hx=new ux;class Nc{constructor(e){this._mesh=new Tt(hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ma extends ts{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vs.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function dx(){return new ma({name:"BodycamOptics",uniforms:{tDiffuse:{value:null},uEnabled:{value:!0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform bool uEnabled;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (!uEnabled) {
          gl_FragColor = texture2D(tDiffuse, vUv);
          return;
        }
        vec2 d = vUv - .5;
        float r2 = 2.0 * dot(d,d);
        float r = sqrt(r2);
        vec2 axis = d / max(length(d), .00001);
        // Use centered UV units for the barrel polynomial, corner units
        // for falloff. Even the outermost dispersion tap stays in frame.
        const float k1 = 0.142, k2 = 0.026;
        float q = .5 * r2;
        vec2 uv = .5 + d * 0.905 * (1. + q * (k1 + k2*q));
        vec2 split = axis * (0.0068 * .5 * pow(r, 2.1));
        vec2 blur = axis * smoothstep(0.32, 1.0, r) * 0.0040;
        vec4 center = texture2D(tDiffuse, uv);
        vec3 inner = texture2D(tDiffuse, uv - split).rgb;
        vec3 outer = texture2D(tDiffuse, uv + split).rgb;
        vec3 nearTap = texture2D(tDiffuse, uv - blur).rgb;
        vec3 farTap = texture2D(tDiffuse, uv + blur).rgb;
        // Keep the center razor sharp; disperse and soften only the outer rim.
        vec3 c = vec3(.10*center.r + .52*outer.r + .38*farTap.r,
                      .50*center.g + .25*(nearTap.g + farTap.g),
                      .10*center.b + .52*inner.b + .38*nearTap.b);
        float luma = dot(c, vec3(.2126,.7152,.0722));
        c *= 1. + .34 * (luma - .56) * (1. - luma);
        c = mix(c, smoothstep(vec3(.02), vec3(.98), c), .22);
        float vignette = 1.0 - 0.44 * pow(r, 2.35);
        vec3 seed = fract(vec3(gl_FragCoord.xy * .1031, fract(uTime * 7.13)));
        seed += dot(seed, seed.yzx + 33.33);
        float noise = fract((seed.x + seed.y) * seed.z);
        float grain = 0.021 * (noise-.5) * smoothstep(.0,.15,luma)
                    * (1. - smoothstep(.32,.97,luma));
        gl_FragColor = vec4(c * vignette + grain, center.a);
      }`})}function px(i,e){for(const n of[i.readBuffer,i.writeBuffer]){const r=new rr(n.width,n.height);r.minFilter=r.magFilter=Bt,n.depthTexture=r}const t=new ma({uniforms:{tDiffuse:{value:null},zBuffer:{value:null},inverseLens:{value:null}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform highp sampler2D zBuffer;
      uniform mat4 inverseLens;
      varying vec2 vUv;
      vec3 reconstruct(vec2 uv) {
        vec4 p=inverseLens*vec4(uv*2.-1.,texture2D(zBuffer,uv).r*2.-1.,1.);
        return p.xyz/p.w;
      }
      void main() {
        vec3 color=texture2D(tDiffuse,vUv).rgb;
        vec3 eye=reconstruct(vUv);
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        vec2 pixel=1./vec2(textureSize(zBuffer,0));
        float radius=clamp(-.043*eye.z,.48,2.14);
        float span=min(56.,radius/(-2.*eye.z*inverseLens[1][1]*pixel.y));
        float shadow=0.;
        if(eye.z>-125. && span>1.){
          // Short spirals emphasise the contact points. Quantize offsets
          // to sample at pixel centres and reject disoccluded silhouettes.
          float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec2 ray=vec2(cos(angle),sin(angle));
          for(int i=1;i<=14;i++) {
            float f=float(i)/14.;
            vec2 uv=vUv+round(ray*(1.32+span*f*f))*pixel;
            vec3 diff=reconstruct(uv)-eye;
            float r2=dot(diff,diff);
            float facing=max(0.,dot(n,diff)*inversesqrt(r2+.00001)-.094);
            shadow+=facing*(1.-smoothstep(.05,1.,r2/(radius*radius)));
            ray=mat2(-.7373688,.6754903,-.6754903,-.7373688)*ray;
          }
        }
        float ao=min(.6,.187*shadow)*(1.-smoothstep(59.,119.,-eye.z));
        color*=1.-ao*vec3(1.,.91,.81);
        gl_FragColor=vec4(color,1.);
      }`});return t.material.blending=wn,t.material.depthWrite=!1,t.material.depthTest=!1,t.material.onBeforeRender=()=>{t.uniforms.zBuffer.value=i.readBuffer.depthTexture,t.uniforms.inverseLens.value=e.projectionMatrixInverse},t}const Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class du extends ts{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class mx extends ts{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new oe);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ma(Xo),this.copyPass.material.blending=wn,this.timer=new nh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}du!==void 0&&(o instanceof du?n=!0:o instanceof mx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vx extends ts{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const xx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class or extends ts{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(s,o,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new nn(s,o,{type:Vt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const p=new nn(s,o,{type:Vt,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}const a=xx;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new oe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vs.clone(Xo.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new Ks,this._fsQuad=new Nc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new oe(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new lt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}or.BlurDirectionX=new oe(1,0);or.BlurDirectionY=new oe(0,1);const Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _x extends ts{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vs.clone(Io.uniforms),this.material=new Qu({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new Nc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const yx={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new oe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};class Mx extends ma{constructor(){super(yx)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}}const Do={exposure:.96,threshold:1.32,strength:.14,radius:.34,fxaa:!0};class Sx extends or{setSize(e,t){super.setSize(e/2,t/2)}}function bx(i,e=!1){var E;const t=new cx({antialias:!0,stencil:!0,powerPreference:"high-performance"}),n=()=>Math.min(window.devicePixelRatio,e?1.15:1.5);t.setPixelRatio(n()),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=sa,t.outputColorSpace=an,i.appendChild(t.domElement);const r=new Ac,s=new pn(59,window.innerWidth/window.innerHeight,.12,900),o=new nh,a=new Zl(t),l=new gx(t),c=e?Sx:or,f=new c(t.getSize(new oe),Do.strength,Do.radius,Do.threshold),h=new _x,p=new Mx;l.addPass(new vx(r,s));const u=e?null:px(l,s);u&&l.addPass(u),l.addPass(f),l.addPass(h);const g=dx();l.addPass(g),l.addPass(p);function v({exposure:_,threshold:w,strength:T,radius:A,fxaa:L=!1}=Do){t.toneMappingExposure=_,f.threshold=w,f.strength=T,f.radius=A,p.enabled=!e&&L}v();function m(){s.aspect=window.innerWidth/window.innerHeight,e&&(s.fov=_t.clamp(58/s.aspect**.32,58,74)),s.updateProjectionMatrix()}function d(_){f.enabled=_;const w=_?n():.82;t.setPixelRatio(w),l.setPixelRatio(w)}let M;function b(){m(),t.setSize(window.innerWidth,window.innerHeight),l.setSize(window.innerWidth,window.innerHeight)}function x(){if(!e)return b();cancelAnimationFrame(M),M=requestAnimationFrame(b)}window.addEventListener("resize",x),e&&(window.addEventListener("orientationchange",x),(E=window.visualViewport)==null||E.addEventListener("resize",x));function y(){var _;cancelAnimationFrame(M),window.removeEventListener("resize",x),window.removeEventListener("orientationchange",x),(_=window.visualViewport)==null||_.removeEventListener("resize",x),g.dispose(),p.dispose(),u==null||u.dispose(),f.dispose(),h.dispose(),l.dispose(),a.dispose(),t.dispose()}async function S(){t.setRenderTarget(l.readBuffer);try{t.extensions.has("KHR_parallel_shader_compile")?await t.compileAsync(r,s):t.compile(r,s)}finally{t.setRenderTarget(null)}}return{warmup:S,renderer:t,scene:r,camera:s,timer:o,pmrem:a,setPostProcessing:v,updateProjection:m,setQuality:d,dispose:y,setBodycam(_){g.enabled=g.uniforms.uEnabled.value=_},updateOptics(_){g.uniforms.uTime.value=_},render:()=>l.render()}}function wx(i,e){const t=i.createBuffer(1,Math.floor(i.sampleRate*e),i.sampleRate),n=t.getChannelData(0);let r=0,s=0,o=0,a=0,l=0,c=0,f=0;for(let h=0;h<n.length;h++){const p=2*Math.random()-1;r=.99886*r+p*.0555179,s=.99332*s+p*.0750759,o=.969*o+p*.153852,a=.8665*a+p*.3104856,l=.55*l+p*.5329522,c=-.7616*c-p*.016898;const u=Math.min(1,h/1024,(n.length-h-1)/1024);n[h]=(r+s+o+a+l+c+f+p*.5362)*.11*u,f=p*.115926}return t}function Ex(i=!1){const e=document.getElementById("sound"),t=i?"":" (M)";e.textContent="Mute"+t;const n=window.AudioContext||window.webkitAudioContext;if(!n)return e.hidden=!0,{onEnter(){},update(){},dispose(){}};let r,s,o=!1;const a=[],l=[];function c(g,v){const m=r.createGain();return m.gain.value=g,m.connect(v),m}function f(g,v,m){const d=r.createOscillator();d.frequency.value=g,d.connect(c(v,m)),d.start(),l.push(d)}function h(){r=new n,s=c(0,r.destination);for(const v of[-1,1]){let M=function(b,x,y,S){const E=r.createBiquadFilter();E.type="bandpass",E.frequency.value=b,E.Q.value=x;const _=c(0,d);return m.connect(E).connect(_),f(y*(1+v*.17),S,E.frequency),_.gain};var g=M;const m=r.createBufferSource();m.buffer=wx(r,11+v*1.7),m.loop=!0;const d=r.createStereoPanner();d.pan.value=v*.69,d.connect(s),a.push({side:v,wind:M(530,.64,.064,220),spring:M(1870,2.7,2.56,620),water:M(930,1.1,.34,240),falls:M(290,.72,.13,69),spray:M(2900,1.4,.54,630)}),m.start(),l.push(m)}s.gain.setTargetAtTime(1,r.currentTime,.65)}function p(){o=!o,e.textContent=(o?"Unmute":"Mute")+t,s.gain.setTargetAtTime(o?0:1,r.currentTime,.025)}function u(g){r&&(r.state==="suspended"&&r.resume().catch(()=>{}),g.code==="KeyM"&&!g.repeat&&!g.ctrlKey&&!g.metaKey&&!g.altKey&&p())}return window.addEventListener("pointerdown",u),window.addEventListener("keydown",u),e.addEventListener("click",u),e.addEventListener("click",p),{onEnter(){r||h(),u({})},update({x:g,y:v,z:m},d,M){if(!r)return;const b=Math.min(1,Math.max(0,(v-1.75)/16.5)),x=(y,S)=>1/(1+(y/S)**2);for(const y of a){const S=(w,T)=>w.setTargetAtTime(T,r.currentTime,.24),E=(w,T,A)=>{const L=w-g,R=T-m,P=Math.hypot(L,R);return x(P,A)*(1+.62*y.side*(L*Math.cos(M)-R*Math.sin(M))/(P+1))},_=E(-7,-78,15)+E(7,-78,15)+.56*(E(-18,-78,13)+E(18,-78,13));S(y.wind,.066+.064*b),S(y.water,.05+.16*x(d,4)+.038*x(m+7,24)),S(y.spring,.23*(E(-7,56,8)+E(7,56,8))),S(y.falls,.117*_),S(y.spray,.068*_+.024*x(m+48,12))}},dispose(){window.removeEventListener("pointerdown",u),window.removeEventListener("keydown",u),e.removeEventListener("click",u),e.removeEventListener("click",p);for(const g of l)g.stop();r==null||r.close()}}}function Tx(i,e,t){const n={yaw:0,pitch:.12,keys:new Set,dragging:!1,lastX:0,lastY:0,speed:6.2,sprint:10.5,eyeHeight:1.75},r=i.position.clone();let s=0,o=0,a=0,l=0,c=0;const f=()=>{i.rotation.order="YXZ",i.rotation.y=n.yaw;const x=.0018*(.72*Math.sin(1.37*s)+.28*Math.sin(2.21*s));i.rotation.x=n.pitch+x,i.rotation.z=_t.clamp(l+.0012*Math.sin(.93*s)+5e-4*Math.sin(1.83*s),-.028,.028)};f(),window.addEventListener("keydown",x=>n.keys.add(x.code)),window.addEventListener("keyup",x=>n.keys.delete(x.code)),e.addEventListener("mousedown",x=>{n.dragging=!0,n.lastX=x.clientX,n.lastY=x.clientY}),window.addEventListener("mouseup",()=>{n.dragging=!1}),window.addEventListener("mousemove",x=>{const y=document.pointerLockElement===e;if(!y&&!n.dragging)return;const S=y?x.movementX:x.clientX-n.lastX,E=y?x.movementY:x.clientY-n.lastY;n.lastX=x.clientX,n.lastY=x.clientY,n.yaw-=S*.0022,n.pitch=_t.clamp(n.pitch-E*.0022,-1.15,1.25),f()});const h=new k,p=new k,u=new k,g=new oe;let v,m;function d(){v&&(v.knob.style.transform="",v=null,g.set(0,0))}function M(x,y){const S=x.firstElementChild;function E(w){g.set(w.clientX-v.x,w.clientY-v.y),g.divideScalar(v.radius).clampLength(0,1),S.style.transform=`translate(${g.x*v.radius}px, ${g.y*v.radius}px)`,g.setLength(Math.max(0,(g.length()-.12)/.88))}function _(w){w.cancelable&&w.preventDefault();for(const T of w.changedTouches){const{identifier:A,clientX:L,clientY:R}=T;if(w.type==="touchstart"){const P=x.contains(T.target);if(P||L<innerWidth/2&&R>innerHeight/2){if(v||!y())continue;const D=x.getBoundingClientRect();v={id:A,knob:S,radius:(D.width-S.offsetWidth)/2,x:P?D.left+D.width/2:L,y:P?D.top+D.height/2:R},E(T)}else L>=innerWidth/2&&!m&&y()&&(m={id:A,x:L,y:R})}else w.type==="touchmove"?(A===(v==null?void 0:v.id)&&E(T),A===(m==null?void 0:m.id)&&(n.yaw-=(L-m.x)*.004,n.pitch=_t.clamp(n.pitch-(R-m.y)*.004,-1.15,1.25),m.x=L,m.y=R,f())):(A===(v==null?void 0:v.id)&&d(),A===(m==null?void 0:m.id)&&(m=null))}}for(const w of[e,x])for(const T of["touchstart","touchmove","touchend","touchcancel"])w.addEventListener(T,_,{passive:!1});window.addEventListener("orientationchange",b),document.addEventListener("visibilitychange",b)}function b(){d(),m=null,n.keys.clear(),n.dragging=!1}return window.addEventListener("blur",b),{reset:b,enableTouch:M,setPose(x,y,S){r.copy(x),i.position.copy(r),s=o=a=l=0,c=y,n.yaw=y,n.pitch=S,f()},update(x,y){if(x<=0)return;s+=x;const{x:S,z:E}=r;if(u.set(0,0,0),h.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),p.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),(n.keys.has("KeyW")||n.keys.has("ArrowUp"))&&u.add(h),(n.keys.has("KeyS")||n.keys.has("ArrowDown"))&&u.sub(h),(n.keys.has("KeyD")||n.keys.has("ArrowRight"))&&u.add(p),(n.keys.has("KeyA")||n.keys.has("ArrowLeft"))&&u.sub(p),u.lengthSq()>0&&u.normalize(),g.lengthSq()&&u.addScaledVector(h,-g.y).addScaledVector(p,g.x).clampLength(0,1),u.lengthSq()>0){const D=n.keys.has("ShiftLeft")||n.keys.has("ShiftRight");u.multiplyScalar((D?n.sprint:n.speed)*x),t(r,u)}const{damp:_,clamp:w}=_t;r.y=_(r.y,y(r.x,r.z)+n.eyeHeight,19,x);const T=r.x-S,A=r.z-E,L=Math.hypot(T,A)/(x*n.speed);a=_(a,L,11,x),o+=x*(4.2+2.25*a);const R=(T*p.x+A*p.z)/(x*n.speed),P=(n.yaw-c)/x;c=n.yaw,l=_(l,w(.009*P-.012*R,-.028,.028),8,x),i.position.copy(r).addScaledVector(p,.014*a*Math.sin(o)),i.position.y+=.032*a*Math.sin(2*o),f()}}}function Ax(i,e,t){const n=(o,a)=>Math.hypot(a.x-o.x,a.z-o.z);function r(o,a){const l=Math.ceil(n(o,a)/.17);for(let c=1;c<l;c++)if(!t(o.x+(a.x-o.x)*c/l,o.z+(a.z-o.z)*c/l))return!1;return!0}if(r(i,e))return[i,e];const s=o=>{const a=new Set,l=[],c=(p,u,g)=>{const v=p+u*1024;if(a.has(v))return;const m={x:p/o,z:u/o,parent:g};if(!t(m.x,m.z)){a.add(v);return}if(!r(g,m))return;a.add(v),m.priority=n(m,e);let d=l.length;for(;d>0;){const M=d-1>>1;if(l[M].priority<=m.priority)break;l[d]=l[M],d=M}l[d]=m};function f(){var g;const p=l[0],u=l.pop();if(l.length){let v=0;for(;2*v+1<l.length;){let m=2*v+1;if(((g=l[m+1])==null?void 0:g.priority)<l[m].priority&&m++,u.priority<=l[m].priority)break;l[v]=l[m],v=m}l[v]=u}return p}function h(p){const u=Math.round(p.x*o),g=Math.round(p.z*o);for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++)c(u+v,g+m,p)}for(h(i);l.length;){const p=f();if(p.priority<2&&r(p,e)){const u=[e];let g=e;for(let v=p;v.parent;v=v.parent)r(g,v.parent)||(g=v,u.push(v));return u.concat(i).reverse()}h(p)}return null};return s(1)??s(2)}function Cx(i,e,t,n){const r=i.position.clone(),s=Ax(r,n,t.free);if(!s)return null;const o=i.rotation.y,a=i.rotation.x,l=_t.euclideanModulo(n.yaw-o+Math.PI,2*Math.PI)-Math.PI;let c=0,f=0;const h=s.map((g,v)=>(v&&(c+=Math.hypot(g.x-s[v-1].x,g.z-s[v-1].z)),c)),p=1.1+c/28,u=new k;return g=>{f+=g;const v=_t.smoothstep(f,0,p),m=v*c;let d=1;for(;d<s.length-1&&h[d]<m;)d++;const M=s[d-1],b=s[d],x=(m-h[d-1])/(h[d]-h[d-1]||1),y=_t.lerp(M.x,b.x,x),S=_t.lerp(M.z,b.z,x),E=t.getGroundY(y,S)+1.75;return u.set(y,E+(r.y-t.getGroundY(r.x,r.z)-1.75)*(1-v)+.38*Math.sin(Math.PI*v),S),e.setPose(u,o+v*l,_t.lerp(a,n.pitch,v)-.17*Math.sin(Math.PI*v)),v===1}}function uh({floor:i,air:e,base:t,falloff:n,haze:r,tint:s,key:o,veil:a,sun:l,level:c,depth:f,scaleHeight:h=50,far:p="68.,196.",terraces:u=!1}){return`
  uniform float vistaTime;
  float meanDensity(float y0, float y1, float baseY, float falloff) {
    float hMin = min(y0, y1) - baseY;
    float u = falloff * abs(y1 - y0);
    float integral = u < 1e-3 ? 1.0 - 0.5*u + u*u/6.0 : (1.0 - exp(-u))/u;
    return exp(clamp(-falloff*hMin, -80.0, 20.0)) * integral;
  }
  vec3 twilightFog(vec3 light, vec3 wp) {
    vec3 ray = wp-cameraPosition;
    float path = length(ray);
    float mist = path * ${i} * meanDensity(cameraPosition.y, wp.y, ${t}, ${n});
    float air  = path * ${e} * meanDensity(cameraPosition.y, wp.y, 0., 1./${h}.);
    float tau = air + mist;
    vec3 scatter = (air*vec3(${r}) + mist*vec3(${s})) / max(tau, 1e-6);
    if (path <= 15.) return mix(scatter, light, exp(-tau));

    // A low, cool floor and a separate drifting temperature inversion.
    // sech^2 has a bounded primitive, so even a very steep ray through
    // the thin upper bank cannot turn it into a solid wall.
    float mid = smoothstep(15.,44.,path);
    float farPlane = smoothstep(${p},path);
    vec2 flow = wp.xz + vec2(.41,-.18)*vistaTime;
    float swell = sin(flow.x*.102+flow.y*.063)+.6*sin(.17*flow.y-.031*flow.x);
    vec2 span = (vec2(cameraPosition.y,wp.y)-(${c}+1.35*swell))/${f};
    float dy = span.y-span.x;
    // Subpixel grazing triangles can extrapolate the endpoints far
    // outside the layer. tanh has saturated here at float precision.
    vec2 integrated=tanh(clamp(span,vec2(-9.),vec2(9.)));
    float density = abs(dy)<.002 ? 1.-integrated.x*integrated.x
                                 : (integrated.y-integrated.x)/dy;
    float bank = density*path*(.0029+.0032*farPlane)*(.85+.29*swell);
    float clearAir = air*(.74+1.25*farPlane);
    float valley = mist*(.51+.37*farPlane);
    // High overlooks see the courtyard through a short layer of haze.
    float highLookout=smoothstep(38.,112.,cameraPosition.y);
    float ridge=smoothstep(95.,186.,length(wp.xz));
    float thinning = mix(1.,.31+1.68*ridge,highLookout);
    bank*=thinning;clearAir*=thinning;valley*=thinning;
    float extinction = bank+clearAir+valley;
    // Henyey-Greenstein, g = 0.63, relative to isotropic scattering.
    float mu = clamp(dot(ray/path,normalize(vec3(${o}))),-1.,1.);
    float phase = .6031*pow(1.3969-1.26*mu,-1.5);
    vec3 sky = mix(vec3(${r})*.74,vec3(${r}),farPlane);
    ${u?`
    float altitude=smoothstep(35.,210.,wp.y);
    sky=mix(sky,vec3(.51,.79,.78),smoothstep(0.,.42,altitude));
    sky=mix(sky,vec3(.98,.85,.62),smoothstep(.42,1.,altitude));`:""}
    vec3 glow = (clearAir*sky + valley*vec3(${s})*.74 + bank*vec3(${a}))
                /max(extinction,1e-6) + vec3(${l})*phase;
    return mix(mix(scatter, light, exp(-tau)),mix(glow,light,exp(-extinction)),mid);
  }
`}const ki=uh({floor:".023",air:".0068",base:"-16.",falloff:"1./7.2",key:"12.,19.,6.",haze:".036,.108,.176",tint:".069,.241,.246",veil:".112,.167,.291",sun:".009,.016,.033",level:"-6.",depth:"3.4"});function ar(i,e,t,n="vVistaWorld",r=ki,s={value:0}){return i.fog=!1,i.customProgramCacheKey=()=>e,i.onBeforeCompile=(o,a)=>{o.uniforms.vistaTime=s;const l=`varying vec3 ${n};
`;o.vertexShader=l+o.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      vec4 vistaPosition = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        vistaPosition = instanceMatrix * vistaPosition;
      #endif
      ${n} = (modelMatrix * vistaPosition).xyz;
    `),o.fragmentShader=l+r+o.fragmentShader.replace("#include <fog_fragment>","").replace("#include <tonemapping_fragment>",`
        gl_FragColor.rgb = twilightFog(gl_FragColor.rgb, ${n});
        #include <tonemapping_fragment>
      `),t==null||t(o,a)},i}function hh(i,e,t=i.customProgramCacheKey()){return ar(i,t,i.onBeforeCompile.bind(i),"vVistaWorld",e)}const kn=uh({floor:".0032",air:".0014",base:"0.",falloff:"1./6.5",key:"-.54,.79,-.31",haze:".177,.363,.405",tint:".556,.442,.304",veil:".44,.476,.387",sun:".021,.014,.009",level:"10.5",depth:"3.8",scaleHeight:95,far:"140.,360.",terraces:!0});function Rx(i,e){const t=new lt({name:"Al-kawkab al-durri • distant Ghuraf",uniforms:{time:e},transparent:!0,depthWrite:!1,blending:Si,vertexShader:`
      uniform float time;
      varying vec2 q;
      varying float light;
      void main() {
        vec4 center=modelMatrix*instanceMatrix[3];
        vec4 eye=viewMatrix*center;
        eye.xy+=position.xy*length(instanceMatrix[0].xyz);
        q=uv*2.-1.;
        float phase=dot(center.xz,vec2(.541,.237));
        light=(.79+.16*sin(.87*time+phase)+.05*sin(1.32*time-phase))
              *(1.-smoothstep(65.,180.,cameraPosition.y));
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 q;
      varying float light;
      void main(){
        vec2 p=abs(q);
        float r=length(p);
        float rays=exp(-42.*min(p.x,p.y))*exp(-4.1*r);
        float glint=2.9*exp(-136.*r*r)+.31*exp(-11.*r*r)+1.56*rays;
        // Two short luminous cornices and a narrow interval of crystal.
        vec2 bay=vec2(p.x,abs(q.y+.142));
        float ledge=max(bay.x-.127,abs(bay.y-.048)-.012);
        float rooms=1.-smoothstep(-.01,.01+fwidth(ledge),ledge);
        gl_FragColor=vec4(vec3(.92,1.,1.09),light*(glint+.43*rooms)*(1.-smoothstep(.7,1.,r)));
      }`}),n=[[-296,163,-59,30],[-318,193,19,38],[-281,141,89,27],[-375,233,54,34],[301,151,-65,28],[319,184,-12,37],[287,170,95,32],[369,207,46,30],[144,191,-280,35],[161,159,-272,27],[178,217,-264,32],[212,183,-243,36],[229,144,-231,31],[251,164,-212,29],[-156,214,-294,34],[-198,242,-268,36],[-248,266,-222,38],[-342,278,-128,40],[-412,292,-18,42],[-428,286,104,38],[152,238,-298,35],[204,256,-266,37],[262,272,-216,39],[348,284,-122,40],[418,295,-14,42],[432,288,108,38]],r=new Ti(new vn,t,n.length);r.name=t.name,n.forEach(([s,o,a,l],c)=>r.setMatrixAt(c,new Ke().makeScale(l,l,l).setPosition(s,o,a))),i.add(r)}const{abs:Yt,cos:Ql,hypot:jl,PI:Nn,sin:ec}=Math,{clamp:dh,smoothstep:Gs,lerp:pu}=_t,Ws={x:72,z:89,diagonal:140},dn=-7,hn={x:-10.8,z:43,scale:.88},tc=[[0,83,Nn],[-58,76,3*Nn/4],[-67,0,Nn/2],[-58,-76,Nn/4],[0,-83,0],[58,-76,-Nn/4],[67,0,-Nn/2],[58,76,-3*Nn/4]],Px=[{id:"S",name:"Bab al-Ayman",authenticity:"Sahih",scale:1.18,motif:"halo"},{id:"SW",name:"Bab al-Sadaqah",authenticity:"Sahih",scale:1,motif:"pearl"},{id:"W",name:"Bab al-Rayyan",authenticity:"Sahih",scale:1.1,motif:"veil"},{id:"NW",name:"Bab al-Tawbah",authenticity:"Scholarly",scale:1,motif:"reveal"},{id:"N",name:"Bab al-Salah",authenticity:"Sahih",scale:1.18,motif:"spires"},{id:"NE",name:"Bab al-Radin",authenticity:"Scholarly",scale:1,motif:"emerald"},{id:"E",name:"Bab al-Jihad",authenticity:"Sahih",scale:1.1,motif:"buttresses"},{id:"SE",name:"Bab al-Kazimin al-Ghayz",authenticity:"Scholarly",scale:1,motif:"filigree"}],ph=[[26,18,2.5,15],[17,10,2.5,15],[-26,-34,2.5,15],[-36,-46,3.5,21],[-48,-56,3,18],[-57,-64,2.5,15]],Lx=[[0,8.4],[-36,8.4],[36,8.4]],Uc=[-18,-7,7,18],Ts=-78,Xs=[-7,7],Xt=56;function mh(i){return 4.6+19*(1-Gs(i,26,30))+2.4*(1-Gs(Yt(i-Xt),1.51,5))}const qo=i=>Math.min(Ws.x,Ws.diagonal-Yt(i)),Ix=i=>i>18?1:i>-34?2:3;function Mt(i){let e=0;for(const[t,n,r]of ph){if(i>=t)break;e+=r*Math.min(1,(t-i)/(t-n))}return e}const No=[[-89,7,18,1.75,2],[-80,7,18,2.53,2.8],[-76,7,18,2.53,2.8],[-72,7,18,1.63,1.94],[-65,7,18,1.63,1.94],[-54,6.6,18.3,1.65,2],[-26,6.6,18.3,1.65,2],[-17,6.6,18.3,1.65,2],[-10,10.2,20.8,1.92,2.1],[-4,10.2,20.8,1.92,2.1],[2,6.65,14.9,1.73,2.04],[6,6.65,14.9,1.73,2.04],[18,6.65,14.9,1.82,2.18],[24,6.65,14.9,1.82,2.18],[30,12.9,23,1.91,2.2],[34,12.9,23,1.91,2.2],[42,20.6,30.4,2.3,2.44],[48,20.6,30.4,2.3,2.44],[57,13,23.4,2.15,2.32],[67,6.95,15.5,1.85,2.08],[74,6.95,15.5,1.85,2.08],[84,11.75,22.7,2.625,2.95],[90,12,23,2.7,3]];function en(i,e){const t=i===0||i===3,n=i<2?-1:1;let r=1;for(;r<No.length-1&&e>No[r][0];)r++;const s=No[r-1],o=No[r],a=Gs(e,s[0],o[0]),l=t?2:1,c=dh((e-s[0])/(o[0]-s[0]),0,1),f=t?-.78:-.71,h=o[0]===57?c*c*(c-1):s[0]===57?c*(1-c)**2:0,p=pu(s[l],o[l],a)+f*(o[0]-s[0])*h,u=pu(s[l+2],o[l+2],a),g=Math.max(14-Yt(e+40),t?14-Yt(e-50):0,0),v=.69*Gs(g,0,2),m=4.01*ec(Nn/24*Math.max(0,g-2))**2;return{x:n*p,w:u,sign:n,branch:n*(p+u+m+v),width:v,island:m}}const pr=[];for(const i of[70,32,4,-20,-69])for(let e=0;e<4;e++){const{x:t,w:n}=en(e,i);pr.push({x:t,z:i,half:n+2.05,breadth:1.95,rise:1.04,alongX:!0})}pr.push({x:0,z:Xt,half:5.8,breadth:3.52,rise:1.52,alongX:!1});function _s(i,e){return i.rise*Ql(Nn/2*dh(e/i.half,-1,1))**2}function gh(i,e){let t=Mt(e);const n=jl(i,e-dn);n<7.38&&(t+=.85*Gs(7.38-n,0,1.77));for(const r of pr){const s=r.alongX?i-r.x:e-r.z,o=r.alongX?e-r.z:i-r.x;if(Yt(s)<r.half&&Yt(o)<r.breadth)return t+_s(r,s)}return t}function Dx(){const i=new Map;function e(o,a,l,c,f){for(let h=Math.floor((o-l)/5);h<=Math.floor((o+l)/5);h++)for(let p=Math.floor((a-c)/5);p<=Math.floor((a+c)/5);p++){const u=h+64*p;i.has(u)||i.set(u,[]),i.get(u).push(f)}}function t(o,a,l){l+=.32,e(o,a,l,l,(c,f)=>(c-o)**2+(f-a)**2<l*l)}function n(o,a,l,c,f=0){const h=Ql(f),p=ec(f),u=jl(l,c)/2+.52;e(o,a,u,u,(g,v)=>Yt((g-o)*h-(v-a)*p)<l/2+.3&&Yt((g-o)*p+(v-a)*h)<c/2+.3)}function r(o,a){var l;if(Yt(o)>qo(a)-1||Yt(a)>Ws.z-1||(l=i.get(Math.floor(o/5)+64*Math.floor(a/5)))!=null&&l.some(c=>c(o,a)))return!1;for(const c of pr){const f=Yt(c.alongX?o-c.x:a-c.z),h=Yt(c.alongX?a-c.z:o-c.x);if(f<c.half-.08&&h<c.breadth+.34)return h<c.breadth-.46}if(Yt(a-Xt)<1.85&&Yt(o)<7)return!1;if(a>=-80.35&&Yt(o)<42){const c=o<0?0:2;for(let f=c;f<=c+1;f++){const h=en(f,a);if(Yt(o-h.x)<h.w+.28||h.width&&Yt(o-h.branch)<h.width+.28)return!1}}return!0}function s(o,a){const l=Math.ceil(jl(a.x,a.z)/.16);if(!l)return;const c=a.x/l,f=a.z/l;for(let h=0;h<l;h++){const{x:p,z:u}=o;if(r(p+c,u+f)){o.x+=c,o.z+=f;continue}let g=!1;for(let v=1;v<9&&!g;v++){const m=Ql(v*Nn/18),d=ec(v*Nn/18);for(const M of[-1,1]){const b=p+m*(c*m-M*f*d),x=u+m*(f*m+M*c*d);if(r(b,x)){o.x=b,o.z=x,g=!0;break}}}if(!g)break}}return{free:r,constrain:s,wall:n,disc:t}}const tl=new Map;function Nx(i){return i.endsWith("_diff.jpg")?an:gi}function Mn(i,e=1){if(typeof window>"u"||typeof Image>"u")return null;const t=i+"@"+e;if(tl.has(t))return tl.get(t);const n=document.createElement("canvas");n.width=n.height=1;const r=n.getContext("2d");r.fillStyle=i.endsWith("_nor_gl.jpg")?"#8080ff":"#ffffff",r.fillRect(0,0,1,1);const s=new qt(n);return s.name=i,s.colorSpace=Nx(i),s.wrapS=s.wrapT=Zo,s.anisotropy=8,s.repeat.setScalar(e),s.needsUpdate=!0,tl.set(t,s),new im().load("./assets/pbr/"+i,o=>{s.dispose(),s.image=o,s.needsUpdate=!0}),s}function na(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ht;let c=0;for(let f=0;f<i.length;++f){const h=i[f];let p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(h.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,f),c+=u}}if(t){let f=0;const h=[];for(let p=0;p<i.length;++p){const u=i[p].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+f);f+=i[p].attributes.position.count}l.setIndex(h)}for(const f in s){const h=mu(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let p=0;p<h;++p){const u=[];for(let v=0;v<o[f].length;++v)u.push(o[f][v][p]);const g=mu(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function mu(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new ln(o,t,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const h=l/t;for(let p=0,u=f.count;p<u;p++)for(let g=0;g<t;g++){const v=f.getComponent(p,g);a.setComponent(p+h,g,v)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}function Ux(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),l={},c={},f=[],h=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let M=0,b=a.length;M<b;M++){const x=a[M],y=i.attributes[x];l[x]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const S=i.morphAttributes[x];S&&(c[x]||(c[x]=[]),S.forEach((E,_)=>{const w=new E.array.constructor(E.count*E.itemSize);c[x][_]=new E.constructor(w,E.itemSize,E.normalized)}))}const u=e*.5,g=Math.log10(1/e),v=Math.pow(10,g),m=u*v;for(let M=0;M<s;M++){const b=n?n.getX(M):M;let x="";for(let y=0,S=a.length;y<S;y++){const E=a[y],_=i.getAttribute(E),w=_.itemSize;for(let T=0;T<w;T++)x+=`${Math.trunc(_[h[T]](b)*v+m)},`}if(x in t)f.push(t[x]);else{for(let y=0,S=a.length;y<S;y++){const E=a[y],_=i.getAttribute(E),w=i.morphAttributes[E],T=_.itemSize,A=l[E],L=c[E];for(let R=0;R<T;R++){const P=h[R],D=p[R];if(A[D](o,_[P](b)),w)for(let U=0,O=w.length;U<O;U++)L[U][D](o,w[U][P](b))}}t[x]=o,f.push(o),o++}}const d=i.clone();for(const M in i.attributes){const b=l[M];if(d.setAttribute(M,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),M in c)for(let x=0;x<c[M].length;x++){const y=c[M][x];d.morphAttributes[M][x]=new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)}}return d.setIndex(f),d}function ga(i){const e=new Map,t=new Ei,n=new k,r=new ei;function s(a,l,c,f=1,h=f,p=f,u=0,g=0,v=0,m){e.has(a)||e.set(a,new Map);const d=e.get(a);d.has(l)||d.set(l,{matrices:[],colors:[]}),t.setFromEuler(r.set(v,u,g,"YXZ"));const{matrices:M,colors:b}=d.get(l);m!==void 0&&(b[M.length]=new Le(m)),M.push(new Ke().compose(c,t,n.set(f,h,p)))}function o(){const a=[];for(const[l,c]of e)for(const[f,{matrices:h,colors:p}]of c){const u=new Ti(l,f,h.length);u.name=f.name,h.forEach((g,v)=>u.setMatrixAt(v,g)),p.forEach((g,v)=>u.setColorAt(v,g)),i.add(u),a.push(u)}return e.clear(),a}return{place:s,flush:o}}function nc(i,e,t=1){const n=Math.sin(e)*t,r=Math.cos(e)*t;return(s,o,a)=>new k(i.x+r*s+n*a,i.y+o*t,i.z+r*a-n*s)}function Fx(i,e,t=[]){const n=[],r=new Ke,s=new wi;e.updateWorldMatrix(!0,!0),e.traverse(h=>{var M;if(!h.isInstancedMesh||t.includes(h)||h.count<16&&(((M=h.geometry.index)==null?void 0:M.count)??0)<=3e4)return;const p=new Map,{geometry:u,instanceMatrix:g,instanceColor:v}=h;u.boundingSphere||u.computeBoundingSphere(),h.computeBoundingSphere();const m=g.array.slice(),d=v==null?void 0:v.array.slice();g.setUsage(af),v==null||v.setUsage(af);for(let b=0;b<h.count;b++){h.getMatrixAt(b,r),r.premultiply(h.matrixWorld),s.copy(u.boundingSphere).applyMatrix4(r);const{x,z:y}=s.center,S=Math.floor(x/9)+256*Math.floor(y/9);p.has(S)||p.set(S,{bounds:new wi,ids:[],visible:null});const E=p.get(S);E.bounds.union(s),E.ids.push(b)}for(const b of p.values())b.bounds.radius+=.32;n.push({mesh:h,cells:Array.from(p.values()),matrices:m,colors:d})});const o=new Ke,a=new Ke,l=new ca;let c=!0,f=!0;return i.onBeforeRender=(h,p,u)=>{var g;if(o.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),!(!f&&a.equals(o))){f=!1,a.copy(o),l.setFromProjectionMatrix(o);for(const{mesh:v,cells:m,matrices:d,colors:M}of n){const b=!c&&v.geometry.userData.fineRelief;let x=!1;for(const _ of m){const w=l.intersectsSphere(_.bounds)&&(!b||_.bounds.distanceToPoint(u.position)<48);w!==_.visible&&(x=!0),_.visible=w}if(!x)continue;const y=v.instanceMatrix.array,S=(g=v.instanceColor)==null?void 0:g.array;let E=0;for(const _ of m)if(_.visible)for(const w of _.ids){for(let T=0;T<16;T++)y[E*16+T]=d[w*16+T];if(S)for(let T=0;T<3;T++)S[E*3+T]=M[w*3+T];E++}v.count=E,v.instanceMatrix.needsUpdate=!0,S&&(v.instanceColor.needsUpdate=!0)}}},h=>{c=h,f=!0}}function Ox(i){const t=new rr(2048,2048);t.compareFunction=la,t.magFilter=t.minFilter=Rt;const n=new nn(2048,2048,{depthTexture:t,format:aa}),r=new js(-112,112,112,-112,1,356);r.position.fromArray(i.split(",").map(Number)).setLength(174),r.lookAt(0,0,0),r.updateMatrixWorld();const s={vistaDepth:{value:t},lightMatrix:{value:new Ke().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)}};function o(a,l){const c=a.parent,f=new Ac;f.add(a);const h=[];a.traverse(g=>{if(!g.isMesh||!g.visible)return;const v=g.material;(v.transparent||v.isShaderMaterial&&!v.uniforms.foliage)&&(h.push(g),g.visible=!1)});const p=new ju({side:At,colorWrite:!1});f.overrideMaterial=p;const u=l.getRenderTarget();try{l.setRenderTarget(n),l.clear(),l.render(f,r)}finally{l.setRenderTarget(u),h.forEach(g=>{g.visible=!0}),p.dispose(),c.add(a)}}return{uniforms:s,bake:o,dispose:()=>n.dispose()}}const ns=`
  uniform highp sampler2DShadow vistaDepth;
  uniform mat4 lightMatrix;
  float sunAccess(vec3 p) {
    vec3 q=(lightMatrix*vec4(p,1.)).xyz*.5+.5;
    float weight=1.-smoothstep(.42,.49,max(abs(q.x-.5),abs(q.y-.5)));
    q.z-=.00076;
    // Four hardware-filtered comparisons, with a penumbra in world metres.
    const vec2 offset=vec2(.00054,.00023);
    float light=texture(vistaDepth,vec3(q.xy+offset,q.z))
               +texture(vistaDepth,vec3(q.xy-offset,q.z))
               +texture(vistaDepth,vec3(q.xy+vec2(-offset.y,offset.x),q.z))
               +texture(vistaDepth,vec3(q.xy-vec2(-offset.y,offset.x),q.z));
    return mix(1.,.25*light,weight);
  }
`,zx={stone:[],paving:["TILE","RELIEF","PAVING"],terrace:["TILE","RELIEF","RADIAL","RIVER"],riverRim:["RIVER"],nacre:["TRANSLUCENT"],gem:[],alabaster:["TRANSLUCENT"],tile:["TILE","RELIEF","WET"],coping:["WET"],spandrel:["RELIEF","TRANSLUCENT"],gold:["METAL"],silk:["FABRIC"],cushion:["FABRIC","CUSHION"],rug:["FABRIC","RUG"]},gu=`
  varying vec3 vMicroWorldPos;
  #if defined(MICRO_RELIEF) || defined(MICRO_CUSHION) || defined(MICRO_RUG)
    varying vec4 vMicroPanel;
  #endif
  #ifdef MICRO_METAL
    varying vec3 vMicroBrushPos;
  #endif
`,Bx=`
  mat4 microModel = modelMatrix;
  #ifdef USE_BATCHING
    microModel = microModel * batchingMatrix;
  #endif
  #ifdef USE_INSTANCING
    microModel = microModel * instanceMatrix;
  #endif
  vMicroWorldPos = (microModel * vec4(transformed, 1.0)).xyz;

  #ifdef MICRO_PAVING
    vMicroPanel = vec4(vMicroWorldPos.xz, 1.2, 1.2);
  #elif defined(MICRO_TILE) || defined(MICRO_RUG)
    // Each cell is a unit box. Keep its own centre and true half extents,
    // including where the mason fitted partial tiles around a basin.
    vec2 span = vec2(length(microModel[0].xyz), length(microModel[2].xyz));
    vMicroPanel = vec4(transformed.xz * span, 0.5 * span);
  #elif defined(MICRO_RELIEF)
    vMicroPanel = vec4(transformed.xy, normal.z, 0.0);
  #elif defined(MICRO_CUSHION)
    vMicroPanel = vec4(transformed.zy, normal.x, 0.0);
  #endif
  #ifdef MICRO_METAL
    // Rotate the metre grid with the workpiece, retaining the grain along
    // both runs of a right-angled railing, independent of instance scale.
    vec3 along = normalize(microModel[0].xyz);
    vec3 across = normalize(microModel[1].xyz);
    if (length(microModel[2].xyz) > length(microModel[0].xyz) * 1.01)
      along = normalize(microModel[2].xyz);
    vMicroBrushPos = vMicroWorldPos * mat3(along, across, cross(along, across));
  #endif
`,vh=`
  // Four corners per slice, PCG RXS-M-XS. Convert signed lattice coordinates
  // to integers first so the field stays continuous across the origin.
  vec4 microHash4(uint seed) {
    uvec4 state = (seed + uvec4(0u, 1u, 1597334677u, 1597334678u))
                  * 747796405u + 2891336453u;
    uvec4 word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
    return vec4(((word >> 22u) ^ word) >> 8u) * (1.0 / 16777216.0);
  }

  float micro_noise3(vec3 p) {
    uvec3 i = uvec3(ivec3(floor(p)));
    uint seed = i.x + i.y * 1597334677u + i.z * 3812015801u;
    vec3 f = fract(p);
    f = f*f*f * (f * (6.0*f - 15.0) + 10.0);
    vec4 slice = mix(microHash4(seed), microHash4(seed + 3812015801u), f.z);
    return mix(mix(slice.x, slice.y, f.x), mix(slice.z, slice.w, f.x), f.y);
  }
`,kx=vh+`
  float microBand(float freq, float pxWorld) {
    return 1.0 - smoothstep(0.25, 0.50, freq * pxWorld);
  }

  // Return the same band-limited sample for pigmentation and roughness.
  // Unresolved slope energy goes into the GGX lobe, not the normal.
  float microOctave(vec3 p, float freq, float amp, float pxWorld,
                    inout float height, inout float extraAlpha2) {
    float w = microBand(freq, pxWorld);
    extraAlpha2 += (1.0 - w) * pow2(amp * freq);
    if (w == 0.0) return 0.0;
    float n = w * (micro_noise3(p * freq) - 0.5);
    height += amp * n;
    return n;
  }

  vec3 microGeometricNormal() {
    #ifdef FLAT_SHADED
      return normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
    #else
      return normalize(vNormal);
    #endif
  }
`,Vx=`
  #ifdef MICRO_RELIEF
    #ifdef MICRO_RADIAL
      vec2 radialHalf;
      #define PANEL_HALF radialHalf
    #else
      #define PANEL_HALF vMicroPanel.zw
    #endif
    uniform float uFadeStart;
    uniform float uFadeEnd;

    // Schüler's cotangent frame. Divide both derivative pairs by the same
    // footprint first, or a perfectly good frame under magnification can
    // fail the degeneracy test (its squared length scales as pixelSize^4).
    mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
      vec3 dx = dFdx(p), dy = dFdy(p);
      vec2 tx = dFdx(uv), ty = dFdy(uv);
      float scale = 1.0 / max(max(length(dx), length(dy)), 1e-8);
      vec3 rx = cross(dy * scale, N), ry = cross(N, dx * scale);
      vec3 T = rx * (tx.x * scale) + ry * (ty.x * scale);
      vec3 B = rx * (tx.y * scale) + ry * (ty.y * scale);
      float maxLen2 = max(dot(T, T), dot(B, B));
      if (maxLen2 < 1e-10) return mat3(vec3(0.0), vec3(0.0), N);
      return mat3(T * inversesqrt(maxLen2), B * inversesqrt(maxLen2), N);
    }

    // Two superposed squares form the eight points of the Rub el Hizb.
    // Distances to their contours also describe the inner octagon.
    vec2 microSquares(vec2 q) {
      q = abs(q);
      return vec2(max(q.x, q.y), (q.x + q.y) * 0.70710678);
    }

    // 1 is the dressed face, 0 is the bottom of the cut. No texture lookups
    // or screen derivatives in the march.
    float pomHeight(vec2 uv) {
      #ifdef MICRO_TILE
        // The ray can continue past the centre of a joint onto the next
        // tile's chamfer. Mirror the narrow bevel across that boundary.
        vec2 edge = abs(PANEL_HALF - abs(uv));
        float joint = min(edge.x, edge.y);
        float bevel = 1.0 - smoothstep(0.004, 0.020, joint);
        float rule = abs(joint - 0.058);
        vec2 sq = microSquares(uv);
        float star = min(sq.x, sq.y);
        float ribbon = min(abs(star - 0.155), abs(max(sq.x, sq.y) - 0.111));
        float corner = abs(dot(abs(edge - 0.082), vec2(0.70710678)) - 0.023);
        float cut = min(min(rule, corner), min(ribbon, abs(star - 0.048)));
        #ifdef MICRO_RADIAL
          bevel = 1.0 - smoothstep(0.003, 0.025, joint);
          return 1.0 - max(bevel, 0.62 * (1.0 - smoothstep(0.0018, 0.0135, cut)));
        #else
          return 1.0 - max(bevel, 0.28 * (1.0 - smoothstep(0.0005, 0.011, cut)));
        #endif
      #else
        vec2 cell = mod(uv - vec2(0.0, 2.60), 0.40) - 0.20;
        vec2 sq = microSquares(cell);
        float star = min(sq.x, sq.y);
        float outline = min(abs(star - 0.134), abs(star - 0.107));
        float rosette = min(abs(max(sq.x, sq.y) - 0.080), abs(star - 0.038));
        float line = min(min(outline, rosette), abs(max(sq.x, sq.y) - 0.200));
        float field = 0.28 * smoothstep(0.137, 0.157, star);
        return 1.0 - field - 0.68 * (1.0 - smoothstep(0.001, 0.013, line));
      #endif
    }

    float microTrace(vec2 uv, vec2 ray, float NoV) {
      float f0 = 1.0 - pomHeight(uv);
      if (f0 == 0.0) return 0.0;
      int steps = 6 + int(2.0 * (1.0 - NoV) + 0.5);
      float lo = 0.0, hi = 1.0, f1 = 0.0;
      for (int i = 1; i <= 8; ++i) {
        hi = float(i) / float(steps);
        f1 = 1.0 - pomHeight(uv - ray * hi) - hi;
        if (f1 <= 0.0 || i == steps) break;
        lo = hi;
        f0 = f1;
      }
      float mid = 0.5 * (lo + hi);
      float fm = 1.0 - pomHeight(uv - ray * mid) - mid;
      if (fm > 0.0) { lo = mid; f0 = fm; }
      else { hi = mid; f1 = fm; }
      return mix(lo, hi, saturate(f0 / max(f0 - f1, 1e-6)));
    }

    // Differentiate the continuous carved face at the hit, not the jumping
    // ray distance at an occlusion boundary. A pixel-wide central difference
    // also filters subpixel ridges without tracing any additional rays.
    vec2 pomSlope(vec2 uv, float pxWorld) {
      vec2 h = vec2(clamp(pxWorld, 0.0005, 0.009), 0.0);
      return vec2(pomHeight(uv + h.xy) - pomHeight(uv - h.xy),
                  pomHeight(uv + h.yx) - pomHeight(uv - h.yx)) / (2.0 * h.x);
    }
  #endif
`,vu=`
  // Rotate the lattice off the building axes to avoid rows of mineral grains
  // on flat cuts. This orthonormal basis preserves the metric footprint.
  vec3 rock = mat3(0.8, 0.36, -0.48, 0.0, 0.8, 0.6, 0.6, -0.48, 0.64) * p;
  #ifdef MICRO_RADIAL
    // Saw each wedge from a different orientation and depth in the stone.
    float radius = length(p.xz);
    const float sector = 6.283185307 / 32.;
    float angle = atan(p.x,p.z + 1e-7);
    float slabId = floor(angle / sector) + 16. + 32. * floor((radius+1.)*.5);
    vec4 slab = microHash4(uint(slabId));
    float turn = 5.8 * slab.x;
    rock.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
    rock += 31. * slab.yzw;
    diffuseColor.rgb *= vec3(.94,.936,.908) + slab.y*vec3(.097,.106,.148);
  #endif
  float cloud = microOctave(rock, 2.3, 0.0014, pxWorld, microHeight, extraAlpha2);
  float fleck = microOctave(rock, 17.0, 0.00088, pxWorld, microHeight, extraAlpha2);
  float grain = microOctave(rock, 79.0, 0.00073, pxWorld, microHeight, extraAlpha2);
  float pore = microOctave(rock, 186.0, 0.00032, pxWorld, microHeight, extraAlpha2);
  float crystal = microOctave(rock, 720.0, 0.000063, pxWorld, microHeight, extraAlpha2);

  // Warp a slow mineral stratum, then filter the two widths of the vein.
  vec3 strata = vec3(p.x + 0.47*p.y, p.y*0.53 + p.z*0.24, p.z*0.77);
  #ifdef MICRO_RADIAL
    strata = rock * vec3(.46,.68,1.22);
  #endif
  float seam = abs(micro_noise3(strata * 1.8 + 0.31*cloud + 0.055*fleck + 0.013*grain) - 0.48);
  float vein = exp(-seam * 20.0) * microBand(10.0, pxWorld)
             + exp(-seam * 122.0) * microBand(68.0, pxWorld);
  #ifdef MICRO_RADIAL
    float seamlet = abs(micro_noise3(strata*4.7+.5*fleck+.33*cloud+.08*grain)-.55);
    vein += exp(-seamlet*36.) * (.25+.6*vein) * microBand(30.,pxWorld);
    float inclusion = microOctave(rock,134.,.00021,pxWorld,microHeight,extraAlpha2);
    float pinhole = smoothstep(.25,.435,inclusion+.21*grain);
    diffuseColor.rgb *= 1.+.12*grain+.15*pore+.071*fleck-.103*vein+.14*inclusion-.31*pinhole;
    microHeight -= .00073*pinhole;
    microAO *= 1.-.35*pinhole;
  #endif
  float pits = smoothstep(0.23, 0.44, pore + 0.23 * crystal);
  microHeight -= 0.00044 * vein + 0.00018 * pits;
  diffuseColor.rgb *= vec3(0.985) + cloud * vec3(0.142, 0.108, 0.059)
                    + 0.062*fleck + 0.12*grain + 0.16*pore + 0.12*crystal
                    - vein * vec3(0.123, 0.155, 0.176) - 0.13*pits;
  roughnessFactor += 0.074 * fleck + 0.103 * grain + 0.11 * pore + 0.05 * pits - 0.04 * vein;

  // Optional arcade shade and column-foot contact. The scene supplies the
  // first column's xz and the spacing along z.
  if (uArcade.z > 0.0) {
    vec2 pier = p.xz - uArcade.xy;
    diffuseColor.rgb *= mix(0.69, 1.0, smoothstep(-1.4, 0.6, pier.x));
    #ifdef MICRO_TILE
      pier.y -= uArcade.z * round(pier.y / uArcade.z);
      diffuseColor.rgb *= 1.0 - 0.35 * exp(-3.0 * length(pier));
    #endif
  }

  #ifdef MICRO_RELIEF
    vec3 panelN = transformNormalByInverseViewMatrix(microGeometricNormal(), viewMatrix);
    #ifdef MICRO_RADIAL
      // Match the 32 sectors and two-metre courses of the pearl terrace.
      float leaf = 0., incisionShadow = 0.;
      vec2 panelUV = vec2((mod(angle,sector)-.5*sector)*radius, mod(radius+1.,2.)-1.);
      radialHalf = vec2(.5*sector*radius,1.);
    #else
      vec2 panelUV = vMicroPanel.xy;
    #endif
    #ifdef MICRO_RADIAL
      // Analytic frame stays continuous across a sector's modulo seam.
      vec3 radial = vec3(sin(angle),0.,cos(angle));
      mat3 frame = mat3(vec3(radial.z,0.,-radial.x), radial, panelN);
    #else
      mat3 frame = cotangentFrame(panelN, p, panelUV);
    #endif
    #ifdef MICRO_PAVING
      // Differentiate the continuous panel coordinates before wrapping.
      panelUV = mod(panelUV + 1.2, 2.4) - 1.2;
    #endif
    vec3 viewTS = normalize(cameraPosition - p) * frame;
    float facing = saturate(viewTS.z);
    float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, length(vViewPosition));
    #ifdef MICRO_TILE
      fade *= step(0.99, panelN.y);
      #ifdef MICRO_RADIAL
        const float depth = 0.021;
      #else
        const float depth = 0.013;
      #endif
    #else
      fade *= step(0.99, abs(vMicroPanel.z));
      const float depth = 0.016;
    #endif
    float resolved = microBand(31.0, pxWorld);
    float cut = 0.0;
    vec3 reliefSlope = vec3(0.0);
    if (fade * resolved > 0.0) {
      vec2 ray = viewTS.xy * (depth * fade * resolved / max(facing, 0.22));
      cut = microTrace(panelUV, ray, facing);
      panelUV -= ray * cut;
      if (cut > 0.0) {
        vec2 slope = pomSlope(panelUV, pxWorld) * (depth * fade * resolved);
        reliefSlope = mat3(viewMatrix) * (frame[0] * slope.x + frame[1] * slope.y);
        #ifdef MICRO_RADIAL
          // Trace towards the terrace sun from the actual parallax hit.
          vec3 L = normalize(vec3(-.72,.67,-.4)) * frame;
          for (int i=1; i<=5; ++i) {
            float rise = cut * float(i) / 5.;
            vec2 hit = panelUV + L.xy / L.z * (rise * depth * fade * resolved);
            float obstruction = pomHeight(hit) - (1.-cut+rise);
            incisionShadow = max(incisionShadow, smoothstep(.015,.19,obstruction));
          }
        #endif
      }
    }
    // Let the small incisions disappear before the much wider mortar joint.
    #ifdef MICRO_TILE
      vec2 edge = abs(PANEL_HALF - abs(panelUV));
      float joint = min(edge.x, edge.y);
      float width = 0.014 + pxWorld * 0.8;
      float mortar = (1.0 - smoothstep(0.0, width, joint)) * (0.014 / width);
      cut = mix(mortar, cut, resolved);
      diffuseColor.rgb *= 1.0 - 0.29 * mortar * step(0.99, panelN.y);
      // Weathered, warm cut faces and fine granules in the lime mortar.
      float incision = cut * smoothstep(0.02, 0.04, joint) * fade;
      diffuseColor.rgb *= 1.0 - vec3(0.09, 0.31, 0.56) * incision;
      microHeight += mortar * grain * 0.00059;
      #ifdef MICRO_RADIAL
        vec2 squares = microSquares(panelUV);
        float star = min(squares.x,squares.y);
        // Burnished leaf inset into the V cut. Integrate a 3.6 mm line over the pixel.
        float path = min(abs(star-.155), abs(star-.048));
        float halfPx = max(.00025,.55*pxWorld);
        leaf = clamp((min(path+halfPx,.0018)-max(path-halfPx,-.0018))/(2.*halfPx),0.,1.);
        leaf *= fade * (1.-smoothstep(.008,.026,pxWorld));
        diffuseColor.rgb *= 1.-.28*cut;
      #endif
    #else
      cut *= resolved;
    #endif
    cut *= fade;
    microAO *= 1.0 - 0.61 * cut;
    diffuseColor.rgb *= 1.0 - vec3(0.29, 0.42, 0.55) * cut;
    roughnessFactor += 0.13 * cut;
  #endif

  #if defined(MICRO_WET) || defined(MICRO_RIVER)
    #ifdef MICRO_RIVER
      float wetLevel = riverDistance(p) + .28*cloud + .11*fleck + .045*grain;
    #else
    // Signed distance to the nearer water rectangle, including the vertical
    // return of the coping. Use a wider capillary band than the glossy film.
    vec2 q = vec2(abs(p.x - uPools.x), min(abs(p.z - uPools.y), abs(p.z - uPools.z))) - uHalfPool;
    float edgeDistance = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float wetLevel = max(0.0, edgeDistance) + 0.65 * abs(p.y - uPools.w)
                   + 0.39 * cloud + 0.19 * fleck + 0.075 * grain;
    #endif
    float wetDiffuse = 1.0 - smoothstep(0.16, 0.91, wetLevel);
    float wetFilm = 1.0 - smoothstep(0.14, 0.52, wetLevel);
    float porosity = clamp(0.66 + 0.14*cloud + 0.18*grain, 0.0, 1.0);
    diffuseColor.rgb *= mix(1.0, mix(1.0, 0.25, porosity), wetDiffuse);
    diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))),
                           diffuseColor.rgb, 1.0 + 0.20 * wetDiffuse);
    // The film fills the fine pores. Scale the missing slope variance too.
    float damping = 1.0 - 0.80 * wetFilm;
    microHeight *= damping;
    extraAlpha2 *= damping * damping;
    roughnessFactor = mix(clamp(roughnessFactor, 0.68, 0.82), 0.116 + 0.032*grain, wetFilm);
  #endif
`,nl=i=>`
  vec2 gravelUV=mat2(.8,.6,-.6,.8)*vMicroWorldPos.xz*8.;
  ivec2 gravelId=ivec2(floor(gravelUV));
  vec4 site=microHash4(uint(gravelId.x)+uint(gravelId.y)*3812015801u);
  vec2 delta=fract(gravelUV)-.5-.43*(site.xy-.5);
  float radius=.096+.144*site.z;
  float edgeWidth=max(.012,4.*pxWorld);
  float stoneMask=(1.-smoothstep(radius-edgeWidth,radius+edgeWidth,length(delta)))
                 *microBand(15.,pxWorld)*step(${i},site.w);
  vec3 stoneColor=site.z<.24 ? vec3(.76,.004,.041) : vec3(1.,.969,.94);
  float crown=1.-smoothstep(.0,radius,length(delta));
  float pointLight=1.-smoothstep(.02,.083+edgeWidth,length(delta+vec2(.047,.033)));
  diffuseColor.rgb=mix(diffuseColor.rgb,stoneColor*(.46+.79*crown),stoneMask);
  totalEmissiveRadiance+=stoneMask*(.15*stoneColor+vec3(.97,1.,1.16)*pointLight);
  roughnessFactor=mix(roughnessFactor,.18,stoneMask);
  microHeight+=.004*stoneMask*crown;
`,Hx=`
  // Pristine metal. Filter machining at the footprint of the pixel.
  p = vMicroBrushPos;
  vec3 brushCoord = vec3(p.x, p.y * 36.0, p.z * 36.0);
  // Express frequency along the densest axis, so even an end-on view is filtered.
  float burnish = microOctave(brushCoord / 36.0, 107.0, 0.00025, pxWorld, microHeight, extraAlpha2);
  float hair = microOctave(brushCoord / 36.0, 362.0, 0.00011, pxWorld, microHeight, extraAlpha2);
  float score = microOctave(brushCoord / 36.0, 1150.0, 0.000037, pxWorld, microHeight, extraAlpha2);
  diffuseColor.rgb *= 1.0 + 0.054 * burnish + 0.1 * hair + 0.075 * score;
  roughnessFactor += 0.04 * burnish + 0.08 * hair;
  #if !defined(FLAT_SHADED) && !defined(MICRO_DAYLIGHT)
    vec3 nx = dFdx(normalize(vNormal)), ny = dFdy(normalize(vNormal));
    const float variance = 0.15, threshold = 0.10;
    extraAlpha2 += min(2.0 * variance * (dot(nx, nx) + dot(ny, ny)), threshold);
  #endif
`,Gx=`
  float slub = microOctave(p, 82.0, 0.00072, pxWorld, microHeight, extraAlpha2);
  float nap = microOctave(p, 480.0, 0.00015, pxWorld, microHeight, extraAlpha2);
  vec2 loom = vec2(p.x + p.y, p.z + 0.31*p.y);
  float weave = 0.0;
  for (int i = 0; i < 2; ++i) {
    float freq = i == 0 ? 96.0 : 276.0;
    float amp = 0.097 / freq;
    float w = microBand(freq, pxWorld);
    vec2 yarn = abs(fract(loom * freq) * 2.0 - 1.0);
    float stitch = w * (yarn.x - 0.5) * (2.0*yarn.y - 1.0);
    weave += stitch;
    microHeight += amp * stitch;
    extraAlpha2 += (1.0 - w) * pow2(amp * freq);
  }
  diffuseColor.rgb *= 1.0 + 0.22 * slub + 0.15 * nap + 0.38 * weave;
  roughnessFactor += 0.18 * weave + 0.14 * slub;
  #ifdef MICRO_CUSHION
    // Gilt thread set into the fabric, following the rounded face of the sham.
    vec2 q = abs(vMicroPanel.xy);
    vec2 roundRect = max(q - 0.278, vec2(0.0));
    float piping = abs(abs(length(roundRect) - 0.101) - 0.014);
    float star = min(max(q.x, q.y), dot(q, vec2(0.70710678)));
    float knot = min(abs(star - 0.129), abs(star - 0.162));
    float thread = min(piping, min(knot, abs(star - 0.047)));
    float stitch = (1.0 - smoothstep(0.001, 0.008 + pxWorld, thread))
                 * smoothstep(0.64, 0.92, vMicroPanel.z) * microBand(14.0, pxWorld);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.62, 0.19), stitch * (0.73 + 0.26 * weave));
    microHeight += 0.00083 * stitch;
    diffuseColor.rgb *= 0.62 + 0.38 * smoothstep(-0.50, -0.18, vMicroPanel.y);
  #endif
  #ifdef MICRO_RUG
    vec2 rug = abs(vMicroPanel.xy), edge = vMicroPanel.zw - rug;
    float border = min(edge.x, edge.y);
    vec2 q = abs(mod(rug + 0.155, 0.31) - 0.155);
    float star = min(max(q.x, q.y), dot(q, vec2(0.70710678)));
    float thread = min(min(abs(star - 0.10), abs(star - 0.064)), abs(star - 0.019));
    float rule = min(abs(border - 0.032), abs(border - 0.114));
    float pattern = mix(rule, thread, step(0.13, border));
    float brocade = 1.0 - smoothstep(0.002, 0.009 + 0.44 * pxWorld, pattern);
    brocade = mix(0.18, brocade, microBand(7.0, pxWorld));
    vec3 dye = mix(vec3(0.065, 0.21, 0.20), diffuseColor.rgb, step(0.13, border));
    diffuseColor.rgb = mix(dye, vec3(0.96, 0.55, 0.13), brocade * (0.89 + 0.15 * slub));
    microHeight += 0.00076 * brocade;
  #endif
`,Wx=`
  vec3 vSigmaX = dFdx(-vViewPosition);
  vec3 vSigmaY = dFdy(-vViewPosition);
  float dHdx = dFdx(microHeight);
  float dHdy = dFdy(microHeight);
  vec3 R1 = cross(vSigmaY, normal);
  vec3 R2 = cross(normal, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDirection;
  if (abs(fDet) > 1e-12) {
    normal = normalize(abs(fDet) * normal - sign(fDet) * (dHdx * R1 + dHdy * R2));
  }
  #ifdef MICRO_RELIEF
    // Add the two surface gradients in the original tangent plane.
    normal = normalize(normal - dot(normal, nonPerturbedNormal) * reliefSlope);
  #endif
`,Xx=`
  float microNoV = saturate(dot(geometryNormal, geometryViewDir));
  #if defined(MICRO_METAL) || defined(MICRO_WET)
    vec3 microF = material.specularColorBlended * material.dfg.x + material.dfg.y;
  #endif
  #ifdef MICRO_METAL
    // A mathematical point light can sit millimetres behind the pierced
    // cage. Roll off its specular peak before bloom, preserving the hue.
    float peak = max3(reflectedLight.directSpecular);
    reflectedLight.directSpecular *= 1.0 / (1.0 + peak / 1.18);
    // The overlook has no environment map. Approximate the broad lobes of
    // the cool sky, pale terrace and lantern arcade in the polished metal.
    vec3 r = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, normal), viewMatrix);
    vec3 sky = mix(vec3(0.105, 0.127, 0.17), vec3(0.22, 0.34, 0.50), smoothstep(0.0, 0.8, r.y));
    vec3 env = mix(vec3(0.21, 0.175, 0.154), sky, smoothstep(-0.5, 0.1, r.y));
    env += vec3(0.45, 0.27, 0.12) * smoothstep(0.1, 0.95, -r.x) * exp(-3.0 * abs(r.y - 0.16));
    env += vec3(0.33, 0.36, 0.40) * exp(-9.0 * abs(r.y + 0.14));
    reflectedLight.indirectSpecular += env * microF;
  #endif
  #ifdef MICRO_SHORE
    if (film > 0.) {
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);
      float fresnel=.09+.91*pow(1.-microNoV,3.6);
      float sunGlint=pow(max(0.,dot(ray,normalize(vec3(-.54,.79,-.31)))),64.);
      reflectedLight.indirectSpecular+=film*fresnel*1.65*wetRadiance(p,ray)*smoothstep(-.04,.12,ray.y);
      reflectedLight.directSpecular+=film*vec3(1.15,.98,.72)*sunGlint*.85;
    }
  #endif
  #ifdef MICRO_RADIAL
    reflectedLight.directDiffuse *= 1.-.85*incisionShadow;
    reflectedLight.directSpecular *= 1.-.85*incisionShadow;
    reflectedLight.indirectSpecular += leaf*vec3(.49,.27,.047)*(.71+.29*microNoV);
  #endif
  #ifdef MICRO_WET
    // Reproject only the wet, upward-facing rim into the existing planar
    // reflection. Its texture matrix expects reflector-local coordinates.
    vec3 filmN = transformNormalByInverseViewMatrix(normal, viewMatrix);
    float film = wetFilm * smoothstep(0.76, 0.99, filmN.y);
    if (film > 0.0 && cameraPosition.y > uPools.w) {
      vec4 proj = uMirrorMatrix * vec4(p.x, -p.z, p.y - uPools.w, 1.0);
      vec2 uv = proj.xy / max(proj.w, 1e-5) + filmN.xz * 0.067;
      vec2 edge = min(uv, 1.0 - uv);
      float valid = smoothstep(0.0, 0.037, min(edge.x, edge.y));
      vec3 radiance = textureLod(uMirror, uv, 0.6 + 4.0 * material.roughness).rgb;
      reflectedLight.indirectSpecular += microF * radiance * film * valid;
    }
  #endif
  #if defined(MICRO_TRANSLUCENT) && NUM_POINT_LIGHTS > 0
    // Barré-Brisebois distorted back-light lobe, with the actual lantern
    // positions and falloff. #ff8f24 converted from sRGB to linear.
    const vec3 amber = vec3(1.0, 0.2747, 0.01764);
    float scatter = 0.0;
    for (int i = 0; i < NUM_POINT_LIGHTS; ++i) {
      IncidentLight lamp;
      getPointLightInfo(pointLights[i], geometryPosition, lamp);
      vec3 back = -normalize(lamp.direction + normal * 0.29);
      float lobe = pow4(saturate(dot(geometryViewDir, back)));
      scatter += (0.009 + 0.077 * lobe) * min(lamp.color.r, 3.0);
    }
    reflectedLight.indirectDiffuse += amber * scatter * diffuseColor.rgb;
  #endif
  reflectedLight.indirectDiffuse *= microAO;
  // Three's Lagarde/Frostbite fit, also active without a baked AO map.
  reflectedLight.indirectSpecular *= computeSpecularOcclusion(microNoV, microAO, material.roughness);
`;function xi(i,e,{arcade:t,pools:n,shore:r,surfaceGLSL:s,helpers:o="",key:a,daylight:l=!1,metalnessGLSL:c=""}={}){const f=zx[e],h=(r?`#define MICRO_SHORE
`:"")+(l?`#define MICRO_DAYLIGHT
`:"")+f.map(g=>"#define MICRO_"+g+`
`).join(""),p=s??(f.includes("METAL")?Hx:f.includes("FABRIC")?Gx:vu);i.customProgramCacheKey=()=>a??(l?"micro-daylight/":"micro-v7/")+e;const u=i.onBeforeCompile;return i.onBeforeCompile=(g,v)=>{u.call(i,g,v),r&&(g.uniforms.bankSurvey={value:r.survey}),p===vu&&(g.uniforms.uArcade={value:t??[0,0,0]}),f.includes("WET")&&Object.assign(g.uniforms,n),f.includes("RELIEF")&&(g.uniforms.uFadeStart={value:12},g.uniforms.uFadeEnd={value:28}),g.vertexShader=h+gu+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Bx),g.fragmentShader=h+gu+g.fragmentShader.replace("void main() {",`
        ${kx}
        ${o}
        ${(r==null?void 0:r.helpers)??""}
        ${Vx}
        uniform vec3 uArcade;
        #ifdef MICRO_WET
          uniform vec4 uPools;
          uniform vec2 uHalfPool;
          uniform sampler2D uMirror;
          uniform mat4 uMirrorMatrix;
        #endif
        void main() {`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec3 p = vMicroWorldPos;
        float pxWorld = max(length(dFdx(p)), length(dFdy(p)));
        float microHeight = 0.0, extraAlpha2 = 0.0, microAO = 1.0;
        ${p}
        roughnessFactor = sqrt(sqrt(clamp(pow4(roughnessFactor) + extraAlpha2, 0.0, 1.0)));`).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        #ifdef MICRO_RADIAL
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.,.55,.083),leaf);
          metalnessFactor = mix(metalnessFactor,.94,leaf);
          roughnessFactor = mix(roughnessFactor,.24,leaf);
          microAO = mix(microAO,.87,leaf);
        #endif
        ${c}
        #ifdef MICRO_SHORE
          float margin = bankDistance(p);
          float film = 0.;
          if (margin < 1.85) {
            float pool = margin + .92*(micro_noise3(p*1.45)-.5)
                         + .34*(micro_noise3(p*6.2)-.5);
            film = 1.-smoothstep(.45,.78,pool);
            diffuseColor.rgb *= mix(1.,.46,film);
          }
        #endif`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        ${Wx}
        #ifdef MICRO_DAYLIGHT
          // Tokuyoshi–Kaplanyan on the resolved relief, in GGX alpha squared.
          // microOctave already transferred out-of-band variance above.
          vec3 dNx=dFdx(normal), dNy=dFdy(normal);
          float filterWidth=min(.30*(dot(dNx,dNx)+dot(dNy,dNy)),.10);
          roughnessFactor=sqrt(sqrt(min(1.,pow4(roughnessFactor)+filterWidth)));
        #endif
        #ifdef MICRO_SHORE
          normal=normalize(mix(normal,nonPerturbedNormal,.97*film));
          roughnessFactor=mix(roughnessFactor,.035+.035*clamp(margin,0.,1.),film);
        #endif`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+Xx)},i}function qx(){const i={value:null};let e=-1;function t(r){var a,l;if(r.info.render.frame===e)return;e=r.info.render.frame;const{width:s,height:o}=r.getRenderTarget();if(((a=i.value)==null?void 0:a.image.width)!==s||i.value.image.height!==o){(l=i.value)==null||l.dispose();const c=new pp(s,o);c.type=Vt,c.minFilter=c.magFilter=Rt,i.value=c}r.copyFramebufferToTexture(i.value)}function n(r){r.uniforms.bedImage=i,r.transparent=!0,r.blending=wn,r.onBeforeRender=t}return{bindMaterial:n,bind(r){r.renderOrder=-2,n(r.material)},dispose(){var r;(r=i.value)==null||r.dispose()}}}const is=`
  float hash(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float haze(vec2 p) {
    vec2 i=floor(p), u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
  }
`,xh=`
  uniform sampler2D bedImage;
  ${is}
  float band(float cycles, float px) {
    return 1.-smoothstep(.24,.5,cycles*px);
  }
  // Sampling distance follows the refracted ray. Fade distortion at grazing
  // angles, near the viewport edge and where the liquid touches solid matter.
  vec3 refractedBed(vec3 eye, vec3 n, float eta, float path, float contact) {
    vec2 res = vec2(textureSize(bedImage,0));
    vec2 uv = gl_FragCoord.xy/res;
    vec2 edge = min(uv,1.-uv);
    vec3 transmitted = refract(-normalize(eye), n, eta);
    vec3 shift = mat3(viewMatrix)*transmitted;
    float dist = max(.1,-(mat3(viewMatrix)*(-eye)).z);
    vec2 delta = shift.xy*path*.42/dist * vec2(res.y/res.x,1.);
    delta *= smoothstep(0.,.055,contact)*smoothstep(.0,.045,min(edge.x,edge.y));
    return texture2D(bedImage,uv+clamp(delta,vec2(-.037),vec2(.037))).rgb;
  }
  // Two independently advected ray folds with footprint-filtered focal lines.
  float filaments(vec2 p, float t, float px) {
    vec2 q = p + .63*sin(p.yx*1.19+t) + .31*cos(1.76*p-.72*t);
    float f = abs(sin(q.x+sin(q.y*.78))+cos(q.y+sin(q.x*1.14-t)));
    float w = .105 + .62*px;
    return exp(-f*f/(w*w))*.105/w;
  }
  float caustics(vec2 p, float t, float px) {
    vec2 q = mat2(.6,.8,-.8,.6)*p;
    float broad = filaments(p*8.4,t*.83,8.4*px);
    float fine = filaments(q*16.2,-t*1.16,16.2*px);
    return broad*band(2.7,px) + fine*band(5.3,px)*(.54+1.23*broad);
  }
  // Angular filtering of fine waves, then Tokuyoshi–Kaplanyan on the
  // resolved normal. Integrate the sun over a finite solid angle.
  float sunGlint(vec3 n, vec3 V, vec3 L, float roughness, float variance) {
    vec3 dx = dFdx(n), dy = dFdy(n);
    float a2 = pow(roughness,4.) + min(.30*(dot(dx,dx)+dot(dy,dy))+variance,.10);
    float h = max(dot(normalize(V+L),n),0.);
    float denom = 1.+(a2-1.)*h*h;
    return .0037*a2/(denom*denom+.000001);
  }
  float reflectance(float f0, vec3 n, vec3 V) {
    return f0+(1.-f0)*pow(1.-clamp(dot(n,V),0.,1.),5.);
  }
  vec3 reflectSky(vec3 R,vec3 L) {
    float sun = max(0.,dot(R,L));
    vec3 sky = mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.08,.65,R.y));
    sky += vec3(1.,.79,.46)*(.28*pow(sun,8.)+.45*pow(sun,24.));
    return mix(vec3(.018,.068,.059),sky,smoothstep(.028,.169,R.y));
  }
`,de=k,Ct=(i,e=16)=>new ua(i.map(t=>new oe(...t)),e);function er(i,e,t=16,n=6){return new Qs(new ti(i),t,e,n)}function kt(i){const e=[],t=[],n=[],r=i[0].length;for(const o of i)for(let a=0;a<r;a++){const[l,c,f,h=l,p=f]=o[a],u=e.length/3;e.push(l,c,f),t.push(h,p),u>=r&&a&&n.push(u-r-1,u-1,u-r,u-1,u,u-r)}const s=new ht;return s.setAttribute("position",new Ue(e,3)),s.setAttribute("uv",new Ue(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function Yx(){const i=new wt({metalness:.964,roughness:.164});return i.onBeforeCompile=e=>{const t=`varying vec3 brickPoint, brickHalf;
`;e.vertexShader=t+e.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec3 sizeM=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),
                        length(instanceMatrix[2].xyz));
        objectNormal*=sizeM;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        brickHalf=.5*sizeM;
        brickPoint=sign(position)*(brickHalf-.038)+normal*.038;
        transformed=brickPoint/sizeM;
      `),e.fragmentShader=t+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float streak=exp(-19.*abs(ray.y-.24))+.64*exp(-26.*abs(ray.y+.31));
      vec3 sheen=mix(vec3(.34,.29,.24),vec3(.72,.89,1.),smoothstep(-.17,.56,ray.y));
      outgoingLight+=diffuseColor.rgb*(sheen+.92*streak)*microAO;
      outgoingLight*=mix(.49,1.,smoothstep(-.002,.03,edgeDist));
      #include <opaque_fragment>
    `)},xi(i,"gold",{daylight:!0,key:"v16-qusur-bevel",surfaceGLSL:`
    vec3 inset=brickHalf-abs(brickPoint);
    float edgeDist=min(inset.x,inset.y);
    float face=1.-smoothstep(.008,.038,inset.z);
    vec2 q=abs(brickPoint.xy);
    // A narrow double fillet with a small eight-point stamp at either end.
    vec2 stamp=abs(q-vec2(brickHalf.x-.162,0.));
    float rosette=min(max(stamp.x,stamp.y),dot(stamp,vec2(.707107)));
    float line=min(abs(abs(edgeDist-.071)-.009),
                   min(abs(rosette-.061),abs(rosette-.032)));
    float aa=max(.0007,.6*pxWorld);
    float groove=face*(1.-smoothstep(.001,.004+aa,line))*.004/(.004+aa);
    float cut=face*(1.-smoothstep(.0,.043,edgeDist));
    vec3 brush=vMicroBrushPos*vec3(.035,1.,1.);
    float silk=microOctave(brush,94.,.000118,pxWorld,microHeight,extraAlpha2);
    float fileMark=microOctave(brush,317.,.000042,pxWorld,microHeight,extraAlpha2);
    float polish=microOctave(brush,870.,.000012,pxWorld,microHeight,extraAlpha2);
    microHeight-=.0032*groove+.0038*cut;
    microAO*=1.-.67*groove;
    diffuseColor.rgb*=1.+.054*silk+.069*fileMark+.05*polish-.26*groove;
    roughnessFactor+=.036*silk+.036*fileMark-.044*cut+.13*groove;
  `})}const Fc=8,ia=-80.5,Fr=(113-ia)*Fc+1;function $x(){const i=new Uint16Array(Fr*3*4);for(let t=0;t<Fr;t++){const n=ia+t/Fc;for(let r=0;r<2;r++){const s=en(2+r,n);i.set([s.x-s.w,s.x+s.w,s.branch-s.width,s.branch+s.width].map(o=>Br.toHalfFloat(o)),4*(r*Fr+t))}i[4*(2*Fr+t)]=Br.toHalfFloat(Mt(n))}const e=new Os(i,Fr,3,bn,Vt);return e.minFilter=e.magFilter=Rt,e.needsUpdate=!0,e}const Zx=`
  uniform highp sampler2D bankSurvey;
  float bankDistance(vec3 p){
    float x=abs(p.x);
    float u=((p.z+${-ia})*${Fc}.+.5)/${Fr}.;
    vec4 d=min(abs(x-texture2D(bankSurvey,vec2(u,1./6.))),
               abs(x-texture2D(bankSurvey,vec2(u,.5))));
    float height=abs(p.y-texture2D(bankSurvey,vec2(u,5./6.)).r);
    float bank=max(${ia}-p.z,min(min(d.x,d.y),min(d.z,d.w)));
    float crossZ=abs(p.z-${Xt}.);
    float rill=max(crossZ-1.5,x-${Xs[1]}.);
    float bowl=abs(length(vec2(x-${Xs[1]}.,crossZ))-1.62);
    return min(bank+3.*height,min(rill+3.*height,bowl+4.*max(height-.79,0.)));
  }

  // Local reflection proxy for the fluted trunk against the dawn sky.
  // Intersect the reflected ray with its axis plane, preserving parallax.
  vec3 wetRadiance(vec3 p,vec3 ray){
    vec3 sky=mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.08,.65,ray.y));
    vec2 delta=vec2(${hn.x},${hn.z}.)-p.xz;
    float t=dot(delta,ray.xz)/max(.001,dot(ray.xz,ray.xz));
    float y=p.y+ray.y*t;
    float side=length(delta-t*ray.xz);
    float flute=micro_noise3(vec3(side*7.,y*.38,1.));
    float radius=2.94-.084*y+.34*flute;
    float trunk=step(0.,t)*(1.-smoothstep(radius-.11,radius+.11,side))
               *(1.-smoothstep(9.,15.,y))*smoothstep(0.,.3,y);
    return mix(sky,vec3(1.,.55,.11)*(.32+1.6*flute),trunk);
  }
`;function Kx(i,e){const t={survey:$x(),helpers:Zx};function n(h,p){h.name=p;const u=h.onBeforeCompile.bind(h);return ar(h,"v14/"+p,(g,v)=>{u(g,v),Object.assign(g.uniforms,i.uniforms),g.fragmentShader=ns+g.fragmentShader.replace("#include <opaque_fragment>",`
        float access=sunAccess(vVistaWorld+.075*transformNormalByInverseViewMatrix(normal,viewMatrix));
        outgoingLight*=mix(vec3(.28,.36,.42),vec3(1.),access);
        #include <opaque_fragment>
      `)},"vVistaWorld",kn,e)}function r(h,p,u,g,v,m={}){const d=new wt({color:p,metalness:u,roughness:g,...m});return v==="gold"&&(d.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 view=normalize(vViewPosition);
        vec3 reflected=reflect(-view,normal)*mat3(viewMatrix);
        float stripe=exp(-14.*abs(reflected.y-.26));
        outgoingLight*=.75+.11*smoothstep(-.39,.68,reflected.y);
        outgoingLight+=diffuseColor.rgb*(.05+.51*stripe);
        #include <opaque_fragment>
      `)}),v&&xi(d,v,{daylight:!0,key:"v14-micro/"+h,shore:v==="alabaster"?t:null}),n(d,h)}const s=new wt({metalness:.95,roughness:.176});s.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float lightBand=exp(-17.*abs(ray.y-.23))+.57*exp(-23.*abs(ray.y+.48));
      float skylight=smoothstep(-.17,.68,ray.y);
      outgoingLight+=diffuseColor.rgb*(.31+.39*skylight+1.08*lightBand);
      float crest=max3(outgoingLight);
      if(crest>1.)outgoingLight*=(1.+.72*(1.-exp((1.-crest)/.72)))/crest;
      #include <opaque_fragment>
    `)},xi(s,"gold",{daylight:!0,metalnessGLSL:`
    diffuseColor.rgb=vVistaWorld.x<0.?vec3(1.,.47,.041):vec3(.813,.926,1.);
    #ifdef USE_COLOR
      // Per-gate accents override the usual west/east garden zoning.
      if(any(lessThan(vColor.rgb,vec3(.999)))) diffuseColor.rgb=vColor.rgb;
    #endif
  `});const o=new wt({color:15328991,roughness:.76,metalness:0,map:Mn("marble_diff.jpg",1/4.8),normalMap:Mn("marble_nor_gl.jpg",1/4.8),normalScale:new oe(.45,.45),roughnessMap:Mn("marble_rough.jpg",1/4.8)});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        diffuseColor.rgb=mix(diffuse,diffuseColor.rgb,.65);
      `).replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      // Pinched eight-pointed rosettes between two tessellated borders.
      vec2 local=mod(p.xz+1.2,2.4)-1.2;
      vec2 a=abs(local);
      float angle=atan(local.x,local.y+.00001), r=length(a);
      float fillet=abs(r-.67-.127*cos(8.*angle));
      vec2 q=microSquares(a);
      float starLine=min(abs(min(q.x,q.y)-.87),abs(max(q.x,q.y)-.42));
      float rim=abs(max(a.x,a.y)-1.087);
      float border=abs(abs(p.x)-3.83);
      float line=min(min(starLine,fillet),min(rim,min(border,abs(border-.23))));
      float aa=min(.17,max(.002,pxWorld*.67));
      float stripeWidth=mix(.014,.046,1.-step(.31,border));
      float leafMark=(1.-smoothstep(0.,stripeWidth+aa,line))*stripeWidth/(stripeWidth+.52*aa);
      float panel=.5+.5*cos(dot(floor((p.xz+1.2)/2.4),vec2(32.64,14.2)));
      diffuseColor.rgb*=.83+.14*panel+.046*cos(p.x*2.+p.z);
      vec3 metal=mix(vec3(.48,.64,.73),vec3(.94,.5,.064),1.-smoothstep(13.,24.,p.z));
      float edgeMark=1.-smoothstep(.085,.125,abs(border-.12));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.189,.164),edgeMark*.85);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal,leafMark);
      metalnessFactor+=.66*leafMark;
      totalEmissiveRadiance+=metal*leafMark*.14;
    `)},xi(o,"paving",{daylight:!0,shore:t,key:"v20-marquetry",metalnessGLSL:nl(.957)});const a=new wt({color:16772558,roughness:.89});xi(a,"stone",{daylight:!0,shore:t,key:"v20-darmak",metalnessGLSL:nl(.91),surfaceGLSL:`
    vec3 sandPos=mat3(.8,0.,.6,0.,1.,0.,-.6,0.,.8)*p;
    float ochre=micro_noise3(sandPos*.245);
    float thicket=.46*ochre+.31*micro_noise3(sandPos*1.3+ochre)
      +.18*micro_noise3(sandPos*4.34)+.05*micro_noise3(p*8.61);
    float grit=microOctave(p,13.,.0012,pxWorld,microHeight,extraAlpha2);
    float dust=microOctave(p,71.,.00063,pxWorld,microHeight,extraAlpha2);
    float grain=microOctave(p,326.,.00019,pxWorld,microHeight,extraAlpha2);
    vec3 saffron=mix(vec3(1.,.582,.138),vec3(1.,.987,.948),smoothstep(.26,.64,thicket+.17*grit));
    diffuseColor.rgb=saffron*(.98+.12*grit+.17*dust+.19*grain);
    float grove=max(smoothstep(39.,49.,abs(p.x)),smoothstep(79.,93.,abs(p.z)));
    float moss=grove*smoothstep(.24,.56,thicket+.23*grit+.17*dust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.043,.159,.052),moss*.93);
    microHeight+=.006*thicket;
  `});const l=new wt({color:15988991,roughness:.54,map:Mn("pebbles_diff.jpg",.5),normalMap:Mn("pebbles_nor_gl.jpg",.5),roughnessMap:Mn("pebbles_rough.jpg",.5)});xi(l,"gem",{daylight:!0,key:"v16-gravel",surfaceGLSL:`
    float drift=microOctave(p,3.8,.004,pxWorld,microHeight,extraAlpha2);
    diffuseColor.rgb*=.88+.4*drift;
  `,metalnessGLSL:nl(.19)});const c=new wt({metalness:.18,roughness:.16});c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow2(1.-abs(dot(eye,normal)));
      float glint=pow(max(0.,dot(reflect(-eye,normal),normalize(vec3(-.41,.7,.54)))),46.);
      vec3 shine=mix(vec3(.5,.72,.95),vec3(1.,.68,.73),edge);
      outgoingLight+=diffuseColor.rgb*(.31+edge*shine)+vec3(1.9,2.,2.3)*glint;
      #include <opaque_fragment>
    `)};const f=ar(new Ks({color:new Le(3.93,1.88,.397)}),"v14-glow",null,"vVistaWorld",kn,e);return f.name="Lantern light",{shade:n,glow:f,refraction:qx(),gardenMetal:n(s,"West garden gold • East garden silver"),paving:n(o,"Inlaid marble"),sand:n(a,"Darmak and saffron"),stone:r("Carved alabaster",16773337,0,.78,"alabaster",{normalMap:Mn("marble_nor_gl.jpg"),normalScale:new oe(.35,.35),roughnessMap:Mn("marble_rough.jpg")}),pearl:r("Pearl shell",16775155,.18,.24,"nacre",{side:At,emissive:2562843}),gold:r("Brushed gold",15246144,.81,.32,"gold",{emissive:2954498}),silver:r("Silver",13888511,.68,.28,"gold",{emissive:1055010}),yaqut:n(new Hs({color:10162462,metalness:.05,roughness:.08,ior:1.77,clearcoat:1,clearcoatRoughness:.04,emissive:3998988,emissiveIntensity:.45,iridescence:.15,iridescenceIOR:1.77}),"Yaqut • ruby inlay"),jade:r("Malachite",549204,.24,.26),mortar:n(new Hs({color:2101258,roughness:1,specularIntensity:.035,sheen:.18,sheenColor:4465689,sheenRoughness:1}),"Velvet musk mortar"),gem:n(c,"Pearls and rubies"),bed:n(l,"Pearl gravel"),brick:n(Yx(),"Qusur • chamfered gold and silver")}}function _h(i){const{place:e,flush:t}=ga(i),n=new zt,r=new Ut(1,1,1,12),s=new En,o=new Map;function a(u,g){g.index||g.setIndex(Array.from({length:g.attributes.position.count},(v,m)=>m)),o.has(u)||o.set(u,[]),o.get(u).push(g)}function l(u,g,v,m,d,M,b,x=0,y=0,S=0){e(n,u,new de(g,v,m),d,M,b,x,y,S)}function c(u,g,v,m,d,M){e(r,u,new de(g,v,m),d,M,d)}function f(u,g,v,m,d,M=d){e(s,u,new de(g,v,m),d,M,d)}function h(u,g=[]){const v=new Map;function m(M,b,x=0,y=0,S=0){b.index||b.setIndex(Array.from({length:b.attributes.position.count},(E,_)=>_)),v.has(M)||v.set(M,[]),v.get(M).push(b.translate(x,y,S))}u(m);const d=[...v].map(([M,b])=>{const x=na(b);return g.includes(M)&&(x.userData.fineRelief=!0),[M,x]});return(M,b,x,y=0,S=1,E=S,_=S,w)=>{for(const[T,A]of d){const L=w==null?void 0:w.get(T);e(A,T,new de(M,b,x),S,E,_,y,0,0,L)}}}function p(){for(const[u,g]of o){const v=new Tt(na(g),u);v.name=u.name,i.add(v)}t()}return{place:e,block:l,post:c,jewel:f,add:a,prototype:h,finish:p}}const{PI:Zi,sin:xu,cos:hs,abs:Jx}=Math,Ir=16772038,Ln=16760659,Uo=1471834;function _u(i,e){return new lt({name:e?"UpperMist":"UpperFalls",uniforms:{vistaTime:i},transparent:!0,depthWrite:!1,forceSinglePass:!0,side:At,vertexShader:`
      varying vec2 q;
      varying vec3 world,tint;
      void main(){
        q=uv;
        tint=instanceColor;
        vec4 p=instanceMatrix*vec4(position,1.);
        // Only the long plunges follow a ballistic arc. The endpoints stay
        // locked to the lips while the falling sheet gains vertical speed.
        float drop=instanceMatrix[1].y;
        if(drop>24.) p.y+=drop*q.y*(1.-q.y);
        world=(modelMatrix*p).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:kn+`
      varying vec2 q;
      varying vec3 world,tint;
      void main(){
        float t=vistaTime;
        float a=q.x*23.+.56*sin(13.*q.y+1.9*t);
        float flow=.5+.5*cos(a+sin(57.*q.y+4.*t+a));
        ${e?`
        vec2 r=q*2.-1.;
        r.y+=.13*sin(a*.5+t);
        float opacity=.54*(1.-smoothstep(.05,1.,dot(r,r)));
        `:`
        float opacity=(.72+.26*flow)*smoothstep(0.,.08,min(q.x,1.-q.x));
        `}
        gl_FragColor=vec4(twilightFog(tint*(1.1+.53*flow),world),opacity);
      }`})}function Qx(i,e){const t=new Bn;t.name="Darajat",i.add(t);const n=_h(t);function r(x,y,S=.12){const E=new wt({name:x,color:y,metalness:S,roughness:.37,emissive:y,emissiveIntensity:.12});return ar(E,x,null,"vVistaWorld",kn,e)}const s=r("Terrace stone and cornices",16777215),o=r("Ivory arcade",Ir),a=r("Gilded roofs",Ln,.56),l=r("DarajatCitadels",6864574,.34),c=new zt;function f(x,y,S,E,_,w,T,A=0,L=0){n.place(c,s,new de(y,S,E),_,w,T,A,0,L,x)}f(Uo,0,-23,0,720,3,720);for(const x of[-1,1])f(14728325,x*187,-10,0,120,2,514),f(14728325,0,-10,x*187,254,2,127);const h=new jr;h.moveTo(-.5,0),h.lineTo(-.38,0),h.lineTo(-.38,.48),h.quadraticCurveTo(-.38,.73,0,.91),h.quadraticCurveTo(.38,.73,.38,.48),h.lineTo(.38,0),h.lineTo(.5,0),h.lineTo(.5,1),h.lineTo(-.5,1),h.closePath();const p=new dr(h,{depth:1,bevelEnabled:!1,curveSegments:5}).translate(0,0,-.5),u=Ct([[1,0],[1.05,.24],[.86,.57],[.24,.86],[.08,1],[0,1.26]],12),g=new fa,v=n.prototype(x=>{x(l,new Ut(.87,.95,1,8),0,.5);for(const y of[.05,.91])x(a,new Ut(1.06,1.08,.12,8),0,y);for(let y=0;y<8;y++){const S=y*Zi/4;x(o,new zt(.09,.88,.09),.92*xu(S),.48,.92*hs(S))}});for(const[x,y,S,E,_,w]of[[-118,34,8,11,9,0],[-175,62,16,12,12,2],[-250,110,12,12,15,1],[-280,132,13,11,16,2],[-307,155,15,9,16,3]])for(const T of[-1,1])for(let A=0;A<E;A++){const L=(A+.5)/E,R=-T*Math.atan(52*L/(_*E)),P=T*(22+(A+.5)*_),D=x-26*(1-L*L),U=y+S*L*L,O=_*.86,X=_/hs(R)+.4;f(13350296,P,(U-14)/2,D-3,X,U+14,12,R),f(Ln,P,U-O,D+3,X,.73,3,R),n.place(p,o,new de(P,U-O,D+4),X,O,2.3,R),f(Ir,P,U,D+2,X,1.1,8,R),f(Ln,P,U+.73,D+2,X,.42,8.5,R);for(let B=0;B<3;B++){const $=(B-1)*_*.32;n.place(g,s,new de(P+$,U+.9,D+5-$*Math.tan(R)),_*.23,1.6+1.1*hs(A*7+B),2,R,0,0,Uo)}if(!w||A%3===1)continue;const N=w+ +(A%3===0),F=_*.39;for(let B=0;B<N;B++)v(P,U+.9+B*F,D,R,F-.26*B,F,F-.26*B);n.place(u,a,new de(P,U+.9+N*F,D),F,F*1.26,F,R)}for(const[x,y,S,E,_,w]of[[104,20,10,10,13.4,1],[142,44,12,10,15.2,2]])for(const T of[-1,1])for(let A=0;A<E;A++){const L=(A+.5)/E,R=68-L*132,P=9*xu(L*Zi),D=T*(x+P),U=-T*Zi/2,O=y+S*L,X=_*.78,N=T<0?14204564:14013128;f(N,D,(O-14)/2,R,_+.4,O+14,12,U),f(Ln,D-T*3,O-X,R,_+.4,.73,3,U),n.place(p,o,new de(D-T*4,O-X,R),_+.4,X,2.3,U),f(Ir,D-T*2,O,R,_+.4,1.1,8,U),f(Ln,D-T*2,O+.73,R,_+.4,.42,8.5,U);for(let $=0;$<3;$++){const Q=($-1)*_*.32;n.place(g,s,new de(D-T*5,O+.9,R+Q),_*.22,1.5+1*hs(A*5+$),2,U,0,0,Uo)}if(A%2===1)continue;const F=w+ +(A%4===0),B=_*.35;for(let $=0;$<F;$++)v(D,O+.9+$*B,R,U,B-.24*$,B,B-.24*$);n.place(u,a,new de(D,O+.9+F*B,R),B,B*1.24,B,U)}for(const[x,y,S,E,_,w]of[[114,22,7,10,12.8,1],[148,44,10,9,15.4,2]])for(let T=0;T<E;T++){const A=(T+.5)/E-.5,L=A*E*_,R=x+10*(1-4*A*A),P=y+S*4*A*A,D=_*.82,U=Zi;f(13876376,L,(P-14)/2,R+3,_+.4,P+14,12,U),f(Ln,L,P-D,R-3,_+.4,.73,3,U),n.place(p,o,new de(L,P-D,R-4),_+.4,D,2.3,U),f(Ir,L,P,R-2,_+.4,1.1,8,U),f(Ln,L,P+.73,R-2,_+.4,.42,8.5,U);for(let N=0;N<3;N++){const F=(N-1)*_*.32;n.place(g,s,new de(L+F,P+.9,R-5),_*.22,1.5+1*hs(T*6+N),2,U,0,0,Uo)}if(T%2===1)continue;const O=w+ +(Math.abs(A)<.22),X=_*.37;for(let N=0;N<O;N++)v(L,P+.9+N*X,R,U,X-.24*N,X,X-.24*N);n.place(u,a,new de(L,P+.9+O*X,R),X,X*1.25,X,U)}const m=r("Al-Firdaws • headwater plateau",16773071);n.block(m,0,101,-357,104,226,44);for(let x=-4;x<=4;x++)for(const y of[121,161])n.place(p,o,new de(x*11.4,y,-335),11.4,39,3),f(Ln,x*11.4,y,-335,11.4,1.3,4);for(const[x,y]of[[201,111],[208,109],[214,107]])f(Ln,0,x,-357,y,1.3,46);const d=new vn(1,1,1,12),M=_u(e,!1),b=_u(e,!0);for(const[x,y]of Uc.entries()){const S=[9759487,16774104,15595263,16761948][x];n.place(p,m,new de(y,214,-335),10.8,15,5),f(Ln,y,229,-335,11,.86,5.6);const E=[[-333,215],[-298,136],[-250,135],[-208,75],[-175,74],[-132,41],[-118,40],[Ts-1.87,Jx(y)>12?28.82:33.62]];for(let _=1;_<E.length;_++){const[w,T]=E[_-1],[A,L]=E[_],R=(w+A)/2,P=(T+L)/2,D=Math.atan2(T-L,A-w),U=Math.hypot(T-L,A-w),O=T-L>24,X=O?5.4:4.8;if(n.place(d,M,new de(y,P,R),X,U+.32,1,0,0,D-Zi/2,S),O)n.place(d,b,new de(y,L+1.8,A+1),12,9,1,0,0,0,S);else{f(Ir,y,P-1.14,R,X+1.6,1.8,U+.8,0,D);for(const N of[-1,1])f(Ln,y+N*(X/2+.23),P,R,.53,.75,U,0,D);f(Ir,y,T-1.3,w,9,2,9),n.place(d,M,new de(y,T+.06,w),8.4,8.4,1,0,0,-Zi/2,S);for(let N=0;N<4;N++){const F=(N+.5)/4,B=T+(L-T)*F-1;n.place(p,o,new de(y,0,w+(A-w)*F),(A-w)/4,B,4.5,Zi/2)}}}}n.finish()}class jx extends rm{constructor(e){super(e),this.type=Vt}parse(e){const o=function(_,w){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},h=function(_,w,T){w=w||1024;let L=_.pos,R=-1,P=0,D="",U=String.fromCharCode.apply(null,new Uint16Array(_.subarray(L,L+128)));for(;0>(R=U.indexOf(`
`))&&P<w&&L<_.byteLength;)D+=U,P+=U.length,L+=128,U=String.fromCharCode.apply(null,new Uint16Array(_.subarray(L,L+128)));return-1<R?(_.pos+=P+R+1,D+U.slice(0,R)):!1},p=function(_){const w=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let D,U;for((_.pos>=_.byteLength||!(D=h(_)))&&o(1,"no header found"),(U=D.match(w))||o(3,"bad initial token"),P.valid|=1,P.programtype=U[1],P.string+=D+`
`;D=h(_),D!==!1;){if(P.string+=D+`
`,D.charAt(0)==="#"){P.comments+=D+`
`;continue}if((U=D.match(T))&&(P.gamma=parseFloat(U[1])),(U=D.match(A))&&(P.exposure=parseFloat(U[1])),(U=D.match(L))&&(P.valid|=2,P.format=U[1]),(U=D.match(R))&&(P.valid|=4,P.height=parseInt(U[1],10),P.width=parseInt(U[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},u=function(_,w,T){const A=w;if(A<8||A>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);A!==(_[2]<<8|_[3])&&o(3,"wrong scanline width");const L=new Uint8Array(4*w*T);L.length||o(4,"unable to allocate buffer space");let R=0,P=0;const D=4*A,U=new Uint8Array(4),O=new Uint8Array(D);let X=T;for(;X>0&&P<_.byteLength;){P+4>_.byteLength&&o(1),U[0]=_[P++],U[1]=_[P++],U[2]=_[P++],U[3]=_[P++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=A)&&o(3,"bad rgbe scanline format");let N=0,F;for(;N<D&&P<_.byteLength;){F=_[P++];const $=F>128;if($&&(F-=128),(F===0||N+F>D)&&o(3,"bad scanline data"),$){const Q=_[P++];for(let le=0;le<F;le++)O[N++]=Q}else O.set(_.subarray(P,P+F),N),N+=F,P+=F}const B=A;for(let $=0;$<B;$++){let Q=0;L[R]=O[$+Q],Q+=A,L[R+1]=O[$+Q],Q+=A,L[R+2]=O[$+Q],Q+=A,L[R+3]=O[$+Q],R+=4}X--}return L},g=function(_,w,T,A){const L=_[w+3],R=Math.pow(2,L-128)/255;T[A+0]=_[w+0]*R,T[A+1]=_[w+1]*R,T[A+2]=_[w+2]*R,T[A+3]=1},v=function(_,w,T,A){const L=_[w+3],R=Math.pow(2,L-128)/255;T[A+0]=Br.toHalfFloat(Math.min(_[w+0]*R,65504)),T[A+1]=Br.toHalfFloat(Math.min(_[w+1]*R,65504)),T[A+2]=Br.toHalfFloat(Math.min(_[w+2]*R,65504)),T[A+3]=Br.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const d=p(m),M=d.width,b=d.height,x=u(m.subarray(m.pos),M,b);let y,S,E;switch(this.type){case gn:E=x.length/4;const _=new Float32Array(E*4);for(let T=0;T<E;T++)g(x,T*4,_,T*4);y=_,S=gn;break;case Vt:E=x.length/4;const w=new Uint16Array(E*4);for(let T=0;T<E;T++)v(x,T*4,w,T*4);y=w,S=Vt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:b,data:y,header:d.string,gamma:d.gamma,exposure:d.exposure,type:S,colorSpace:Ds,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class e_ extends Ac{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new zt;e.deleteAttribute("uv");const t=new wt({side:tn}),n=new wt,r=new am(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Tt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Ti(e,n,6),a=new Nt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Tt(e,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Tt(e,Dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const f=new Tt(e,Dr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const h=new Tt(e,Dr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const p=new Tt(e,Dr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const u=new Tt(e,Dr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Dr(i){return new Jp({color:0,emissive:16777215,emissiveIntensity:i})}const t_=`
  varying vec2 sky;
  void main() {
    sky = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,n_=`
  uniform float time;
  uniform vec3 horizon;
  varying vec2 sky;
  const float tau = 6.2831853;
  float bell(float x) { return exp(-x*x); }
  float fade() {
    vec2 edge = min(sky, 1.-sky);
    return smoothstep(0., .19, edge.x) * smoothstep(0., .16, edge.y);
  }
  // Attenuate fine threads before they reach the pixel sampling limit.
  float thread(float cycles) {
    return .5 + .5*cos(tau*cycles)*(1.-smoothstep(.24,.55,fwidth(cycles)));
  }
  float crest(float x) { return .398 - .29*x*x; }
  float folds(float x) {
    return .026*sin(10.*x + .085*time) + .012*sin(21.*x - .053*time)
         + .004*sin(46.*x + .09*time);
  }
`,i_=`
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float h = crest(x) + folds(x) - y;
    float u = x + .026*x*h + .004*sin(12.*x+time*.07);
    float light = .5+.5*sin(37.*u + 1.6*sin(15.*u-time*.06));
    float shafts = light*light*(.32+.38*thread(34.*u)+.30*thread(89.*u));
    float mist = smoothstep(.04,.26,y)*smoothstep(-.04,.09,h);
    gl_FragColor = vec4(mix(horizon,vec3(.88,1.,.91),.81),
                        fade()*mist*(.024+.18*shafts));
  }`,r_=`
  uniform vec3 jade, emerald, deep;
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float u = x + .011*sin(17.*x + .08*time) + .006*sin(28.*x-.04*time);
    float h = y - crest(x) + .064 - folds(x);
    float pleats = .55*thread(8.*u+.4*h) + .3*thread(19.*u-h) + .15*thread(51.*u);
    float weave = thread(93.*u+51.*h)*thread(93.*u-51.*h);
    float hem = bell((h+.032)/.01);
    float sheen = .41*pleats + .11*weave + .4*hem;
    vec3 dye = mix(deep,emerald,smoothstep(-.09,.015,h));
    dye = mix(dye,jade,sheen);
    float cloth = bell(h/.082)*(.57+.28*pleats) + .21*hem;
    gl_FragColor = vec4(dye, fade()*cloth);
  }`,s_=`
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float h = y - crest(x);
    // Spread the phase with elevation, keeping both ends fixed.
    float fan = 384.*(sky.x - .29*x*(1.-x*x)*(y-.32));
    float fine = thread(fan);
    float phase = fan/15. + .41*cos(27.*x) + .12*sin(68.*x);
    float groups = thread(phase) * (.38+.62*thread(fan/5.+.26*sin(32.*x)));
    float r = h + .005*cos(10.*x) - .004*sin(time*.07+6.*x*x);
    float fringe = thread(48.*r+2.6*x*x+.32*cos(15.*x));
    float bands = bell(r/.045) + .47*bell((r-.078)/.028);
    float glint = bell(r/.004) + .6*bell((r+.022)/.0028) + .41*bell((r-.075)/.003);
    float intensity = bands*(.023+.082*fringe+.083*fine+.16*groups)
                    + .39*glint + bell((h+.065+folds(x))/.103)*groups*.13;
    vec3 light = mix(vec3(.78,.94,1.),vec3(1.,.72,.31),.88*thread(14.*r+.28));
    gl_FragColor = vec4(light,fade()*intensity);
  }`;function o_(i){const e=new ht,t=[];for(let s=1;s<=360;s++){const o=2*(s*.618033989%1)-1,a=16-32*(s*.41421356%1);t.push(o*65,s*.73205081%1,a)}e.setAttribute("position",new Ue(t,3));const n=new lt({transparent:!0,depthWrite:!1,uniforms:{time:i},vertexShader:`
      uniform float time;
      varying vec3 tint;
      varying float gleam;
      void main() {
        float id = float(gl_VertexID);
        float seed = fract(sin(id*31.7)*4375.2);
        float rise = fract(position.y+time*(.009+.009*seed));
        float x = position.x/65.;
        vec3 p = vec3(position.x + 1.7*sin(seed*49.+time*.12),
                      94.*rise, position.z);
        vec4 v = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*v;
        float flash = pow(.5+.5*sin(id+time*(.39+.3*seed)),6.);
        gl_PointSize = clamp((3.+4.*seed+5.*flash)*180./max(1.,-v.z),2.,14.);
        gleam = (.13+.44*flash)*smoothstep(0.,.13,rise)
              *(1.-smoothstep(.64,1.,rise))*(1.-smoothstep(.75,1.,abs(x)));
        tint = vec3(1.15,1.32,1.30);
      }`,fragmentShader:`
      varying vec3 tint;
      varying float gleam;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        float r = dot(p,p);
        float core = exp(-12.*r);
        float edge = exp(-60.*(r-.31)*(r-.31));
        vec3 color = tint*(.76+.37*core)+vec3(.19,.23,.27)*exp(-42.*dot(p+.14,p+.14));
        gl_FragColor = vec4(color, gleam*(core+.15*edge+.19*exp(-4.*r))
                                  *(1.-smoothstep(.54,1.,r)));
      }`}),r=new Cc(e,n);return r.frustumCulled=!1,r}function a_(i,e,t){const n=[];function r(s,o,a,l={}){const c=new vn(1,1,64,1),{position:f,uv:h}=c.attributes;for(let u=0;u<f.count;u++){const g=h.getX(u)*2-1,v=s-39*g*g;f.setXYZ(u,g*v,-28+.62*v*h.getY(u),155-v)}const p=new lt({uniforms:{time:e,horizon:{value:t},...l},vertexShader:t_,fragmentShader:n_+o,transparent:!0,depthWrite:!1,blending:a});n.push(new Tt(c,p))}return r(245,i_,Si),r(224,r_,Gr,{jade:{value:new Le(5038248)},emerald:{value:new Le(2009210)},deep:{value:new Le(1006666)}}),r(206,s_,Si),n.push(o_(e)),n.forEach((s,o)=>{s.renderOrder=o-5,i.add(s)}),{dispose(){for(const s of n)i.remove(s),s.geometry.dispose(),s.material.dispose()}}}const{sin:fi,cos:yu,PI:Ui,hypot:l_}=Math,va=0,Oc=1,qs=2,qr=3,Qr=4,zc=5,c_={[va]:{len:46,aspect:.1,pairs:25,rise:214,density:5.1,tipCount:39},[Oc]:{len:54,aspect:.137,pairs:15,rise:127,density:3.7,tipCount:12},[qs]:{len:69,aspect:.242,pairs:10,rise:127,density:2.43,tipCount:12},[Qr]:{len:89,aspect:.242,pairs:7,rise:127,density:2.43,tipCount:12},[zc]:{len:144,aspect:.213,pairs:4,rise:142,density:2.65,tipCount:6}};function yh(i){const e=i===va,t=i===Oc,n=i===zc,r=e?384:768,s=e?1024:768,o=document.createElement("canvas");o.width=r,o.height=s;const a=o.getContext("2d",{alpha:!1});a.lineCap="round";let l=37113+i;const c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,f=(m,d=0)=>`rgb(${Math.round(255*Math.min(1,m))},255,${d})`;function h(m,d,M,b,x,y,S,E){a.beginPath(),a.moveTo(m,d),a.quadraticCurveTo(M,b,x,y),a.lineWidth=S,a.strokeStyle=E,a.stroke()}function p(m,d,M,b,x,y){const S=yu(M)*b,E=fi(M)*b;if(Math.min(m,m+S,r-m,r-m-S,d,d+E,s-d,s-d-E)<x+5)return;a.save(),a.translate(m,d),a.rotate(M);const _=(c()-.5)*x*.57,w=c()<.5?1:-1,T=a.createLinearGradient(0,-x*w,0,x*w);for(const[A,L]of[[0,.65],[.4,.49],[.5,.67],[.54,1.24],[.91,.89],[1,.66]])T.addColorStop(A,f(y*L));if(a.fillStyle=T,a.beginPath(),a.moveTo(0,0),i===qr)a.bezierCurveTo(-.09*b,-.61*x,.18*b,-.89*x,.35*b,-1.08*x),a.quadraticCurveTo(.4*b,-.54*x,b,0),a.quadraticCurveTo(.45*b,.57*x,.36*b,1.02*x),a.bezierCurveTo(.21*b,.75*x,-.07*b,.63*x,0,0);else if(e||t)a.bezierCurveTo(.21*b,-1.17*x,.59*b,_-x,b,0),a.bezierCurveTo(.66*b,_+x,.22*b,1.17*x,0,0);else{const A=L=>x*fi(Ui*L)**.78*(1.16-.39*L);for(const L of[-1,1])for(let R=1;R<=12;R++){const P=L<0?R/12:1-R/12,D=R%2?1.035:.945;a.lineTo(b*P,_*fi(Ui*P)+L*A(P)*D)}}if(a.fill(),x>6&&(a.lineWidth=1.35,a.strokeStyle=f(.43*y),a.stroke(),a.clip(),h(0,0,.48*b,_*1.86,b*.92,.22*_,Math.max(1,x*.081),f(.21+y,n?255:0)),x>12))for(let A=1;A<=5;A++)for(const L of[-1,1]){const R=.105*A,P=_*fi(Ui*R);h(R*b,P,(R+.13)*b,P+L*x*.3,(R+.205)*b,P+L*x*.73*fi(Ui*(R+.2)),x*.043,f(.94*y,n?84:0))}a.restore()}function u(m,d,M){for(let b=0;b<5;b++){const x=b*2*Ui/5;a.fillStyle=f(.94,255),a.beginPath(),a.ellipse(m+.55*M*yu(x),d+.55*M*fi(x),M*.59,M*.38,x,0,2*Ui),a.fill()}a.fillStyle=f(.89,95),a.beginPath(),a.arc(m,d,M*.35,0,2*Ui),a.fill()}function g(m,d,M,b,x,y,S,E){const _=M-m,w=b-d,T=Math.atan2(w,_),A=(c()-.5)*.49;h(m,d,m+.5*_-A*w,d+.5*w+A*_,M,b,Math.max(1.7,.053*y),f(E*.54));for(let L=0;L<x;L++){const R=(L+.3+c()*.36)/x,P=2*A*R*(1-R),D=L%2?1:-1,U=T+Math.atan(2*A*(1-2*R))+D*((e?.49:1.02)-.42*R+.49*c()),O=y*(.76+.44*c())*(1-.28*R*R);p(m+R*_-P*w,d+R*w+P*_,U,O,O*S*(.78+.38*c()),E*(.49+.57*c()+.18*R))}p(M,b,T-Math.atan(2*A),y*.79,y*S*.72,E),(i===qs||i===Qr||i===qr)&&c()<(i===qs?.33:.11)&&u(M,b,y*(.14+.065*c()))}if(i===qr)for(let m=0;m<16;m++){const d=51+m*44+c()*12,M=s*(.19+.7*c());g(d,s-32,d+fi(m*7)*29,s-M,Math.ceil(M/18),62,.46,.57+.38*c())}else{const{len:m,aspect:d,pairs:M,rise:b,density:x,tipCount:y}=c_[i],S=s-17,E=m*.95,_=w=>r*(.5+.058*fi(5*w));for(const w of[0,1]){a.beginPath(),a.moveTo(_(0),S);for(let T=1;T<=24;T++)a.lineTo(_(T/24),S+(E-S)*T/24);a.strokeStyle=f(.29),a.lineWidth=n?7:4,a.stroke();for(let T=0;T<M;T++)for(const A of[-1,1]){const L=.035+.87*(T+(A>0?.4:0)+.32*c())/M,R=S+(E-S)*L,P=e?1-L**1.8:fi(Ui*(.22+.78*L))**.67,D=(A<0?_(L):r-_(L))-.42*m-8,U=Math.min(D,(r*.47-m*.65)*P*(w?.57+.53*c():.27+.49*c())),O=b*(.62+.65*c())*(1-.61*L),X=_(L)+A*U,N=Math.max(E,R-O),F=m*(w?1:.79)*(.88+c()*.22),B=Math.ceil(l_(U,R-N)*x/F);g(_(L),R,X,N,B,F,d,(w?.66:.36)+.21*c()+.11*L)}}g(_(.62),S+.62*(E-S),_(1),E,y,m,d,.96)}const v=new mp(o);return v.anisotropy=4,v}const Mh=`
  float leafCoverage(float field,bool singleSample) {
    float band=clamp(.54*fwidth(field),.025,.29);
    float alpha=smoothstep(-band,band,field);
    if(singleSample) {
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      if(alpha<.12+.76*noise) discard;
      return 1.;
    }
    if(alpha<=0.) discard;
    return alpha;
  }
`,Xn=k,{sin:Dt,cos:Ji,exp:f_,abs:u_,hypot:h_,PI:Ys}=Math,As=Ys*2,Sh=_t.degToRad(137.5),Yo=_t.smoothstep,d_=new Xn(-.54,.79,-.31).normalize(),$o=(i,e,t)=>new Xn(Ji(i)*e,t,Dt(i)*e),p_=`
  vec3 axisWood(vec2 q) {
    float a = 6.2831853*q.x;
    return vec3(cos(a),sin(a),q.y*2.2);
  }
  vec2 cambium(vec2 q, float footprint) {
    vec3 s = axisWood(q);
    float grain = micro_noise3(s*vec3(3.1,3.1,1.9))-.5;
    float crack = micro_noise3(s*vec3(7.,7.,3.3)+3.2)*.48-.24;
    float vein = abs(grain+.69*crack*microBand(11.,footprint));
    return vec2(smoothstep(.014,.143,vein),grain);
  }
`;function m_(){const i=new wt({name:"Shade tree • chased gold",color:15119440,metalness:.88,roughness:.29,normalMap:Mn("bark_nor_gl.jpg",2),normalScale:new oe(.85,.85),roughnessMap:Mn("bark_rough.jpg",2),envMapIntensity:1.2,emissive:3875333,emissiveIntensity:.25});return i.onBeforeCompile=e=>{const t=`varying vec2 vWood; varying vec3 vBast; varying float vFilament, vHollow;
`;e.vertexShader=`attribute float filament, hollow; attribute vec3 bast;
`+t+e.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vWood=uv;
        vBast=bast;
        vFilament=filament;
        vHollow=hollow;
      `),e.fragmentShader=t+e.fragmentShader.replace("#include <opaque_fragment>",`
      // The wood transmits warm light at the rim. Ease the point light's
      // near-field peak in linear space before the composer extracts bloom.
      float rim = pow(1.-microNoV,2.);
      outgoingLight += vec3(.51,.216,.031)*rim*(1.-moss)*(.37+.63*crest);
      outgoingLight *= mix(1.-.23*smoothstep(.1,.37,-shear),.89+.33*tufts+.42*grit+.28*speck,moss);
      outgoingLight *= 1.-fissure*(.48-.32*moss)-.29*hairline;
      outgoingLight *= 1.+(.29*lip-.65*cleft)*(1.-.84*moss);
      outgoingLight *= 1.+.15*hair+.16*grit+.26*fibreGrain+.20*speck;
      outgoingLight += moss*vec3(.028,.072,.017)*rim;
      float peak = max3(outgoingLight);
      float shoulder = 1.33+.78*smoothstep(4.,10.,p.y)+1.19*vFilament;
      if (peak>.84) outgoingLight *= (.84+shoulder*(1.-exp((.84-peak)/shoulder)))/peak;
      #include <opaque_fragment>
    `)},g_(i,"bark",`
    vec3 Nw = transformNormalByInverseViewMatrix(microGeometricNormal(),viewMatrix);
    vec3 Vw = normalize(cameraPosition-p);
    vec2 q = vWood;
    float footprint = max(length(dFdx(q)),length(dFdy(q)))*3.2;
    vec3 growth = axisWood(q);
    q.x += .109*(micro_noise3(growth*1.36)-.5)
         + .026*(micro_noise3(growth*4.2)-.5) * microBand(8.,footprint)
         + .005*(micro_noise3(growth*14.)-.5) * microBand(24.,footprint);
    // Invert the surface Jacobian for a metric parallax ray in bark UV.
    vec3 dx=dFdx(p), dy=dFdy(p);
    vec3 rx=cross(dy,Nw), ry=cross(Nw,dx);
    float det=dot(rx,dx);
    vec2 uvRay=(dot(Vw,rx)*dFdx(q)+dot(Vw,ry)*dFdy(q))*sign(det)/max(1e-10,abs(det));
    float reliefFade=microBand(8.,footprint)*(1.-smoothstep(6.,15.,length(vViewPosition)));
    uvRay*=.023*reliefFade/max(.32,dot(Nw,Vw));
    vec2 field=cambium(q,footprint);
    if(reliefFade>0. && field.x<1.) {
      float previous=1.-field.x;
      for(int i=1;i<=5;i++) {
        float t=float(i)*.2;
        float residual=1.-cambium(q-uvRay*t,footprint).x-t;
        if(residual<=0.) {
          q-=uvRay*(t-.2+.2*previous/max(1e-6,previous-residual));
          break;
        }
        previous=residual;
      }
      field=cambium(q,footprint);
    }
    vec3 fibres=axisWood(q)*vec3(1.,1.,.67);
    float filament=microOctave(fibres*.18,68.,.0021,footprint,microHeight,extraAlpha2);
    float thread=microOctave(fibres*.18,172.,.00065,footprint,microHeight,extraAlpha2);
    vec3 striation=vBast+.14*(micro_noise3(vBast*1.41)-.5)+.038*(micro_noise3(vBast*5.)-.5);
    float fibrePx=max(length(dFdx(vBast)),length(dFdy(vBast)));
    float flake=microOctave(striation,9.,.017,fibrePx,microHeight,extraAlpha2);
    float hair=microOctave(striation,26.,.0048,fibrePx,microHeight,extraAlpha2);
    float splinter=microOctave(striation,62.,.0012,fibrePx,microHeight,extraAlpha2);
    float split=(1.-field.x)*microBand(4.,footprint);
    // The buttress flares faster than the cylindrical UVs. Add a second
    // grain field in metres to keep the exposed sides as fine as the crest.
    vec3 bast=p*vec3(1.,.127,1.);
    bast.xz+=.082*micro_noise3(bast*2.)+.024*micro_noise3(bast*8.);
    float reed=microOctave(bast,12.,.012,pxWorld,microHeight,extraAlpha2);
    float strand=microOctave(bast,39.,.0027,pxWorld,microHeight,extraAlpha2);
    float shear=smoothstep(.72,2.47,p.y)*(reed+.69*strand);
    float hairline=exp(-27.*abs(reed+.43*strand-.036))*microBand(34.,pxWorld)
                   *smoothstep(.72,2.4,p.y);
    microHeight-=.0036*hairline;
    // Across the expanded sides of the trunk, trace secondary splits in
    // metres, independent of the angular spacing of the loft. Integrate
    // their dark core and raised lip over the projected pixel footprint.
    float seam=micro_noise3(bast*vec3(6.8,2.9,7.7))-.5+.23*reed+.067*strand;
    float span=max(.001,fwidth(seam));
    float mantle=smoothstep(2.2,4.,length(vBast.xy))*microBand(11.,pxWorld)
                *smoothstep(.03,.57,patches+.36*reed+.31*tufts);
    float coverage=mantle*min(1.,.063/span);
    float cleft=coverage*(1.-smoothstep(.012,.048+.56*span,abs(seam)));
    float lip=coverage*(1.-smoothstep(.003,.029+.58*span,abs(seam-.054)));
    microHeight+=.0021*lip-.0052*cleft;
    float fissure=smoothstep(.16,.39,abs(flake+.57*hair+.19*strand));
    microHeight-=.005*fissure;
    float fibre=flake+.73*hair+.62*splinter+.18*grit+.24*tufts+.56*shear;
    float crest=clamp(.61+.48*field.y+.62*filament+.49*thread-.28*split+.62*fibre,0.,1.);
    float hollow=clamp(.52*split+.56*vHollow-.32*field.y-.34*fibre,0.,1.);
    float damp=1.-smoothstep(.04,.44,p.y+.07*grit);
    float shelf=smoothstep(-.13,.81,Nw.y);
    float seat=1.-smoothstep(.04,1.63,p.y-.36*shelf);
    float moss=smoothstep(.59,.94,seat*(.67+.54*shelf)+.58*damp+
      .39*hollow+.4*(patches-.5)+.26*grit+.14*speck+.36*tufts);
    moss*=1.-smoothstep(1.44,2.36,p.y);
    moss*=.15;
    vec3 gold=mix(vec3(.52,.34,.08),vec3(1.,.82,.42),crest);
    diffuseColor.rgb=mix(gold*(1.-.66*hollow),mossColor,moss);
    float light=(.092+1.28*crest*crest)*(1.-.87*hollow);
    light*=(.31+.69*smoothstep(.25,3.,p.y))*(.73+.54*Nw.y+.23*patches);
    float crown=smoothstep(3.,11.,p.y);
    float solar=pow(saturate(.61+fibre+.23*field.y),4.)*(1.-.78*hollow);
    light+=.17*crown+.81*solar*smoothstep(.74,3.75,p.y);
    light+=.55*crown*exp(-.34*abs(p.y-11.8));
    totalEmissiveRadiance*=mix(light,2.27,vFilament)*(1.-moss)*(1.-.72*damp);
    microHeight+=.014*(field.x-.7)*microBand(6.,footprint)+.012*moss;
    microHeight+=.0021*moss*(grit+speck);
    microAO*=max(0.,1.-.76*hollow-.26*damp);
    roughnessFactor=mix(roughnessFactor+.064+.071*hollow-.205*crest*crest-.04*damp,.88,moss);
  `,p_,"metalnessFactor*=1.-moss;")}function g_(i,e,t,n="",r=""){const s="v14/"+e,o=`
    vec3 ground = mat3(.8,.36,-.48,0.,.8,.6,.6,-.48,.64)*p;
    float patches = micro_noise3(ground*2.48+.46*micro_noise3(ground*5.));
    float grit = microOctave(ground,32.,.0029,pxWorld,microHeight,extraAlpha2);
    float fibreGrain = microOctave(ground,57.,.0012,pxWorld,microHeight,extraAlpha2);
    vec3 fine = ground + .008*(grit+fibreGrain);
    float speck = microOctave(fine,121.,.00081,pxWorld,microHeight,extraAlpha2);
    float down = microOctave(ground,348.,.00024,pxWorld,microHeight,extraAlpha2);
    float tufts = microOctave(ground,12.,.0047,pxWorld,microHeight,extraAlpha2);
    vec3 mossColor = mix(vec3(.002,.016,.011),vec3(.061,.166,.038),
                         saturate(.12+.71*patches+.81*tufts+.66*grit+.52*speck+.56*fibreGrain+.55*down));
    ${t}
  `;return hh(xi(i,"stone",{surfaceGLSL:o,key:s,helpers:n,metalnessGLSL:r,daylight:!0}),kn)}function v_(i,e,t){const n=[],r=[],s=[],o=[],a=[],l=[],c=[],f=[],h=[],p=M=>new Xn(.74*Dt(6*M)-.84*M,-1.4+18.8*M,.53*Dt(8*M)+.21*Dt(14*M));function u(M,b,x,y,S,E,_=null){let w,T,A=0;const L=Math.max(1,Math.round(b(0)*1.7)),R=S<0?1.96:S===0?4.67:.85;for(let P=0;P<=x;P++){const D=P/x,U=M(D),O=M(Math.min(1,D+.002)).sub(M(Math.max(0,D-.002))).normalize();w||(w=u_(O.x)<.9?new Xn(1,0,0):new Xn(0,0,1)),w.addScaledVector(O,-w.dot(O)).normalize();const X=new Xn().crossVectors(O,w);T&&(A+=T.distanceTo(U)),T=U;const N=n.length/3;c.push([N,N+y]);const F=E+1.42*D+.27*Dt(D*7+E),B=S===0?.14+.79*f_(-7*Math.max(0,D-.07)):.12,$=b(D);for(let Q=0;Q<=y;Q++){const le=As*Q/y,xe=Ji(4*le+F)**6+.49*Ji(7*le-F)**4+.22*Ji(11*le+2*F)**4,me=.019*Dt(22*le+3*F)+.009*Dt(41*le-5*F),H=$*(1+B*xe+.043*Dt(3*le+F)+(S<=0?me:0));a.push(R*Ji(le+F*.22),R*Dt(le+F*.22),A*.16),o.push(1-Yo(xe,.018,.81));const q=U.clone().addScaledVector(w,H*Ji(le)).addScaledVector(X,H*Dt(le));n.push(q.x,q.y,q.z),s.push(S===3?.77+.18*D:S===2?.29*D:0),r.push(L*Q/y+F*(S<=0?.085:.19),A/(S>=2?2.8:6));const ee=N+Q;if(_&&D<.55){const ye=q.clone().sub(_.origin).projectOnPlane(_.direction).normalize();f.push([ee,ye,1-Yo(D,.12,.55)])}if(P&&Q<y){const ye=ee-y-1;l.push(ye,ye+1,ee,ee,ye+1,ee+1)}}}}function g(M,b,x,y,S=0,E=null){const _=[7,7,11,0][M],w=Array.from({length:_},()=>.72+e()*.56),T=w.reduce((D,U)=>D+U**2.25,0),A=M?.32:.62,L=M?x*.72:2.42,R=w.map((D,U)=>({t:A+(.96-A)*U/(_-1),fraction:D**2.25/T}));function P(D){if(M===3)return x*(1-D)**.81;if(D<A)return _t.lerp(x,L,D/A);let U=0;for(const O of R)U+=O.fraction*(1-Yo(D,O.t,Math.min(1,O.t+.085)));return L*U**(1/2.25)}u(b,P,[68,26,20,16][M],[112,22,9,6][M],M,S,E);for(let D=0;D<_;D++){const{t:U,fraction:O}=R[D],X=L*O**(1/2.25),N=b(U),F=b(U+.01).sub(b(U-.01)).normalize(),B=y+D*Sh,$=[0,11.9,6.2,2.6][M+1]*(.72+.51*e()),Q=[5.7,3.1,1.45][M]*(.48+e())+(M?0:D*.53),le=$o(B,1,0);M&&le.lerp($o(y,1,0),.41).normalize();const xe=new Xn(-le.z,0,le.x),me=e()*As,H=q=>{const ee=Dt(Ys*q),ye=N.clone().addScaledVector(F,$*.24*ee).addScaledVector(le,$*q*(.6+.4*q)).addScaledVector(xe,$*(.14*ee*Dt(5*q+me)+.029*q*Dt(19*q+me)));return ye.y+=Q*(.46*q+.54*q**3)+$*.066*Dt(8*q+me)*ee,ye};g(M+1,H,X,Math.atan2(le.z,le.x),me,{origin:N,direction:F}),(M===1||M===2&&e()<.72)&&h.push({center:H(M===1?.65:.92),size:(M===1?3.7:1.85)*(.7+e()*.65)})}}g(0,p,3.44,.23);for(let M=0;M<10;M++){const b=M*As/10+.08*Dt(M*7),x=8+e()*5,y=3.8+2.6*e();u(E=>{const _=$o(b+.15*Dt(6*E+M)*E,.6+E*x,0);return _.y=y*(1-E)**3+.8*Dt(Ys*E)+.29*Dt(10*E)-1.12*E,_},E=>(2.18-1.6*E)*(1-E)**.6,39,42,-1,b,{origin:p((y+1.4)/18.8),direction:new Xn(0,1,0)})}const v=new ht;v.setAttribute("position",new Ue(n,3)),v.setAttribute("bast",new Ue(a,3)),v.setAttribute("hollow",new Ue(o,1)),v.setAttribute("filament",new Ue(s,1)),v.setAttribute("uv",new Ue(r,2)),v.setIndex(l),v.computeVertexNormals();const m=v.attributes.normal,d=new Xn;for(const[M,b,x]of f)d.fromBufferAttribute(m,M).lerp(b,x).normalize(),m.setXYZ(M,d.x,d.y,d.z);for(const[M,b]of c)d.fromBufferAttribute(m,M).add(new Xn().fromBufferAttribute(m,b)).normalize(),m.setXYZ(M,d.x,d.y,d.z),m.setXYZ(b,d.x,d.y,d.z);return i.add(new Tt(v,t)),{crowns:h,wood:v}}function x_(){const i=[];for(let e=0;e<=4;e++){const t=e/4,n=Dt(Ys*t),r=[];for(let s=0;s<=4;s++){const o=.5*s-1,a=.5*o*(.79+.21*n)+.042*n,l=t-.5+.07*o*Dt(4*t),c=.163*n-.113*o*o+.062*o*(2*t-1)+.026*o*o*Dt(9*t+o);r.push([a,l,c,.5+.5*o,t])}i.push(r)}return kt(i)}function __(i,e,t,n,r=kn){const s={value:!0},o=new wt({alphaMap:yh(zc),alphaToCoverage:!0,side:At,roughness:.84});o.onBeforeCompile=y=>{y.uniforms.singleSample=s,y.uniforms.time=n,y.uniforms.sunDir={value:d_},y.vertexShader=`
      attribute vec3 crownCenter;
      varying float exposureLeaf;
      uniform float time;
    `+y.vertexShader.replace("#include <normal_vertex>",`
      vec3 worldPos = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;
      vec3 dome = normalize(worldPos - (modelMatrix*vec4(crownCenter,1.)).xyz);
      float shell = smoothstep(5., 17., length(worldPos.xz-modelMatrix[3].xz));
      float lift = smoothstep(13., 26., worldPos.y);
      exposureLeaf = smoothstep(0.25, 1., 0.52 * shell + 0.52 * lift + 0.24 * dome.y);
      transformedNormal = normalize(mix(normalize(transformedNormal), mat3(viewMatrix) * dome, 0.8));
      #include <normal_vertex>
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.x += uv.y * (0.046 * sin(time * 1.6 + worldPos.x * 0.65 + worldPos.z)
                              + 0.021 * sin(time * 3.2 + worldPos.y * 2.));
    `),y.fragmentShader=`${Mh}
      uniform bool singleSample;
      uniform vec3 sunDir;
      varying float exposureLeaf;
    `+y.fragmentShader.replace("#include <alphamap_fragment>",`
        vec3 blade = texture2D(alphaMap,vAlphaMapUv).rgb;
        float lamina = blade.r / max(blade.g,.11);
        float veins = blade.b;
        float margin = 1.-smoothstep(.48,.97,blade.g);
        diffuseColor.a = leafCoverage(blade.g-.45,singleSample);
        diffuseColor.rgb *= clamp(.03+2.09*lamina+.34*veins,.24,2.04);
      `).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal = normalize(vNormal);
      `).replace("#include <opaque_fragment>",`
        vec3 viewDir = normalize(vViewPosition);
        float transmit = pow(clamp(dot(viewDir, -mat3(viewMatrix) * sunDir), 0.0, 1.0), 3.0);
        float edge = pow(1. - abs(clamp(dot(normal, viewDir), -1., 1.)), 2.);
        float rimLight = (.17+.83*exposureLeaf)*transmit;
        // Cool the sheltered leaves while retaining transmitted light at the rim.
        outgoingLight *= mix(vec3(.29,.36,.39),vec3(.94),exposureLeaf);
        outgoingLight += diffuseColor.rgb * (.22 + 1.31 * rimLight)
                       + vec3(.15,.34,.064) * edge * rimLight * (.23+lamina);
        // Reflected light from the gold picks out the undersides of the
        // closest leaves. Keep the interior cool between the veins.
        float underside = (1.-exposureLeaf)*smoothstep(.14,.88,lamina);
        outgoingLight += vec3(.023,.049,.007)*underside*(.31+.86*veins+.23*edge);
        outgoingLight += vec3(.21,.31,.052)*transmit*(.074+.54*exposureLeaf)
                       * (.04+.78*lamina+.62*veins+.39*margin);
        #include <opaque_fragment>
      `)},hh(o,r,"v15-mudhammatan");const a=y=>Math.ceil(8.1*y*y),l=e.reduce((y,S)=>y+a(S.size),0),c=x_(),f=new ea(new Float32Array(3*l),3);c.setAttribute("crownCenter",f);const h=new Ti(c,o,l);h.onBeforeRender=y=>{var S;s.value=(((S=y.getRenderTarget())==null?void 0:S.samples)??0)===0};const p=new Nt,u=new Le,g=new Le(275496),v=new Le(3175740),m=new Le(90688);let d=0;for(const{center:y,size:S}of e){const E=.45+.42*t(),_=.55+.7*t();for(let w=0;w<a(S);w++){const T=t()*2-1,A=Math.cbrt(t())*S*1.095;p.position.copy($o(w*Sh,A*Math.sqrt(1-T*T),E*T*A)).add(y),p.rotation.set(-t()*Ys,t()*As,t()*As);const L=.95+t()*.96,R=h_(p.position.x,p.position.z),P=17.4-.37*R+.9*Ji(5*Math.atan2(y.z,y.x)),D=t();if(p.position.y<P)continue;p.scale.set(L,L*1.16,L),p.updateMatrix(),h.setMatrixAt(d,p.matrix);const U=Yo(R*.52+p.position.y*.55+1.5*T,10,21);u.setHex(137492).lerp(g,.4+.55*D).lerp(D<.25?v:m,U).multiplyScalar(_*(.85+.33*T)),h.setColorAt(d,u),f.setXYZ(d++,y.x,y.y,y.z)}}const M=new Ke,b=new Ke,x=new Le;for(let y=d-1;y>0;y--){const S=Math.floor(t()*(y+1));h.getMatrixAt(y,M),h.getMatrixAt(S,b),h.setMatrixAt(y,b),h.setMatrixAt(S,M),h.getColorAt(y,u),h.getColorAt(S,x),h.setColorAt(y,x),h.setColorAt(S,u);for(let E=0;E<3;E++){const _=3*y+E,w=3*S+E,T=f.array[_];f.array[_]=f.array[w],f.array[w]=T}}return h.count=d,i.add(h),h}function Jn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function y_(i,e,t){const n=new Bn;n.name="Mudhammatan • shade tree",n.position.set(hn.x,0,hn.z),n.scale.setScalar(hn.scale),i.add(n);const r=Jn(3121752331),{crowns:s,wood:o}=v_(n,r,m_());t.disc(hn.x,hn.z,3.8);const a=o.attributes.position;for(let l=0;l<a.count;l+=12)a.getY(l)<.2||a.getY(l)>2.6||t.disc(hn.x+a.getX(l)*hn.scale,hn.z+a.getZ(l)*hn.scale,.3);return()=>__(n,s,r,e)}const ds=new k;function yn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ds.copy(e),ds[n]=0,ds.normalize();const c=.5*o/(o+a),f=1-ds.angleTo(i)/l;return Math.sign(ds[t])===1?f*c:a/(o+a)+c+c*(1-f)}class xa extends zt{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new k,c=new k,f=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,v=new k,m=.5/o;for(let d=0,M=0;d<h.length;d+=3,M+=2)switch(l.fromArray(h,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[d+0]=f.x*Math.sign(l.x)+c.x*s,h[d+1]=f.y*Math.sign(l.y)+c.y*s,h[d+2]=f.z*Math.sign(l.z)+c.z*s,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),u[M+0]=yn(v,c,"z","y",s,n),u[M+1]=1-yn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),u[M+0]=1-yn(v,c,"z","y",s,n),u[M+1]=1-yn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),u[M+0]=1-yn(v,c,"x","z",s,e),u[M+1]=yn(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),u[M+0]=1-yn(v,c,"x","z",s,e),u[M+1]=1-yn(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),u[M+0]=1-yn(v,c,"x","y",s,e),u[M+1]=1-yn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),u[M+0]=yn(v,c,"x","y",s,e),u[M+1]=1-yn(v,c,"y","x",s,t);break}}static fromJSON(e){return new xa(e.width,e.height,e.depth,e.segments,e.radius)}}const{sin:ot,cos:Sn,PI:nt}=Math,$n=[-1,1],Yr=2*nt,jt=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i)),In=(i,e,t=16)=>er(jt(t,i),e,t,5),ys=(i,e,t=32)=>new Hi(i,e,5,t).rotateX(nt/2),ps=(i,e,t,n)=>new xa(i,e,t,2,n),M_=`
  varying vec2 stitchUV;
  float eight(vec2 p) {
    p=abs(p);
    return min(max(p.x,p.y),dot(p,vec2(.70710678)));
  }
  float thread(float d,float w,float pixel) {
    return (1.-smoothstep(max(0.,w-pixel),w+pixel,abs(d)))*min(1.,1.42*w/pixel);
  }
`;function il(i,e,t,n){const r=new wt({side:At,roughness:.64,...t});return r.onBeforeCompile=s=>{s.vertexShader=`varying vec2 stitchUV;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 stitchUV=uv;`),s.fragmentShader=M_+s.fragmentShader.replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        vec2 loomUV=stitchUV;
        float pixel=max(.0002,.62*max(length(dFdx(loomUV)),length(dFdy(loomUV))));
        vec3 gilt=vVistaWorld.x<0.?vec3(1.,.555,.116):vec3(.79,.935,1.);
        vec3 ivory=vec3(1.,.884,.632);
        ${n}
        diffuseColor.rgb=mix(diffuseColor.rgb,gilt,embroidery);
        metalnessFactor+=.54*embroidery;
        roughnessFactor-=.17*embroidery;
        totalEmissiveRadiance+=gilt*.11*embroidery;
      `).replace("#include <opaque_fragment>",`
        float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight+=vec3(.12,.16,.13)*grazing*grazing;
        #include <opaque_fragment>
      `)},i.shade(xi(r,"silk",{daylight:!0}),e)}function S_(i){const e=il(i,"Istabraq • woven metal and silk",{vertexColors:!0},`
    // Each roll reserves a selvage for two metallic bands.
    float end=min(loomUV.y,1.-loomUV.y);
    vec2 cell=abs(fract(loomUV*vec2(8.,4.))-.5);
    float star=eight(cell);
    float motif=thread(star-.248,.033,pixel*8.)+.72*thread(star-.108,.022,pixel*8.);
    float knot=thread(dot(cell,vec2(1.))-.51,.016,pixel*8.);
    float hem=max(thread(end-.056,.019,pixel),thread(end-.106,.006,pixel));
    float embroidery=max(hem,.64*motif+.32*knot);
    diffuseColor.rgb*=.84+.24*smoothstep(.21,.27,star);
  `),t=il(i,"Sundus • gathered emerald silk",{color:38505,transparent:!0,opacity:.42,depthWrite:!1,forceSinglePass:!0},`
    float edge=min(loomUV.x,1.-loomUV.x);
    float embroidery=max(thread(edge-.046,.012,pixel),thread(loomUV.y-.96,.009,pixel));
    diffuseColor.a+=.34*embroidery+.14*pow2(sin(loomUV.x*18.85));
  `),n=il(i,"Zarabi • emerald and ivory rafraf",{color:157001,roughness:.91},`
    vec2 q=abs(loomUV);
    float edge=min(.5-max(q.x,q.y),(.86-q.x-q.y)*.707107);
    vec2 cell=abs(mod(loomUV+.056,.112)-.056);
    float field=eight(cell);
    float cut=eight(loomUV);
    float ring=length(loomUV);
    float flower=ring-.189-.036*cos(8.*atan(loomUV.x,loomUV.y+.00001));
    float braid=abs(dot(cell,vec2(1.))-.058);
    float border=min(abs(edge-.014),abs(edge-.088));
    float guard=min(abs(edge-.024),abs(edge-.078));
    float rim=max(thread(border,.004,pixel),thread(guard,.0018,pixel));
    float band=1.-smoothstep(.021-pixel,.026+pixel,abs(edge-.051));
    float medallion=smoothstep(.267,.272,cut);
    float tracer=max(thread(field-.033,.0024,pixel),thread(braid,.0015,pixel));
    float stars=max(thread(abs(cut-.256)-.007,.0025,pixel),thread(cut-.083,.004,pixel));
    float tendril=max(thread(flower,.003,pixel),thread(flower+.055,.002,pixel));
    float embroidery=max(rim,max(stars,mix(tendril,.71*tracer,medallion)));
    vec3 ground=diffuseColor.rgb*(.68+.44*medallion+.18*tracer);
    ground=mix(ground,ivory,.88*max(band,thread(cut-.113,.013,pixel)));
    ground=mix(ground,vec3(.008,.057,.043),band*thread(field-.026,.013,pixel));
    diffuseColor.rgb=ground*(1.+.23*slub+.36*weave);
    embroidery=max(embroidery,max(band*tracer,thread(cut,.045,pixel)));
  `);return{velvet:e,sheer:t,pile:n}}function b_(i,e){const t=new Le(e),n=new Float32Array(i.attributes.position.count*3);for(let r=0;r<n.length;r+=3)t.toArray(n,r);return i.setAttribute("color",new ln(n,3)),i}function w_(i,e){const t=[[-.36,-.5],[.36,-.5],[.5,-.36],[.5,.36],[.36,.5],[-.36,.5],[-.5,.36],[-.5,-.36]],n=new dr(new jr(t.map(r=>new oe(...r))),{depth:.02,bevelThickness:.005,bevelSize:.002,bevelSegments:2}).rotateX(-nt/2).translate(0,-.025,0);return(r,s,o,a,l,c=0)=>i.place(n,e,new de(r,s+.015,o),a,1,l,c)}function E_(i,{gardenMetal:e,pearl:t,jade:n},{velvet:r,sheer:s},o){const a=(v,m,...d)=>i(r,b_(v,m),...d),p=(v,m,d,M)=>i(t,new ni(M,8,5),v,m,d);for(const v of $n){for(const d of[!1,!0]){const M=d?1.1:2.72,b=d?4:10,x=d?nt/2:0,y=(S,E,_,w)=>i(e,S.translate(E,_,v*((d?1.36:.55)+w)).rotateY(x));for(const S of[.155,.382])y(ps(M,.064,.083,.022),0,S,0);for(let S=0;S<b;S++){const E=M*((S+.5)/b-.5);for(const w of $n)y(In(T=>new de((T-.5)*M/b,w*.112*ot(nt*T),w*.021*Sn(T*Yr)),.019,8),E,.27,.022);const _=new de(E,.27,v*((d?1.36:.55)+.045)).applyAxisAngle(new de(0,1,0),x);o.push({center:_,color:[16775147,11866420,37723][S%3]})}}for(const d of $n){const M=v*1.36,b=d*.55,x=y=>new de(M+v*.078*ot(nt*y),.38+2.02*y,b+.037*d*ot(nt*y));i(e,In(x,.039));for(const y of $n)i(e,In(S=>x(S).add(new de(.041*Sn(4*nt*S)*y,0,.041*ot(4*nt*S)*y)),.009,27));i(e,Ct([[.092,.015],[.097,.06],[.048,.1],[.078,.17],[.054,.33],[.086,.4],[.04,.53]],10),M,0,b);for(const y of[.45,1.24,2.28,2.4]){const S=x((y-.38)/2.02);i(e,Ct([[.04,-.06],[.077,-.039],[.068,.028],[.041,.052]],10),S.x,y,S.z)}p(M,2.47,b,.068),i(e,new En(.065).scale(1,1.94,1),M,2.56,b)}const m=(d,M)=>{const b=.16+.56*(2*M-1)**2+.17*(1-M),x=(.036+.05*b)*ot(d*7*nt+.95*M);return new de(v*(1.447-b*d+.065*ot(nt*M)),2.39-2.27*M+.032*ot(nt*d*6)*M,.57+.11*ot(nt*d)+x+.082*ot(M*Yr))};i(s,kt(jt(22,d=>jt(34,M=>[...m(M,d).toArray(),M,d]))));for(const d of[0,1])i(e,In(M=>m(d,M),.011,25));i(e,In(d=>new de(v*(1.49-.36*d),1.26-.084*ot(nt*d),.58+.22*ot(nt*d)),.023)),i(e,Ct([[.056,-.176],[.014,-.055],[.032,-.025],[.017,0]],10),v*1.15,1.26,.65),p(v*1.15,1.226,.65,.031),i(s,kt(jt(13,d=>jt(18,M=>[v*(1.36+.067*ot(M*6*nt)+.08*ot(nt*d)),2.36-d*1.91,(M-.5)*1.09,M,d]))))}i(s,kt(jt(9,v=>jt(42,m=>[2.7*(m-.5),2.34-1.49*v,-.6+.05*ot(16*nt*m+.59*v)-.135*ot(nt*v),m,v])))),i(n,ps(2.74,.087,1.16,.034),0,.407,0),a(ps(2.7,.247,1.16,.119),27467,0,.551,0),a(ps(2.53,.65,.206,.095).rotateX(-.17),213558,0,.897,-.434);for(const v of[.483,.608])i(e,In(m=>new de((m-.5)*2.55,v,.563),.012,8));function u(v,m,d,M,b,x,y){const S=Ct([[0,-.47],[b*.57,-.5],[b*.9,-.48],[b,-.406],[b*1.023,0],[b,.406],[b*.9,.48],[b*.57,.5],[0,.47]],20).scale(1,M,1);a(S.rotateZ(nt/2).rotateY(x),y,v,m,d);for(const E of $n){const _=ys(b*.991,.012,18).rotateZ(nt/2).translate(M*.407*E,0,0);i(e,_.rotateY(x),v,m,d),p(v+E*M*.484*Sn(x),m,d-E*M*.484*ot(x),b*.226)}}for(const v of $n)u(1.111*v,.838,.113,.91,.174,nt/2,16773065);for(let v=-1;v<=1;v++){u(.705*v,.828,-.12,.686,.163,0,v?34148:16773065);const m=ps(.652,.58,.226,.112),d=m.attributes.position;for(let M=0;M<d.count;M++){const b=d.getX(M),x=d.getY(M),y=1.38-4.7*(b*b+x*x);d.setZ(M,d.getZ(M)*y)}m.computeVertexNormals(),a(m.rotateZ(-v*.086).rotateX(-.23),v?16773065:27467,.701*v,1.116,-.243),i(e,new Hi(.107,.011,5,8).rotateX(-.23),v*.701,1.145,-.088),p(.701*v,1.145,-.083,.036)}const g=(v,m)=>new de(2.84*(v-.5),2.398+.34*ot(nt*v)*ot(nt*m),1.23*(m-.5));a(kt(jt(10,v=>jt(20,m=>[...g(m,v).toArray(),m,v]))),213558);for(const v of[0,.25,.5,.75,1])i(e,In(m=>g(v,m),.026));for(const v of[0,.5,1])i(e,In(m=>g(m,v),.032));i(e,Ct([[.118,0],[.069,.051],[.072,.085],[0,.214]],12),0,2.736,0);for(let v=0;v<4;v++){const m=v*nt/2,d=v%2?1.23:2.84,M=v%2?1.42:.615,b=(x,y)=>new de(d*(x-.5),2.402-y*(.097+.241*ot(nt*x)**2+.072*ot(nt*3*x)**2),M+.036*y*ot(nt*16*x)+.04*ot(y*nt));a(kt(jt(6,x=>jt(48,y=>[...b(y,x).toArray(),y,x]))).rotateY(m),27467);for(const x of[0,.84,1])i(e,In(y=>b(y,x),x===1?.021:.013,40).rotateY(m));for(let x=1;x<12;x++){const y=b(x/12,1).applyAxisAngle(new de(0,1,0),m);p(y.x,y.y-.034,y.z,x===6?.052:.026)}}}function T_(i,e){const t=new lt({name:"Qawarir min fiddah • silver crystal",uniforms:{vistaTime:e},vertexShader:`
      varying vec3 world, outward;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        world=(M*vec4(position,1.)).xyz;
        outward=mat3(M)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 world, outward;
      ${xh}
      ${kn}
      void main(){
        vec3 eye=cameraPosition-world, v=normalize(eye), n=normalize(outward);
        vec3 L=normalize(vec3(-.54,.79,-.31)), R=reflect(-v,n);
        float f=reflectance(.216,n,v);
        vec3 through=refractedBed(eye,n,1./1.52,.019,1.);
        float strip=exp(-14.*abs(R.y-.21))+exp(-29.*abs(R.y+.47));
        float pier=pow(abs(sin(atan(R.x,R.z)*5.)),18.);
        vec3 silver=mix(vec3(.055,.082,.11),vec3(.76,.89,.96),smoothstep(.14,.22,R.y));
        silver+=vec3(1.7,1.84,1.98)*(strip+.79*pier);
        vec3 color=mix(through*vec3(.964,.99,1.),silver,f)+vec3(.06,.076,.087);
        color+=vec3(.48,.55,.59)*pow(max(0.,1.-abs(dot(n,v))),3.2);
        color+=vec3(1.,.91,.78)*min(2.,sunGlint(n,v,L,.11,.00002));
        gl_FragColor=vec4(twilightFog(color,world),1.);
      }`});return t.customProgramCacheKey=()=>"v14-qawarir-silver",i.refraction.bindMaterial(t),t}function A_(i,{gardenMetal:e,silver:t,pearl:n,jade:r},s,o){i(n,Ct([[0,.033],[.376,.033],[.416,.065],[.344,.117],[.302,.17],[.286,.386],[.377,.466],[.481,.491],[.5,.53],[.492,.555],[0,.555]],24));for(const[u,g]of[[.41,.065],[.348,.12],[.335,.433],[.491,.503],[.5,.555]])i(e,ys(u,.012),0,g);i(r,new Ut(.315,.326,.28,12),0,.278);for(let u=0;u<12;u++){const g=u*nt/6,v=Ct([[.042,0],[.057,.027],[.043,.053],[.035,.085]],8);u%2===0&&i(e,v,.356*ot(g),0,.356*Sn(g));for(const m of $n)i(e,In(M=>new de(.334*ot(g+m*.239*ot(nt*M)),.116+.326*M,.334*Sn(g+m*.239*ot(nt*M))),.014,9));i(n,new En(.043).scale(1,1.86,1).rotateY(g),.331*ot(g),.282,.331*Sn(g))}const l=.555+.023;i(e,Ct([[0,0],[.318,0],[.378,.009],[.432,.038],[.459,.067],[.459,.077],[.448,.081],[.423,.058],[.359,.023],[0,.023]],64),0,.555,0),i(e,ys(.455,.006,64),0,.555+.077,0);const c=new ht;c.setAttribute("position",new Ue([0,.005,.307,0,0,.246,-.026,0,.284,-.039,0,.319,0,0,.358,.039,0,.319,.026,0,.284],3)),c.setAttribute("uv",new Ue(new Float32Array(14),2)),c.setIndex([0,1,2,0,2,3,0,3,4,0,4,5,0,5,6,0,6,1]),c.computeVertexNormals();for(let u=0;u<8;u++)i(e,c.clone().rotateY((u+.5)*nt/4),0,l,0);for(const u of $n){const g=.214*u,v=.158;i(t,Ct([[0,0],[.079,0],[.079,.012],[.03,.026],[.015,.056],[.012,.105],[.033,.138],[.055,.152]],24),g,l,v),i(s,Ct([[0,.119],[.066,.155],[.087,.207],[.092,.288],[.084,.29],[.077,.21],[.056,.161],[0,.137]],32),g,l,v),i(o,Ct([[0,.138],[.055,.162],[.076,.211],[.083,.289],[.078,.287],[.065,.286],[0,.286]],32),g,l,v);for(const[m,d]of[[.089,.29],[.069,.16],[.017,.084]])i(t,ys(m,.004,32),g,l+d,v)}const f=-.129;i(e,Ct([[0,0],[.125,0],[.138,.016],[.126,.035],[.095,.046],[.119,.065],[.155,.103],[.18,.173],[.182,.221],[.173,.262],[.146,.313],[.096,.366],[.062,.412],[.047,.512],[.043,.674],[.052,.755],[.084,.805],[.087,.821],[.076,.824],[.044,.761],[.034,.675],[.038,.512],[0,.42]],40),0,l,f);for(const[u,g]of[[.138,.016],[.18,.18],[.179,.238],[.056,.438],[.046,.669],[.086,.821]])i(e,ys(u,.006),0,l+g,f);i(e,er([[-.041,.656],[-.14,.686],[-.254,.643],[-.291,.547],[-.263,.394],[-.159,.262]].map(([u,g])=>new de(u,g,0)),.018,28,10),0,l,f);const h=new ti([[.132,.178],[.214,.266],[.272,.429],[.307,.606],[.351,.684],[.418,.714]].map(([u,g])=>new de(u,g,0))),p=jt(26,u=>[u,0]).concat(jt(12,u=>[1-.46*u,.009]));i(e,kt(p.map(([u,g])=>{const v=h.getPoint(u),m=h.getTangent(u),d=.069-.047*u+.022*u**13-g;return jt(20,M=>[v.x-m.y*d*Sn(M*Yr),v.y+m.x*d*Sn(M*Yr),-d*ot(M*Yr)])})),0,l,f)}function C_(i,{gardenMetal:e},t){i(e,Ct([[0,.24],[.104,.245],[.08,.29],[.176,.33],[.22,.41],[.235,.435],[.201,.435],[.17,.38],[0,.36]],10));for(let a=0;a<3;a++){const l=a*Yr/3;i(e,In(c=>{const f=.22-.11*ot(nt*c)-.055*c;return new de(f*ot(l),.014+.333*c,f*Sn(l))},.021,3))}for(let a=0;a<8;a++){const l=a*nt/4,c=jt(3,f=>{const h=.211*(1-f),p=.211*f;return new de(h*ot(l)+p*Sn(l),.43+.158*ot(nt*f),h*Sn(l)-p*ot(l))});i(e,er(c,.013,3,3))}const n=`
    uniform float vistaTime;
    varying vec2 v;
    varying vec3 wp;
    varying float phase;
    void main(){
      v=uv;
      phase=dot(instanceMatrix[3].xz,vec2(.76,.39));
      wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      #ifdef WISP
        wp.xz+=v.y*vec2(.14*sin(phase+5.*v.y-vistaTime),.09*cos(7.*v.y-.74*vistaTime+phase));
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,r=`
    varying vec2 v;
    varying vec3 wp;
    varying float phase;
    ${kn}
    ${is}
  `,s=new lt({name:"Oud embers",uniforms:{vistaTime:t},vertexShader:n,fragmentShader:r+`
      void main(){
        float pulse=.88+.12*sin(vistaTime*1.3+phase);
        float grain=haze(wp.xz*64.);
        vec3 glow=vec3(2.4,.58,.08)*pulse;
        vec3 wood=vec3(.14,.046,.013)*(.43+grain)+glow*smoothstep(.69,.96,grain);
        vec3 color=v.x<0.?wood:glow*(.53+.68*grain);
        gl_FragColor=vec4(twilightFog(color,wp),1.);
      }`});s.customProgramCacheKey=()=>"v18-oud-ember",i(s,new Rc(.187,10).rotateX(-nt/2),0,.41);for(let a=0;a<3;a++){const l=new En().scale(.047,.041,.092).rotateY(a*2.1);l.attributes.uv.array.fill(-1),i(s,l,.074*ot(a*2.1),.424,.074*Sn(a*2.1))}const o=new lt({name:"Oud wisps",uniforms:{vistaTime:t},defines:{WISP:1},vertexShader:n,transparent:!0,depthWrite:!1,side:At,forceSinglePass:!0,blending:Si,fragmentShader:r+`
      void main(){
        float rise=4.*v.y-.64*vistaTime;
        float drift=haze(vec2(phase,rise))-.5;
        float x=2.*v.x-1.;
        float veil=exp(-14.*pow(abs(x-.87*drift),2.))*(1.-smoothstep(.65,1.,abs(x)));
        float fade=smoothstep(0.,.13,v.y)*(1.-smoothstep(.28,1.,v.y));
        float alpha=veil*fade*(.1+.24*haze(vec2(x+phase,rise*2.)));
        gl_FragColor=vec4(twilightFog(vec3(.92,.88,.78),wp),alpha);
      }`});for(const a of[0,nt/2])i(o,kt(jt(4,l=>$n.map(c=>[c*(.081+.26*l),.46+1.34*l,0,(1+c)/2,l]))).rotateY(a))}function R_(i,e,t,n){const r=S_(e),s=T_(e,n),o=[],a=e.shade(new Hs({roughness:.15,clearcoat:1,ior:1.65}),"cabochon"),l=new ni(1,8,5),c=i.prototype(d=>E_(d,e,r,o)),f=new Hs({color:16777215,roughness:.157,clearcoat:.83,clearcoatRoughness:.12,emissive:16777215,emissiveIntensity:1.31});f.onBeforeCompile=d=>{d.vertexShader=`varying float rim;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      rim=smoothstep(.716,.867,position.y);
    `),d.fragmentShader=`varying float rim;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=mix(vec3(.72,.79,.86),vec3(1.08,1.07,1.03),rim);
    `)},e.shade(f,"Ka's dihaqan • brimming white cups");const h=i.prototype(d=>A_(d,e,s,f)),p=i.prototype(d=>C_(d,e,n));function u(d,M,b,x,y=1){p(d,M,b,x,y),t.disc(d,b,.32*y)}const g=w_(i,r.pile);function v(d,M,b,x,y=1,S=y){c(d,M,b,x,y,S,y);const E=new Ke().makeRotationY(x).scale(new de(y,S,y)).setPosition(d,M,b);for(const{center:_,color:w}of o)i.place(l,a,_.clone().applyMatrix4(E),.037*y,.059*S,.037*y,x,0,0,w);t.wall(d,b,2.98*y,1.59*y,x)}function m(d,M,b,x,y=1){h(d,M,b,x,y),t.disc(d,b,.51*y)}for(const d of $n)for(const M of[-10.6,-3.4]){const b=en(d<0?0:3,M),x=b.x-d*(b.w+1.01);m(x,5,M,-d*nt/2,.92),u(x-d*1.08,5,M,-d*nt/2)}return{couch:v,stand:m,rug:g,censer:u}}const{sin:mi,cos:Zn,PI:Fn}=Math,bh=(i,e)=>new ua(i.map(t=>new oe(...t)),e);function ic({radius:i,height:e,spring:t,arch:n,opening:r,thickness:s,doors:o=4,squareness:a=0}){const l=[],c=[],f=2*Fn/o,h=128/o,p=8,u=24,g=28,v=10,m=p+u;function d(y,S,E,_){const w=Fn*_/v,T=s*(1-Zn(w))*.5,A=mi(w)*s*.45,L=e-t-T,R=Fn*.5*Math.min(1,Math.max(0,(E-p)/u)),P=(r-A/i)*Zn(R)*(1-.12*mi(R)**2),D=y*f+P+(f-2*P)*S/h,U=Math.asin((n-A)*mi(R)/L),O=U+(Fn*.5-U)*Math.max(0,E-m)/g,X=Math.min(1,E/p),N=t*X+L*mi(O),F=2+a*Zn(O)**2,B=(Math.abs(mi(D))**F+Math.abs(Zn(D))**F)**(-1/F),$=(i-T)*Zn(O)*B*(1-.036*(1-X)**2);return l.push($*mi(D),N,$*Zn(D)),l.length/3-1}function M(y,S,E,_,w=!1){let T;for(let A=0;A<=S;A++){const L=Array.from({length:y+1},(R,P)=>E(P,A));if(A)for(let R=0;R<y;R++){const P=T[R],D=T[R+1],U=L[R],O=L[R+1];_?c.push(P,U,D):c.push(P,D,U),!(w&&A===S)&&(_?c.push(D,U,O):c.push(D,O,U))}T=L}}for(let y=0;y<o;y++){for(const S of[0,v])M(h,m+g,(E,_)=>d(y,E,_,S),S>0,!0);for(const S of[0,h])M(v,m,(E,_)=>d(y,S,_,E),S===0);M(h,v,(S,E)=>d(y,S,0,E),!0)}const b=new ht;b.setAttribute("position",new Ue(l,3)),b.setIndex(c);const x=Ux(b);return x.computeVertexNormals(),x}function P_(i,e,t){const s=e.shade(new wt({color:16773057,metalness:.83,roughness:.17,emissive:12223547,emissiveIntensity:1.37}),"Halqah • gate rings"),o=i.prototype(a=>{function l(c,f){const h=new jr;return h.moveTo(c,c),h.lineTo(c,7.04-c),h.quadraticCurveTo(c,10.78-c,4.108-c,12.74-c),h.lineTo(4.108-c,c),h.closePath(),new dr(h,{depth:f,bevelThickness:.034,bevelSize:.032,bevelSegments:3,curveSegments:24}).translate(0,0,-f/2)}a(e.gold,l(0,.34)),a(e.jade,l(.24,.388)),a(e.gold,l(.39,.431)),a(e.jade,l(.53,.47));for(const c of[-1,1]){const f=(p,u,g,v)=>a(e.gold,new zt(g,v,.075),p,u,c*.263);for(const p of[.67,4.108-.67])f(p,3.94,.052,6.65);for(const p of[.63,1.19,3.86,7.24])f(4.108/2,p,4.108-1.28,.075);for(const p of[1.19,4.108-1.19])f(p,5.55,.042,3.37);for(const p of[5.56,8.65]){for(const u of[-1,1])for(const g of[-1,1])a(e.gold,new zt(.073,1.26,.061).rotateZ(u*g*.62),4.108/2+u*.365,p+g*.51,c*.273);a(p===5.56?e.yaqut:e.silver,new En(.32).scale(1,1.58,.36),4.108/2,p,c*.27)}const h=4.108-1.26;a(e.gold,new Ut(.256,.288,.14,8).rotateX(Fn/2),h,3.1,c*.315),a(s,new ni(.14,16,12),h,3.1,c*.423),a(s,new Hi(.497,.071,12,56),h,2.604,c*.451)}});return(a,l,c,f,h)=>{const p=nc(new k(a,l,c),f),u=h?1.19:0,g=h?.96:0;for(const v of[-1,1]){const m=p(v*4.14,h?.055:.03,-g);if(o(m.x,m.y,m.z,f-v*u+(v>0?Fn:0)),h){const d=p(v*(4.14-2.054*Zn(u)),0,-g-2.054*mi(u));t.wall(d.x,d.z,4.108,.64,f-v*u)}}if(!h){t.wall(a,c,2*4.14,1.04,f);const v=p(0,11.5,-.53);i.block(e.stone,v.x,v.y,v.z,10.6,9.2,.46,f);for(const m of[-1,1]){const d=p(m*4.67,3.5,-.53);i.block(e.stone,d.x,d.y,d.z,1.15,7.1,.46,f)}}}}const L_=`
  float turn=atan(vPart.x,vPart.z+.0001)/6.283185+.5;
  vec2 grid=vec2(14.*turn,2.*(vPart.y+.5));
  vec2 cell=floor(grid), q=fract(grid)-.5;
  q.y*=1.72;
  vec3 V=normalize(cameraPosition-vVistaWorld);
  vec2 radial=normalize(vVistaWorld.xz-vCenter.xz);
  vec2 shear=vec2(dot(V.xz,vec2(radial.y,-radial.x)),V.y);
  vec2 inner=q-.085*shear/max(dot(radial,V.xz),.26);
  float sd=max(length(vec2(abs(q.x)+.23,max(0.,q.y-.14)))-.452,-.52-q.y);
  float recess=max(length(vec2(abs(inner.x)+.23,max(0.,inner.y-.14)))-.45,-.51-inner.y);
  float width=clamp(fwidth(sd),.023,.49);
  float hole=1.-smoothstep(-width*.5,width*.5,sd);
  float reveal=1.-smoothstep(-width*.5,width*.5,recess);
  float border=1.-smoothstep(-width,width,abs(sd-.056)-.061);
  float seed=dot(vCenter.xz,vec2(.132,.373))+dot(cell,vec2(.581,.793));
  float occupancy=fract(sin(seed*42.71)*418.7);
  float temp=fract(sin(seed*9.35)*324.2);
  vec3 lamp=mix(vec3(1.,.261,.051),vec3(1.,.558,.203),temp);
  diffuseColor.rgb*=1.-.93*hole;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.221,.049),.74*border);
  diffuseColor.rgb*=.69+.31*smoothstep(-.52,.08,vPart.y);
  float source=hole*(.21+reveal*(.42+1.53*exp(-12.*dot(inner,inner))));
  // Pier shafts, a pierced fanlight and a thin enamel band at the spring.
  // Use arc length derivatives across the wrap instead of dFdx(atan(...)).
  float paneWidth=length(fwidth(vPart.xz))*2.23;
  float resolved=1.-smoothstep(.09,.29,paneWidth);
  float stem=(1.-smoothstep(.014,.046+paneWidth*.38,abs(inner.x)))*hole;
  float lace=abs(abs(inner.x)+.31*abs(inner.y-.16)-.149);
  float fan=(1.-smoothstep(.008,.033+.23*paneWidth,lace))*smoothstep(.06,.17,inner.y)*hole;
  float mullion=max(stem,fan)*resolved;
  float pier=1.-smoothstep(.024,.111+paneWidth*.41,.5-abs(q.x));
  float belt=smoothstep(.628,.702,abs(q.y));
  float diamond=1.-smoothstep(.04,.071+paneWidth,abs(abs(q.x)-.26)+abs(abs(q.y)-.734));
  vec3 gilding=vec3(.72,.347,.052);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.021,.157,.15),.83*belt);
  diffuseColor.rgb=mix(diffuseColor.rgb,gilding,max(mullion,max(pier*.76,diamond)*resolved));
  totalEmissiveRadiance+=lamp*(.12*border+source*(1.-.78*mullion))*mix(.043,2.52,step(.31,occupancy));
  totalEmissiveRadiance+=vec3(.106,.061,.019)*(diamond+pier)*resolved;
`,I_=`
  float azimuth=atan(vPart.x,vPart.z+.0001);
  float rib=azimuth*16.;
  // Differentiate circumference instead of the wrapped angle.
  float span=length(fwidth(vPart.xz))/max(length(vPart.xz),.01);
  float resolved=1.-smoothstep(.082,.31,span);
  vec3 tangent=vec3(cos(azimuth),0.,-sin(azimuth));
  normal=normalize(normal+mat3(viewMatrix)*tangent*(.19*sin(rib)*resolved));
  float chase=pow(.5-.5*cos(rib),8.)*resolved;
  diffuseColor.rgb*=1.-.24*resolved*pow(.5-.5*cos(rib),2.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.425,.082),chase*.93);
  totalEmissiveRadiance+=vec3(.17,.085,.023)*chase;
`,D_=`
  vec3 N=normal*mat3(viewMatrix);
  float run=abs(N.x)>abs(N.z)?vVistaWorld.z:vVistaWorld.x;
  vec2 block=vec2(run/.84,vVistaWorld.y/.315);
  vec2 aa=max(fwidth(block),vec2(.001));
  float odd=mod(floor(block.y),2.);
  block.x+=.5*odd;
  vec2 margin=.5-abs(fract(block)-.5);
  vec2 line=vec2(.006,.016);
  vec2 seam=clamp((line-margin)/aa+.5,0.,1.)*min(vec2(1.),2.*line/aa);
  float air=1.-smoothstep(30.,145.,length(vViewPosition));
  float joint=max(seam.x,seam.y)*air*(1.-smoothstep(.12,.65,aa.y));
  float resolved=(1.-smoothstep(.24,.93,aa.y))*(.29+.71*air);
  float course=mix(.5,mod(floor(block.x)+floor(block.y),2.),
                   resolved*smoothstep(0.,1.,min(margin.x/aa.x,margin.y/aa.y)));
  vec3 brick=mix(vec3(.92,.95,.99),vec3(.95,.78,.38),course);
  float polish=fract(dot(floor(block),vec2(.618,.317)))-.5;
  brick*=1.+.135*polish*resolved;
  diffuseColor.rgb=mix(brick,vec3(.09,.042,.024),joint);
  metalnessFactor=metalness*(1.-joint);
  roughnessFactor=mix(.235+.075*course,.96,joint);
  // Supplement the indoor environment map with the open valley horizon.
  vec3 reflected=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
  vec3 sky=mix(vec3(.18,.16,.115),vec3(.4,.56,.67),smoothstep(-.38,.67,reflected.y));
  float horizon=.23+.074*sin(9.*reflected.x+5.*reflected.z);
  sky+=vec3(.55,.397,.235)*exp(-12.*abs(reflected.y-horizon+.038*polish*resolved));
  totalEmissiveRadiance+=brick*sky*(1.-joint)*(.64+.3*vPart.y);
`,N_=`
  // Invert the quadratic arch's x(t) to locate its actual inner edge.
  float t=(sqrt(.0324+7.28*max(0.,2.-abs(vPart.x)))-.18)/3.64;
  float soffit=(vPart.y-t*(2.44-.21*t))*(.18+3.64*t)/length(vec2(.18+3.64*t,2.44-.42*t));
  float wedge=atan(vPart.y,vPart.x)*7.3211;
  float fw=clamp(fwidth(wedge),.015,1.);
  float jointLine=smoothstep(.42-.5*fw,.42+.5*fw,abs(fract(wedge)-.5));
  float cut=1.-smoothstep(.33,.42,soffit);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*(1.17+.21*fract(floor(wedge)*.618)
    -.79*jointLine-.54*smoothstep(.26,.37,soffit)),cut);
  diffuseColor.rgb*=.56+.44*smoothstep(-.01,.14,soffit);
  diffuseColor.rgb*=.56+.44*smoothstep(.12,.22,abs(vPart.z));
  float stringCourse=1.-smoothstep(.013,.061+.18*fw,abs(soffit-.361));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.197,.028),.71*stringCourse);
  // The two half lozenges on adjacent spans meet over the pier axis.
  float inlay=abs(abs(vPart.x)-2.)+.71*abs(vPart.y-2.06);
  float enamel=1.-smoothstep(.159,.218+.11*fw,inlay);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.064,.204,.166),enamel);
  diffuseColor.rgb+=vec3(.51,.281,.06)*(1.-smoothstep(.041,.098+.11*fw,inlay));
  float ruby=(1.-smoothstep(.04,.06+.11*fw,inlay))*.06/(.06+fw);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.06,.11),ruby);
`;function U_(i,e,t){const n=i===ki;function r(a,l,c={},f=0){const h=new wt({color:a,metalness:f,roughness:.48});return h.name=l,ar(h,(n?"night-":"pearl-")+l+"-v11",p=>{const u=`varying vec3 vPart; flat varying vec3 vCenter;
`;p.vertexShader=u+p.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vPart=position;
        vCenter=instanceMatrix[3].xyz;
      `),Object.assign(p.uniforms,t.uniforms),p.fragmentShader=u+ns+p.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        float exposure=sunAccess(vVistaWorld);
        reflectedLight.directDiffuse*=.26+.74*exposure;
        reflectedLight.indirectDiffuse*=.66+.34*exposure;
        reflectedLight.directSpecular*=exposure;
      `);for(const[g,v]of Object.entries(c)){const m="#include <"+g+">";p.fragmentShader=p.fragmentShader.replace(m,m+`
`+v)}},"vVistaWorld",i,e)}const s=n?"vec3(.26,.47,.73)":"vec3(.52,.291,.093)",o=ar(new Ks({color:n?new Le(9.1,4.7,1.48):new Le(2.4,1.85,1.15)}),"finial-"+n,void 0,"vVistaWorld",i,e);return o.name="Lanterns",{ivory:r(16773075,"Cornices"),foundation:r(16777215,"Retaining walls",{normal_fragment_maps:D_},.89),arch:r(16113086,"Voussoirs",{color_fragment:N_}),gallery:r(16771012,"Drums",{emissivemap_fragment:L_+(n?"":"totalEmissiveRadiance*=.46;")}),loggia:r(3220282,"Loggias",{emissivemap_fragment:`
      float bay=fract((vPart.x+.5)*9.);
      float glow=exp(-8.*pow(abs(bay-.5),2.)-4.1*vPart.y*vPart.y);
      totalEmissiveRadiance+=vec3(1.,.37,.079)*(.036+.57*glow)*${n?"1.":".49"};
    `}),roof:r(16773598,"Ogee roofs",{normal_fragment_maps:I_,aomap_fragment:`
      float rim=pow(1.-clamp(dot(normal,geometryViewDir),0.,1.),3.);
      reflectedLight.indirectSpecular+=${s}*rim;
    `},.13),gold:r(16761957,"Gilded trim",{emissivemap_fragment:"totalEmissiveRadiance+=vec3(.079,.034,.004);"},.43),beacon:o}}function F_(){const i=bh([[1,0],[1.04,.14],[1.035,.29],[.984,.45],[.87,.627],[.701,.79],[.47,.92],[.29,1.016],[.152,1.12],[.052,1.235],[0,1.29]],32),e=i.attributes.position;for(let s=0;s<e.count;s++){const o=Math.atan2(e.getX(s),e.getZ(s)),a=1+.039*Zn(16*o);e.setXYZ(s,e.getX(s)*a,e.getY(s),e.getZ(s)*a)}i.computeVertexNormals();const t=i.attributes.normal,n=i.parameters.points.length,r=n*i.parameters.segments;for(let s=0;s<n;s++){const o=new k().fromBufferAttribute(t,s).add(new k().fromBufferAttribute(t,s+r)).normalize();t.setXYZ(s,o.x,o.y,o.z),t.setXYZ(s+r,o.x,o.y,o.z)}return i}function O_(){const i=new jr;return i.moveTo(-2,0),i.quadraticCurveTo(-1.91,1.22,0,2.23),i.quadraticCurveTo(1.91,1.22,2,0),i.lineTo(2,2.64),i.lineTo(-2,2.64),i.closePath(),new dr(i,{depth:.42,curveSegments:10,bevelEnabled:!1}).translate(0,0,-.21)}function z_(i,e,t,n){const{fog:r}=n,s=r===ki,{place:o,flush:a}=ga(i),{ivory:l,foundation:c,arch:f,gallery:h,loggia:p,roof:u,gold:g,beacon:v}=U_(r,t,n.light),m=new zt,d=new Ut(1,1,1,16),M=F_(),b=new En,x=O_(),y=new Ut(.49,.71,1,4).rotateY(Fn/4),S=new Ut(.39,.238,.58,4).rotateY(Fn/4),E=bh([[.124,1.11],[.062,1.31],[.112,1.36],[.041,1.41],[.029,1.64],[0,1.87]],10),_=new lt({name:"Aqueduct channels",uniforms:{time:t,vistaTime:t},vertexShader:`varying vec3 wp; void main() {
      wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`
      uniform float time;
      varying vec3 wp;
      ${r}
      void main(){
        float wave=wp.x*4.7+wp.z*6.3-time*2.1+sin(wp.x*2.73-time);
        float glint=pow(.5+.5*sin(wave),5.)*(1.-smoothstep(.75,3.,fwidth(wave)));
        vec3 water=vec3(.072,.343,.314)+vec3(.32,.46,.33)*glint;
        gl_FragColor=vec4(twilightFog(water,wp),1.);
      }`});function w(A,L,R,P=0){const D=nc(A,L,R),U=(N,F,B,$,Q,le,xe)=>o(m,N,D(F,B,$),Q*R,le*R,xe*R,L),O=s?12:15;U(c,0,-O*.5,-.25,11.82,O,7.46),U(c,0,-O*.56-1.36,-.25,12.88,O,8.28);for(const N of[-2.38,-5.76,-9.18])U(l,0,N,-.25,13.06,.135,8.46),U(g,0,N+.107,-.25,12.98,.079,8.38);for(let N=-5;N<=5;N++){const F=1.09*N;o(y,l,D(F,-1.05,3.47),.32*R,1.94*R,.44*R,L),U(g,F,-.31,3.6,.39,.1,.36)}for(const[N,F,B]of[[-2.14,13.09,8.53],[0,12.26,7.93],[1.88,10.82,6.37]]){U(l,0,N,-.25,F,.21,B),U(g,0,N+.13,-.25,F+.05,.061,B+.05),U(l,0,N+.147,-.25,F-.24,.037,B-.24);for(let $=-4;$<=4;$++){const Q=$*F/9;($+P)%3!==0?(e.spill(D(Q,N+.11,B*.5-.24),L,1.65*R,(1.36+.56*Zn($*8.21))*R),e.shrub(D(Q,N+.117,B*.5-.46),.67*R)):(U(l,Q,N+.31,B*.5-.42,.24,.42,.29),U(g,Q,N+.54,B*.5-.42,.31,.079,.33),o(b,v,D(Q,N+.67,B*.5-.42),.088*R,.146*R,.088*R))}for(const $ of[-1,1])for(let Q=-1;Q<=1;Q++)e.spill(D($*F*.5,N+.07,Q*B*.3-.25),L+$*Fn/2,2.73*R,1.93*R)}U(p,0,.98,-.71,10.46,1.72,5.21);for(let N=-4;N<=4;N++){const F=N*1.16;o(x,f,D(F,.91,2.57),.29*R,.34*R,.65*R,L),o(b,v,D(F,1.14,2.11),.062*R,.174*R,.062*R)}for(let N=0;N<=9;N++){const F=(N-4.5)*1.16;o(d,l,D(F,.57,2.57),.083*R,.89*R,.083*R),U(g,F,.93,2.57,.251,.137,.254)}for(const N of[-1,1]){for(let F=0;F<3;F++)e.tree(D(4.81*N,2.04,2.37-F*1.85),R*(.55+.34*(F===0)),0);for(let F=0;F<5;F++)e.tree(D(5.55*N,.12,3.09-F*1.47),R*(.69+.31*mi(F*2)),F%3?0:2);for(let F=0;F<4;F++)e.tree(D(N*(2.5+F*.79),-2.04,3.74),.55*R,F%2)}function X(N,F,B,$,Q=!1){const le=$-1.71*B,xe=(H,q,ee,ye)=>o(d,H,D(N,q,F),B*ee*R,ye*R,B*ee*R,L);if(le>1.87&&xe(c,(le+1.81)*.5,1.02,le-1.77),Q?(xe(g,le-.138*B,1.24,.23*B),xe(l,le-.29*B,1.12,.15*B),o(b,v,D(N,$-.87*B,F),.29*B*R,.74*B*R,.29*B*R)):xe(h,$-.855*B,1,1.71*B),B>1.42||Q){const H=Q?8:14,q=Q?.85*B:B,ee=(Q?.081:.033)*B*R;for(let ye=0;ye<H;ye++){const ge=ye*2*Fn/H,Ie=N+mi(ge)*q,ct=F+Zn(ge)*q;o(d,l,D(Ie,$-.855*B,ct),ee,1.72*B*R,ee)}xe(g,$-.099*B,1.069,.043*B)}for(const H of Q?[le,$]:[le,$-.856*B,$])xe(l,H,1.115,.105*B),xe(g,H+.064*B,1.13,.037*B);o(M,u,D(N,$+.062*B,F),B*R),o(E,g,D(N,$+.062*B,F),B*R);const me=B*R*(B>1.5?.072:.063);o(b,v,D(N,$+1.73*B,F),me,me*1.76,me)}X(0,-.71,[2.06,1.84,2.25][P],[5.88,6.81,6.36][P]);for(const N of[-1,1])X(3.19*N,-.83,P===2?.92:1.06,3.82+.81*(P===1)),X(4.46*N,.65,.62,4.53+2.41*(P===2),P===2),P!==2&&X(1.83*N,1.56,.741,3.28)}function T(A,L,R,P,D,U){const O=nc(A,L),X=R*P,N=P/4,F=(Q,le,xe,me,H,q,ee)=>o(m,Q,O(le,xe,me),H,q,ee,L),B=Math.min(1.08,.81*N),$=-2.64*B-.18;for(let Q=0;Q<=R;Q++){const le=Q*P-X*.5;Q<R&&(o(x,f,O(le+P*.5,$,0),N,B,2.47,L),o(S,g,O(le+P*.5,$+2.39*B,0),N,B,3.47,L));const xe=D(le)-A.y,me=Math.min(xe,$-.35);if(o(y,c,O(le,($+me-.67)/2,0),.99*N,$-me+.67,1.44,L),F(l,le,$,0,1.04*N,.27,1.36),F(g,le,$-.17,0,.91*N,.09,1.26),F(c,le,me,0,1.34*N,1.23,1.73),F(l,le,me+.53,0,1.46*N,.19,1.83),F(l,le,.14,0,.46,.39,1.27),Q%2===0){F(g,le,.339,0,.53,.054,1.38);for(const H of[-1,1])o(b,v,O(le,.48,.55*H),.076,.171,.076),me+A.y>U+.27&&(e.spill(O(le,.149,H*.82),H===1?L:L+Fn,1.82,1.72),e.shrub(O(le,.19,H*.66),.55))}}F(l,0,-.095,0,X+.31,.216,1.54),F(_,0,.078,0,X,.065,1.14);for(const Q of[-1,1])F(l,0,.094,.68*Q,X,.208,.231),F(g,0,.204,.68*Q,X,.044,.259),F(g,0,-.24,.555*Q,X,.067,.102)}return{palace:w,bridge:T,finish:a}}const{sin:Or,cos:wh,PI:Qt}=Math,Fo=(i,e,t)=>new de(e*Or(i),t,e*wh(i));function rl(i,e,t=24,n=6){const r=Math.max(5,Math.ceil(t*.6)),s=new ti(Array.from({length:r+1},(o,a)=>i(a/r)));return new Qs(s,r,e,n)}function B_(){const i=new Hs({color:16775407,metalness:.045,roughness:.27,ior:1.56,clearcoat:.87,clearcoatRoughness:.165,iridescence:.47,iridescenceIOR:1.56});return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_fragment>",`
        #include <lights_physical_fragment>
        material.iridescenceThickness=film;
      `).replace("#include <opaque_fragment>",`
        vec3 wn=normal*mat3(viewMatrix);
        vec3 view=normalize(cameraPosition-p);
        float nv=clamp(dot(view,wn),0.,1.);
        float rim=pow(1.-nv,2.4);
        float cosT=sqrt(1.-(1.-nv*nv)/(1.56*1.56));
        vec3 phase=19.60354*film*cosT/vec3(645.,532.,455.);
        vec3 response=.5+.5*cos(phase);
        vec3 nacre=mix(vec3(1.,.79,.625),vec3(.53,1.,.98),response.g);
        nacre=mix(nacre,vec3(1.,.59,.775),.74*response.r);
        nacre+=vec3(.074,.116,.27)*response.b;
        vec3 ray=reflect(-view,wn);
        float sky=exp(-11.*abs(ray.y-.23));
        float back=pow(max(0.,dot(-view,normalize(vec3(-.54,.79,-.31)+.43*wn))),3.);
        outgoingLight*=mix(vec3(1.),nacre,.28+.32*rim);
        outgoingLight+=nacre*(.19+.48*rim+.059*layer+.21*sky);
        outgoingLight+=vec3(1.,.83,.67)*(.38*back+.14*rim+.12);
        float peak=max3(outgoingLight);
        if(peak>.89)outgoingLight*=(.89+.69*(1.-exp((.89-peak)/.69)))/peak;
        #include <opaque_fragment>
      `)},xi(i,"nacre",{key:"v16-shell",daylight:!0,surfaceGLSL:`
    vec3 shell=p*vec3(.8,1.16,.75);
    float ripple=microOctave(shell,1.14,.0014,pxWorld,microHeight,extraAlpha2);
    float shimmer=microOctave(shell,31.,.00019,pxWorld,microHeight,extraAlpha2);
    float growth=dot(shell,vec3(.74,2.3,-.41))+2.26*ripple+.24*shimmer;
    float layer=sin(growth+.84*sin(1.37*growth+p.z)+.51*sin(p.x*2.));
    float stria=sin(growth*10.3+layer)*microBand(16.,pxWorld);
    float film=385.+42.*layer+2.*stria+17.*shimmer;
    microHeight+=.00022*stria;
    roughnessFactor+=.04*shimmer-.052*layer;
  `})}function k_(i,e,t,{couch:n,rug:r,stand:s},o){const a=ic({radius:3.19,height:9.72,spring:2.12,arch:2.96,opening:.63,thickness:.4,squareness:5}),l=ic({radius:2.83,height:7.36,spring:2.38,arch:2.04,opening:.65,thickness:.36,squareness:6});for(const c of[-1,1]){const f=c*15.43;i.place(a,o,new de(f,5,dn)),r(f,5,dn,4.98,4.98);for(const h of[-1,1]){n(f+h*1.525,5.015,dn+h*1.525,h>0?-3*Qt/4:Qt/4,.666,.82),s(f-h*1.39,5.015,dn+h*1.39,h>0?3*Qt/4:-Qt/4,.85);for(const p of[-1,1])t.wall(f+2.58*p,dn+2.58*h,1.13,1.13)}for(const h of[-24,8]){const p=en(c<0?0:3,h).x;i.place(l,o,new de(p,5,h),1,1,.69);for(const u of[-1,1])for(const g of[-1,1])t.wall(p+2.39*u,h+1.65*g,.84,.59)}}}function V_(i,e,t,n){const{couch:r,rug:s,stand:o,censer:a}=n,l=e.shade(B_(),"Hollowed pearl • Khiyam and Janabidh"),c=ic({radius:5.42,height:10.32,spring:3.27,arch:3.35,opening:.526,thickness:.54,doors:2});i.place(c,l,new de(0,5.85,dn));for(const u of[-1,1])for(let g=0;g<16;g++){const v=.48+(Qt-.96)*(g+.5)/16;t.wall(u*5*Or(v),dn+5*wh(v),.72,.59,u*v)}const f=e.gold,h=e.gardenMetal,p=(u,g,v=new de)=>i.add(u,g.translate(v.x,v.y+5,v.z+dn));for(let u=0;u<5;u++){const g=7.18-u*.34,v=.17*(u+1);p(e.pearl,new Ut(g,g,.17,96),new de(0,v-.085,0));for(const m of[-1,1]){const d=new Ut(g+.01,g+.01,.038,48,1,!0,m<0?Qt:0,Qt);p(h,d,new de(0,v-.036,0))}}for(const[u,g,v]of[[h,3.72,.031],[h,3.54,.023],[e.jade,3.42,.067],[h,3.31,.014],[h,1.33,.036],[e.jade,1.06,.052]])p(u,new Hi(g,v,6,96).rotateX(Qt/2).scale(1,.135,1),new de(0,.85,0));for(let u=0;u<16;u++){const g=u*Qt/8;for(const v of[-1,1])p(h,rl(m=>Fo(g+v*.18*Or(Qt*m),1.31+1.994*m,0),.025,25,5).scale(1,.38,1),new de(0,.851,0)),p(e.jade,rl(m=>Fo(g+v*.085*Or(Qt*m),1.42+1.71*m,0),.019,24,5).scale(1,.48,1),new de(0,.851,0));p(u%2?e.yaqut:h,new En(.136).scale(1,.145,2.5).rotateY(g),Fo(g,.68,.853))}for(const u of[-1,1]){for(const v of[-1,1])a(u*1.58,5.85,dn+v*4.43,v<0?Qt:0,1.15);const g=-u*Qt/2;s(u*3.04,5.85,dn,3.42,3.06,g),r(u*3.63,5.865,dn,g),o(u*2.17,5.865,dn+.73,g)}p(f,new Ut(.024,.035,4.98,8),new de(0,8.49,0)),p(f,Ct([[0,3.77],[.123,4.1],[.564,4.41],[.578,4.54],[.48,4.58]],12)),p(f,Ct([[.48,5.35],[.59,5.38],[.56,5.54],[.147,5.91],[.076,6.18],[0,6.3]],12)),p(e.glow,new ni(.465,16,12).scale(1,1.4,1),new de(0,4.94,0));for(let u=0;u<12;u++){const g=u*Qt/6;p(f,rl(v=>Fo(g+.18*Or(v*Qt),.51+.155*Or(v*Qt),4.54+.84*v),.032,16))}k_(i,e,t,n,l)}const{PI:$s,abs:H_}=Math,On=[-1,1];function G_(){return new lt({name:"Ghuraf • two-sided crystal",transparent:!0,depthWrite:!1,side:At,forceSinglePass:!0,vertexShader:`
      varying vec3 outward,world;
      varying vec2 panelSize,tex;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        outward=normalize(M[2].xyz);
        tex=uv;
        panelSize=vec2(length(M[0].xyz),length(M[1].xyz));
        world=(M*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 outward,world;
      varying vec2 panelSize,tex;
      void main(){
        vec3 N=gl_FrontFacing?outward:-outward;
        vec3 V=normalize(cameraPosition-world), R=reflect(-V,N);
        float nv=clamp(dot(N,V),0.,1.);
        float fresnel=.043+.957*pow(1.-nv,5.);
        vec2 gap=min(tex,1.-tex)*panelSize;
        // Trace the ogee just inside the column and arch mouldings.
        float t=sqrt(clamp((gap.x-.069)/1.666,0.,1.));
        float rise=2.885+2.098*t*(1.41-.41*t);
        float arch=(rise-tex.y*panelSize.y)*smoothstep(.0,.45,t);
        float d=min(min(gap.x,gap.y),arch);
        float pixel=max(.001,fwidth(d));
        float bevel=1.-smoothstep(.007,.024+pixel,abs(d-.205));
        float facet=exp(-64.*abs(R.y-.27))+.47*exp(-97.*abs(R.y+.31));
        float edge=bevel*.035/(.035+pixel);
        vec3 dawn=mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.02,.62,R.y));
        vec3 lamp=vec3(1.46,.89,.41)*(.44+.93*exp(-8.*abs(R.y-.18)));
        float cosT=sqrt(1.-(1.-nv*nv)/(1.52*1.52));
        vec3 phase=19.101*(410.+85.*edge)*cosT/vec3(640.,532.,460.);
        vec3 sheen=gl_FrontFacing?dawn:lamp;
        sheen*=1.+.19*cos(phase)*max(edge,fresnel);
        float alpha=mix(fresnel,1.,min(1.,.68*edge+.08*facet));
        gl_FragColor=vec4(sheen*(1.+.64*edge+facet),alpha);
      }`})}function W_(i,e,t,n,r,s,o,a,l){const{block:c}=i,{gardenMetal:f,stone:h}=e,{pier:p,ogee:u,lamp:g,crown:v}=t,m=3.7,d=5.56;for(let b=0;b<3;b++){const x=l+b*d;for(const y of On){for(let S=-1;S<=1;S++){const E=o+S*m,_=a+y*m;p(E,x,_,0,.88,.93,.88),b||n.disc(E,_,.42)}b?p(o+y*m,x,a,0,.88,.93,.88):(c(f,o+y*m,x+2.75,a,.66,.165,7.71),c(h,o+y*m,x+2.91,a,.61,.338,7.76));for(const S of[!1,!0]){let _=function(w,T=0){const A=y*(m+T);return S?[o+A,a-w]:[o+w,a+A]};var M=_;const E=S?$s/2:0;for(const w of On){const[T,A]=_(w*m/2);u(T,x+2.77,A,E,.833,.86,1.05),(b||!S&&w===y)&&(i.place(X_,s,new de(T,x+2.47,A),m-.23,4.91,1,E),b||n.wall(T,A,m,.08,E),c(f,T,x+.12,A,3.48,.077,.104,E));const[L,R]=_(w*m/2,-.31);g(L,x+3.56,R,E,1.04),i.post(f,L,x+4.91,R,.027,.93)}}}for(const[y,S,E,_]of[[f,-.26,8.39,.14],[h,-.113,8.67,.21],[f,.038,8.85,.086],[h,.11,8.02,.12]])c(y,o,x+d+S,a,E,_,E);for(const y of On){for(const E of[-2,-1,0,1,2])r.spill(new de(o+y*4.24,x+d-.027,a+1.54*E),y*$s/2,1.48,1.09+.38*Math.cos(E*4+b));const S=o+y*3.27;r.shrub(new de(S,x+d+.049,a+4.091),.79),r.spill(new de(S,x+d+.049,a+4.316),0,1.82,1.473)}for(const y of On)for(const S of On){const E=o+y*m,_=a+S*m;b===2?v(E,x+d+.16,_,0,.79):g(E,x+d+.08,_+S*.56,0,.75)}}v(o,l+3*d+.16,a,0,3.34)}const X_=new vn;function q_(i,e,t,n,r,s){const o=[],a=[];function c(h,p,u,g){const v=u/Math.round(u/1.19),m=.49,d=12;e.block(t.mortar,h,16.5+d*m/2,p,u-.015,d*m-.012,.606,g),r.wall(h,p,u,.68,g);for(let M=0;M<d;M++){const b=M%2*.5;for(let x=0;x<u/v+b-.001;x++){const y=Math.max(0,(x-b)*v),S=Math.min(u,(x+1-b)*v),E=(y+S-u)/2;o.push(new Ke().makeRotationY(g).scale(new de(S-y-.048,.438,.653)).setPosition(h+Math.cos(g)*E,16.5+(M+.5)*m,p-Math.sin(g)*E)),a.push(M%2?16755236:15858175)}}e.block(t.gold,h,16.5+5.91,p,u+.21,.14,.86,g),e.block(t.stone,h,16.5+6.09,p,u+.39,.22,1.01,g);for(let M=0;M<u/1.3;M++){const b=(M+.5)*u/Math.ceil(u/1.3)-u/2;e.jewel(t.gold,h+Math.cos(g)*b,16.5+6.42,p-Math.sin(g)*b,.37,.5)}}for(const h of[-36,36]){for(const u of On){c(h+u*7.37,-66,8.26,0),c(h+u*11.5,-74,16,$s/2);for(const g of On){const v=h+u*11.5,m=-74+g*8;e.post(t.stone,v,16.5+4.37,m,1.48,8.74);for(let d=0;d<12;d++){const M=d*$s/6,b=v+1.463*Math.sin(M),x=m+1.463*Math.cos(M);e.post(t.pearl,b,16.5+3.06,x,.136,5.13),e.post(t.gold,b,16.5+7.06,x,.071,2.49),e.jewel(t.gold,b,16.5+5.213,x,.16,.38)}for(const d of[.46,5.71,8.43,8.79])e.post(t.gold,v,16.5+d,m,1.61,.23);n.crown(v,16.5+8.91,m,0,1.62),r.disc(v,m,1.59),n.lantern(h+u*4.74,16.5,-74+g*6.8)}for(let g=0;g<5;g++){const v=h+u*(4.64+g*1.29);s.spill(new de(v,16.5+6.21,-74+8.42),0,1.59,1.1+.49*Math.cos(g*1.46)),s.shrub(new de(v,16.5,-74+8.52),1.05+.22*Math.sin(g*1.46))}n.pier(h+3.27*u,16.5,-66,0,1.54),r.disc(h+3.27*u,-66,.63);for(const g of On){const v=h+u*7.46,m=-74+3.7*g;s.tree(new de(v,16.5,m),2.38,2),r.disc(v,m,.55);for(let d=0;d<7;d++)s.shrub(new de(v+1.24*Math.cos(d),16.5,m+1.24*Math.sin(d)),.72)}}r.wall(h,-73.5,1.53,9.17),c(h,-82,23,0),n.ogee(h,16.5+4.58,-66,0,1.48,1.48,2.1),e.block(t.gold,h,16.5+9.28,-66,6.84,.21,1.3);for(let u=-2;u<=2;u++)n.lamp(h+1.36*u,16.5+9.38,-66,0,.98);for(let u=-2;u<=2;u++)n.pier(h+u*4.44,16.5,-74-5.84),r.disc(h+u*4.44,-74-5.84,.44),u<2&&n.ogee(h+(u+.5)*4.44,16.5+3.01,-74-5.84)}const f=new Ti(new xa(1,1,1,1,.08),t.brick,o.length);f.name="Qusur • running bond",o.forEach((h,p)=>{f.setMatrixAt(p,h),f.setColorAt(p,new Le(a[p]))}),i.add(f)}function Y_(i,e,t,n,r,s,{couch:o,rug:a,stand:l}){const f=G_();for(const h of On){W_(e,t,n,r,s,f,h*12.5,-69,16.5);for(const p of On){const u=h*12.5+p*1.81,g=p>0?$s:0;a(u,16.5,-69+p*2.26,3.19,2.27,g),o(u,16.5+.015,-69+p*2.68,g,.91),l(u-p*.77,16.5+.015,-69+p*1.59,g,.78)}for(const p of[18.2,49])n.railing(h*p,16.5,-64.41,12.8);for(const p of[21.5,49])n.railing(h*p,7.5,-34.56,14.6)}q_(i,e,t,n,r,s);for(const h of Uc){const p=Ts-2.18,u=H_(h)>12?12.4:17.2;for(const g of On){const v=h+g*2.796;for(let m=0;m<3;m++)n.pier(v,16.5+m*u/3,p,0,1.16,u/9,1.16);r.disc(v,p,.5),n.crown(v,16.5+u+.52,p,0,.84),s.spill(new de(v,16.5+u+.37,p+.42),0,1.27,2.63)}for(const[g,v,m,d]of[[t.gold,-.35,6.38,.17],[t.stone,-.147,6.68,.27],[t.gold,.033,6.83,.12]])e.block(g,h,16.5+u+v,p-.81,m,d,2.39);e.block(t.jade,h,16.5+u+.27,p-1.45,6.63,.4,1.02);for(let g=-2;g<=2;g++)n.lamp(h+g,16.5+u+.47,p-1.45,0,.88)}}const{lerp:Ki}=_t,Jt=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)Jt[256+i]=Jt[i];function sl(i){return i*i*i*(i*(i*6-15)+10)}function Fi(i,e,t,n){const r=i&15,s=r<8?e:t,o=r<4?t:r==12||r==14?e:n;return((r&1)==0?s:-s)+((r&2)==0?o:-o)}class Eh{noise(e,t,n){const r=Math.floor(e),s=Math.floor(t),o=Math.floor(n),a=r&255,l=s&255,c=o&255;e-=r,t-=s,n-=o;const f=e-1,h=t-1,p=n-1,u=sl(e),g=sl(t),v=sl(n),m=Jt[a]+l,d=Jt[m]+c,M=Jt[m+1]+c,b=Jt[a+1]+l,x=Jt[b]+c,y=Jt[b+1]+c;return Ki(Ki(Ki(Fi(Jt[d],e,t,n),Fi(Jt[x],f,t,n),u),Ki(Fi(Jt[M],e,h,n),Fi(Jt[y],f,h,n),u),g),Ki(Ki(Fi(Jt[d+1],e,t,p),Fi(Jt[x+1],f,t,p),u),Ki(Fi(Jt[M+1],e,h,p),Fi(Jt[y+1],f,h,p),u),g),v)}}const{sin:Dn,cos:Bc,PI:_a}=Math,$_=`
  float strata(vec3 p, float footprint) {
    float sum = .5, weight = .55;
    for (int i=0; i<4; i++) {
      float band = 1. - smoothstep(.22,.5,footprint);
      sum += (micro_noise3(p)-.5)*weight*band;
      p = 2.03*p + 13.7;
      footprint *= 2.03;
      weight *= .52;
    }
    return sum;
  }
`,Z_=(i,e,t,n)=>`
  float distanceToEye=length(wp-cameraPosition);
  float detail=1.-smoothstep(64.,124.,distanceToEye);
  float fold=micro_noise3(wp*.072+17.7);
  float erosion=strata(wp*vec3(.49,.29,.49),pxWorld*.49);
  vec3 warped=wp;
  warped.y+=3.3*(fold-.5)+1.1*(macro-.5)+.43*(erosion-.5)+.086*wp.x-.045*wp.z;
  warped.xz+=vec2(.33,.61)*erosion+vec2(.058,-.073)*wp.y;
  float ledge=strata(warped*vec3(.21,.61,.21),pxWorld*.61);
  float sediment=strata(warped*vec3(.48,2.25,.48),pxWorld*2.25);
  vec2 column=mat2(.8,.6,-.6,.8)*warped.xz*.28+.09*erosion;
  vec2 cell=floor(column), uv=fract(column);
  float first=5., second=5.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 offset=vec2(i,j);
    uvec2 id=uvec2(ivec2(cell+offset));
    vec2 site=microHash4(id.x+id.y*3812015801u).xz;
    vec2 delta=uv-(offset+.17+.66*site);
    float d=dot(delta,delta);
    second=min(second,max(first,d));
    first=min(first,d);
  }
  float gap=sqrt(second)-sqrt(first);
  float aa=.016+.24*pxWorld;
  float joint=(1.-smoothstep(.006,.026+aa,gap))*smoothstep(.21,.68,erosion+.36*(fold-.5));
  joint*=.067/(.051+aa);
  float seam=(1.-smoothstep(.012,.079,abs(sediment-.425)))*smoothstep(.25,.61,fold)*detail;
  float moss=smoothstep(.17,.66,Nw.y+.86*(macro-.5)+1.15*(erosion-.5)+.3*joint);
  float fringe=smoothstep(.42,.8,macro+.67*(erosion-.5)+.36*(fold-.5));
  moss=max(moss,.88*fringe*smoothstep(-.07,.39,Nw.y));
  float wet=1.-smoothstep(${n?"-16.,-13.9":"-2.8,.45"},wp.y+erosion*.63);
  ${t?`
    wet=.58+.34*erosion;
    moss*=.76*smoothstep(.22,.86,Nw.y+.41*(erosion-.5));
  `:""}
  float crevice=clamp(.85*joint+.32*seam+1.32*(.57-ledge),0.,1.);
  vec3 rock=mix(vec3(${i}),vec3(${e}),
                smoothstep(.22,.8,.47*ledge+.17*sediment+.36*erosion));
  rock=mix(rock,rock*vec3(.56,.82,.83),smoothstep(.37,.73,macro));
  vec3 lichen=mix(vec3(.006,.033,.018),vec3(.185,.323,.046),
                  smoothstep(.26,.79,.42*macro+.58*erosion));
  ${n?"lichen*=vec3(.45,.82,1.77);":""}
  float chips=(micro_noise3(wp*2.73+erosion)-.5);
  float chipBand=detail*(1.-smoothstep(.22,.5,2.73*pxWorld));
  float grit=micro_noise3(wp*8.8+2.1*macro)-.5;
  float gritBand=detail*(1.-smoothstep(.22,.5,8.8*pxWorld));
  float facet=.54+.67*micro_noise3(wp*.33+erosion)+.23*sediment
              +1.09*chips*chipBand+.64*grit*gritBand;
  float gritLight=smoothstep(.29,.72,sediment+.24*chips*chipBand);
  facet=max(.11,facet*(.82+.38*gritLight));
  diffuseColor.rgb*=mix(rock,lichen,moss)*facet*(1.-.68*crevice)*(1.-.52*wet);
  float relief=.41*(ledge-.5)+.24*(erosion-.5)-.107*joint
               +detail*(.094*(sediment-.5)-.038*seam)+.066*chips*chipBand+.014*grit*gritBand;
  // The lost mean-square slope belongs to GGX alpha^2 (roughness^4).
  float variance=.016*(1.-chipBand*chipBand)+.009*(1.-gritBand*gritBand)
                 +.022*(1.-detail*detail);
`;function rc({sun:i="12.,19.,6.",spray:e=!1,fog:t=ki,time:n,light:r,shadow:s=".036,.052,.094",highlight:o=".346,.337,.369"}={}){const a=new wt({vertexColors:!0,roughness:.78}),l=t===ki;a.name=e?"Wet basalt":"Limestone and emerald granite";const c=["strata-v11",i,e,s,o].join("/");return ar(a,c,f=>{Object.assign(f.uniforms,r.uniforms);const h=`varying vec3 vTerrainWorldNormal;
`;f.vertexShader=h+f.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      vTerrainWorldNormal = transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
    `),f.fragmentShader=h+ns+vh+$_+f.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 wp=vTerrainWorldPos, Nw=normalize(vTerrainWorldNormal);
        vec3 dx=dFdx(wp), dy=dFdy(wp);
        float pxWorld=max(length(dx),length(dy));
        float macro=micro_noise3(wp*.15);
        ${Z_(s,o,e,l)}
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=pow(min(1.,pow(roughnessFactor-.366*wet+.08*moss,4.)+variance),.25);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Metric surface derivative. Preserve both lengths, including at
        // oblique incidence on sloping faces and nonuniform instances.
        vec3 rx=cross(dy,Nw), ry=cross(Nw,dx);
        float det=dot(dx,rx);
        vec3 grad=sign(det)*(rx*dFdx(relief)+ry*dFdy(relief))/max(abs(det),1e-8);
        vec3 detailN=normalize(Nw-grad/max(1.,length(grad)));
        normal=normalize(mat3(viewMatrix)*detailN);
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        float exposure=sunAccess(wp+.091*Nw);
        reflectedLight.directDiffuse*=.21+.79*exposure;
        reflectedLight.directSpecular*=exposure;
        reflectedLight.indirectDiffuse*=(.64+.36*exposure)*(1.-.72*crevice);
        reflectedLight.indirectSpecular*=(.46+.54*exposure)*(1.-.61*wet);
        reflectedLight.directSpecular*=1.-.32*wet;
        vec3 view=normalize(cameraPosition-wp);
        float ndl=dot(detailN,normalize(vec3(${i})));
        float grazing=pow(1.-abs(clamp(dot(detailN,view),-1.,1.)),2.);
        float rim=smoothstep(-.04,.72,ndl)*grazing*(1.-crevice)*(.34+.66*exposure);
        reflectedLight.indirectDiffuse+=vec3(${l?".035,.082,.129":".255,.172,.061"})*rim;
      `)},"vTerrainWorldPos",t,n)}function ol(i,e,t){const n=new Eh,r=[],s=[],o=[];function a(f,h,p){const u=r.length/3;for(let g=0;g<t;g++){const v=2*_a*g/t,m=Dn(v),d=Bc(v),M=1/Math.pow(m**6+d**6,1/6),b=n.noise(m*3.2,d*3.2,i+.75*f),x=n.noise(m*6,d*6,i+5*f),y=h*(.39+.61*M)*(.94+.18*b+.08*x+.078*Dn(v*3+i+f*2)),S=.049*Dn(2*v+i)+.043*b+.024*x+.046*m,E=Math.max(0,f-.63)*(.14*Dn(5*v+i)+.16*b),_=f+(S+E)*Math.min(1,h*2);r.push(m*y+.13*f,_,d*y+.07*Dn(f*6+i));const w=p*(.88+.16*b+.16*x+.11*f);if(s.push(w,w,w),u){const T=u+g,A=u+(g+1)%t;o.push(T-t,A-t,T,T,A-t,A)}}}a(-.18,1.08,.38),a(.065,1.02,.64);for(let f=1;f<=e;f++){const h=.07+.9*(f+.09*Dn(i+f*4))/e,p=1.045-.46*f/e+.046*Dn(f*3+i);a(h-.54/e,p+.07,.78),a(h-.19/e,p+.065,.89),a(h-.105/e,p+.05,.99),a(h-.056/e,p+.017,1.09),a(h-.017/e,p-.049,.94),a(h,p-.125,.77),f<e&&a(h+.057/e,p-.14,.43)}a(1,.25,1.04);const l=r.length/3;r.push(.13,1,.07*Dn(6+i)),s.push(1,1,1);for(let f=0;f<t;f++)o.push(l-t+f,l-t+(f+1)%t,l);const c=new ht;return c.setAttribute("position",new Ue(r,3)),c.setAttribute("color",new Ue(s,3)),c.setIndex(o),c.computeVertexNormals(),c}function K_(i,e,t,n){const{place:r,flush:s}=ga(i),o=rc({...e,time:t}),a=[ol(11,4,26),ol(23,3,23),ol(33,2,16)],l=new Pc(1,1),c=l.attributes.position;for(let g=0;g<c.count;g++){const v=c.getX(g),m=c.getY(g),d=c.getZ(g),M=.96+.14*Dn(v*3-d*2)*Bc(m*5+v);c.setXYZ(g,M*v+.12*m,m*M,d*M)}const f=l.attributes.position.count;l.setAttribute("color",new Ue(new Float32Array(3*f).fill(.78),3));let h;function p(g,v,m,d,M,b=!1,x=0){const y=m<6?a[2]:a[n()<.5?0:1];b&&!h&&(h=rc({...e,spray:!0,time:t,shadow:".012,.024,.025",highlight:".196,.213,.175"})),r(y,b?h:o,g,v,m,d,M,x)}function u(g,v){r(l,o,g,v,v*(.34+.48*n()),v*(.64+.69*n()),n()*_a,n()-.5,n()-.5)}return{add:p,scree:u,finish:()=>s().filter(g=>g.geometry!==l)}}function J_(i,e,t,n,r,s=()=>1){const o=new Eh,a=480,l=[],c=[],f=[];for(const[u,g,v,m]of r){const d=100*n(),M=14;for(let b=0;b<=M;b++)for(let x=0;x<a;x++){const y=2*_a*x/a,S=Dn(y),E=Bc(y),_=b/M,w=(X,N=0)=>o.noise(X*S,X*E,d+N),T=w(4)+.52*w(11)+.24*w(26)+.105*w(59),A=w(18,2*_)+.48*w(41,4*_),L=(v+m*T)*s(y),R=u*(.69+.31*_+.104*w(6)+.091*A),P=g+(L-g)*_+3.4*A+.84*Dn(33*_+T),D=.61+.21*A+.32*_;c.push(D,D,D);const U=l.length/3,O=U+(x===a-1?1-a:1);l.push(S*R,P,E*R),b&&f.push(U-a,U,O,O,O-a,U-a)}}const h=new ht;h.setAttribute("position",new Ue(l,3)),h.setAttribute("color",new Ue(c,3)),h.setIndex(f),h.computeVertexNormals();const p=rc({...e,time:t});p.side=At,i.add(new Tt(h,p))}function Q_(i,e,t,n){const r=n?5200:11200,s=new fa(1,0);s.setAttribute("normal",s.attributes.position.clone());const o=new Ti(s,e.gem,r);o.name="Pearl and ruby pebbles";const a=new Ke,l=new Le,c=new k;for(let f=0;f<r;f++){const h=-77+t()*164,p=en(f%4,h),u=f%5!==0,g=u?.035+.092*t()**2:.021+.048*t()**2;let v=p.x+(t()*2-1)*(p.w-.46);u||(v=f%3===0?p.sign*(2.62+t()*1.44):p.x-p.sign*(p.w+.21+t()*1.42));const m=u?Mt(h)-.22:gh(v,h);a.makeRotationY(_a*t()).scale(c.set(g,g*(u?.81:.33),g*.86)).setPosition(v,m-.09*g,h),o.setMatrixAt(f,a),o.setColorAt(f,l.setHex(t()<.24?13240118:16775669))}return i.add(o),o}const{sin:Re,cos:Qe,PI:ut,hypot:kc}=Math,pe=k,Th=`
  float grain(vec3 p) {
    vec2 q=p.xz*18.+vec2(1.,-.64)*p.y;
    float warp=haze(q*.24+p.y*1.37);
    q+=.64*vec2(warp,haze(q*.38-p.y*2.4));
    float fine=haze(q*3.7+2.2*warp);
    float fibre=haze(q*8.3+warp*6.+fine);
    float fissure=smoothstep(.56,.86,fine+.18*fibre);
    return (.74+.59*haze(q+warp)+.43*(fine-.5)+.16*warp)
      *(1.+(.29*(fibre-.5)-.34*fissure)*(1.-smoothstep(.002,.013,length(fwidth(p)))));
  }
`;function Zs(i,e,t,n,r=!1){const s=new Qs(i,e,1,t),{position:o,normal:a}=s.attributes,l=i.getLength();for(let c=0;c<=e;c++){const f=c/e,h=i.getPointAt(f),p=Math.max(0,f-.001),u=Math.min(1,f+.001),g=(n(u)-n(p))/((u-p)*l);for(let v=0;v<=t;v++){const m=c*(t+1)+v,d=v*2*ut/t,M=new pe().fromBufferAttribute(a,m),b=r?.057*Qe(5*d+.7)*Math.exp(-9*f):0,x=h.clone().addScaledVector(M,n(f)*(1+b));o.setXYZ(m,x.x,x.y,x.z),M.addScaledVector(s.tangents[c],-g).normalize(),a.setXYZ(m,M.x,M.y,M.z)}}return s}function j_(i,e){const t=[],n=[],r=[],s=[],o=[],a=[],l=i===va,c=i===qs;function f(v,m,d,M,b,x){return t.push(v.x,v.y,v.z),n.push(m.x,m.y,m.z),r.push(d,M),s.push(x),o.push(b),s.length-1}const h=(v,m,d,M)=>a.push(v,m,d,d,m,M);function p(v,m,d,M=!1){if(!e&&v.length>2){const S=new ti(v),E=new ti(m.map((R,P)=>new pe(P,R,0))),_=Zs(S,M?18:28,M?14:24,R=>{const P=E.getPoint(S.getUtoTmapping(R)).y;if(M)return P;const D=l?0:.026*Math.exp(-(((R-.456)/.104)**2));return P*(1+.55*Math.exp(-5*R))+D},!M),w=s.length,{position:T,normal:A,uv:L}=_.attributes;for(let R=0;R<T.count;R++){const P=new pe().fromBufferAttribute(T,R),D=new pe().fromBufferAttribute(A,R),U=L.getX(R);if(!l){const O=new pe(P.x-.083,-.016,P.z-.024),X=1-_t.smoothstep(Math.abs(P.y-.38),.048,.19);D.lerp(O.normalize(),X).normalize()}f(P,D,L.getY(R),U,0,.85+.19*P.y)}for(const R of _.index.array)a.push(w+R);return}const b=v.at(-1).clone().sub(v[0]).normalize(),x=new pe(0,0,1).cross(b).normalize(),y=b.clone().cross(x);for(let S=0;S<v.length;S++)for(let E=0;E<d;E++){const _=E*2*ut/d+S*.31,w=x.clone().multiplyScalar(Qe(_)).addScaledVector(y,Re(_)),T=f(v[S].clone().addScaledVector(w,m[S]),w,E/d,S,0,.61+.12*S),A=T+(E===d-1?1-d:1);S&&h(T-d,A-d,T,A)}}function u(v,m,d,M,b){const x=i===Qr,y=e?1:x?3:4,S=e?2:y;for(let E=0;E<5;E++){const _=M*3.7+E*2.4,w=E===4,T=M+1.55*E+.26*Re(_)+(w?.78:0),A=(x?.14:.34)*Qe(_),L=(x?.105:.27)*Re(_+.72),R=(w?1.02:.84)+.082*Qe(_*2);for(let P=0;P<=S;P++)for(let D=0;D<=y;D++){const U=2*D/y-1,O=P/S,X=2*O-1,N=Re(ut*O),F=.074*U*U*Re(_+O*9+U*3),B=T+.23*X*Re(_+U),$=U*R*(.72+.31*N)+.19*X*Qe(_),Q=x?.74*O+.12*N:.79*O+.32*N,le=x?(1.44+A)*O+.18*O*O:(1.52+.72*A)*O+.25*N,xe=w?X+.11*N:.08+Q-.23*$*$-A*O*.36+F,me=(w?.09+.82*N-.5*U*U+(.2+.58*A)*X:-.68+le-.11*U*U)+L*U+F,H=xe*Qe(B)-$*Re(B),q=xe*Re(B)+$*Qe(B),ee=v.clone().add(new pe(H*m,me*d,q*m));x&&(ee.y=Math.max(.026,ee.y+.16*_t.smoothstep(kc(ee.x,ee.z),.36,.84)));const ye=new pe(H+.84*v.x,me*1.19+.39,q+.84*v.z).normalize(),ge=.81+.22*me+.07*N+.042*Re(_),Ie=f(ee,ye,Qe(_)<0?-U:U,X,1,b*ge);P&&D&&h(Ie-y-2,Ie-y-1,Ie-1,Ie)}}}if(i===Qr){const v=e?3:6;for(let m=0;m<v;m++){const d=2*ut*m/v+.13*Re(4*m),M=.37+.072*Re(2.4*m),b=new pe(M*Qe(d),.47-.85*M+.04*Qe(3*m),M*Re(d));e||p([new pe(0,-.08,0),b],[.029,.009],5);const x=.42+.053*Qe(2.6*m);u(b,x,x*.92,d,.73+.085*Qe(4*m))}u(new pe(.038,.35,-.027),.46,.43,1.17,1.02)}else if(i===qr)for(let v=0;v<=8;v++)for(let m=0;m<=10;m++){const d=v/8,M=m/10-.5,b=.22*Re(-.63+d*3.19)+.065*Re(14*M+3*d),x=f(new pe(M,.13-d,b),new pe(.52*Qe(14*M),.86-d,1),2*M,d,1,1-.51*d);v&&m&&h(x-12,x-11,x-1,x)}else if(l){const v=d=>new pe(.051*Re(3.9*d),.12+d*2.32,.027*Re(7*d));p([new pe(0,-.14,0),v(.17),v(.52),v(.89)],[.066,.051,.032,.007],e?4:9);const m=e?4:12;for(let d=0;d<m;d++){const M=d/m,b=e?4:8-Math.floor(3.6*M);for(let x=0;x<b;x++){const y=d*2.39996+2*ut*x/b,S=Re(y*5+d*1.27),E=M+(.32*S+.45*x/b)/m,_=(e?.56:.282)*(1-.29*M)*(.95+.14*Qe(y*3));for(let w=0;w<(e?1:2);w++){const T=e||w?2:3,A=e||w?2:4,L=x%2?1:-1;for(let R=0;R<=A;R++)for(let P=0;P<=T;P++){const D=2*P/T-1,U=R/A,O=w?.31+.58*U:U,X=E+(Math.min(1.01-E,_)-.013*D*D)*O,F=y+D*(w?3.2:e?6.1:4.97)/b+.42*O+.115*Re(4*O+y)+w*L*.48*U,B=(1-.18*X)*Math.max(.022,1-Math.max(0,X)**1.55)**.78,$=.28+.71*O+.305*Re(ut*O),Q=.12*D*Re(y+5*O)+.052*Re(8*O+3*D+y)+w*.14*D*L,le=.334*B*$*(1+.124*S+Q),xe=v(X).add(new pe(le*Qe(F),.029*D*Re(y+4*O),le*Re(F))),me=new pe(Qe(F),.14+.44*O+.52*X,Re(F)).normalize(),H=f(xe,me,S<0?-D:D,U,1,.49+.54*O+.19*X+.14*S);R&&P&&h(H-T-2,H-T-1,H-1,H)}}}}}else{const v=new pe(.094,.41,.028);e?p([new pe(0,-.32,0),v,new pe(.04,1.25,.08)],[.133,.081,.021],4):p([new pe(0,-.32,0),new pe(-.031,.09,0),v,new pe(-.06,.74,0),new pe(.04,1.25,.08)],[.148,.116,.079,.054,.021],10);for(let m=0;m<5;m++){const d=m*2.4,M=(c?.36:.59)+.088*Qe(m*4),b=new pe(M*Qe(d),.82+.095*m,M*Re(d)),x=b.clone().multiplyScalar(.59).add(new pe(.09*Re(m),.048,.054));e||p([new pe(.033,.235,.014),new pe(.077+.022*Qe(d),.345,.024+.022*Re(d)),x,b],[.039,.066,.034,.012],14,!0),u(b,c?.51:.67,c?.42:.339,d,.68+.064*m)}u(new pe(.024,1.42,.083),c?.59:.775,c?.45:.37,1.16,1.12)}const g=new ht;for(const[v,m,d]of[["position",t,3],["normal",n,3],["uv",r,2],["aAo",s,1],["aPart",o,1]])g.setAttribute(v,new Ue(m,d));return g.setIndex(a),g}const Mu=`
  varying vec3 wp, crownNormal, tint;
  varying vec2 blade;
  varying float ao, part;
  flat varying float seed;
`;function e2(i,e,{fog:t=ki,sun:n="12.,19.,6.",light:r}){const s=t===ki,o=yh(i),a=new lt({name:["Cypresses","Ancient cedars","Orchards","Hanging gardens","Low myrtle"][i],side:At,depthWrite:!0,alphaToCoverage:!0,uniforms:{...r.uniforms,time:e,vistaTime:e,foliage:{value:o},singleSample:{value:!0}},defines:{HABIT:i},vertexShader:`
      uniform float time;
      attribute float aAo, aPart;
      ${Mu}
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        wp=(m*vec4(position,1.)).xyz;
        float phase=dot(m[3].xz,vec2(.49,.31));
        float breeze=phase+time*1.17+.42*sin(time*.74+phase*.3);
        float bend=pow(max(0.,position.y),1.52);
        #if HABIT == 3
          bend=uv.y*uv.y;
        #endif
        wp.xz+=vec2(.024,.014)*bend*(sin(breeze)+.28*sin(time*2.1+wp.z));
        mat3 basis=mat3(m);
        crownNormal=basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])));
        blade=uv;
        ao=aAo;
        part=aPart;
        seed=fract(dot(m[3].xz,vec2(.135,.314)))*38.;
        tint=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      uniform bool singleSample;
      uniform sampler2D foliage;
      ${Mu}
      ${is}
      ${Th}
      ${t}
      ${ns}
      ${Mh}
      float octave(vec2 p) {
        float span=max(length(dFdx(p)),length(dFdy(p)));
        return (haze(p)-.5)*(1.-smoothstep(.21,.5,span));
      }
      void main(){
        vec2 p=blade+seed;
        #if HABIT == 0
          p*=vec2(.69,3.3);
        #endif
        float clump=octave(p*2.1);
        float twig=octave(p*vec2(5.,6.)+.63*clump);
        float shape=.86*clump+.63*twig;
        vec2 st=blade*.5+.5;
        #if HABIT == 0
          st.y=blade.y;
        #elif HABIT == 3
          st.y=1.-blade.y;
        #endif
        st.x=mix(st.x,1.-st.x,step(.5,fract(seed)));
        vec3 spray=texture2D(foliage,st).rgb;
        float leaf=spray.r/max(spray.g,.11);
        float field=spray.g-.43+.13*shape;
        float coverage=leafCoverage(part<.5?1.:field,singleSample);
        vec3 N=normalize(crownNormal), V=normalize(cameraPosition-wp);
        vec3 L=normalize(vec3(${n}));
        float wrapped=clamp((dot(N,L)+.36)/1.36,0.,1.);
        float transmit=pow(clamp(dot(-V,L),0.,1.),3.);
        float rim=pow(1.-abs(clamp(dot(V,N),-1.,1.)),2.)*smoothstep(-.21,.72,N.y);
        float light=.26+1.04*wrapped+.085*N.y;
        vec3 edge=vec3(${s?".068,.168,.294":".276,.287,.071"});
        float dapple=clamp(.86+2.17*(leaf-.46)+.46*shape,.14,1.95);
        vec3 leaves=tint*light*dapple;
        float sunlit=smoothstep(.48,.97,leaf+.18*shape);
        leaves+=edge*((rim*(.071+.24*wrapped)+transmit*(.09+.24*rim+.14*leaf))*(.4+.72*leaf)
                      +(.48*wrapped+.068)*sunlit);
        #if HABIT >= 2
          float blossom=smoothstep(.032,.45,spray.b);
          vec3 petals=mix(vec3(1.,.39,.104),vec3(1.,.91,.57),fract(seed));
          leaves+=petals*blossom*(.46+1.28*wrapped)*${i===Qr?".19":s?".26":".8"};
        #endif
        #if HABIT == 0
          leaves*=.62+.29*blade.y;
        #endif
        // Deepen the lower garden without changing the summit orchards.
        float glade=smoothstep(27.,43.,wp.z)*(1.-smoothstep(76.,91.,wp.z));
        leaves*=mix(vec3(1.),vec3(.41,.68,.79),glade);
        vec3 wood=vec3(0.);
        if(part<.5){
          vec3 woodBase=vec3(${s?".22,.16,.07":".76,.52,.17"});
          float spec=pow(max(dot(N,normalize(L+V)),0.),26.);
          wood=woodBase*(.38+.78*wrapped)+vec3(1.,.84,.46)*spec*${s?".35":".68"};
          wood*=mix(grain(wp),1.,smoothstep(6.,22.,length(cameraPosition-wp)));
          float sheen=pow(1.-abs(clamp(dot(V,N),-1.,1.)),3.);
          wood+=vec3(.26,.135,.046)*sheen*(.18+.82*wrapped);
        }
        float exposure=sunAccess(wp+.21*L);
        vec3 color=(part<.5?wood:leaves)*ao;
        color*=mix(vec3(.46,.58,.631),vec3(1.17,1.16,1.06),exposure);
        gl_FragColor=vec4(twilightFog(color,wp),coverage);
      }`});return a.addEventListener("dispose",()=>o.dispose()),a}const t2=[[737324,1204542,2509864],[1333052,3961902,804395,483910],[5542711,2775590,4756291,1732920],[1463355,2187827,3770424],[3704913,2052904,2778417]],n2=[[735546,1328184,1194562],[3299658,4093276,2251858,4684136],[9537365,7968091,8363377],[1530444,3696452,4357205],[4485464,3237201,2253398]];function i2(i,e,t,n){const r=n.fog===ki?n2:t2,s=r.map(()=>[]);function o(p,u,g){const v=u*(.84+.31*t());s[g].push({p,scale:new pe(v,u,v),yaw:t()*2*ut})}function a(p,u,g,v){s[qr].push({p,yaw:u,scale:new pe(g,v,Math.min(g,v))})}function l(p,u){const g=p.x*.94+p.z*.73;s[Qr].push({p,scale:new pe(1.17*u,.82*u,u),yaw:g})}const c=new Set;function f(p,{minRadius:u,scale:g=1,samples:v=96,exclude:m,floor:d=-.8,ivy:M=!0}){const b=new Ke,x=new $e,y=new pe,{position:S,normal:E}=p.geometry.attributes;for(let _=0;_<p.count;_++){p.getMatrixAt(_,b),x.getNormalMatrix(b);for(let w=0;w<v;w++){const T=Math.floor(t()*S.count);if(y.fromBufferAttribute(E,T).applyNormalMatrix(x).y<.5)continue;const A=new pe().fromBufferAttribute(S,T).applyMatrix4(b);if(A.y<d||kc(A.x,A.z)<u||m!=null&&m(A))continue;const L=Math.round(A.x/1.94)+","+Math.round(A.z/1.94)+","+Math.round(A.y/5);if(c.has(L))continue;c.add(L);const R=g*(1.01+t()*1.54),P=t()<.4?va:t()<(A.y<14?.26:.11)?qs:Oc;if(o(new pe(A.x-.14*y.x,A.y-.036,A.z-.14*y.z),R,P),M&&y.y<.88&&t()<.72){const D=Math.atan2(y.x,y.z);a(A.clone().addScaledVector(y,-.039),D,1.45+R,.64+t()*2.9),l(A,.52*R)}}}}function h(){s.forEach((p,u)=>{if(!p.length)return;const g=e2(u,e,n),v=[[],[]],m=new Ke,d=new Le;p.forEach((M,b)=>{const{p:x}=M,y=u!==qr&&(Math.abs(x.x)>Ws.x||Math.abs(x.z)>Ws.z+7);M.color=r[u][b%r[u].length],M.light=.77+.55*t(),v[Number(y)].push(M)}),v.forEach((M,b)=>{if(!M.length)return;const x=new Ti(j_(u,b),g,M.length);x.name=g.name,M.forEach(({p:y,scale:S,yaw:E,color:_,light:w},T)=>{m.makeRotationY(E).scale(S).setPosition(y),d.setHex(_).multiplyScalar(w),x.setMatrixAt(T,m),x.setColorAt(T,d)}),x.onBeforeRender=y=>{var S;g.uniforms.singleSample.value=(((S=y.getRenderTarget())==null?void 0:S.samples)??0)===0},i.add(x)})})}return{tree:o,spill:a,shrub:l,ridge:f,finish:h}}function Ah(i,e,t=0){const n=i<.08?new ni(i,12,10):new ni(i,16,12),{position:r,normal:s}=n.attributes,o=new pe;for(let a=0;a<r.count;a++){const l=r.getX(a),c=r.getY(a),f=r.getZ(a),h=c/i,p=1-e*h;r.setXYZ(a,l*p+i*t*(1-h*h),c,f*p),o.fromBufferAttribute(s,a),o.y=h*p+e*(1-h*h)+2*t*h*o.x,o.normalize(),s.setXYZ(a,o.x,o.y,o.z)}return n}function sc(i,e,t){const n=new wt({side:At,roughness:.59,...t});return n.onBeforeCompile=r=>{r.vertexShader=`varying vec2 leafUV;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
leafUV=uv;`),r.fragmentShader=`varying vec2 leafUV;
`+r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=abs(leafUV.x), v=leafUV.y;
        float aa=max(.01,fwidth(leafUV.x));
        float mid=(1.-smoothstep(.014,.042+aa,u))*.044/(.044+aa);
        float veins=abs(fract(10.*v-1.35*u)-.5);
        float rib=(1.-smoothstep(.01,.075,veins))*(1.-smoothstep(.01,.052,fwidth(v)));
        diffuseColor.rgb*=.48+.52*v+.15*rib+.22*u;
        diffuseColor.rgb+=vec3(.04,.18,.08)*mid;
      `)},i.shade(n,e)}function oc(i){return function(t,n,r,s,o=8){const a=new ti(n),l=r>.1,c=l?28:r>.05?16:6,f=l?28:r>.05?16:o;return t(i,Zs(a,f,c,h=>_t.lerp(r,s,h)+r*(l?.52:.34)*Math.exp(-11*h),l)),a}}function r2(i,e,t,n,r){const s=new pe(0,1,0),o=sc(e,"Mudhammatan • orchard leaf",{vertexColors:!0,roughness:.68}),a=new wt({roughness:.56,vertexColors:!0});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 q=vVistaWorld*vec3(35.,29.,47.);
      float fleck=sin(q.x+sin(2.4*q.z))*cos(q.y-q.z);
      float wax=pow2(1.-saturate(dot(normal,normalize(vViewPosition))));
      outgoingLight+=diffuseColor.rgb*(.158+.11*fleck+.095*wax);
      #include <opaque_fragment>
    `)},e.shade(a,"Pomegranate and date skins");function l(u,g,v=0){const{position:m,uv:d}=u.attributes,M=new Le(g),b=new Float32Array(m.count*3);for(let x=0;x<m.count;x++){const y=1-v*d.getY(x);b.set([M.r*y,M.g*y,M.b*y],3*x)}return u.setAttribute("color",new ln(b,3)),u}const c=oc(n);function f(u,g,v,m,d,M,b=0){const x=new pe().crossVectors(s,v).normalize();x.applyAxisAngle(v.clone().normalize(),b);const y=[];for(let S=0;S<=6;S++){const E=S/6,_=m*Re(ut*E)**.79;y.push([-1,0,1].map(w=>{const T=g.clone().addScaledVector(v,E).addScaledVector(x,w*_);return[T.x,T.y-.29*Math.abs(w)*_-d*E*E+.35*m*Re(ut*E),T.z,w,E]}))}u(o,l(kt(y),M))}const h=i.prototype(u=>{const g=c(u,[new pe(0,-.23,0),new pe(.02,1.25,.04),new pe(.08,2.55,.05),new pe(.05,4.64,.07)],.212,.069,12);for(let v=0;v<10;v++){const m=v===0?.018:v===1?-.59:v*2.4,d=v===0?2.61:v===1?2.48:1.71+.37*Qe(8*v),M=g.getPointAt(.36+v*.046),b=new pe(d*Qe(m),3.57+.166*v,d*Re(m)),x=c(u,[M,new pe(.44*b.x,b.y-.14,.43*b.z),new pe(.71*b.x,b.y+.24,.76*b.z),b],.087,.024,11);for(let y=0;y<9;y++){const S=.24+.092*y,E=m+(y%2?1:-1)*(.54+.33*Qe(y*3.2)),_=x.getPoint(S),w=new pe(.76*Qe(E),.58+.31*Re(6.9*y+v),.76*Re(E)),T=c(u,[_,_.clone().addScaledVector(w,.54).add(new pe(0,.17,0)),_.clone().add(w)],.029,.007,4);for(let A=0;A<10;A++){const L=E+(A%2?1:-1)*(.57+.88*Re(A*7.48)),R=.32+.108*Re(A+v+5*y);f(u,T.getPoint(.1*A),new pe(R*Qe(L),.21+.24*Qe(A*6.95+v),R*Re(L)),R*.34,.236+.13*Re(2*A),[208413,673833,207897,1594663][(y+A)%4],.89*Re(A*4+v))}}for(let y=0;y<4;y++){const S=y*2.4+v,E=y===0?0:.293,_=.139+.025*Qe(y*5+v),w=b.clone().add(new pe(E*Qe(S),-.716+.108*y+.043*Re(v*4+y),E*Re(S))),T=w.clone().add(new pe(0,_*.91,0)),A=c(u,[b,b.clone().lerp(T,.65).add(new pe(.064,.066,.028)),T],.015,.008,5);for(const O of[-1,1])f(u,A.getPoint(.54),new pe(.29*Qe(S+O),.17,.29*Re(S+O)),.091,.26,2262603,O*.56);const L=(v+y)%3!==1,R=new ni(_,24,12).scale(1,1.04,1),P=R.attributes.position;for(let O=0;O<P.count;O++){const X=P.getX(O),N=P.getZ(O),F=P.getY(O),B=1+.031*Qe(6*Math.atan2(X,N));P.setXYZ(O,X*B,F*(1-.096*(F/_)**4),N*B)}R.computeVertexNormals(),u(a,l(R,L?15147065:16757526,.32),...w.toArray());const D=Ct([[.38*_,-1.17*_],[.17*_,-.99*_],[.21*_,-.84*_]],12),U=D.attributes.position;for(let O=0;O<U.count;O+=6)U.setY(O,-1.39*_);D.computeVertexNormals(),u(a,l(D,L?10361136:12608274),...w.toArray())}}}),p=i.prototype(u=>{const g=new pe(.41,4.19,0),v=Ah(.055,.15).scale(1,1.59,1),m=new ti([new pe(0,-.23,0),new pe(-.075,1.2,.12),new pe(.16,2.86,.05),g]);u(n,Zs(m,42,20,d=>{const M=.084*Math.exp(-11*d)+.072*_t.smoothstep(d,.84,1);return(.244-.098*d+M)*(1+.068*Math.pow(Re(d*88),2))},!0));for(let d=0;d<16;d++){const M=d*2.4,b=d/16,x=2.91-.75*b,y=new pe(Qe(M),0,Re(M)),S=new pe(-Re(M),0,Qe(M)),E=w=>g.clone().addScaledVector(y,w*x).addScaledVector(s,w*(1.81+1.8*b)-w*w*(2.55-1.66*b)),_=m.getPointAt(.86+.055*b).addScaledVector(y,.174);c(u,[_,g.clone().addScaledVector(y,.21),E(.14)],.052,.034,6),c(u,[E(0),E(.33),E(.67),E(1)],.042,.008,10);for(let w=0;w<24;w++)for(const T of[-1,1]){const A=.114+.036*w+(T===1?.016:0),L=.84-.58*A*A,R=y.clone().multiplyScalar(L*(.48+A*.61)).addScaledVector(S,T*L*.78);R.y=.28+.19*Qe(w*.61+d),f(u,E(A),R,.068,L*(.81+.25*Re(w*3+d)),[539430,2184999,741422,3562529][(d+w)%4],.33*T)}}for(let d=0;d<5;d++){const M=d*1.27,b=d===0?1.78:1.09,x=g.clone().add(new pe(b*Qe(M),-.84+.17*Re(d*7),b*Re(M)));c(u,[g,g.clone().lerp(x,.64).add(new pe(0,.49,0)),x],.052,.021);for(let y=0;y<14;y++){const S=y*2.4,E=.092+.203*(y/14)**.66,_=x.clone().add(new pe(E*Qe(S),-.86+.2*Re(y*4+d),E*Re(S))),w=c(u,[x,x.clone().lerp(_,.45).add(new pe(.04*Qe(S),0,.04*Re(S))),_],.009,.005,4);for(let T=0;T<7;T++){const A=w.getPoint(.19+T*.135),L=v.clone().rotateZ(.27*Re(y+T));u(a,l(L,[16756504,14906642,13387808,16760875][(d+y+Math.floor(T/3))%4],.29),...A.toArray())}}}});for(const[u,g,v,m,d]of[[-5.97,61.2,0,0,1],[5.89,60.34,1,ut,1.03],[-6.1,51.93,1,.4,1],[6.24,50.6,0,ut,1.03],[6.1,42.78,1,ut+.42,1.06],[6.7,36.7,0,2.97,1.1],[-6.72,35.6,0,.3,1.09],[-14.72,50.1,0,1.88,1.12],[12.1,39.2,1,4,1.24],[-12.4,62.2,1,.31,1.07],[12.82,63,0,2.83,1.04],[11.4,74.7,1,ut,1.07],[-11.59,75.6,0,.3,1.11]])t.free(u,g)&&((v?p:h)(u,r(g),g,m,d),t.disc(u,g,.27*d))}function s2(i,e,t,n,r){const s=sc(e,"Sidr leaves",{color:408356}),o=sc(e,"Talh leaves",{color:2119978}),a=new wt({color:15119440,metalness:.72,roughness:.72,envMapIntensity:1.15,normalMap:Mn("bark_nor_gl.jpg",2),normalScale:new oe(.78,.78),roughnessMap:Mn("bark_rough.jpg",2)});a.onBeforeCompile=h=>{h.fragmentShader=is+Th+h.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb*=mix(.84+.28*grain(vVistaWorld),1.,smoothstep(6.,22.,length(vViewPosition)));
    `).replace("#include <opaque_fragment>",`
      float rim=pow(1.-abs(clamp(dot(normalize(vViewPosition),normal),-1.,1.)),2.5);
      outgoingLight+=vec3(.42,.27,.08)*rim;
      #include <opaque_fragment>
    `)},e.shade(a,"Orchard wood");const l=e.shade(new wt({color:16756015,roughness:.46}),"Orchard fruit");r2(i,e,t,a,r);const c=i.prototype(h=>{oc(a)(h,[new pe(0,-.17,0),new pe(-.061,.65,.03),new pe(-.035,1.93,.04),new pe(0,2.97,0)],.245,.136);for(let y=0;y<23;y++){const S=y*2.39996,E=1.54+n()*.96,_=y/23,w=new vn(1,1,4,28),{position:T,uv:A}=w.attributes;for(let L=0;L<T.count;L++){const R=A.getX(L)*2-1,P=A.getY(L),D=E*P*(1-.48*_);A.setX(L,R);const U=.48*Re(ut*P)**.66*(1-.18*Re(P*26+y)),O=2.67+.33*_+P*(2.75+_*1.76)-P*P*(3.28-1.96*_);T.setXYZ(L,D,O-.43*U*Math.abs(R)**1.42+.12*P*Re(y+P*6)+.11*R*U*Qe(19*P+y),U*R)}w.computeVertexNormals(),h(y%4===1?o:s,w.rotateY(S))}const p=new wt({vertexColors:!0,roughness:.36});p.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
        float sun=clamp(.58+.42*normal.y,0.,1.);
        outgoingLight+=diffuseColor.rgb*(.19+.69*sun);
        #include <opaque_fragment>
      `)},e.shade(p,"Talh • stacked hands");function u(y,S){const{uv:E}=y.attributes,_=[];for(let w=0;w<E.count;w++)_.push(...S(E.getX(w)).toArray());return y.setAttribute("color",new Ue(_,3)),y}const g=new ti([new pe(0,2.57,0),new pe(.28,2.68,0),new pe(.63,2.61,0),new pe(.78,2.39,0),new pe(.8,1.73,0)]),v=new Le(8557116),m=new Le(13014060);h(p,u(Zs(g,36,16,y=>.048-.029*y),y=>v.clone().lerp(m,y)));const d=new ti([new pe,new pe(.084,-.048,0),new pe(.174,-.032,.01),new pe(.243,.048,.013),new pe(.271,.143,0)]),M=Zs(d,20,12,y=>.043*(.31+.69*Re(ut*y)**.55)*(1-_t.smoothstep(y,.93,1))),b=new Le(14916124),x=new Le(16041008);u(M,y=>b.clone().lerp(x,.23+.72*y).lerp(v,_t.smoothstep(y,.87,1)));for(let y=0;y<4;y++)for(let S=0;S<9;S++){const E=S*2*ut/9+.36*y+.052*Re(17*S+y),_=.83+.055*y+.068*Re(7*S+y);h(p,M.clone().scale(_,_,_).rotateZ(.113*Re(S*3+y)).rotateY(E),.8,1.77+.141*y,0)}}),f=i.prototype(h=>{const p=oc(a);p(h,[new pe(0,-.26,0),new pe(.04,.96,-.04),new pe(0,1.75,0),new pe(0,2.15,0)],.254,.098);const u=Ah(.089,.115),g=[];for(let d=0;d<=10;d++){const M=d/10,b=.174*Re(ut*M)**.78;g.push([-1,0,1].map(x=>[.7*M,.16*Re(ut*M)-.37*b*Math.abs(x)-.11*M*M,b*x+.05*Re(ut*M),x,M]))}const v=kt(g),m=new pe(0,1,0);for(let d=0;d<12;d++){const M=d*2.39996,b=new pe(1.46*Qe(M),2.27+.146*d,1.46*Re(M));p(h,[new pe(0,1.21+.07*d,0),new pe(b.x*.61,1.94+.09*d,b.z*.61),b],.085,.024);for(let x=0;x<29;x++){const y=x/29*2*ut,S=.12+n()*.51,E=new pe(S*Re(y),.57*n(),S*Qe(y)),_=b.clone().add(E),w=new Ut(.005,.013,E.length(),5,1,!0);w.applyQuaternion(new Ei().setFromUnitVectors(m,E.normalize())),h(a,w,...b.clone().lerp(_,.5).toArray());const T=v.clone().rotateX(.7*Re(x)).rotateZ(.52*Re(y+2*d)).rotateY(y-ut*.5);h(x%4===0?o:s,T,_.x,_.y,_.z),x%7===0&&(h(a,new Ut(.009,.006,.124,5),_.x,_.y-.06,_.z),h(l,u.clone(),_.x,_.y-.19,_.z))}}});for(const h of[-1,1])for(const[p,u,g]of[[10.6,35,0],[9.5,59.4,1],[8.76,52.4,0],[9.1,46.7,1],[17.5,51,1],[25,46,0],[19.35,64,1],[29,34.8,1],[31.7,66,0],[26.4,69,1],[19.2,78,0],[46,39,0],[48.1,48.45,1],[44.4,60,1],[42.4,6,0],[28.3,-17,1]]){const v=p*h;t.free(v,u)&&((g?c:f)(v,r(u),u,n()*ut*2,.85+.23*n()),t.disc(v,u,.32))}}function o2(i,e,t,n,r){const s=e.shade(new wt({color:15119440,metalness:.88,roughness:.29}),"Henna • gold twigs"),o=e.shade(new wt({color:483388,roughness:.62,side:At}),"Henna • emerald leaves"),a=e.shade(new wt({color:16774606,emissive:3680016,side:At}),"Henna • faghiyah"),l=i.prototype(c=>{for(let f=0;f<3;f++){const h=f*2.4,p=f===0?.93:.61+.21*n(),u=new Ke().makeRotationY(h).multiply(new Ke().makeRotationZ(f===0?0:-.41)),g=(v,m,d,M,b)=>c(v,m.translate(d,M,b).applyMatrix4(u));g(s,new Ut(.006,.016,p,5,1,!0),0,p/2,0);for(let v=0;v<3;v++)for(const m of[-1,1]){const d=.24+.048*Re(f+4*v+m),M=kt(Array.from({length:5},(b,x)=>{const y=x/4,S=.052*Re(ut*y)**.8;return[-1,0,1].map(E=>[d*y,.084*y+.054*Re(ut*y)+.31*E*E*S,S*E,E,y])})).rotateY(v*ut/2+m*ut/2+.2*f);g(o,M,0,p*(.27+.198*v),0)}for(let v=0;v<3;v++){const m=v*2.4,d=v===2?0:.052;if(d){const M=new Ut(.003,.005,Math.hypot(d,.046),4,1,!0).rotateZ(-Math.atan2(d,.046)).rotateY(m-ut/2);g(s,M,.5*d*Re(m),p-.075+.026*v,.5*d*Qe(m))}for(let M=0;M<4;M++){const b=kt([[[-.004,0,0],[.004,0,0]],[[-.019,.004,.022],[.019,.004,.022]],[[-.015,.014,.036],[.015,.014,.036]],[[-.006,.022,.041],[.006,.022,.041]]]).rotateY(M*ut/2+m).rotateX(.34*Re(v+f)).rotateY(m);g(a,b,d*Re(m),p-.052+.026*v,d*Qe(m))}}}},[s,o,a]);for(const c of[-1,1]){let f=0;for(const h of[36,39,43,46,49,52,60,63,66,75,78,-15,-12,9]){let p=0;for(const u of[5.3,7.2,9.1,24,27,30]){const g=c*(u+n()*.36),v=h+n()*.35;if(t.free(g,v)&&(l(g,r(v),v,n()*2*ut,.81+.48*n()),t.disc(g,v,.22),f++,f===15||++p===2))break}if(f===15)break}}}function a2(i,e,t,n,r,s,o){const a=[],l=[],c=[],f=new Le(1789483),h=new Le(6531916);function p(b,x,y,S,E){a.push(x*Qe(b)-S*Re(b),y,x*Re(b)+S*Qe(b)),l.push(...f.clone().lerp(h,E).toArray())}for(const b of[0,ut/2]){const x=a.length/3;for(const y of[0,.068])for(const S of[-1,1])p(b,0,y,.003*S,y*5);c.push(x,x+1,x+2,x+2,x+1,x+3)}for(let b=0;b<13;b++){const x=b>=10,y=x?(b-10)*2*ut/3:b*2.39996,S=.16+.16*r(),E=.13+.14*r();for(let _=0;_<=3;_++){const w=_/3,T=a.length/3,A=x?.11*w:.028+E*w*w,L=x?.068+.04*w-.018*w*w:S*(1.24*w-.28*w*w),R=x?[.003,.034,.046,.006][_]:.024*(1-w*w);for(const P of[-1,1])p(y,A,L,R*P,x?.38+.52*w:Math.pow(w,1.15));_&&c.push(T-2,T-1,T,T,T-1,T+1)}}const u=new ht;u.setAttribute("position",new Ue(a,3)),u.setAttribute("color",new Ue(l,3)),u.setIndex(c);const g=new lt({side:At,vertexColors:!0,uniforms:{...e.light.uniforms,vistaTime:t},vertexShader:`
      uniform float vistaTime;
      varying vec3 wp, pigment;
      varying float tipH;
      void main(){
        wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        float wave=dot(wp.xz,vec2(.83,.48))-vistaTime*1.73;
        float gust=sin(wave)+.38*sin(wave*2.4+wp.z*.74+vistaTime);
        wp.xz+=vec2(.42,.20)*gust*position.y*position.y;
        pigment=color*(.92+.18*sin(instanceMatrix[3].x*32.+instanceMatrix[3].z*17.));
        tipH=clamp(position.y*3.6,0.,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      ${e.fog}
      ${ns}
      varying vec3 wp, pigment;
      varying float tipH;
      void main(){
        vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
        vec3 V=normalize(cameraPosition-wp), L=normalize(vec3(${e.sun}));
        float rim=pow(1.-abs(dot(V,N)),2.6);
        float shine=pow(max(0.,dot(N,normalize(V+L))),18.);
        float back=pow(max(0.,dot(V,-L)),2.8)*tipH;
        float sun=sunAccess(wp+.08*L);
        vec3 ambient=mix(vec3(.34,.43,.42),vec3(.52,.62,.54),tipH);
        vec3 c=pigment*(ambient+sun*(.58+.72*abs(dot(N,L))));
        c+=vec3(.78,.94,.36)*sun*(.26*back+.035*rim+.09*shine);
        gl_FragColor=vec4(twilightFog(c,wp),1.);
      }`}),v=o?1600:3400,m=new Ti(u,g,v);m.name="meadowTufts";const d=new Nt;let M=0;for(let b=0;b<14e3&&M<v;b++){const x=(r()-.5)*54,y=30+48*r();for(let S=0;S<12&&M<v;S++){const E=Math.fround(x+(r()-.5)*.86),_=Math.fround(y+(r()-.5)*.86),w=Math.abs(E);if(_<30||_>78||w>28||w<mh(_)+.18)continue;const T=en(2,_),A=en(3,_),L=T.x-T.w-w;L<.35&&w<A.branch+A.width+2.25||!n.free(E,_)||pr.some(P=>Math.abs(E-P.x)<(P.alongX?P.half:P.breadth)+.55&&Math.abs(_-P.z)<(P.alongX?P.breadth:P.half)+.55)||!(kc(E-hn.x,_-hn.z)<10||Math.abs(_-Xt)<6.5||w<10.5||L<2.2)&&r()<.74||(d.position.set(E,s(_)-.012,_),d.rotation.y=r()*2*ut,d.scale.setScalar(.72+.78*r()),d.updateMatrix(),m.setMatrixAt(M++,d.matrix))}}return m.count=M,i.add(m),m}const{PI:qn,cos:ui,sin:hi}=Math,yi=[-1,1],ji=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i)),zr=(i,e,t)=>new zt(i,e,t);function l2(i,e,t){const{prototype:n,block:r,post:s,jewel:o}=i,{gardenMetal:a,stone:l,glow:c,jade:f,pearl:h}=e,p=n(b=>{const x=(E,_,w=0,T=0)=>new de(E*(2+w)*(1-_*_),.15+w+(2.44+w)*_*(1.41-.41*_),T),y=new jr,S=[...ji(16,E=>x(-1,E)),...ji(16,E=>x(1,1-E))];y.moveTo(-2.24,-.12);for(const E of S)y.lineTo(E.x,E.y);y.lineTo(2.24,-.12),y.lineTo(2.24,3.14),y.lineTo(-2.24,3.14),y.closePath(),b(l,new dr(y,{depth:.43,bevelThickness:.017,bevelSize:.018,bevelSegments:1}),0,0,-.215);for(const E of yi){for(const _ of yi){for(const[w,T,A]of[[0,.069,a],[.106,.047,f],[.213,.032,a]])b(A,er(ji(11,L=>x(_,L,w,.24*E)),T,13,4));for(let w=0;w<7;w++){const T=(w+.55)/7,A=x(_,T,.16,.244*E);b(a,new En(.055).scale(1,1.5,.6),A.x,A.y,A.z);const L=ji(6,R=>x(_,(w+R)/7,-.107*hi(qn*R),.218*E));b(a,er(L,.022,5,3))}for(let w=0;w<2;w++)b(w?a:f,new Hi(w?.308:.24,w?.029:.053,3,8),1.68*_,2.24,.25*E),b(a,zr(.258,.258,.056).rotateZ(w*qn/4),1.68*_,2.24,.265*E)}b(a,zr(4.55,.096,.055),0,3.04,.247*E)}},[a,f]),u=n(b=>{b(l,Ct([[.41,0],[.41,.16],[.36,.22],[.37,.29],[.245,.42],[.207,2.48],[.286,2.63],[.342,2.7],[.39,2.96],[.42,3.04],[0,3.04]],12));for(let x=0;x<8;x++){const y=qn*x/4;b(h,new Ut(.048,.061,2.1,5),.223*hi(y),1.455,.223*ui(y)),b(a,new En(.073).scale(1,2.7,1),.354*hi(y),2.812,.354*ui(y))}for(const[x,y,S]of[[.43,.13,.075],[.314,.389,.041],[.305,2.61,.078],[.435,2.97,.11]])b(a,new Ut(x,x,S,8),0,y,0)},[a,h]),g=n(b=>{const x=Ct([[1,0],[1.035,.15],[1.015,.31],[.92,.54],[.76,.71],[.525,.88],[.23,1.07],[.082,1.26],[0,1.34]],40),y=x.attributes.position;for(let S=0;S<y.count;S++){const E=y.getX(S),_=y.getZ(S),w=1+.052*ui(10*Math.atan2(E,_));y.setXYZ(S,E*w,y.getY(S),_*w)}x.computeVertexNormals(),b(h,x),b(a,Ct([[1.04,-.08],[1.09,-.06],[1.09,.014],[1.035,.044],[1.03,.105]],24)),b(a,Ct([[.127,1.15],[.071,1.36],[.1,1.41],[.04,1.47],[0,1.76]],8));for(let S=0;S<10;S++){const E=S*qn/5;b(a,er([[1.086,.03],[1.079,.29],[.969,.54],[.801,.71],[.55,.88],[.24,1.07],[.081,1.26]].map(([_,w])=>new de(_*hi(E),w,_*ui(E))),.018,9,4))}b(c,new En(.074).scale(1,1.74,1),0,1.49,0)},[a]),v=n(b=>{b(a,Ct([[.19,0],[.18,.065],[.081,.112],[.206,.22],[.199,.244]],8)),b(c,Ct([[.16,.23],[.19,.36],[.162,.66],[.104,.753],[0,.77]],8)),b(a,Ct([[.21,.662],[.21,.72],[.14,.794],[.059,.884],[0,.99]],8));for(let x=0;x<4;x++)b(a,new Ut(.018,.019,.47,4),.176*hi(x*qn/2),.45,.176*ui(x*qn/2))},[a]),m=n(b=>{for(let x=0;x<2;x++){const y=x*qn/4;for(const S of yi)b(a,zr(.685,.044,.05).rotateZ(y),-.32*S*hi(y),.32*S*ui(y),0),b(a,zr(.044,.66,.05).rotateZ(y),.32*S*ui(y),.32*S*hi(y),0)}b(a,zr(.05,.99,.073),.49,0,0)});function d(b,x,y,S,E=0,_=!0){const w=A=>[b+A*ui(E),y-A*hi(E)];for(const[A,L,R,P]of[[l,.09,.18,.32],[a,.19,.05,.26],[a,1.01,.047,.2],[l,1.083,.115,.32]])r(A,b,x+L,y,S,R,P,E);const T=Math.round(S/1.08);for(let A=0;A<T;A++){const[L,R]=w(((A+.5)/T-.5)*S);m(L,x+.61,R,E,S/T,.855,.84)}for(const A of yi){const[L,R]=w(A*S/2);r(l,L,x+.61,R,.44,1.22,.44,E),r(a,L,x+1.22,R,.53,.096,.53,E),o(h,L,x+1.48,R,.178,.24)}_&&t.wall(b,y,S+.38,.35,E)}function M(b,x,y,S=1){s(l,b,x+.54,y,.17,1.09),s(a,b,x+.1,y,.277,.18),s(a,b,x+1.08,y,.238,.088),v(b,x+1.1,y,0,S),t.disc(b,y,.25)}return{ogee:p,pier:u,crown:g,lamp:v,fret:m,railing:d,lantern:M}}function c2(i,e,t,n,r){const{pier:s,crown:o,ogee:a,lamp:l}=n,{stone:c,gold:f,jade:h}=e,p=P_(i,e,t),u=new Hi(1,.074,6,16).rotateX(qn/2),g=e.shade(new wt({metalness:.52,roughness:.21}),"Gate collars"),v=new vn(1,1,8,16),m=new lt({name:"Rayyan • crystal veil",transparent:!0,side:At,depthWrite:!1,forceSinglePass:!0,uniforms:{time:r},vertexShader:`
      uniform float time;
      varying vec2 q;
      void main(){
        q=uv;
        vec3 p=position;
        p.z+=.08*sin(19.*uv.x+4.*uv.y+time);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float time;
      varying vec2 q;
      void main(){
        float flow=q.y*47.+time*2.;
        float gleam=pow(.5+.5*cos(23.*q.x+sin(flow*.2)),5.);
        float edge=smoothstep(0.,.1,min(q.x,1.-q.x));
        gl_FragColor=vec4(vec3(.32,.88,.98)+gleam*.9,edge*(.4+.3*gleam+.1*sin(flow)));
      }`});for(const[M,[b,x,y]]of tc.entries()){let O=function(N){const $=M===0,Q=(q,ee,ye,ge,Ie,ct,re=0)=>{D(q,N*(ee+ye)/2,ge/S,ye-ee,Ie/S,ct,re)},le=(q,ee)=>{const[ye,ge]=P(N*(q+ee)/2);t.wall(ye,ge,ee-q,1.32,y);const Ie=A-Math.min(A,Mt(P(N*q)[1]),Mt(P(N*ee)[1]));Q(c,q,ee,3.32-Ie/2,7.24+Ie,.92),Q(c,q,ee,.36,.79,1.36),Q(f,q,ee,.79,.095,1.42),Q(e.silver,q,ee,.96,.11,1.26)};$&&le(7.8,8.45);const xe=$?14.85:7.8,me=$?1:3,H=(18.5-xe)/me;le(xe,18.5);for(let q=0;q<me;q++){const ee=xe+(q+.5)*H,[ye,ge]=P(N*ee);a(ye,A+4.16,ge,y,H/4.48,.89,2.92);for(const Ie of[ee-H/2,ee+H/2])q&&Ie<ee||(Q(c,Ie-.18,Ie+.18,2.52,3.31,1.29),Q(f,Ie-.22,Ie+.22,4.12,.14,1.36))}for(const[q,ee,ye,ge]of[[c,6.98,.41,1.38],[e.silver,7.19,.1,1.43],[f,7.31,.14,1.46],[c,7.5,.24,1.54]])Q(q,7.8,18.5,ee,ye,ge)};var d=O;const{scale:S,motif:E}=Px[M],_=[16759624,16770221,9629695,16774104,16766326,569209,15068671,7786941][M],w=E==="veil"||E==="filigree"?13888511:E==="emerald"?2271872:16758849,T=new Map([[e.gardenMetal,w]]);E==="veil"&&T.set(e.glow,new Le(.33,.86,4.5));const A=Mt(x),L=hi(y),R=ui(y),P=(N,F=0)=>[b+R*N+L*F,x-L*N+R*F],D=(N,F,B,$,Q,le,xe=0)=>{const[me,H]=P(F,xe);N===e.silver?i.add(N,zr($,Q*S,le).rotateY(y).translate(me,A+B*S,H)):i.block(N,me,A+B*S,H,$,Q*S,le,y)},U=(N,F,B,$,Q=_)=>{i.place(u,g,new de(N,A+F*S,B),$,$,$,y,0,0,Q)};p(b,A,x,y,M===3||M===4),a(b,A+7.18,x,y,2.37,2.41+4.75*(S-1),3.75,T),E==="reveal"&&a(b,A+7.19,x,y,2.24,2.31,4.3);for(const N of yi){O(N);const[F,B]=P(4.93*N);s(F,A-.05,B,y,2.43,2.43,2.43,T),t.disc(F,B,1.05);const[$,Q]=P(6.55*N);D(c,6.55*N,7.57,2.57,15.24,2.93),t.wall($,Q,2.78,3.13,y);for(const[H,q,ee,ye]of[[.32,3,.65,f],[.77,2.85,.29,c],[6.99,2.89,.27,f],[7.32,2.98,.32,c],[13.27,2.95,.24,f],[14.79,3.13,.42,f],[15.18,3.25,.32,c]])D(ye,N*6.55,H,q,ee,q);for(const H of yi)for(const[q,ee]of[[3.97,5.6],[10.36,5.03]]){D(h,6.55*N,q,1.87,ee,.094,H*1.47),D(c,6.55*N,q,1.51,ee-.34,.123,H*1.482);for(const ye of[-1,0,1]){const[ge,Ie]=P(6.55*N,1.581*H);n.fret(ge,A+(q+ye*1.37)*S,Ie,y,1.27,1.36*S,1.2,T)}}const le=1.48*S;if(o($,A+15.35*S,Q,y,le,le,le,T),U($,15.47,Q,1.63*S),U(F,2.55,B,.64),E==="pearl")U(F,2.75,B,.65,16777215),U(F,2.95,B,.65,16759624);else if(E==="spires")i.post(f,$,A+20.32,Q,.122,3.37),i.jewel(f,$,A+22,Q,.26,.75);else if(E==="veil"){const[H,q]=P(N*8.31,.94);i.place(v,m,new de(H,A+7.96,q),1.34,15.68,1,y),D(e.silver,N*8.02,14.46,2.08,.22,2.45)}else if(E==="buttresses"){const[H,q]=P(N*7.94);for(let ee=0;ee<4;ee++)i.block(c,H,A+5.9,q,1.9,11.8,1.9*Math.tan(qn/8),y+ee*qn/4);for(const ee of[3,7,10.66])D(e.silver,N*7.94,ee,2.03,.47,2.03),D(f,N*7.94,ee+.28,2.09,.12,2.09)}else if(E==="halo")for(let H=0;H<3;H++)D(c,N*6.89,.13+H*.25,4.1-H*.4,.26,4.28-H*.44);else if(E==="emerald")for(let H=0;H<2;H++)D(h,N*6.55,15.35+H*.23,3.53-H*.34,.22,3.53-H*.34);else if(E==="filigree")for(const H of[2,6,9,12])D(e.silver,N*6.55,H,2.66,.105,3.14);if(E==="reveal"||E==="emerald")for(const H of yi){const[q,ee]=P(N*6.55,H*1.6);l(q,A+7.43,ee,y,1.27,1.27,1.27,T)}const[xe,me]=P(4.9*N,1.28);l(xe,A+6.95*S,me,y,1.55,1.55,1.55,T),D(f,4.9*N,6.85,.92,.22,1.76,1.05)}for(const[N,F,B,$,Q]of[[f,14.72,10.91,.18,2.26],[c,15,11.2,.39,2.29],[f,15.25,11.4,.15,2.31]])D(N,0,F,B,$,Q);for(let N=-5;N<=5;N++){const[F,B]=P(N*.91);i.jewel(f,F,A+15.55*S,B,.362,.54*S)}if(E==="halo"){D(c,0,15.39,8.5,.21,2.55),D(c,0,15.58,7,.19,2.77);for(const N of[.65,.91])U(b,9.97,x,N)}o(b,A+15.22*S,x,y,2.72*S,2.11*S,1.07*S,T);const X=1.24+14.72*(S-1);i.post(f,b,A+12.5+X/2,x,.051,X),l(b,A+10.84,x,y,1.97,1.97,1.97,T)}}function f2(i,e,t,n){for(const[r,s,o]of ph){const a=Math.hypot(r-s,o),l=Math.atan2(o,r-s),c=(r+s)/2,f=Mt(c);for(const[h,p]of Lx){i.block(e.stone,h,f-.12,c,p,.24,a+.16,0,0,l),i.block(e.gold,h,f+.008,c,.28,.024,a+.08,0,0,l);for(const u of yi){i.block(e.gold,h+u*(p/2-.24),f+.012,c,.11,.024,a+.08,0,0,l);const g=h+u*(p/2-.06);n.wall(g,c,.35,r-s);for(const[v,m,d,M]of[[e.stone,.13,.32,.34],[e.gold,.31,.065,.38]])i.block(v,g,f+m,c,M,d,a+.08,0,0,l);for(const v of[r,s])[17,-36,-48,-57].includes(v)||t.lantern(g,Mt(v),v)}}}for(const r of pr){const{x:s,z:o,half:a,breadth:l,alongX:c}=r,f=(g,v,m)=>c?[s+g,Mt(o)+m,o+v]:[s-v,Mt(o)+m,o+g],h=(g,v)=>ji(32,m=>{const d=a*(2*m-1);return new de(...f(d,g,_s(r,d)+v))}),p=ji(32,g=>{const v=a*(2*g-1);return[-l,l].map(m=>f(v,m,.014+_s(r,v)))});i.add(e.paving,kt(p.map(g=>g.reverse())));const u=p.map(g=>g.map(([v,m,d])=>[v,m-.248,d]).reverse());i.add(e.stone,kt(u));for(const g of yi){const v=g*(l-.09),m=ji(32,d=>{const M=a*(2*d-1),b=_s(r,M),x=[f(M,g*l,b-.235),f(M,g*l,b+.034)];return g>0?x:x.reverse()});i.add(e.gold,kt(m));for(const[d,M,b]of[[e.gold,.124,.103],[e.silver,.89,.076],[e.gold,.98,.062]])i.add(d,er(h(v,M),b,32,6));for(let d=-6;d<=6;d++){const M=a*d/6,[b,x,y]=f(M,v,_s(r,M));i.post(e.stone,b,x+.511,y,d%3?.075:.145,1.04),i.post(e.gold,b,x+.837,y,d%3?.092:.177,.082),d%3===0&&i.jewel(e.gold,b,x+1.112,y,.125,.19)}}}}const{PI:Ch,abs:Cs}=Math,Su=[{name:"Water",speed:1.02,ior:1.333,slope:.117,roughness:.18,surface:`
      float focus=caustics(detail+.31*slope,t,px);
      vec3 through=exp(-vec3(4.6,1.51,.96)*depth);
      vec3 c=bed*through*(.97+.53*focus)+vec3(.004,.235,.306)*(1.-through);
      c+=vec3(.11,.47,.45)*focus;
      c=mix(c,sky,min(.78*F,.52))+sunlight*(.79*shine+.39*spark+.16*streak);
    `},{name:"Milk",speed:.53,ior:1.35,slope:.036,roughness:.38,surface:`
      // Multiple scattering extinguishes the bed. Only broad folds and a
      // soft, warm backlight travel through the opaque cream.
      float fold=4.3*q.x+1.5*sin(1.54*q.y+2.*q.x)+.67*eddy;
      float silk=sin(fold+1.14*eddy)*band(2.,px);
      float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
      float scatter=pow(max(0.,dot(-L,normalize(V-.62*n))),3.);
      vec3 c=vec3(1.36,1.06,.635)*(.77+.12*dot(n,L)+.111*silk+.046*sin(2.2*fold+eddy));
      c+=vec3(.24,.22,.18)*rim+vec3(.4,.305,.18)*scatter;
      c=mix(c,sky,.17*F)+sunlight*.28*shine;
    `},{name:"Wine",speed:.82,ior:1.365,slope:.078,roughness:.114,surface:`
      float focus=caustics(detail+.36*slope,t,px);
      float flash=pow(clamp(focus,0.,1.),3.);
      vec3 through=exp(-vec3(.29,.24,.17)*depth);
      vec3 pearl=mix(vec3(.87,.95,1.),vec3(1.,.93,.99),.5+.5*sin(phase+3.*eddy));
      vec3 c=bed*through*(.91+.4*focus)+vec3(1.12,1.17,1.27)*(1.-through);
      c=mix(c,vec3(1.17,1.22,1.32)+sky*.19,.62*F);
      c+=pearl*(.051+.48*focus+.28*streak+1.29*flash+2.25*spark+1.32*shine);
    `},{name:"Honey",speed:.196,ior:1.49,slope:.063,roughness:.207,surface:`
      vec2 viscous=detail;
      float focus=caustics(viscous+.37*slope,t*.91,px);
      float folds=cos(4.1*q.x+2.7*sin(2.2*q.y+q.x)+3.2*eddy);
      float path=depth*(.96+.22*folds);
      vec3 through=exp(-vec3(1.33,5.2,16.)*path);
      vec3 c=bed*through+vec3(.42,.131,.001)*(1.-through);
      c+=vec3(.84,.36,.012)*(.81*focus+.61*exp(-3.*path)+.105*folds);
      c=mix(c,sky,.56*F)+sunlight*(.49*shine+.42*spark+.18*streak);
    `},{name:"Kafur",speed:1.02,ior:1.333,slope:.117,roughness:.18,surface:`
      float focus=caustics(detail+.31*slope,t,px);
      vec3 through=exp(-vec3(1.15,.62,.42)*depth);
      vec3 c=bed*through*(.97+.53*focus)+vec3(.58,.86,.88)*(1.-through);
      c+=vec3(.42,.62,.64)*focus;
      c=mix(c,sky,min(.78*F,.52))+sunlight*(.79*shine+.39*spark+.16*streak);
    `}],u2={name:"Water",speed:.86,ior:1.333,slope:.071,roughness:.15,surface:`
    float focus=caustics(detail+.21*slope,t,px);
    vec3 through=exp(-vec3(.82,.65,.48)*depth);
    vec3 c=bed*through+vec3(.98,.89,.71)*(1.-through);
    vec2 cell=7.*q+eddy;
    float bubble=exp(-74.*dot(fract(cell)-.5,fract(cell)-.5));
    float fizz=bubble*smoothstep(.51,.85,haze(floor(cell)))*band(14.,px);
    c+=vec3(.92,.88,.72)*focus+vec3(1.23,1.17,1.05)*fizz;
    c=mix(c,sky,min(.78*F,.52))+sunlight*(.67*shine+.33*spark);
  `};function h2({name:i,speed:e,ior:t,slope:n,roughness:r,surface:s},o,a,l=new de(1,0,0)){return new lt({name:i,uniforms:{waterSky:a.waterSky??{value:null},time:o,vistaTime:o,speed:{value:e},ior:{value:t},wave:{value:n},gloss:{value:r},across:{value:l},...a.uniforms},vertexShader:`
      attribute vec3 bankFrame;
      attribute vec2 phaseOffset;
      varying vec2 flow;
      varying vec3 banks;
      varying vec3 p, up;
      void main(){
        flow=uv+phaseOffset;
        banks=bankFrame;
        p=(modelMatrix*vec4(position,1.)).xyz;
        up=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D waterSky;
      // Three's PMREM packs four face heights into its cube-UV atlas.
      #define ENVMAP_TYPE_CUBE_UV
      #define CUBEUV_TEXEL_WIDTH (1./float(textureSize(waterSky,0).x))
      #define CUBEUV_TEXEL_HEIGHT (1./float(textureSize(waterSky,0).y))
      #define CUBEUV_MAX_MIP (log2(float(textureSize(waterSky,0).y)) - 2.)
      #include <cube_uv_reflection_fragment>
      uniform float time, speed, ior, wave, gloss;
      uniform vec3 across;

      varying vec2 flow;
      varying vec3 banks;
      varying vec3 p, up;
      ${xh}
      ${kn}
      ${ns}
      void main(){
        vec3 eye=cameraPosition-p, V=normalize(eye);
        vec3 L=normalize(vec3(-.54,.79,-.31));
        float px=max(length(dFdx(p)),length(dFdy(p)));
        float t=time*speed*(abs(p.x)>34. && p.z< -64.?1.46:1.);
        vec3 N=normalize(up);
        vec3 along=normalize(cross(across,N)+across*banks.x);
        vec3 right=cross(N,along);
        float edge=max(0.,min(banks.y,banks.z));
        float gap=edge;
        float wet=(1.-smoothstep(.0006,.005+.48*px,gap))*.009/(.009+.36*px);
        float meniscus=exp(-39.*gap);
        vec2 curl=vec2(sign(banks.z-banks.y),0.);
        vec2 q=flow;
        // Anchor fine ripples to metres, as for the world-space gravel.
        // Bounded displacement keeps the inner bend from folding over.
        vec2 detail=p.xz-along.xz*(.17*sin(1.8*t)+.08*sin(.91*t));
        float speedUp=1.+.9*abs(N.z);
        q.y-=t;
        vec2 crossFlow=mat2(.8,.6,-.6,.8)*detail+vec2(.23,-.59)*t;
        float eddy=haze(detail*3.7)+.61*haze(crossFlow*4.8);
        float phase=7.*q.y+1.7*sin(6.5*q.x+eddy)+2.8*eddy;
        vec2 slope=vec2(cos(9.7*q.x+1.86*eddy+1.28*sin(phase*.56)),sin(phase));
        slope+=.52*sin(13.*crossFlow+2.64*eddy+phase*.28)*band(3.,px);
        slope+=(vec2(haze(detail*16.),haze(crossFlow*18.))-.5)*1.29*band(18.,px);
        slope*=wave*speedUp*band(1.43,px);
        slope+=.22*meniscus*curl;
        vec3 n=normalize(N+right*slope.x+along*slope.y);
        float depth=(.295-.135*exp(-4.*edge)+.113*(eddy-.72)+.28*slope.y)
                    /max(.56,dot(-N,refract(-V,n,1./ior)));
        depth*=.64;
        vec3 bed=refractedBed(eye,n,1./ior,.078,gap);
        float shine=.5*sunGlint(n,V,L,gloss,.094*wave*wave*(1.-band(18.,px)));
        vec3 R=reflect(-V,n);
        float F=reflectance(pow((ior-1.)/(ior+1.),2.),n,V);
        vec3 sky=reflectSky(R,L);
        if(textureSize(waterSky,0).y>1) {
          vec3 radiance=textureCubeUV(waterSky,R,gloss).rgb;
          sky=mix(sky,.85*radiance,.62);
        }
        // Reflections of the open arcades and their dark reveals.
        float bay=cos(8.*atan(R.x,R.z+.0001)+.77*p.x);
        float arch=mix(smoothstep(.28,.71,bay),.54,smoothstep(.83,.98,R.y));
        sky*=.31+.64*arch;
        sky+=vec3(1.,.763,.377)*exp(-28.*abs(bay-.48))*band(3.,px)*(1.-smoothstep(.68,.91,R.y));
        vec3 sunlight=vec3(1.,.861,.632);
        float ripple=haze(crossFlow*vec2(18.,11.)+eddy);
        float spark=pow(max(0.,.5+.5*sin(1.88*phase+4.6*eddy+1.14*ripple)),17.)*
                    pow(max(0.,.5+.5*cos(21.*crossFlow.x+eddy)),7.)*band(7.,px);
        spark+=.13*pow(max(0.,ripple),9.)*band(18.,px);
        float thread=abs(sin(12.*detail.x+8.*detail.y+3.1*eddy+.83*sin(q.y*2.3)));
        float streak=exp(-16.*thread)*band(4.1,px);
        ${s}
        c*=1.+.096*(eddy-.76);
        c*=.82+.18*sunAccess(p+N*.13);
        float glisten=clamp(.42+.58*dot(curl,L.xz)+.32*sin(phase),0.,1.);
        float feather=1.-smoothstep(0.,.055+min(.06,px),gap);
        c=mix(c,bed,.78*feather);
        c+=sunlight*(wet*.26+meniscus*.18)*glisten;
        float peak=max(c.r,max(c.g,c.b));
        if(peak>1.) c*=(1.+1.34*(1.-exp((1.-peak)/1.34)))/peak;
        gl_FragColor=vec4(twilightFog(c,p),1.);
      }`})}const d2=`
  uniform float time;
  varying vec2 v;
  varying vec3 wp;
  flat varying float phase, seconds;
  attribute float river;
  flat varying float currentId;
  void main() {
    mat4 m=modelMatrix*instanceMatrix;
    phase=dot(m[3].xz,vec2(.33,.17));
    seconds=sqrt(2.*length(m[1].xyz)/9.81);
    v=uv;
    vec3 p=position;
    currentId=river;
    #ifdef JET
      float s=uv.x-.5, t=1.-uv.y;
      float jet=sin(12.*s+phase);
      p.x=s*(.86+t*.33)+.067*t*jet+.013*sin(time*2.+6.*s-9.*t);
      p.y=-t*(.055+.945*t)+.014*jet+.011*cos(31.*s+phase+time*1.4);
      p.z=t+.091*sin(22.*s+phase)+.052*sin(37.*s+phase+time*2.-7.*t);
    #elif defined(FOAM)
      // Local z is up on a plunge pool. Roll the displaced lip forward
      // into the first few centimetres of the next fall.
      float x=uv.x-.5;
      float ridge=sin(31.*x+phase+time*2.)+.57*sin(59.*x-phase-1.7*time);
      p.z=(.053+.043*ridge)*sin(3.14159*uv.y)-.151*pow(1.-uv.y,4.);
      p.y+=.045*ridge;
    #endif
    wp=(m*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,p2=`
  float t=1.-v.y;
  float s=v.x+.041*sin(7.*t+phase)+.017*sin(13.*t+v.x*11.+phase-time*.65);
  float clock=t*seconds-time;
  float veil=haze(vec2(8.*s+phase,1.22*clock));
  float edge=1.-smoothstep(.27,.5,abs(s-.5)+.136*(.5-veil));
  float ends=smoothstep(-.017,.06,t+.037*veil)*(1.-smoothstep(.928,1.,t));
  // Carry the river's optics up to its source. Smooth unbroken curtains
  // for milk, wine and honey, with spray confined to the water source.
  if(currentId>.5) {
    float fold=sin(23.*s+3.8*veil+phase+.67*clock);
    float thread=pow(max(0.,.5+.5*fold),9.)*(1.-smoothstep(.06,.28,fwidth(fold)));
    vec3 tint;
    float opacity;
    if(currentId<1.5) {
      tint=vec3(1.4,1.12,.71)*(.82+.14*fold+.22*veil);
      opacity=.98;
    } else if(currentId<2.5) {
      float star=pow(max(0.,sin(31.*clock+83.*s)),7.)*thread;
      tint=vec3(.94,.99,1.08)*(.75+.55*veil+.6*thread+2.25*star);
      opacity=.18+.35*veil+.29*thread;
    } else {
      tint=vec3(1.12,.42,.012)*(.62+.18*fold+.48*veil)+vec3(.87,.51,.13)*thread;
      opacity=.57+.29*veil;
    }
    gl_FragColor=vec4(twilightFog(tint,wp),edge*ends*opacity);
    return;
  }
  float jet=haze(vec2(26.*s+phase,5.1*clock));
  float lace=haze(vec2(58.*s+jet,13.*clock));
  float filterWidth=max(fwidth(s),.21*fwidth(clock));
  lace=mix(lace,.5,smoothstep(.19,.52,filterWidth*38.));
  jet=mix(jet,.5,smoothstep(.19,.52,filterWidth*19.));
  float filigree=haze(vec2(95.*s+jet,24.*clock+veil));
  filigree=mix(filigree,.5,smoothstep(.23,.53,filterWidth*62.));
  float broken=.42*veil+.29*jet+.21*lace+.18*(filigree-.28);
  float impact=smoothstep(.67,.99,t+.12*(jet-.5));
  float crest=1.-smoothstep(.015,.19,t+.09*(veil-.5));
  float foam=smoothstep(.39,.75,broken+.19*impact+.064*lace);
  vec3 color=mix(vec3(.016,.162,.193),vec3(.32,.664,.701),broken);
  color*=.79+.53*filigree;
  color+=vec3(.97,.86,.65)*foam*(.28+.89*lace);
  color+=vec3(.41,.58,.49)*crest*(.33+.67*jet);
  float alpha=edge*(.061+.81*smoothstep(.33,.81,broken)+.11*impact);
  gl_FragColor=vec4(twilightFog(color,wp),min(alpha*ends,1.));
`,m2=`
  vec2 q=v*2.-1.;
  vec2 a=vec2(v.x*5.+phase+time*.21,wp.y-time*.69);
  float cloud=.59*haze(a*1.19)+.27*haze(a*3.31)+.14*haze(a*8.91);
  float alpha=1.-smoothstep(.02,1.,length(q)+.57*(.5-cloud));
  float spray=haze(9.4*a+cloud);
  alpha*=.62+.81*smoothstep(.37,.82,cloud+.34*(spray-.5));
  vec3 sun=mix(vec3(.36,.694,.72),vec3(1.42,1.21,.83),v.y);
  if(currentId>.5) {
    sun=plungeTint();
    alpha=min(alpha,1.)*.35;
  }
  gl_FragColor=vec4(twilightFog(sun,wp),alpha*(.107+.51*cloud));
`,g2=`
  vec2 q=v*2.-1.;
  float r=length(q);
  float lace=haze(wp.xz*3.51-time*.58);
  float bubbles=haze(wp.xz*10.1+vec2(.69,-1.39)*time);
  bubbles=mix(bubbles,.5,smoothstep(.022,.064,length(fwidth(wp.xz))));
  float wave=sin(21.*r-time*4.+11.6*lace+3.7*bubbles);
  float alpha=1.-smoothstep(.21,.94,r+.49*(lace-.5)+.25*(bubbles-.5));
  vec3 foam=mix(vec3(.059,.55,.52),vec3(1.27,1.34,1.09),.15+.43*lace+.5*bubbles+.26*wave);
  if(currentId>.5) {
    foam=plungeTint()*(.72+.33*lace+.24*bubbles+.12*wave);
    alpha*=.32;
  }
  gl_FragColor=vec4(twilightFog(foam,wp),alpha);
`;function v2(i,e){function t(u,g,v={}){return new lt({name:u,defines:v,transparent:!0,depthWrite:!1,side:At,forceSinglePass:!0,uniforms:{time:e,vistaTime:e},vertexShader:d2,fragmentShader:`
        varying vec2 v;
        varying vec3 wp;
        flat varying float phase, seconds;
        flat varying float currentId;
        uniform float time;
        ${is}
        ${kn}
        vec3 plungeTint() {
          if(currentId<1.5) return vec3(1.38,1.18,.82);
          if(currentId<2.5) return vec3(1.18,1.24,1.32);
          return vec3(1.12,.58,.08);
        }
        void main() { ${g} }
      `})}const n=t("Falls",p2,{JET:1}),r=t("Sunlit spray",m2),s=t("Plunge pools",g2,{FOAM:1}),o=new vn,a=new vn(1,1,18,20),l=new vn(1,1,24,8);a.boundingSphere=new wi(new de(0,-.5,.5),1.23);const{place:c,flush:f}=ga(i),h=new Map;function p(u,g,...v){h.has(g)||h.set(g,[]),h.get(g).push(u),c(g,...v)}for(const[u,g]of Uc.entries()){const v=Cs(g)>12?12.4:17.2;for(let m=-1;m<=1;m++)p(u,a,n,new de(g+m*.96,16.42+v,Ts-1.87),m===0?2.97:1.57,v,2.1+m*.31),p(u,o,r,new de(g+m*.82,16.9,Ts+.83),3.9,3.27,1,m*.41);p(u,l,s,new de(g,16.47,Ts+.29),5.1,3.92,1,0,0,-Ch/2)}for(const[u,g]of h)u.setAttribute("river",new ea(new Float32Array(g),1));for(const u of f())u.renderOrder=u.material===r?2:u.material===s?1:0}function Oo(i,e,t,{axis:n=!1,parent:r,track:s}={}){const o=(v,m,d,M,b)=>n?[d,m,-v,M,b]:[v,m,d,M,b],a=[],l=[],c=[],f=[],h=[0];for(let v=1;v<t.length;v++){const[m,d,,M]=t[v],[b,x,,y]=t[v-1];h.push(h[v-1]+Math.hypot(m-b,d-x,M-y))}const p=(r==null?void 0:r[0].distance)??0,u=r?r.at(-1).distance-p-h.at(-1):0;for(const[v,[m,d,M,b,x]]of t.entries()){const y=t[Math.max(0,v-1)],S=t[Math.min(t.length-1,v+1)],E=p+h[v]+u*_t.smoothstep(v/(t.length-1),.12,.88),_=(S[0]-y[0])/Math.hypot(S[1]-y[1],S[3]-y[3]),w=r==null?void 0:r[v],T=w?_t.smoothstep(Math.min(d-t[0][1],t.at(-1)[1]-d),2,8):1,A=w?_t.lerp(w.slope,_,T):_,L=1/Math.hypot(1,A),R=w?(m-w.x)*(1-T):0,P=w?_t.lerp(w.distance,E,T):E;s==null||s.push({x:m,slope:_,distance:E});const D=O=>(x==null?void 0:x.side)===O?x.scale:1,U=[];l.push([-1,0,1].map(O=>{const X=O*M*L;return f.push(R*L,P-h[v]+A*R*L),c.push(A,(1+O)*M*L+1-D(-1),(1-O)*M*L+1-D(1)),o(m+O*M,b,d,X,h[v]+A*X)}));for(const O of[-1,1]){const X=n?_t.smoothstep(5.45-Cs(d),0,.5):D(O),N=m+O*M,F=m+O*(M-Math.min(.38,M*.6)*X),B=o(N,b-.22*(1-X),d,N,d),$=o(F,b-.22,d,F,d);U.push(...O<0?[B,$]:[$,B])}a.push(U)}i.add(e.bed,kt(a));const g=kt(l);return g.setAttribute("phaseOffset",new Ue(f,2)),g.setAttribute("bankFrame",new Ue(c,3)),g}function x2(i,e,t){const n=Math.sign(t),r=Math.asin(1.5/1.58),s=1.58*Math.cos(r),o=Array.from({length:12},(d,M)=>1.55-(1.55-s)*M/12),a=o.map(d=>[d,-1.5]);for(let d=0;d<=96;d++){const M=r+(2*Ch-2*r)*d/96;a.push([1.58*Math.cos(M),-1.58*Math.sin(M)])}a.push(...o.reverse().map(d=>[d,1.5]));for(let d=1;d<24;d++)a.push([1.55,1.5-d*.125]);n<0&&a.reverse();const l=[],c=[],f=[],h=[],p=[],u=[];function g(d,M){const b=Math.hypot(d,M),x=t-n*d,y=.02+.09*Math.exp(-1.8*b*b)*(1-_t.smoothstep(d,1.45,1.55));l.push(x,y,Xt+M),p.push(x,-.2,Xt+M),u.push(-Xt-M,x),c.push(-M,x+5.45);const S=Math.max(0,1.58-b);f.push(0,Math.max(S,d>0?1.5-M:0),Math.max(S,d>0?1.5+M:0))}g(0,0);const v=a.length;for(let d=1;d<=16;d++)for(let M=0;M<v;M++){const[b,x]=a[M],y=1+(d-1)*v+M,S=M===v-1?y+1-v:y+1;g(b*d/16,x*d/16),h.push(d===1?0:y-v,S,y),d>1&&h.push(y-v,S-v,S)}const m=new ht;return m.setIndex(h),m.setAttribute("position",new Ue(p,3)),m.setAttribute("uv",new Ue(u,2)),m.computeVertexNormals(),i.add(e.bed,m.clone()),m.setAttribute("uv",new Ue(c,2)),m.setAttribute("position",new Ue(l,3)),m.computeVertexNormals(),m.setAttribute("bankFrame",new Ue(f,3)),m.setAttribute("phaseOffset",new Ue(new Float32Array(c.length),2)),m}function _2(i,e,t,n,r,s,o){const{refraction:a}=t,l=Su.map(()=>[]);function c(S,E,_){const w=new Tt(S,h2(E,n,r,_));w.name=w.material.name,a.bind(w),i.add(w)}const f=8,h=(S,E,_=1/f)=>Array.from({length:Math.round((E-S)/_)+1},(w,T)=>S+T*_),p=h(-80.5,113),u=[0,1,2,3].map(S=>p.map(E=>en(S,E)));function g(S,E,_,w){const T=S.map((A,L)=>[[E(A,L),Mt(A),A],[_(A,L),Mt(A),A]]);e.add(w,kt(T))}g(h(-89,-80.5),S=>-qo(S),qo,t.paving);const v=h(-132,113),m=S=>qo(_t.clamp(S,-89,89));g(h(-132,-89),S=>-m(S),m,t.sand),g(v,()=>-128,S=>-m(S),t.sand),g(v,m,()=>128,t.sand);for(let S=0;S<4;S++){const E=u[S],_=p.map((A,L)=>{const R=E[L];return[R.x,A,R.w,Mt(A),{side:R.sign,scale:R.width?Math.min(1,R.island/.48):1}]}),w=[];l[S].push(Oo(e,t,_,{track:w}));for(const[A,L]of S===0||S===3?[[-54,-26],[36,64]]:[[-54,-26]]){const R=h(A,L),P=R.map(F=>en(S,F)),D=R.map((F,B)=>{const $=P[B];return[$.branch,F,$.width,Mt(F),{side:-$.sign,scale:$.width?Math.min(1,$.island/.48):1}]}),U=(A-p[0])*f,O=w.slice(U,U+R.length);l[S].push(Oo(e,t,D,{parent:O}));const X=(F,B)=>P[B].x+P[B].sign*P[B].w,N=(F,B)=>P[B].branch-P[B].sign*P[B].width;g(R,S<2?N:X,S<2?X:N,t.paving)}const T=E[0];e.block(t.gold,T.x,16.332,-80.5,2*T.w+.5,.34,.2)}const d=S=>(E,_)=>u[S][_].x-u[S][_].sign*u[S][_].w,M=S=>(E,_)=>u[S][_].branch+u[S][_].sign*u[S][_].width;for(const S of[-1,1]){const E=S<0?1:2,_=S<0?0:3,w=S<0?d(_):M(E),T=S<0?M(E):d(_);g(p,w,T,t.paving);const A=(F,B,$)=>{const Q=(xe,me)=>S*F(xe,me),le=(xe,me)=>S*B(xe,me);g(p,S<0?le:Q,S<0?Q:le,$)},L=(F,B)=>Cs(M(_)(F,B)),R=(F,B)=>Math.max(34,L(F,B)+1.7),P=(F,B)=>Math.min(R(F,B)+6,m(F)),D=(F,B)=>Math.min(L(F,B)+2,R(F,B));A(L,D,t.paving),A(D,R,t.sand);for(const[F,B,$]of[[-80.5,-78,!1],[-78,-69,!0],[-69,113,!1]]){const Q=(F+80.5)*f,le=h(F,B),xe=(me,H)=>g(le,(q,ee)=>S*(S<0?H:me)(q,ee+Q),(q,ee)=>S*(S<0?me:H)(q,ee+Q),t.paving);if(!$)xe(R,P);else{xe(R,()=>35.27),xe(()=>36.73,P),l[4].push(Oo(e,t,le.map(me=>[S*36,me,.73,16.5])));for(const me of[F,B])e.block(t.gold,S*36,16.33,me,1.94,.344,.18)}}A(P,m,t.sand);const U=(F,B)=>Cs(d(E)(F,B)),O=(F,B)=>Math.min(U(F,B),mh(F)),X=F=>Math.sqrt(Math.max(0,1.69**2-(F-Xt)**2)),N=Cs(Xs[0]);A((F,B)=>X(F)?N+X(F):O(F,B),U,t.sand);for(const[F,B]of[[-80.5,Xt-1.5],[Xt+1.5,113]]){const $=h(F,B),Q=(F+80.5)*f,le=()=>0,xe=(me,H)=>X(me)?N-X(me):O(me,H+Q);g($,S<0?(me,H)=>-xe(me,H):le,S<0?le:xe,t.paving)}}const b=h(-5.45,5.45);b[b.length-1]=5.45;const x=Oo(e,t,b.map(S=>[-Xt,S,1.5,.02]),{axis:!0}),y=na([x,...Xs.map(S=>x2(e,t,S))]);return y.userData.rillVertices=x.attributes.position.count,c(y,u2,new de(0,0,-1)),l.forEach((S,E)=>c(na(S),Su[E])),v2(i,n),Q_(i,t,s,o)}const{sin:di,cos:pi,hypot:ac,abs:dt,PI:_i}=Math,bu="-.54,.79,-.31",y2=[{x:0,z:72,yaw:0,pitch:.192},{x:0,z:10,yaw:0,pitch:.12},{x:0,z:-58,yaw:0,pitch:.28}];function M2(i,e){const t=[[-6.1,42,14,1.65],[-3.8,43,15,.72],[-1.5,46,16,1.25],[2.8,47,14,1.8],[3.9,49,15,.63],[-4.5,51,14,1.15],[-2.8,52,13,.6],[1.2,Xt-2,15,1.6],[4.6,Xt+1,16,.97]],n=new lt({uniforms:{time:e},transparent:!0,blending:Si,depthWrite:!1,side:At,forceSinglePass:!0,vertexShader:`
      varying vec3 viewRay, wallNormal, axis;
      varying float height, phase;
      void main(){
        mat4 mv=modelViewMatrix*instanceMatrix;
        vec4 point=mv*vec4(position,1.);
        viewRay=-point.xyz;
        wallNormal=normalize(mat3(mv)*normal);
        axis=normalize(mv[1].xyz);
        height=uv.y;
        phase=instanceMatrix[3].x;
        gl_Position=projectionMatrix*point;
      }`,fragmentShader:`
      uniform float time;
      varying vec3 viewRay, wallNormal, axis;
      varying float height, phase;
      void main(){
        vec3 N=normalize(wallNormal), V=normalize(viewRay);
        // Distance of the sightline from the axis in units of shaft radius.
        vec3 across=cross(axis,V);
        float radial=abs(dot(N,across))/max(.001,length(across));
        float fade=(1.-smoothstep(.0,1.,radial))*pow(abs(dot(N,V)),2.2);
        fade*=smoothstep(0.,.24,height)*(1.-smoothstep(.64,1.,height));
        fade*=smoothstep(.0,2.,length(viewRay))*(.91+.09*sin(time*.37+phase));
        gl_FragColor=vec4(vec3(1.0,0.94,0.80)*0.085,fade);
      }`}),r=new Ti(new Ut(1,1,1,32,1,!0),n,t.length);r.name="lightShafts";const s=new de(-.54,.79,-.31).normalize(),o=new Ei().setFromUnitVectors(new de(0,1,0),s);t.forEach(([a,l,c,f],h)=>{const p=c/s.y,u=new de(a,-.45,l).addScaledVector(s,p*.5);r.setMatrixAt(h,new Ke().compose(u,o,new de(f,p,f)))}),i.add(r)}function S2(i,e){const t=new lt({side:tn,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      ${is}
      vec2 gradient(vec2 p){
        float a=6.2831853*hash(p);
        return vec2(cos(a),sin(a));
      }
      float wisp(vec2 p){
        vec2 i=floor(p), f=fract(p);
        vec2 u=f*f*f*(f*(6.*f-15.)+10.);
        vec2 x=vec2(1.,0.), y=x.yx;
        return mix(mix(dot(gradient(i),f),dot(gradient(i+x),f-x),u.x),
                   mix(dot(gradient(i+y),f-y),dot(gradient(i+1.),f-1.),u.x),u.y);
      }
      float cloudField(vec2 p){
        p+=.64*vec2(wisp(.67*p),wisp(.61*p+8.));
        float sum=0., weight=.59;
        for(int i=0;i<6;i++){
          sum+=weight*wisp(p);
          p=mat2(1.68,1.24,-1.24,1.68)*p+5.13;
          weight*=.53;
        }
        return sum;
      }
      void main() {
        vec3 d=normalize(ray);
        vec3 horizon=vec3(1.18,.92,.74);
        vec3 gold=vec3(1.22,1.06,.84);
        vec3 pearl=vec3(.78,.95,.94);
        vec3 sky=mix(horizon,gold,smoothstep(-.03,.12,d.y));
        sky=mix(sky,pearl,smoothstep(.141,.272,d.y));
        sky=mix(sky,vec3(.42,.68,.74),smoothstep(.22,.50,d.y));
        sky=mix(sky,vec3(.28,.52,.62),smoothstep(.45,.92,d.y));
        vec2 q=d.xz*vec2(2.15,4.7)/max(.09,d.y+.17);
        float cloud=cloudField(q);
        float glow=dot(d,normalize(vec3(0.,.22,-1.)));
        float veil=smoothstep(-.12,.39,cloud)*smoothstep(.04,.32,d.y);
        float lining=exp(-36.*(cloud-.085)*(cloud-.085));
        vec3 vapour=mix(vec3(.68,.79,.89),vec3(1.65,1.13,.68),
                        lining*(.25+.68*smoothstep(.28,1.,glow)));
        sky=mix(sky,vapour,.57*veil);
        sky+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
        sky+=vec3(.43,.217,.084)*smoothstep(.15,1.,glow)*.22;
        gl_FragColor=vec4(sky,1.);
      }`}),n=new Tt(new ni(820,32,20),t);n.frustumCulled=!1,n.renderOrder=-3,i.add(n),Rx(i,e);const r=new Bn;r.name="Northern horizon • abstract light",r.position.set(0,220,-355),r.scale.set(1.37,1.08,1.08),i.add(r),a_(r,e,new Le(9358539))}function b2(i,e,t){const n=Jn(8333),r=t?2700:6e3,s=new Float32Array(r*3);for(let l=0;l<r;l++)s[3*l]=(n()-.5)*(l%2?140:52),s[3*l+1]=n()**1.74*25,s[3*l+2]=n()*180;const o=new ht;o.setAttribute("position",new ln(s,3));const a=new Cc(o,new lt({transparent:!0,depthWrite:!1,blending:Si,uniforms:{time:e},vertexShader:`
      uniform float time;
      varying float lum,tintMix;
      void main() {
        float f=float(gl_VertexID);
        tintMix=fract(f*.618034);
        float z=mod(position.z+time*(.38+.16*sin(f)),180.)-90.;
        float ground=2.5*clamp((26.-z)/8.,0.,1.)+2.5*clamp((17.-z)/7.,0.,1.)
           +2.5*clamp((-26.-z)/8.,0.,1.)+9.*clamp((-36.-z)/28.,0.,1.);
        vec3 p=vec3(position.x+1.1*sin(.28*time+position.z*.08)+.24*cos(.33*time+f),position.y+ground+.28*sin(.52*time+f),z);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float pulse=.5+.5*sin(f*83.+time*(.66+.22*cos(f)));
        lum=(.18+.81*pulse*pulse)*smoothstep(.9,4.,-eye.z)*(1.-smoothstep(26.,78.,-eye.z));
        gl_PointSize=clamp((.46+.52*pulse)*99./max(.5,-eye.z),1.,15.);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying float lum,tintMix;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        vec3 tint=mix(vec3(1.55,1.62,1.58),vec3(1.85,1.45,.88),step(.75,tintMix));
        gl_FragColor=vec4(tint,lum*(exp(-14.*r)+.22*exp(-5.*r))*(1.-smoothstep(.16,.25,r)));
      }`}));return a.name="North wind",a.frustumCulled=!1,a.renderOrder=4,i.add(a),a}function w2(i,e,t,n,r){const s=e.prototype(f=>{function h(p,u){const g=Array.from({length:97},(v,m)=>u.map(([d,M])=>{const b=Math.asin(1.5/d),x=b+(2*_i-2*b)*m/96;return[d*pi(x),M,-d*di(x),x*d,M]}));f(p,kt(g))}h(t.stone,[[1.81,-.22],[1.84,.064],[1.79,.113],[1.79,.224],[1.84,.263],[1.81,.298],[1.74,.316],[1.61,.307],[1.56,.262],[1.56,-.22]]),h(t.gold,[[1.795,.135],[1.807,.151],[1.807,.178],[1.795,.194]]),h(t.gold,[[1.714,.315],[1.699,.326],[1.666,.326],[1.65,.311]]);for(const p of[-1,1])f(t.stone,new zt(1.42,.536,.26),.98,.048,p*1.63),f(t.stone,new zt(1.42,.284,.12),.98,-.078,p*1.52),f(t.gold,new zt(1.44,.058,.29),.98,.165,p*1.63),f(t.gold,new zt(1.46,.034,.22),.98,.322,p*1.63),f(t.stone,new zt(.34,.56,.34),1.66,.06,p*1.66),f(t.gold,new zt(.38,.055,.38),1.66,.355,p*1.66)});for(const f of Xs)s(f,0,Xt,f<0?0:_i),r.disc(f,Xt,1.84);const o=Jn(1166),a=new ht,l=Array.from({length:660},()=>[o()*_i*2,o(),o()]);a.setAttribute("position",new Ue(l.flat(),3));const c=new Cc(a,new lt({transparent:!0,depthWrite:!1,uniforms:{time:n},vertexShader:`
      uniform float time;
      varying float intensity;
      void main(){
        float a=position.x, f=position.y;
        float t=fract(position.z+time*(.53+.21*f));
        float r=(.12+.86*f)*(.28+.72*t)+.021*sin(a*19.+5.*t);
        vec3 p=vec3((gl_VertexID%2==0?7.:-7.)+r*sin(a),.105+(.55-.44*f)*4.*t*(1.-t)-.079*t,56.+r*cos(a));
        vec4 eye=viewMatrix*vec4(p,1.);
        intensity=(.66+.29*sin(26.*f+t*4.))*sin(3.14159*t);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(29./max(1.,-eye.z),1.,5.);
      }`,fragmentShader:`
      varying float intensity;
      void main() {
        vec2 p=2.*gl_PointCoord-1.;
        gl_FragColor=vec4(mix(vec3(.15,.66,.73),vec3(1.42,1.62,1.68),intensity),
          .58*intensity*(1.-smoothstep(.08,1.,dot(p,p))));
      }`}));c.name="Naddakhatan • bubbling springheads",c.frustumCulled=!1,i.add(c)}function E2(i,e,t,n){function r(o,a){const{x:l,z:c}=o,f=1.24*a+.12;!t.free(l,c)||dt(l)<4.6+f||pr.some(h=>h.alongX&&dt(c-h.z)<h.breadth+f)||dt(c-Xt)<1.5+f&&dt(l)<9+f||i.shrub(o,a)}function s(o,a,l,c){if(t.free(o,a)){i.tree(new de(o,Mt(a)-.08,a),l,c),t.disc(o,a,l*(c===0?.089:.164));for(let f=0;f<6;f++){const h=_i*f/3,p=l*(.15+.19*n()),u=o+p*di(h),g=a+p*pi(h);r(new de(u,Mt(g),g),.61+n()*.83)}}}for(const o of[-1,1]){for(let a=0;a<48;a++){const l=o*(42+n()*24),c=-58+n()*126;dt(c)<6||c>57&&dt(l)>50||s(l,c,2.7+n()*5.31,a%3)}for(const a of[-60,-47,-35,-16,-10,2,12,21,28,61,73,80])s(o*(26+3*n()),a,2.42+n()*3.26,a%2?0:1);for(const a of[66,61,52,37,29,11,-18,-33,-47,-58]){const l=dt(en(2,a).x)-en(2,a).w;if(a>27&&l>7&&(o===1||dt(a-43)>10)){const c=3.5+n()*2.1;if(a===61&&o===-1)continue;s(o*(l-1.18),a,c,a===29||a===61?0:1)}a<0&&s(o*14.34,a,2.2+n()*.44,0)}for(const a of[76,63,48,30,9,-16,-25,-35,-47,-56])o===-1&&a===48||e.lantern(o*4.24,Mt(a),a,1.2);for(const[a,l,c,f]of[[24,-11,5.73,1],[29,-5,6.24,2],[24,-15,4.82,2],[29,-22,6.59,1],[24,7,4.98,2],[30,14,5.65,1],[22,20,4.17,1],[30,27,5.95,1],[19,55,3.27,2],[31,60,4.58,1],[13,-55,2,0],[27,-54,3.89,2],[25,-60,3.54,0],[12,-18,2.64,2],[29,-37,6.3,1],[43,-64,4.52,0]])s(o*a,l,c,f);for(let a=0;a<55;a++){const l=o*(47+n()*17),c=-56+n()*117;dt(c)<6||s(l,c,2.3+n()*5.65,a%3)}for(let a=0;a<195;a++){const l=o*(23.1+n()*10),c=-32+n()*58;t.free(l,c)&&r(new de(l,Mt(c),c),.56+n()**2*1.55)}for(const a of[-15,13,-55])for(let l=0;l<29;l++){const c=o*(10.6+n()*2.46),f=a+(n()-.5)*5.15;t.free(c,f)&&r(new de(c,Mt(f),f),.64+n()*.88)}for(let a=0;a<315;a++){const l=29+n()*53,c=o*(4.79+n()**1.5*9.16);if(dt(l-56)<2.25||dt(l-32)<2.85||dt(l-70)<2.56||!t.free(c,l))continue;const f=en(2,l);dt(c)>f.x-f.w-.66||r(new de(c,.03,l),.46+n()**2*1.28)}for(const a of[-28,-13,-2,11,22,40,44,50,65]){const l=en(3,a).x+en(3,a).w;if(!(a>=36&&a<=64))for(let c=-4;c<=4;c++){const f=o*(l+1.21+n()*2.2),h=a+c*.59;t.free(f,h)&&r(new de(f,Mt(h),h),.57+n()*.85)}}}}function T2(i,e,t,n,r,s){const o=K_(i,e,t,r),a=z_(i,n,t,e);function l(f){const h=dt(di(f)),p=dt(pi(f));return Math.min(72/h,89/p,140/(h+p))}Qx(i,t),J_(i,e,t,r,[[170,-24,37,24],[226,-36,57,43],[309,-48,72,57]],f=>{const h=Math.max(0,-pi(f)),p=dt(di(f)),u=p<.16?0:p<.31?.16:.35;return .98+.21*di(6*f)+u*h**2});for(let f=0;f<76;f++){const h=f*2*_i/76+.03*r(),p=l(h)+21+r()*16,u=di(h)*p,g=pi(h)*p;if(dt(u)>84&&g>-72&&g<78||g>92&&dt(u)<86)continue;const v=Mt(g),m=(7+r()*18)*(1-.67*Math.max(0,-pi(h))**6),d=new de(u,v-9,g);o.add(d,9+r()*11,m+9,9+r()*9,h)}for(let f=0;f<16;f++){const h=(f+.5)*_i/8,p=l(h)+26+r()*17,u=di(h)*p,g=pi(h)*p;if(g>86&&dt(u)<68)continue;const v=Mt(g)+9+r()*14,m=1.28+r()*.94;a.palace(new de(u,v,g),h+_i,m,f%3),(dt(u)<90||g<-75)&&o.add(new de(u,-12,g),m*11.8,v+10.4,m*10.8,h)}for(let f=0;f<(s?260:430);f++){const h=r()*2*_i,p=l(h)+1.9+r()*15,u=di(h)*p,g=pi(h)*p,v=2.25+r()*5.5;tc.some(([m,d])=>ac(m-u,d-g)<11)||g>82&&dt(u)<28||g>89&&dt(dt(u)-12)<3.45||g>89&&dt(dt(u)-23)<3.68||n.tree(new de(u,Mt(g)-.14,g),v,f%3)}for(let f=0;f<610;f++){const h=f*2*_i/610,p=l(h)+1.8+r()*6,u=di(h)*p,g=pi(h)*p;tc.some(([v,m])=>ac(v-u,m-g)<7)||g>82&&dt(u)<28||g>83&&dt(u)>7&&dt(u)<28||n.shrub(new de(u,Mt(g),g),1.6+r()*2.8)}a.finish();const c=o.finish();for(const f of c)n.ridge(f,{minRadius:78,samples:s?6:12,scale:1.39})}function A2(i,e,t,n,r){const s=Dx(),o=l2(e,t,s);c2(e,t,s,o,n),f2(e,t,o,s);const a=R_(e,t,s,n);V_(e,t,s,a),Y_(i,e,t,o,s,r,a);const l=y_(i,n,s);return w2(i,e,t,n,s),E2(r,o,s,Jn(2876)),s2(e,t,s,Jn(5628),Mt),o2(e,t,s,Jn(1921),Mt),{nav:s,growCanopy:l}}function C2(i,e,t,n){const r=new Bn,s=new Bn,o=new Bn;r.name="site",s.name="outskirts",o.name="sky",i.add(r,s,o);const{light:a}=e,l=_h(r),c=Kx(a,t),f=i2(r,t,Jn(327),e),{nav:h,growCanopy:p}=A2(r,l,c,t,f),u=p(),g=_2(r,l,c,t,a,Jn(776),n);T2(s,e,t,f,Jn(128),n),a2(s,e,t,h,Jn(22020),Mt,n),l.finish(),f.finish(),S2(o,t),M2(o,t);const v=b2(o,t,n);return{site:r,outer:s,air:o,nav:h,leaves:u,gems:g,motes:v}}async function R2(i,e,t){const n=new e_,r=e.fromScene(n,.04);if(n.dispose(),i.environment=r.texture,i.environmentIntensity=.38,typeof window>"u"||typeof Image>"u")return;let s;try{if(s=await new jx().loadAsync("./assets/pbr/serene_sky_2k.hdr"),i.environment!==r.texture)return;s.mapping=Bo;const o=e.fromEquirectangular(s);i.environment=o.texture,i.environmentIntensity=.85,t.value=o.texture,r.dispose()}catch(o){console.warn("Keeping procedural valley lighting",o)}finally{s==null||s.dispose()}}function P2({scene:i,renderer:e,pmrem:t},n){const r=new Bn,s={value:0};r.name="Gardens Beneath Which Rivers Flow",i.add(r),i.background=new Le(15781040);const o=new Gf(16768689,1.08);o.position.set(-.54,.79,-.31);const a=new Gf(16769739,.59);a.position.set(.47,.22,1),i.add(o,a,new sm(15137791,11047558,1.48));const l=Ox(bu),c={fog:kn,sun:bu,light:l,shadow:".023,.064,.068",highlight:".428,.448,.349"};l.waterSky={value:null},R2(i,t,l.waterSky);const{site:f,nav:h,leaves:p,gems:u,motes:g}=C2(r,c,s,n);l.bake(f,e);const v=Fx(i,f,[p,u]),m=u.count,d=p.count;return{getGroundY:gh,free:h.free,constrain:h.constrain,update(M){s.value=M},bankDistance({x:M,z:b}){let x=ac(Math.max(0,dt(M)-7),b-Xt);for(let y=0;y<4;y++){const S=en(y,b);x=Math.min(x,dt(M-S.x)-S.w,dt(M-S.branch)-S.width)}return Math.max(0,x)},setQuality(M){v(M),u.count=M?m:Math.floor(m*.37),p.count=M?d:Math.floor(d*.68),g.geometry.setDrawRange(0,M?1/0:850)}}}const cn=i=>document.getElementById(i),eo=window.matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;document.documentElement.classList.toggle("is-mobile",eo);const Vi=bx(cn("app"),eo),{renderer:Rh,camera:Bi,timer:Hr}=Vi,Ph=Ex(eo),$r=P2(Vi,eo),lr=Tx(Bi,Rh.domElement,$r.constrain),Tn=cn("drawer"),lc=["first","second","third"].map(cn);let al=1,to=!1,Rs=null;Bi.position.set(0,1.75,85);lr.setPose(Bi.position,0,.14);Vi.updateProjection();const cc=cn("lens");let ms=!0;function Lh(){ms=!ms,Vi.setBodycam(ms),cc.setAttribute("aria-pressed",String(ms)),cc.textContent=ms?"Lens: Bodycam":"Lens: Clean"}cc.onclick=Lh;function Vc(){return!to||Tn.open?!1:(Rs=null,!0)}if(eo){lr.enableTouch(cn("mobile-joy"),Vc);const i=cn("quality");i.onclick=()=>{const e=i.getAttribute("aria-pressed")!=="true";Vi.setQuality(e),$r.setQuality(e),i.setAttribute("aria-pressed",String(e)),i.textContent=e?"HQ":"Lite"},cn("sources").textContent="Sources"}function Ih(i){!to||Tn.open||(lr.reset(),Rs=Cx(Bi,lr,$r,y2[i-1]))}function Dh(){lr.reset(),Tn.open?Tn.close():Tn.showModal()}cn("sources").onclick=cn("close").onclick=Dh;Tn.onclick=i=>{i.clientX<Tn.getBoundingClientRect().left&&Tn.close()};Tn.onclose=lr.reset;lc.forEach((i,e)=>{i.onclick=()=>Ih(e+1)});Rh.domElement.addEventListener("mousedown",Vc);window.addEventListener("keydown",i=>{if(!(!to||i.metaKey||i.altKey||i.ctrlKey||i.repeat)){if(/^(Key[WASD]|Arrow)/.test(i.code)&&Vc(),i.code==="KeyC"&&!Tn.open&&Lh(),i.code==="KeyH"&&!Tn.open){const e=cn("interface");e.inert=e.classList.toggle("hud-hidden")}i.code==="KeyI"&&Dh(),/^[123]$/.test(i.key)&&Ih(Number(i.key))}});function Nh(i){requestAnimationFrame(Nh),Hr.update(i);const e=Math.max(0,Math.min(Hr.getDelta(),.075));if(to&&!Tn.open){Rs?Rs(e)&&(Rs=null):lr.update(e,$r.getGroundY);const t=Ix(Bi.position.z);t!==al&&(lc[al-1].removeAttribute("aria-current"),lc[t-1].setAttribute("aria-current","location"),al=t),Ph.update(Bi.position,$r.bankDistance(Bi.position),Bi.rotation.y)}$r.update(Hr.getElapsed()),Vi.updateOptics(Hr.getElapsed()),Vi.render()}Vi.warmup().then(()=>{Hr.connect(document),Hr.reset(),requestAnimationFrame(Nh),cn("enter-btn").disabled=!1});cn("enter-btn").onclick=()=>{to=!0;const i=cn("overlay");i.inert=!0,i.classList.add("hidden"),setTimeout(()=>i.remove(),550),cn("interface").hidden=!1,Ph.onEnter()};
