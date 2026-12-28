(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var pr=`attached`,fu=1e3,pu=1001,Cu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2201,lt=2202,ut=2300,P=2301,dt=2302,ft=2303,pt=2400,F=2401,mt=2402,I=2500,ht=2501,gt=3200,_t=3201,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=2e3;function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,L(...e))}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:z,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new V,xn=new yn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new H,Cn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Et(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new V,cr=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pu,i=pu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fu:e.x-=Math.floor(e.x);break;case pu:e.x=e.x<0?0:1;break;case Cu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fu:e.y-=Math.floor(e.y);break;case pu:e.y=e.y<0?0:1;break;case Cu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new V,hr=new U,gr=new V(0,0,0),_r=new V(1,1,1),vr=new V,yr=new V,br=new V,xr=new U,Sr=new yn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new V,ei=new yn,ti=new U,ni=new V,ri=new V,ii=new V,ai=new yn,oi=new V(1,0,0),si=new V(0,1,0),ci=new V(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=!0,mi=!0,hi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Cr,r=new yn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=pi,this.matrixWorldAutoUpdate=mi,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi=e}};hi.DEFAULT_UP=new V(0,1,0);var gi=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_i={type:`move`},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_i)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bi={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=fn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Si(i,r,e+1/3),this.g=Si(i,r,e),this.b=Si(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=yi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Tn.workingToColorSpace(Ci.copy(this),e),Math.round(z(Ci.r*255,0,255))*65536+Math.round(z(Ci.g*255,0,255))*256+Math.round(z(Ci.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=vt){Tn.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(xi),bi.s===0&&(bi.h=xi.h),xi.s===0&&(xi.h=bi.h);let n=pn(bi.h,xi.h,t),r=pn(bi.s,xi.s,t),i=pn(bi.l,xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new W;W.NAMES=yi;var wi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new V,ca=new V,la=new lr,ua=new lr,da=new lr,fa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new V,new V,new V,new V,new V,new V,new V,new V],ha=new V,ga=new pa,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=new V,Ea=new V,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new V,ro=new B,io=0,ao=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new pa,lo=new V,uo=new V,fo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new U,ho=new hi,go=new V,_o=new pa,vo=new pa,yo=new V,bo=new V,xo=new V,So=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ct,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new V,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},es=new V,ts=new V,ns=new H,rs=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new V,ss=new V,cs=new V,ls=new V,us=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new U,ps=new us,ms=new fo,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new B,Cs=new B,ws=new B,Ts=new lr,Es=new lr,ec=new V,tc=new V,nc=class extends hi{constructor(e=new So,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,gs,_s,vs,ec);if(u){let t=new V;fa.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new B().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new B().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new V().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};fa.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ic=new lr,ac=new lr,oc=new lr,sc=new lr,cc=new lr,lc=new V,uc=new fo,dc=new U,fc=new us,pc=class extends nc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=pr,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(r),e.ray.intersectsSphere(uc)!==!1&&(dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc),this.boundingBox===null||fc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(cc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,cc),n.x=cc.x,n.y=cc.y,n.z=cc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ac.fromBufferAttribute(r.attributes.skinIndex,e),oc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ic.copy(t),t.set(0,0,0,0)):(ic.set(t.x,t.y,t.z,1),t.set(0,0,0)),ic.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=oc.getComponent(e);if(r!==0){let i=ac.getComponent(e);sc.copy(ic).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(sc,r)}}return t.isVector4&&(t.w=ic.w),t.applyMatrix4(this.bindMatrixInverse)}},mc=class extends hi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hc=class extends cr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=new U,_c=new U,vc=class e{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_c;gc.multiplyMatrices(i,t[r]),gc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new mc),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bc=new U,xc=new U,Sc=[],Cc=new pa,wc=new U,Tc=new nc,Ec=new fo,el=class extends nc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Cc.copy(e.boundingBox).applyMatrix4(bc),this.boundingBox.union(Cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Ec.copy(e.boundingSphere).applyMatrix4(bc),this.boundingSphere.union(Ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tc.geometry=this.geometry,Tc.material=this.material,Tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(n),e.ray.intersectsSphere(Ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bc),xc.multiplyMatrices(n,bc),Tc.matrixWorld=xc,Tc.raycast(e,Sc);for(let e=0,n=Sc.length;e<n;e++){let n=Sc[e];n.instanceId=i,n.object=this,t.push(n)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tl=new fo,nl=new B(.5,.5),rl=new V,il=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=new U,ol=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new il),n[e].setFromProjectionMatrix(al,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new il),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sl=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new V,ll=new V,ul=new U,dl=new us,fl=new fo,pl=new V,ml=new V,hl=class extends hi{constructor(e=new So,t=new sl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cl.fromBufferAttribute(t,e-1),ll.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cl.distanceTo(ll);e.setAttribute(`lineDistance`,new G(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gl(this,e,dl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gl(this,e,dl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gl(this,e,dl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gl(this,e,dl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cl.fromBufferAttribute(s,i),ll.fromBufferAttribute(s,a),n.distanceSqToSegment(cl,ll,pl,ml)>r)return;pl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _l=new V,vl=new V,yl=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_l.distanceTo(vl);e.setAttribute(`lineDistance`,new G(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bl=class extends hl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new U,Cl=new us,wl=new fo,Tl=new V,El=class extends hi{constructor(e=new So,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new V;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends cr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ru=class extends cr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends ru{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},au=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ou=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},su=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cu=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new V,hu=new V,gu=new n,_u=new n,vu=new n,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hu.subVectors(n[0],n[1]).add(n[0]),s=hu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_u.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_u.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gu.calc(o),_u.calc(o),vu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var r=class extends uu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends uu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y),Su(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends uu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends uu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends uu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends uu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y),xu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:yu,CubicBezierCurve:r,CubicBezierCurve3:wu,EllipseCurve:du,LineCurve:Tu,LineCurve3:Eu,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bu(a,o.x,s.x,c.x,l.x),bu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}}}),rd=class e extends lu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},id=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},od=class e extends So{constructor(e=new td(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new nd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ld(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ld(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cd(e){let t={};for(let n=0;n<e.length;n++){let r=sd(e[n]);for(let e in r)t[e]=r[e]}return t}function ld(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ud(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var dd={clone:sd,merge:cd},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,md=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hd=class extends md{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gd=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_d=class extends gd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vd=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Sd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Cd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var wd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Td=class extends wd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case F:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case F:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ed=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ef=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tf=class extends wd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=af(n,t,g,y,r);i[p]=nf(x,o,_,b,m)}return i}};function nf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function af(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var of=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bd(t,this.TimeBufferType),this.values=bd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bd(e.times,Array),values:bd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Array),outTangents:bd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case P:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return P;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xd(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xd(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}of.prototype.ValueTypeName=``,of.prototype.TimeBufferType=Float32Array,of.prototype.ValueBufferType=Float32Array,of.prototype.DefaultInterpolation=P;var lf=class extends of{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`bool`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=ut,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`color`;var df=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`number`;var ff=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}};pf.prototype.ValueTypeName=`quaternion`,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends of{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`string`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=ut,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`vector`;var gf=class{constructor(e=``,t=-1,n=[],r=I){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(_f(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(of.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Sd(o);o=Cd(o,1,c),s=Cd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new df(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _f(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return df;case`vector`:case`vector2`:case`vector3`:case`vector4`:return hf;case`color`:return uf;case`quaternion`:return pf;case`bool`:case`boolean`:return lf;case`string`:return mf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Float32Array),outTangents:bd(e.settings.outTangents,Float32Array)}),n}var vf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(yf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!yf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function yf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xf=class{constructor(e){this.manager=e===void 0?bf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Sf={},Cf=class extends Error{constructor(e,t){super(e),this.response=t}},wf=class extends xf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=vf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Sf[e]!==void 0){Sf[e].push({onLoad:t,onProgress:n,onError:r});return}Sf[e]=[],Sf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Sf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Cf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{vf.add(`file:${e}`,t);let n=Sf[e];delete Sf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Sf[e];if(n===void 0)throw this.manager.itemError(e),t;delete Sf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Tf=new WeakMap,Ef=class extends xf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Tf.get(a);e===void 0&&(e=[],Tf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Et(`img`);function s(){l(),t&&t(this);let n=Tf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Tf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vf.remove(`image:${e}`);let n=Tf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Tf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ep=class extends xf{constructor(e){super(e)}load(e,t,n,r){let i=new cr,a=new Ef(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tp=class extends hi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},np=class extends tp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rp=new U,ip=new V,ap=new V,op=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sp=new V,cp=new yn,lp=new V,up=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sp,cp,lp),lp.x===1&&lp.y===1&&lp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sp,cp,lp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sp,cp,lp),lp.x===1&&lp.y===1&&lp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sp,cp,lp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dp=new V,fp=new B,pp=new B,mp=class extends up{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dp.x,dp.y).multiplyScalar(-e/dp.z),dp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dp.x,dp.y).multiplyScalar(-e/dp.z)}getViewSize(e,t){return this.getViewBounds(e,fp,pp),t.subVectors(pp,fp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hp=class extends op{constructor(){super(new mp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=un*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gp=class extends tp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new hp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_p=class extends op{constructor(){super(new mp(90,1,.5,500)),this.isPointLightShadow=!0}},vp=class extends tp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _p}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yp=class extends up{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bp=class extends op{constructor(){super(new yp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xp=class extends tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new bp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Cp=new WeakMap,wp=class extends xf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Cp.has(a)===!0?(r&&r(Cp.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return vf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Cp.set(s,t),vf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});vf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Tp=-90,Ep=1,em=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mp(Tp,Ep,e,t);r.layers=this.layers,this.add(r);let i=new mp(Tp,Ep,e,t);i.layers=this.layers,this.add(i);let a=new mp(Tp,Ep,e,t);a.layers=this.layers,this.add(a);let o=new mp(Tp,Ep,e,t);o.layers=this.layers,this.add(o);let s=new mp(Tp,Ep,e,t);s.layers=this.layers,this.add(s);let c=new mp(Tp,Ep,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tm=class extends mp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rm(){this._document.hidden===!1&&this.reset()}var im=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){yn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;yn.multiplyQuaternionsFlat(e,a,e,t,e,n),yn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},am=RegExp(`[\\[\\]\\.:\\/]`,`g`),om=`[^\\[\\]\\.:\\/]`,sm=`((?:WC+[\\/:])*)`.replace(`WC`,om),cm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,om),lm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,om),um=RegExp(`^`+sm+`([^\\[\\]:\\/]+)?`+cm+lm+`$`),dm=[`material`,`materials`,`bones`,`map`],fm=[`__proto__`,`constructor`,`prototype`],pm=class{constructor(e,t,n){let r=n||mm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(am,``)}static parseTrackName(e){let t=um.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(fm.includes(r)||fm.includes(n.objectIndex)||fm.includes(i)||fm.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mm.Composite=pm,mm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mm.prototype.GetterByBindingType=[mm.prototype._getValue_direct,mm.prototype._getValue_array,mm.prototype._getValue_arrayElement,mm.prototype._getValue_toArray],mm.prototype.SetterByBindingTypeAndVersioning=[[mm.prototype._setValue_direct,mm.prototype._setValue_direct_setNeedsUpdate,mm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mm.prototype._setValue_array,mm.prototype._setValue_array_setNeedsUpdate,mm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mm.prototype._setValue_arrayElement,mm.prototype._setValue_arrayElement_setNeedsUpdate,mm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mm.prototype._setValue_fromArray,mm.prototype._setValue_fromArray_setNeedsUpdate,mm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hm=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:pt,endingEnd:pt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ct,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case ht:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case I:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===lt;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=F,r.endingEnd=F):(r.endingStart=e?this.zeroSlopeAtStart?F:pt:mt,r.endingEnd=t?this.zeroSlopeAtEnd?F:pt:mt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},gm=new Float32Array(1),_m=class extends on{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new im(mm.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ed(new Float32Array(2),new Float32Array(2),1,gm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?gf.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?I:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new hm(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?gf.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vm=new U,ym=class{constructor(e,t,n=0,r=1/0){this.ray=new us(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,n=[]){return xm(e,this,n,t),n.sort(bm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xm(e[r],this,n,t);return n.sort(bm),n}};function bm(e,t){return e.distance-t.distance}function xm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Sm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),Cm=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),Sm.floatView[0]=e;let t=Sm.uint32View[0],n=t>>23&511;return Sm.baseTable[n]+((t&8388607)>>Sm.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return Sm.uint32View[0]=Sm.mantissaTable[Sm.offsetTable[t]+(e&1023)]+Sm.exponentTable[t],Sm.floatView[0]}(e)}};function wm(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Em(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var eh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},th=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ou(5,5,5),i=new md({name:`CubemapFromEquirect`,uniforms:sd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new em(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new em(1,10,null),this._boxMesh=new nc(new ou(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(e,t,n){return new th(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:yt,depthBuffer:n})}function ih(e,t,n){return new md({name:e,uniforms:t,vertexShader:eh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ah(e){return ih(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oh(e){return ih(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sh=256,ch=256,lh=512,uh=class{constructor(e){this._cubeMapGenerator=new nh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),sh),o=Math.min(2*a,ch),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ih(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),ch),lh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},dh={basic:{uniforms:cd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:eh.meshbasic_vert,fragmentShader:eh.meshbasic_frag},lambert:{uniforms:cd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:eh.meshlambert_vert,fragmentShader:eh.meshlambert_frag},phong:{uniforms:cd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:eh.meshphong_vert,fragmentShader:eh.meshphong_frag},standard:{uniforms:cd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:eh.meshphysical_vert,fragmentShader:eh.meshphysical_frag},toon:{uniforms:cd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:eh.meshtoon_vert,fragmentShader:eh.meshtoon_frag},matcap:{uniforms:cd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:eh.meshmatcap_vert,fragmentShader:eh.meshmatcap_frag},points:{uniforms:cd([K.points,K.fog]),vertexShader:eh.points_vert,fragmentShader:eh.points_frag},dashed:{uniforms:cd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:eh.linedashed_vert,fragmentShader:eh.linedashed_frag},depth:{uniforms:cd([K.common,K.displacementmap]),vertexShader:eh.depth_vert,fragmentShader:eh.depth_frag},normal:{uniforms:cd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:eh.meshnormal_vert,fragmentShader:eh.meshnormal_frag},sprite:{uniforms:cd([K.sprite,K.fog]),vertexShader:eh.sprite_vert,fragmentShader:eh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:eh.background_vert,fragmentShader:eh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:eh.backgroundCube_vert,fragmentShader:eh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:eh.cube_vert,fragmentShader:eh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:eh.equirect_vert,fragmentShader:eh.equirect_frag},distance:{uniforms:cd([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:eh.distance_vert,fragmentShader:eh.distance_frag},shadow:{uniforms:cd([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:eh.shadow_vert,fragmentShader:eh.shadow_frag}};dh.physical={uniforms:cd([dh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:eh.meshphysical_vert,fragmentShader:eh.meshphysical_frag};var fh={r:0,b:0,g:0},ph=new U,mh=new H;mh.set(-1,0,0,0,1,0,0,0,1);function hh(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new uh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fh,ud(e)),n.buffers.color.setClear(fh.r,fh.g,fh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new ou(1,1,1),new md({name:`BackgroundCubeMaterial`,uniforms:sd(dh.backgroundCube.uniforms),vertexShader:dh.backgroundCube.vertexShader,fragmentShader:dh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ph.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mh),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new id(2,2),new md({name:`BackgroundMaterial`,uniforms:sd(dh.background.uniforms),vertexShader:dh.background.vertexShader,fragmentShader:dh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _h(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bh=256,xh=3,Sh=20,Ch=256,wh=16,Th=3,Eh=new V,eg=new W,tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eg));let h=new em(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),n=Math.log2(e)-xh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ih(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`),this._integrationMaterial=ih(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Th)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ih(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ng(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new th(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ig(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ag(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function sg(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new fr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ug(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new yp(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ru(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dg=new cr,fg=new ru(1,1),pg=new iu(1),mg=new fr,hg=new e,gg=new tu,_g=[],vg=[],yg=new Float32Array(16),bg=new Float32Array(9),xg=new Float32Array(4);function Sg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_g[i];if(a===void 0&&(a=new Float32Array(i),_g[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tg(e,t){let n=vg[t];n===void 0&&(n=new Int32Array(t),vg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2fv(this.addr,t),wg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cg(n,t))return;e.uniform3fv(this.addr,t),wg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4fv(this.addr,t),wg(n,t)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;xg.set(r),e.uniformMatrix2fv(this.addr,!1,xg),wg(n,r)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;bg.set(r),e.uniformMatrix3fv(this.addr,!1,bg),wg(n,r)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;yg.set(r),e.uniformMatrix4fv(this.addr,!1,yg),wg(n,r)}}function o_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2iv(this.addr,t),wg(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3iv(this.addr,t),wg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4iv(this.addr,t),wg(n,t)}}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2uiv(this.addr,t),wg(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3uiv(this.addr,t),wg(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4uiv(this.addr,t),wg(n,t)}}function m_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg,n.setTexture2D(t||a,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hg,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg,n.setTextureCube(t||a,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mg,i)}function y_(e,t){e.uniform1fv(this.addr,t)}function b_(e,t){let n=Sg(t,this.size,2);e.uniform2fv(this.addr,n)}function x_(e,t){let n=Sg(t,this.size,3);e.uniform3fv(this.addr,n)}function S_(e,t){let n=Sg(t,this.size,4);e.uniform4fv(this.addr,n)}function C_(e,t){let n=Sg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w_(e,t){let n=Sg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T_(e,t){let n=Sg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function E_(e,t){e.uniform1iv(this.addr,t)}function e1(e,t){e.uniform2iv(this.addr,t)}function t1(e,t){e.uniform3iv(this.addr,t)}function n1(e,t){e.uniform4iv(this.addr,t)}function r1(e,t){e.uniform1uiv(this.addr,t)}function i1(e,t){e.uniform2uiv(this.addr,t)}function a1(e,t){e.uniform3uiv(this.addr,t)}function o1(e,t){e.uniform4uiv(this.addr,t)}function s1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hg,a[e])}function l1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mg,a[e])}var d1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}(t.type)}},f1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return y_;case 35664:return b_;case 35665:return x_;case 35666:return S_;case 35674:return C_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return r1;case 36294:return i1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}(t.type)}},p1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m1=/(\w+)(\])?(\[|\.)?/g;function h1(e,t){e.seq.push(t),e.map[t.id]=t}function g1(e,t,n){let r=e.name,i=r.length;for(m1.lastIndex=0;;){let a=m1.exec(r),o=m1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h1(n,l===void 0?new d1(s,e,t):new f1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p1(s),h1(n,e)),n=e}}}var _1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y1=37297,b1=0,x1=new H;function S1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w1=new V;function T1(e){return e!==``}function E1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function n0(e){return e.replace(t0,r0)}function r0(e,t){let n=eh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n0(n)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(e){return e.replace(i0,o0)}function o0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l0={302:`ENVMAP_MODE_REFRACTION`},u0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(g+=`
`)):(h=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T1).join(`
`),g=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:eh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C1[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,eh.colorspace_pars_fragment,function(e,t){let n=function(e){Tn._getMatrix(x1,Tn.workingColorSpace,e);let t=`mat3( ${x1.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(w1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w1.x.toFixed(4)}, ${w1.y.toFixed(4)}, ${w1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T1).join(`
`)),o=n0(o),o=E1(o,n),o=e0(o,n),s=n0(s),s=E1(s,n),s=e0(s,n),o=a0(o),s=a0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v1(i,i.VERTEX_SHADER,v),x=v1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S1(i,b,`vertex`),n=S1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f0=0,p0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m0(e),t.set(e,n)),n}},m0=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function h0(e,t,n,r,i,a){let o=new wr,s=new p0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dh[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dh[t];n=dd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_0),r.length>1&&r.sort(t||v0),i.length>1&&i.sort(t||v0)}}}function b0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y0,e.set(t,[i])):n>=r.length?(i=new y0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var S0=0;function C0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w0(e){let t=new x0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T0(e){let t=new w0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T0(e),t.set(n,[a])):r>=i.length?(a=new T0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],iv=new U,av=new V,ov=new V;function sv(e,t,n){let r=new il,a=new B,o=new B,c=new lr,l=new vd,u=new yd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new md({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ru(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new th(a.x),p.map.depthTexture=new iu(a.x,h)):(p.map=new dr(a.x,a.y),p.map.depthTexture=new ru(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),av.setFromMatrixPosition(d.matrixWorld),e.position.copy(av),ov.copy(e.position),ov.add(nv[t]),e.up.copy(rv[t]),e.lookAt(ov),e.updateMatrixWorld(),n.makeTranslation(-av.x,-av.y,-av.z),iv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(iv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cv(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new lr().fromArray(ne),N=new lr().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function lv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):Et(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:Tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Tn.getPrimaries(Tn.workingColorSpace),r=i.colorSpace===``?null:Tn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[fu]:e.REPEAT,[pu]:e.CLAMP_TO_EDGE,[Cu]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=i.colorSpace===``?null:Tn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=wm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=wm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function uv(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,pv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new md({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new id(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mv=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new pv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new mp;A.viewport=new lr;let te=new mp;te.viewport=new lr;let j=[A,te],M=new tm,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ru(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new Tm;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new mp,o.layers.enable(n),o.viewport=new lr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new au,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},hv=new U,gv=new H;gv.set(-1,0,0,0,1,0,0,0,1);function _v(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ud(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function vv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bv=null,xv=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=vt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new lr,ge=new lr,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new lr(0,0,be,xe),Ee=new lr(0,0,be,xe),et=!1,tt=new il,nt=new ol,rt=!1,it=!1,at=new U,ot=new V,st=new lr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,ht,gt,_t,yt,bt,xt,St,Ct,wt,en,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function dn(){ft=new rg(P),ft.init(),cn=new uv(P,ft),pt=new vh(P,ft,e,cn),F=new cv(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new og(P),I=new g0,ht=new lv(P,ft,F,I,pt,cn,mt),gt=new ng(N),_t=new Em(P),ln=new gh(P,_t),yt=new ig(P,_t,mt,ln),bt=new cg(P,yt,_t,ln,mt),an=new sg(P,pt,ht),en=new yh(I),xt=new h0(N,gt,ft,pt,ln,en),St=new _v(N,I),Ct=new b0,wt=new E0(ft),rn=new hh(N,gt,F,bt,S,c),nn=new sv(N,bt,pt),un=new vv(P,mt,pt,F),on=new _h(P,ft,mt),sn=new ag(P,ft,mt),mt.programs=xt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Ct,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new ug(C,t.width,t.height,o,r,i));let z=new mv(N,P);function fn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){tn(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function gn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){z.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ie!==null&&ie.dispose(),rn.dispose(),Ct.dispose(),wt.dispose(),ht.dispose(),I.dispose(),gt.dispose(),bt.dispose(),yt.dispose(),ln.dispose(),un.dispose(),xt.dispose(),z.dispose(),z.removeEventListener(`sessionstart`,vn),z.removeEventListener(`sessionend`,B),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Tn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,ht),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,ht));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(bv===null&&(bv=new hc(yv,16,16,k,_),bv.name=`DFG_LUT`,bv.minFilter=s,bv.magFilter=s,bv.wrapS=pu,bv.wrapT=pu,bv.generateMipmaps=!1,bv.needsUpdate=!0),bv)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&St.refreshFogUniforms(A,a),St.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}_1.upload(P,er(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_1.upload(P,er(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=_t.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=wt.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=en.init(this.clippingPlanes,it))===!0&&en.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){yn.stop()}function B(){yn.start()}let yn=new Tm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function H(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&en.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=xt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,z.setAnimationLoop(e),e===null?yn.stop():yn.start()},z.addEventListener(`sessionstart`,vn),z.addEventListener(`sessionend`,B),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=z.enabled===!0&&z.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(t),t=z.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=wt.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,Tt,t.reversedDepth),it=this.localClippingEnabled,rt=en.init(this.clippingPlanes,it),j=Ct.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)H(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&H(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(ht.updateMultisampleRenderTarget(fe),ht.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),rt===!0&&en.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}};function Sv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Cv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Cv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Cv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function wv(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Tv=new Map;function Ev(e){let t=new So,n=e.geometry,r=e.material,i=n.attributes.position.count,a=new Float32Array(i*3),o=n.attributes.uv,s=r.vertexColors?n.attributes.color:null,c=new W,l=null,u=0,d=0,f=r.map?.image;if(f&&o){u=Math.min(256,f.width),d=Math.min(256,f.height);let e=document.createElement(`canvas`);e.width=u,e.height=d;let t=e.getContext(`2d`,{willReadFrequently:!0});t.drawImage(f,0,0,u,d),l=t.getImageData(0,0,u,d).data}for(let e=0;e<i;e++){if(c.setRGB(1,1,1),l){let t=o.getX(e),n=o.getY(e),r=Math.min(u-1,Math.floor((t-Math.floor(t))*u)),i=(Math.min(d-1,Math.floor((n-Math.floor(n))*d))*u+r)*4;c.setRGB(l[i]/255,l[i+1]/255,l[i+2]/255,vt)}a[e*3]=c.r*r.color.r*(s?s.getX(e):1),a[e*3+1]=c.g*r.color.g*(s?s.getY(e):1),a[e*3+2]=c.b*r.color.b*(s?s.getZ(e):1)}for(let e of[`position`,`normal`,`skinIndex`,`skinWeight`])t.setAttribute(e,n.attributes[e]);return t.setAttribute(`color`,new ao(a,3)),n.index&&t.setIndex(n.index),t}function ey(e,t,n){let r=[];if(t.traverse(e=>{e.isSkinnedMesh&&r.push(e)}),r.length<2)return()=>{};let i=r[0];for(let e of r)e.skeleton=i.skeleton;let a=Tv.get(e);a||(a=function(e,t){e.computeBoundingBox();let n=e.boundingBox,r=n.getSize(new V),i=Math.max(r.x,r.y,r.z)/t,a=e.attributes.position,o=e.attributes.normal,s=new Map,c=new Uint32Array(a.count);for(let e=0;e<a.count;e++){let t=[a.getX(e)-n.min.x,a.getY(e)-n.min.y,a.getZ(e)-n.min.z].map(e=>Math.round(e/i)).join()+(o.getX(e)>0?`a`:`b`)+(o.getY(e)>0?`a`:`b`),r=s.get(t);r===void 0?(s.set(t,e),c[e]=e):c[e]=r}let l=e.index,u=[],d=new Set;for(let e=0;e<l.count;e+=3){let[t,n,r]=[c[l.getX(e)],c[l.getX(e+1)],c[l.getX(e+2)]];if(t===n||n===r||t===r)continue;let i=[t,n,r].sort((e,t)=>e-t).join();d.has(i)||(d.add(i),u.push(t,n,r))}return e.setIndex(u),e}(Sv(r.map(Ev)),e===`hen`||e===`rooster`?34:52),Tv.set(e,a));let o=new gd({vertexColors:!0,roughness:.62,side:2});n&&o.color.copy(n);let s=new pc(a,o);s.name=`far`,s.bind(i.skeleton,i.bindMatrix),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.parent.add(s);let c=[...r].sort((e,t)=>(t.geometry.index?.count??0)-(e.geometry.index?.count??0)).slice(0,2),l=null;return e=>{if(e!==l){l=e,s.visible=!e;for(let t of r)t.visible=e,t.castShadow=c.includes(t)}}}var ty={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ny=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ry=new yp(-1,1,1,-1,0,1),iy=new class extends So{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},ay=class{constructor(e){this._mesh=new nc(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ry)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},oy=class extends ny{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof md?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dd.clone(e.uniforms),this.material=new md({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ay(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},sy=class extends ny{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},cy=class extends ny{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ly=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new dr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oy(ty),this.copyPass.material.blending=0,this.timer=new nm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}sy!==void 0&&(r instanceof sy?n=!0:r instanceof cy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},uy=class extends ny{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},dy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},fy=class e extends ny{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new dr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new dr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=dy;this.highPassUniforms=dd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new md({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dd.clone(ty.uniforms),this.blendMaterial=new md({uniforms:this.copyUniforms,vertexShader:ty.vertexShader,fragmentShader:ty.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new ds,this._fsQuad=new ay(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new md({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new md({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fy.BlurDirectionX=new B(1,0),fy.BlurDirectionY=new B(0,1);var py={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},my=class extends ny{constructor(){super(),this.isOutputPass=!0,this.uniforms=dd.clone(py.uniforms),this.material=new hd({name:py.name,uniforms:this.uniforms,vertexShader:py.vertexShader,fragmentShader:py.fragmentShader}),this._fsQuad=new ay(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function hy(e){let t=new Map,n=new Map,r=e.clone();return gy(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function gy(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)gy(e.children[r],t.children[r],n)}var _y=class extends xf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wy(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new c2(e)}),this.register(function(e){return new l2(e)}),this.register(function(e){return new u2(e)}),this.register(function(e){return new t2(e)}),this.register(function(e){return new n2(e)}),this.register(function(e){return new r2(e)}),this.register(function(e){return new i2(e)}),this.register(function(e){return new Cy(e)}),this.register(function(e){return new a2(e)}),this.register(function(e){return new e2(e)}),this.register(function(e){return new s2(e)}),this.register(function(e){return new o2(e)}),this.register(function(e){return new xy(e)}),this.register(function(e){return new d2(e,by.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new d2(e,by.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new f2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Sp.extractUrlBase(e);a=Sp.resolveURL(t,this.path)}else a=Sp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new wf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===p2){try{a[by.KHR_BINARY_GLTF]=new g2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[by.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new p4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case by.KHR_MATERIALS_UNLIT:a[t]=new Sy;break;case by.KHR_DRACO_MESH_COMPRESSION:a[t]=new _2(i,this.dracoLoader);break;case by.KHR_TEXTURE_TRANSFORM:a[t]=new v2;break;case by.KHR_MESH_QUANTIZATION:a[t]=new y2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function vy(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function yy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var by={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},xy=class{constructor(e){this.parser=e,this.name=by.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],yt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new xp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new vp(s),o.distance=c;break;case`spot`:o=new gp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),s4(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Sy=class{constructor(){this.name=by.KHR_MATERIALS_UNLIT}getMaterialType(){return ds}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],yt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,vt))}return Promise.all(r)}},Cy=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wy=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},Ty=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Ey=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},e2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},t2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_SHEEN}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],yt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},n2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},r2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_VOLUME}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],yt),Promise.all(r)}},i2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_IOR}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},a2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],yt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,vt)),Promise.all(r)}},o2=class{constructor(e){this.parser=e,this.name=by.EXT_MATERIALS_BUMP}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},s2=class{constructor(e){this.parser=e,this.name=by.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:_d}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},c2=class{constructor(e){this.parser=e,this.name=by.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},l2=class{constructor(e){this.parser=e,this.name=by.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},u2=class{constructor(e){this.parser=e,this.name=by.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},d2=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},f2=class{constructor(e){this.name=by.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==C2.TRIANGLES&&e.mode!==C2.TRIANGLE_STRIP&&e.mode!==C2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new V,a=new yn,s=new V(1,1,1),c=new el(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new yc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new So,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new yc(t.array,t.itemSize,t.normalized))}hi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},p2=`glTF`,m2=12,h2={JSON:0x4e4f534a,BIN:5130562},g2=class{constructor(e){this.name=by.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,m2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==p2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-m2,i=new DataView(e,m2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===h2.JSON){let r=new Uint8Array(e,m2+a,t);this.content=n.decode(r)}else if(r===h2.BIN){let n=m2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},_2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=by.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=t4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=t4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=w2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,yt,n)})})}},v2=class{constructor(){this.name=by.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},y2=class{constructor(){this.name=by.KHR_MESH_QUANTIZATION}},b2=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},x2=new yn,S2=class extends b2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return x2.fromArray(i).normalize().toArray(i),i}},C2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},w2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},T2={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},E2={33071:pu,33648:Cu,10497:fu},e4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},t4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},n4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},r4={CUBICSPLINE:void 0,LINEAR:P,STEP:ut},i4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function a4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new gd({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function o4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function s4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function c4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function l4(e){let t,n=e.extensions&&e.extensions[by.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+u4(n.attributes):e.indices+`:`+u4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+u4(e.targets[n]);return t}function u4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function d4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var f4=new U,p4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ep(this.options.manager):new wp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return o4(i,a,r),s4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[by.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Sp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=e4[r.type],t=w2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=e4[r.type],o=w2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Co(f,u/s),t.cache.add(n,c)),p=new Eo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=e4.SCALAR,n=w2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=T2[n.magFilter]||1006,t.minFilter=T2[n.minFilter]||1008,t.wrapS=E2[n.wrapS]||1e3,t.wrapT=E2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new cr(e);t.needsUpdate=!0,n(t)}),t.load(Sp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),s4(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[by.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[by.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[by.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new sl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return gd}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[by.KHR_MATERIALS_UNLIT]){let e=r[by.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],yt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,vt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||i4.OPAQUE;if(l===i4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===i4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ds){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],yt)}return i.emissiveTexture!==void 0&&a!==ds&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,vt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),s4(n,i),t.associations.set(n,{materials:e}),i.extensions&&o4(r,n,i),n})}createUniqueName(e){let t=mm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[by.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return m4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=l4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[by.KHR_DRACO_MESH_COMPRESSION]?i(o):m4(new So,o,t),o.mode===C2.TRIANGLE_STRIP?e=e.then(e=>wv(e,1)):o.mode===C2.TRIANGLE_FAN&&(e=e.then(e=>wv(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?a4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===C2.TRIANGLES||u.mode===C2.TRIANGLE_STRIP||u.mode===C2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new pc(l,f):new nc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===C2.LINES)d=new yl(l,f);else if(u.mode===C2.LINE_STRIP)d=new hl(l,f);else if(u.mode===C2.LINE_LOOP)d=new bl(l,f);else if(u.mode===C2.POINTS)d=new El(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&c4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),s4(d,i),u.extensions&&o4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&o4(r,c[0],i),c[0];let l=new gi;i.extensions&&o4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new mp(vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new yp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),s4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new U;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new vc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new gf(i,void 0,l);return s4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,f4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new mc:t.length>1?new gi:t.length===1?t[0]:new hi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),s4(o,i),i.extensions&&o4(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new gi;n.name&&(i.name=r.createUniqueName(n.name)),s4(i,n),n.extensions&&o4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(hy(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof as||e instanceof cr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(n4[i.path]===n4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),n4[i.path]){case n4.weights:c=df;break;case n4.rotation:c=pf;break;case n4.translation:case n4.scale:c=hf;break;default:c=n.itemSize===1?df:hf}let u=r.interpolation===void 0?P:r4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+n4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=d4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof pf?S2:b2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=t4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Tn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tn.workingColorSpace}" not supported.`),s4(e,t),function(e,t,n){let r=t.attributes,i=new pa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=d4(w2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=d4(w2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new fo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var h4={tTurf:{value:null},tTurfN:{value:null},tDirt:{value:null},tDirtN:{value:null},tCob:{value:null},tCobN:{value:null},tRock:{value:null},tRockN:{value:null},uDet:{value:null}};async function g4(e,t){let n=await fetch(e);if(!n.ok)throw Error(`missing picture ${e}`);let r=await createImageBitmap(await n.blob(),{colorSpaceConversion:`none`}),i=document.createElement(`canvas`);i.width=Math.round(r.width*t),i.height=Math.round(r.height*t);let a=i.getContext(`2d`,{willReadFrequently:!0});return a.imageSmoothingQuality=`high`,a.drawImage(r,0,0,i.width,i.height),r.close(),{c:i,g:a,w:i.width,h:i.height}}var _4=(e,t)=>(e.wrapS=e.wrapT=fu,e.generateMipmaps=!0,e.minFilter=l,e.magFilter=s,e.anisotropy=t,e.needsUpdate=!0,e),v4=null;function y4(e){let t=e.split(`@`)[0];return t.endsWith(`_paint`)?0:t.endsWith(`hair`)?5:t===`lionwhite`?7:t===`nightplate`?4:t===`ivory`||t===`bone`||/glow|window|skin|lips|ceramic|pearl|glass|ice|water|eye|marble|jade$|paper|belly|membrane|shell|toad/.test(t)?7:/stone|rock|mortar|slate|obsidian|plaster|snow|tile/.test(t)?1:/moss|leaf|lawn|hair|fur|mane|shaggy|thatch|straw|wheat|blond|feather|griff|wolf|shadow|lion|bamboo|rice/.test(t)?5:/wood|bark|bone|horn|ivory/.test(t)?2:/steel|mail|gold|iron|brass|copper|bronze|silver|metal|ore/.test(t)?4:/leather|tan|hide|bay|grey|chitin|carapace|rubber|sinew/.test(t)?6:/team|accent|cream|linen|black|white|cloth|night|suit|orange/.test(t)?/lacquer/.test(t)?0:3:0}var b4=/^(lava_|deep)?rock|^moss|^snow|^ice/;async function x4(e){let t=new Uint8Array(await e.arrayBuffer());return t[0]!==31||t[1]!==139?t.buffer:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}function S4(e,t,n,r){let i=n.length,a=t=>(Math.round(e[t*3]*400)+32768)*4294967296+(Math.round(e[t*3+1]*400)+32768)*65536+Math.round(e[t*3+2]*400)+32768,o=new Map;for(let t=0;t<r.length;t+=3){let i=r[t],s=r[t+1],c=r[t+2];if(!n[i])continue;let l=e[s*3]-e[i*3],u=e[s*3+1]-e[i*3+1],d=e[s*3+2]-e[i*3+2],f=e[c*3]-e[i*3],p=e[c*3+1]-e[i*3+1],m=e[c*3+2]-e[i*3+2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f;for(let e of[i,s,c]){let t=a(e),n=o.get(t);n?(n[0]+=h,n[1]+=g,n[2]+=_):o.set(t,[h,g,_])}}for(let e=0;e<i;e++)if(n[e]){let n=o.get(a(e));if(!n)continue;let r=Math.hypot(...n);if(r<1e-9||(n[0]*t[e*4]+n[1]*t[e*4+1]+n[2]*t[e*4+2])/r/127<.1)continue;for(let i=0;i<3;i++)t[e*4+i]=Math.round(n[i]/r*127)}}function C4(e,t,n){let r=t.length,i=new Int8Array(r*4),a=new Int32Array(r),o=new Map,s=e=>{for(;a[e]!==e;)a[e]=a[a[e]],e=a[e];return e};for(let n=0;n<r;n++){if(a[n]=n,t[n]!==2&&t[n]!==5)continue;let r=(Math.round(e[n*3]*500)+32768)*4294967296+(Math.round(e[n*3+1]*500)+32768)*65536+Math.round(e[n*3+2]*500)+32768+t[n]*1e15,i=o.get(r);i===void 0?o.set(r,n):a[n]=i}for(let e=0;e<n.length;e+=3){let r=n[e];if(t[r]!==2&&t[r]!==5)continue;let i=s(r);a[s(n[e+1])]=i,a[s(n[e+2])]=i}let c=new Map;for(let n=0;n<r;n++)if(t[n]===2||t[n]===5){let t=s(n),r=c.get(t);r||c.set(t,r=new Float64Array(10));let i=e[n*3],a=e[n*3+1],o=e[n*3+2];r[0]++,r[1]+=i,r[2]+=a,r[3]+=o,r[4]+=i*i,r[5]+=a*a,r[6]+=o*o,r[7]+=i*a,r[8]+=i*o,r[9]+=a*o}let l=new Map;for(let[e,n]of c){let r=1/n[0],i=n[1]*r,a=n[2]*r,o=n[3]*r,s=n[4]*r-i*i,c=n[5]*r-a*a,u=n[6]*r-o*o,d=n[7]*r-i*a,f=n[8]*r-i*o,p=n[9]*r-a*o,m=[.31,.9,.27];for(let e=0;e<12;e++){let e=[s*m[0]+d*m[1]+f*m[2],d*m[0]+c*m[1]+p*m[2],f*m[0]+p*m[1]+u*m[2]],t=Math.hypot(...e)||1;m=[e[0]/t,e[1]/t,e[2]/t]}let h=s*m[0]*m[0]+c*m[1]*m[1]+u*m[2]*m[2]+2*(d*m[0]*m[1]+f*m[0]*m[2]+p*m[1]*m[2]);t[e]===5&&h<1.8*(s+c+u-h)&&(m=[.06,.99,.1]);let g=76+e*37%50;l.set(e,[m[0]*g,m[1]*g,m[2]*g])}for(let e=0;e<r;e++){let n=l.get(t[e]===2||t[e]===5?s(e):-1);n?(i[e*4]=n[0],i[e*4+1]=n[1],i[e*4+2]=n[2]):i[e*4+1]=100,i[e*4+3]=t[e]}return i}var w4=2.6;function T4(e,t){let n=Array.from(t.q),r=Array.from(t.nr),i=[],a=[],o=t=>e.lo[0]+n[t*4]/65535*e.ext[0],s=new Map,c=(e,t,i)=>{let a=e<t?`${e},${t},${i}`:`${t},${e},${i}`,c=s.get(a);if(c!==void 0)return c;let l=o(e),u=(i-l)/(o(t)-l),d=n.length/4;for(let i=0;i<4;i++)n.push(Math.round(n[e*4+i]+(n[t*4+i]-n[e*4+i])*u)),r.push(i<3?Math.round(r[e*4+i]+(r[t*4+i]-r[e*4+i])*u):r[e*4+i]);return s.set(a,d),d};for(let[n,r,s,l]of e.groups){let e=i.length;for(let e=s;e<s+l;e+=3){let n=[t.idx[e],t.idx[e+1],t.idx[e+2]];for(let e of[-1,1]){let t=e*w4,r=n=>(o(n)-t)*e>=0,a=[];for(let e=0;e<3;e++){let i=n[e],o=n[(e+1)%3],s=r(i);s&&a.push(i),s!==r(o)&&a.push(c(i,o,t))}for(let e=2;e<a.length;e++)i.push(a[0],a[e-1],a[e])}}a.push([n,r,e,i.length-e])}e.groups=a,e.nv=n.length/4,e.ni=i.length,e.wide=e.nv>65535,t.q=new Uint16Array(n),t.nr=new Int8Array(r),t.idx=e.wide?new Uint32Array(i):new Uint16Array(i)}var E4=e=>{let t=Math.abs(e);return Math.sign(e)*(t<.7?t*1.2:t<1.78?.84+(t-.7)*2.1:3.108+(t-1.78)*1.06)};function e3(e,t){let n=e.nv,r=new Float32Array(n),i=E4(e.lo[0]),a=E4(e.lo[0]+e.ext[0]),o=Math.max(1e-6,a-i);for(let i=0;i<n;i++)r[i]=E4(e.lo[0]+t[i*4]/65535*e.ext[0]);let s=t.slice();for(let e=0;e<n;e++)s[e*4]=Math.max(0,Math.min(65535,Math.round((r[e]-i)/o*65535)));return e.lo=[i,e.lo[1],e.lo[2]],e.ext=[o,e.ext[1],e.ext[2]],s}async function t3(e,t=!1){let n=await fetch(e);if(!n.ok||n.headers.get(`content-type`)?.includes(`text/html`))throw Error(`missing model ${e}`);let r=await x4(n),i=new DataView(r).getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,i))),o=8+i,s=e.includes(`/wall.kd`),c=new Map,l=new Map,u=new Map;for(let e of a.meshes){let n={q:new Uint16Array(r,o+e.pos,e.nv*4),nr:new Int8Array(r,o+e.nrm,e.nv*4),idx:e.wide?new Uint32Array(r,o+e.idx,e.ni):new Uint16Array(r,o+e.idx,e.ni)};s&&/^wall(\|lod)?$/.test(e.name)&&T4(e,n),t&&(n.q=e3(e,n.q));let i=e.nv,{q:u,nr:d}=n,f=new Float32Array(i*3),p=new Uint8Array(i*4),m=new Uint8Array(i*4),h=new Uint8Array(i),g=a.mats.map(e=>{let t=y4(e[0]);return t!==3||a.tex!==void 0?t:+!!/^team|^accent/.test(e[0])}),_=a.mats.map(e=>e[0].startsWith(`mortar`)),v=a.mats.map(e=>[...(e[6]>0&&(e[0].length<=7||/_(wood|paint)$/.test(e[0]))?[1,1,1]:[e[1],e[2],e[3]]).map(t=>e[0].startsWith(`mortar`)?t*1.5:t).map(e=>Math.round(Math.sqrt(Math.min(1,e))*255)),e[4]*255,e[5]*255,e[6]===2?255:e[6]===1?128:0,e[7]*255]);for(let t=0;t<i;t++){for(let n=0;n<3;n++)f[t*3+n]=e.lo[n]+u[t*4+n]/65535*e.ext[n];let n=v[d[t*4+3]&255];d[t*4]||d[t*4+1]||d[t*4+2]||(d[t*4+1]=127),p[t*4]=n[0],p[t*4+1]=n[1],p[t*4+2]=n[2],p[t*4+3]=_[d[t*4+3]&255]?Math.max(150,72+u[t*4+3]*.64):Math.min(255,72+u[t*4+3]*.64),m[t*4]=n[3],m[t*4+1]=n[4],m[t*4+2]=n[5],m[t*4+3]=n[6],h[t]=g[d[t*4+3]&255]}let y={position:new ao(f,3),normal:new ao(d,4,!0),aCol:new ao(p,4,!0),aMat:new ao(m,4,!0)};if(e.bone!==void 0&&e.wgt!==void 0){y.aBone=new ao(new Uint8Array(r,o+e.bone,i*4),4);let t=new Uint8Array(r,o+e.wgt,i*4);for(let e=0;e<t.length;e+=4)t[e]+=255-t[e]-t[e+1]-t[e+2]-t[e+3];y.aWeight=new ao(t,4,!0)}let b=n.idx,x=e.groups.length===1&&e.groups[0][0]===1&&e.groups[0][1]===3;if(a.mats.some(e=>b4.test(e[0]))){let e=a.mats.map(e=>+b4.test(e[0])),t=new Uint8Array(i);for(let n=0;n<i;n++)t[n]=e[d[n*4+3]&255];S4(f,d,t,b)}y.aDet=new ao(C4(f,h,b),4);for(let t of[2,3])l.set(e.name+t,()=>{let n=n=>{let r=e.groups.filter(e=>e[0]<=t&&t<=e[1]&&n(e)),i=e.wide?new Uint32Array(r.reduce((e,t)=>e+t[3],0)):new Uint16Array(r.reduce((e,t)=>e+t[3],0)),a=0;for(let e of r)i.set(b.subarray(e[2],e[2]+e[3]),a),a+=e[3];let o=new So;for(let e in y)o.setAttribute(e,y[e]);return o.setIndex(new ao(i,1)),o.boundingSphere=c.get(e.name)[0].boundingSphere,o},r=n(e=>e[0]===t);return r.index.count?[n(e=>e[0]<t),r]:null});let S=null;c.set(e.name,[1,2,3].map(t=>{if(x&&S)return S;let n=S=new So,r=e.groups.filter(e=>e[0]<=t&&t<=e[1]),i=r.reduce((e,t)=>e+t[3],0),a=e.wide?new Uint32Array(i):new Uint16Array(i),o=0;for(let e of r)a.set(b.subarray(e[2],e[2]+e[3]),o),o+=e[3];for(let e in y)n.setAttribute(e,y[e]);return n.setIndex(new ao(a,1)),n.boundingSphere=new fo(new V(e.lo[0]+e.ext[0]/2,e.lo[1]+e.ext[1]/2,e.lo[2]+e.ext[2]/2),Math.hypot(...e.ext)/2),n}))}let d=null;return a.tex!==void 0&&(d=new hc(new Uint16Array(r,o+a.tex,a.rows*a.bones*12),a.bones*3,a.rows,T,_),d.needsUpdate=!0),{split:(e,t)=>{let n=e+t;return u.has(n)||u.set(n,l.get(n)?.()??null),u.get(n)},geo:c,clips:a.clips??{},bones:d,extra:s&&a.extra.pivots?{...a.extra,pivots:Object.fromEntries(Object.entries(a.extra.pivots).filter(([,e])=>Math.abs(e[0])>w4))}:a.extra,anchors:a.anchors.filter(e=>!s||e[0].includes(`>`)||Math.abs(e[1])>w4).map(([e,n,r,i,a,o])=>{let[s,c=``]=e.split(`>`);return{n:s,part:c,x:t&&!c?E4(n):n,y:r,z:i,lo:a,hi:o}})}}var n3=`
  attribute vec4 aBone; attribute vec4 aWeight; attribute vec4 iAnim; attribute vec4 iFx; varying vec4 vFx;
  uniform highp sampler2D uBones;
  mat4 boneAt(float b, float row) {
    ivec2 p = ivec2(int(b) * 3, int(row)); vec4 a = texelFetch(uBones, p, 0), c = texelFetch(uBones, p + ivec2(1, 0), 0), d = texelFetch(uBones, p + ivec2(2, 0), 0);
    return mat4(a.x, c.x, d.x, 0., a.y, c.y, d.y, 0., a.z, c.z, d.z, 0., a.w, c.w, d.w, 1.);
  }
  mat4 poseAt(float row) { mat4 m = boneAt(aBone.x, row) * aWeight.x; if (aWeight.y > 0.) m += boneAt(aBone.y, row) * aWeight.y; if (aWeight.z > 0.) m += boneAt(aBone.z, row) * aWeight.z; if (aWeight.w > 0.) m += boneAt(aBone.w, row) * aWeight.w; return m; } // most points hang on one or two bones
  mat4 spinAt(float a, vec3 o, vec3 c) { float s = sin(a), q = cos(a); return mat4(q, 0., -s, 0., 0., 1., 0., 0., s, 0., q, 0., c.x - q * o.x - s * o.z, c.y - o.y, c.z + s * o.x - q * o.z, 1.); }
  // Two poses that face opposite ways cancel out to a paper-thin body, so both are turned to the shared heading first, then blended. a -> b, k = share of b
  mat4 turn(mat4 a, mat4 b, mat4 ha, mat4 hb, float k) {
    mat3 R = mat3(hb) * transpose(mat3(ha)); float th = atan(R[2][0] - R[0][2], R[0][0] + R[2][2]); vec3 ca = (ha * vec4(0., 1., 0., 1.)).xyz, cb = (hb * vec4(0., 1., 0., 1.)).xyz, c = mix(ca, cb, k);
    return spinAt(th * k, ca, c) * a * (1. - k) + spinAt(-th * (1. - k), cb, c) * b * k;
  }
  mat4 crowdSkin() {
    float r = floor(iAnim.x), q = iAnim.x - r, f = floor(iAnim.y + .5); mat4 a = poseAt(r), b = poseAt(r + 1.);
    if (iAnim.w < .5) { mat4 m = a * (1. - q) + b * q; return iAnim.z < .01 ? m : m * (1. - iAnim.z) + poseAt(f) * iAnim.z; }
    mat4 ha = boneAt(1., r), hb = boneAt(1., r + 1.), m = turn(a, b, ha, hb, q); return iAnim.z < .01 ? m : turn(m, poseAt(f), turn(ha, hb, ha, hb, q), boneAt(1., f), iAnim.z);
  }
`,r3={uRimD:{value:new V(0,1,0)},uRimC:{value:new W(1,1,1)},uRimS:{value:new W(1,1,1)}},i3={weave:5.2,bump:1.15,fold:1,fill:1,rim:1};function a3(e={}){let t=new gd({metalness:1,roughness:1}),n=!!e.bones;return t.onBeforeCompile=t=>{t.uniforms.uDet=h4.uDet,Object.assign(t.uniforms,r3),n?t.uniforms.uBones={value:e.bones}:(t.uniforms.uTeam={value:e.team??new W(1,1,1)},t.uniforms.uAccent={value:e.accent??new W(1,1,1)},t.uniforms.uFlash=e.flash??{value:0}),e.wind&&(t.uniforms.uWind=e.wind),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aCol; attribute vec4 aMat; attribute vec4 aDet; flat varying vec4 vDet; varying vec3 vON; varying mat3 vRot; varying vec4 vCol; varying vec4 vMat; varying vec3 vObj; varying vec3 vWN; varying vec3 vTeam; varying vec3 vAccent; ${e.wind?`uniform float uWind;`:``}
      ${n?n3+`attribute vec3 iTeam; attribute vec3 iAccent;`:`uniform vec3 uTeam; uniform vec3 uAccent;`}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        vMat = aMat; vCol = vec4(aCol.rgb * aCol.rgb, aCol.a * 1.275); vObj = position; vWN = normal; vDet = aDet; vON = normal; ${n?`vFx = iFx; vTeam = iTeam; vAccent = iAccent; mat4 cs = crowdSkin(); objectNormal = mat3(cs) * objectNormal; vRot = normalMatrix * mat3(instanceMatrix) * mat3(cs);`:`vTeam = uTeam; vAccent = uAccent;
#ifdef USE_INSTANCING
 vRot = normalMatrix * mat3(instanceMatrix);
#else
 vRot = normalMatrix;
#endif
`}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${n?`transformed = (cs * vec4(transformed, 1.)).xyz;`:``}
        ${e.sway?`{ vec3 ip = instanceMatrix[3].xyz; float k = transformed.y * transformed.y * ${e.sway.toFixed(4)}; transformed.x += k * (sin(uWind * 1.3 + ip.x * .3 + ip.z * .2) + .4 * sin(uWind * 3.1 + ip.x + transformed.y)); transformed.z += k * .6 * sin(uWind * 1.7 + ip.z * .4); }`:``}`),e.peek&&(t.uniforms.uPeek=e.peek,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uPeek;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
if (uPeek.w > .01) { float t = vViewPosition.z / -uPeek.z; if (t < .97) { float k = 1. - smoothstep(uPeek.w * .5, uPeek.w, length((-vViewPosition.xy / t - uPeek.xy) * vec2(.8, 1.))); k *= smoothstep(.97, .72, t); if (k * .8 > fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))))) discard; } } // your own gatehouse turns to glass where it stands in front of your own fight`)),e.clear&&(t.uniforms.uClear=e.clear,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uClear;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
{ float near = smoothstep(uClear * .8, uClear, length(vViewPosition)); if (near < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) + .004 && near < .999) discard; }`)),t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight = clamp(outgoingLight, vec3(0.), vec3(1.9) + totalEmissiveRadiance);
#include <opaque_fragment>`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform vec3 uRimD, uRimC, uRimS; flat varying vec4 vDet; varying vec3 vON; varying mat3 vRot; uniform highp sampler2DArray uDet; varying vec4 vCol; varying vec4 vMat; varying vec3 vObj; varying vec3 vWN; varying vec3 vTeam; varying vec3 vAccent; ${n?`varying vec4 vFx;`:`uniform float uFlash;`}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        // the real surface: grain follows each part's own long axis, seen from three sides
        float kd = floor(vDet.w + .5), seed = length(vDet.xyz); vec3 dA = vDet.xyz / seed, dB = normalize(abs(dA.y) < .9 ? cross(dA, vec3(0., 1., 0.)) : cross(dA, vec3(1., 0., 0.))), dC = cross(dA, dB);
        float dS = ${n?`1.`:`.42`} * (kd == 1. ? 1.15 : kd == 2. ? 1.5 : kd == 3. ? ${n?i3.weave.toFixed(1):`2.6`} : kd == 4. ? 1.5 : kd == 5. ? 4.6 : kd == 6. ? 1.8 : 1.); vec3 dP = vec3(dot(vObj, dB), dot(vObj, dA), dot(vObj, dC)) * dS + seed * vec3(.37, .73, .19), dN = vec3(dot(vON, dB), dot(vON, dA), dot(vON, dC)), dW = pow(abs(dN), vec3(5.)); dW /= dW.x + dW.y + dW.z + 1e-4;
        dW = max(dW - .03, 0.); dW /= dW.x + dW.y + dW.z + 1e-4; vec3 gX = dFdx(dP), gY = dFdy(dP); vec4 d1 = vec4(.5), d2 = d1, d3 = d1; /* a side that cannot be seen is not looked up */ if (dW.x > 0.) d1 = textureGrad(uDet, vec3(dP.zy, kd), gX.zy, gY.zy); if (dW.y > 0.) d2 = textureGrad(uDet, vec3(dP.xz, kd), gX.xz, gY.xz); if (dW.z > 0.) d3 = textureGrad(uDet, vec3(dP.xy, kd), gX.xy, gY.xy); vec4 dt = d1 * dW.x + d2 * dW.y + d3 * dW.z;
        vec3 dF = vec3(0., d1.y - .5, d1.x - .5) * dW.x + vec3(d2.x - .5, 0., d2.y - .5) * dW.y + vec3(d3.xy - .5, 0.) * dW.z; vec3 dO = (dB * dF.x + dA * dF.y + dC * dF.z) * 2.; float grain = dt.b;
        ${n?`if (kd == 3.) { // long hanging folds, running down the cloth
          vec3 m = (dP - seed * vec3(.37, .73, .19)) / dS; float s9 = seed * 9., wv = 2.2 * sin(m.y * 6. + s9) + 1.1 * sin(m.y * 15. + s9 * 2.);
          float px = m.x * 34. + wv + 1.4 * sin(m.x * 13. + s9), pz = m.z * 34. + wv + 1.4 * sin(m.z * 13. + s9), wz = dW.z / (dW.x + dW.z + 1e-3), h = mix(sin(pz), sin(px), wz); h = h * .5 + .5; h = h * h * (3. - 2. * h);
          float loose = .25 + .75 * smoothstep(-.5, .8, sin(m.x * 9. + s9 * 1.7) + sin(m.y * 4.3 + m.z * 8. + s9)); grain = mix(.5, grain, .6) + (h - .5) * ${(.17*i3.fold).toFixed(4)} * loose; dO = dO * .6 + (dB * cos(px) * wz + dC * cos(pz) * (1. - wz)) * ${(-.19*i3.fold).toFixed(4)} * loose; }`:``}
        if (kd == 5.) { // hair by hair: fine strands down each lock, dark between them, some sun-bleached
          float s1 = mix(texture(uDet, vec3(dP.zy * vec2(2.3, 1.3) + .37, 5.)).b, texture(uDet, vec3(dP.xy * vec2(2.3, 1.3) + .37, 5.)).b, dW.z / (dW.x + dW.z + 1e-3)), clump = texture(uDet, vec3(dP.xy * .23 + dP.z * .17, 1.)).b; diffuseColor.rgb *= clamp(1. + (s1 - .5) * 1.3 + (clump - .5) * .7, .5, 1.5); }
        diffuseColor.rgb *= vCol.rgb * mix(vCol.a, 1., vMat.w); if (vMat.z > .75) { vec3 tc = mix(vec3(dot(vTeam, vec3(.3, .59, .11))) + .05, vTeam, .86) * .8; diffuseColor.rgb *= mix(tc, vTeam * 1.4 + .1, vMat.w); } else if (vMat.z > .25) diffuseColor.rgb *= vAccent;
        { float g2 = (grain - .5) * (kd == 7. ? .6 : kd == 4. ? 1.2 : kd == 5. ? 1.4 : ${n?`1.6`:`1.75`}); diffuseColor.rgb *= clamp(1. + g2, .25, 1.9) * (kd == 2. && vMat.z < .2 ? 1.35 : 1.); }
        ${n?``:`if (kd == 1. || kd == 2.) { // years of weather: every block its own shade, damp moss at the foot, sun-bleached tops
          float id = fract(seed * 17.31), id2 = fract(seed * 5.77), ny = normalize(vWN).y, blot = texture(uDet, vec3(vObj.xz * .11 + vObj.yy * .13, 1.)).b;
          diffuseColor.rgb *= mix(vec3(.80, .84, .94), vec3(1.2, 1.12, .98), id) * (1. + .34 * id2);
          float foot = smoothstep(2.4, .0, vObj.y + (blot - .5) * 3.4), streak = smoothstep(.55, .8, texture(uDet, vec3(vObj.x * .5 + vObj.z * .5, vObj.y * .06, 2.)).b);
          if (kd == 1.) { ${e.dry?``:`diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075, .115, .035) * (.55 + grain * 1.3), foot * .34 * vCol.a); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.11, .15, .045) * (.5 + grain), smoothstep(.6, .95, ny) * smoothstep(.54, .66, blot) * .4);`} }
          else diffuseColor.rgb *= 1. - .35 * foot; diffuseColor.rgb *= 1. - .22 * streak * (1. - abs(ny)); diffuseColor.rgb *= 1. + .16 * smoothstep(.4, 1., ny); }`}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(vMat.y + (dt.a - .5) * .7, vDet.w > 2.5 && vDet.w < 3.5 ? .72 : .1, 1.);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
{ float soft = kd == 5. ? .06 : kd == 0. ? .3 : kd == 3. ? .22 : kd == 7. ? .4 : 1.; material.specularF90 = mix(soft, 1., vMat.x); if (kd == 5.) material.specularColor *= mix(.12, .5, smoothstep(.012, .09, dot(diffuseColor.rgb, vec3(.33)))); } // hair, skin and cloth do not shine like wet plastic at a glancing angle
`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vMat.x * .76;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(normal + vRot * dO * (kd == 7. ? .25 : kd == 4. ? .7 : kd == 5. ? .5 : kd == 3. ? ${i3.bump.toFixed(2)} : 1.15));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { vec3 em = diffuseColor.rgb; float hi = max(em.r, max(em.g, em.b)); em *= mix(1., .62, smoothstep(.45, 1., hi)); totalEmissiveRadiance += em * vMat.w * (.75 + .85 * clamp(dot(normalize(vViewPosition), normal), 0., 1.)); }
        { float nv = clamp(dot(normalize(vViewPosition), normal), 0., 1.); if (kd == 5.) nv = max(nv, .5); else if (kd == 7. && vMat.x < .3) nv = max(nv, .34); float rim = pow(1. - nv, 3.5); totalEmissiveRadiance += diffuseColor.rgb * rim * ${n?`.6`:`.18`};
          vec3 rd = (viewMatrix * vec4(uRimD, 0.)).xyz; float e2 = pow(1. - nv, 2.6); vec3 upv = (viewMatrix * vec4(0., 1., 0., 0.)).xyz;
          totalEmissiveRadiance += (diffuseColor.rgb * .8 + .07) * e2 * (uRimC * smoothstep(-.15, .7, dot(normal, rd)) * ${n?`2.4`:`.7`} + uRimS * smoothstep(.0, .8, dot(normal, upv)) * ${n?`.9`:`.3`}) ${n?`* (kd == 7. || kd == 3. ? ${i3.rim.toFixed(2)} : 1.)`:``};
        ${n?`float edge = pow(1. - nv, 1.6);
          totalEmissiveRadiance += vec3(1., .86, .66) * min(vFx.x, 1.) * (edge * edge * .46 + .05); // a struck body blinks for a tenth of a second, never turns white
          totalEmissiveRadiance += diffuseColor.rgb * vec3(.075, .085, .11) * ${i3.fill.toFixed(2)} + vTeam * e2 * .32; // sky light keeps shaded troops readable; // everyone carries their side's colour round the edge
          if (vFx.y > 0.) { diffuseColor.rgb = mix(diffuseColor.rgb, vTeam * .25, vFx.y * .8); totalEmissiveRadiance = mix(totalEmissiveRadiance, vTeam * edge * .7 + .02, vFx.y); } // smoke doubles are dim: the real fighter is the solid one
          totalEmissiveRadiance += vec3(1.6, .5, .08) * vFx.z * (.04 + edge * edge * .75) + (vAccent * .8 + .2) * vFx.w * edge * edge * .75;`:`{ float up = vObj.y - (1. - uFlash) * 13.; totalEmissiveRadiance += vec3(1., .72, .28) * step(.002, uFlash) * (exp(-up * up * 2.6) * .5 + rim * uFlash * .35); }`} }`)},t.customProgramCacheKey=()=>`sculpt${n}${e.sway??0}${e.dry?`dry`:``}`,t}var o3=`varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }`,s3=`varying vec2 u; uniform sampler2D tDepth; uniform mat4 invP; uniform vec2 px;
  vec3 at(vec2 q){ vec4 p = invP * vec4(q * 2. - 1., texture2D(tDepth, q).x * 2. - 1., 1.); return p.xyz / p.w; }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,c3={day:{beam:0xffdf9e,beamI:.26,shade:[.36,.44,.62],lift:[-.012,0,.022],gain:[1.05,1,.93],sat:1.08,con:.42},dusk:{beam:0xff9c52,beamI:.24,shade:[.42,.41,.56],lift:[-.004,0,.02],gain:[1.05,1,.92],sat:.98,con:.36},mist:{beam:0xfff1d2,beamI:.4,shade:[.46,.52,.62],lift:[-.006,.004,.016],gain:[1.03,1,.96],sat:1.05,con:.4}},l3=class extends ny{cam;sun;sunDir;half=(e=u)=>new dr(4,4,{type:e,depthBuffer:!1});a=this.half();b=this.half();quad=new ay;frame=0;out={tLens:{value:this.a.texture},lensS:{value:new B(4,4)},beamC:{value:new W},shade:{value:new V},lift:{value:new V},gain:{value:new V},film:{value:new B(1,.3)}};U={tDepth:{value:null},invP:{value:new U},px:{value:new B},P:{value:new U},camW:{value:new U},sunM:{value:new U},tSun:{value:null},sunV:{value:new V}};look;soft;src={value:null};dir={value:new B};constructor(e,t,n){super(),this.cam=e,this.sun=t,this.sunDir=n,this.needsSwap=!1,this.look=new md({depthTest:!1,depthWrite:!1,uniforms:this.U,vertexShader:o3,fragmentShader:`${s3} uniform mat4 P, camW, sunM; uniform vec3 sunV; uniform highp sampler2DShadow tSun;
      void main(){
        float d = texture2D(tDepth, u).x; vec3 p = at(u); float n0 = ign(gl_FragCoord.xy); float ao = 1.;
        if (d < .99999 && p.z > -150.) {
          vec3 r = at(u + vec2(px.x, 0.)), l = at(u - vec2(px.x, 0.)), t = at(u + vec2(0., px.y)), b = at(u - vec2(0., px.y));
          vec3 dx = abs(r.z - p.z) < abs(p.z - l.z) ? r - p : p - l, dy = abs(t.z - p.z) < abs(p.z - b.z) ? t - p : p - b, n = normalize(cross(dx, dy));
          float occ = 0.; const int N = 10; float R = 1.5;
          for (int i = 0; i < N; i++) { float k = (float(i) + n0) / float(N), a = (float(i) + n0) * 2.39996, rr = R * (.08 + .92 * k * k); vec2 q = vec2(cos(a), sin(a)) * rr * vec2(P[0][0], P[1][1]) * .5 / -p.z; vec3 v = at(u + q) - p; float L = length(v) + 1e-4; occ += max(0., dot(n, v) / L - .12) * smoothstep(R * 1.5, R * .2, L) * (1. + .5 * (1. - k)); }
          ao = pow(clamp(1. - occ / float(N) * 2.5, 0., 1.), 1.35); ao = mix(ao, 1., smoothstep(90., 145., -p.z)); // far depth is too coarse to shade
        }
        // walk the eye ray through the sun's shadow map: lit air glows, shaded air stays clear
        vec3 w0 = camW[3].xyz, w1 = (camW * vec4(p, 1.)).xyz, ray = w1 - w0; float len = length(ray); ray /= len; float top = 15.; float s0 = ray.y < 0. ? max(0., (top - w0.y) / ray.y) : 0.; if (w0.y < top) s0 = 0.; len = min(len, s0 + 75.); float lit = 0.; const int M = 8;
        for (int i = 0; i < M; i++) { float s = mix(s0, len, (float(i) + n0) / float(M)); vec3 w = w0 + ray * s; vec4 c = sunM * vec4(w, 1.); c.xyz /= c.w; float v = 1.; if (all(greaterThan(c.xyz, vec3(0.))) && all(lessThan(c.xyz, vec3(1.)))) v = texture(tSun, vec3(c.xy, c.z - .002)); lit += v * exp(-max(w.y, 0.) * .13); }
        lit = max(0., len - s0) > 0. ? lit / float(M) * (1. - exp(-(len - s0) * .03)) : 0.; float g = max(dot(normalize(p), sunV), 0.); lit *= .55 + 1.3 * g * g;
        gl_FragColor = vec4(ao, clamp(lit, 0., 1.), fract(clamp(-p.z / 200., 0., .9999) * 255.), floor(clamp(-p.z / 200., 0., .9999) * 255.) / 255.);
      }`}),this.soft=new md({depthTest:!1,depthWrite:!1,uniforms:{t:this.src,dir:this.dir},vertexShader:o3,fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 dir; float dz(vec4 c){ return (c.a * 255. + c.b) / 255. * 200.; }
      void main(){ vec4 c = texture2D(t, u); float z = dz(c), w = 1., wb = 1.; float ao = c.r, be = c.g; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec4 s = texture2D(t, u + dir * float(i)); float k = exp(-float(i * i) * .12), e = k * exp(-abs(dz(s) - z) * 14. / (1. + z * .12)); ao += s.r * e; w += e; float f = k * exp(-abs(dz(s) - z) * .25); be += s.g * f; wb += f; } gl_FragColor = vec4(ao / w, be / wb, c.b, c.a); }`})}mood(e){let t=c3[e],n=this.out;n.beamC.value.set(t.beam).multiplyScalar(t.beamI),n.shade.value.set(...t.shade),n.lift.value.set(...t.lift),n.gain.value.set(...t.gain),n.film.value.set(t.sat,t.con)}setSize(e,t){let n=e>>1,r=t>>1;this.a.setSize(n,r),this.b.setSize(n,r),this.U.px.value.set(1/n,1/r),this.out.lensS.value.set(n,r);for(let e of[this.a,this.b])e.texture.minFilter=e.texture.magFilter=i}render(e,t,n){let r=this.U,i=this.sun.shadow;if(!i.map||!n.depthTexture)return;this.frame++,r.tDepth.value=n.depthTexture,r.invP.value.copy(this.cam.projectionMatrixInverse),r.P.value.copy(this.cam.projectionMatrix),r.camW.value.copy(this.cam.matrixWorld),r.sunM.value.copy(i.matrix),r.tSun.value=i.map.depthTexture??i.map.texture,r.sunV.value.copy(this.sunDir.value).transformDirection(this.cam.matrixWorldInverse);let a=(t,n)=>{this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)};a(this.look,this.a),this.src.value=this.a.texture,this.dir.value.set(r.px.value.x,0),a(this.soft,this.b),this.src.value=this.b.texture,this.dir.value.set(0,r.px.value.y),a(this.soft,this.a)}},u3=`uniform sampler2D tLens; uniform vec2 lensS; uniform vec3 beamC, shade; `,d3=`{ vec2 ts = lensS, q = vUv * ts - .5, f = fract(q); vec2 b = (floor(q) + .5) / ts, e = 1. / ts; vec2 L = texture2D(tLens, b).rg * (1. - f.x) * (1. - f.y) + texture2D(tLens, b + vec2(e.x, 0.)).rg * f.x * (1. - f.y) + texture2D(tLens, b + vec2(0., e.y)).rg * (1. - f.x) * f.y + texture2D(tLens, b + e).rg * f.x * f.y;
  float glow = smoothstep(1.1, 2.2, max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b))); gl_FragColor.rgb *= mix(mix(shade * .5, vec3(1.), L.x), vec3(1.), glow); gl_FragColor.rgb += beamC * L.y; }`,f3=(e=0,t=0,n=0)=>new V(e,t,n),p3=e=>()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,m3=(e,t,n)=>Math.sin(e*1.7+t*2.3)*.5+Math.sin(t*3.1-n*1.9+2)*.3+Math.sin(n*4.3+e*3.7+5)*.2;function h3(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=p3(e.length*991+e.charCodeAt(0));n.lineCap=`round`;let i=(e,t,r,i,a,o)=>{n.save(),n.translate(e,t),n.rotate(r);let s=n.createLinearGradient(0,-a,0,a);s.addColorStop(0,`rgb(${o},${o},${o})`),s.addColorStop(1,`rgb(${o*.72},${o*.72},${o*.72})`),n.fillStyle=s,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(i*.25,-a,i*.75,-a*.9,i,0),n.bezierCurveTo(i*.75,a*.9,i*.25,a,0,0),n.fill(),n.strokeStyle=`rgba(${o*.55},${o*.55},${o*.55},.7)`,n.lineWidth=1.6,n.beginPath(),n.moveTo(i*.05,0),n.lineTo(i*.9,0),n.stroke(),n.restore()};if(e===`pine`){let e=(e,t,i,a,o)=>{let s=e+Math.cos(i)*a,c=t+Math.sin(i)*a;n.strokeStyle=`#5a5a5a`,n.lineWidth=3,n.beginPath(),n.moveTo(e,t),n.lineTo(s,c),n.stroke();for(let a=0;a<o;a++){let l=a/o,u=21*(1.15-l*.5),d=95+l*90+r()*70|0;for(let a of[-1,1]){let o=i+a*(.62+r()*.3);n.strokeStyle=`rgb(${d},${d},${d})`,n.lineWidth=2.5,n.beginPath(),n.moveTo(e+(s-e)*l,t+(c-t)*l),n.lineTo(e+(s-e)*l+Math.cos(o)*u,t+(c-t)*l+Math.sin(o)*u),n.stroke()}}};for(let t=0;t<9;t++){let n=26+t*25,i=Math.min(112,34+t*13)*(.85+r()*.3);for(let a of[-1,1])e(128,n,Math.PI/2+a*-(1.02+r()*.16),i,9+t*2)}e(128,256,-Math.PI/2,230,40)}else if(e===`fern`)for(let e=0;e<9;e++){let t=-Math.PI/2+(e-4)*.3,n=120-Math.abs(e-4)*8;for(let e=0;e<11;e++){let a=e/11,o=128+Math.cos(t)*n*a*1.05,s=250+Math.sin(t)*n*a*1.75;for(let e of[-1,1])i(o,s,t+e*.95,27*(1.1-a),6,140+r()*110|0)}}else for(let t=0;t<74;t++){let n=r()*6.283,a=Math.sqrt(r())*256*.37,o=e===`birch`?28+r()*13:38+r()*18;i(128+Math.cos(n)*a,128+Math.sin(n)*a,n+(r()-.5)*1.5,o,o*.27,118+t*1.6+r()*20|0)}let a=n.getImageData(0,0,256,256),o=a.data;for(let e=0;e<o.length;e+=4)o[e+3]<8&&(o[e]=o[e+1]=o[e+2]=150);n.putImageData(a,0,0);let s=new nu(t);return s.anisotropy=8,s.generateMipmaps=!0,s.minFilter=l,s}var g3=class{p=[];n=[];u=[];c=[];x=[];add(e,t,n,r,i,a=1){let o=this.p.length/3;for(let[o,s,c,l]of[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]]){let u=e.clone().addScaledVector(t,o).addScaledVector(n,s),d=u.clone().sub(r);d.y*=a,d.normalize(),this.p.push(u.x,u.y,u.z),this.n.push(d.x,d.y+.25,d.z),this.u.push(c,l),this.c.push(i,i,i)}this.x.push(o,o+1,o+2,o,o+2,o+3)}geo(){let e=new So;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`uv`,new G(this.u,2)),e.setAttribute(`color`,new G(this.c,3)),e.setIndex(this.x),e}};function _3(e,t,n,r=9){let i=new yu(e),a=new od(i,e.length*4,1,r,!1),o=a.attributes.position,s=e.length*4+1;for(let e=0;e<s;e++){let a=e/(s-1),c=i.getPointAt(a),l=t+(n-t)*a**.7+(t===n?0:t*.7*Math.max(0,1-a*7)**2);for(let t=0;t<=r;t++){let n=e*(r+1)+t,i=f3().fromBufferAttribute(o,n).sub(c).multiplyScalar(l*(1+.1*Math.sin(t*2.4+e*.8)));o.setXYZ(n,c.x+i.x,c.y+i.y,c.z+i.z)}}return a.computeVertexNormals(),a.deleteAttribute(`uv`),a}function v3(e,t,n,r,i,a=0){let o=p3(e),s=f3((o()-.5)*.8,t*.56,(o()-.5)*.8),c=[_3([f3(0,-.3,0),f3(s.x*.1+(o()-.5)*.3,t*.2,s.z*.2),f3(s.x*.6,t*.4,s.z*.6),s],.055*t,.025*t)],l=[{c:f3(s.x,t*.8,s.z),r:n*.66}],u=6+Math.floor(o()*3);for(let r=0;r<u;r++){let i=r/u*6.283+o()*.7,d=n*(.5+o()*.25),f=f3(s.x+Math.cos(i)*d,t*(.55+o()*.22),s.z+Math.sin(i)*d);if(a){let n=m3(r*3.7+e,e*.7,2),i=m3(r*2.3,5,e+.5);f.x+=(f.x-s.x)*.6*a*n,f.z+=(f.z-s.z)*.6*a*n,f.y+=t*.2*a*i}l.push({c:f,r:n*(.4+o()*.18)*(1-a*(.14+.3*m3(r*5.1,e,9)))}),r%2==0&&c.push(_3([f3(s.x*.55,t*.37,s.z*.55),f3((s.x+f.x)*.48,t*.5,(s.z+f.z)*.48),f],.022*t,.008*t,6))}let d=new g3,f=f3(s.x,t*.6,s.z),p=l.reduce((e,t)=>e+t.r*t.r,0);for(let n of l){let s=Math.round(r*n.r*n.r/p);for(let r=0;r<s;r++){let c=1-2*(r+.5)/s,l=r*2.39996+o()*.5,u=Math.sqrt(1-c*c),p=f3(Math.cos(l)*u,c,Math.sin(l)*u),m=n.c.clone().addScaledVector(p,n.r*(.74+o()*.3));if(c<-.72||a&&m3(m.x*1.5+e,m.y*1.7,m.z*1.5)>.52-.42*a)continue;let h=i*(.75+o()*.5),g=p.clone().addScaledVector(f3(o()-.5,o()-.5,o()-.5),1.1).normalize(),_=f3(0,1,0).cross(g).normalize().multiplyScalar(h),v=g.clone().cross(_).normalize().multiplyScalar(h),y=o()*6.28,b=_.clone().multiplyScalar(Math.cos(y)).addScaledVector(v,Math.sin(y)),x=v.clone().multiplyScalar(Math.cos(y)).addScaledVector(_,-Math.sin(y)),S=(m.y-f.y)/(t*.4);d.add(m,b,x,n.c.clone().lerp(f,.45),Math.max(.42,Math.min(1.1,.74+.3*S+.16*c))*(.9+o()*.2))}}return{wood:Sv(c),leaf:d.geo()}}function y3(e,t,n,r){let i=p3(e),a=new g3;for(let e=0;e<n;e++){let o=(e+.5)/n,s=e*2.39996,c=Math.sqrt(1-o*o),l=t*(.72+.3*i())*(1+.22*m3(Math.cos(s)*2,o*2,Math.sin(s)*2)),u=f3(Math.cos(s)*c*l,o*l*.82+.05,Math.sin(s)*c*l),d=u.clone().normalize().addScaledVector(f3(i()-.5,i()-.5,i()-.5),.9).normalize(),f=r*(.8+i()*.5),p=f3(0,1,0).cross(d).normalize().multiplyScalar(f);a.add(u,p,d.clone().cross(p).normalize().multiplyScalar(f),f3(0,-.1,0),.5+.55*o+i()*.1)}return{wood:null,leaf:a.geo()}}function b3(e,t=.68,n=14){let r=new rd(1,n),i=new So,a=r.attributes.position,o=new Map,s=[],c=[];for(let e=0;e<a.count;e++){let t=[a.getX(e),a.getY(e),a.getZ(e)].map(e=>Math.round(e*1e4)).join(),n=o.get(t);n===void 0&&(o.set(t,n=s.length/3),s.push(a.getX(e),a.getY(e),a.getZ(e))),c.push(n)}let l=p3(e),u=Array.from({length:9},()=>({d:f3(l()-.5,(l()-.35)*.9,l()-.5).normalize(),k:.62+l()*.3})),d=[];for(let n=0;n<s.length;n+=3){let r=f3(s[n],s[n+1],s[n+2]);for(let e of u){let t=r.dot(e.d);t>e.k&&r.addScaledVector(e.d,-(t-e.k)*.82)}let i=1+.07*m3(r.x*2+e,r.y*2,r.z*2)+.025*m3(r.x*7,r.y*9+e,r.z*7);r.multiplyScalar(i),r.y=r.y*t+.22;let a=.82+.2*m3(r.x*3,r.y*6,r.z*3)+.16*r.y;d.push(a,a,a),s[n]=r.x*1.08,s[n+1]=r.y,s[n+2]=r.z}return i.setAttribute(`position`,new G(s,3)),i.setAttribute(`color`,new G(d,3)),i.setIndex(c),i.computeVertexNormals(),i}function x3(e,t){let n=[],r=[],i=[],a=[],o=p3(4242);for(let s=0;s<e;s++){let e=s*2.39996+o(),c=.04+o()*.3,l=Math.cos(e)*c,u=Math.sin(e)*c,d=.17+o()*.22,f=.06+o()*.2,p=e+(o()-.5),m=.013+o()*.01,h=-Math.sin(p),g=Math.cos(p),_=n.length/3,v=.85+o()*.3;for(let e=0;e<=t;e++){let a=e/t,o=d*a*(1-.12*a),s=f*a*a,c=m*(1-a)**.6;for(let d of e===t?[0]:[-1,1]){n.push(l+Math.cos(p)*s+h*c*d,o,u+Math.sin(p)*s+g*c*d),r.push(Math.cos(p)*.25,1,Math.sin(p)*.25);let e=(.5+.75*a)*v;i.push(e*(.92+.22*a),e,e*.9)}}for(let e=0;e<t-1;e++){let t=_+e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}let y=_+(t-1)*2;a.push(y,y+1,y+2)}let s=new So;return s.setAttribute(`position`,new G(n,3)),s.setAttribute(`normal`,new G(r,3)),s.setAttribute(`color`,new G(i,3)),s.setIndex(a),s}var S3=e=>`{ vec3 ip = instanceMatrix[3].xyz; float k = max(position.y, 0.) * ${e.toFixed(4)}; transformed.x += k * (sin(uWind * 1.3 + ip.x * .3 + ip.z * .2) + .35 * sin(uWind * 3.4 + ip.x + position.y * 1.3 + position.x * 2.)); transformed.z += k * .6 * sin(uWind * 1.7 + ip.z * .4 + position.x); }`,C3={value:8},w3=`transformed *= smoothstep(uClear * .7, uClear * 1.04, -(viewMatrix * vec4(instanceMatrix[3].xyz, 1.)).z);`;function T3(e,t,n,r){let i=new gd({map:e,vertexColors:!0,alphaTest:.42,side:2,roughness:.82,metalness:0});return i.onBeforeCompile=e=>{e.uniforms.uWind=t,e.uniforms.uSun=r,e.uniforms.uClear=C3,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind, uClear;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+S3(n)+w3),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSun;`).replace(`#include <alphatest_fragment>`,`diffuseColor.a *= 1. + max(0., log2(length(fwidth(vMapUv)) * 256.)) * .28;
#include <alphatest_fragment>`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ vec3 sd = normalize((viewMatrix * vec4(uSun, 0.)).xyz); float back = pow(max(dot(normalize(-vViewPosition), sd), 0.), 3.); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.1, 1., .4) * (.07 + .55 * back); }`)},i}var E3=(e,t,n)=>{let r=new vd({depthPacking:_t,map:e,alphaTest:.4,side:2});return r.onBeforeCompile=e=>{e.uniforms.uWind=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+S3(n))},r};function e6(e){let t=e===`stone`,n=new gd({vertexColors:t,roughness:.92,metalness:0});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,{tRock:h4.tRock,tRockN:h4.tRockN,uDet:h4.uDet,uClear:C3}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 wp; varying vec3 wn; varying float wScale; uniform float uClear;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t?``:w3)+`wp = (instanceMatrix * vec4(position, 1.)).xyz; wn = normalize(mat3(instanceMatrix) * normal); wScale = length(instanceMatrix[1].xyz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 wp; varying vec3 wn; varying float wScale; uniform sampler2D tRock, tRockN; uniform highp sampler2DArray uDet; vec3 dO;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 bw = pow(abs(wn), vec3(5.)); bw /= bw.x + bw.y + bw.z;`+(t?`
      vec3 q = wp * .3; vec3 c = texture2D(tRock, q.zy).rgb * bw.x + texture2D(tRock, q.xz).rgb * bw.y + texture2D(tRock, q.xy).rgb * bw.z; vec2 a = texture2D(tRockN, q.zy).xy - .5, b = texture2D(tRockN, q.xz).xy - .5, d = texture2D(tRockN, q.xy).xy - .5; dO = (vec3(0., a.y, a.x) * bw.x + vec3(b.x, 0., b.y) * bw.y + vec3(d, 0.) * bw.z) * 2.4;
      float l = dot(c, vec3(.33)); diffuseColor.rgb *= c * 1.5; float ms = smoothstep(.5, .72, wn.y + (l - .2) * 1.1); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.1, .13, .045) * (.35 + l * 3.4), ms * .85 * smoothstep(.25, 1.1, wScale));`:`
      vec3 q = wp * vec3(.9, .55, .9); vec4 a = texture(uDet, vec3(q.zy, 2.)), b = texture(uDet, vec3(q.xy, 2.)); float h = mix(b.b, a.b, bw.x / (bw.x + bw.z + 1e-4)); dO = (vec3(0., a.y - .5, a.x - .5) * bw.x + vec3(b.xy - .5, 0.) * bw.z) * 4.; diffuseColor.rgb = mix(vec3(.035, .02, .012), vec3(.27, .18, .11), smoothstep(.2, .72, h));`)).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal + (viewMatrix * vec4(dO, 0.)).xyz);`)},n.customProgramCacheKey=()=>`earth`+e,n}function t6(e=6){let t=[],n=[],r=[],i=(e,...t)=>{for(let n of t)e.push(...n)},a=[.06,.17,.02],o=[.95,.5,.04];for(let n=0;n<e;n++){let r=n/e*Math.PI*2,a=(e,t,n)=>[Math.cos(r+t)*e,.3+n,Math.sin(r+t)*e],o=a(.012,0,0),s=a(.062,-.42,.022),c=a(.062,.42,.022);i(t,o,c,s,s,c,a(.098,0,.006))}let s=(e,...t)=>{i(n,...t);for(let n of t)r.push(...e)};for(let e of[0,Math.PI/2]){let t=Math.cos(e)*.008,n=Math.sin(e)*.008;s(a,[-t,0,-n],[t,0,n],[t,.3,n],[-t,0,-n],[t,.3,n],[-t,.3,-n])}for(let e of[.6,3.4]){let t=Math.cos(e),n=Math.sin(e);s(a,[0,.04,0],[t*.07-n*.018,.1,n*.07+t*.018],[t*.07+n*.018,.1,n*.07-t*.018],[t*.07-n*.018,.1,n*.07+t*.018],[t*.13,.11,n*.13],[t*.07+n*.018,.1,n*.07-t*.018])}for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=(e+1)/6*Math.PI*2;s(o,[0,.32999999999999996,0],[Math.cos(n)*.026,.308,Math.sin(n)*.026],[Math.cos(t)*.026,.308,Math.sin(t)*.026])}let c=(e,t)=>{let n=new So;return n.setAttribute(`position`,new G(e,3)),t&&n.setAttribute(`color`,new G(t,3)),n.computeVertexNormals(),n};return{petals:c(t),stem:c(n,r)}}var n6=e=>()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,r6={x:-7.6,z:-5.2,turn:.32},q={x:-2.3,z:4.5,turn:-Math.PI/2+.07},J={x:-1.5,z:-3.4,turn:0},i6={x:-9.75,z:-.15,turn:.5},a6={x:-9.05,z:3.1,turn:-.14},o6={x:.62,z:-2.75},s6={x:-7.3,z:-.3,turn:0},c6=[-1.9,-8.2],l6={x:1.5,z:-14.7,turn:-.05},u6={x:9.9,z:-22.95,turn:-.04},d6={x:-12.1,z:1.55,turn:.75},f6={x:7.5,z:-15,turn:-.12},p6={x:.3,z:-10.35,turn:-.05},m6={home:[8.7,-12.5],east:[10.1,-13.6],top:[9.3,-17.4],bush:[1.2,-18.5],west:[-2.5,-17.2],gap:[-1.9,-12.75],pile:[.55,-11.2],lane:[2.6,-12.15]},h6=[-14.2,4.3],g6=[-26,7.2],_6=[-14.4,3],v6=[-26,5.9],y6={x:9.2,z:-2.4,turn:-.12,w:13.6,d:13.4},b6=[[-46,15],[-26,9.5],[-12,5.6],[-3,4.6],[4,6.2],[14,9.6],[30,12],[46,11]],x6=[[-6.6,.2],[-5,2.8],[-3,4.6]],S6=[[-2.2,1.6],[1.2,1.6],[1.5,3.4],[.4,4.1],[1.9,4.7]],C6=[[.9,4.1],[1.75,2.9],[1.62,-1.3],[2.4,-7.6]],w6=(e,t,n)=>{let r=1e9;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=Math.min(1,Math.max(0,((t-a)*(s-a)+(n-o)*(c-o))/((s-a)**2+(c-o)**2)));r=Math.min(r,Math.hypot(t-a-l*(s-a),n-o-l*(c-o)))}return r},T6=(e,t,n)=>{let r=Math.cos(e.turn),i=Math.sin(e.turn);return[e.x+t*r+n*i,e.z-t*i+n*r]},E6=(e,t,n)=>{let r=Math.cos(e.turn),i=Math.sin(e.turn),a=t-e.x,o=n-e.z;return[a*r-o*i,a*i+o*r]},eb=(e,t)=>E6(y6,e,t),tb=(e,t)=>T6(y6,e,t),nb=(y6.w-2)/7,rb=e=>y6.w/2+e*nb*3;function ib(e){let t=n6(310+e*7),n=[];for(let r=0;r<7;r++)for(let i=0;i<3;i++){let[a,o]=tb(y6.w/2-1+nb*(e*3+i+1)+(t()-.5)*.22,-y6.d/2+.9+r*(y6.d-1.8)/6+(t()-.5)*.22);n.push({x:a,z:o,turn:t()*6.28,size:.9+t()*.2})}return n}var ab=(e,t,n,r=0)=>{let[i,a]=eb(e,t);return i>rb(n)-r&&i<rb(n+1)+r&&Math.abs(a)<y6.d/2+r},ob=1.35,sb=(e,t,n,r,i)=>{let[a,o]=T6(e,t,n);return{x:a,z:o,turn:e.turn,a:r,b:i}},cb=(e,t)=>({x:(e[0]+t[0])/2,z:(e[1]+t[1])/2,turn:-Math.atan2(t[1]-e[1],t[0]-e[0]),a:Math.hypot(t[0]-e[0],t[1]-e[1])/2,b:.08}),lb=(([e,t])=>({x:e,z:t,turn:q.turn,a:1,b:2.62}))(T6(q,0,-.15)),ub=[cb([0,5.2],[6,7]),cb([6,7],[16,10.2])].map(e=>({...e,b:1.35})),db=e=>[...pb,...fb(e).map(([e,t])=>cb(e,t))],fb=e=>{let t=rb(e)+ob;return[[tb(-y6.w/2-.4,-y6.d/2-ob),tb(t,-y6.d/2-ob)],[tb(t,-y6.d/2-ob),tb(t,y6.d/2+ob)]]},pb=[sb(r6,.19,-.71,3.21,3.16),sb({x:.35,z:-5.1,turn:.1},0,0,2.36,.2),sb({x:-4.6,z:-9,turn:.04},1.83,0,1.84,.1),sb({x:-1.62,z:-9.1,turn:-.05},1.83,0,1.84,.1),lb,sb(J,0,.06,1.36,1.1),sb(i6,0,0,.62,.5),sb(a6,0,0,1.2,.72),{x:o6.x,z:o6.z,r:.4},sb(s6,0,0,.5,.3),sb(l6,0,0,2.62,2.05),sb(f6,0,.05,1.5,1.1),sb(f6,-1.2,1.75,.85,.1),sb(p6,0,0,.78,.36),...[[-4.05,-6.9,.85],[-3.9,.1,.62],[-4.7,.35,.3],[-5.4,.6,.2],[-1.2,-11.4,.5],[-12.4,-3.4,.55],[-13.6,-5.8,.5],[-3.1,-9.4,.55],[-11.8,-9.6,.55],[12,-11.8,.55],[-11.7,-.9,.6],[-10.7,-1.05,.5],[-3.6,-3.4,.6],[-3.3,-4.5,.55],[-12.5,-2,.65],[1.4,-8.8,.5],[2.1,-9.6,.35],[-14.8,3.6,.65],[-3.3,7.3,.3],[6.5,8.6,.35],[-9.8,2.4,.28],[1.4,-3.5,.5]].map(([e,t,n])=>({x:e,z:t,r:n})),sb(u6,0,0,4.95,3.25),sb(d6,0,0,.62,.5)],mb=db(0),hb=(e,t,n)=>{if(`r`in e)return Math.hypot(t-e.x,n-e.z)-e.r;let[r,i]=E6(e,t,n),a=Math.abs(r)-e.a,o=Math.abs(i)-e.b;return a>0&&o>0?Math.hypot(a,o):Math.max(a,o)},gb=[[-9.9,1.75],[-7.75,2.75],[-5.35,2.35]],_b=T6(q,-1.42,-1.1),vb=[pb[0],pb[2],pb[3],pb[5],{x:-4.05,z:-6.9,r:.85}],yb=(e,t,n,r,i)=>{let a=0;for(let o of e)if(!(hb(o,t,n)<.02)){for(let e=.1;e<i+.2;e+=.12)if(hb(o,t+Math.sin(r)*e,n+Math.cos(r)*e)<.06){a++;break}}return a},bb=e=>e-Math.floor(e),xb=(e,t)=>bb(Math.sin(e*127.1+t*311.7)*43758.5453),Sb=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Cb(e,t){let n=Math.floor(e),r=Math.floor(t),i=Sb(0,1,e-n),a=Sb(0,1,t-r);return(xb(n,r)*(1-i)+xb(n+1,r)*i)*(1-a)+(xb(n,r+1)*(1-i)+xb(n+1,r+1)*i)*a}var wb=(e,t)=>Cb(e,t)*.5+Cb(e*2.1+7,t*2.1)*.27+Cb(e*4.3,t*4.3+3)*.15+Cb(e*8.7,t*8.7)*.08,Tb=0,Eb=(e,t)=>{let[n,r]=eb(e,t);return Math.max(-n-y6.w/2,n-rb(Tb),Math.abs(r)-y6.d/2)},e8=(e,t)=>Math.hypot((e-r6.x)/1.15,t-r6.z-.4);function t8(e,t){let n=Sb(-9,-24,t)*1.6-Sb(-24,-70,t)*(15-9*Sb(14,44,Math.abs(e+4))),r=Sb(-15,-56,e)*9,i=Sb(18,60,e)*7,a=Sb(16,46,t)*-4.5;return n+r+i+a+(wb(e*.07+3,t*.07)-.5)*2.1*Sb(8,26,Math.hypot(e,t+1))+Sb(4,-9,t)*1.15+(wb(e*.32,t*.32)-.5)*.32}var n8=t8(r6.x,r6.z);function Y(e,t){let n=t8(e,t),r=1-Sb(4.6,8.4,e8(e,t));n+=(n8-n)*r;let i=Math.min(w6(b6,e,t),w6(x6,e,t)+.5);return n-=.09*(1-Sb(.7,1.9,i))}function r8(e,t){let n=(wb(e*.9,t*.9)-.5)*1.5+(Cb(e*3.1,t*3.1)-.5)*.4,r=1-Sb(-.35,.55,Eb(e,t)+n*.7),i=1-Sb(.75,1.75,w6(b6,e,t)+n),a=1-Sb(.45,1.2,Math.min(w6(x6,e,t),w6(C6,e,t)+.15,w6(S6,e,t)-.1)+n*.8),o=(1-Sb(3.4,5.4,e8(e,t)+n*1.6))*.8;return[r,Math.max(i,a,o),wb(e*.11+9,t*.11)]}var i8=class{ground;grass=[];road={value:0};paint=()=>{};constructor(e,t,n){let r=t?250:170,i=new id(2,2,r,r).rotateX(-Math.PI/2),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=Math.sign(a.getX(e))*Math.abs(a.getX(e))**1.7*74,n=Math.sign(a.getZ(e))*Math.abs(a.getZ(e))**1.7*74-4;a.setXYZ(e,t,Y(t,n),n)}i.computeVertexNormals(),i.deleteAttribute(`uv`);let o=new Uint8Array(1048576),c=(e=0)=>{for(let t=0;t<512;t++)for(let n=e;n<512;n++){let e=(n/512-.5)*64,r=(t/512-.5)*64,i=r8(e,r),a=(t*512+n)*4;o[a]=i[0]*255,o[a+1]=i[1]*255,o[a+2]=i[2]*255,o[a+3]=255*(1-Sb(.95,1.55,w6(b6,e,r)+(wb(e*.9,r*.9)-.5)*.8))}};c();let u=new hc(o,512,512);u.minFilter=l,u.magFilter=s,u.generateMipmaps=!0,u.needsUpdate=!0,this.paint=(e=-32)=>{c(Math.max(0,Math.floor((e/64+.5)*512))),u.needsUpdate=!0};let d=new gd({roughness:.96,metalness:0});d.onBeforeCompile=e=>{Object.assign(e.uniforms,{uRoad:this.road,tMap:{value:u},tTurf:h4.tTurf,tTurfN:h4.tTurfN,tDirt:h4.tDirt,tDirtN:h4.tDirtN}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 wp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
wp = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 wp; uniform float uRoad; uniform sampler2D tMap, tTurf, tTurfN, tDirt, tDirtN; vec2 gN;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        { vec2 q = wp.xz, qr = mat2(.8, .6, -.6, .8) * q; vec4 k = texture2D(tMap, q / ${64 .toFixed(1)} + .5); float far = smoothstep(14., 55., -(viewMatrix * vec4(wp, 1.)).z);
          vec3 t1 = texture2D(tTurf, q * .21).rgb, t2 = texture2D(tTurf, qr * .057).rgb, d1 = texture2D(tDirt, q * .33).rgb, d2 = texture2D(tDirt, qr * .09).rgb;
          float tl = dot(t1, vec3(.35, .5, .15)), th = dot(t2, vec3(.35, .5, .15)), dl = dot(d1, vec3(.4, .45, .15)), dh = dot(d2, vec3(.4, .45, .15));
          vec3 lush = mix(vec3(.115, .205, .032), vec3(.255, .285, .055), smoothstep(.36, .66, k.b + (th - .25) * .5)); vec3 grass = lush * (.42 + 2.2 * mix(tl, th, .3 + .4 * far)) * (.82 + .7 * th);
          vec3 red = mix(vec3(.21, .062, .024), vec3(.37, .135, .058), clamp(dl * 1.5 + dh * .8 - .35, 0., 1.)) * (.5 + 1.5 * dl), path = mix(vec3(.33, .16, .085), vec3(.56, .35, .21), clamp(dl * 1.3 + dh - .4, 0., 1.)) * (.6 + 1.05 * dl);
          float a = smoothstep(.3, .7, k.r + (dl - .3) * .55 - (tl - .25) * .5), b = smoothstep(.32, .68, k.g + (dl - .3) * .6 - (tl - .25) * .6);
          path = mix(path, mix(vec3(.4, .37, .31), vec3(.68, .64, .55), clamp(dl * 1.5 + dh * .6 - .35, 0., 1.)) * (.62 + .8 * dl), smoothstep(.3, .6, k.a + (dl - .3) * .5) * uRoad); vec3 c = mix(grass, path, b); c = mix(c, red, a); diffuseColor.rgb = c; float e = max(a, b); gN = mix((texture2D(tTurfN, q * .21).xy - .5) * 1.2, (texture2D(tDirtN, q * .33).xy - .5) * 2., e) * (1. - far * .7); }`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + (viewMatrix * vec4(gN.x, 0., gN.y, 0.)).xyz);`)},this.ground=new nc(i,d),this.ground.receiveShadow=!0,e.add(this.ground),this.sow(e,t,n)}open(e){if(e===Tb)return;let t=tb(rb(Math.min(e,Tb)),0)[0]-3;Tb=e,this.paint(t);let n=new U,r=new U().makeScale(0,0,0);for(let e of this.grass){for(let i=0;i<e.count;i++){e.getMatrixAt(i,n);let a=n.elements[12],o=n.elements[14];a>t&&r8(a,o)[0]>.42&&e.setMatrixAt(i,r)}e.instanceMatrix.needsUpdate=!0}}cut=[];mown=``;mow(e){let t=JSON.stringify(e);if(t===this.mown)return;this.mown=t;for(let[e,t,n]of this.cut)e.setMatrixAt(t,n);this.cut=[];let n=new U().makeScale(0,0,0),r=new U,i=e.map(e=>({...e,c:Math.cos(e.turn??0),s:Math.sin(e.turn??0)}));for(let e of this.grass){for(let t=0;t<e.count;t++){if(e.getMatrixAt(t,r),!r.elements[5])continue;let a=r.elements[12],o=r.elements[14];i.some(e=>{let t=a-e.x,n=o-e.z;return Math.abs(t*e.c-n*e.s)<e.a&&Math.abs(t*e.s+n*e.c)<e.b})&&(this.cut.push([e,t,r.clone()]),e.setMatrixAt(t,n))}e.instanceMatrix.needsUpdate=!0}}peek(e){let t=Tb,n=this.grass.map(e=>e.instanceMatrix.array.slice());return this.open(e),()=>{this.open(t),this.grass.forEach((e,t)=>{e.instanceMatrix.array.set(n[t]),e.instanceMatrix.needsUpdate=!0})}}sow(e,t,n){let r=new gd({vertexColors:!0,roughness:.8,side:2});r.onBeforeCompile=e=>{e.uniforms.uWind=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 ip = instanceMatrix[3].xyz; float k = position.y * position.y * .55; transformed.x += k * (sin(uWind * 1.4 + ip.x * .5 + ip.z * .3) + .4 * sin(uWind * 3.6 + ip.x * 2.)); transformed.z += k * .5 * sin(uWind * 1.9 + ip.z * .6); }`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`)};let i=n6(77),a=new hi,o=new W,s=x3(t?13:9,3),c=Sv([x3(16,4).scale(1.5,2.6,1.5),x3(9,4).rotateY(1).scale(2,1.9,2)]);for(let[n,l,u]of[[s,t?15e3:6e3,!1],[c,t?900:420,!0]]){let s=new el(n,r,l),c=0;for(let e=0;c<l&&e<l*9;e++){let e=i()*6.283,t=Math.sqrt(i())*(u?34:25),n=Math.cos(e)*t*1.15+1,r=Math.sin(e)*t-1,l=r8(n,r),d=Math.max(l[0],l[1]);if(d>.42+i()*.25)continue;if(u){let e=Eb(n,r),a=e>.7&&e<2.6,o=e8(n,r)>9&&t>12;if(!(a&&i()<.5)&&!(o&&Cb(n*.35,r*.35)>.5)||Math.hypot(n-q.x,r-q.z)<3.6||n>-4&&n<4&&r>4)continue}let f=(u?.75+i()*.5:.62+i()*.75)*(1-d*.5);a.position.set(n,Y(n,r)-.015,r),a.rotation.set((i()-.5)*.2,i()*6.28,(i()-.5)*.2),a.scale.set(f,f*(.8+i()*.5),f),a.updateMatrix(),s.setMatrixAt(c,a.matrix);let p=Math.min(1,Math.max(0,(l[2]-.4)*2.6+(i()-.5)*.5));o.setRGB(.13+.2*p,.27+.075*p,.035+.025*p),u&&o.multiplyScalar(.86),s.setColorAt(c++,o)}s.count=c,s.receiveShadow=!0,s.castShadow=u&&t,s.computeBoundingSphere(),e.add(s),this.grass.push(s)}}},a8={x0:-2.05,x1:2.05,z0:-.05,z1:1.45},o8={x0:-4.3,x1:4.3,z0:-.7,z1:2.5},s8=[2.7,-.75,1.35,.47],c8=[-1.42,-.75,.55],l8={eat:`eating`,look:`looking around`,walk:`taking a walk`},u8=class{scene;pen=[];donkey;loaded=!1;load=null;rope;trail=[];r=n6(212);constructor(e,t,n,r,i){this.scene=e,t={...t,animations:[...t.animations,...((e,t)=>t.animations.filter(e=>/walk/i.test(e.name)).map(n=>{let r=n.clone();r.tracks=r.tracks.filter(e=>e.name.endsWith(`.quaternion`));for(let n of r.tracks){let r=n.name.slice(0,-11),i=e.scene.getObjectByName(r),a=t.scene.getObjectByName(r);if(!i||!a)continue;let o=i.quaternion.clone().multiply(a.quaternion.clone().invert()),s=new yn;for(let e=0;e<n.values.length;e+=4)s.fromArray(n.values,e).premultiply(o).toArray(n.values,e)}return r}))(t,n)]};let a=new W(.5,.36,.27);this.pen=[this.make(`goat`,t,.86,[-.4,.7]),this.make(`goat`,t,.8,[1,.5],a),this.make(`kid`,n,.84,[.3,1.1]),this.make(`kid`,n,.78,[1.3,1.2],new W(.62,.5,.42))],[[.92,.8,.62],[.42,.34,.3],[1,.94,.86],[.7,.46,.32],[.34,.33,.36],[1,.74,.5],[.6,.56,.54],[.85,.6,.48]].forEach((e,n)=>this.pen.push(this.make(`goat`,t,.76+n*.37%.14,[-3.6+n*1.13%7.2,.1+n*.77%2.2],new W(...e),u6,`goat`+(5+n)))),this.donkey=this.make(`donkey`,r,.86,[0,0]);let[o,s]=[m6.home[0]-1.85,m6.home[1]+.05];this.donkey.o.position.set(o,Y(o,s),s),this.donkey.yaw=Math.PI/2,this.donkey.o.add(i),i.position.set(0,.02,-.06),i.rotation.set(0,0,0),this.load=i.children.find(e=>e.name.includes(`load`))??null,this.rope=new nc(new cu(.009,.009,1,5),new gd({color:0xb59a6a,roughness:1})),e.add(this.rope),this.fit(()=>!1)}make(e,t,n,r,i,a=l6,o=``){let s=hy(t.scene);s.scale.setScalar(n);let c=ey(e,s,i);s.traverse(e=>{if(e.isMesh&&e.name!==`far`&&(e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,i)){let t=e=>{let t=e.clone();return t.color?.multiply(i),t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}});let l=new _m(s),u=e=>{let n=t.animations.find(t=>e.test(t.name));if(!n)return;let r=l.clipAction(n);return r.play().setEffectiveWeight(0),r.time=this.r()*n.duration,r},[d,f]=T6(a,...r);this.scene.add(s),s.position.set(d,Y(d,f),f);let p={eat:u(/graze/i),look:u(/idle/i),walk:u(/walk/i)};return p.look?.setEffectiveWeight(1),{id:e,o:s,mix:l,act:p,now:`look`,left:this.r()*4,yaw:this.r()*6.28,to:[d,f],hop:0,pace:0,on:!1,home:a,room:a===l6?a8:o8,need:o,tries:0,close:c,owe:0,odd:this.pen?.length%2==0,far:!1}}fit(e){this.pen.forEach((t,n)=>{t.on=e(t.need||(n?`kids`:`pen`)),this.show(t,t.on)}),this.donkey.o.visible=e(`donkey`)}get at(){return[this.donkey.o.position.x,this.donkey.o.position.z]}doing(e){return l8[e.now]}step(e,t,n,r=()=>!0){for(let t of this.pen)t.on&&this.wander(t,e,r);this.donkey.o.visible&&this.lead(e,t,n),this.rope.visible=this.donkey.o.visible&&!!t&&this.near(t),this.rope.visible&&this.tie(t),this.load&&(this.load.visible=this.loaded)}show(e,t){(t!==e.o.visible||!!e.o.parent!==t)&&(e.o.visible=t,t?this.scene.add(e.o):e.o.removeFromParent())}pose(e,t){e.owe+=t,e.odd=!e.odd,e.far&&e.odd||(this.blend(e,e.owe),e.owe=0)}blend(e,t){for(let n of[`eat`,`look`,`walk`]){let r=e.act[n];if(!r)continue;let i=r.getEffectiveWeight();r.setEffectiveWeight(i+(+(e.now===n)-i)*Math.min(1,t*6))}e.mix.update(t)}wander(e,t,n){let r=e.o.position,i=e.room;if((e.left-=t)<=0){let t=Math.random();e.act.walk&&e.now!==`walk`&&t<(e.id===`kid`?.72:.5)?(e.now=`walk`,e.left=14,e.to=T6(e.home,i.x0+Math.random()*(i.x1-i.x0),i.z0+Math.random()*(i.z1-i.z0))):(e.now=e.act.eat&&t<.8?`eat`:`look`,e.left=e.id===`kid`?1.2+Math.random()*3:3+Math.random()*6,e.id===`kid`&&t>.82&&(e.hop=1))}if(e.now===`walk`){let n=e.to[0]-r.x,a=e.to[1]-r.z,o=Math.hypot(n,a),s=Math.atan2(Math.sin(Math.atan2(n,a)-e.yaw),Math.cos(Math.atan2(n,a)-e.yaw));e.yaw+=s*Math.min(1,t*3.5);let c=this.pen.some(t=>t!==e&&t.on&&Math.hypot(t.o.position.x-r.x-Math.sin(e.yaw)*.4,t.o.position.z-r.z-Math.cos(e.yaw)*.4)<(t.id===`kid`&&e.id===`kid`?.5:.78));if(e.act.walk&&(e.act.walk.timeScale=e.id===`kid`?1.15:.85),o<.08||c&&e.tries>5)e.now=`look`,e.left=1.5+Math.random()*3,e.tries=0;else if(c)e.tries++,e.to=T6(e.home,i.x0+Math.random()*(i.x1-i.x0),i.z0+Math.random()*(i.z1-i.z0)),e.yaw+=s*t*2+t*1.2;else{let n=Math.min(o,t*(e.id===`kid`?.55:.5))*Math.max(0,1-Math.abs(s));r.x+=Math.sin(e.yaw)*n,r.z+=Math.cos(e.yaw)*n}}let[a,o]=E6(e.home,r.x,r.z),s=Math.max(i.x0,Math.min(i.x1,a)),c=Math.max(i.z0,Math.min(i.z1,o)),l=0;if(e.home===u6){let e=Math.hypot(s-c8[0],c-c8[1]);e<c8[2]&&(s=c8[0]+(s-c8[0])/(e||1)*c8[2],c=c8[1]+(c-c8[1])/(e||1)*c8[2]),l=s8[3]*(1-vn.smoothstep(Math.hypot(s-s8[0],c-s8[1]),s8[2]*.45,s8[2]))}(s!==a||c!==o)&&([r.x,r.z]=T6(e.home,s,c));let u=0;e.hop>0&&(e.hop-=t*1.1,u=Math.abs(Math.sin(e.hop*Math.PI*3))*.13*Math.max(0,e.hop),e.yaw+=t*2.4),r.y=Y(r.x,r.z)+u+l,e.o.rotation.y=e.yaw,this.show(e,n(r.x,r.z)),e.o.visible&&this.pose(e,t)}near(e){let t=this.donkey.o.position;return!e.hidden&&Math.hypot(e.x-t.x,e.z-t.z)<3.4}lead(e,t,n){let r=this.donkey,i=r.o.position,a=this.trail,o=0;if(t){Math.hypot(t.x-i.x,t.z-i.z)>9&&(a.length=0,i.x=t.x-Math.sin(t.yaw)*1.85,i.z=t.z-Math.cos(t.yaw)*1.85,r.yaw=t.yaw);let s=a.at(-1);for((!s||Math.hypot(t.x-s[0],t.z-s[1])>.12)&&a.push([t.x,t.z]);a.length>1&&Math.hypot(a[0][0]-i.x,a[0][1]-i.z)<.3;)a.shift();let c=Math.hypot(a[0][0]-i.x,a[0][1]-i.z);for(let e=1;e<a.length;e++)c+=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);let l=Math.atan2(a[0][0]-i.x,a[0][1]-i.z),u=Math.atan2(Math.sin(l-r.yaw),Math.cos(l-r.yaw)),d=[i.x+Math.sin(r.yaw)*.95,i.z+Math.cos(r.yaw)*.95],f=n.some(e=>e!==t&&!e.hidden&&Math.hypot(e.x-d[0],e.z-d[1])<.7)||Math.hypot(t.x-d[0],t.z-d[1])<.5;if(c>1.95&&!f){o=Math.min((c-1.8)*1.6,1.5),r.yaw+=u*Math.min(1,e*3.2);let t=o*e*Math.max(.1,Math.cos(u));i.x+=Math.sin(r.yaw)*t,i.z+=Math.cos(r.yaw)*t}}r.pace+=(o-r.pace)*Math.min(1,e*6),r.now=r.pace>.12?`walk`:`look`,r.act.walk&&(r.act.walk.timeScale=Math.max(.5,r.pace/.95)),i.y=Y(i.x,i.z),r.o.rotation.y=r.yaw,this.blend(r,e)}tie(e){let t=this.donkey,n=t.o.scale.x,r=new V(e.x+Math.sin(e.yaw+1.7)*.27,Y(e.x,e.z)+.88,e.z+Math.cos(e.yaw+1.7)*.27),i=t.o.getObjectByName(`Head`),a=(i?i.getWorldPosition(new V).add(new V(Math.sin(t.yaw)*.1,-.06,Math.cos(t.yaw)*.1)):t.o.position.clone().add(new V(Math.sin(t.yaw)*.8*n,1.2*n,Math.cos(t.yaw)*.8*n))).sub(r),o=a.length();this.rope.position.copy(r).addScaledVector(a,.5),this.rope.scale.set(1,o,1),this.rope.quaternion.setFromUnitVectors(new V(0,1,0),a.normalize())}},d8=.3,f8=-15,p8=-21,m8=.25,h8=184,g8=120,_8=22080,v8=(e,t)=>Math.min(183,Math.max(0,Math.round((e-f8)/m8)))+h8*Math.min(119,Math.max(0,Math.round((t-p8)/m8))),y8=class{gap=new Float32Array(_8);g=new Float32Array(_8);up=new Int32Array(_8);seen=new Uint32Array(_8);shut=new Uint32Array(_8);run=0;heap=[];f=new Float32Array(_8);solids;constructor(e){this.solids=e;for(let t=0;t<g8;t++)for(let n=0;n<h8;n++)this.gap[t*h8+n]=Math.min(9,...e.map(e=>hb(e,f8+n*m8,p8+t*m8)))}room(e,t,n=[]){let r=9;for(let n of this.solids)Math.abs(n.x-e)>9||Math.abs(n.z-t)>9||(r=Math.min(r,hb(n,e,t)));for(let i of n)r=Math.min(r,hb(i,e,t));return r}clear(e,t,n,r){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),a=Math.ceil(i/.12);for(let i=1;i<a;i++){let o=e[0]+(t[0]-e[0])*i/a,s=e[1]+(t[1]-e[1])*i/a;if(this.gap[v8(o,s)]<.4||n.some(e=>hb(e,o,s)<.3)||r.some(e=>hb(e,o,s)<.3))return!1}return!0}way(e,t,n=[],r=[]){if(this.clear(e,t,n,r))return[t];let{g:i,up:a,seen:o,shut:s,f:c,heap:l}=this,u=++this.run,d=v8(...e),f=v8(...t),p=f%h8,m=f/h8|0;l.length=0;let h=e=>{let t=l.push(e)-1;for(;t;){let e=t-1>>1;if(c[l[e]]<=c[l[t]])break;[l[e],l[t]]=[l[t],l[e]],t=e}},g=()=>{let e=l[0],t=l.pop();if(l.length){l[0]=t;for(let e=0;;){let t=e*2+1;if(t>=l.length||(t+1<l.length&&c[l[t+1]]<c[l[t]]&&t++,c[l[t]]>=c[l[e]]))break;[l[t],l[e]]=[l[e],l[t]],e=t}}return e},_=e=>{let t=Math.abs(e%h8-p),n=Math.abs((e/h8|0)-m);return Math.max(t,n)+.414*Math.min(t,n)};i[d]=0,a[d]=-1,o[d]=u,c[d]=_(d),h(d);let v=d,y=_(d);for(;l.length;){let l=g();if(s[l]===u)continue;if(s[l]=u,l===f){v=f;break}let d=_(l);d<y&&(y=d,v=l);let p=l%h8,m=l/h8|0;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){let g=p+f,v=m+d;if(!f&&!d||g<0||v<0||g>=h8||v>=g8)continue;let y=v*h8+g;if(s[y]===u)continue;let b=f8+g*m8,x=p8+v*m8,S=Math.hypot(b-e[0],x-e[1])<.5||Math.hypot(b-t[0],x-t[1])<.5,C=this.gap[y];for(let e of n)C=Math.min(C,hb(e,b,x));if(C<.3&&!S)continue;let w=(f&&d?1.414:1)*(1+2.5*Math.max(0,.55-C)+(C<.05?30:0));for(let e of r)hb(e,b,x)<.38&&(w+=7);let T=i[l]+w;o[y]===u&&i[y]<=T||(o[y]=u,i[y]=T,a[y]=l,c[y]=T+_(y),h(y))}}let b=[];for(let e=v;e!==-1;e=a[e])b.push([f8+e%h8*m8,p8+(e/h8|0)*m8]);b.reverse(),b[0]=e,v===f&&(b[b.length-1]=t);let x=[];for(let e=0;e<b.length-1;){let t=b.length-1;for(;t>e+1&&!this.clear(b[e],b[t],n,r);)t--;x.push(b[t]),e=t}return x.length?x:[t]}},b8={drive:1,watch:1,unload:3,haul:2,dig:5},x8=[...[-.74,-1.16,-1.58,-2].flatMap(e=>[-.32,.32].map(t=>[t,.655,e])),...[-1.62,-2.02,-.78,-1.2].flatMap(e=>[-.32,.32].map(t=>[t,.935,e])),...[-1.62,-2.02].flatMap(e=>[-.32,.32].map(t=>[t,1.21,e]))],S8={12:[0,1,2,3,4,5,6,7,8,9,10,11],16:[0,1,2,3,4,5,6,7,12,13,14,15,8,9,10,11],20:[0,1,2,3,4,5,6,7,12,13,14,15,8,9,10,11,16,17,18,19]},C8=[0,1,2,3,4,5,6,7].map(e=>e<4?[e,e+12]:[e,e+4,e+12]),w8={x:.55,z:1.75},T8={x:-1.55,z:1.75},E8=.5,ex={idle:`taking a breather`,walk:`walking`,carry:`carrying yam`,hold:`waiting with a crate`,dig:`moulding up a yam hill`,lean:`resting on the hoe`,talk:`reasoning`,harvest:`digging out yam`,plant:`planting`,run:`hurrying`},tx=(e,t)=>{let n=Math.floor(t/3)%2;return{k:`world`,x:e.x+(t%3-1)*.66+Math.sin(t*7.3)*.02,y:Math.floor(t/6)*.275,z:e.z-n*.42,turn:(n?0:Math.PI)+Math.sin(t*5.1)*.05}},nx=[.45,-.45,1.02,-1.02].map(e=>[J.x+e,J.z+.9]),rx=e=>e>.4?2:e>.1?1:``,ix=class{p=[];d=[0];length;constructor(e){for(let t=1;t<e.length-2;t++)for(let n=0;n<24;n++){let r=n/24,i=(e,t,n,i)=>.5*(2*t+(n-e)*r+(2*e-5*t+4*n-i)*r*r+(3*t-e-3*n+i)*r**3);this.p.push([0,1].map(n=>i(e[t-1][n],e[t][n],e[t+1][n],e[t+2][n])))}this.p.push(e[e.length-2]);for(let e=1;e<this.p.length;e++)this.d.push(this.d[e-1]+Math.hypot(this.p[e][0]-this.p[e-1][0],this.p[e][1]-this.p[e-1][1]));this.length=this.d.at(-1)}at(e){let t=1;for(;t<this.d.length-1&&this.d[t]<e;)t++;let n=this.p[t-1],r=this.p[t],i=Math.min(1,Math.max(0,(e-this.d[t-1])/(this.d[t]-this.d[t-1])));return{x:n[0]+(r[0]-n[0])*i,z:n[1]+(r[1]-n[1])*i}}},ax=[q.x,q.z],ox=e=>T6(q,0,e),sx=new ix([ox(-8),ax,ox(4.5),b6[2],b6[1],b6[0],[-62,19]]),cx=new ix([[60,10],[46,11],[30,12],[14,9.6],[7,7.3],[1.9,5.3],ax,ox(6)]),lx=class{x=q.x;z=q.z;turn=q.turn;state=`loading`;gate=1;speed=0;s=0;clock=0;sold=0;trips=0;cap=12;carried=0;fast=1;stay=14;hurry=!1;door=0;opening=!1;aboard=!1;paid=()=>{};bed=Array(x8.length).fill(null);booked=0;crew=!1;get slot(){return S8[this.cap].find(e=>!this.bed[e])??-1}get load(){return this.bed.filter(e=>e&&e.yams).length}get parked(){return this.state===`loading`||this.state===`full`||this.state===`unloading`}leave(){this.state=`out`,this.hurry=!1,this.s=0,this.speed=0}step(e){let t=+(this.state===`loading`||this.state===`unloading`);if(this.gate+=Math.max(-e/.9,Math.min(e/.9,t-this.gate)),this.door+=Math.max(-e/.55,Math.min(e/.55,+!!this.opening-this.door)),this.state===`unloading`&&this.bed.every(e=>!e)&&(this.state=`loading`),this.state===`loading`&&(S8[this.cap].every(e=>this.bed[e]?.yams)||this.hurry&&this.load>0&&!this.booked)&&this.bed.every(e=>!e||e.t>=1)&&(this.state=`full`),this.state===`market`&&(this.clock-=e)<=0&&(this.state=`home`,this.s=0,this.speed=7*this.fast),this.state!==`out`&&this.state!==`home`)return;let n=this.state===`out`?sx:cx,r=n.length-this.s,i={x:this.x,z:this.z};this.speed=this.state===`out`?Math.min(7*this.fast,this.speed+1.5*e):Math.min(7*this.fast,Math.sqrt(2.6*r)+.12),this.s=Math.min(n.length,this.s+this.speed*e);let a=n.at(this.s),o=n.at(Math.max(0,this.s-1.2)),s=n.at(Math.min(n.length,this.s+1.2)),c=this.s>n.length-.02&&this.state===`home`?q.turn:Math.atan2(s.x-o.x,s.z-o.z),l=Math.atan2(Math.sin(c-this.turn),Math.cos(c-this.turn));if(this.x=a.x,this.z=a.z,this.turn=this.state===`home`&&this.s<3?c:this.turn+l*Math.min(1,e*4),Math.hypot(this.x-i.x,this.z-i.z)>20&&(this.turn=c),r<.02){if(this.speed=0,this.state===`out`){this.state=`market`,this.clock=this.stay/this.fast,this.trips++,this.carried=this.load,this.sold+=this.load;for(let e of this.bed)e&&(e.yams=0)}else{this.x=q.x,this.z=q.z,this.turn=q.turn,this.state=`unloading`;let e=this.carried;this.carried=0,this.paid(e)}}}},ux=class{shop=0;shelf=[null,null,null,null];onSale=()=>{};onVisit=()=>{};wish=()=>``;passing=!1;pen=!1;pasture=!1;upper=!1;fed=0;party=0;front;behind=T6(q,.55,-4.55);hills;crates=[];yams=[];truck=new lx;full=[];empty=[];crew=[];ground;time=0;boost={dig:1,crate:1,walk:1,grow:1,drive:1};plots=0;wantCap=12;deck=0;onHire=()=>{};onLand=()=>{};r=n6(4242);planned=0;tail;byFull;byEmpty;queue;constructor(e=12,t=8,n=0,r=12){this.truck.cap=this.wantCap=r;let i=n6(77);this.hills=function(){let e=n6(31),t=[];for(let n=0;n<7;n++)for(let r=0;r<8;r++){let[i,a]=tb(-y6.w/2+1+r*(y6.w-2)/7+(e()-.5)*.22,-y6.d/2+.9+n*(y6.d-1.8)/6+(e()-.5)*.22);t.push({x:i,z:a,stage:n<3?3:n<5?2:1,turn:e()*6.28,size:.9+e()*.2})}return t}().map((e,t)=>({x:e.x,z:e.z,turn:e.turn,size:e.size,state:e.stage===3?`ripe`:`grow`,g:e.stage===3?1:e.stage===2?.45+i()*.4:.03+i()*.25,care:0,heap:1,vine:1,by:null,new:!0}));for(let e of this.hills)e.care=e.g>.6?2:+(e.g>.3);for(let e of[34,45])Object.assign(this.hills[e],{state:`bare`,heap:0,vine:0,g:0});this.survey();let a=([e,t])=>({x:e,z:t,by:null,line:[]}),o=e=>[a([e.x,e.z+E8]),a([e.x,e.z-.42-E8])];this.tail=a(T6(q,0,-3.1)),this.byFull=o(w8),this.byEmpty=o(T8),this.queue=[[.65,-.1],[-.45,-.1],[-1.55,-.1],[.6,-1.05],[-.5,-1.05],[-1.6,-1.05],[-2.75,-.6],[-3.15,1.6],[-3.3,2.7],[-2.9,-1.7]].map(e=>a(e)),this.front=[1,-1].map(e=>a([J.x+e*.7,J.z+.9+E8]));let s=(e,t)=>{let n={id:this.crates.length,yams:t,at:e,t:1,secs:1,slide:!1,by:null};return this.crates.push(n),n};for(let e of S8[r].slice(0,t))this.truck.bed[e]=s({k:`truck`,x:x8[e][0],y:x8[e][1],z:x8[e][2],turn:0},8);for(let e=0;e<n;e++)this.full.push(s(tx(w8,e),8));for(let t=0;t<e;t++)this.empty.push(s(tx(T8,t),0))}survey(){this.ground=new y8([...db(this.plots),...this.hills.map(e=>({x:e.x,z:e.z,r:.36})),{x:w8.x,z:w8.z-.21,turn:0,a:.95,b:.38},{x:T8.x,z:T8.z-.21,turn:0,a:.95,b:.38}]);for(let e of this.crew)e.path=[]}expand(e=!1){let t=n6(91+this.plots);for(let n of ib(this.plots))this.hills.push({...n,state:`grow`,g:.4+t()*.45,care:1,heap:+!!e,vine:+!!e,by:null,new:!0,rise:e?void 0:-4-t()*5});if(this.plots++,!e)for(let e=0;e<4;e++){let e=this.room(this.empty),t={id:this.crates.length,yams:0,at:tx(T8,e),t:1,secs:1,slide:!1,by:null};this.crates.push(t),this.empty[e]=t}this.survey(),this.onLand()}refit(){let e=this.truck,t=e.bed.filter(e=>e),n=this.wantCap-e.cap;e.cap=this.wantCap;for(let e=0;e<n;e++){let e={id:this.crates.length,yams:0,at:{k:`truck`,x:0,y:0,z:0,turn:0},t:1,secs:1,slide:!1,by:null};this.crates.push(e),t.push(e)}e.bed.fill(null),S8[e.cap].forEach((n,r)=>{let i=t[r];if(!i)return;e.bed[n]=i;let[a,o,s]=x8[n];i.at={k:`truck`,x:a,y:o,z:s,turn:0},i.t=1})}quick(e){return/^(dig|harvest|plant)$/.test(e)?this.boost.dig:/^(lift|lower|load|pull)/.test(e)?this.boost.crate:1}get ripe(){return this.hills.filter(e=>e.state===`ripe`).length}add(e,t,n,r,i=1,a=.92,o){let s={name:e,x:t,z:n,yaw:0,size:i,speed:a,likes:r,clip:`idle`,say:``,hold:[],hidden:!1,doing:``,moved:0,job:null,act:null,path:[],left:0,spot:null,stuck:0,best:1e9,wait:0,jam:0,own:o};return this.crew.push(s),s}move(e,t,n,r=!1){e.at=t,e.t=0,e.secs=n,e.slide=r}room(e){let t=0;for(;e[t]||t>=6&&e[t-6]?.at.k!==`world`;)t++;return t}top(e){for(let t=e.length-1;t>=0;t--){let n=e[t];if(n&&!n.by&&n.t>=1&&n.at.k===`world`&&!e[t+6])return t}return-1}count(e){return e.filter(e=>e&&!e.by&&e.at.k===`world`).length}take(e,t,n=.14){for(let e of[this.full,this.empty,this.truck.bed,this.shelf]){let n=e.indexOf(t);n>=0&&(e[n]=null)}t.by=e,this.move(t,{k:`hand`,w:e,n:e.hold.length},n),e.hold.push(t)}*lift(e,t,n){let r=!1,i=t.at;yield{do:`lift${rx(i.y)}`,secs:1.46,face:[i.x,i.z],say:n,tick:n=>{!r&&n>.45&&(r=!0,this.take(e,t))}}}*lower(e,t,n){let r=!1;yield{do:`lower${rx(t.y)}`,secs:1.36,face:[t.x,t.z],say:n,tick:n=>{!r&&n>.57&&(r=!0,e.hold.splice(0).forEach((e,n)=>{e.by=null,this.move(e,{...t,y:t.y+n*.275},.12)}))}}}*stand(e,t,n,r,i){if(Math.hypot(n[0]-e.x,n[1]-e.z)>2.4&&(yield{go:n,how:r,say:i,within:2.2}),t.by!==e&&(t.by||t.line.length)){t.line.push(e);let a=this.queue.filter(e=>!e.by).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0],o=t===this.tail?this.behind:null;for(o&&t.line[0]===e&&(a=void 0),a&&(a.by=e,e.spot=a,yield{go:[a.x,a.z],how:r,say:i,slack:.5});t.by||t.line[0]!==e;)if(o&&t.line[0]===e&&Math.hypot(o[0]-e.x,o[1]-e.z)>.6){if(a&&=(a.by=null,void 0),yield{go:o,how:r,say:i,slack:.5},!t.by)break;yield{do:r===`carry`?`hold`:`idle`,secs:.1,face:n,say:`next in line`}}else yield{do:r===`carry`?`hold`:`idle`,secs:t.line[0]===e?.1:.4,face:n,say:t.line[0]===e?`next in line`:`waiting a turn`};t.line.shift(),a&&(a.by=null)}t.by=e,t.gone=!1,e.spot=t,[t.x,t.z]=n,yield{go:n,how:r,say:i}}beside(e,t){let n=tx(e,t);return[n.x,Math.floor(t/3)%2?n.z-E8:n.z+E8]}*toPile(e,t,n,r,i,a){let o=Math.floor(r/3)%2,s=tx(n,r);yield*this.stand(e,t[o],[s.x,o?s.z-E8:s.z+E8],i,a),yield{do:i===`carry`?`hold`:`idle`,secs:.28,face:[s.x,s.z],say:a}}*toTail(e,t,n,r){let i=T6(q,x8[t][0],-3.1);yield*this.stand(e,this.tail,i,n,r),yield{do:n===`carry`?`hold`:`idle`,secs:.28,face:T6(q,x8[t][0],0),say:r}}leave(e){e.spot?.by===e&&(e.spot.gone=!0,e.spot.since=0,e.spot=null)}clearSpots(e){for(let t of[this.tail,...this.byFull,...this.byEmpty,...this.front])t.gone&&t.by&&((t.since=(t.since??0)+e)>3||t.by.hidden||Math.hypot(t.by.x-t.x,t.by.z-t.z)>.85)&&(t.by=null,t.gone=!1)}onGive=()=>{};*meet(e,t,n,r){e.wants=n,e.from=null,yield{go:t,say:r,within:2.3,until:()=>!!e.from},e.wants=null,yield*this.accept(e,r)}*accept(e,t){let n=e.from;if(!n)return;let r=this.time+9,i=()=>Math.hypot(n.x-e.x,n.z-e.z)<1.02;for(;e.from===n&&!i()&&this.time<r;){let a=Math.hypot(e.x-n.x,e.z-n.z)||1;yield{go:[n.x+(e.x-n.x)/a*.92,n.z+(e.z-n.z)/a*.92],say:t,until:()=>i()||e.from!==n||this.time>r}}for(;e.from===n&&this.time<r+2;)yield{do:`idle`,secs:.1,face:[n.x,n.z],say:`taking the crate over`};e.from=null,e.hold.length&&(yield{do:`hold`,secs:.45,face:[n.x,n.z],say:`taking the crate over`})}taker(e,t,n){if(this.ground.room(e.x,e.z)<.5)return;let r=t=>Math.hypot(t.x-e.x,t.z-e.z);return this.crew.filter(i=>i!==e&&i.wants===t&&!i.from&&!i.hold.length&&!i.hidden&&r(i)<8&&r(i)<Math.hypot(i.x-n[0],i.z-n[1])+2.5).sort((e,t)=>r(e)-r(t))[0]}*offer(e,t,n,r){yield{go:n,how:`carry`,say:r,within:2.3,until:()=>!!this.taker(e,t,n)};let i=this.taker(e,t,n);if(!i)return;i.from=e,i.wants=null;let a=this.time+8.5,o=()=>Math.hypot(i.x-e.x,i.z-e.z),s=`handing a crate over`;for(;o()>1.06&&this.time<a&&i.from===e;)yield{do:`hold`,secs:.1,face:[i.x,i.z],say:s};if(o()>1.12||i.from!==e){i.from===e&&(i.from=null);return}yield{do:`hold`,secs:.3,face:[i.x,i.z],say:s};let c=e.hold.pop();c.by=i,this.move(c,{k:`hand`,w:i,n:i.hold.length},.5),i.hold.push(c),i.from=null,this.onGive(),yield{do:e.hold.length?`hold`:`idle`,secs:.6,face:[i.x,i.z],say:s}}*fetch(e){if(this.truck.state===`unloading`&&(!this.tail.by||this.top(this.empty)<0)){let t=this.loose();if(t>=0&&C8[t].filter(e=>this.truck.bed[e]).length===1){yield*this.pull(e,t,`getting an empty crate off the truck`);return}}let t=`getting an empty crate`,n=this.top(this.empty);if(n<0){yield{do:`idle`,secs:1,say:`waiting for an empty crate`};return}let r=this.empty[n];r.by=e,yield*this.meet(e,this.beside(T8,n),`empty`,t),e.hold.length?r.by=null:(yield*this.toPile(e,this.byEmpty,T8,n,`walk`,t),yield*this.lift(e,r,t),this.leave(e))}corner(e,t,n){let r=[e.x+n,e.z],i=1e9;for(let a=0;a<4;a++){let o=Math.PI/4+a*Math.PI/2+.12,s=[e.x+Math.sin(o)*n,e.z+Math.cos(o)*n],c=this.ground.room(...s),l=Math.hypot(s[0]-t.x,s[1]-t.z)+(c<.35?50:0)+this.crew.filter(e=>e!==t&&Math.hypot((e.act&&`go`in e.act?e.act.go[0]:e.x)-s[0],(e.act&&`go`in e.act?e.act.go[1]:e.z)-s[1])<1.1).length*20+this.crates.filter(e=>e.at.k===`world`&&Math.hypot(e.at.x-s[0],e.at.z-s[1])<.8).length*20;l<i&&(i=l,r=s)}return r}help(e){return e.state!==`ripe`||e.by||e.dug!==void 0||e.rise!==void 0?!1:(e.dug=0,!0)}*dig(e,t){if(!e.hold.length&&(yield*this.fetch(e),!e.hold.length)){t.by=null;return}let n=this.corner(t,e,1.27),r=Math.atan2(t.x-n[0],t.z-n[1]),i=[t.x,t.z],a=e.hold[0];yield{go:n,how:`carry`,say:`taking an empty crate to the field`};let o=Math.round((r+.12)/(Math.PI/2)+.5)*(Math.PI/2)-.12,s=[o,o-Math.PI/2].map(e=>[n[0]+Math.sin(e)*E8,n[1]+Math.cos(e)*E8]),c=this.ground.room(...s[0])>this.ground.room(...s[1])?s[0]:s[1],l=Math.atan2(c[0]-n[0],c[1]-n[1]);yield{do:`hold`,secs:.4,face:c,say:`setting the crate down`},yield*this.lower(e,{k:`world`,x:c[0],y:0,z:c[1],turn:l},`setting the crate down`),t.dug===void 0&&(yield{do:`dig`,secs:5.1,face:i,say:`opening a ripe yam hill`,tick:e=>{t.vine=Math.max(.12,1-e*2.9),t.heap=1-.4*e,e>.7&&(t.left=8)}}),yield{go:[t.x-Math.sin(r)*.98+(n[0]-c[0])*.36,t.z-Math.cos(r)*.98+(n[1]-c[1])*.36],say:`digging out yam`};for(let n of[0,1,2,3]){let o=null;yield{do:`harvest`,secs:2.5,face:i,say:`digging out yam`,tick:i=>{if(!o&&i>.46&&(o=[0,1].map(i=>({x:t.x-Math.sin(r)*.25,z:t.z-Math.cos(r)*.25,to:a,i:n*2+i,t:0,by:e})),this.yams.push(...o),t.left=6-n*2),o&&i>.7)for(let e of o)e.by=null;t.heap=.6-.15*(n+i),t.vine=.12*Math.max(0,1-n-i)}}}t.state=`bare`,t.dug=void 0,t.left=0,t.heap=0,t.vine=0,t.g=0,yield{go:n,say:`lifting a full crate`},t.by=null,yield{do:`idle`,secs:.12,face:c,say:`lifting a full crate`},yield*this.lift(e,a,`lifting a full crate`),yield*this.deliver(e)}get keeper(){return this.shop?this.crew.find(e=>e.likes.includes(`stock`))??null:null}get kept(){return this.keeper&&this.shelf.filter((e,t)=>!e&&t<this.shelves).length>this.shelves/2?1:0}*deliver(e){let t=this.truck,n=e.hold[0],r=this.kept>this.count(this.full)&&e.doing!==`haul`;if(!r&&t.state===`loading`&&!t.hurry&&t.load+t.booked<t.cap){let r=`loading the truck`;t.booked++,yield*this.stand(e,this.tail,T6(q,0,-3.35),`carry`,`carrying yam to the truck`);let i=t.slot,[a,o,s]=x8[i];yield{go:T6(q,a,-3.1),how:`carry`,say:r},yield{do:`hold`,secs:.2,face:T6(q,a,0),say:r};let c=!1;yield{do:o>.8?`load1`:`load`,secs:1.46,face:T6(q,a,0),say:r,tick:r=>{!c&&r>.66&&(c=!0,t.bed[i]=n,t.booked--,e.hold.shift(),n.by=null,this.move(n,{k:`truck`,x:a,y:o,z:s,turn:0},.25+Math.abs(s+2.24)*.55,!0))}},this.leave(e);return}if(!r&&this.shop&&e.likes.length&&!e.likes.includes(`drive`)&&(!this.keeper||e===this.keeper)&&this.shelf.some((e,t)=>!e&&t<this.shelves)&&!this.busy(t=>t!==e&&t.doing===`stock`)){e.doing=`stock`,yield*this.shelve(e,n);return}if(yield*this.offer(e,`full`,this.beside(w8,0),`stacking yam by the road`),!e.hold.length)return;let i=`stacking yam by the road`,a=this.room(this.full);this.full[a]=n,yield*this.toPile(e,this.byFull,w8,a,`carry`,i),yield*this.lower(e,tx(w8,a),i),this.leave(e)}*haul(e){let t=`fetching yam from the roadside`,n=this.top(this.full);if(n<0)return;let r=this.full[n];r.by=e,yield*this.meet(e,this.beside(w8,n),`full`,t),e.hold.length?r.by=null:(yield*this.toPile(e,this.byFull,w8,n,`walk`,t),yield*this.lift(e,r,t),this.leave(e)),yield*this.deliver(e)}get shelves(){return this.shop&&this.shop+1}*toShelf(e,t,n,r){let[i,a]=nx[t];yield*this.stand(e,this.front[t%2],[i,a+E8],n,r),yield{do:n===`carry`?`hold`:`idle`,secs:.28,face:[i,a],say:r}}*stock(e){let t=`taking yam to the cook shop`,n=this.top(this.full),r=this.full[n];r.by=e,yield*this.meet(e,this.beside(w8,n),`full`,t),e.hold.length?r.by=null:(yield*this.toPile(e,this.byFull,w8,n,`walk`,t),yield*this.lift(e,r,t),this.leave(e)),e.hold.length&&(yield*this.shelve(e,e.hold[0]))}*shelve(e,t){let n=`taking yam to the cook shop`,r=this.shelf.findIndex((e,t)=>!e&&t<this.shelves);r<0?(e.doing=`dig`,yield*this.deliver(e)):(this.shelf[r]=t,yield*this.toShelf(e,r,`carry`,n),yield*this.lower(e,{k:`world`,x:nx[r][0],y:.1,z:nx[r][1],turn:0},n),this.leave(e))}seats=[null,null];*sit(e,t,n=()=>!1){let r=this.seats.indexOf(null);if(r<0)return;this.seats[r]=e;let i=r?1:-1,a=[o6.x+i*.62,o6.z-i*.05],o=`playing dominoes`;yield{go:[a[0]+i*.3,a[1]+.55],slack:.3,say:`going to the domino table`},yield{go:a,ghost:!0,say:o};for(let e=0;e<t&&!n()&&this.party<=0;e+=3)yield{do:`sit`,secs:3,face:[o6.x,o6.z],say:o};yield{go:[a[0]+i*.3,a[1]+.55],ghost:!0,say:`getting up from the table`},this.seats[r]=null}open(e){this.party=e;for(let e=0;e<this.shelves;e++){if(this.shelf[e])continue;let t=this.top(this.full)>=0?this.full:this.empty,n=this.top(t),r=t[n];if(!r)break;t[n]=null,r.yams=8,r.by=null,r.t=1,r.at={k:`world`,x:nx[e][0],y:.1,z:nx[e][1],turn:0},this.shelf[e]=r}}*visit(e,t){e.hidden=!0,this.onVisit(e);let n=()=>this.shelf.find(e=>e&&!e.by&&e.t>=1&&e.at.k===`world`&&e.yams>=8)??void 0,r=n();if(this.party>0&&this.shop>t){r&&(r.by=e),e.x=g6[0]+6-t*1.2,e.z=g6[1]-1.4,e.yaw=1.8,e.hidden=!1,yield{go:h6,ghost:!0,say:`coming to the opening of the shop`};for(let t=0;!r&&t<4&&this.party>0;t++)yield*this.gather(e,6),(r=n())&&(r.by=e)}else if(this.shop<=t||!r){yield{do:`idle`,secs:1+t*.7};return}if(!e.hidden&&!r){yield{go:_6,how:`carry`,say:`walking home`},yield{go:v6,ghost:!0,how:`carry`,say:`walking home`};return}if(!r)return;if(r.by=e,e.hidden&&(e.x=g6[0]-t,e.z=g6[1]+t*.3,e.yaw=1.8,e.hidden=!1,yield{go:h6,ghost:!0,say:`coming up the road to buy yam`}),e.hold.length){let t=this.room(this.empty),n=`bringing back an empty crate`;this.empty[t]=e.hold[0],yield*this.toPile(e,this.byEmpty,T8,t,`carry`,n),yield*this.lower(e,tx(T8,t),n),this.leave(e)}if(this.shop>1&&this.party<=0){r.by=null,yield*this.sit(e,24+t*9),r=n();for(let e=0;!r&&e<30;e++)yield{go:[J.x+.5-t*.7,J.z+2.1],slack:.6,say:`waiting for more yam`},yield{do:`idle`,secs:3,face:[J.x,J.z],say:`waiting for more yam`},r=n();if(!r){yield{go:_6,say:`walking home`},yield{go:v6,ghost:!0,say:`walking home`},e.hidden=!0;return}r.by=e}let i=this.shelf.indexOf(r),a=[J.x,J.z];yield*this.toShelf(e,i,`walk`,`choosing yam at the cook shop`),yield{do:`talk`,secs:3.2,face:a,say:`buying yam${this.wish(e)} from Miss Ivy`},yield*this.lift(e,r,`buying yam${this.wish(e)} from Miss Ivy`),r.sold=!0,this.onSale(e),this.leave(e),this.party>0&&(yield*this.gather(e)),yield{go:_6,say:`carrying yam home`},yield{go:v6,ghost:!0,say:`carrying yam home`},e.hidden=!0,r.yams=0,r.sold=!1}neighbour(e,t=1){let n=this.crew.filter(e=>e.guest).length,r=this.add(e,g6[0],g6[1],[],t,1,e=>this.visit(e,n)),i={id:this.crates.length,yams:0,at:{k:`hand`,w:r,n:0},t:1,secs:1,slide:!1,by:r};return r.guest=r.hidden=!0,r.hold.push(i),this.crates.push(i),r}*gather(e,t=1e9){let n=this.crew.indexOf(e),r=n%2,i=((n>>1)-(this.crew.length-2)/4)*.32+r*.16,a=[J.x+.3+Math.sin(i)*(2.7+r*.9),J.z+.7+Math.cos(i)*(2.1+r*.8)],o=n%3?[J.x,J.z]:[a[0]+(i>0?-1:1),a[1]+.55],s=e.hold.length>0,c=this.time+t;for(yield{go:a,how:s?`carry`:`walk`,slack:.9,say:`coming to the opening of the shop`};this.party>0&&this.time<c;)yield{do:s?`hold`:(n+Math.floor(this.time/5))%3?`idle`:`talk`,secs:2+n%3,face:o,say:`at the opening of the cook shop`}}get served(){return this.crew.some(e=>e.guest&&!e.hidden&&e.say.startsWith(`buying`))}loose(){let e=this.truck.bed;for(let t of[7,6,5,4,3,2,1,0])if(e[t]&&C8[t].every(t=>!e[t]?.by))return t;return-1}*pull(e,t,n){let r=this.truck,i=C8[t].map(e=>r.bed[e]).filter(e=>e).slice(-2),[a]=x8[t];for(let t of i)t.by=e;yield*this.toTail(e,t,`walk`,n);let o=!1,s=!1;yield{do:`pull`,secs:1.36,face:T6(q,a,0),say:n,tick:t=>{if(!o&&t>.1&&(o=!0,i.forEach(e=>this.move(e,{k:`truck`,x:a,y:e.at.y,z:-2.2,turn:0},.42,!0))),!s&&t>.43){s=!0;for(let t of i)this.take(e,t)}}},r.state===`unloading`&&r.bed.every(e=>!e)&&(r.state=`loading`),this.leave(e)}*unload(e){let t=this.loose();if(t<0||(yield*this.pull(e,t,`taking the empty crates off`),yield*this.offer(e,`empty`,this.beside(T8,0),`stacking empty crates`),!e.hold.length))return;let n=0;for(;this.empty[n]||e.hold.length>1&&this.empty[n+6]||n>=6&&this.empty[n-6]?.at.k!==`world`;)n++;e.hold.forEach((e,t)=>{this.empty[n+t*6]=e}),yield*this.toPile(e,this.byEmpty,T8,n,`carry`,`stacking empty crates`),yield*this.lower(e,tx(T8,n),`stacking empty crates`),this.leave(e)}*plant(e,t){let n=[t.x,t.z];t.state===`bare`&&(yield{go:this.corner(t,e,1.27),say:`going to make a new hill`},yield{do:`dig`,secs:6.8,face:n,say:`heaping up a new hill`,tick:e=>{t.heap=e}},t.heap=1,t.state=`ready`);let r=Math.atan2(t.x-e.x,t.z-e.z);yield{go:Math.hypot(t.x-e.x,t.z-e.z)>1.6?this.corner(t,e,.98):[t.x-Math.sin(r)*.98,t.z-Math.cos(r)*.98],say:`bringing a yam head to plant`},yield{do:`plant`,secs:2.75,face:n,say:`planting a yam head`},t.state=`grow`,t.g=0,t.care=0,t.vine=1,t.by=null,yield{do:`idle`,secs:.5,face:n,say:`planting a yam head`}}*tend(e,t){yield{go:this.corner(t,e,1.27),say:`going to mould up a hill`},yield{do:`dig`,secs:5.1,face:[t.x,t.z],say:`moulding up a yam hill`},t.care++,t.by=null,this.r()<.45&&(yield{do:`lean`,secs:4,face:[t.x,t.z],say:`resting on the hoe`})}*drive(e){let t=this.truck,n=T6(q,-1.5,-.3),r=T6(q,-1.12,.02),i=T6(q,-.36,.02),a=T6(q,-.36,9);for(yield{go:n,say:`going to the truck`},t.opening=!0,yield{do:`idle`,secs:.75,face:T6(q,-.9,.5),say:`opening the door`},yield{go:r,ghost:!0,say:`getting in the truck`},e.hidden=!0,e.ride=.01,yield{do:`walk`,secs:.42,face:i,say:`getting in the truck`,tick:t=>{e.ride=Math.max(.01,t*.5)}},yield{do:`drive`,secs:.6,face:a,say:`getting in the truck`,tick:t=>{e.ride=.5+t*.5}},e.ride=1,t.aboard=!0,t.opening=!1,yield{do:`drive`,secs:.7,say:`starting the truck`},t.leave();!t.parked;)yield{do:`drive`,secs:.1,say:t.state===`market`?`selling yam at the market`:t.state===`out`?`driving to market`:`driving home`};t.opening=!0,yield{do:`drive`,secs:.6,say:`back from market`},t.aboard=!1,[e.x,e.z]=r,yield{do:`idle`,secs:.8,say:`back from market`,tick:t=>{e.ride=Math.max(.01,1-t),[e.x,e.z]=r}},e.ride=0,e.hidden=!1,e.yaw=Math.atan2(n[0]-i[0],n[1]-i[1]),yield{go:n,ghost:!0,say:`back from market`},t.crew=!1,t.opening=!1}*watch(e){let t=T6(q,-1.75,.1);Math.hypot(e.x-t[0],e.z-t[1])>.4&&(yield{go:t,say:`checking the tyres`}),this.rounds++%6==4?(yield{go:T6(q,-1.68,1.72),say:`checking the front tyre`},yield{do:`harvest`,secs:2.6,face:T6(q,-.8,1.72),say:`checking the front tyre`}):yield{do:`lean`,secs:2,face:T6(q,-1.6,-2),say:`waiting to drive to market`}}rounds=0;near(e,t){let n=null,r=1e9;for(let i of this.hills){if(i.by||!t(i))continue;let a=Math.hypot(i.x-e.x,i.z-e.z)+Math.hypot(i.x-2,i.z-3)*.5;a-(i.dug===void 0?0:7)<r&&(r=a-(i.dug===void 0?0:7),n=i)}return n&&(n.by=e),n}busy(e){return this.crew.filter(e).length}kinds={drive:e=>{let t=this.truck;return t.state!==`full`||t.crew?null:(t.crew=!0,this.drive(e))},watch:e=>{let t=this.truck;return t.state===`loading`&&(t.hurry||t.load+t.booked>=t.cap-2)?this.watch(e):null},stock:e=>this.shop&&this.top(this.full)>=0&&this.shelf.some((e,t)=>!e&&t<this.shelves)&&!this.busy(t=>t!==e&&t.doing===`stock`)?this.stock(e):null,feed:e=>!this.pen||this.passing||this.time-this.fed<150||e.hold.length?null:(this.fed=this.time,this.feed(e)),unload:e=>this.truck.state===`unloading`&&this.loose()>=0&&this.tail.line.length<2?this.unload(e):null,haul:e=>{let t=this.truck;return t.state===`loading`&&!t.hurry&&t.load+t.booked<t.cap&&this.top(this.full)>=0&&this.count(this.full)>this.kept?this.haul(e):null},dig:e=>{if(!e.hold.length&&this.top(this.empty)<0&&!(this.truck.state===`unloading`&&this.loose()>=0&&C8[this.loose()].filter(e=>this.truck.bed[e]).length===1)||this.count(this.full)>=15)return null;let t=this.near(e,e=>e.state===`ripe`);return t?this.dig(e,t):null},plant:e=>{let t=this.near(e,e=>e.state===`bare`||e.state===`ready`);return t?this.plant(e,t):null},tend:e=>{let t=this.near(e,e=>e.state===`grow`&&e.rise===void 0&&e.g>(e.care+1)*.3&&e.care<2)??this.near(e,e=>e.state===`grow`&&e.rise===void 0&&e.care<2&&e.g>e.care*.3+.02);return t?this.tend(e,t):null}};*feed(e){this.upper=this.pasture&&!this.upper;let t=this.upper,n=t?T6(u6,1.6,3.72):T6(l6,1.1,2.45),r=t?T6(u6,1.6,2):T6(l6,1.1,1);yield{go:n,slack:.15,say:`going up to the goats`};for(let e=0;e<3;e++)yield{do:`plant`,secs:2.75,face:r,say:`giving the goats their leaves`};yield{do:`idle`,secs:4,face:r,say:`watching the goats`}}send(){let e=this.truck;e.hurry=!0;let t=this.crew.find(e=>e.likes.includes(`drive`));if(!t||t.hidden||t.hold.length||![`tend`,`rest`,`watch`].includes(t.doing))return;for(let e of this.hills)e.by===t&&(e.by=null);let n=this.seats.indexOf(t);n>=0&&(this.seats[n]=null),this.leave(t),t.job=null,t.act=null,t.path=[]}*rest(e){if(this.shop>1&&this.seats.includes(null)&&!e.likes.includes(`drive`)&&this.r()<(this.seats.some(e=>e)?1:.3)){let t=0;yield*this.sit(e,34,()=>this.seats.includes(null)&&++t>4)}else{if(Math.hypot(e.x-1.2,e.z-4)<4.2||[this.tail,...this.byFull,...this.byEmpty].some(t=>t.by===e||Math.hypot(t.x-e.x,t.z-e.z)<1)){let e=this.r(),t=this.queue.find(e=>!e.by),n=this.crew.length<9&&t?[t.x,t.z]:e<.45?[-8.5+this.r()*4,2.6+this.r()*1.2]:[3.2+this.r()*10,-9+this.r()*10];yield{go:this.ground.room(...n)<.3?[4.6,-9.4]:n,slack:1.2,say:`finding some shade`}}yield{do:`lean`,secs:3+this.r()*3,say:`taking a breather`}}}next(e){let t=this.truck,n=this.count(this.full);if(this.party>0&&!e.guest&&e.name!==`Miss Ivy`&&e.name!==`Mr. Bertie`&&!(e.likes.includes(`drive`)&&t.state===`full`))return e.doing=`party`,this.gather(e);if(e.own)return e.own(e);if(this.shop&&e.likes.length&&!e.likes.includes(`drive`)&&(!this.keeper||e===this.keeper)&&n>(t.state===`loading`&&this.shelf.filter((e,t)=>!e&&t<this.shelves).length<2?7:0)&&this.top(this.full)>=0&&this.shelf.some((e,t)=>!e&&t<this.shelves)&&!this.busy(t=>t!==e&&t.doing===`stock`))return e.doing=`stock`,this.stock(e);if(e.likes.length&&!e.likes.includes(`drive`)&&t.state===`loading`&&n>=4&&t.load+t.booked<t.cap&&this.busy(t=>t!==e&&t.doing===`haul`)<Math.min(4,1+(n>>2))){let t=this.kinds.haul(e);if(t)return e.doing=`haul`,t}for(let t of e.likes){if(this.busy(n=>n!==e&&n.doing===t)>=(b8[t]??99)+(t===`dig`?this.plots:0))continue;let n=this.kinds[t](e);if(n)return e.doing=t,n}return e.doing=`rest`,this.rest(e)}soft(e){let t=[];for(let e of this.crates)e.at.k===`world`&&e.at.y===0&&!this.empty.includes(e)&&!this.full.includes(e)&&t.push({x:e.at.x,z:e.at.z,r:.3});for(let n of this.crew)n!==e&&!n.hidden&&n.act&&`do`in n.act&&t.push({x:n.x,z:n.z,r:.3});return t}plan(e,t){this.planned++;let n=this.lane(e,t),r=this.truck.parked?[]:ub,i=this.soft(e);e.path=n?[...this.ground.way([e.x,e.z],n,r,i),...this.ground.way(n,t,r,i)]:this.ground.way([e.x,e.z],t,r,i),e.stuck=0,e.best=1e9}lane(e,t){if(e.from||e.jam>2)return null;let n=e.x<1.4&&t[0]>2.9?[2,.1]:e.x>2.9&&t[0]<1.4?[2.1,3.3]:null;return n&&Math.hypot(n[0]-e.x,n[1]-e.z)+Math.hypot(t[0]-n[0],t[1]-n[1])-Math.hypot(t[0]-e.x,t[1]-e.z)<2.4?n:null}walk(e,t,n){let r=e.jam>6;if(t.ghost){let r=t.go[0]-e.x,i=t.go[1]-e.z,a=Math.hypot(r,i),o=Math.min(a,e.speed*this.boost.walk*n*.8);return a>.01&&(e.x+=r/a*o,e.z+=i/a*o,e.moved=o,this.face(e,Math.atan2(r,i),n)),a<.03}if(!e.path.length){if(this.planned>=2)return!1;this.plan(e,t.go)}for(;e.path.length>1&&Math.hypot(e.path[0][0]-e.x,e.path[0][1]-e.z)<.22;)e.path.shift(),e.best=1e9;let i=e.path[0],a=Math.hypot(t.go[0]-e.x,t.go[1]-e.z),o=i[0]-e.x,s=i[1]-e.z,c=Math.hypot(o,s);if(t.within&&a<t.within||t.until?.()||e.path.length===1&&(c<.05||t.slack&&a<t.slack&&this.crew.some(n=>n!==e&&Math.hypot(n.x-t.go[0],n.z-t.go[1])<.6)))return!0;if(c<1e-4)return e.path.shift(),!1;o/=c,s/=c;let l=0,u=0,d=1,f=e.from,p=e.speed*this.boost.walk;for(let t of this.crew){if(t===e||t.hidden||r||t===f||t.from===e)continue;let n=t.x-e.x,i=t.z-e.z,c=Math.hypot(n,i);if(c>4.5||c<1e-4)continue;let m=(t.vx??0)-o*p,h=(t.vz??0)-s*p,g=m*m+h*h,_=g>.05?-(n*m+i*h)/g:0;if(_>.1&&_<2.4&&a>.9&&e.jam<3){let r=n+m*_,a=i+h*_,c=Math.hypot(r,a);if(c<.95){let n=Math.hypot(t.vx??0,t.vz??0)>.2&&Math.abs(r*-s+a*o)<.3||-(r*-s+a*o)>0?1:-1,i=(1-c/.95)*(1-_/2.6)*1.3;l+=s*-i*n,u+=-o*-i*n,_<1.1&&e.name>t.name&&c<.5&&(d=Math.min(d,.6))}}if(c>1.25)continue;let v=(n*o+i*s)/c,y=(1.25-c)/.75*(e.jam>2?.35:1);if(v>.25){let e=-(n*-s+i*o)>.12*c?1:-1,r=Math.abs(v)*y*.95;l+=s*-r*e,u+=-o*-r*e,c<.8&&(Math.sin(t.yaw)*o+Math.cos(t.yaw)*s>.5||v>.9)&&(d=Math.min(d,.45))}c<.7&&(l-=n/c*(.7-c)*2.4,u-=i/c*(.7-c)*2.4)}let m=o+l,h=s+u,g=Math.hypot(m,h)||1;m/=g,h/=g;let _=Math.atan2(m,h),v=Math.abs(Math.atan2(Math.sin(_-e.yaw),Math.cos(_-e.yaw))),y=Math.min(c,e.speed*this.boost.walk*(e.hold.length?.86:1)*d*Math.max(0,1-v*.8)*n),b=e.x+m*y,x=e.z+h*y,S=this.truck.parked?[]:ub,C=this.ground.room(b,x,S);if(C<.24&&a>.45){let e=this.ground.room(b+.05,x,S)-this.ground.room(b-.05,x,S),t=this.ground.room(b,x+.05,S)-this.ground.room(b,x-.05,S),r=Math.hypot(e,t)||1,i=Math.min(d8-.06-C,n*1.2);b+=e/r*i,x+=t/r*i}for(let t of this.crew){if(t===e||t.hidden||r||t.jam>6||t===f||t.from===e)continue;let i=b-t.x,a=x-t.z,o=Math.hypot(i,a),s=e.jam>2||t.jam>2?.32:e.hold.length||t.hold.length?.66:.5;if(o<s&&o>1e-4){let e=Math.min(s-o,n*1.3);b+=i/o*e,x+=a/o*e}}return e.moved=Math.hypot(b-e.x,x-e.z),e.x=b,e.z=x,this.face(e,_,n),c<e.best-.12?(e.best=c,e.stuck=0):(e.stuck+=n)>1.3&&(e.wait++,e.jam++,this.plan(e,t.go)),!1}face(e,t,n){let r=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw));e.yaw+=r*Math.min(1,n*6.5)}step(e){this.time+=e,this.planned=0,this.party>0&&(this.party-=e),this.truck.fast=this.boost.drive,this.truck.step(e),this.truck.state===`market`&&this.truck.cap!==this.wantCap&&this.refit(),this.clearSpots(e);for(let t of this.crates)t.t<1&&(t.t=Math.min(1,t.t+e/t.secs));for(let t of this.hills)t.dug!==void 0&&t.dug<1?(t.dug=Math.min(1,t.dug+e/.6),t.vine=Math.min(t.vine,Math.max(.12,1-t.dug*1.4)),t.heap=Math.min(t.heap,1-.4*t.dug),t.dug>.6&&(t.left=8)):t.rise===void 0?t.state===`grow`&&(t.g+=e/900*this.boost.grow*(t.care<2&&t.g>(t.care+1)*.3+.1?.6:1),t.g>=1&&!t.by&&(t.g=1,t.state=`ripe`,t.vine=1)):(t.rise+=e/1.6,t.heap=Math.min(1,Math.max(0,t.rise)),t.vine=Math.min(1,Math.max(0,t.rise-.8)),t.rise>=1.8&&(t.rise=void 0));for(let t=this.yams.length-1;t>=0;t--){let n=this.yams[t];n.by||(n.t+=e/.75)>=1&&(n.to.yams++,this.yams.splice(t,1))}for(let t of this.crew){let n=t.x,r=t.z;t.moved=0,t.hidden&&!t.guest&&!(t.ride&&t.ride<1)&&(t.x=this.truck.x,t.z=this.truck.z,t.ride&&(t.yaw=this.truck.turn));for(let e=0;!t.act&&e<9;e++){t.job??=this.next(t);let e=t.job.next();if(e.done){t.job=null;continue}let n=t.act=e.value;`go`in n?(t.path=[],t.best=1e9,t.stuck=0,t.jam=0,t.clip=t.hold.length?`carry`:n.how??`walk`):(t.clip=n.do,t.left=n.secs),t.say=n.say??ex[t.clip]??``}let i=t.act;if(i&&(`go`in i?this.walk(t,i,e)&&(t.act=null):(i.face&&this.face(t,Math.atan2(i.face[0]-t.x,i.face[1]-t.z),e),t.left-=e*this.quick(i.do),i.tick?.(Math.min(1,1-t.left/i.secs)),t.left<=0&&(t.act=null)),e>0)){let i=Math.min(1,e*5);t.vx=(t.vx??0)+(Math.max(-4,Math.min(4,(t.x-n)/e))-(t.vx??0))*i,t.vz=(t.vz??0)+(Math.max(-4,Math.min(4,(t.z-r)/e))-(t.vz??0))*i}}}},dx={near:{name:`The crossroads`,pay:50,stay:14,says:`Quick`},town:{name:`Town market`,pay:65,stay:125,says:`Pays more, takes longer`}},fx=12e3,px=1e3,mx=[{id:`tools`,on:`field`,name:`New forks and hoes`,price:400,does:`Everybody digs a third faster.`},{id:`roof`,on:`house`,name:`Patch the roof`,price:500,does:`Clean zinc instead of rust. The crew sleeps dry and walks a little quicker.`,story:`First dry night in a long time. Everybody slept.`},{id:`land1`,on:`land`,name:`The next piece of land`,price:1800,does:`21 more yam hills, already planted, and a cousin comes to help.`,story:`This piece had gone back to bush. Today it is paid for and planted again.`},{id:`path`,on:`crates`,name:`Stone footpath`,price:1200,does:`Firm ground underfoot, so everybody walks faster.`},{id:`rails`,on:`truck`,name:`Side rails for the truck`,price:1500,does:`Each trip carries 16 crates, not 12.`},{id:`mulch`,on:`field`,name:`Dry grass on the hills`,price:1500,does:`The soil stays cooler and yam grows a third faster.`},{id:`coop`,on:`house`,name:`Hen house`,price:2e3,does:`A dry place to lay. A basket of eggs rides with every load and sells for $100.`},{id:`paint`,on:`house`,name:`Paint and a proper veranda`,price:1800,does:`Fresh colour, a rocking chair and flowers. A rested crew works quicker.`,needs:`roof`,story:`The company sent a better offer. Miss Pearl read it on the new veranda and put it away.`},{id:`stand`,on:`crates`,name:`Packing stand`,price:2400,does:`Dry decks and a scale. Crates are handled half as fast again.`},{id:`road`,on:`truck`,name:`A better road`,price:2400,does:`The truck is home from market sooner.`,story:`The neighbours use the new road too. One left a bag of seed yam at the gate.`},{id:`lamps`,on:`house`,name:`Yard lamps`,price:1800,does:`Warm light over the house and yard at dusk.`},{id:`land2`,on:`land`,name:`The last piece of land`,price:4200,does:`21 more yam hills, and two more of the family come home to work.`,needs:`land1`,story:`The last of the old family land is back inside one fence.`},{id:`truck`,on:`truck`,name:`Do over the truck`,price:4800,does:`20 crates a trip, and a smooth ride. No bruised yam, so every crate sells for $5 more.`,needs:`rails`,story:`Children ran to the gate to see whose new truck that was. It is ours.`},{id:`shop1`,on:`shop`,name:`Mend the old floor`,price:5e3,free:!0,does:`A table and a cover on the old stone. Miss Ivy sells yam in the yard for $85 a crate, even while the truck is away.`,story:`Miss Ivy swept the old stone floor herself. She would not let anybody help.`},{id:`shop2`,on:`shop`,name:`Walls and a roof`,price:8e3,needs:`shop1`,does:`Room for more yam, and a domino table beside it. More people walk up the road to buy.`,story:`The first board went up where the last one fell. The dominoes started before the roof was on.`},{id:`garden`,on:`shop`,name:`Kitchen garden`,price:3500,needs:`shop2`,does:`Scallion, thyme and hot pepper. Seasoned yam sells for $20 more a crate at the shop.`},{id:`shop3`,on:`shop`,name:`Open the doors`,price:11e3,needs:`shop2`,does:`Paint, a proper counter and a coal pot to roast on. The neighbours have somewhere to go.`},{id:`pen`,on:`yard`,name:`Mend the goat pen`,price:6e3,free:!0,does:`A stake fence and a dry house on legs. The goat comes off the rope, and the manure makes yam grow a sixth faster.`,story:`The goat walked round her new pen twice, then went straight up the ramp and lay down.`},{id:`kids`,on:`yard`,name:`A mate and two kids`,price:5e3,needs:`pen`,does:`More company in the pen. Goat milk rides with every load and sells for $150.`},{id:`donkey`,on:`yard`,name:`Mr. Bertie and his donkey`,price:12e3,needs:`shop1`,free:!0,does:`A shed for the donkey. They bring firewood down the hill for the coal pot, and yam at the shop sells for $25 more.`,story:`The donkey is named Captain. Mr. Bertie says he only listens to people who say good morning first.`},{id:`pasture`,on:`yard`,name:`The big pasture`,price:14e3,needs:`kids`,does:`A long fence up the hill, a goat house and rocks to climb. Room for eight more goats.`,story:`It took nine people two days to put up that fence. The goats were on the rocks before the gate was shut.`},{id:`coop2`,on:`yard`,name:`A second hen house`,price:5e3,needs:`hen9`,does:`The first one is full. Room for six more hens.`}],hx=[{id:`goat5`,on:`yard`,name:`Duchess`,price:3e3,needs:`pasture`,does:`Playful. She climbs before she eats. Brings $75 more in milk with every load.`},{id:`goat6`,on:`yard`,name:`Biscuit`,price:3500,needs:`goat5`,does:`Quiet, and always first at the gate. Brings $75 more in milk with every load.`},{id:`goat7`,on:`yard`,name:`Marigold`,price:4e3,needs:`goat6`,does:`Butts the bucket when it is empty. Brings $75 more in milk with every load.`},{id:`goat8`,on:`yard`,name:`Sunday`,price:4800,needs:`goat7`,does:`Born on a Sunday, and rests every day like it. Brings $75 more in milk with every load.`},{id:`goat9`,on:`yard`,name:`Nutmeg`,price:5600,needs:`goat8`,does:`Follows Andre up and down the fence. Brings $75 more in milk with every load.`},{id:`goat10`,on:`yard`,name:`Queenie`,price:6600,needs:`goat9`,does:`Walks in front. The others let her. Brings $75 more in milk with every load.`},{id:`goat11`,on:`yard`,name:`Pepper`,price:7800,needs:`goat10`,does:`Small, and into everything. Brings $75 more in milk with every load.`},{id:`goat12`,on:`yard`,name:`Clementine`,price:9e3,needs:`goat11`,does:`Sings for her leaves every morning. Brings $75 more in milk with every load.`},{id:`hen4`,on:`yard`,name:`Penny`,price:300,needs:`coop`,does:`Lays early and tells everybody. Brings $15 more in eggs with every load.`},{id:`hen5`,on:`yard`,name:`Dumpling`,price:400,needs:`hen4`,does:`Round, and proud of it. Brings $15 more in eggs with every load.`},{id:`hen6`,on:`yard`,name:`Ginger`,price:500,needs:`hen5`,does:`Fast. Nobody has caught her yet. Brings $15 more in eggs with every load.`},{id:`hen7`,on:`yard`,name:`Sorrel`,price:650,needs:`hen6`,does:`Sleeps on the ladder, not in the house. Brings $15 more in eggs with every load.`},{id:`hen8`,on:`yard`,name:`Button`,price:800,needs:`hen7`,does:`Follows Miss Ivy to the table. Brings $15 more in eggs with every load.`},{id:`hen9`,on:`yard`,name:`Saffron`,price:1e3,needs:`hen8`,does:`Gold in the sun. Brings $15 more in eggs with every load.`},{id:`hen10`,on:`yard`,name:`Patience`,price:1200,needs:`coop2`,does:`Sits longer than all the rest. Brings $15 more in eggs with every load.`},{id:`hen11`,on:`yard`,name:`Calypso`,price:1500,needs:`hen10`,does:`Struts like the rooster is watching. Brings $15 more in eggs with every load.`},{id:`hen12`,on:`yard`,name:`Cookie`,price:1800,needs:`hen11`,does:`Finds every crumb. Brings $15 more in eggs with every load.`},{id:`hen13`,on:`yard`,name:`Sugar`,price:2200,needs:`hen12`,does:`Sweet until you touch her corn. Brings $15 more in eggs with every load.`},{id:`hen14`,on:`yard`,name:`Thunder`,price:2600,needs:`hen13`,does:`Loud for her size. Brings $15 more in eggs with every load.`},{id:`hen15`,on:`yard`,name:`Miss Kitty`,price:3e3,needs:`hen14`,does:`Will not walk in mud. Brings $15 more in eggs with every load.`}],gx=[{id:`everton`,on:`people`,name:`Everton`,price:1e3,does:`Digs and plants all day. One more fork in the field.`,story:`Everton is from down the road. He said he would come for a week. Nobody believes that.`},{id:`simone`,on:`people`,name:`Simone`,price:1600,does:`Only loads and unloads the truck, so it is back on the road sooner.`},{id:`una`,on:`people`,name:`Miss Una`,price:2600,does:`Sorts the yam by hand. Every crate sells for $8 more.`,needs:`stand`,story:`Miss Una sold yam in the market for thirty years. She knows a good one by the sound.`},{id:`nadine`,on:`people`,name:`Nadine`,price:4e3,does:`Keeps the shelf of the cook shop full, so nobody walks home without yam.`,needs:`shop2`,story:`Nadine grew up two gates down. She used to buy sweets from that shop.`},{id:`andre`,on:`people`,name:`Andre`,price:5e3,does:`Feeds the goats, then digs and plants with everybody else.`,needs:`pen`}],_x=[{id:`open`,of:[3,5,8,10],pay:20},{id:`eggs`,of:[2,3,4],pay:25},{id:`sell`,of:[12,24,36],pay:5},{id:`ackee`,of:[1,2,3],pay:40},{id:`meet`,of:[2],pay:25},{id:`shop`,of:[4,6,10],pay:20,needs:e=>e(`shop1`)},{id:`order`,of:[1],pay:150,needs:e=>e(`tools`)}],vx={open:e=>`Open ${e} ripe yam hills`,eggs:e=>`Pick up ${e} eggs in the grass`,sell:e=>`Sell ${e} crates at market`,ackee:e=>e>1?`Send ${e} bowls of ackee to market`:`Send a bowl of ackee to market`,meet:e=>`Learn about ${e} animals or plants`,shop:e=>`Sell ${e} crates at Miss Ivy's shop`,order:()=>`Fill an order`},yx=[{name:`Keep the Land`,goal:`Pay the bank $${fx.toLocaleString(`en-US`)}, so nobody can take the farm.`,opens:`More land, a better house and truck, and family coming home`,ids:[]},{name:`Miss Ivy’s Shop`,goal:`Build back her mother’s cook shop and open the doors.`,opens:`A shop with its own customers, a garden, and Nadine`,ids:[`shop1`,`shop2`,`garden`,`shop3`]},{name:`The Animal Yard`,goal:`Build up the hill: goats, a donkey and a big pasture.`,opens:`Goats, a donkey, a big pasture, Mr. Bertie and Andre`,ids:[`pen`,`kids`,`donkey`,`pasture`]},{name:`Up the Hillside`,goal:`Plant the steep land the truck cannot reach.`,opens:`New crops, a water pump and a second truck`,ids:[],soon:!0},{name:`Rain, Wind and Grand Market`,goal:`Get ready for the storm, then sell all night at Christmas.`,opens:`Seasons, a storm and the big market`,ids:[],soon:!0}],bx={"Teacher Grant":{needs:`coop`,pay:25,also:` and eggs`},"Pastor Reid":{needs:`kids`,pay:35,also:` and goat milk`},"Nurse Palmer":{needs:`garden`,pay:20,also:` and thyme`},"Mr. Lloyd":{needs:`shop3`,pay:30,also:`, roasted, to go,`},"Miss Gloria":{needs:`coop`,pay:25,also:` and eggs`},"Coach Dennis":{needs:`shop3`,pay:40,also:`, roasted, for his team`}},xx=[...mx,...gx,...hx],Sx=e=>xx.find(t=>t.id===e),Cx=[[`tools`,`Good forks first. Everything else comes out of the ground.`],[`roof`,`Nobody works well after a wet night.`],[`everton`,`The hills are ripe faster than we can dig them.`],[`land1`,`More hands need more hills.`],[`debt`,`Pay the bank early and they stop calling.`],[`path`,`A crate is heavy. Let them carry it on firm ground.`],[`rails`,`The truck burns the same gas half empty.`],[`simone`,`The truck stands here too long. She will move it.`],[`mulch`,`Dry grass costs little and the yam grows quicker.`],[`coop`,`The hens lay all over the yard. Let us sell some of those eggs.`],[`debt`,`A quarter is paid. This makes it half.`],[`paint`,`We live here too. Let it look like somebody loves it.`],[`stand`,`Crates off the wet ground, and a real scale.`],[`una`,`Sorted yam brings a better price. Una knows yam.`],[`road`,`The faster the truck is home, the faster it goes again.`],[`debt`,`After this only one payment is left.`],[`lamps`,`So we can sit outside in the evening.`],[`land2`,`The last of the old family land. It was always ours.`],[`truck`,`That truck has earned it.`],[`debt`,`The last one. After this, nobody can take the farm.`],[`shop1`,`My grandmother sold yam on that floor. It starts again there.`],[`shop2`,`Rain does not wait for customers.`],[`nadine`,`An empty shelf sells nothing.`],[`garden`,`Yam wants scallion, thyme and pepper.`],[`shop3`,`Miss Ivy has waited long enough. Open the doors.`],[`pen`,`That goat has been on a rope long enough.`],[`andre`,`Goats eat every day, holidays too.`],[`kids`,`One goat alone is a sad goat.`],[`donkey`,`Captain can walk where no truck can.`],[`pasture`,`Those kids need room to run.`],...hx.flatMap((e,t)=>[...e.id===`hen10`?[[`coop2`,`Nine hens in one house is enough.`]]:[],[e.id,t<8?`More goats, more milk on the truck.`:`Eggs sell before anything else.`]])],wx=3e3,Tx=[{who:`The church kitchen`,why:`They are cooking for the harvest supper.`,to:`near`,crates:24,secs:720,bonus:300},{who:`Mr. Chin's shop in town`,why:`His shelf is empty and people keep asking.`,to:`town`,crates:24,secs:900,bonus:450},{who:`The school`,why:`A week of lunches for the children.`,to:`near`,crates:36,secs:1080,bonus:500},{who:`A wedding in town`,why:`Two hundred guests and not enough yam.`,to:`town`,crates:36,secs:1200,bonus:750},{who:`The cricket club`,why:`It is final day, and nobody plays well hungry.`,to:`near`,crates:24,secs:720,bonus:350},{who:`The bakery in town`,why:`They are trying yam bread this week.`,to:`town`,crates:24,secs:900,bonus:480},{who:`The clinic`,why:`Soup for everybody on the ward.`,to:`near`,crates:24,secs:720,bonus:380,needs:`coop`},{who:`A family coming home from abroad`,why:`Ten years away, and all they talk about is yellow yam.`,to:`town`,crates:36,secs:1200,bonus:800,needs:`shop1`},{who:`The hotel on the coast`,why:`A guest asked for real food, and then they all did.`,to:`town`,crates:60,secs:1800,bonus:1500,needs:`truck`},{who:`The road crew`,why:`Twenty people fixing the bridge, and lunch is at noon.`,to:`near`,crates:36,secs:900,bonus:600,needs:`road`}],Ex=e=>{let t=Tx.length,n=e=>{let n=Tx.map((e,t)=>t);if(!e)return n;let r=7+e*7919;for(let e=t-1;e>0;e--){r=r*16807%0x7fffffff;let t=r%(e+1);[n[e],n[t]]=[n[t],n[e]]}return n},r=Math.floor(e/t),i=n(r);return r&&n(r-1)[t-1]===i[0]&&([i[0],i[1]]=[i[1],i[0]]),i[e%t]},e5=120,t5=`Half the debt is gone. The company still wants the land, but now they ask politely.`,n5=`The last payment is made. Every hill, every stick and every stone belongs to the family, and nobody can take it. Miss Pearl put the paper in the good Bible and cooked for the whole road.`,r5=`That evening Miss Ivy walked out to the old stone floor in the yard. Her mother sold roast yam there, until the big storm took the shop. She said: now we can build it back.`,i5=`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`,a5=`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`,o5=`The farm is behind on its payments, and a big company has offered to buy it. The family said: not yet.`,s5={calm:{id:`calm`,says:`A calm day. Good weather for yam.`},near:{id:`near`,says:`The crossroads is short of yam: $6 more for every crate there.`},town:{id:`town`,says:`Market day in town: $8 more for every crate there.`},hens:{id:`hens`,says:`The hens are laying twice as fast.`},shop:{id:`shop`,says:`Visitors on the road: Miss Ivy earns $20 more on every sale.`}},c5=[`calm`,`near`,`hens`,`town`,`calm`,`shop`,`near`],l5=(e,t)=>{let n=c5[(e-1)%7];return s5[n===`shop`&&!t?`town`:n]},u5=class{money=0;earned=0;owed=fx;to=`near`;past={sold:0,trips:0};owned=new Set;pearl=!1;told=new Set;away=0;awayPay=0;run={trips:0,sold:0,earned:0,bought:[]};onPaid=()=>{};onBuy=()=>{};onStory=()=>{};onReport=()=>{};wait=[];farm;constructor(e){this.farm=e,e.truck.paid=e=>this.paid(e),e.onSale=e=>this.plate(e.name),e.wish=e=>this.want(e.name)?.also??``,this.deal()}want(e){let t=bx[e];return t&&this.owned.has(t.needs)?t:null}get sold(){return this.past.sold+this.farm.truck.sold}get trips(){return this.past.trips+this.farm.truck.trips}has(e){return this.owned.has(e)}open(e){return!this.owned.has(e.id)&&(!e.needs||this.owned.has(e.needs))&&!(e.free&&this.owed)}get offers(){return mx.filter(e=>this.open(e)).slice(0,3)}book=[];next(e){return mx.find(t=>t.on===e&&this.open(t))??null}get sell(){return this.to}set sell(e){this.to=e}going=`near`;rate=dx.near.pay;order=null;asked=0;rest=e5;onOrder=()=>{};onFilled=()=>{};onMissed=()=>{};answer(e){this.order&&!this.order.yes&&(e?(this.order.yes=!0,this.to=this.order.o.to):this.done())}done(){this.order=null,this.rest=e5}orders(e){let t=this.order;if(t)t.yes&&(t.left-=e)<=0&&(this.done(),this.onMissed(t.o));else if(this.earned>0&&(this.rest-=e)<=0){let e=Tx[Ex(this.asked++)];for(;e.needs&&!this.owned.has(e.needs);)e=Tx[Ex(this.asked++)];this.order={o:e,left:e.secs,got:0,yes:!1},this.onOrder(e),this.pearl&&this.answer(!0)}}get left(){return xx.filter(e=>!this.owned.has(e.id)).length}met(e){let t=yx[e];return!t.soon&&(e?t.ids.every(e=>this.owned.has(e)):!this.owed)}get stage(){let e=yx.findIndex((e,t)=>!this.met(t));return e<0?yx.length-1:e}far(e=this.stage){let t=yx[e];if(t.soon)return[this.animals/27,`${this.animals} of 27 animals`];if(!e)return[1-this.owed/fx,this.owed?`$${(fx-this.owed).toLocaleString(`en-US`)} of $${fx.toLocaleString(`en-US`)} paid`:`Paid off`];let n=t.ids.filter(e=>this.owned.has(e)).length;return[n/t.ids.length,`${n} of ${t.ids.length} built`]}get built(){return mx.filter(e=>this.owned.has(e.id)).length}pays(e){return dx[e].pay+(this.news.id===e?e===`near`?6:8:0)+(this.owned.has(`una`)?8:0)+(this.owned.has(`truck`)?5:0)}get plates(){return 85+(this.owned.has(`garden`)?20:0)+(this.owned.has(`una`)?8:0)+(this.owned.has(`donkey`)?25:0)}served=0;plate(e=``){let t=this.plates+(this.news.id===`shop`?20:0)+(this.want(e)?.pay??0);this.money+=t,this.earned+=t,this.past.sold++,this.served++,this.did(`shop`),this.run.sold++,this.run.earned+=t,this.onServe(t),this.pearl&&this.manage()}onServe=()=>{};aim=null;seen=new Set;state(e){return this.owned.has(e.id)?`own`:this.open(e)?this.money>=e.price?`can`:`wait`:`lock`}get target(){if(this.pearl)return this.goal;let e=Sx(this.aim);return e&&this.open(e)?e:this.offers[0]??gx.find(e=>this.open(e))??hx.filter(e=>this.open(e)).sort((e,t)=>e.price-t.price)[0]??null}get animals(){return this.herd(`goat`).have+this.herd(`hen`).have}herd(e){let t=hx.filter(t=>t.id.startsWith(e)),n=t.filter(e=>this.owned.has(e.id)).length,r=e===`goat`?this.owned.has(`kids`)?4:1:3;return{next:t.find(e=>!this.owned.has(e.id))??null,have:r+n,of:e===`goat`?12:15,extra:n}}bowls=0;eggs=0;nests=[1,1,1];mine=-1;laid=0;slip=[];tasks=[];sets=0;onTask=()=>{};did(e,t=1){let n=this.tasks.find(t=>t.id===e);!n||n.n>=n.of||(n.n=Math.min(n.of,n.n+t),n.n>=n.of&&this.onTask(n))}collect(e){let t=this.tasks.findIndex(t=>t.id===e&&t.n>=t.of),n=this.tasks[t];return n?(this.money+=n.pay,this.earned+=n.pay,this.tasks.splice(t,1),this.tasks.length||(this.sets++,this.deal()),!0):!1}deal(){let e=e=>this.owned.has(e),t=_x.filter(t=>!t.needs||t.needs(e)),n=t.slice(1),r=this.sets*2,i=[t[0],n[r%n.length],n[(r+1)%n.length]];this.tasks=i.map(e=>{let t=e.of[Math.min(this.sets,e.of.length-1)];return{id:e.id,n:0,of:t,pay:e.pay*t}})}day=1;clock=0;get news(){return l5(this.day,this.owned.has(`shop1`))}get part(){return this.clock<300?`dawn`:this.clock<540?`noon`:`dusk`}turn(e){if((this.clock+=e)<720)return;this.clock-=720;let t=this.run;this.onReport({day:this.day,sold:t.sold,earned:t.earned,bought:t.bought,next:this.target?.name??null,tomorrow:l5(this.day+1,this.owned.has(`shop1`))}),this.day++,this.run={trips:0,sold:0,earned:0,bought:[]}}egg(e){return this.nests[e]?(this.nests[e]--,this.eggs++,e===this.mine&&(this.mine=-1),this.did(`eggs`),!0):!1}lay(e){if((this.laid+=e)<(this.news.id===`hens`?20:40))return;this.laid=0;let t=this.nests.indexOf(0);t>=0&&(this.nests[t]=1)}paid(e){let t=Math.min(2,this.bowls),n=Math.min(12,this.eggs),r=e*this.rate,i=n*15+this.egging,a=this.milk,o=r+i+a+t*40;this.bowls-=t,this.eggs-=n,this.did(`sell`,e),t&&this.did(`ackee`,t),this.slip=[[`${e} crates of yam`,r],[t>1?`2 bowls of ackee`:`1 bowl of ackee`,t*40],[n&&!this.owned.has(`coop`)?n>1?`${n} eggs`:`1 egg`:`Eggs`,i],[`Goat milk`,a]].filter(e=>e[1]>0),this.money+=o,this.earned+=o,this.run.trips++,this.run.sold+=e,this.run.earned+=o,this.onPaid(o);let s=this.order;s?.yes&&s.o.to===this.going&&(s.got+=e)>=s.o.crates&&(this.money+=s.o.bonus,this.earned+=s.o.bonus,this.run.earned+=s.o.bonus,this.done(),this.did(`order`),this.onFilled(s.o)),this.pearl&&this.manage()}manage(){for(let e=0;e<20;e++){let e=this.goal;if(!e||this.money<e.price)return;this.hers=!0,e.id===`debt`?this.pay(e.price):this.buy(e.id),this.hers=!1}}hers=!1;get goal(){return this.coming[0]??null}get coming(){let e=fx,t=[];for(let[n,r]of Cx)if(n===`debt`){let i=Math.min(e,this.owed);e-=wx,i>e&&t.push({id:n,name:`A payment to the bank`,price:i-e,why:r})}else if(!this.owned.has(n)){let e=Sx(n);t.push({id:n,name:e.name,price:e.price,why:r})}let n=Sx(this.aim);if(n&&this.open(n)){let e=t.findIndex(e=>e.id===n.id),r=e<0?{id:n.id,name:n.name,price:n.price,why:`You asked for it, so it comes first.`}:t.splice(e,1)[0];t.unshift(r)}return t}pay(e=px){let t=Math.min(e,this.owed);return t<=0||this.money<t?!1:(this.money-=t,this.owed-=t,this.note(`debt`,t),this.run.bought.push(`${t.toLocaleString(`en-US`)} dollars to the bank`),this.onDebt(t),this.owed===0?(this.told.add(`half`),this.tell(`free`,n5),this.dream()):this.owed<=6e3&&this.tell(`half`,t5),!0)}dream(){!this.owned.has(`shop1`)&&!this.pearl&&(this.aim=`shop1`),this.tell(`dream`,r5)}onDebt=()=>{};tell(e,t){this.told.has(e)||(this.told.add(e),this.onStory(t))}note(e,t){this.book.push({id:e,price:t,by:this.hers?`pearl`:`you`,trip:this.trips})}buy(e){let t=Sx(e);return!t||!this.open(t)||this.money<t.price?!1:(this.money-=t.price,this.owned.add(e),this.note(e,t.price),this.run.bought.push(t.name),this.fit(),t.on===`land`&&this.farm.expand(),(t.on===`people`||e===`donkey`)&&this.farm.onHire(e),e===`shop3`&&this.farm.open(110),this.onBuy(t),e===`shop3`&&(this.wait.push({u:{...t,story:i5},t:20}),this.owned.has(`pen`)||this.wait.push({u:{...t,id:`hill`,story:a5},t:150})),t.story&&this.wait.push({u:t,t:6}),!0)}fit(){let e=this.farm.boost,t=e=>this.owned.has(e);e.dig=(t(`tools`)?1.33:1)*(t(`paint`)?1.15:1),e.walk=(t(`roof`)?1.06:1)*(t(`path`)?1.25:1),e.crate=t(`stand`)?1.5:1,e.grow=(t(`mulch`)?1.33:1)*(t(`pen`)?1.16:1),this.farm.pen=t(`pen`),this.farm.pasture=t(`pasture`),e.drive=t(`road`)?1.6:1,this.farm.deck=t(`stand`)?.05:0,this.farm.wantCap=t(`truck`)?20:t(`rails`)?16:12,this.farm.shop=t(`shop3`)?3:t(`shop2`)?2:+!!t(`shop1`)}begin(){this.tell(`first`,o5)}step(e){!this.owed&&!this.told.has(`dream`)&&this.told.has(`free`)&&this.dream(),this.orders(e),this.lay(e),this.turn(e);let t=this.farm.truck;t.state!==`out`&&t.state!==`market`&&t.state!==`home`&&(this.going=this.to,this.rate=this.pays(this.to),t.stay=dx[this.to].stay);for(let t of this.wait)t.t-=e;let n=this.wait[0];n&&n.t<=0&&(this.wait.shift(),this.tell(n.u.id,n.u.story))}save(e){let t=this.farm,n=t.crates.filter(e=>e.yams>=8&&!e.sold).length,r=t.truck.parked?t.truck.load:0,i=t.truck.state===`out`?t.truck.load:t.truck.carried;return{v:1,money:this.money,earned:this.earned,sold:this.sold-(t.truck.state===`out`?0:i),trips:this.trips-(i&&t.truck.state!==`out`?1:0),owned:[...this.owned],pearl:this.pearl,owed:this.owed,sell:this.to,road:this.going,rate:this.rate,told:[...this.told],soon:this.wait.map(e=>e.u.story===`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`?`open`:e.u.story===`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`?`hill`:e.u.id),book:this.book,served:this.served,aim:this.aim,seen:[...this.seen],table:[this.bowls,this.eggs],today:{sets:this.sets,tasks:this.tasks},days:{n:this.day,clock:Math.round(this.clock),run:this.run},orders:{n:this.asked,rest:this.rest,now:this.order&&{who:this.order.o.who,left:this.order.left,got:this.order.got,yes:this.order.yes}},at:e,hills:t.hills.map(e=>[e.state,+e.g.toFixed(3),e.care]),full:n-r-(t.truck.state===`out`?i:0),load:r,due:i}}restore(e,t){this.money=e.money,this.earned=e.earned,this.past={sold:e.sold,trips:e.trips};for(let t of e.owned)Sx(t)&&this.owned.add(t);Array.isArray(e.book)&&this.book.push(...e.book.filter(e=>e&&(e.id===`debt`||Sx(e.id))&&e.price>=0));for(let e of this.owned)this.book.some(t=>t.id===e)||this.book.push({id:e,price:Sx(e).price,by:``,trip:0});if(this.pearl=e.pearl,this.owed=e.owed,this.served=+(e.served??0)||0,e.days&&e.days.n>=1&&e.days.clock>=0&&e.days.clock<720){this.day=Math.floor(e.days.n),this.clock=e.days.clock;let t=e.days.run;t&&t.sold>=0&&t.earned>=0&&Array.isArray(t.bought)&&(this.run={trips:+t.trips||0,sold:t.sold,earned:t.earned,bought:t.bought.map(String)})}e.today&&Array.isArray(e.today.tasks)&&(this.sets=Math.max(0,Math.floor(+e.today.sets)||0),this.tasks=e.today.tasks.filter(e=>e&&e.id in vx&&e.of>0&&e.of<=60&&e.n>=0&&e.pay>=0&&e.pay<=1e3).slice(0,3).map(e=>({id:e.id,n:Math.min(e.n,e.of),of:e.of,pay:e.pay})),this.tasks.length||this.deal()),Array.isArray(e.table)&&([this.bowls,this.eggs]=[2,60].map((t,n)=>Math.max(0,Math.min(t,Math.floor(+e.table[n])||0)))),this.to=e.sell;for(let t of e.told)this.told.add(t);if(this.aim=Sx(e.aim)?e.aim:null,Array.isArray(e.seen))for(let t of e.seen)this.seen.add(String(t));if(e.orders&&e.orders.n>=0){this.asked=e.orders.n,this.rest=+e.orders.rest||0;let t=e.orders.now;t&&e.orders.n>0&&(this.order={left:t.left,got:t.got,yes:t.yes,o:Tx.find(e=>e.who===t.who)??Tx[(e.orders.n-1)%4]})}if(this.fit(),Array.isArray(e.soon))for(let t of e.soon){let e=t===`open`?{...Sx(`shop3`),story:i5}:t===`hill`?{...Sx(`shop3`),id:`hill`,story:a5}:Sx(t);e?.story&&this.wait.push({u:e,t:5+this.wait.length*6}),t===`open`&&this.farm.open(70)}let n=this.order;if(e.due&&n?.yes&&n.o.to===(e.road??e.sell)&&(n.got+=e.due)>=n.o.crates&&(this.money+=n.o.bonus,this.earned+=n.o.bonus,this.done()),e.due){this.bank(e.due,e.rate>0&&e.rate<500?e.rate:this.pays(e.road??e.sell));{let e=this.basket;this.money+=e,this.earned+=e}this.past.trips++}this.idle((t-e.at)/1e3),this.pearl&&this.manage()}get basket(){return this.egging+this.milk}get egging(){return(this.owned.has(`coop`)?100:0)+this.herd(`hen`).extra*15}get milk(){return(this.owned.has(`kids`)?150:0)+this.herd(`goat`).extra*75}bank(e,t=50){this.money+=e*t,this.earned+=e*t,this.past.sold+=e}idle(e){let t=Math.min(3,Math.floor(e/900))+Math.min(3,Math.max(0,Math.floor((e-2700)/7200)));if(t){this.away=t;let e=this.money;this.bank(t*this.farm.truck.cap,this.pays(this.to)),this.money+=t*this.basket,this.earned+=t*this.basket,this.bank(t*[0,2,4,7][this.farm.shop],this.plates),this.awayPay=this.money-e,this.past.trips+=t}return t}};function d5(e,t,n=0){if(!e)return t(12+n,8,0,12);let r=e.owned.includes(`truck`)?20:e.owned.includes(`rails`)?16:12,i=Math.min(r+15,e.load+e.full),a=Math.min(r,i),o=t(Math.max(8,8+r+4*[`land1`,`land2`].filter(t=>e.owned.includes(t)).length-i)+n,a,i-a,r);for(let t of[`land1`,`land2`])e.owned.includes(t)&&o.expand(!0);return e.hills.forEach(([e,t,n],r)=>{let i=o.hills[r];i&&Object.assign(i,{state:e,g:e===`ripe`?1:Math.min(1,t),care:n,heap:e===`bare`?0:1,vine:+(e===`ripe`||e===`grow`),rise:void 0})}),o}var f5=[[-.13,.2,.07,.2],[.1,.21,.08,-.3],[-.02,.22,-.06,.1],[-.16,.2,-.08,-.2],[.16,.2,-.07,.5],[.02,.29,.02,-.15],[-.1,.285,-.01,.45],[.13,.28,0,.15]],p5=e=>e*e*(3-2*e),m5=vn.clamp;function h5(e,t){let n=e.clone(),r=e.getAttribute(`aCol`).clone(),i=e.getAttribute(`position`);for(let e=0;e<r.count;e++){let n=r.getX(e),a=r.getY(e),o=i.getY(e),s=Math.atan2(i.getZ(e),i.getX(e));if(a<=n*1.04)continue;let c=m5((t-o)*2.2+.5+.45*Math.sin(s*3+o*9),0,1)*.92;r.setX(e,n+(Math.min(1,a*1.42)-n)*c),r.setY(e,a+(a*1.13-a)*c),r.setZ(e,r.getZ(e)*(1-.45*c))}return n.setAttribute(`aCol`,r),n}var g5=class{farm;people;truck;mound;dug;ripe;turning;mulch;stake;stakes=0;straw=!1;ghosts=[];aside=new Set;parade=``;rails;vines;full;empty;yam;o=new hi;m=new U;m2=new U;p=new V;q=new yn;s=new V;one=new V(1,1,1);key=``;hands=new WeakMap;last=new Map;wheels;gate;door;driver;steer=0;was=0;sway=0;dust;haze;puffs=[];due=0;constructor(e,t,n,r,i,a,o){this.farm=e,this.people=t,this.truck=n;let c=(e,t,n)=>{let r=new el(e,t,n);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,o.add(r),r};this.mound=c(r.mound,a,98),this.dug=c(r.dug,a,98),this.vines=r.vine.map(e=>c(e,a,98)),this.full=c(r.full,i,64),this.empty=c(r.empty,i,64),this.yam=c(r.yam,i,160),this.stake=c(r.stake,a,98),this.mulch=c(r.mulch,a,98),this.turning=c(h5(r.vine[2],.95),a,98),this.ripe=c(h5(r.vine[2],2),a,98),this.rails=n.children.find(e=>e.name.includes(`rails`))??null,this.wheels=n.children.filter(e=>e.name.includes(`wheel`));for(let e of this.wheels)e.rotation.order=`YXZ`;this.gate=n.children.find(e=>e.name.includes(`gate`)),this.driver=n.children.find(e=>e.name.includes(`driver`)),this.door=n.children.find(e=>e.name.includes(`door`));let l=new Uint8Array(16384);for(let e=0;e<4096;e++){let t=Math.hypot(e%64/64-.5,Math.floor(e/64)/64-.5)*2,n=Math.max(0,1-t);l[e*4]=l[e*4+1]=l[e*4+2]=255,l[e*4+3]=255*n*n*(3-2*n)}let u=new hc(l,64,64);u.magFilter=u.minFilter=s,u.needsUpdate=!0;let d=new ds({map:u,color:0xe0b48e,transparent:!0,depthWrite:!1}),f=new id(1,1);this.haze=new yc(new Float32Array(64),1),f.setAttribute(`aHaze`,this.haze),d.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aHaze; varying float vHaze;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHaze = aHaze;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHaze;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.a *= vHaze;`)},this.dust=new el(f,d,64),this.dust.frustumCulled=!1,this.dust.count=0,this.dust.renderOrder=2,o.add(this.dust),this.step(0)}hills(){let e=this.ghosts.length?[...this.farm.hills,...this.ghosts]:this.farm.hills,t=(this.straw?`+`:``)+e.map(e=>`${this.aside.has(e)?`-`:``}${e.state[0]}${e.left??0}${e.g*100|0},${e.heap*40|0},${e.vine*40|0}`).join();if(t===this.key)return;this.key=t;let n=[0,0,0],r=this.o,i=[0,0],a=0,o=0,s=0,c=0;for(let t of e){if(t.rise!==void 0&&t.rise<=0)continue;let e=Y(t.x,t.z)-.05;if(r.rotation.set(0,t.turn,0),r.position.set(t.x,e,t.z),r.scale.setScalar(t.size),t.rise!==void 0&&(r.scale.y*=Math.min(1,t.rise)),r.updateMatrix(),this.stake.setMatrixAt(s++,r.matrix),t.heap<(t.state===`ripe`?.72:.3))r.scale.setScalar(t.size),r.updateMatrix(),this.dug.setMatrixAt(o++,r.matrix);else{let e=t.size*(1.1-.1*t.heap);r.scale.set(e,t.size*(.22+.78*t.heap),e),r.updateMatrix(),this.mound.setMatrixAt(a++,r.matrix),this.straw&&t.heap>.95&&this.mulch.setMatrixAt(c++,r.matrix)}if(t.state!==`grow`&&t.state!==`ripe`||this.aside.has(t))continue;let l=t.g,u=l<.35?0:l<.72?1:2,d=[.2+.8*l/.35,.5+.5*(l-.35)/.37,.77+.23*(l-.72)/.28][u],f=Math.min(1,t.vine/.2),p=d*t.vine*t.size,m=t.size*(.62+.38*Math.min(1,d*1.15))*(1+.3*(1-t.vine))*f;if(!(m<.02)){if(r.position.y=e+(.4*t.size-.4*p)*t.heap,r.scale.set(m,Math.max(.02,p),m),r.updateMatrix(),t.state===`ripe`||l>.9){let e=+(t.state===`ripe`);(e?this.ripe:this.turning).setMatrixAt(i[e]++,r.matrix)}else this.vines[u].setMatrixAt(n[u]++,r.matrix)}}this.mound.count=a,this.dug.count=o,this.stake.count=s,this.mulch.count=c,this.turning.count=i[0],this.ripe.count=i[1];for(let e of[this.stake,this.mulch,this.turning,this.ripe])e.instanceMatrix.needsUpdate=!0;this.vines.forEach((e,t)=>{e.count=n[t],e.instanceMatrix.needsUpdate=!0}),this.mound.instanceMatrix.needsUpdate=this.dug.instanceMatrix.needsUpdate=!0}drive(e){let t=this.farm.truck,n=this.parade&&!t.parked?{x:q.x,z:q.z,turn:q.turn,state:`loading`,cap:t.cap,crew:!1,parked:!0,speed:0,gate:0}:t,r=this.truck,i=Math.cos(n.turn),a=Math.sin(n.turn),o=(e,t)=>Y(n.x+e*i+t*a,n.z-e*a+t*i),s=(o(.74,1.42)+o(-.74,1.42))/2,c=(o(.74,-1.32)+o(-.74,-1.32))/2,l=(o(.74,1.42)+o(.74,-1.32))/2,u=(o(-.74,1.42)+o(-.74,-1.32))/2;r.visible=n.state!==`market`,this.rails&&(this.rails.visible=Math.max(n.cap,this.farm.wantCap)>12||this.parade===`rails`),this.driver.visible=!!t.aboard,this.door.rotation.y=1.12*p5(t.door),this.people.cab=r.visible&&n===t?r.matrixWorld:null,e&&(this.sway+=((n.speed-this.was)/e*.012-this.sway)*Math.min(1,e*5),this.was=n.speed);let d=n.speed>.3?Math.sin(this.farm.time*11)*.006*Math.min(1,n.speed/3):0;r.position.set(n.x,(s+c)/2+.02+d,n.z),r.rotation.set(0,0,0,`YXZ`);let f=n.parked;if(r.rotation.set(f?0:-Math.atan2(s-c,2.74)-m5(this.sway,-.04,.04),n.turn,f?0:Math.atan2(l-u,1.48),`YXZ`),e){let t=Math.atan2(Math.sin(n.turn-this.steer),Math.cos(n.turn-this.steer)),r=n.speed>.2?m5(t/e/n.speed*2.7,-.5,.5):0;this.steer=n.turn;for(let t of this.wheels)t.rotation.x+=n.speed*e/.376,t.position.z>0&&(t.rotation.y+=(r-t.rotation.y)*Math.min(1,e*4))}if(this.gate.rotation.x=-Math.PI/2*p5(n.gate),r.updateMatrixWorld(!0),e&&n.speed>1.2&&r.visible&&(this.due-=e*n.speed)<0&&this.puffs.length<62){this.due=.42;for(let e of[-.7,.7])this.puffs.push({p:new V(n.x+e*i-1.7*a,o(e,-1.7)+.16,n.z-e*a-1.7*i),v:new V(-a*.5+(Math.random()-.5)*.3,.22+Math.random()*.16,-i*.5+(Math.random()-.5)*.3),t:0,s:.5+Math.random()*.4})}}crate(e,t){let n=e.at,r=this.o;n.k===`hand`?t.copy(this.people.held(n.w,this.m2)).multiply(this.m2.makeTranslation(0,n.n*.275,0)):(r.position.set(n.x,n.y,n.z),r.rotation.set(0,n.turn,0),r.scale.setScalar(1),n.k===`world`&&(r.position.y+=Y(n.x,n.z)-.01+(this.farm.deck&&(this.farm.full.includes(e)||this.farm.empty.includes(e))?this.farm.deck:0)),r.updateMatrix(),t.copy(r.matrix),n.k===`truck`&&t.premultiply(this.truck.matrixWorld));let i=this.last.get(e);if(t.decompose(this.p,this.q,this.s),i||this.last.set(e,i={at:n,p:this.p.clone(),q:this.q.clone(),fp:this.p.clone(),fq:this.q.clone()}),i.at!==n&&(i.at=n,i.fp.copy(i.p),i.fq.copy(i.q)),e.t<1){let t=e.slide?1-(1-e.t)**2.2:p5(e.t),n=this.o.position.copy(this.p);this.p.lerpVectors(i.fp,n,t),e.slide&&(this.p.y=i.fp.y+(n.y-i.fp.y)*Math.min(1,t*3)),this.q.slerpQuaternions(i.fq,this.o.quaternion.copy(this.q),t)}return i.p.copy(this.p),i.q.copy(this.q),t.compose(this.p,this.q,this.one)}step(e){this.hills(),this.drive(e);let t=0,n=0,r=0,i=this.o,a=this.farm.truck.state===`market`,o=this.m;for(let e of this.farm.crates)if(e.at.k===`hand`&&e.at.w.hidden)this.last.delete(e);else if(this.crate(e,o),!(a&&e.at.k===`truck`)){if(e.yams>=8)this.full.setMatrixAt(t++,o);else{this.empty.setMatrixAt(n++,o);for(let t=0;t<e.yams&&r<160;t++){let[e,n,a,s]=f5[t];i.position.set(e,n,a),i.rotation.set(0,s,0),i.scale.setScalar(1),i.updateMatrix(),this.yam.setMatrixAt(r++,i.matrix.premultiply(o))}}}for(let e of this.farm.hills)for(let t=0;t<Math.min(5,e.left??0)&&r<160;t++){let n=t*2.51+e.turn,a=t?.17:.03;i.position.set(e.x+Math.sin(n)*a,Y(e.x,e.z)+.06+t%2*.03,e.z+Math.cos(n)*a),i.rotation.set(.75+t*.13,n,.3),i.scale.setScalar(1.12),i.updateMatrix(),this.yam.setMatrixAt(r++,i.matrix)}for(let e of this.people.list)if(e.clip===`plant`&&e.t<.54&&r<160){let t=this.people.hand(e.w,this.p);i.position.set(t.x,t.y-.03,t.z),i.rotation.set(.5,e.yaw+1.2,.2),i.scale.set(.75,1.05,1.05),i.updateMatrix(),this.yam.setMatrixAt(r++,i.matrix)}for(let e of this.farm.yams){if(e.by){let t=this.people.hand(e.by,this.hands.get(e)??this.hands.set(e,new V).get(e));t.y-=.04;let n=e.i%2?.055:-.055;t.x+=Math.cos(e.by.yaw)*n,t.z-=Math.sin(e.by.yaw)*n,i.position.copy(t),i.rotation.set(0,e.by.yaw+(e.i%2?1.25:1.75),.12),i.scale.setScalar(1.12),i.updateMatrix(),r<160&&this.yam.setMatrixAt(r++,i.matrix);continue}let t=this.last.get(e.to),[n,a,o,s]=f5[e.i%8],c=e.t,l=this.p.set(n,a,o).applyQuaternion(t.q).add(t.p);i.position.set(e.x+(l.x-e.x)*p5(c),0,e.z+(l.z-e.z)*p5(c));let u=this.hands.get(e),d=u?u.y:Y(e.x,e.z)+.12;u&&(i.position.x=u.x+(l.x-u.x)*c,i.position.z=u.z+(l.z-u.z)*c),i.position.y=d+(l.y-d)*c*c+Math.sin(c*Math.PI)*.1,i.rotation.set((1-c)*.3,s+(1-c)*1.2,(1-c)*.12),i.scale.setScalar(1.12-.12*c),i.updateMatrix(),r<160&&this.yam.setMatrixAt(r++,i.matrix)}this.full.count=t,this.empty.count=n,this.yam.count=r;for(let e of[this.full,this.empty,this.yam])e.instanceMatrix.needsUpdate=!0}wisp(e,t,n){this.puffs.length<50&&this.puffs.push({p:new V(e,t,n),v:new V(.05+Math.random()*.06,.34+Math.random()*.1,(Math.random()-.5)*.06),t:0,s:.075+Math.random()*.04})}smoke(e,t){this.puffs=this.puffs.filter(t=>(t.t+=e/1.7)<1),this.puffs.forEach((n,r)=>{n.v.multiplyScalar(1-e*.9),n.p.addScaledVector(n.v,e),this.m.compose(n.p,t.quaternion,this.s.setScalar(n.s*(.7+n.t*2.2))),this.dust.setMatrixAt(r,this.m),this.haze.setX(r,.62*Math.min(1,n.t*9)*(1-n.t)**1.5)}),this.dust.count=this.puffs.length,this.dust.visible=this.puffs.length>0,this.dust.instanceMatrix.needsUpdate=this.haze.needsUpdate=!0}get note(){let e=this.farm.truck;return{load:e.load,of:e.cap,sold:e.sold,state:e.state,empties:e.bed.filter(Boolean).length}}},_5={dawn:{sun:[.82,.3,-.36],sunC:0xffd2a0,sunI:4.6,top:4947896,mid:0xa9c4d2,low:0xffd3a1,glow:0xffb469,cloud:0xffe6cf,cloudLo:0xc79f9d,hemiS:0xb7cfe6,hemiG:7164470,hemiI:1.5,env:.95,haze:0xe9cfb4,hazeN:34,hazeF:190,hills:[5271647,8361888,0xb3b9bd],exp:1.18,beam:0xffd3a2,beamI:.19,shade:[.4,.44,.58],lift:[-.006,0,.02],gain:[1.05,1,.94],film:[1.1,.44]},noon:{sun:[.42,.86,.38],sunC:0xfff1d8,sunI:3.9,top:2189748,mid:7056604,low:0xc9e2ea,glow:0xfff2cf,cloud:0xffffff,cloudLo:0xb4c4d4,hemiS:0xbfdcf4,hemiG:7035445,hemiI:1.15,env:.6,haze:0xbcd8e4,hazeN:40,hazeF:210,hills:[4614474,7179398,0x98b4c2],exp:.94,beam:0xffefcf,beamI:.1,shade:[.38,.46,.6],lift:[-.01,0,.016],gain:[1.03,1,.95],film:[1.1,.4]},dusk:{sun:[-.88,.17,.3],sunC:0xffae68,sunI:5.7,top:2046576,mid:7307437,low:0xffa861,glow:0xff7f36,cloud:0xffcf9c,cloudLo:9074840,hemiS:0x9db4e0,hemiG:6050358,hemiI:1.28,env:.78,haze:0xc9917a,hazeN:26,hazeF:150,hills:[3491402,5529472,9074836],exp:1.08,beam:0xffb27c,beamI:.16,shade:[.38,.43,.62],lift:[-.006,0,.026],gain:[1.01,1,.95],film:[.99,.4]}},v5=class{scene;gl;sun=new xp(0xffffff,3);dir={value:new V(0,1,0)};time=`dawn`;hemi=new np(0xffffff,6710886,1);dome;U;hills=[];envs=new Map;constructor(e,t,n,r){this.scene=e,this.gl=t;let i=()=>({value:new W});this.U={uSun:this.dir,top:i(),mid:i(),low:i(),glow:i(),cl:i(),clo:i(),uWind:r},this.dome=new nc(new ad(400,40,24),new md({side:1,depthWrite:!1,uniforms:this.U,vertexShader:`varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 uSun, top, mid, low, glow, cl, clo; uniform float uWind;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.), s = max(dot(v, uSun), 0.); vec3 c = mix(low, mid, smoothstep(0., .2, y)); c = mix(c, top, smoothstep(.12, .7, y)); c += glow * (pow(s, 7.) * .28 * (1. - y * .6) + pow(s, 90.) * .7) + glow * smoothstep(.9994, .9998, s) * 5.;
        vec2 q = v.xz / (y + .16) * .95 + uWind * .004; float f = fb(q), g = fb(q + uSun.xz * .22); float k = smoothstep(.5, .74, f) * smoothstep(.015, .16, y); c = mix(c, mix(clo, cl, clamp(.62 + (f - g) * 3.4, 0., 1.)) * (1. + .5 * pow(s, 5.)), k * .86); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,e.add(this.dome,this.hemi,this.sun,this.sun.target);let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.setScalar(n?3072:1536),a.bias=-7e-4,a.normalBias=.07,Object.assign(a.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:130}),a.camera.updateProjectionMatrix();for(let[t,[n,r,a]]of[[96,9,5.2],[150,21,3.4],[230,39,2.6]].entries()){let o=[],s=[],c=[];for(let e=0;e<=300;e++){let i=Math.PI*2*e/300,l=Math.cos(i)*n,u=Math.sin(i)*n,d=e/300,f=Math.min(1,d*8,(1-d)*8),p=r*(.34+(.95*wb(d*a*7+t*9,t*5)+.16*wb(d*90,t))*f)*(.72-.28*Math.sin(i));o.push(l,-26,u,l,p,u),s.push(p,p),e&&c.push(e*2-2,e*2,e*2-1,e*2-1,e*2,e*2+1)}let l=new So;l.setAttribute(`position`,new G(o,3)),l.setAttribute(`ty`,new G(s,1)),l.setIndex(c);let u=new nc(l,new md({side:2,uniforms:{a:i(),b:i(),top:{value:r}},vertexShader:`attribute float ty; varying float d; varying vec3 w; void main(){ w = position; d = ty - position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float d; varying vec3 w; uniform vec3 a, b; uniform float top; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
        void main(){ float r = atan(w.z, w.x) * ${(n*.16).toFixed(1)}, q = n(vec2(r * 2. + w.y * .35, w.y * .22)) * .6 + n(vec2(r * ${[`6.`,`4.`,`2.`][t]}, w.y * ${[`.9`,`.6`,`.3`][t]})) * .4; float e = n(vec2(r * 9., 2.)) * .55 + n(vec2(r * 23., 5.)) * .45; if (d < e * ${[.9,.8,.5][t]}) discard; vec2 tp = vec2(r * ${[`10.`,`6.`,`4.`][t]}, w.y * ${[1.5,1.01,.6][t]}); float tr = n(tp) * .55 + n(tp * 2.3 + 7.) * .45, rv = smoothstep(.35, .75, n(vec2(r * 1.3 + w.y * .12, 9.))); vec3 c = a * (.84 + .32 * q) * (1. + ${[.55,.34,.16][t]} * (tr - .5) - ${[.2,.16,.1][t]} * rv); gl_FragColor = vec4(mix(b, c, smoothstep(-4., top * .6, w.y)), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));u.renderOrder=-9+t*-.1,e.add(u),this.hills.push(u)}e.fog=new wi(0xffffff,30,200)}set(e){let t=_5[e],n=this.U;this.time=e,this.dir.value.set(...t.sun).normalize(),this.sun.color.set(t.sunC),this.sun.intensity=t.sunI,this.hemi.color.set(t.hemiS),this.hemi.groundColor.set(t.hemiG),this.hemi.intensity=t.hemiI,n.top.value.set(t.top),n.mid.value.set(t.mid),n.low.value.set(t.low),n.glow.value.set(t.glow),n.cl.value.set(t.cloud),n.clo.value.set(t.cloudLo);let r=this.scene.fog;if(r.color.set(t.haze),r.near=t.hazeN,r.far=t.hazeF,this.hills.forEach((e,n)=>{let r=e.material.uniforms;r.a.value.set(t.hills[n]),r.b.value.set(t.haze)}),this.gl.toneMappingExposure=t.exp,r3.uRimD.value.copy(this.dir.value),r3.uRimC.value.set(t.sunC).multiplyScalar(e===`dusk`?.13:.2),r3.uRimS.value.set(t.hemiS).multiplyScalar(.2),!this.envs.has(e)){let n=new Ti,r=this.dome.clone();r.scale.setScalar(.1),n.add(r);let i=new nc(new su(45,24).rotateX(-Math.PI/2),new ds({color:new W(t.hemiG).multiplyScalar(.8)}));i.position.y=-4,n.add(i);let a=new tg(this.gl),o=this.gl.toneMapping;this.gl.toneMapping=0,this.envs.set(e,a.fromScene(n,.02,.1,200).texture),this.gl.toneMapping=o,a.dispose()}this.scene.environment=this.envs.get(e),this.scene.environmentIntensity=t.env}follow(e){let t=38/this.sun.shadow.mapSize.x*8,n=Math.round(e.x/t)*t,r=Math.round(e.y/t)*t,i=Math.round(e.z/t)*t;this.sun.target.position.set(n,r,i),this.sun.position.set(n,r,i).addScaledVector(this.dir.value,60)}},y5=new ds({colorWrite:!1,depthWrite:!1,depthTest:!1}),b5=80,x5=new Set([`die`,`attack`,`attack2`,`special`,`ultimate`]),S5=class{kd;scene;scale;height;walk;run;contact;lots=[null,null,null,null,null,null];ghosts=[null,null,null];yaw;top;mat;depth;constructor(e,t){this.kd=e,this.scene=t;let n=e.extra;this.scale=n.scale??1.35,this.height=n.height??2,this.walk=n.walk??1,this.run=n.run??1.9,this.contact=n.contact??.4,this.mat=a3({bones:e.bones}),this.depth=function(e){let t=new vd({depthPacking:_t});return t.onBeforeCompile=t=>{t.uniforms.uBones={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+n3).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFx = iFx; transformed = (crowdSkin() * vec4(transformed, 1.)).xyz;`)},t.customProgramCacheKey=()=>`crowdDepth`,t}(e.bones);let r=e.bones.image,i=(e,t)=>Cm.fromHalfFloat(r.data[e*r.width*4+12+t]),a=e.geo.get(`far`)?.[0],o=a?.attributes.position,s=a?.attributes.aBone,c=a?.attributes.aWeight,l=0,u=-1,d=0;if(o&&s&&c&&r.width>=15)for(let e=0;e<o.count;e++)s.getX(e)===4&&c.getX(e)>.85&&o.getY(e)>u&&(l=o.getX(e),u=o.getY(e),d=o.getZ(e));this.top=Float32Array.from({length:r.height},(e,t)=>{if(u<0)return this.height;let n=e=>Cm.fromHalfFloat(r.data[t*r.width*4+52+e]),i=n(0)*l+n(1)*u+n(2)*d+n(3);return i>.3&&i<6?i:this.height}),this.yaw=Float32Array.from({length:r.height},(e,t)=>r.width<6?0:Math.atan2(i(t,2)-i(t,8),i(t,0)+i(t,10)))}lot(e,t=!1){let n=t?this.ghosts:this.lots,r=t?e-3:e,i=n[r];if(i)return i;let a=this.kd.geo.get(e<3?`near`:`far`)[e%3],o=new So,s=e=>new yc(new Float32Array(b5*e),e).setUsage(wt);for(let e in a.attributes)o.setAttribute(e,a.attributes[e]);o.setIndex(a.index),i={mesh:new el(o,t?y5:this.mat,b5),n:0,anim:s(4),team:s(3),accent:s(3),fx:s(4)},o.setAttribute(`iAnim`,i.anim),o.setAttribute(`iTeam`,i.team),o.setAttribute(`iAccent`,i.accent),o.setAttribute(`iFx`,i.fx);let c=i.mesh;return c.frustumCulled=!1,c.castShadow=t||e>2,c.receiveShadow=!t,c.count=0,c.customDepthMaterial=this.depth,c.instanceMatrix.setUsage(wt),this.scene.add(c),n[r]=i}ready(){for(let e=0;e<6;e++)this.lot(e);for(let e=3;e<6;e++)this.lot(e,!0)}turns(e,t,n){let r=Math.floor(e),i=this.yaw,a=(e,t)=>Math.abs(Math.sin(((i[e]??0)-(i[t]??0))/2))>.13;return a(r,r+1)||n>.01&&a(r,Math.round(t))}crown(e){return(this.top[Math.floor(e)]??this.height)*this.scale}has(e){return e in this.kd.clips}secs(e){return(this.kd.clips[e]??this.kd.clips.attack)[2]}begin(){for(let e of[...this.lots,...this.ghosts])e&&(e.n=0)}row(e,t){let n=this.kd.clips[e]??this.kd.clips.attack;return n[0]+(x5.has(e)?Math.min(Math.max(t,0),.9999):t-Math.floor(t))*n[1]}put(e,t,n,r,i,a=!1){i&&!a&&this.put(e,t,n,r,!1,!0);let o=this.lot((i?0:3)+t.tier-1,a),s=o.n;if(s>=b5)return;o.n++,o.mesh.setMatrixAt(s,e);let c=t.at||this.row(t.clip,t.pt??t.t);o.anim.setXYZW(s,c,t.from,t.mix,+this.turns(c,t.from,t.mix)),o.team.setXYZ(s,n.r,n.g,n.b),o.accent.setXYZ(s,r.r,r.g,r.b),o.fx.setXYZW(s,...t.fx)}end(){for(let e of[...this.lots,...this.ghosts])e&&(e.mesh.count=e.n,e.mesh.visible=e.n>0,e.n&&(e.mesh.instanceMatrix.needsUpdate=e.anim.needsUpdate=e.team.needsUpdate=e.accent.needsUpdate=e.fx.needsUpdate=!0))}},C5=(e,t)=>Y(e,t)+(Math.abs(e-J.x)<1.34&&t>J.z-1.06&&t<J.z+1.14?.095:0),w5=class{w;body;outfit;clip=`idle`;t=Math.random();from=0;mix=0;shirt;cloth;pace=.94+Math.random()*.14;constructor(e,t,n,r,i){this.w=e,this.body=t,this.outfit=n,this.shirt=new W(r),this.cloth=new W(i)}get x(){return this.w.x}get z(){return this.w.z}get yaw(){return this.w.yaw}get name(){return this.w.name}get what(){return this.w.say}get size(){return this.w.size}},T5=class{kds;farm;list=[];crateBone={};grip=new U().makeTranslation(0,.93,.36);crowds;blobs;m=new U;q=new yn;up=new V(0,1,0);v=new V;s=new V;once;star=null;mask=null;focus=null;cab=null;seat=new U().makeTranslation(-.36,.46,0);p2=new V;q2=new yn;onDig=()=>{};constructor(e,t,n){this.kds=e,this.farm=n,Object.assign(i3,{weave:14,bump:.7,fold:.35,fill:3.4,rim:.3});let r=n=>{let r=new S5(e[n],t);return r.ready(),r};this.crowds={man:r(`man`),woman:r(`woman`),man2:r(`man2`),woman2:r(`woman2`)},this.once=new Set(e.man.extra.once);let i=new Uint8Array(16384);for(let e=0;e<4096;e++){let t=Math.hypot(e%64/64-.5+.5/64,Math.floor(e/64)/64-.5+.5/64)*2,n=Math.max(0,1-t);i[e*4+3]=255*n*n*(3-2*n)}let a=new hc(i,64,64);a.magFilter=a.minFilter=s,a.needsUpdate=!0,this.blobs=new el(new id(1,1).rotateX(-Math.PI/2),new ds({map:a,color:1313285,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),160),this.blobs.frustumCulled=!1,this.blobs.renderOrder=1,t.add(this.blobs)}row(e,t,n){let r=this.kds[e.body].clips[t];return r[0]+(this.once.has(t)?Math.min(Math.max(n,0),.9999):n-Math.floor(n))*r[1]}dress(e,t,n,r,i,a){e.body=t,e.outfit=n,e.shirt.set(r),e.cloth.set(i),e.w.size=a,e.mix=0,e.w.speed=(this.kds[t].extra.walk??1.4)*a/this.kds[t].clips.walk[2]*e.pace}add(e,t,n,r,i){let a=new w5(e,t,n,r,i);return e.speed=(this.kds[t].extra.walk??1.4)*e.size/this.kds[t].clips.walk[2]*a.pace,this.list.push(a),a}step(e){this.farm.step(e);for(let t of this.list){let n=t.w,r=this.kds[t.body],i=t.t;t.mix=Math.max(0,t.mix-e/.28),n.clip===t.clip?this.once.has(t.clip)&&t.t>=1&&(t.from=this.row(t,t.clip,t.t),t.mix=1,t.t=0):(t.from=this.row(t,t.clip,t.t),t.mix=1,t.clip=n.clip,t.t=0);let a=r.clips[t.clip];if(t.clip===`walk`||t.clip===`carry`){let i=(r.extra.walk??1.4)*t.size;t.t+=n.moved/i,n.moved<.1*e&&(t.t+=e*.3/a[2])}else t.t+=e/a[2]*(this.once.has(t.clip)?1:t.pace)*this.farm.quick(t.clip);if(t.clip===`dig`&&i%1<.5&&t.t%1>=.5){let e=1.32*t.size;this.onDig(t.x+Math.sin(t.yaw)*e,Y(t.x,t.z)+.2,t.z+Math.cos(t.yaw)*e)}}}hand(e,t){let n=this.list.find(t=>t.w===e),r=this.kds[n.body],i=r.bones,a=i.image.data,o=i.image.width,[s,c,l,u]=r.extra.hand,d=(Math.floor(this.row(n,n.clip,n.t))*o+s*3)*4,f=e=>Cm.fromHalfFloat(a[d+e]),p=e=>f(e)*c+f(e+1)*l+f(e+2)*u+f(e+3);return this.q.setFromAxisAngle(this.up,n.yaw),t.set(p(0),p(4),p(8)).multiplyScalar(n.size).applyQuaternion(this.q).add(this.v.set(n.x,C5(n.x,n.z),n.z))}held(e,t){let n=this.list.find(t=>t.w===e),r=this.kds[n.body],i=r.bones,a=i.image.data,o=i.image.width,s=Cm.fromHalfFloat,c=this.crateBone[n.body]??=[...Array(o/3).keys()].find(e=>s(a[(r.clips.idle[0]*o+e*3)*4+7])<-1.5),l=/^(hold|lift|lower|load|pull)/.test(n.clip)?n.clip:`carry`,u=(Math.floor(this.row(n,l,n.t))*o+c*3)*4,d=e=>s(a[u+e]);return this.q.setFromAxisAngle(this.up,n.yaw),this.m.compose(this.v.set(n.x,C5(n.x,n.z),n.z),this.q,this.s.setScalar(n.size)),t.set(d(0),d(1),d(2),d(3),d(4),d(5),d(6),d(7),d(8),d(9),d(10),d(11),0,0,0,1).multiply(this.grip).premultiply(this.m)}inWay(e,t){let n=this.star??this.focus,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1,o=((e.x-n.x)*r+(e.z-n.z)*i)/a,s=Math.abs((e.x-n.x)*i-(e.z-n.z)*r)/a;return this.star?o>.75&&o<a+.6&&s<.58:o>-.6&&o<a+.6&&s<1.7}draw(e,t){let n=this.list.map(t=>(t.x-e.x)**2+(t.z-e.z)**2).sort((e,t)=>e-t),r=Math.min(t*t,n[Math.min(n.length,12)-1]+1e-6);for(let e of Object.values(this.crowds))e.begin();let i=0;for(let t of this.list){let n=this.cab?t.w.ride??0:0;if(t===this.mask||t.w.hidden&&!n||(this.star?t!==this.star:this.focus)&&this.inWay(t,e))continue;if(this.q.setFromAxisAngle(this.up,t.yaw),n){this.m.multiplyMatrices(this.cab,this.seat).decompose(this.p2,this.q2,this.s);let e=n*n*(3-2*n);this.v.set(t.x,C5(t.x,t.z),t.z),n<1?(this.v.lerp(this.p2,e),this.v.y+=Math.sin(e*Math.PI)*.06,this.q.slerp(this.q2,e)):(this.v.copy(this.p2),this.q.copy(this.q2)),this.m.compose(this.v,this.q,this.s.setScalar(t.size))}else this.m.compose(this.v.set(t.x,C5(t.x,t.z),t.z),this.q,this.s.setScalar(t.size));let a={clip:t.clip,at:this.row(t,t.clip,t.t),t:t.t,from:t.from,mix:t.mix*t.mix*(3-2*t.mix),tier:t.outfit,fx:[0,0,0,0]};if(this.crowds[t.body].put(this.m,a,t.shirt,t.cloth,(t.x-e.x)**2+(t.z-e.z)**2<=r),i<160&&n<.5){let e=(Y(t.x+.3,t.z)-Y(t.x-.3,t.z))/.6,n=(Y(t.x,t.z+.3)-Y(t.x,t.z-.3))/.6;this.q.setFromUnitVectors(this.up,this.v.set(-e,1,-n).normalize());let r=t.clip===`walk`||t.clip===`carry`?.95:.82;this.blobs.setMatrixAt(i++,this.m.compose(this.v.set(t.x,Y(t.x,t.z)+.015,t.z),this.q,this.s.set(r,1,r)))}}for(let e of Object.values(this.crowds))e.end();this.blobs.count=i,this.blobs.instanceMatrix.needsUpdate=!0}},E5=`./`,e7=[[[`Marlon`,[`dig`,`plant`,`tend`],2,0xc98a2d,3891082,1.01,`man2`]],[[`Shanice`,[`unload`,`plant`,`dig`,`tend`],2,7031418,0xc9573a,.98,`woman2`],[`Delroy`,[`dig`,`haul`,`tend`],3,8362602,0xb23a2c,1,`man2`]]],t7={everton:[`Everton`,[`dig`,`plant`,`tend`],1,4157322,3092275,1.03,`man2`],simone:[`Simone`,[`unload`,`haul`],3,0xb8552f,0xe0a63a,.99,`woman2`],una:[`Miss Una`,[],1,0xd9c7a0,8007482,.96,`woman2`],nadine:[`Nadine`,[`stock`,`haul`],2,0xd98a9a,2898514,.97,`woman2`],andre:[`Andre`,[`feed`,`dig`,`plant`,`tend`],2,0xa9b84a,4864812,1,`man2`],donkey:[`Mr. Bertie`,[],1,9075290,3881526,.97,`man`]},n7={x:-10.4,z:2,yaw:.3},r7=[[`Miss Dell`,2,5209962,9056074,.97,`woman2`],[`Mr. Barrett`,1,0xe2ddcf,7035455,1.01,`man2`],[`Kemar`,3,3891082,2898514,1.02,`man2`],[`Teacher Grant`,1,0xf0e2c0,3100538,.98,`woman2`],[`Pastor Reid`,1,0xf2efe6,2368554,1.03,`man2`],[`Nurse Palmer`,3,0xe9f1f2,0xe4ecee,.96,`woman2`],[`Mr. Lloyd`,2,0xc23b2e,2898514,1,`man2`],[`Miss Gloria`,2,8018592,4157258,.95,`woman2`],[`Coach Dennis`,3,0xe8b52c,2059071,1.04,`man2`],[`Auntie Bev`,1,0xe0607a,0xe9c25a,.97,`woman2`]],i7=function*(){yield{go:[2.05,1.55],say:`going to the crates`},yield{do:`plant`,secs:2.75,say:`feeling the yam, one by one`,face:[1.1,1.6]},yield{do:`idle`,secs:5,say:`choosing the best yam`,face:[.9,1.6]},yield{do:`talk`,secs:6,say:`calling out the weight`,face:[.6,1.7]},yield{do:`plant`,secs:2.75,say:`turning over a crate`,face:[1.1,1.6]},yield{do:`idle`,secs:4,say:`writing in her book`,face:[.9,1.6]}},a7=class{canvas;scene=new Ti;cam=new mp(34,1,.3,900);gl;rich;sky;land;people;farm;goods;estate;haste=1;shift=0;shifted=0;chest=1.05;side=0;sided=0;time=0;wind={value:0};eye={x:.3,y:2.55,z:-.6,yaw:-.1,pitch:.135,dist:22};follow=null;now={...this.eye};composer=null;lens=null;lamp;warm=null;bulb=new vp(0xffb566,0,9,1.6);beasts;tether=new gi;goat=null;hens=[];dirt;bits=[];dpr=1;beats=[];calm=0;fixed=+(new URLSearchParams(location.search).get(`dpr`)??0);roof=9;hold=0;frames=[];constructor(e){this.canvas=e;let t=new URLSearchParams(location.search);this.rich=t.has(`high`)||!(matchMedia(`(pointer: coarse)`).matches||t.has(`low`)),C3.value=.01,this.gl=new xv({canvas:e,antialias:!this.rich,powerPreference:`high-performance`}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.gl.toneMapping=4,this.dpr=this.fixed||Math.min(devicePixelRatio,this.sharpest(),1.8)}async load(e,t=null){let n=`house.truck.yamhill.banana.palm.fence.tank.line.zfence.pole.ackee.box.house2.house3.truck3.mulch.stand.sign.rack.lamp.shop0.shop1.shop2.shop3.coop.garden.domino.bowl.pen0.pen.stable.hampers.woodpile.pasture`.split(`.`),r=0,i=t=>t.then(t=>(e(++r/(n.length+8)),t)),[,a,o,c,l,u,d,f,p,m,...h]=await Promise.all([i(function(e,t,n){return v4??=(async()=>{let r=async(t,r)=>{let i=new nu((await g4(`${e}surf/${t}.webp`,r)).c);return i.colorSpace=vt,_4(i,n)},i=async(t,r)=>{let{g:i,w:a,h:o}=await g4(`${e}surf/${t}_n.webp`,r),s=i.getImageData(0,0,a,o).data,c=a/2,l=new Uint8Array(c*o*4);for(let e=0;e<o;e++)for(let t=0;t<c;t++){let n=((o-1-e)*c+t)*4,r=(e*a+t)*4;l[n]=s[r],l[n+1]=s[r+c*4],l[n+2]=128,l[n+3]=255}return _4(new hc(l,c,o),n)},a=async()=>{let{g:r,w:i,h:a}=await g4(`${e}surf/detail.webp`,t?1:.5),o=i/4,s=a/o,c=r.getImageData(0,0,i,a).data,l=new Uint8Array(o*o*s*4);for(let e=0;e<a;e++){let t=a-1-e;for(let n=0;n<o;n++){let r=(t*o+n)*4,a=(e*i+n)*4;l[r]=c[a],l[r+1]=c[a+o*4],l[r+2]=c[a+o*8],l[r+3]=c[a+o*12]}}return _4(new fr(l,o,o,s),n)},o=t?1:.5;[h4.tTurf.value,h4.tTurfN.value,h4.tDirt.value,h4.tDirtN.value,h4.tCob.value,h4.tCobN.value,h4.tRock.value,h4.tRockN.value,h4.uDet.value]=await Promise.all([r(`turf`,o),i(`turf`,o),r(`dirt`,o),i(`dirt`,o),r(`cobble`,o),i(`cobble`,o),r(`rock`,1),i(`rock`,o),a()])})()}(E5,this.rich,Math.min(this.rich?12:6,this.gl.capabilities.getMaxAnisotropy()))),i(t3(`${E5}models/man.kd`)),i(t3(`${E5}models/woman.kd`)),i(t3(`${E5}models/man2.kd`)),i(t3(`${E5}models/woman2.kd`)),...[`goat`,`rooster`,`hen`,`kid-goat`,`donkey`].map(e=>i(new _y().loadAsync(`${E5}models/animals/${e}.glb`))),...n.map(e=>i(t3(`${E5}models/place/${e}.kd`)))]),[g,_,v,y,b,x,S,C,w,T,E,D,ee,O,k,A,te,j,M,ne,re,ie,N,ae,oe,se,ce,le,ue,de,fe,pe,me,he]=h;this.sky=new v5(this.scene,this.gl,this.rich,this.wind),this.land=new i8(this.scene,this.rich,this.wind);let ge=a3(),_e=a3({wind:this.wind,sway:.006,dry:!0}),ve=a3({wind:this.wind,sway:.0016});_e.side=ve.side=2;let ye=(e,t,n=3)=>(this.rich?e.geo.get(t):e.geo.get(t+`|lod`)??e.geo.get(t))[n-1],be=(e,t,n,r,i,a=0)=>{let o=new gi;o.position.set(n,Y(n,r)+a,r),o.rotation.y=i;for(let t of e.geo.keys()){if(t.endsWith(`|lod`))continue;let n=new nc(ye(e,t),ge),r=e.extra.pivots?.[t];r&&n.position.set(...r),n.castShadow=n.receiveShadow=!0,n.name=t,o.add(n)}return this.scene.add(o),o},xe=be(g,`house`,r6.x,r6.z,r6.turn,-.04);this.lamp=xe.children.find(e=>e.name.includes(`lamp`)),this.lamp.castShadow=!1,this.warm=xe.children.find(e=>e.name.includes(`warm`))??null,this.warm&&(this.warm.material=new ds({color:new W(1.55,.6,.1)}),this.warm.castShadow=this.warm.receiveShadow=!1),xe.updateMatrixWorld(!0),this.burns=[xe.localToWorld(this.lamp.position.clone().add(new V(0,-.12,.1))),new V(J.x,Y(J.x,J.z)+2.2,J.z+1.75),new V(J.x+.4,Y(J.x,J.z)+1.4,J.z+.55)],this.bulb.position.copy(this.burns[0]),this.scene.add(this.bulb);let Se=be(_,`truck`,q.x,q.z,q.turn,.02),Ce=a3();Ce.side=2;for(let e of Se.children)e.material=Ce;let we=(e,t,n,r=!0)=>{let i=new el(e,t,n.length),a=new hi;return n.forEach((e,t)=>{a.position.set(e.x,Y(e.x,e.z)-(e.drop??0),e.z),a.rotation.set(e.tilt??0,e.turn,0),a.scale.setScalar(e.size),a.updateMatrix(),i.setMatrixAt(t,a.matrix)}),i.castShadow=r,i.receiveShadow=!0,i.computeBoundingSphere(),this.scene.add(i),i};we(ye(y,`banana`),ve,[[-12.4,-3.4,.3,1.05],[-13.6,-5.8,2,.92],[-3.1,-9.4,4,1],[-11.8,-9.6,1.2,1.1],[12,-11.8,3,1]].map(([e,t,n,r])=>({x:e,z:t,turn:n,size:r,drop:.05}))),we(ye(b,`palm`),ve,[[-15.5,-11,.4,1.05],[-17.6,-8.6,2.5,.86],[19.5,-14,2.2,1.12],[1.5,-23,5,1.05],[-24,-20,3,1.1],[30.5,-5,1,.95]].map(([e,t,n,r])=>({x:e,z:t,turn:n,size:r})));let Te=()=>{let e=[],t=(t,n,r=-1)=>{let i=Math.hypot(n[0]-t[0],n[1]-t[1]),a=Math.round(i/2),o=-Math.atan2(n[1]-t[1],n[0]-t[0]);for(let i=0;i<a;i++)i!==r&&e.push({x:t[0]+(n[0]-t[0])*i/a,z:t[1]+(n[1]-t[1])*i/a,turn:o,size:1})};for(let[e,n]of fb(this.plots))t(e,n);return e},Ee=we(ye(x,`fence`),ge,Te());be(S,`tank`,-4.05,-6.9,.35,-.05),we(ye(C,`line`),a3({wind:this.wind,sway:.009}),[{x:.35,z:-5.1,turn:.1,size:1}]),we(ye(w,`zfence`),ge,[{x:-4.6,z:-9,turn:.04,size:1}]);let et=we(ye(w,`zfence`),ge,[{x:-1.62,z:-9.1,turn:-.05,size:1}]),tt=be(ue,`pen0`,l6.x,l6.z,l6.turn),nt=be(de,`pen`,l6.x,l6.z,l6.turn),rt=be(fe,`stable`,f6.x,f6.z,f6.turn),it=be(he,`pasture`,u6.x,u6.z,u6.turn),at=be(oe,`coop`,d6.x,d6.z,d6.turn),ot=be(me,`woodpile`,p6.x,p6.z,p6.turn),st=be(pe,`hampers`,0,0,0);this.scene.remove(st),this.beasts=new u8(this.scene,u,p,m,st),this.wires(ye(T,`pole`),ge),this.trees(ye(E,`ackee`),ge),this.beast(u),this.fowl(d,f);let ct=+(new URLSearchParams(location.search).get(`people`)??0);this.farm=d5(t,(e,t,n,r)=>new ux(e,t,n,r),Math.max(0,Math.min(18,ct-6))),this.estate=new u5(this.farm),t&&this.estate.restore(t,Date.now()),this.people=new T5({man:a,woman:o,man2:c,woman2:l},this.scene,this.farm),this.cast(ct);let lt=(e,t)=>[...e.geo.keys()].find(e=>e.includes(`~`+t)&&!e.endsWith(`|lod`)),ut=lt(v,`vine`);this.goods=new g5(this.farm,this.people,Se,{mound:ye(v,`yamhill`),stake:ye(v,lt(v,`stake`)),dug:ye(v,lt(v,`dug`)),vine:[ye(v,ut,1),ye(v,ut,2),ye(v,ut,3)],mulch:ye(A,`mulch`),full:ye(D,`box`),empty:ye(D,lt(D,`empty`)),yam:ye(D,lt(D,`yam`))},ge,_e,this.scene);let P=(e,t)=>{[...t.geo.keys()].filter(e=>!e.endsWith(`|lod`)).forEach((n,r)=>{e.children[r].geometry=ye(t,n)})};this.estate;let dt=this.farm,ft=be(te,`stand`,-.5,1.54,0),pt=be(M,`rack`,1.4,-3.5,.25),F=be(j,`sign`,0,0,0),mt=[[-3.2,-1.2,.6],[-10.6,1.6,2.2],[-5.9,3.7,2.6]].map(([e,t,n])=>be(ne,`lamp`,e,t,n)),I=new ds({color:new W(3.2,1.7,.6)});this.glass=I.color;for(let e of mt){let t=e.children.find(e=>e.name.includes(`glow`));t.material=I,t.castShadow=!1}let ht=new Uint8Array(16384);for(let e=0;e<4096;e++){let t=Math.max(0,1-Math.hypot(e%64/64-.5,Math.floor(e/64)/64-.5)*2);ht.set([255,255,255,255*t*t*(3-2*t)],e*4)}let gt=new hc(ht,64,64);gt.magFilter=s,gt.needsUpdate=!0,this.pools=mt.map(e=>{let t=new id(7.5,7.5,16,16).rotateX(-Math.PI/2),n=t.attributes.position,r=e.position.x+Math.sin(e.rotation.y)*.36,i=e.position.z+Math.cos(e.rotation.y)*.36;for(let e=0;e<n.count;e++)n.setXYZ(e,n.getX(e)+r,Y(n.getX(e)+r,n.getZ(e)+i)+.05,n.getZ(e)+i);let a=new nc(t,new ds({map:gt,color:0xffa14a,transparent:!0,opacity:.17,blending:2,depthWrite:!1}));return a.visible=!1,this.scene.add(a),a});let _t=[re,ie,N,ae].map((e,t)=>be(e,`shop`+t,J.x,J.z,J.turn,.03)),yt=be(oe,`coop`,i6.x,i6.z,i6.turn),bt=be(se,`garden`,a6.x,a6.z,a6.turn,.01),xt=be(ce,`domino`,o6.x,o6.z,.5),St=be(le,`bowl`,s6.x,s6.z,s6.turn),Ct=_t[3].children.find(e=>e.name.includes(`glow`));Ct.castShadow=!1,this.glare=e=>{Ct.material=e?I:ge};for(let e of St.children.filter(e=>e.name.includes(`pan`)||e.name.includes(`pods`)))e.name.includes(`pods`)&&(this.bowl.pods=e),this.bowl.g.add(e),e.position.set(0,0,0);this.scene.add(this.bowl.g);{let e=new id(7,6,14,12).rotateX(-Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setXYZ(e,t.getX(e)+J.x,Y(t.getX(e)+J.x,t.getZ(e)+J.z+2)+.05,t.getZ(e)+J.z+2);this.shine=new nc(e,Object.assign(this.pools[0].material.clone(),{opacity:.1})),this.shine.visible=!1,this.scene.add(this.shine)}let wt=n6(41),Tt=new hi,Et=new el(b3(9,.7,6),e6(`stone`),90);{let e=0;for(let t=1;t<C6.length;t++){let[n,r]=C6[t-1],[i,a]=C6[t],o=Math.hypot(i-n,a-r),s=Math.round(o/.235);for(let t=0;t<s&&e<90;t++){let c=t/s,l=(e%2?1:-1)*(.19+wt()*.05),u=n+(i-n)*c-(a-r)/o*l,d=r+(a-r)*c+(i-n)/o*l;Tt.position.set(u,Y(u,d)-.028,d),Tt.rotation.set(0,wt()*6,0);let f=.2+wt()*.06;Tt.scale.set(f,.075,f*(.8+wt()*.25)),Tt.updateMatrix(),Et.setColorAt(e,new W().setScalar(.5+wt()*.16)),Et.setMatrixAt(e++,Tt.matrix)}}Et.count=e,Et.receiveShadow=!0,this.scene.add(Et)}let en=[0,1].map(e=>{let t=n6(60+e),n=[];for(let r=0;r<900&&n.length<34;r++){let[r,i]=tb(y6.w/2+e*5+t()*6.6,(t()-.5)*y6.d*1.02);ab(r,i,e,-.1)&&!n.some(e=>Math.hypot(e.x-r,e.z-i)<1.05)&&n.push({x:r,z:i,turn:t()*6.28,size:.45+t()**2*1.25,drop:.08,tall:.7+t()*.9})}return n}),tn=h3(`oak`),nn=T3(tn,this.wind,.006,this.sky.dir),L=E3(tn,this.wind,.006);this.bush=en.map((e,t)=>{let n=we(y3(12+t,.62,this.rich?150:80,.17).leaf,nn,e),r=new W,i=n6(8+t);return e.forEach((e,t)=>n.setColorAt(t,r.setRGB(.15+i()*.1,.27+i()*.08,.04+i()*.02))),n.customDepthMaterial=L,{im:n,at:e,k:1}}),this.bush.push(...en.map((e,t)=>{let n=n6(90+t),r=e.filter((e,t)=>t%2==0).map(e=>({...e,x:e.x+(n()-.5)*.9,z:e.z+(n()-.5)*.9,size:.55+n()*.6,tall:1.25+n()*.9,turn:n()*6})),i=we(y3(31+t,.5,this.rich?60:34,.36).leaf,nn,r),a=new W;return r.forEach((e,t)=>i.setColorAt(t,a.setRGB(.2+n()*.13,.3+n()*.07,.05))),{im:i,at:r,k:1}}));for(let e of this.bush)this.settle(e,1);this.fit=()=>{let e=this.on(`paint`)?3:this.on(`roof`)?2:1;P(xe,e===3?O:e===2?ee:g),ft.visible=this.on(`stand`);let t=this.on(`shop3`)?3:this.on(`shop2`)?2:+!!this.on(`shop1`);_t.forEach((e,n)=>e.visible=n===t),yt.visible=this.on(`coop`),at.visible=this.on(`coop2`),it.visible=this.heap.visible=this.on(`pasture`),this.flock(),bt.visible=this.on(`garden`),xt.visible=t>1;let n=this.on(`pen`),r=this.on(`donkey`);tt.visible=!n,nt.visible=n,et.visible=!n&&!r,rt.visible=ot.visible=r,this.beasts.fit(e=>this.on(e)),this.goat&&(this.goat.o.visible=this.tether.visible=!n);let i=[{x:J.x,z:J.z+.04,a:t?1.42:1.24,b:t?1.18:1}];t&&i.push({x:J.x+.1,z:J.z+1.85,a:1.75,b:.85}),this.on(`stand`)&&i.push({x:-.375,z:1.6,a:2.575,b:1.05}),yt.visible&&i.push({...i6,a:.62,b:.8}),bt.visible&&i.push({...a6,a:1.2,b:.7}),xt.visible&&i.push({...o6,a:.8,b:.6}),i.push({...l6,a:n?2.6:1.2,b:n?2:1}),it.visible&&i.push({...u6,a:4.75,b:3.05}),at.visible&&i.push({...d6,a:.62,b:.8}),r&&i.push({x:f6.x,z:f6.z+.5,a:1.7,b:1.9},{...p6,a:.8,b:.45}),this.land.mow(i);let a=dt.crew.find(e=>e.name===`Miss Ivy`);for(a&&dt.shop&&(dt.party>0||!this.ready)&&Math.hypot(a.x-J.x,a.z-J.z)>1&&Object.assign(a,{x:J.x+.25,z:J.z-(dt.shop>1?.08:.42),yaw:0,act:null,job:null,path:[]});dt.shop>dt.crew.filter(e=>e.guest).length;){let[e,t,n,r,i,a]=r7[dt.crew.filter(e=>e.guest).length];this.people.add(dt.neighbour(e,i),a,t,n,r)}pt.visible=this.on(`tools`);for(let e of mt)e.visible=this.on(`lamps`);if(this.lit(),Et.visible=this.on(`path`),this.goods.straw=this.on(`mulch`),this.land.road.value=+!!this.on(`road`),F.visible=this.plots<2,F.visible){let[e,t]=tb(y6.w/2+this.plots*5+2.3,5.4);F.position.set(e,Y(e,t),t),F.rotation.y=-.35}},this.lookTruck=()=>{let e=dt.wantCap===20||dt.truck.cap===20||this.trying===`truck`?k:_;e!==this.wearing&&(P(Se,e),this.wearing=e)},this.wearing=_,this.refence=()=>{this.scene.remove(Ee),Ee.dispose(),Ee=we(ye(x,`fence`),ge,Te()),this.fenced=this.plots},dt.onLand=()=>{this.look(null),this.land.open(dt.plots),this.refence(),this.fit();for(let[e,t,n,r,i,a,o]of e7[dt.plots-1]??[])this.people.add(dt.add(e,27+this.people.list.length*.9,11.2,t,a,1),o,n,r,i)},dt.onHire=e=>{let t=this.trying===e;this.look(null);let n=e===`donkey`,r=this.bring(e,n?m6.home[0]:t?n7.x:27,n?m6.home[1]:t?n7.z:11.2);if(t&&!n){let e=[n7.x+Math.sin(n7.yaw+.22)*4,n7.z+Math.cos(n7.yaw+.22)*4];r.w.job=(function*(){yield{do:`talk`,secs:9,face:e,say:`saying good morning`}})()}},dt.plots&&(this.land.open(dt.plots),this.refence(),this.bush.forEach((e,t)=>{t%2<dt.plots&&(e.k=0,e.im.visible=!1)}));{let e=new rd(1,0),t=new gd({color:7024664,roughness:1});this.dirt=new el(e,t,60),this.dirt.frustumCulled=!1,this.dirt.count=0,this.scene.add(this.dirt),this.people.onDig=(e,t,n)=>{for(let r=0;r<9&&this.bits.length<60;r++)this.bits.push({p:new V(e+(Math.random()-.5)*.2,t,n+(Math.random()-.5)*.2),v:new V((Math.random()-.5)*1.3,1+Math.random()*1.3,(Math.random()-.5)*1.3),t:0,s:.012+Math.random()*.022})}}this.fit(),this.ready=!0,this.lookTruck(),this.rich&&this.finish(),this.set(`dawn`),this.resize(),e(1)}wires(e,t){let n=[[-21,-8.5],[3.6,-19.4],[25,-13]].map(([e,t])=>new V(e,Y(e,t),t)),r=[],i=(e,t,n)=>{let i=e.clone().lerp(t,.5);i.y-=n*2,r.push(new od(new td(e,i,t),26,.014,4))};for(let r of n){let n=new nc(e,t);n.position.copy(r),n.rotation.y=.06,n.castShadow=!0,this.scene.add(n)}let a=(e,t)=>e.clone().add(new V(.05,7.16,t));for(let e of[-.82,-.3,.82])i(a(n[0],e),a(n[1],e),.75),i(a(n[1],e),a(n[2],e),.7);i(n[1].clone().add(new V(0,6.2,0)),new V(2.74,3.62,-1.7).applyAxisAngle(new V(0,1,0),r6.turn).add(new V(r6.x,Y(r6.x,r6.z),r6.z)),.35),this.scene.add(new nc(Sv(r),new gd({color:1907999,roughness:.8})))}heap;trees(e,t){let n=h3(`oak`),r=this.sky.dir,i=T3(n,this.wind,.006,r),a=E3(n,this.wind,.006),o=e6(`bark`),s=n6(9),c=new hi,l=new W,u=(e,t,n,r)=>{let l=new el(e.leaf,i,t.length),u=e.wood&&new el(e.wood,o,t.length);t.forEach(([e,t,r,i],a)=>{c.position.set(e,Y(e,t)-.1,t),c.rotation.set((s()-.5)*.12,i??s()*6.28,(s()-.5)*.12),c.scale.set(r,r*(.8+s()*.45),r),c.updateMatrix(),l.setMatrixAt(a,c.matrix),u?.setMatrixAt(a,c.matrix),l.setColorAt(a,n())});for(let e of[l,u])e&&(e.castShadow=r,e.receiveShadow=!0,e.computeBoundingSphere(),this.scene.add(e));l.customDepthMaterial=a},d=()=>l.setRGB(.085+s()*.03,.2+s()*.05,.035),f=()=>l.setRGB(.13+s()*.09,.28+s()*.1,.04+s()*.02),p=this.rich?1:.55;u(v3(4,7.4,3.9,1500*p|0,this.rich?.42:.52,.35),[[-1.2,-11.4,1,1]],d,!0),u(v3(11,6,3.1,900*p|0,.46,.8),[[-17.5,1.2,1],[31,1,1.1],[15.5,-14.5,1.15],[-21,-4,1.2]],d,!0);let m=[[],[],[]];for(let e=0;e<2600&&m.flat().length<(this.rich?330:190);e++){let t=(s()-.5)*126,n=-14-s()**1.2*58+(Math.abs(t)>26?s()*40:0);if(Cb(t*.09+5,n*.09)<.44||Math.hypot(t,n+2)<18.5||ab(t,n,0,2)||ab(t,n,1,3)||n>3&&Math.abs(t)<34||n>24)continue;let r=Math.abs(t-5+n*.12);n<-16&&r<15&&s()<.8||w6(b6,t,n)<4.5||m.flat().some(e=>Math.hypot(e[0]-t,e[1]-n)<2.1)||m[e%3].push([t,n,.7+s()*.75])}for(let e of m)for(let t=e.length;t--;){let[n,r]=E6(u6,e[t][0],e[t][1]);Math.abs(n)<7.2&&Math.abs(r)<5.6&&e.splice(t,1)}u(v3(21,5.2,2.7,230,.62,.9),m[0],f,!1),u(v3(35,7.2,2.6,230,.62,1),m[1],f,!1),u(y3(5,1.5,70,.5),m[2],f,!1),u(y3(8,.62,this.rich?240:130,.15),[[-11.7,-.9,1],[-10.7,-1.05,.85],[-3.6,-3.4,1],[-3.3,-4.5,.9],[-12.5,-2,1.1]],f,!0);let h=t6(5),g=new gd({color:0xd61f2c,roughness:.55,side:2}),_=[];for(let[e,t,n]of[[-11.7,-.9,1],[-10.7,-1.05,.85],[-3.6,-3.4,1],[-3.3,-4.5,.9],[-12.5,-2,1.1]])for(let r=0;r<11;r++){let r=s()*6.28,i=.25+s()*.72,a=Math.sqrt(1-i*i);c.position.set(e+Math.cos(r)*a*.66*n,Y(e,t)-.1+i*.56*n,t+Math.sin(r)*a*.66*n),c.up.set(0,1,0),c.quaternion.setFromUnitVectors(new V(0,1,0),new V(Math.cos(r)*a,i,Math.sin(r)*a).normalize()),c.scale.setScalar(.85),c.updateMatrix(),_.push(c.matrix.clone().multiply(new U().makeTranslation(0,-.27,0)))}let v=new el(h.petals,g,_.length);_.forEach((e,t)=>v.setMatrixAt(t,e)),this.scene.add(v);let y=e6(`stone`),b=b3(3,.7,this.rich?10:6),x=[[1.4,-8.8,.55],[2.1,-9.6,.34],[-14.8,3.6,.7],[29.6,7.4,.8],[30.4,8.3,.4],[-3.3,7.3,.3],[6.5,8.6,.36],[-9.8,2.4,.26]],S=new el(b,y,x.length);x.forEach(([e,t,n],r)=>{c.position.set(e,Y(e,t)-n*.2,t),c.rotation.set(0,r*1.7,0),c.scale.setScalar(n),c.updateMatrix(),S.setMatrixAt(r,c.matrix)}),S.castShadow=S.receiveShadow=!0,this.scene.add(S);let C=[[2.7,-.75,1,.1],[1.75,-.35,.5,1.3],[3.6,-.2,.52,2.9],[2.45,.15,.5,4.1],[3.45,-1.7,.62,5.2],[1.95,-1.55,.5,.8]],w=this.heap=new el(b3(17,.75,this.rich?12:7),y,C.length);C.forEach(([e,t,n,r],i)=>{let[a,o]=T6(u6,e,t);c.position.set(a,Y(a,o)-n*.1,o),c.rotation.set(0,r,0),c.scale.set(n,n*.62,n),c.updateMatrix(),w.setMatrixAt(i,c.matrix)}),w.castShadow=w.receiveShadow=!0,this.scene.add(w);let T=new el(e,t,120);for(let e=0;e<120;e++){let t=s()*6.28,n=-.62+s()*1.15,r=Math.sqrt(1-n*n),i=e>111,a=-1.2+Math.cos(t)*(i?1+s()*2.4:3.72*r),o=-11.4+Math.sin(t)*(i?1+s()*2.4:3.72*r);c.position.set(a,i?Y(a,o)+.16:Y(-1.2,-11.4)+5.15+n*2.25,o),c.rotation.set((s()-.5)*.7,s()*6.28,(s()-.5)*.7),c.scale.setScalar(1.35+s()*.5),c.updateMatrix(),T.setMatrixAt(e,c.matrix)}T.castShadow=this.rich,this.scene.add(T);let E=new el(new ad(.075,10,8).scale(1,1.25,.9),new gd({roughness:.5}),46);for(let e=0;e<46;e++){let t=s()*6.28,n=e>33,r=n?.8+s()*2.6:1.2+s()*1.7,i=-17.5+Math.cos(t)*r,a=1.2+Math.sin(t)*r;c.position.set(i,Y(i,a)+(n?.05:3.15+s()*.5),a),c.rotation.set(s(),s()*6,s()),c.scale.setScalar(1),c.updateMatrix(),E.setMatrixAt(e,c.matrix),E.setColorAt(e,l.setHSL(.07+s()*.06,.85,.42))}E.castShadow=this.rich,this.scene.add(E)}beast(e){let t=e.scene;t.position.set(-3.9,Y(-3.9,.1),.1),t.rotation.y=.9,t.scale.setScalar(.86),t.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1)}),this.scene.add(t);let n=new _m(t),r=t=>n.clipAction(e.animations.find(e=>t.test(e.name)));this.goat={o:t,mix:n,graze:r(/graze/i).play(),look:r(/idle/i).play(),t:0};let i=-5.4,a=new V(i,Y(i,.6)+.16,.6),o=new V(-3.6,Y(-3.9,.1)+.34,0),s=e=>{let t=a.clone().lerp(o,e);return t.z+=.16*Math.sin(e*7),t.y=Y(t.x,t.z)+.02,t},c=new nc(new od(new yu([a,s(.14),s(.36),s(.58),s(.78),o]),40,.009,5),new gd({color:0xb59a6a,roughness:1})),l=new nc(new cu(.022,.016,.4,7),new gd({color:5979428,roughness:.9}));l.position.set(i,Y(i,.6)+.08,.6),l.rotation.z=.2,l.castShadow=!0,this.tether.add(c,l),this.scene.add(this.tether)}fowl(e,t){let n=[[1,1,1],[1,1,1],[1.25,.95,.6],[.62,.5,.5],[2.1,2.6,3],[.4,.42,.5],[1.5,1.6,1.2],[.8,.62,.55],[1.7,1.25,.8],[1.9,2.3,2.5],[.5,.5,.62],[1.3,1.1,.9],[1,.8,.6],[2.2,2.7,3.1],[.7,.7,.8],[1.6,1.3,1]],r=n6(77);for(let[i,a,o,s]of[[e,-8.6,.2,1],[t,-9.7,.9,.95],[t,-7.9,2.4,.9],[t,-10.4,-.6,1],[t,-9.3,1.5,.92],[t,-10.9,.7,.98],[t,-7.1,1.7,.9],[t,-8.3,1.1,1],[t,-10.2,1.9,.94],[t,-6.3,.9,.96],[t,-12.9,.6,.95],[t,-11.4,2.5,1],[t,-13.2,2.4,.9],[t,-11,3.1,.97],[t,-12.4,2.9,.93],[t,-10.7,1.2,1]]){let e=hy(i.scene),c=ey(i===t?`hen`:`rooster`,e,new W(...n[this.hens.length]));e.scale.setScalar(s),e.traverse(e=>{if(e.isMesh&&e.name!==`far`&&(e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,this.hens.length>1)){let t=e=>{let t=e.clone();return t.color?.multiply(new W(...n[this.hens.length])),t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}}),this.scene.add(e);let l=new _m(e),u=e=>{let t=l.clipAction(i.animations.find(t=>e.test(t.name)));return t.play().setEffectiveWeight(0),t.time=r()*t.getClip().duration,t};this.hens.push({o:e,mix:l,act:{idle:u(/idle/i),peck:u(/peck/i),walk:u(/walk/i)},home:[a,o],to:[a,o],left:r()*4,yaw:r()*6.28,now:`peck`,on:!0,far:!1,owe:0,odd:this.hens.length%2==0,close:c}),e.position.set(a,Y(a,o),o),this.hens.at(-1).act.peck.setEffectiveWeight(1),l.update(.01)}}bowl={g:new gi,pods:null,by:null,x:s6.x,z:s6.z,up:.55,full:!1};chore=0;apron=0;shells=null;shellKey=``;drawEggs(){let e=this.estate,t=Math.min(6,e.eggs),n=e.nests.join()+`|`+t;if(n===this.shellKey)return;if(this.shellKey=n,!this.shells){let e=new ad(.034,14,10);e.scale(1,1.28,1),this.shells=new el(e,new gd({color:0xe9cfae,roughness:.55}),12),this.shells.frustumCulled=!1,this.shells.castShadow=!0,this.scene.add(this.shells)}let r=new hi,i=0;e.nests.forEach((e,t)=>{if(!e)return;let[n,a]=gb[t];r.position.set(n,Y(n,a)+.05,a),r.rotation.set(1.3,t,.2),r.scale.setScalar(1.35),r.updateMatrix(),this.shells.setMatrixAt(i++,r.matrix)});for(let e=0;e<t;e++){let t=s6.x+.3+e%3*.075,n=s6.z-.05+(e/3|0)*.08;r.position.set(t,Y(s6.x,s6.z)+.59,n),r.rotation.set(1.35,e*1.3,0),r.scale.setScalar(1),r.updateMatrix(),this.shells.setMatrixAt(i++,r.matrix)}this.shells.count=i,this.shells.instanceMatrix.needsUpdate=!0}chances(){return[...this.estate.nests.flatMap((e,t)=>e?[{key:`e`+t,kind:`egg`,i:t,x:gb[t][0],z:gb[t][1],up:.3}]:[]),...this.farm.hills.flatMap((e,t)=>e.state===`ripe`&&!e.by&&e.dug===void 0&&e.rise===void 0?[{key:`h`+t,kind:`yam`,i:t,x:e.x,z:e.z,up:1.15}]:[])]}help(e,t){if(e===`egg`)return this.estate.egg(t);let n=this.farm.hills[t];if(!n||!this.farm.help(n))return!1;for(let e=0;e<2;e++)this.people.onDig(n.x+(e-.5)*.3,Y(n.x,n.z)+.3,n.z);return this.estate.did(`open`),!0}cleaned=!1;showing=!1;carryBowl(){let e=this.bowl;e.by?(this.people.held(e.by,e.g.matrix),e.g.matrixAutoUpdate=!1,e.g.matrixWorldNeedsUpdate=!0):(e.g.matrixAutoUpdate=!0,e.g.position.set(e.x,Y(e.x,e.z)+e.up,e.z),e.g.rotation.set(0,.4,0),e.g.scale.setScalar(1)),e.pods&&(e.pods.visible=e.full)}yard(e){this.carryBowl(),this.drawEggs(),this.beasts.step(e,this.farm.crew.find(e=>e.name===`Mr. Bertie`)??null,this.farm.crew,this.inView);{let e=this.cam.position,t=this.closer;for(let n of this.beasts.pen)n.far=e.distanceTo(n.o.position)>9*t,n.close(!n.far);let n=this.beasts.donkey;n.close(e.distanceTo(n.o.position)<12*t);for(let n of this.hens)n.far=e.distanceTo(n.o.position)>5.5*t,n.close(!n.far)}let t=this.goat;if(t?.o.visible){t.t+=e;let n=vn.smoothstep(Math.sin(t.t*.42+1.2),-.25,.15);t.graze.setEffectiveWeight(1-n),t.look.setEffectiveWeight(n),t.mix.update(e)}for(let t of this.hens)if(t.on){if(t.left-=e,t.left<=0){let e=Math.random();if(t.now!==`walk`&&e<.45){t.now=`walk`;let e=Math.random()*6.28,n=.4+Math.random()*1.1;t.to=[t.home[0]+Math.cos(e)*n,t.home[1]+Math.sin(e)*n*.7],t.left=9}else t.now=e<.82?`peck`:`idle`,t.left=1.6+Math.random()*3.2}if(t.now===`walk`){let n=t.to[0]-t.o.position.x,r=t.to[1]-t.o.position.z,i=Math.hypot(n,r),a=Math.atan2(n,r),o=Math.atan2(Math.sin(a-t.yaw),Math.cos(a-t.yaw));if(t.yaw+=o*Math.min(1,e*6),i<.05)t.left=0;else{let n=Math.min(i,e*.32)*Math.max(0,1-Math.abs(o));t.o.position.x+=Math.sin(t.yaw)*n,t.o.position.z+=Math.cos(t.yaw)*n}}{let n=t.o.position;for(let r of this.hens)if(r!==t&&r.on){let t=n.x-r.o.position.x,i=n.z-r.o.position.z,a=Math.hypot(t,i)||.01;if(a<.42){let r=Math.min(.42-a,e*.5);n.x+=t/a*r,n.z+=i/a*r}}for(let r of this.farm.ground.solids)if(!(Math.abs(r.x-n.x)>2||Math.abs(r.z-n.z)>2||`turn`in r&&r.a>2)&&hb(r,n.x,n.z)<.16){let i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a)||.01;n.x+=i/o*e*.5,n.z+=a/o*e*.5,t.now===`walk`&&(t.left=0)}}t.o.position.y=Y(t.o.position.x,t.o.position.z),t.o.rotation.y=t.yaw;{let e=this.inView(t.o.position.x,t.o.position.z);if(e!==!!t.o.parent&&(e?this.scene.add(t.o):t.o.removeFromParent()),t.o.visible=e,!e)continue}if(t.owe+=e,t.odd=!t.odd,!(t.far&&t.odd)){for(let e of[`idle`,`peck`,`walk`]){let n=t.act[e].getEffectiveWeight();t.act[e].setEffectiveWeight(n+(+(t.now===e)-n)*Math.min(1,t.owe*7))}t.mix.update(t.owe),t.owe=0}}}closer=1;lens3=new il;ball3=new fo;seenAt=-1;inView=(e,t)=>(this.seenAt!==this.time&&(this.seenAt=this.time,this.lens3.setFromProjectionMatrix(new U().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse))),this.ball3.center.set(e,Y(e,t)+.5,t),this.ball3.radius=2.6,this.lens3.intersectsSphere(this.ball3));flock(){this.hens.forEach((e,t)=>{e.on=t<4||this.on(`hen`+t),e.on||(e.o.visible=!1,e.o.removeFromParent())})}pools=[];bush=[];wearing=null;lookTruck=()=>{};when=`dawn`;fit=()=>{};glass=null;toRuin(){let e=this.farm.crew.find(e=>e.name===`Miss Ivy`);e&&!this.farm.shop&&Object.assign(e,{x:J.x-2.3,z:J.z+2.5,yaw:1.7,act:null,job:null,path:[]})}lit(){let e=this.when===`dusk`,t=this.on(`shop3`);this.glass&&(this.when===`noon`?this.glass.setRGB(.62,.6,.52):this.glass.setRGB(3.2,1.7,.6));for(let t of this.pools)t.visible=e&&this.on(`lamps`);this.shine.visible=e&&t,this.glare(e&&t)}burns=[];shine;glare=()=>{};pot=0;burn(e){let t=this.now,n=this.when!==`dusk`&&this.farm.shop>1&&Math.hypot(t.x-J.x,t.z-J.z)<4.5,r=n?2:this.when===`dusk`&&this.on(`shop3`)&&Math.hypot(t.x-J.x,t.z-J.z)<Math.hypot(t.x-r6.x,t.z-r6.z)?1:0,i=n?.85:this.when===`dusk`?r?5:3:this.when===`noon`?0:.3;if(this.bulb.position.distanceToSquared(this.burns[r])>.01?(this.bulb.intensity-=e*9,(this.bulb.intensity<=0||!e)&&(this.bulb.intensity=0,this.bulb.position.copy(this.burns[r]))):this.bulb.intensity+=(i-this.bulb.intensity)*(e?Math.min(1,e*4):1),e&&this.estate.has(`shop3`)&&(this.pot-=e)<0){this.pot=.16;let e=J.x+.74,t=J.z+.52;this.goods.wisp(e,Y(e,t)+1.34,t)}}trying=null;undo=null;refence=()=>{};on(e){if(this.estate.has(e))return!0;for(let t=this.trying;t;t=xx.find(e=>e.id===t).needs??null)if(t===e)return!0;return!1}get plots(){return this.farm?Math.max(this.farm.plots,this.on(`land2`)?2:+!!this.on(`land1`)):0}guest=null;bring(e,t,n){for(;this.farm.crew.some(e=>!e.hidden&&Math.hypot(e.x-t,e.z-n)<.8);)t+=.9;let[r,i,a,o,s,c,l]=t7[e],u=this.farm.add(r,t,n,i,c,1,e===`una`?i7:e===`donkey`?this.leads:void 0);return u.yaw=n7.yaw,this.people.add(u,l,a,o,s)}pose(e){let t=e();return this.farm.crew.splice(this.farm.crew.indexOf(t.w),1),Object.assign(t.w,{x:n7.x,z:n7.z,yaw:n7.yaw,clip:`idle`,say:`waiting to hear from you`}),this.guest=t,t}model(e){this.unguest();let t=this.people.list.find(t=>t.name===e);t&&(this.people.mask=t,this.pose(()=>{let n=this.people.add(this.farm.add(e,0,0,[],t.size,1),t.body,t.outfit,0,0);return n.shirt.copy(t.shirt),n.cloth.copy(t.cloth),n}))}unguest(){let e=this.people.list,t=this.guest?e.indexOf(this.guest):-1;t>=0&&e.splice(t,1),this.follow&&this.follow===this.guest&&(this.follow=null),this.guest=null,this.people.mask=null}look(e){if(e===this.trying)return;let t=this.farm.plots;if(this.unguest(),this.undo?.(),this.undo=null,this.trying=null,this.goods.ghosts=[],this.goods.parade=``,this.bush.forEach((e,n)=>{n%2>=t&&(e.im.visible=e.k>0)}),e&&!this.estate.has(e)){this.trying=e,t7[e]&&e!==`donkey`&&this.pose(()=>this.bring(e,0,0));let n=this.plots;if(n>t){this.undo=this.land.peek(n);for(let e=t;e<n;e++)this.goods.ghosts.push(...ib(e).map((e,t)=>({...e,state:t%4?`grow`:`ripe`,g:t%4?.62+t*.37%.36:1,care:1,heap:1,vine:1,by:null,new:!0})));this.bush.forEach((e,t)=>{t%2<n&&(e.im.visible=!1)})}}this.plots!==this.fenced&&this.refence(),(e===`truck`||e===`rails`)&&(this.goods.parade=`rails`),this.fit()}fenced=0;ready=!1;spot(e){if(/^(goat|hen)\d/.test(e)){let t=this.beasts.pen.find(t=>t.need===e),n=this.hens[+e.slice(3)],r=(t??n).o.position;this.follow=null,this.pet={get x(){return r.x},get z(){return r.z},up:t?.5:.24,doing:``},Object.assign(this.eye,{y:this.pet.up,pitch:t?.3:.36,dist:(t?4.4:2.7)*(innerWidth<innerHeight?1.2:1)}),this.eye.yaw=this.clearest(.3);return}this.pet=null;let t=tb(y6.w/2+2.5,.4),n=tb(y6.w/2+6.2,.4),r={pen:[1.6,-14.3,1,.28,.34,12],kids:[1.7,-14,.8,.3,.3,9],pasture:[u6.x,u6.z+.6,.8,-.3,.4,14.5],coop2:[d6.x+.1,d6.z+.2,.55,.72,.2,5.2],donkey:[6.7,-14,1,-.3,.27,11],tools:[1.4,-3.5,.75,.25,.16,4.6],roof:[-7,-4.4,2,.55,.34,12],paint:[-6.4,-3.2,1.35,.62,.2,11],land1:[t[0],t[1],.3,-.35,.46,17],land2:[n[0],n[1],.3,-.35,.5,22],path:[1.8,-1,.1,-.2,.4,9],rails:[-1.9,4.5,.9,.62,.3,7],truck:[-2.3,4.5,.9,-.9,.2,7.5],mulch:[4.4,-.6,.3,-.35,.4,7],stand:[.75,1.5,.5,2.72,.42,7.2],road:[-4,6,.2,-1.05,.3,13],lamps:[-4.6,-1.6,1.3,.35,.16,9.5],coop:[i6.x+.1,i6.z+.2,.55,.72,.2,5.2],garden:[a6.x,a6.z,.3,.3,.42,5.6],shop1:[J.x,J.z+.3,1.05,.34,.17,8.4],shop2:[J.x+.4,J.z+.3,1.15,.34,.17,9.2],shop3:[J.x+.2,J.z+.3,1.6,.34,.14,11]};innerWidth<innerHeight&&e.startsWith(`shop`)&&(r[e][2]+=.75,r[e][5]*=1.08);let i=r[e];this.follow=null,this.pet=null,Object.assign(this.eye,{x:i[0],z:i[1],y:i[2],yaw:i[3],pitch:i[4],dist:i[5]*(innerWidth<innerHeight?1.18:1)})}face(e){let t=e?this.people.list.find(t=>t.name===e):this.guest,n=innerWidth<innerHeight;return t?t.w.hidden?(this.view(`truck`),!1):(this.pet=null,this.follow=t,Object.assign(this.eye,{pitch:.1,dist:n?3.5:3.9}),this.portrait=!!e,this.eye.yaw=this.want=e?this.front(t,null):t.yaw+.22,!0):!1}portrait=!1;want=0;look2=0;veil(e,t){let n=this.eye,r=n.dist*Math.cos(n.pitch),i=Math.sin(t),a=Math.cos(t),o=this.farm.truck,s=o.state===`market`?0:1,c=yb(vb,e.x,e.z,t,r)*2.5;for(let t of this.people.list){if(t===e||t.w.hidden)continue;let n=t.x-e.x,o=t.z-e.z,s=n*i+o*a,l=Math.abs(n*a-o*i);s>.2&&s<r+.5&&l<.8&&(c+=1.2-l*.6)}for(let t of this.farm.hills){if(t.vine<.45&&t.state!==`grow`)continue;let n=t.x-e.x,o=t.z-e.z,s=n*i+o*a;s>.45&&s<r+.3&&Math.abs(n*a-o*i)<.5&&(c+=.8)}if(this.on(`stand`))for(let t of[1.44,1.92]){let n=1.8-e.x,r=t-e.z;n*i+r*a>.1&&Math.abs(n*a-r*i)<.45&&(c+=1.6)}for(let t=1;t<=8;t++){let n=e.x+i*r*t/8,l=e.z+a*r*t/8;if(s){let e=n-o.x,t=l-o.z,r=Math.cos(o.turn),i=Math.sin(o.turn);Math.abs(e*r-t*i)<1.05&&Math.abs(e*i+t*r)<2.4&&(c+=.7)}Math.hypot(n-r6.x,l-r6.z)<3.3?c+=.7:this.farm.ground.room(n,l)<.05&&(c+=.3)}return c}front(e,t){let n=t??e.yaw,r=1e9;for(let i=0;i<17;i++){let a=(i-8)*.3,o=e.yaw+a,s=t===null?0:Math.abs(Math.atan2(Math.sin(o-t),Math.cos(o-t))),c=this.veil(e,o)*2+(this.veil(e,o-.14)+this.veil(e,o+.14))*.5+Math.abs(Math.abs(a)-.4)*.8+Math.max(0,Math.abs(a)-1.3)*1.2+s*.22;c<r&&(r=c,n=o)}return n}sees(e,t,n){let r=new V(e,Y(e,n)+t,n).project(this.cam);return r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1?null:[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]}over(e,t,n){let r=new V(e,Y(e,n)+t,n).project(this.cam);return[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]}pet=null;meet(e,t=+(e===`hen`)){let n=this.eye,r=innerWidth<innerHeight?1.2:1;this.follow=null;let i=[...this.beasts.pen,this.beasts.donkey],a=e===`goat`||e===`kid`||e===`donkey`?i[t]?.id===e&&(i[t].on||t===i.length-1&&i[t].o.visible)?i[t]:i.find((t,n)=>t.id===e&&(t.on||n===i.length-1&&t.o.visible)):null;if(a){let t=e===`donkey`,i=this.beasts;this.pet={get x(){return a.o.position.x},get z(){return a.o.position.z},up:t?.9:e===`kid`?.36:.5,get doing(){return i.doing(a)}},Object.assign(n,{y:this.pet.up,pitch:t?.2:.32,dist:(t?5.4:e===`kid`?3.4:4.4)*r}),n.yaw=this.clearest(t?a.yaw+.9:.3);return}if(e===`kid`||e===`donkey`){this.pet=null,this.look(e===`kid`?`kids`:`donkey`),this.spot(e===`kid`?`kids`:`donkey`);return}if(e===`goat`){let e=this.goat;this.pet={x:-3.9,z:.1,up:.5,get doing(){return Math.sin(e.t*.42+1.2)>0?`looking around`:`eating grass`}},Object.assign(n,{y:.5,pitch:.24,dist:4.2*r}),n.yaw=this.clearest(n.yaw);return}let o=this.hens[t];if((e===`hen`||e===`rooster`)&&o){this.pet={get x(){return o.o.position.x},get z(){return o.o.position.z},up:.24,get doing(){return o.now===`walk`?`taking a walk`:o.now===`peck`?`pecking in the grass`:`looking around`}},Object.assign(n,{y:.24,pitch:.36,dist:2.7*r}),n.yaw=this.clearest(o.yaw+.8);return}let s={ackee:[-1.2,-11.4,3.9,.1,.1,13],banana:[-12.4,-3.4,1.7,.9,.12,7.5],mango:[-17.5,1.2,3,1.2,.12,14],coconut:[-15.5,-11,5,.7,.06,17],yam:[4.4,-.6,.7,-.35,.3,6]}[e];this.pet=null,s&&Object.assign(n,{x:s[0],z:s[1],y:s[2],yaw:s[3],pitch:s[4],dist:s[5]})}blocked(e){let t=this.pet;if(!t)return 0;let n=this.eye.dist*Math.cos(this.eye.pitch),r=Math.sin(e),i=Math.cos(e),a=yb(mb,t.x,t.z,e,n);for(let e of this.people.list){if(e.w.hidden)continue;let o=e.x-t.x,s=e.z-t.z,c=o*r+s*i;c>.35&&c<n+.5&&Math.abs(o*i-s*r)<.75&&a++}let o=t.x+r*n-r6.x,s=t.z+i*n-r6.z;return Math.hypot(o,s)<3.6&&(a+=2),a}clearest(e){let t=e,n=1e9;for(let r=0;r<24;r++){let i=e+(r%2?1:-1)*Math.ceil(r/2)*.26,a=this.blocked(i)*10+this.blocked(i+.2)*3+this.blocked(i-.2)*3+Math.ceil(r/2)*.1;a<n&&(n=a,t=i)}return t}hire(){let e=this.farm;for(let t=0;t<e.plots;t++)for(let[n,r,i,a,o,s,c]of e7[t]){let[t,l]=tb(-3+this.people.list.length*1.5,-7.6);this.people.add(e.add(n,t,l,r,s,1),c,i,a,o)}for(let e in t7)if(this.estate.has(e)){let[t,n]=tb(-3+this.people.list.length*1.5,-7.6);this.bring(e,e===`una`?2.05:e===`donkey`?m6.home[0]:t,e===`una`?1.55:e===`donkey`?m6.home[1]:n)}}leads=e=>{let t=this.beasts,n=this.farm,r=()=>Math.hypot(t.at[0]-e.x,t.at[1]-e.z)>3.1,i=T6(l6,1.1,2.45),a=function*(n,i){for(let a=0;a<60&&Math.hypot(e.x-n[0],e.z-n[1])>.5;a++)yield{go:n,slack:.25,until:r,say:i},r()&&(yield{do:`idle`,secs:1.2,face:t.at,say:`waiting for Captain`})};return(function*(){let e=m6,r=[p6.x,p6.z];if(n.party>0)yield{do:`talk`,secs:6,face:t.at,say:`telling Captain about the party`};else{yield*a(e.home,`walking Captain home`),n.passing=!1,yield{do:`talk`,secs:5,face:t.at,say:`saying good morning to Captain`},yield{do:`idle`,secs:14,face:t.at,say:`letting the donkey rest`};for(let t of[e.east,e.top,e.bush])yield*a(t,`leading Captain up to the trees`);for(let t of[0,1,2])yield{do:`harvest`,secs:2.5,face:[e.bush[0]-.2,e.bush[1]-1.2],say:`gathering dry firewood under the trees`};for(t.loaded=!0,yield{do:`talk`,secs:3,face:t.at,say:`tying down the load`},yield*a(e.west,`bringing firewood down the hill`),n.passing=!0;n.crew.some(e=>e.doing===`feed`&&!e.hidden&&Math.hypot(e.x-i[0],e.z-i[1])<3);)yield{do:`idle`,secs:2,face:i,say:`waiting while the goats are fed`};yield*a(e.gap,`bringing firewood down the hill`),yield*a(e.pile,`bringing firewood for the coal pot`),yield{do:`plant`,secs:2.75,face:r,say:`stacking firewood for Miss Ivy`},t.loaded=!1,yield{do:`plant`,secs:2.75,face:r,say:`stacking firewood for Miss Ivy`},yield*a(e.lane,`walking Captain home`)}})()};clear(e){this.bush.forEach((t,n)=>{n%2>=this.farm.plots||t.k<=0||(t.k=Math.max(0,t.k-e/5),this.settle(t,t.k))})}settle(e,t){let n=new hi;e.at.forEach((r,i)=>{let a=Math.min(1,Math.max(0,t*1.7-i/e.at.length*.7));n.position.set(r.x,Y(r.x,r.z)-.08-(1-a)*.35,r.z),n.rotation.y=r.turn,n.scale.set(r.size*a,r.size*a*r.tall,r.size*a),n.updateMatrix(),e.im.setMatrixAt(i,n.matrix)}),e.im.instanceMatrix.needsUpdate=!0,e.im.visible=t>0}view(e){let t=this.farm.plots,n=tb(y6.w/2+(Math.max(1,t)-1)*5+2.5,1),r={house:[-6.4,-3.2,1.35,.62,.22,12.5],truck:[-2.3,4.5,.8,-.9,.3,9],field:[5.5,-1.5,.5,-.35,.42,15],crates:[-.4,1.8,.5,-.3,.42,8.5],land:[n[0],n[1],.4,-.3,.42,19],yard:[-6.4,-.4,.9,.5,.3,14],shop:[J.x,J.z+.4,.8,.3,.24,8.6]}[e];this.follow=null,this.pet=null,Object.assign(this.eye,{x:r[0],z:r[1],y:r[2],yaw:r[3],pitch:r[4],dist:r[5]*(innerWidth<innerHeight?1.12:1)})}under(e,t){let n=new ym;n.setFromCamera(new B(e/innerWidth*2-1,1-t/innerHeight*2),this.cam);let r=n.ray.origin,i=n.ray.direction;if(i.y>-.03)return null;let a=Y(this.now.x,this.now.z),o=0;for(let e=0;e<8;e++){if((o=(a-r.y)/i.y)<0||o>90)return null;a=Y(r.x+i.x*o,r.z+i.z*o)}return{x:r.x+i.x*o,z:r.z+i.z*o}}inside(){let e=this.eye;e.x=vn.clamp(e.x,-16,18+this.farm.plots*4),e.z=vn.clamp(e.z,-13,9)}loose(){this.follow=null,this.pet=null}slide(e,t){this.loose();let n=this.eye,r=2*n.dist*Math.tan(this.cam.fov*Math.PI/360)/innerHeight,i=t*Math.min(2.4,1/Math.max(.2,Math.sin(n.pitch))),a=Math.cos(n.yaw),o=Math.sin(n.yaw);n.x-=(e*a+i*o)*r,n.z-=(i*a-e*o)*r,n.y+=(.5-n.y)*.06,this.inside()}zoom(e,t=innerWidth/2,n=innerHeight/2){let r=this.eye,i=r.dist,a=this.follow||this.pet?null:this.under(t,n);if(r.dist=vn.clamp(i*e,2.6,34),a&&r.dist<i){let e=1-r.dist/i;r.x+=(a.x-r.x)*e,r.z+=(a.z-r.z)*e,r.y+=(.5-r.y)*e,this.inside()}}centre(e,t){let n=this.under(e,t);if(!n)return!1;this.loose();let r=this.eye;return r.x=n.x,r.z=n.z,r.y=.5,r.dist=Math.max(5,Math.min(r.dist,26)*.62),this.inside(),!0}touch(e,t){let n=new ym;n.setFromCamera(new B(e/innerWidth*2-1,1-t/innerHeight*2),this.cam);let r=n.ray,i=new V,a=new V,o=null,s=1e9,c=(e,t,n,c,l,u=0)=>{i.set(e,Y(e,n)+t,n);let d=a.copy(i).sub(r.origin).dot(r.direction);if(d<0)return;let f=r.at(d,a).distanceTo(i);if(f>c+(u?d*.011:0))return;let p=d-Math.sqrt(Math.max(0,c*c-f*f))-u;p<s&&(s=p,o=l)};this.people.list.forEach((e,t)=>{e.w.hidden||(c(e.x,.55,e.z,.42,{kind:`person`,i:t},3),c(e.x,1.25,e.z,.42,{kind:`person`,i:t},3))}),this.on(`pen`)||c(-3.9,.45,.1,.6,{kind:`fact`,id:`goat`},3),[...this.beasts.pen,this.beasts.donkey].forEach((e,t)=>{e.o.visible&&c(e.o.position.x,e.id===`donkey`?.8:e.id===`kid`?.3:.45,e.o.position.z,e.id===`donkey`?.8:.5,{kind:`fact`,id:e.id,i:t},3)});for(let e of[-1.6,0,1.6])c(T6(l6,e,0)[0],.6,T6(l6,e,0)[1],1.2,{kind:`thing`,id:`yard`});if(this.on(`donkey`)&&c(f6.x,1.2,f6.z,1.5,{kind:`thing`,id:`yard`}),this.on(`pasture`))for(let e of[-3.6,-1.8,0,1.8,3.6])c(T6(u6,e,0)[0],.6,T6(u6,e,0)[1],1.5,{kind:`thing`,id:`yard`});this.hens.forEach((e,t)=>e.on&&c(e.o.position.x,.22,e.o.position.z,.3,{kind:`fact`,id:t?`hen`:`rooster`,i:t},3));for(let[e,t,n]of[[-1.5,1.5,-1.5],[1.5,1.5,-1.5],[0,2.9,-1.7],[-1.6,1.4,.8],[1.6,1.4,.8]]){let r=Math.sin(r6.turn),i=Math.cos(r6.turn);c(r6.x+e*i+n*r,t,r6.z-e*r+n*i,1.5,{kind:`thing`,id:`house`})}for(let e of[-.8,0,.8])for(let t of this.on(`shop1`)?[.6,1.6]:[.3])c(J.x+e,t,J.z,this.on(`shop1`)?.8:.6,{kind:`thing`,id:`shop`});this.on(`garden`)&&c(a6.x,.2,a6.z,1,{kind:`thing`,id:`shop`}),this.on(`coop`)&&c(i6.x,.6,i6.z,.7,{kind:`thing`,id:`house`});let l=this.farm.truck;if(l.state!==`market`)for(let e of[-1.5,0,1.5])c(l.x+Math.sin(l.turn)*e,.85,l.z+Math.cos(l.turn)*e,.95,{kind:`thing`,id:`truck`});for(let e of[-1.9,-1.2,.2,.9])c(e,.35,1.54,.62,{kind:`thing`,id:`crates`});if(this.farm.hills.forEach((e,t)=>{e.rise===void 0&&(c(e.x,.35,e.z,.62,{kind:`hill`,i:t}),e.g>.4&&c(e.x,1.3,e.z,.4,{kind:`hill`,i:t}))}),this.bush.forEach((e,t)=>{if(t%2>=this.farm.plots)for(let t of e.at)c(t.x,.4,t.z,.75,{kind:`thing`,id:`land`})}),this.farm.plots<2){let[e,t]=tb(y6.w/2+this.farm.plots*5+2.3,5.4);c(e,.9,t,.75,{kind:`thing`,id:`land`},1)}c(-1.2,5.2,-11.4,3.4,{kind:`fact`,id:`ackee`});for(let[e,t]of[[-12.4,-3.4],[-13.6,-5.8],[-3.1,-9.4],[-11.8,-9.6],[12,-11.8]])c(e,1.2,t,.8,{kind:`fact`,id:`banana`}),c(e,2.6,t,1.3,{kind:`fact`,id:`banana`});c(-17.5,3.6,1.2,2.6,{kind:`fact`,id:`mango`});for(let[e,t]of[[-15.5,-11],[-17.6,-8.6],[19.5,-14],[1.5,-23],[-24,-20],[30.5,-5]])c(e,7.4,t,2,{kind:`fact`,id:`coconut`});return o}lately=[];cast(e){let t=this.people,n=this.farm,r=(e,r,i,a,o,s,c,l,u,d=`man`)=>t.add(n.add(e,r,i,a,l,1,u),d,o,s,c);r(`Trevor`,3.2,-.4,[`dig`,`tend`],3,0xe2ddcf,5211814,.99),r(`Winston`,5.2,1.2,[`dig`,`plant`,`tend`],2,4160076,3092275,1.03),r(`Desmond`,2.4,5.2,[`drive`,`unload`,`haul`,`watch`,`tend`],1,6258595,0xd9a441,.98);let i=this,a=this.estate;r(`Miss Pearl`,-6,1.25,[],1,0xe0a63a,0xb23a2c,1,function*(){let e=i.bowl,t=[s6.x,s6.z],r=[s6.x,s6.z-.66],o=n.crew.find(e=>e.name===`Miss Pearl`),s=[c6[0],c6[1]-.56],c=function*(t,n,r){yield{do:t,secs:1.46,face:n,say:r,tick:t=>{t>.45&&(e.by=o)}}},l=function*(t,n,r,i){yield{do:t,secs:1.36,face:n,say:i,tick:t=>{t>.57&&e.by&&(e.by=null,[e.x,e.z]=n,e.up=r)}}};if(e.up&&!e.full&&(yield{go:r,say:`going to her table`},yield*c(`lift2`,t,`taking her bowl`),yield{go:c6,how:`carry`,say:`going to the ackee tree`},yield*l(`lower`,s,0,`setting the bowl down`)),!e.full){yield{go:c6,say:`going to the ackee tree`};for(let t of[0,1,2])yield{do:`harvest`,secs:2.5,face:s,say:`gathering ackee that opened by itself`},t&&(e.full=!0)}e.up||(yield{go:c6,say:`gathering ackee that opened by itself`},yield*c(`lift`,s,`lifting the bowl`),yield{go:r,how:`carry`,say:`bringing the ackee home`},yield*l(`lower2`,t,.55,`setting the bowl on the table`));let u=[s6.x-.86,s6.z-.12],d=[q.x+(_b[0]-q.x)*.9,q.z],f=()=>n.truck.state===`loading`&&!n.truck.hurry&&a.bowls<2;if(!i.cleaned){yield{go:[u[0]-.1,u[1]+.62],say:`sitting down at her table`},yield{go:u,ghost:!0,say:`sitting down at her table`};for(let e=0;e<9&&n.party<=0;e++)yield{do:`sit`,secs:3,face:t,say:`cleaning ackee: only the yellow part is food`};i.cleaned=!0,yield{go:[u[0]-.1,u[1]+.62],ghost:!0,say:`getting up with clean ackee`}}for(;!f()&&n.party<=0;)yield{go:[-6,1.25],say:`waiting for the truck, the ackee is clean`},yield{do:`talk`,secs:5,face:[-7.1,1.95],say:`waiting for the truck, the ackee is clean`};n.party>0||(yield{go:r,say:`fetching the clean ackee`},yield*c(`lift2`,t,`fetching the clean ackee`),yield{go:_b,how:`carry`,say:`taking clean ackee to the truck`},f()&&(yield{do:`lower2`,secs:1.36,face:d,say:`packing ackee for market: $40 a bowl`,tick:t=>{t>.57&&e.full&&(e.full=!1,i.cleaned=!1,a.bowls++)}},yield{do:`lift2`,secs:1.46,face:d,say:`packing ackee for market: $40 a bowl`}),yield{go:r,how:`carry`,say:e.full?`too late for this truck`:`taking the empty bowl home`},yield*l(`lower2`,t,.55,`setting the bowl on the table`),e.full||(yield{go:[-6,1.25],say:`crossing the yard`},yield{do:`talk`,secs:9,say:`reasoning in the yard`,face:[-7.1,1.95]},yield{do:`idle`,secs:5,say:`looking over the farm`,face:[2,2]}))},`woman`);let o=function*(){let e=[J.x+.25,J.z-(n.shop>1?.08:.42)],t=n.crew.find(e=>e.name===`Miss Ivy`);Math.hypot(t.x-e[0],t.z-e[1])>1.2&&(yield{go:[J.x+1.95,J.z-.52],say:`going to open the shop`},yield{go:[J.x+.8,J.z-.5],ghost:!0,say:`going to open the shop`}),Math.hypot(t.x-e[0],t.z-e[1])>.05&&(yield{go:e,ghost:!0,say:`behind the counter`});let r=n.served,i=n.shelf.filter(Boolean).length;yield{do:r?`talk`:n.shop>2&&Math.floor(n.time/9)%4?`cook`:n.party>0?`talk`:`idle`,secs:1.6,face:[J.x+.3,J.z+3],say:n.party>0?`opening her cook shop`:r?`selling a crate of yam`:n.shop>2&&Math.floor(n.time/9)%4?`turning yam on the coal pot`:i?`waiting for customers`:`waiting for more yam`}},s=function*(){yield{go:[J.x-1.75,J.z+1.05],say:`walking to her mother's old shop`},yield{do:`idle`,secs:14,face:[J.x+.5,J.z+2.3],say:`standing at her mother's old shop`},yield{do:`talk`,secs:6,face:[J.x+.6,J.z+3],say:`thinking about building it back`}};r(`Miss Ivy`,-7.1,1.95,[],3,0xcfd8d2,4862800,.95,function*(){if(n.shop){yield*o();return}if(a.told.has(`dream`)){yield*s();return}let e=n.crew.find(e=>e.name===`Miss Pearl`),t=i.chore++%4;if(t===0||t===2){let[e,n]=t?[[-7.2,1.7],[-8.1,1]]:[[-8.7,1.5],[-8.8,.3]];yield{go:e,say:`going to feed the fowls`};for(let e of[0,1])yield{do:`plant`,secs:2.75,say:`scattering corn for the fowls`,face:n};{let e=a.tasks.some(e=>e.id===`eggs`&&e.n<e.of)&&a.nests.filter(Boolean).length<2?-1:a.nests.reduce((e,t,n)=>t&&n!==a.mine&&(e<0||(n+i.chore)%3<(e+i.chore)%3)?n:e,-1);if(e>=0){let t=gb[e],n=Math.hypot(t[0]+7.6,t[1]-1.2);if(yield{go:[t[0]+(-7.6-t[0])/n*.5,t[1]+(1.2-t[1])/n*.5],say:`looking for eggs in the grass`},a.nests[e]){let n=!1;yield{do:`plant`,secs:2.75,face:t,say:`picking up an egg to sell`,tick:t=>{!n&&t>.5&&(n=!0,a.nests[e]&&e!==a.mine&&(a.nests[e]--,i.apron++))}}}}}i.apron&&=(yield{go:[s6.x+.75,s6.z+.5],say:`taking the egg to the market table`},yield{do:`talk`,secs:2.5,face:[s6.x+.3,s6.z],say:`putting the egg down for the next truck`},a.eggs+=i.apron,0)}else if(t===1){yield{go:[J.x-.5,J.z+1.45],say:`going to her mother's old floor`};for(let e of[-.5,.2,.8])yield{go:[J.x+e,J.z+1.45],say:`pulling weeds from her mother's old floor`},yield{do:`plant`,secs:2.75,face:[J.x+e,J.z+.6],say:`pulling weeds from her mother's old floor`};yield{do:`idle`,secs:5,face:[J.x+.4,J.z],say:`remembering the cook shop`}}else yield{go:[-7.1,1.95],say:`crossing the yard`},Math.hypot(e.x+7.1,e.z-1.95)<3.2?yield{do:`talk`,secs:9,say:`reasoning with Miss Pearl`,face:[e.x,e.z]}:yield{do:`idle`,secs:4,say:`looking over the yard`,face:[-6,1.25]}},`woman`),n.onVisit=e=>{let r=t.list.find(t=>t.w===e);if(!r)return;let i=new Set(n.crew.map(e=>e.name)),a=r7.filter(e=>!i.has(e[0])&&!this.lately.includes(e[0])),[o,s,c,l,u,d]=a[Math.random()*a.length|0]??a[0];this.lately.push(o),this.lately.length>4&&this.lately.shift(),e.name=o,t.dress(r,d,s,c,l,u)},r(`Keisha`,6,0,[`unload`,`plant`,`tend`,`dig`],2,0xc9573a,3108723,.97,void 0,`woman`),this.hire();let c=n6(5),l=[0xb23a2c,4160076,0xe2ddcf,3891082,0xc98a2d,7031418,3108723];for(let n=t.list.length;n<e;n++){let e=n%5<2;r(`Worker `+(n+1),2.6+n%7*1.7,-9.4+(n/7|0)*2.1,n%3?[`dig`,`plant`,`tend`]:[`unload`,`haul`,`plant`,`tend`,`dig`],e?2+n%2:1+n%3,l[n%7],l[(n*3+2)%7],.95+c()*.1,void 0,e?`woman`:`man`)}for(let e=0;e<900;e++)t.step(1/30)}finish(){let e=new dr(4,4,{type:_,samples:4}),t=this.composer=new ly(this.gl,e);t.renderTarget1.samples=0,t.renderTarget2.depthTexture=new ru(4,4,h),t.addPass(new uy(this.scene,this.cam));let n=this.lens=new l3(this.cam,this.sky.sun,this.sky.dir);t.addPass(n);let r=new fy(new B(256,256),.2,.5,1.5),i=r.setSize.bind(r);r.setSize=(e,t)=>i(e>>1,t>>1),t.addPass(r);let a=new my,o=a.material;Object.assign(o.uniforms,n.out),o.fragmentShader=o.fragmentShader.replace(`uniform sampler2D tDiffuse;`,u3+`uniform vec2 film; uniform vec3 lift, gain; uniform sampler2D tDiffuse;`).replace(`gl_FragColor = texture2D( tDiffuse, vUv );`,`gl_FragColor = texture2D( tDiffuse, vUv );
`+d3).replace(/\}\s*$/,`{ vec3 k = clamp(gl_FragColor.rgb, 0., 1.); float l = dot(k, vec3(.3, .59, .11)); k = mix(vec3(l), k, film.x); k = mix(k, k * k * (3. - 2. * k), film.y); k = k * mix(vec3(1.), gain, smoothstep(.15, .8, l)) + lift * (1. - l) * smoothstep(0., .2, l); vec2 q = vUv - .5; gl_FragColor.rgb = k * (1. - dot(q, q) * .32); } }`),t.addPass(a)}set(e){this.sky.set(e);let t=_5[e],n=this.lens?.out;n&&(n.beamC.value.set(t.beam).multiplyScalar(t.beamI),n.shade.value.set(...t.shade),n.lift.value.set(...t.lift),n.gain.value.set(...t.gain),n.film.value.set(...t.film));let r=e!==`noon`;this.when=e,this.lit(),this.lamp.visible=r,this.warm&&(this.warm.visible=e===`dusk`)}resize(){let e=innerWidth,t=innerHeight;this.cam.aspect=e/t,this.cam.fov=e<t?46:34,this.cam.updateProjectionMatrix(),this.gl.setPixelRatio(this.dpr),this.gl.setSize(e,t,!1),this.composer&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(e,t))}sharpest(){return innerWidth*innerHeight<5e5?2.2:this.rich?1.6:2}pace(e){if(e>250||this.fixed||(this.beats.push(e),this.beats.length<60))return;let t=this.beats.filter(e=>e>20.5).length;this.beats.length=0,this.hold>0&&--this.hold===0&&(this.roof=9);let n=Math.min(devicePixelRatio,this.sharpest()),r=this.dpr;t>6?(this.dpr=Math.max(1,this.dpr-(t>25?.36:t>14?.22:.12)),this.calm=-4,this.roof=this.dpr,this.hold=45):!t&&++this.calm>5&&this.dpr<Math.min(n,this.roof)&&(this.dpr=Math.min(n,this.dpr+.08),this.calm=0),r!==this.dpr&&this.resize()}place(e){let t=this.eye,n=this.now,r=e?1-Math.exp(-e*7):1;if(this.people.star=this.portrait||this.guest&&this.follow===this.guest?this.follow:null,this.people.focus=this.showing?{x:t.x,z:t.z}:null,this.follow){let n=this.follow;if(t.x=n.x,t.z=n.z,t.y=this.chest,this.portrait&&e){if((this.look2-=e)<0){this.look2=.35;let e=this.front(n,t.yaw);(this.veil(n,e)+.3<this.veil(n,t.yaw)||Math.cos(t.yaw-n.yaw)<.1)&&(this.want=e)}let r=Math.atan2(Math.sin(this.want-t.yaw),Math.cos(this.want-t.yaw));t.yaw+=Math.sign(r)*Math.min(Math.abs(r),e*1.9)}}else this.pet&&(t.x=this.pet.x,t.z=this.pet.z,t.y=this.pet.up,e&&this.blocked(t.yaw)&&(t.yaw+=e*1.1*(this.blocked(t.yaw+.5)<=this.blocked(t.yaw-.5)?1:-1)));for(let e of[`x`,`y`,`z`,`yaw`,`pitch`,`dist`])n[e]+=(t[e]-n[e])*r;if(this.follow&&(this.portrait||n.dist<9)){let e=this.follow,t=Math.sin(n.yaw),r=Math.cos(n.yaw),i=n.dist;this.goods.aside=new Set(this.farm.hills.filter(n=>{let a=n.x-e.x,o=n.z-e.z,s=a*t+o*r;return s>.5&&s<i+.9&&Math.abs(a*r-o*t)<.75}))}else this.goods.aside.size&&(this.goods.aside=new Set);this.shifted+=(this.shift-this.shifted)*r,this.sided+=(this.side-this.sided)*r,this.shifted>.001||Math.abs(this.sided)>.001?this.cam.setViewOffset(innerWidth,innerHeight,this.sided*innerWidth,this.shifted*innerHeight,innerWidth,innerHeight):this.cam.view?.enabled&&this.cam.clearViewOffset();let i=Y(n.x,n.z)+n.y,a=Math.cos(n.pitch)*n.dist;this.cam.position.set(n.x+Math.sin(n.yaw)*a,i+Math.sin(n.pitch)*n.dist,n.z+Math.cos(n.yaw)*a);let o=Y(this.cam.position.x,this.cam.position.z)+(this.pet?.3:.7);this.cam.position.y<o&&(this.cam.position.y=o),this.cam.lookAt(n.x,i,n.z),this.sky.follow(new V(n.x,i,n.z).addScaledVector(new V(Math.sin(n.yaw),0,Math.cos(n.yaw)),-Math.min(6,n.dist*.15)))}frame(e,t=e*1e3){t&&(this.frames.push(t),this.pace(t));let n=Math.min(e,.05);this.time+=n,this.wind.value+=n;for(let e=0;e<this.haste;e++)this.people.step(n),this.estate.step(n);this.lookTruck(),this.goods.step(n*this.haste),this.clear(n*this.haste),this.yard(n),this.place(n),this.burn(n),this.follow?.w.guest&&this.follow.w.hidden&&(this.follow=null),this.goods.smoke(n,this.cam);let r=new hi;this.bits=this.bits.filter(e=>(e.t+=n)<.8),this.bits.forEach((e,t)=>{e.v.y-=6*n,e.p.addScaledVector(e.v,n);let i=Y(e.p.x,e.p.z);e.p.y<i&&(e.p.y=i,e.v.set(0,0,0)),r.position.copy(e.p),r.rotation.set(e.t*9,t,e.t*5),r.scale.setScalar(e.s*Math.min(1,(.8-e.t)*5)),r.updateMatrix(),this.dirt.setMatrixAt(t,r.matrix)}),this.dirt.count=this.bits.length,this.dirt.instanceMatrix.needsUpdate=!0,this.draw()}draw(){this.people.draw(this.cam.position,this.rich?26:13),this.composer?this.composer.render():this.gl.render(this.scene,this.cam)}},o7=(e,t=!1)=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ${t?`fill="currentColor"`:`fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`}>${e}</svg>`,s7={yam:`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.200 16.800c-2-3 .4-6.300 3.600-7.300 2.800-.9 3.900-3.300 7.200-4.300 3-.9 5.600.8 5.500 3.600-.1 2.700-2.300 3.700-3.900 5.600-1.900 2.300-3.100 4.300-6.600 4.700-2.500.300-4.600-.500-5.800-2.300z" fill="#7a4526"/><path d="M16.200 5c2.500-.4 4.400 1.200 4.300 3.700-.1 1.500-.8 2.500-1.700 3.400-1.600-1.700-3.200-4.300-2.600-7.100z" fill="#f3e3b4"/><path d="M7 12.500l1.500.9M10 15l1.500.700M11.200 9.800l1.300.9" stroke="#4d2915" stroke-width="1.300" stroke-linecap="round"/></svg>`,egg:`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.200c3.500 0 6.400 5.200 6.400 10.200 0 4-2.700 7-6.400 7s-6.400-3-6.400-7c0-5 2.900-10.200 6.400-10.200z" fill="#d9a878"/><path d="M9.300 8.200c-1.200 1.800-1.700 3.900-1.500 5.600" stroke="#f7dcc0" stroke-width="1.600" stroke-linecap="round" fill="none"/></svg>`,farm:o7(`<path d="M2.5 11.5 12 4l9.5 7.5"/><path d="M5 10v9.5h14V10"/><path d="M10 19.5V14h4v5.5"/>`),shut:o7(`<path d="M6 6l12 12M18 6 6 18"/>`),lock:o7(`<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>`),tick:o7(`<path d="M4.5 12.5l5 5L19.5 7"/>`),flag:o7(`<path d="M6 21V4M6 5h11l-2.6 3.7L17 12.5H6"/>`),left:o7(`<path d="M14.5 5.5 8 12l6.500 6.500"/>`),right:o7(`<path d="M9.500 5.500 16 12l-6.500 6.500"/>`),people:o7(`<circle cx="9" cy="8" r="3.300"/><path d="M2.800 19.500c.4-4 2.900-6 6.200-6s5.800 2 6.200 6M15.500 5.200a3.200 3.200 0 0 1 0 6M17.500 14c2.200.7 3.500 2.600 3.800 5.500"/>`),book:o7(`<path d="M12 6.500C10 4.800 7 4.300 3.500 4.500v13.500c3.500-.2 6.500.3 8.500 2 2-1.700 5-2.200 8.500-2V4.500C17 4.300 14 4.800 12 6.500zM12 6.500V20"/>`),bank:o7(`<path d="M3 9.500 12 4l9 5.500M5 10v7.500M9.700 10v7.500M14.300 10v7.500M19 10v7.500M3 20h18"/>`),home:o7(`<path d="M4 9V4.6h4.4M20 9V4.6h-4.4M4 15v4.4h4.4M20 15v4.4h-4.4"/><circle cx="12" cy="12" r="2.2"/>`),dawn:o7(`<path d="M3 18.5h18M6.5 18.5a5.5 5.5 0 0 1 11 0M12 9V5M5.2 11.7 3.6 10M18.8 11.7l1.6-1.7"/>`),noon:o7(`<circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/>`),dusk:o7(`<path d="M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z"/>`),fast:o7(`<path d="M4 6l7 6-7 6zM12.5 6l7 6-7 6z"/>`),eye:o7(`<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>`),leaf:o7(`<path d="M12 21C5.5 17 3 12.500 4.500 8.500 6 5 10 5 12 8c2-3 6-3 7.500.500C21 12.500 18.500 17 12 21zM12 8v13"/>`)},c7={goat:[`Goat`,`A goat has one stomach with four rooms in it. Tiny living things in the biggest room break down tough leaves that people could never digest.`,`Look at the eyes: the dark part is a flat slot. It lets a goat see almost all the way around, so nothing can sneak up on it.`,`When a goat puts its head down to eat, its eyes roll so those slots stay level with the ground.`],kid:[`Kid`,`A baby goat is called a kid. It tries to stand within an hour of being born, and drinks its first milk soon after.`,`For the first day a kid stays close beside its mother, away from the rest of the goats.`],donkey:[`Donkey`,`A donkey can turn each ear by itself to find out where a sound comes from.`,`Those long ears also help it stay cool. Warm blood runs through them and gives its heat to the air.`,`In the hills of Jamaica, yam farmers still lead donkeys over rocky ground to bring the crop down to the road.`],hen:[`Hen`,`A hen needs about a full day, 24 to 26 hours, to make one egg. Most of that time goes into the shell.`,`Hens roll in dry dust on purpose. It takes the old oil out of their feathers and keeps them fluffy.`],rooster:[`Rooster`,`A rooster has a clock in his body. He starts to crow before the sun comes up, not because of it.`,`When a rooster finds good food he calls out, bobs his head and drops it again, so the hens will come and eat.`],ackee:[`Ackee tree`,`Ackee is the national fruit of Jamaica. Never pick a closed one: it is poisonous until the pod opens by itself on the tree, and the seeds are never safe.`,`The tree came from West Africa in the 1700s, probably on a slave ship. Its name comes from the Akan people.`,`Its science name is Blighia, after Captain Bligh, who carried it from Jamaica to England in 1793.`],banana:[`Banana`,`This is not a tree. It is a giant herb, and the trunk is tightly rolled leaves. Each stem fruits once, then a young shoot beside it takes over.`,`To a plant scientist, a banana is a berry.`,`Young bananas turn and grow upward, against gravity. That is why they are curved.`],mango:[`Mango tree`,`Mango and cashew are cousins. They belong to the same plant family.`,`The first mango plants reached Jamaica in 1782. They were taken from a French ship at sea.`],coconut:[`Coconut palm`,`A coconut can float on the sea for weeks, wash up on a far beach and still grow.`,`This palm has only one growing point, at the very top. If that dies, the whole tree usually dies.`,`One palm can give 50 to 80 coconuts in a year.`],yam:[`Yam`,`On a real farm, yam takes about nine months from planting to digging. The leaves turn yellow when it is ready.`,`Yellow yam is the kind Jamaica grows most, and no parish grows more yam than Trelawny.`,`Farmers lay dry grass on the hills. It keeps the soil cooler while the yam grows.`]},l7={ruin:[`An old stone floor`,`Miss Ivy’s mother sold roast yam here, until a big storm took the shop. The floor and the board are all it left.`],shop:[`Miss Ivy’s cook shop`,`Yam that does not fit on the truck is sold right here in the yard. The neighbours bring their own crates.`],yard:[`The animal yard`,`Goats sleep up on slats, so the floor stays dry and clean. The manure goes on the yam hills.`],oldyard:[`The old goat pen`,`Miss Pearl’s father kept goats here, and a donkey who knew every path. The same storm that took the shop took this too.`],house:[`The family house`,`Two rooms and a veranda. It stands on block pillars, so air and rainwater pass underneath.`],crates:[`Crates by the road`,`When the truck is full or away, extra yam waits here. Nothing is lost.`],land:[`Land for sale`,`It has gone back to bush. Buy it and the family clears it and plants yam.`],yam:[`Yam field`,`On a real farm, yam takes about nine months from planting to digging. The leaves turn yellow when it is ready.`]},u7=e=>e===0?`Nothing is owed. The farm is free.`:`The farm still owes the bank <b>${d7(e)}</b>.`,d7=e=>`$`+Math.round(e).toLocaleString(`en-US`),f7={Trevor:`Digs the yam and keeps the hills moulded up.`,Winston:`Digs, plants and looks after the hills.`,Desmond:`Drives the truck to market and brings the money home.`,Keisha:`Takes the crates off the truck and plants the next yam.`,"Miss Pearl":`Runs the yard and keeps the book.`,"Miss Ivy":`Grandmother of the hill. She feeds the hens and gathers eggs to sell. She wants her mother’s cook shop open again.`,Marlon:`A cousin who came home to dig and plant.`,Shanice:`Family. She plants, digs and helps with the truck.`,Delroy:`An uncle who came home. He digs and carries.`,Everton:`Digs and plants all day.`,Simone:`Loads and unloads the truck.`,"Miss Una":`Sorts the yam so every crate sells for more.`,Nadine:`Keeps the shelf of the cook shop full.`,Andre:`Feeds the goats, then digs and plants.`,"Mr. Bertie":`Leads Captain up the hill and brings down firewood.`,"Miss Dell":`Sews school uniforms down the road.`,"Mr. Barrett":`Keeps bees over the next hill.`,Kemar:`Fixes phones and radios.`,"Teacher Grant":`Teaches the little ones at the school.`,"Pastor Reid":`Has the small church by the bridge.`,"Nurse Palmer":`Works at the clinic. She walks everywhere.`,"Mr. Lloyd":`Drives the taxi. He knows all the news.`,"Miss Gloria":`Runs the post office.`,"Coach Dennis":`Trains the cricket team on Saturdays.`,"Auntie Bev":`Does hair on her veranda.`},p7={Trevor:`A yam wants loose ground. Dig deep and it will thank you.`,Winston:`You plant it, then you wait. The waiting is work too.`,Desmond:`This truck knows the road better than I do.`,Keisha:`One more row, then I will rest.`,"Miss Pearl":`I write everything down. Money hides when you do not.`,"Miss Ivy":`I was born on this hill. So was my mother.`,Marlon:`Town was all right. This is better.`,Shanice:`Miss Ivy taught me to plant. I still do it her way.`,Delroy:`I dug this piece as a boy. It remembers me.`,Everton:`I will stay a week. Then we will see.`,Simone:`Bring the crates. I will do the rest.`,"Miss Una":`Knock on it and listen. A good yam will tell you.`,Nadine:`I remember this place when it was only a floor.`,Andre:`The brown goat likes me. The other one is thinking about it.`,"Mr. Bertie":`Captain and I are the same age. He looks better.`},m7=`./`,h7={Marlon:`land1`,Shanice:`land2`,Delroy:`land2`},g7={kid:`kids`,donkey:`donkey`},_7=[[`Stage 1: Get by`,[`tools`,`roof`,`land1`]],[`Get going`,[`path`,`rails`,`mulch`,`coop`]],[`Make it nice`,[`paint`,`stand`,`road`,`lamps`]],[`All of it`,[`land2`,`truck`]],[`Stage 2: Miss Ivy’s Shop`,[`shop1`,`shop2`,`garden`,`shop3`]],[`Stage 3: The Animal Yard`,[`pen`,`kids`,`donkey`,`pasture`]]],v7=class{el;estate;to;tab=`build`;at={build:`tools`,people:`Miss Pearl`,book:``,learn:`goat`};after=!0;fact=0;fresh=``;parts={};last={};constructor(e,t,n){this.el=e,this.estate=t,this.to=n,e.hidden=!0,e.innerHTML=`<div class="eave"></div><div class="till" data-part="till"></div><button class="shut" data-go="shut" aria-label="Close">${s7.shut}</button><section class="sill"><div class="over" data-part="over"></div><div class="now" data-part="now"></div><div class="reel" data-part="reel"></div><nav data-part="nav"></nav></section>`;for(let t of e.querySelectorAll(`[data-part]`))this.parts[t.dataset.part]=t;e.onclick=e=>{let t=e.target.closest(`button`);t&&(n.tap(),this.press(t.dataset))};let r=e.querySelector(`.now`),i=0,a=0;r.addEventListener(`pointerdown`,e=>{i=e.clientX,a=e.clientY}),r.addEventListener(`pointerup`,e=>{let t=e.clientX-i;Math.abs(t)>48&&Math.abs(t)>Math.abs(e.clientY-a)*1.5&&this.turn(t<0?1:-1)}),addEventListener(`keydown`,e=>{this.open&&(e.key===`ArrowRight`?this.turn(1):e.key===`ArrowLeft`?this.turn(-1):e.key===`Escape`&&this.close())})}read=new Set;told(e){return this.read.has(e)}get open(){return!this.el.hidden}get id(){return this.at[this.tab]}press(e){let t=this.estate;if(e.go===`shut`)this.close();else if(e.tab)this.go(e.tab);else if(e.see)this.go(this.home(e.see),e.see);else if(e.pick)this.go(this.tab,e.pick);else if(e.go===`back`)this.turn(-1);else if(e.go===`on`)this.turn(1);else if(e.look)this.after=e.look===`after`,this.to.look(this.tab,this.id,this.after);else if(e.go===`more`)this.fact++;else if(e.buy){if(this.fresh=e.buy,!t.buy(e.buy))this.fresh=``;else{let t=xx.find(t=>t.id===e.buy).story;t&&this.read.add(t)}}else e.aim?t.aim=t.aim===e.aim?null:e.aim:e.go===`pay`?t.pay():(e.go===`me`||e.go===`pearl`)&&(t.pearl=e.go===`pearl`,t.pearl&&t.manage());(e.buy||e.aim||e.go===`pay`||e.go===`me`||e.go===`pearl`)&&this.to.changed(),this.draw()}home(e){return gx.some(t=>t.id===e||t.name===e)?`people`:`build`}herds(){let e=this.estate;return[`goat`,`hen`].map(t=>{let n=e.herd(t),r=n.next?[n.next.id]:[];return t===`hen`&&e.has(`hen9`)&&!e.has(`coop2`)&&r.unshift(`coop2`),this.id.startsWith(t)&&/\d/.test(this.id)&&!r.includes(this.id)&&r.unshift(this.id),[`${t===`goat`?`Goats`:`Hens`}: ${n.have} of ${n.of}`,r]}).filter(e=>e[1].length)}get away(){return Object.keys(h7).filter(e=>!this.estate.has(h7[e]))}list(e=this.tab){let t=this.to.crew().map(e=>e.name);return e===`build`?[..._7,...this.herds()].flatMap(e=>e[1]):e===`learn`?Object.keys(c7):e===`people`?[...gx.filter(e=>!this.estate.has(e.id)).map(e=>e.name),...t.filter(e=>!gx.some(t=>t.name===e&&!this.estate.has(t.id))),...this.away]:[]}turn(e){let t=this.list(),n=t.indexOf(this.id)+e;n>=0&&n<t.length&&this.go(this.tab,t[n])}go(e,t=this.at[e]){e===`people`&&(t=xx.find(e=>e.id===t)?.name??t),e!==this.tab&&delete this.last.reel,this.tab=e,this.at[e]=t,this.after=!0,this.fact=0,xx.find(e=>e.id===t||e.name===t)?.id!==this.fresh&&(this.fresh=``),this.el.dataset.tab=e,this.to.look(e,t,!0),this.draw(),this.parts.now.scrollTop=0,this.centre()}centre(){let e=this.parts.reel,t=e.querySelector(`.on`);if(t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();e.scrollTo({left:e.scrollLeft+r.left-n.left-(n.width-r.width)/2,behavior:`smooth`})}}show(e=this.estate.target?.id){this.to.blocked()||(this.open||(this.el.hidden=!1,this.last={},this.to.opened(),this.el.classList.add(`enter`),setTimeout(()=>this.el.classList.remove(`enter`),460)),e&&e!==`debt`?this.go(this.home(e),e):this.go(e?`book`:this.tab))}close(){this.open&&(this.el.hidden=!0,this.fresh=``,this.to.closed())}toggle(){this.open?this.close():this.show()}draw(){if(this.el.hidden)return;let e=this.estate,t=(e,t)=>{if(this.last[e]===t)return;this.last[e]=t;let n=this.parts[e],r=n.scrollLeft;n.innerHTML=t,n.scrollLeft=r};t(`till`,`<b>${d7(e.money)}</b><small>${e.built} of ${mx.length} built</small>`);let n=xx.find(e=>e.id===this.id||e.name===this.id);t(`over`,this.tab===`build`&&n&&!e.has(n.id)?`<div class="pick"><button data-look="now" class="${this.after?``:`on`}">Now</button><button data-look="after" class="${this.after?`on`:``}">After</button></div>`:n&&this.fresh===n.id?`<b class="stamp">${n.on===`people`?`Hired`:/\d/.test(n.id)&&/^(goat|hen)/.test(n.id)?`Bought`:`Built`}</b>`:``),t(`now`,this.tab===`book`?this.book():this.tab===`learn`?this.learn():this.tab===`people`&&(!n||e.has(n.id))?this.person():this.thing(n)),t(`reel`,this.reel()),t(`nav`,[[`build`,`Build`,s7.farm],[`people`,`People`,s7.people],[`book`,`Miss Pearl`,s7.book],[`learn`,`Learn`,s7.leaf]].map(([e,t,n])=>`<button data-tab="${e}" class="${e===this.tab?`on`:``}">${n}${t}</button>`).join(``))}bar(e){return`<i class="grow">${e>0?`<em style="width:${Math.min(100,e*100)|0}%"></em>`:``}</i>`}pic(e){return`<img src="${m7}cards/${(/^(goat|hen)\d/.test(e)?e.replace(/\d+/,``):gx.find(t=>t.id===e)?.name??e).toLowerCase().replace(` `,`-`).replace(`.`,``)}.webp" alt="" draggable="false">`}head(e,t,n){let r=this.list(),i=r.indexOf(this.id);return`<header><div><span>${e}</span><h2>${t}</h2></div><button data-go="back" aria-label="Back" ${i>0?``:`disabled`}>${s7.left}</button><button data-go="on" aria-label="Next" ${i<r.length-1?``:`disabled`}>${s7.right}</button></header><p>${n}</p>`}thing(e){let t=this.estate,n=t.state(e),r=e.on===`people`,i=t.target?.id===e.id,a=xx.find(t=>t.id===e.needs),o=t.target&&xx.find(e=>e.id===t.target.id),s=t.coming.find(t=>t.id===e.id),c=n===`own`?this.fresh===e.id?`${t.built} of ${mx.length} built`:`Yours`:t.pearl&&i?`Miss Pearl is saving for this`:i?t.aim===e.id?`Your goal`:`Up next`:r?`You can hire`:`On the road ahead`;if(n===`own`)return this.head(c,e.name,this.fresh===e.id&&e.story||e.does)+(o&&o.id!==e.id?`<button class="soft wide" data-see="${o.id}">Next: ${o.name}</button>`:``);let l=`<div class="cost"><span>${d7(Math.min(t.money,e.price))} saved</span><b>${d7(e.price)}</b></div>${this.bar(t.money/e.price)}`;return this.head(c,e.name,e.does)+(n===`lock`?`<div class="deal"><b class="price">${d7(e.price)}</b>${e.free&&t.owed?`<button class="soft" data-tab="book">First: pay off the bank</button>`:`<button class="soft" data-see="${a.id}">First: ${a.name}</button>`}</div>`:n===`can`?`<button class="plain wide" data-buy="${e.id}">${r?`Hire`:`Buy`} for ${d7(e.price)}</button>`:i&&t.aim!==e.id?l+(t.pearl&&s?`<p class="why">“${s.why}”</p>`:``):`<div class="deal"><div>${l}</div><button class="soft" data-aim="${e.id}">${s7.flag}${t.pearl?t.aim===e.id?`She is saving for it`:`Ask her to save for it`:t.aim===e.id?`My goal`:`Set as goal`}</button></div>`)}person(){if(this.away.includes(this.id)){let e=xx.find(e=>e.id===h7[this.id]);return this.head(`Family, not home yet`,this.id,f7[this.id])+`<p class="live">Comes home when you buy: ${e.name}</p><button class="soft wide" data-see="${e.id}">See ${e.name.toLowerCase()}, ${d7(e.price)}</button>`}let e=this.to.crew().find(e=>e.name===this.id)??this.to.crew()[0],t=gx.find(t=>t.name===e.name),n=t&&this.fresh===t.id,r=n&&this.estate.target;return this.head(n?`Starts today`:`Works here`,e.name,n&&t.story||(f7[e.name]??`Works on the farm.`))+(p7[e.name]?`<p class="says">“${p7[e.name]}”</p>`:``)+(n&&r&&r.id!==`debt`?`<button class="soft wide" data-see="${r.id}">Next: ${r.name}</button>`:``)+(n?``:`<p class="live">${e.away?`Away with the truck, back soon`:`Right now: `+e.doing}</p>`)}learn(){let e=g7[this.id],[t,...n]=c7[this.id],r=this.fact%n.length,i=this.to.doing(this.id);return this.head(e&&!this.estate.has(e)?`Not on your farm yet`:i||`Lives on your farm`,t,n[r])+`<div class="turn"><span>${n.map((e,t)=>`<i class="${t===r?`on`:``}"></i>`).join(``)}</span><button data-go="more">${r===n.length-1?`Read again`:`Tell me more`}</button></div>`}book(){let e=this.estate,t=e.coming,n=t[0],r=Math.min(px,e.owed),i=e.money>=r,a=e.book.reduce((e,t)=>e+t.price,0),o=(e,t,n,r)=>`<li>${e===`debt`?`<span class="coin">${s7.bank}</span>`:this.pic(e)}<span><b>${t}</b><small>${n}</small></span><em>${d7(r)}</em></li>`;return`<div class="leaf"><h2>Miss Pearl's book</h2><div class="pick two"><button data-go="me" class="${e.pearl?``:`on`}"><b>I choose</b>You spend the money</button><button data-go="pearl" class="${e.pearl?`on`:``}"><b>She helps</b>She buys, and so can you</button></div>`+(n?`<h3>${e.pearl?`Saving for`:`What she would buy next`}</h3><div class="wish">${n.id===`debt`?``:this.pic(n.id)}<div><b>${n.name}</b><p>“${n.why}”</p><div class="cost"><span>${d7(Math.min(e.money,n.price))} saved</span><b>${d7(n.price)}</b></div>${this.bar(e.money/n.price)}</div></div>${n.id===`debt`?``:`<button class="plain wide" data-see="${n.id}">See it on the farm</button>`}`:`<h3>Her list is finished</h3><p>For now. She is already looking at the steep land up the hill: ${yx[3].opens[0].toLowerCase()+yx[3].opens.slice(1)}. That stage is being built.</p>`)+(t.length>1?`<h3>After that</h3><ul>${t.slice(1,5).map(e=>o(e.id,e.name,e.why,e.price)).join(``)}</ul>`:``)+`<h3>The bank</h3><p>${e.owed?`<b>${d7(fx-e.owed)}</b> paid of ${d7(fx)}`:`All paid. The farm is yours.`}</p>${this.bar(1-e.owed/fx)}${e.owed?`<button data-go="pay" class="plain wide" ${i?``:`disabled`}>${i?`Pay ${d7(r)}`:`Save ${d7(r)} to make a payment`}</button>`:``}<h3>Paid for</h3>${e.book.length?`<ul>${[...e.book].reverse().slice(0,40).map(e=>o(e.id,e.id===`debt`?`The bank`:xx.find(t=>t.id===e.id).name,e.by===`pearl`?`Miss Pearl, after trip ${e.trip}`:e.by===`you`?`You, after trip ${e.trip}`:`Before the book began`,e.price)).join(``)}</ul><p class="sum"><span>Spent so far</span><b>${d7(a)}</b></p>`:`<p>Nothing yet. The first page is still clean.</p>`}</div>`}reel(){let e=this.estate,t=e=>e===this.id?` on`:``;if(this.tab===`book`)return``;if(this.tab===`build`)return[..._7,...this.herds()].map(([n,r])=>`<div class="part"><h4>${n}</h4>${r.map(n=>{let r=xx.find(e=>e.id===n),i=e.state(r);return`<button class="card2 ${i}${t(n)}" data-pick="${n}" aria-label="${r.name}">${this.pic(n)}<span class="tag">${i===`own`?s7.tick:(i===`lock`?s7.lock:``)+d7(r.price)}</span>${e.aim===n&&i!==`own`?`<span class="aim">${s7.flag}</span>`:``}</button>`}).join(``)}</div>`).join(``)+`<div class="part"><h4>Stage 4: ${yx[3].name}</h4><div class="later">${s7.lock}<b>Coming next</b><span>${yx[3].opens}</span></div></div>`;if(this.tab===`learn`)return`<div class="part"><h4>Met ${Object.keys(c7).filter(t=>e.seen.has(t)).length} of ${Object.keys(c7).length}</h4>${Object.entries(c7).map(([n,[r]])=>`<button class="card2 ${e.seen.has(n)?`own`:``}${t(n)}" data-pick="${n}" aria-label="${r}">${this.pic(n)}${e.seen.has(n)?`<span class="tag">${s7.tick}</span>`:``}</button>`).join(``)}</div>`;let n=this.list(),r=gx.filter(t=>!e.has(t.id)),i=n=>{let i=r.find(e=>e.name===n);return`<button class="card2 who3 ${i?e.state(i):``}${t(n)}" data-pick="${n}" aria-label="${n}">${this.pic(n)}<span class="tag">${i?(e.state(i)===`lock`?s7.lock:``)+d7(i.price):n.replace(`Miss `,``)}</span></button>`};return(r.length?`<div class="part"><h4>You can hire</h4>${r.map(e=>i(e.name)).join(``)}</div>`:``)+`<div class="part"><h4>Works here</h4>${n.filter(e=>!r.some(t=>t.name===e)&&!this.away.includes(e)).map(i).join(``)}</div>`+(this.away.length?`<div class="part"><h4>Family, coming home</h4>${this.away.map(e=>`<button class="card2 who3 lock${t(e)}" data-pick="${e}" aria-label="${e}">${this.pic(e)}<span class="tag">${s7.lock}${e}</span></button>`).join(``)}</div>`:``)}},y7=e=>440*2**((e-69)/12),b7=(e,t)=>e+Math.random()*(t-e),X=new class{ctx=null;out;wet;noise;last=new Map;voices=0;sfx=!0;music=!0;heat=0;beat=0;nextT=0;timer=0;bar=0;ear=()=>({v:1,pan:0});wake(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.attack.value=.004,n.connect(t.destination);let r=e=>{let r=t.createGain();return r.gain.value=e,r.connect(n),r};this.out={sfx:r(this.sfx?.8:0),music:r(this.music?.5:0)},this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=t.createBuffer(2,t.sampleRate*2.2,t.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.wet=t.createConvolver(),this.wet.buffer=a;let o=t.createGain();o.gain.value=.32,this.wet.connect(o).connect(n),this.nextT=t.currentTime+.1,this.timer=window.setInterval(()=>this.score(),60)}get bus(){return this.out.sfx}add(e){Object.assign(this.S,e)}sleep(){this.ctx?.suspend()}set(e,t){this[e]=t,this.ctx&&this.out[e].gain.setTargetAtTime(t?e===`sfx`?.8:.5:0,this.ctx.currentTime,.05)}gate(e,t,n,r,i){let a=this.ctx.createGain();return a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(r,e+t),a.gain.exponentialRampToValueAtTime(8e-4,e+t+n),a.connect(i),a}tone(e,t,n,r,i,a,o=`sine`,s=.004){let c=this.ctx.createOscillator();c.type=o,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+i),c.connect(this.gate(t,s,i,a,e)),c.start(t),c.stop(t+s+i+.05)}hiss(e,t,n,r,i,a,o=1,s=`bandpass`,c=.004){let l=this.ctx,u=l.createBufferSource(),d=l.createBiquadFilter();u.buffer=this.noise,u.loop=!0,d.type=s,d.Q.value=o,d.frequency.setValueAtTime(n,t),d.frequency.exponentialRampToValueAtTime(Math.max(30,r),t+i),u.connect(d).connect(this.gate(t,c,i,a,e)),u.start(t,Math.random()),u.stop(t+c+i+.05)}ring(e,t,n,r,i){for(let[a,o]of[[1,1],[2.76,.6],[5.4,.4],[8.93,.22]])this.tone(e,t,n*a,n*a*.995,r/Math.sqrt(a),i*o,`sine`,.001)}brass(e,t,n,r,i){let a=this.ctx,o=a.createBiquadFilter(),s=a.createGain();o.type=`lowpass`,o.frequency.setValueAtTime(300,t),o.frequency.linearRampToValueAtTime(1500,t+.12),o.frequency.linearRampToValueAtTime(700,t+r),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(i,t+.07),s.gain.setValueAtTime(i*.85,t+r*.7),s.gain.linearRampToValueAtTime(0,t+r),o.connect(s).connect(e);for(let e of[-5,4]){let i=a.createOscillator();i.type=`sawtooth`,i.frequency.value=y7(n),i.detune.value=e,i.connect(o),i.start(t),i.stop(t+r+.05)}}pluck(e,t,n,r,i=1.1){this.tone(e,t,y7(n),y7(n),i,r,`triangle`,.003),this.tone(e,t,y7(n)*2,y7(n)*2,i*.4,r*.35,`sine`,.002),this.hiss(e,t,2600,900,.03,r*.5,.8)}S={swing:(e,t)=>this.hiss(e,t,b7(700,1e3),2400,.13,.16,1.4,`bandpass`,.04),whiff:(e,t)=>this.hiss(e,t,1300,b7(2600,3400),.16,.2,3,`bandpass`,.03),clang:(e,t)=>{this.ring(e,t,b7(620,980),.32,.13),this.hiss(e,t,5200,3e3,.05,.22,.6)},thud:(e,t)=>{this.tone(e,t,b7(150,190),60,.12,.34),this.hiss(e,t,900,300,.07,.2)},crit:(e,t)=>{this.ring(e,t,1250,.5,.16),this.tone(e,t,210,45,.24,.6),this.hiss(e,t,3800,900,.16,.34,.7)},fall:(e,t)=>{this.tone(e,t,110,45,.2,.26),this.hiss(e,t,500,160,.2,.16)},ram:(e,t)=>{this.tone(e,t,95,34,.42,.9),this.hiss(e,t,420,120,.3,.5),this.hiss(e,t+.03,2200,600,.18,.18)},bow:(e,t)=>{this.tone(e,t,330,150,.09,.18,`triangle`),this.hiss(e,t+.01,3200,1500,.16,.14,2)},gun:(e,t)=>{this.hiss(e,t,2600,500,.09,.34,.6),this.tone(e,t,190,60,.07,.26,`square`)},laser:(e,t)=>{this.tone(e,t,b7(1500,1900),280,.17,.13,`sawtooth`),this.tone(e,t,900,180,.14,.14)},beam:(e,t)=>{this.tone(e,t,240,620,.32,.12,`sawtooth`,.03),this.tone(e,t,1900,1500,.3,.05,`square`,.02)},zap:(e,t)=>{for(let n=0;n<4;n++)this.hiss(e,t+n*.028,b7(2500,6e3),1200,.035,.22,1.6)},magic:(e,t)=>[0,1,2].forEach(n=>this.tone(e,t+n*.035,y7(76+[0,7,12][n]),y7(76+[0,7,12][n]),.3,.07)),catapult:(e,t)=>{this.tone(e,t,120,70,.16,.4,`triangle`),this.hiss(e,t,700,1600,.3,.22,1.2,`bandpass`,.05),this.hiss(e,t+.02,300,160,.1,.3)},meteor:(e,t)=>this.hiss(e,t,3e3,240,.7,.32,.9,`bandpass`,.12),pop:(e,t)=>{this.tone(e,t,170,50,.2,.42),this.hiss(e,t,1500,260,.22,.3,.6)},boom:(e,t)=>{this.tone(e,t,95,26,.75,1),this.hiss(e,t,1400,70,.8,.75,.4,`lowpass`),this.hiss(e,t+.05,3400,500,.3,.16)},heal:(e,t)=>[0,4,7].forEach((n,r)=>this.tone(e,t+r*.05,y7(79+n),y7(79+n),.5,.045,`sine`,.02)),dash:(e,t)=>{this.hiss(e,t,600,5200,.16,.3,1.8,`bandpass`,.05),this.ring(e,t+.1,1500,.22,.07)},collapse:(e,t)=>{this.tone(e,t,70,24,1.3,1),this.hiss(e,t,900,60,1.6,.9,.3,`lowpass`);for(let n=0;n<9;n++)this.hiss(e,t+b7(.05,1.1),b7(300,1600),180,.1,.3)},build:(e,t)=>[0,.17,.34].forEach(n=>{this.hiss(e,t+n,1900,700,.05,.34,2),this.tone(e,t+n,320,190,.06,.24,`triangle`)}),built:(e,t)=>{this.hiss(e,t,1500,500,.08,.3),this.tone(e,t,140,60,.2,.5),this.pluck(e,t+.06,67,.16),this.pluck(e,t+.16,74,.16)},upgrade:(e,t)=>{this.tone(e,t,80,34,.5,.8),this.hiss(e,t,400,7e3,.45,.22,.8,`bandpass`,.3),[62,66,69,74,78].forEach((n,r)=>{this.brass(e,t+r*.075,n,.5,.09),this.ring(e,t+r*.075,y7(n+24),.7,.04)})},levelup:(e,t)=>{this.tone(e,t,70,28,.7,.9),[62,69,74,78,81].forEach((n,r)=>this.brass(e,t+r*.09,n,.9,.11)),this.hiss(e,t,600,9e3,.6,.2,.7,`bandpass`,.4)},charge:(e,t)=>{this.tone(e,t,180,720,.4,.16,`sawtooth`,.2),this.hiss(e,t,600,5e3,.4,.2,1.4,`bandpass`,.25)},ultcharge:(e,t)=>{this.tone(e,t,55,220,.9,.42,`sawtooth`,.5),this.hiss(e,t,300,7e3,.9,.28,1,`bandpass`,.6),this.brass(e,t,50,1,.16)},slam:(e,t)=>{this.tone(e,t,120,24,.9,1.1),this.hiss(e,t,1800,80,.7,.8,.4,`lowpass`),this.ring(e,t,330,.9,.16)},holy:(e,t)=>{[62,69,74,78,86].forEach((n,r)=>this.tone(e,t+r*.04,y7(n),y7(n),2.2,.1,`triangle`,.12)),this.tone(e,t,90,30,.8,.8),this.hiss(e,t,6e3,2500,1.5,.1,.6,`bandpass`,.2)},blades:(e,t)=>{for(let n=0;n<14;n++)this.ring(e,t+n*.075+b7(0,.04),b7(1300,2900),.2,.05),this.hiss(e,t+n*.075,5e3,2e3,.07,.15,2)},beacon:(e,t)=>{[0,.16,.32].forEach(n=>this.tone(e,t+n,1320,1320,.1,.14,`square`)),this.tone(e,t,60,40,.9,.5)},nova:(e,t)=>{this.tone(e,t,900,60,.8,.34,`sawtooth`),this.tone(e,t,110,30,.8,.9),this.hiss(e,t,5e3,400,.8,.4,.5)},horn:(e,t)=>{this.brass(e,t,50,.55,.26),this.brass(e,t+.5,57,1.5,.3),this.brass(e,t+.5,45,1.5,.2)},toot:(e,t)=>{for(let[n,r]of[[0,.13],[.2,.34]])for(let[i,a]of[[392,.09],[494,.075],[785,.03]])this.tone(e,t+n,i,i*.99,r,a,`square`,.012)},coin:(e,t)=>{this.tone(e,t,1980,1980,.05,.07,`square`),this.tone(e,t+.05,2640,2640,.16,.07,`square`)},tap:(e,t)=>{this.hiss(e,t,2200,1200,.025,.3,2),this.tone(e,t,520,390,.05,.12,`triangle`)},no:(e,t)=>{this.tone(e,t,180,150,.1,.2,`square`),this.tone(e,t+.1,140,120,.13,.2,`square`)},order:(e,t)=>{this.pluck(e,t,62,.14,.3),this.pluck(e,t+.06,69,.14,.4)},victory:(e,t)=>{[[62,0,.3],[62,.3,.15],[62,.45,.15],[66,.6,.35],[69,.95,.35],[74,1.3,1.6],[66,1.3,1.6],[78,1.3,1.6]].forEach(([n,r,i])=>this.brass(e,t+r,n,i,.17)),this.tone(e,t+1.3,74,37,1.2,.8),this.ring(e,t+1.3,y7(86),2,.1)},defeat:(e,t)=>[[57,0],[53,.6],[50,1.2]].forEach(([n,r])=>{this.brass(e,t+r,n,1.1,.17),this.tone(e,t+r,60,38,.7,.5)})};play(e,t,n){let r=this.ctx;if(!r||!this.sfx||r.state!==`running`)return;let i=this.S[e];if(!i)return;let a=r.currentTime,o=`boom collapse slam nova holy upgrade levelup horn crit victory defeat ultcharge`.includes(e),s=t===void 0||n===void 0?{v:1,pan:0}:this.ear(t,n);if(s.v<.05&&!o||a-(this.last.get(e)??-1)<(o?.08:.055)||this.voices>16&&!o)return;this.last.set(e,a);let c=r.createGain(),l=r.createStereoPanner();c.gain.value=Math.max(o?.2:0,s.v)*b7(.8,1),l.pan.value=s.pan,c.connect(l).connect(this.out.sfx),(o||e===`magic`)&&l.connect(this.wet),this.voices++,setTimeout(()=>{this.voices--,l.disconnect()},o?3200:900),i(c,a+.005,this)}score(){let e=this.ctx;if(e.state!==`running`||!this.music){this.nextT=e.currentTime+.1;return}let t=60/[76,92,112][Math.min(2,Math.round(this.heat))]/4,n=this.out.music,r=this.heat;for(;this.nextT<e.currentTime+.25;){let e=this.nextT,i=this.beat%16,a=[[50,57,62,65],[48,55,60,64],[53,60,65,69],[55,59,62,67],[50,57,62,65],[45,57,60,64],[46,58,62,65],[48,55,60,67]][this.bar%8];if(i===0){for(let i of a.slice(0,3))this.tone(n,e,y7(i),y7(i),t*17,r>1.5?.05:.07,`triangle`,t*3);r>.5&&this.brass(n,e,a[0]-12,t*14,.07)}let o=[0,2,1,3,2,3,1,2][(i/2+this.bar)%8|0];i%2==0&&(r<1.5||i%4==0)&&!(this.bar%4==3&&i>11)&&this.pluck(n,e,a[o]+12,.1+(i%8?0:.04),.9),this.bar%8>=4&&[0,3,6,8,12,14].includes(i)&&r<1.5&&this.tone(n,e,y7([74,72,69,67,65,69][[0,3,6,8,12,14].indexOf(i)]+(this.bar%2?-2:0)),y7(69),t*3,.028,`sine`,.04),r>.5&&([0,6,8].includes(i)&&(this.tone(n,e,105,44,.3,i?.3:.46),this.hiss(n,e,300,120,.1,.16)),i===4||i===12)&&this.hiss(n,e,1700,900,.1,.13),r>1.5&&(i%2==0&&this.tone(n,e,150,82,.1,.16+(i%4?0:.08)),[0,3,6,10,12].includes(i)&&this.brass(n,e,a[0]+(i===10?3:0),t*1.6,.085),i===0&&this.bar%2==0&&[a[2]+12,a[3]+12].forEach(r=>this.brass(n,e,r,t*10,.05))),this.nextT+=t,++this.beat%16==0&&this.bar++}}},x7=(e,t)=>e+Math.random()*(t-e),S7=e=>e[Math.random()*e.length|0],C7=e=>440*2**((e-69)/12),w7={hoe:2.6,scrape:2.4,crate:1.8,door:1.5,chirp:3.4,whistle:3.2,dove:3,frog:2.6,cluck:2.6,crow:2,bleat:2.2,word:1.7,till:1};X.add((e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,((n,r,i)=>{let a=n.context.createGain();a.gain.value=w7[e]??1,a.connect(n),t(a,r,i),setTimeout(()=>a.disconnect(),6e3)})])))({till:(e,t,n)=>{n.pluck(e,t,79,.07,.3),n.pluck(e,t+.07,84,.06,.45)},hoe:(e,t,n)=>{n.hiss(e,t,x7(1100,1500),260,.11,.3,.8),n.tone(e,t,x7(120,150),62,.09,.3),n.hiss(e,t+.07,2400,900,.16,.07,.7)},scrape:(e,t,n)=>n.hiss(e,t,x7(900,1300),420,.2,.1,.9,`bandpass`,.05),crate:(e,t,n)=>{n.tone(e,t,x7(170,200),95,.09,.3,`triangle`),n.hiss(e,t,1300,420,.06,.22,1.2),n.tone(e,t+.07,240,150,.05,.1,`triangle`)},door:(e,t,n)=>{n.tone(e,t,150,70,.12,.4),n.hiss(e,t,1700,300,.08,.3)},chirp:(e,t,n)=>{let r=x7(2600,3900),i=2+Math.random()*4|0;for(let a=0;a<i;a++)n.tone(e,t+a*.12,r*x7(.96,1.06),r*1.25,.07,.05,`sine`,.012)},whistle:(e,t,n)=>{let r=x7(1900,2500);n.tone(e,t,r,r*1.12,.2,.05,`sine`,.04),n.tone(e,t+.3,r*1.2,r*.9,.34,.055,`sine`,.04)},dove:(e,t,n)=>{for(let[r,i,a]of[[0,.22,430],[.32,.5,470],[.95,.32,425],[1.4,.32,425]])n.tone(e,t+r,a,a*.96,i,.07,`sine`,.07)},frog:(e,t,n)=>{let r=x7(2050,2350);n.tone(e,t,r,r*1.02,.09,.035,`sine`,.015),n.tone(e,t+.15,r*1.3,r*1.42,.16,.04,`sine`,.02)},cluck:(e,t,n)=>{let r=2+Math.random()*3|0;for(let i=0;i<r;i++){let r=i*x7(.17,.24);n.tone(e,t+r,x7(620,760),420,.06,.1,`triangle`,.008),n.hiss(e,t+r,1500,900,.04,.05,3)}},crow:(e,t,n)=>{for(let[r,i,a,o]of[[0,.16,620,780],[.2,.14,800,860],[.38,.34,860,1010],[.76,.8,980,560]])n.tone(e,t+r,a,o,i,.1,`sawtooth`,.03),n.tone(e,t+r,a*2,o*2,i,.035,`triangle`,.03)},bleat:(e,t,n)=>{for(let r=0;r<7;r++)n.tone(e,t+r*.075,x7(410,440)-r*7,380,.06,.07*(1-r/10),`sawtooth`,.012)},word:(e,t,n)=>{let r=S7([105,118,132,190,214]),i=1+Math.random()*4|0,a=0;for(let o=0;o<i;o++){let i=x7(.07,.15),o=r*x7(.92,1.14);n.tone(e,t+a,o*2,o*x7(1.7,2.1),i,.05,`triangle`,.025),n.hiss(e,t+a,x7(450,900),x7(500,1100),i,.05,5,`bandpass`,.02),a+=i+x7(.02,.06)}}}));var T7=class{stage;bed=null;bird=1;hen=6;cock=3;talk=0;when=``;seen=new Map;next=0;beat=0;was=``;constructor(e){this.stage=e,X.ear=(t,n)=>{let r=e.now,i=Math.hypot(t-r.x,n-r.z),a=Math.max(0,i-3)+Math.max(0,r.dist-5)*.55,o=(t-r.x)*Math.cos(r.yaw)-(n-r.z)*Math.sin(r.yaw);return{v:1/(1+(a/6)**2),pan:Math.max(-.8,Math.min(.8,o/Math.max(6,r.dist)))}};let t=e.people.onDig;e.people.onDig=(e,n,r)=>{t(e,n,r),X.play(`hoe`,e,r)}}make(){let e=X.ctx,t=X.bus,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=t=>{let r=e.createBufferSource();return r.buffer=n,r.loop=!0,r.connect(t),r.start(),r},a=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},o=(t,n,r,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.connect(i),a},s=(t,n,r)=>{let i=e.createOscillator();return i.type=t,i.frequency.value=n,i.connect(r),i.start(),i},c=a(0,t),l=o(`bandpass`,620,.5,c);i(l),s(`sine`,.07,a(220,l.frequency));let u=a(0,t),d=a(.5,u);s(`square`,13,a(.5,d.gain)),i(o(`bandpass`,5200,14,d));let f=a(0,t),p=o(`lowpass`,260,.8,f),m=s(`sawtooth`,42,p),h=s(`square`,21,a(.5,p));m.frequency.value=42,h.frequency.value=0;let g=e.createConstantSource();g.offset.value=21,g.connect(a(2,m.frequency)),m.frequency.value=0,g.connect(h.frequency),g.start(),i(o(`bandpass`,180,.8,a(.5,p))),this.bed={wind:c,bugs:u,engine:f,f:g.offset,low:p.frequency}}call(e){X.play({rooster:`crow`,hen:`cluck`,goat:`bleat`}[e]??``)}step(e){let t=X.ctx,n=this.stage;if(!t||t.state!==`running`||!X.sfx)return;this.bed||this.make();let r=this.bed,i=t.currentTime,a=n.farm,o=a.truck,s=n.when,c=s===`dusk`,l=(e,t,n=.4)=>e.setTargetAtTime(t,i,n);l(r.wind.gain,.045,2),l(r.bugs.gain,c?.06:s===`noon`?.02:.01,2);let u=o.state===`out`||o.state===`home`,d=X.ear(o.x,o.z).v;if(l(r.engine.gain,u?.17*d:0,u?.2:.5),l(r.f,21+o.speed*3.4,.25),l(r.low,220+o.speed*60,.3),o.state!==this.was&&(this.was&&(o.state===`out`||o.state===`unloading`)&&X.play(`door`,o.x,o.z),this.was=o.state),(this.bird-=e)<0){this.bird=c?x7(.5,1.6):s===`dawn`?x7(1.2,3.6):x7(2.5,7);let e=x7(0,6.28),t=x7(3,9),r=n.now;X.play(c?`frog`:S7([`chirp`,`chirp`,`whistle`,`dove`]),r.x+Math.sin(e)*t,r.z+Math.cos(e)*t)}s!==this.when&&(this.when=s,this.cock=s===`dawn`?2.5:1e9);let f=n.hens;if(!c&&f.length&&(this.hen-=e)<0){this.hen=x7(6,16);let e=S7(f);X.play(`cluck`,e.o.position.x,e.o.position.z)}f.length&&(this.cock-=e)<0&&(this.cock=x7(55,95),X.play(`crow`,f[0].o.position.x,f[0].o.position.z));for(let e of n.people.list){let t=e.clip+ +(e.t%1>.55),n=this.seen.get(e);t!==n&&(this.seen.set(e,t),n&&!e.w.hidden&&t.endsWith(`1`)&&t!==e.clip&&(/^(lower|load)/.test(e.clip)?X.play(`crate`,e.x,e.z):e.clip===`harvest`&&X.play(`scrape`,e.x,e.z)))}a.party>0&&(this.talk-=e)<0&&(this.talk=x7(.4,1.3),X.play(`word`,J.x+x7(-3,3),J.z+x7(0,3))),this.radio(i,a.party>0)}radio(e,t){if(!t){this.next=0,this.beat=0;return}this.next||=e+1.2;let n=X.ear(J.x,J.z).v*Math.min(1,this.stage.farm.party/8),r=X.bus;for(;this.next<e+.3;){let e=this.next,t=this.beat%8,i=(this.beat>>3)%8,a=[[48,64,67,72],[53,65,69,72],[55,62,67,71],[48,64,67,72]][[0,1,2,0,0,1,2,3][i]];if(n>.04){if((t===0||t===3||t===4)&&X.tone(r,e,C7(a[0]-(t===4?5:0)-12),C7(a[0]-(t===4?5:0)-12),.34,.16*n,`triangle`,.012),t%2)for(let t of a.slice(1))X.pluck(r,e+t%3*.006,t,.035*n,.16);t%2==0&&X.hiss(r,e,6200,4800,.035,.05*n,.8,`bandpass`,.003);let o=[[76,,79,,76,74,72],[77,,81,,77,76,74],[74,,79,,77,74,71],[72,,,76,72],[79,,76,,79,81,79],[81,,77,,76,74,77],[79,77,74,,71,74],[72]][i][t],s=(this.beat>>6)%4,c=s===1?i%4<2?o:void 0:s===3?t%4==0?a[1+(i+(t>>2))%3]+12:void 0:o;c&&X.pluck(r,e,c+(s===2&&i>3?12:0),.06*n,.5)}this.beat++,this.next+=.28846153846153844}}};navigator.serviceWorker?.controller&&navigator.serviceWorker.addEventListener(`controllerchange`,()=>{performance.now()<2e4&&location.reload()});var E7=document.getElementById(`ui`),e9=document.getElementById(`view`),t9=new URLSearchParams(location.search),Z=new a7(e9),n9=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,r.innerHTML=n,E7.append(r),r},r9=n9(`div`,`load`,`<img src="./icons/icon-512.png" alt=""><b>Yam Hill</b><div><i></i></div>`),i9=r9.querySelector(`i`),a9=`yamhill.save.1`,o9=!t9.has(`still`),s9={get:()=>{try{return localStorage.getItem(a9)}catch{return null}},set:e=>{try{localStorage.setItem(a9,e)}catch{}}},c9=o9&&!t9.has(`fresh`)?function(e){try{let t=JSON.parse(e??`null`),n=e=>typeof e==`number`&&isFinite(e)&&e>=0;return t&&t.owed===void 0&&(t.owed=fx,t.sell=`near`),t&&t.v===1&&n(t.money)&&n(t.earned)&&n(t.sold)&&n(t.trips)&&n(t.at)&&n(t.full)&&n(t.load)&&n(t.due)&&n(t.owed)&&t.owed<=12e3&&t.sell in dx&&(t.road??t.sell)in dx&&Array.isArray(t.owned)&&Array.isArray(t.told)&&Array.isArray(t.hills)&&t.hills.every(e=>[`ripe`,`bare`,`ready`,`grow`].includes(e[0])&&n(e[1])&&n(e[2]))?t:null}catch{return null}}(s9.get()):null,l9=!1;await Z.load(e=>{i9.style.width=e*100+`%`},c9);var Q=Z.estate,u9=()=>{o9&&!l9&&s9.set(JSON.stringify(Q.save(Date.now())))};innerWidth<innerHeight&&Object.assign(Z.eye,{x:-1.3,y:.4,z:-3,yaw:-.24,pitch:.42,dist:25.5}),Z.place(0),n9(`div`,`name`,`Yam Hill`);{let e=n9(`button`,`info`,`i`),t=n9(`div`,`credits`,`<button class="hush"></button><br><b>Credits</b>Goats, donkey, rooster and hens: "Animals" by Vinish (vinish.dev), CC BY 4.0, changed for this game.<br>Faces began with MakeHuman (CC0).<br>Everything else made for Yam Hill.<br><br><b>Your farm</b>It saves by itself on this device.<button class="again">Start a new farm</button>`),n=t.querySelector(`.hush`),r=`yamhill.quiet`,i=()=>{n.textContent=X.sfx?`Sound is on`:`Sound is off`};try{localStorage.getItem(r)&&X.set(`sfx`,!1)}catch{}i(),n.onclick=()=>{X.wake(),X.set(`sfx`,!X.sfx);try{X.sfx?localStorage.removeItem(r):localStorage.setItem(r,`1`)}catch{}i()};let a=t.querySelector(`.again`);a.onclick=()=>{if(!a.dataset.sure)a.dataset.sure=`1`,a.textContent=`Tap again: this farm will be gone`,setTimeout(()=>{delete a.dataset.sure,a.textContent=`Start a new farm`},4e3);else{l9=!0;try{localStorage.removeItem(a9)}catch{}location.search=``}},e.setAttribute(`aria-label`,`Sound, credits and your farm`),t.hidden=!0,e.onclick=()=>{t.hidden=!t.hidden}}var d9=()=>!Q.pearl&&Q.owed>0&&Q.money>=Math.min(1e3,Q.owed),f9=n9(`button`,`goal`),p9=``,m9=Q.stage,h9=()=>{let e=Q.stage,[t,n]=Q.far(e),r=d9()?`Tap to pay the bank`:n.replace(` paid`,``),i=yx[e].soon,a=`<small>${i?`Your farm`:`Stage ${e+1} of ${yx.length}`}</small><b>${i?Q.animals<27?`Grow the herd`:`Every pen is full`:yx[e].name}</b><i><em style="width:${t*100|0}%"></em></i><span>${r}</span>`;if(f9.classList.toggle(`on`,d9()),a!==p9&&(f9.innerHTML=p9=a),e!==m9){let t=e>m9;m9=e,t&&(X.play(`built`),SS(`stage`,`<h3>Stage ${e} finished</h3><p><b>${yx[e-1].name}</b> is done.</p><p class="now">${yx[e].soon?`Coming next`:`Now`}: <b>${yx[e].name}</b></p><p>${yx[e].goal}</p>`,12))}},g9=()=>`<h3>The road ahead</h3><ol class="road">${yx.map((e,t)=>{let n=Q.stage,[r,i]=Q.far(t),a=t<n;return`<li class="${a?`done`:t===n?`here`:``}"><span class="no">${a?s7.tick:e.soon?s7.lock:t+1}</span><div><b>${e.name}</b>${t===n?`<p>${e.goal}</p>`:a?``:`<p>${e.opens}</p>`}${t===n&&!e.soon?`<i class="grow"><em style="width:${r*100|0}%"></em></i><small>${i}</small>${t===0&&!Q.pearl?d9()?`<button class="plain" data-do="pay">Pay the bank ${d7(Math.min(px,Q.owed))}</button>`:`<p>Every ${d7(Math.min(px,Q.owed))} you save can go to the bank.</p>`:``}`:e.soon?`<small>Comes in an update</small>`:``}</div></li>`}).join(``)}</ol><p class="end">New stages open on this same farm. Orders never stop.</p>`;f9.onclick=()=>{if(X.wake(),!$.el.hidden){let e=$.kind===`road`;if([`story`,`order`].includes($.kind)||(rS(),e))return}aS(`road`,g9)};var _9=n9(`button`,`jobs`),v9=``,y9=()=>{let e=Q.tasks,t=e.filter(e=>e.n>=e.of).length,n=t?`${s7.tick}<b>Collect ${d7(e.filter(e=>e.n>=e.of).reduce((e,t)=>e+t.pay,0))}</b>`:Q.order?.yes?`${s7.flag}<b>Order</b><u>${Q.order.got} of ${Q.order.o.crates}, ${vS(Q.order.left/Z.haste)}</u>`:`${s7.flag}<b>Small jobs</b><span>${e.map(e=>`<i><em style="height:${e.n/e.of*100}%"></em></i>`).join(``)}</span>`;_9.classList.toggle(`on`,t>0),_9.hidden=!cw.hidden,n!==v9&&(_9.innerHTML=v9=n)},b9=e=>{if(rS(),Z.look(null),CS=performance.now(),e===`meet`)hS.show(),hS.go(`learn`);else if(e===`eggs`){Z.view(`yard`);let e=Q.nests.findIndex(e=>e>0),[t,n]=gb[e<0?1:e];Q.mine=e,Object.assign(Z.eye,{x:t,z:n,dist:6.5,pitch:.5})}else e===`ackee`?Z.face(`Miss Pearl`):Z.view(e===`open`?`field`:e===`shop`?`shop`:`truck`)},x9=()=>(Q.order?.yes?`<h3>${Q.order.o.who}</h3><p class="now"><b>${Q.order.got}</b> of ${Q.order.o.crates} crates sold at ${Q.order.o.to===`town`?`the town market`:`the crossroads`}</p><i class="grow"><em style="width:${Q.order.got/Q.order.o.crates*100}%"></em></i><p>${vS(Q.order.left/Z.haste)} left. Pays ${d7(Q.order.o.bonus)} extra.</p>`:``)+`<h3>Small jobs for you</h3><p>Do them whenever you like. Three new ones come after these.</p><ul class="chores">${Q.tasks.map(e=>`<li class="${e.n>=e.of?`done`:``}"><div><b>${vx[e.id](e.of)}</b>${e.n>=e.of?``:`<i class="grow"><em style="width:${e.n/e.of*100}%"></em></i>`}<small>${e.n} of ${e.of}</small></div>${e.n>=e.of?`<button class="plain" data-take="${e.id}">Collect ${d7(e.pay)}</button>`:`<span class="cost">${d7(e.pay)}<button class="look" data-show="${e.id}">Show me</button></span>`}</li>`).join(``)}</ul>`;_9.onclick=()=>{if(X.wake(),!$.el.hidden){let e=$.kind===`jobs`;if([`story`,`order`].includes($.kind)||(rS(),e))return}aS(`jobs`,x9)},Q.onTask=()=>{X.play(`coin`),u9()};var S9=n9(`button`,`purse`),C9=Q.money,w9=``;S9.onclick=()=>{X.wake(),($.el.hidden||![`story`,`order`].includes($.kind))&&hS.toggle()};var T9=``,E9=e=>{if(C9!==Q.money){let t=Q.money>C9,n=Math.max(150,Math.abs(Q.money-C9)*1.8)*e;t&&Math.floor(C9/300)!==Math.floor((C9+n)/300)&&X.play(`till`),C9=Math.abs(Q.money-C9)<=n?Q.money:C9+(t?n:-n)}let t=Q.target,n=!!t&&Q.money>=t.price,r=!t&&Q.owed>0&&Q.money>=Math.min(1e3,Q.owed),i=`<b>${d7(C9)}</b>`+(t?`<small>${Q.pearl?`Miss Pearl: `:n?`Buy now: `:Q.aim===t.id?`Your goal: `:`Next: `}${t.name}</small><i><em style="width:${Math.min(100,Q.money/t.price*100)|0}%"></em></i>`:Q.order&&!Q.owed?`<small>${Q.order.o.who.replace(` in town`,``)}: ${Q.order.yes?`${Q.order.got} of ${Q.order.o.crates}`:`wants ${Q.order.o.crates}`} crates</small><i><em style="width:${Math.min(100,Q.order.got/Q.order.o.crates*100)|0}%"></em></i>`:`<small>${r?`You can pay the bank`:Q.owed?`Still owed: `+d7(Q.owed):yx[Q.stage].soon?`Everything is built`:`Next: `+yx[Q.stage].name}</small>`);i!==w9&&(S9.innerHTML=w9=i),S9.classList.toggle(`ready`,(n||r)&&!Q.pearl);let a=`${s7.farm}<span>My Farm <small>${Q.built}/${mx.length}</small></span>`;a!==T9&&(iC.innerHTML=T9=a),hS.draw()},$={el:n9(`div`,`card`),kind:``,live:null,last:``,until:0,seen:!1};$.el.hidden=!0;var eS=[],tS=()=>{if($.el.hidden&&!hS.open){let e=eS.shift();e&&e()}},nS=null,rS=()=>{$.el.hidden=!0,$.kind=``,$.live=null,Z.shift=0,iS(),tS()},iS=()=>{Z.look(null),Z.pet=null;let e=nS;nS=null,e?.()},aS=(e,t)=>{e!==`fact`&&(Z.pet=null),e!==$.kind&&(nS=null),$.kind=e,$.live=t,$.last=``,$.until=0,$.el.hidden=!1,Z.shift=innerWidth<innerHeight?.17:0,oS()},oS=()=>{if(!$.live)return;if($.until&&performance.now()>$.until){rS();return}let e=$.live();e!==$.last&&($.el.innerHTML=($.kind===`story`||$.kind===`order`?``:`<button class="shut" data-do="shut" aria-label="Close">`+s7.shut+`</button>`)+($.last=e))},sS=()=>{let e=Math.min(px,Q.owed),t=Q.money>=e;return Q.owed?`<div class="offer"><span><b>Pay the bank</b>${u7(Q.owed)}<i class="grow"><em style="width:${(1-Q.owed/fx)*100}%"></em></i></span><button data-do="pay" class="${t?`buy`:`wait`}" ${t?``:`disabled`}><em>Pay ${d7(e)}</em></button></div>`:`<div class="offer"><span><b>The bank</b>${u7(0)}</span></div>`},cS=e=>{let t=Q.money>=e.price;return`<div class="offer"><span><b>${e.name}</b>${e.does}</span><button data-buy="${e.id}" class="${t?`buy`:`wait`}" ${t?``:`disabled`}><i style="width:${Math.min(100,Q.money/e.price*100)|0}%"></i><em>${((e,t)=>t>=e.price?`Buy for ${d7(e.price)}`:`${d7(e.price-t)} to go`)(e,Q.money)}</em></button></div>`},lS=e=>{let t=Q.next(e);return t?cS(t):``},uS=(e,t)=>`<h3>${e}</h3><p>${t}</p>`,dS=()=>hS.show(),fS=0,pS=(e,t)=>{fS=0,Q.did(`meet`);let n={...Z.eye};$.el.hidden||rS(),Q.seen.add(e),u9(),e!==`yam`&&Z.meet(e,t);let[r,...i]=c7[e];rw.call(e),aS(`fact`,()=>`<h3>${r}</h3>`+(Z.pet?`<p class="now">${e===`rooster`?`He`:`She`} is <b>${Z.pet.doing}</b>.</p>`:``)+`<p class="fact">${i[fS%i.length]}</p><div class="turn"><span>${i.map((e,t)=>`<i class="${t===fS%i.length?`on`:``}"></i>`).join(``)}</span><button data-do="more">${fS%i.length===i.length-1?`Read again`:`Tell me more`}</button></div>`),e!==`yam`&&(nS=()=>{Object.assign(Z.eye,Z.follow?{}:n)})},mS=null,hS=new v7(n9(`div`,`page`),Q,{look:(e,t,n)=>{Z.portrait=!1,Z.showing=e===`build`;let r=mS?.when??Z.when;Z.pet=null,Z.follow=null;let i=xx.find(e=>e.id===t||e.name===t),a=t===`lamps`&&n?`dusk`:t===`lamps`&&r===`dusk`?`noon`:r;if(Z.when!==a&&cC(a),e===`build`)Z.look(n?t:null),Z.spot(t);else if(e===`people`&&i&&!Q.has(i.id))Z.look(i.id),Z.face();else{let n=e===`people`&&h7[t]&&!Q.has(h7[t])?h7[t]:``;Z.look(n||null),n?Z.view(`land`):e===`people`||e===`book`?(Z.model(e===`people`?t:`Miss Pearl`),Z.face(),Z.showing=!0):((!g7[t]||Q.has(g7[t]))&&(Q.seen.has(t)||Q.did(`meet`),Q.seen.add(t)),u9(),Z.meet(t))}Z.chest=innerWidth<innerHeight?e===`book`?1.46:1.24:e===`people`?1.22:1.05,Z.shift=innerWidth<innerHeight?e===`book`?.3:.2:e===`book`?0:.13,Z.side=innerWidth<innerHeight?e===`people`||e===`book`?-.1:0:e===`book`?.2:0},opened:()=>{$.el.hidden||rS(),mS={eye:{...Z.eye},when:Z.when,who:Z.follow},E7.classList.add(`inside`)},closed:()=>{let e=mS;mS=null,Z.portrait=!1,Z.showing=!1,E7.classList.remove(`inside`),Z.look(null),Z.pet=null,Z.follow=null,Z.shift=0,Z.side=0,Z.chest=1.05,e&&(Object.assign(Z.eye,e.eye),Z.follow=e.who,Z.when!==e.when&&cC(e.when)),tS()},changed:()=>u9(),blocked:()=>!$.el.hidden&&[`story`,`order`].includes($.kind),tap:()=>X.wake(),crew:()=>Z.people.list.filter(e=>Z.farm.crew.includes(e.w)&&!e.w.guest).map(e=>({name:e.name,doing:e.what,away:e.w.hidden})),doing:()=>Z.pet?`Right now: ${Z.pet.doing}`:``}),gS=e=>hS.show(e),_S=e=>`<h3>${e.who}</h3><p>${e.why} They want <b>${e.crates}</b> crates at ${e.to===`town`?`the town market`:`the crossroads`} within ${vS(e.secs)}, and pay <b>${d7(e.bonus)}</b> extra.</p><div class="pick"><button data-do="yes" class="on">Take it</button><button data-do="no">Not this time</button></div>`,vS=e=>e<60?`less than a minute`:Math.round(e/60)===1?`about a minute`:`about ${Math.round(e/60)} minutes`,yS=()=>{let e=Z.farm.hills;return`<p class="now"><b>${Z.farm.ripe}</b> ready to dig, <b>${e.filter(e=>e.state===`grow`).length}</b> growing</p>`},bS={house:()=>uS(...l7.house)+lS(`house`)+sS(),field:()=>uS(...l7.yam)+yS()+lS(`field`),land:()=>uS(...l7.land)+lS(`land`),crates:()=>{let e=Z.farm,t=e.full.filter(Boolean).length,n=e.empty.filter(Boolean).length;return uS(...l7.crates)+`<p class="now"><b>${t}</b> full, <b>${n}</b> empty</p>`+lS(`crates`)},shop:()=>{let e=Z.farm,t=e.shelf.filter(e=>e&&!e.by).length;return uS(...l7[e.shop?`shop`:`ruin`])+(e.shop?`<p class="now"><b>${t}</b> of ${e.shelves} crates out, <b>${Q.served}</b> sold so far, ${d7(Q.plates)} each</p>`:Q.owed?`<p class="now">First the bank has to be paid. Then Miss Ivy can build it back.</p>`:``)+lS(`shop`)},yard:()=>uS(...l7[Q.has(`pen`)?`yard`:`oldyard`])+(Q.has(`pen`)||!Q.owed?``:`<p class="now">First the bank has to be paid. Then the pen can be mended.</p>`)+(Q.has(`pen`)?`<p class="now"><b>${Q.herd(`goat`).have}</b> goats and <b>${Q.herd(`hen`).have}</b> hens. They bring <b>${d7(Q.basket)}</b> with every load.</p>`:``)+(lS(`yard`)||(e=>e&&Q.has(e.needs)?cS(e):``)(Q.herd(`goat`).next)),truck:()=>{let e=Z.goods.note,t=Z.farm.truck;return`<h3>The farm truck</h3><p class="now">${{loading:t.hurry?`Closing up and leaving soon.`:`<b>${e.load}</b> of ${e.of} crates loaded. It leaves by itself when it is full.`,full:`<b>${e.load}</b> crates on. The driver is on the way.`,out:`Off to market with <b>${e.load}</b> crates.`,market:`Selling the load now.`,home:`On the way home with the money.`,unloading:`Home again. Empty crates come off first.`}[e.state]}</p>`+(Q.order?.yes?`<p>For ${Q.order.o.who.replace(/^(The|A) /,e=>e.toLowerCase())}: <b>${Q.order.got}</b> of ${Q.order.o.crates} crates sold at ${Q.order.o.to===`town`?`the town market`:`the crossroads`}, ${vS(Q.order.left/Z.haste)} left.</p>`:``)+`<p>Where to sell the next load?</p><div class="pick two">${Object.keys(dx).map(e=>`<button data-sell="${e}" class="${Q.sell===e?`on`:``}"><b>${dx[e].name}</b>${d7(Q.pays(e))} a crate. ${dx[e].says}</button>`).join(``)}</div>`+(e.state===`loading`&&!t.hurry&&e.load>=4&&e.load<e.of?`<button class="plain" data-do="send">Send it now with ${e.load} crates</button>`:``)+(t.cap===Z.farm.wantCap?``:`<p>It takes the bigger load from the next trip on.</p>`)+(c9||t.trips?lS(`truck`):``)}},xS=e=>()=>{let t=Z.farm.hills[e],n=Z.farm;return`<h3>Yam hill</h3><p class="now">${t.dug!==void 0&&!t.by?`Open. The yam is waiting for somebody with a crate.`:t.state===`ripe`?t.by?`<b>${t.by.name}</b> is on it now.`:`Ready to dig. The leaves have turned yellow.`:t.state===`grow`?`<b>${Math.floor(t.g*100)}%</b> grown. Ready in ${vS((1-t.g)*900/n.boost.grow/Z.haste)}.`:t.state===`bare`?`Just dug. Next it is heaped up again.`:`Heaped up and waiting for a yam head to plant.`}</p><i class="grow"><em style="width:${Math.floor((t.state===`ripe`?1:t.state===`grow`?t.g:0)*100)}%"></em></i>`+yS()+(t.state===`ripe`&&!t.by&&t.dug===void 0?`<button class="plain" data-do="dig" data-i="${e}">Open this hill</button>`:``)+lS(`field`)+`<button class="soft" data-do="yam">About yam</button>`};$.el.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;X.wake();let n=t.dataset.do;if(n===`shut`)rS();else if(n===`send`)Z.farm.send(),X.play(`toot`),nC(),rS(),Z.view(`truck`);else if(n===`me`||n===`pearl`)Q.pearl=n===`pearl`,Q.pearl&&Q.manage(),u9(),oS();else if(n===`yes`||n===`no`)Q.answer(n===`yes`),u9(),rS();else if(n===`pay`)Q.pay()&&X.play(`coin`),u9(),oS();else if(t.dataset.sell)Q.sell=t.dataset.sell,u9(),oS();else if(n===`more`)fS++,oS();else if(n===`yam`)pS(`yam`);else if(n===`dig`)Z.help(`yam`,+t.dataset.i)&&(X.play(`hoe`),Q.told.add(`helped`),u9()),oS();else if(t.dataset.show)b9(t.dataset.show);else if(t.dataset.take)Q.collect(t.dataset.take)&&X.play(`coin`),u9(),oS();else if(t.dataset.buy){let e=t.dataset.buy;rS(),Q.buy(e)||dS()}};var SS=(e,t,n=0,r)=>{let i=()=>{t.includes(`Half the debt is gone. The company still wants the land, but now they ask politely.`)&&!Q.owed?tS():(r?.(),aS(e,()=>t),n&&($.until=performance.now()+n*1e3))};$.el.hidden&&!hS.open?i():(eS.push(i),eS.length>4&&eS.splice(1,1))},CS=-1e9,wS=()=>{Z.farm.shop&&(f7[`Miss Ivy`]=`Grandmother of the hill. She runs the cook shop, like her mother did.`)};wS(),Q.onBuy=e=>{wS(),Q.aim===e.id&&(Q.aim=null);let t=Q.book.at(-1)?.by!==`pearl`;(e.on!==`truck`||e.id===`road`)&&Z.fit(),X.play(`built`),e.id,(e.id===`lamps`||e.id===`shop3`)&&(mS&&(mS.when=`dusk`),cC(`dusk`)),e.id===`shop3`&&hS.open&&(hS.close(),Z.spot(`shop3`)),hS.open?(hS.go(hS.tab,hS.id),mS&&(mS.who=null)):(t||!Z.follow&&performance.now()-CS>9e3)&&(mC(-1),e.on===`people`?Z.face(e.name):Z.spot(e.id)),u9(),t&&!hS.open&&SS(`built`,`<h3>${e.on===`people`||hx.includes(e)?`${e.name} is here`:`Done: ${e.name}`}</h3><p>${e.does}</p><i class="grow"><em style="width:${Q.built/mx.length*100}%"></em></i><p class="now"><b>${Q.built}</b> of ${mx.length} built</p>`.replace(e.on===`people`||hx.includes(e)?/<i class.*$/:/$^/,``),6),!t&&!hS.open&&SS(`bought`,`<h3>Miss Pearl ${e.on===`people`?`hired`:`bought`}</h3><p class="now"><b>${e.name}</b></p><p>${e.does}</p>`,7)},Q.onPaid=e=>{X.play(`toot`),TS={t:performance.now()+9e3,h:`<span>Sold for <b>${d7(e)}</b></span>`+Q.slip.map(([e,t])=>`<small>${e}<b>${d7(t)}</b></small>`).join(``)},u9()};var TS={t:0,h:``};Q.onStory=e=>{if(hS.told(e))return;e===`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`&&hS.open&&hS.close();let t=e===`The last payment is made. Every hill, every stick and every stone belongs to the family, and nobody can take it. Miss Pearl put the paper in the good Bible and cooked for the whole road.`?`house`:e===`That evening Miss Ivy walked out to the old stone floor in the yard. Her mother sold roast yam there, until the big storm took the shop. She said: now we can build it back.`||e===`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`?`shop`:e===`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`?`yard`:null;SS(`story`,`<p class="story">${e}</p>${e===`The farm is behind on its payments, and a big company has offered to buy it. The family said: not yet.`?`<p>Dig yam, sell it, and pay the bank <b>$12,000</b>. The truck already has 8 crates on it: tap it to begin.</p>`:``}<button class="plain" data-do="shut">Go on</button>`,Q.pearl&&![`The last payment is made. Every hill, every stick and every stone belongs to the family, and nobody can take it. Miss Pearl put the paper in the good Bible and cooked for the whole road.`,`The farm is behind on its payments, and a big company has offered to buy it. The family said: not yet.`,`That evening Miss Ivy walked out to the old stone floor in the yard. Her mother sold roast yam there, until the big storm took the shop. She said: now we can build it back.`,`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`,`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`].includes(e)?14:0,t?()=>{mC(-1),e!==`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`&&cC(`dusk`),e===`That evening Miss Ivy walked out to the old stone floor in the yard. Her mother sold roast yam there, until the big storm took the shop. She said: now we can build it back.`&&Z.toRuin(),e===`Miss Ivy lit the coal pot, the way her mother did. By dark the whole road was standing in the yard, and nobody went home hungry.`?Z.spot(`shop3`):e===`Miss Pearl looked up the hill at the broken pen. Her father kept goats there, and a donkey who knew every path. She said: the yard is full again. Now the hill.`?Z.spot(`pen`):Z.view(t)}:void 0)},Q.onOrder=e=>{Q.pearl||SS(`order`,_S(e))},Q.onFilled=e=>{X.play(`coin`),u9(),SS(`filled`,`<h3>Order filled</h3><p>${e.who} paid <b>${d7(e.bonus)}</b> extra.</p>`,9)},Q.onMissed=e=>SS(`missed`,`<h3>Too late this time</h3><p>${e.who} bought elsewhere. Every crate you sold was still paid for, and they will ask again.</p>`,9),Q.onReport=e=>SS(`report`,`<h3>Day ${e.day} is done</h3><ul><li>Sold <b>${e.sold}</b> crates. Made <b>${d7(e.earned)}</b></li>${e.bought.length?`<li>New: ${e.bought.join(`, `)}</li>`:``}${e.next?`<li>Next: ${e.next}</li>`:``}</ul><p class="now"><b>Day ${e.day+1}:</b> ${e.tomorrow.says}</p>`,14);var ES=()=>{if(!Q.away)return;let e=Q.away;Q.away=0,SS(`away`,`<h3>Welcome back</h3><p>While you were gone, ${e===1?`1 load was`:`${e} loads were`} sold for <b>${d7(Q.awayPay)}</b>.</p>`,10)};c9?ES():!t9.has(`still`)&&!t9.has(`speed`)&&Q.begin(),Q.order&&!Q.order.yes&&(Q.pearl?Q.answer(!0):SS(`order`,_S(Q.order.o)));var eC=n9(`div`,`tally`),tC=``,nC=()=>{let e=Z.goods.note,t=e.state===`full`||e.state===`loading`&&Z.farm.truck.hurry?`<span><b>${e.load}</b> crates on, leaving soon</span>`:e.state===`loading`?`<span><b>${e.load}</b> of ${e.of} crates${Q.eggs?`, <b>${Q.eggs}</b> ${Q.eggs>1?`eggs`:`egg`}`:` loaded`}</span><i><em style="width:${e.load/e.of*100}%"></em></i>`:`<span>${{out:`Off to market`,market:`At the market`,home:`Coming home`,unloading:e.empties===1?`1 empty crate to take off`:`${e.empties} empty crates to take off`}[e.state]}</span>`,n=performance.now()<TS.t?TS.h:t;n!==tC&&(eC.innerHTML=tC=n),E7.classList.toggle(`slip`,performance.now()<TS.t),eC.hidden=performance.now()>=TS.t&&innerWidth<innerHeight&&!Z.sees(Z.farm.truck.x,.8,Z.farm.truck.z)};nC();var rC=n9(`div`,`bar`),iC=document.createElement(`button`),aC=n9(`div`,`who`);aC.hidden=!0,iC.className=`mine`,iC.onclick=()=>{X.wake(),hS.toggle()},rC.append(iC);var oC=[`dawn`,`noon`,`dusk`],sC=document.createElement(`button`);sC.onclick=()=>cC(oC[(oC.indexOf(Z.when)+1)%3]),rC.append(sC);var cC=e=>{Z.set(e),sC.innerHTML=s7[e]+`<span class="day">Day ${Q.day}</span>`,sC.setAttribute(`aria-label`,`Day ${Q.day}, ${{dawn:`morning`,noon:`midday`,dusk:`evening`}[e]}. Tap to change the light`)},lC=Q.part,uC=Q.day,dC=()=>{(Q.part!==lC||Q.day!==uC)&&(lC=Q.part,uC=Q.day,mS&&(mS.when=lC),!hS.open&&Z.farm.party<=0&&cC(lC))};cC(t9.get(`time`)||Q.part);var fC=document.createElement(`button`);fC.innerHTML=s7.fast+`Fast`,fC.setAttribute(`aria-label`,`Three times as fast`),fC.onclick=()=>{Z.haste=Z.haste===1?3:1,fC.classList.toggle(`on`,Z.haste>1)},rC.append(fC);var pC=document.createElement(`button`);pC.innerHTML=s7.eye+`Watch`,pC.setAttribute(`aria-label`,`Watch one person at work. Tap again for the next`),rC.append(pC);var mC=e=>{Z.pet=null,Z.follow=e<0?null:Z.people.list[e],pC.classList.toggle(`on`,e>=0),pC.innerHTML=s7.eye+(e<0?`Watch`:Z.people.list[e].name.replace(`Miss `,``).replace(`Mr. `,``)),e>=0?(Z.eye.dist=Math.min(Z.eye.dist,6.5),Z.eye.pitch=Math.min(Z.eye.pitch,.24)):Z.eye.dist=Math.max(Z.eye.dist,14)};pC.onclick=()=>{let e=Z.people.list,t=Z.follow?e.indexOf(Z.follow)+1:0;mC(t<e.length?t:-1)};var hC=new Map,gC=0,_C=0;X.music=!1;var vC={t:0,x:0,y:0},yC=!1,bC=n9(`button`,`far`,s7.home);bC.hidden=!0,bC.setAttribute(`aria-label`,`See the whole farm`);var xC={...Z.eye};bC.onclick=()=>{Z.follow=null,Z.pet=null,Object.assign(Z.eye,xC),bC.hidden=!0};var SC=()=>{bC.hidden=hS.open||Math.hypot(Z.eye.x-xC.x,Z.eye.z-xC.z)<3&&Math.abs(Z.eye.dist-xC.dist)<7};e9.onpointerdown=e=>{CS=performance.now(),X.wake(),e9.setPointerCapture(e.pointerId),hC.set(e.pointerId,{x:e.clientX,y:e.clientY}),hC.size===1&&(gC=0,yC=e.button===2||e.button===1||e.shiftKey),_C=0};var CC=``,wC=0,TC=e=>{let t=Z.farm.truck;t.state!==CC&&(t.state===`out`&&(wC=5),CC=t.state),t.state!==`out`&&t.state!==`market`&&(wC=0),wC>0&&$.el.hidden&&(wC-=e)<=0&&performance.now()-CS<3e3&&(wC=1),wC<0&&!(wC=0)&&!hS.open&&!Z.follow&&!Z.pet&&$.el.hidden&&performance.now()-CS>3e3&&Math.hypot(Z.eye.x-q.x,Z.eye.z-q.z)<3&&Z.eye.dist<16&&(Object.assign(Z.eye,xC),bC.hidden=!0)};e9.oncontextmenu=e=>e.preventDefault(),e9.onpointermove=e=>{let t=hC.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;t.x=e.clientX,t.y=e.clientY,gC+=Math.abs(n)+Math.abs(r);let i=Z.eye;if(hC.size===1)yC?hS.open||Z.slide(n,r):(i.yaw-=n*.0055,i.pitch=vn.clamp(i.pitch+r*.004,.06,1.25));else{let[e,t]=[...hC.values()],i=Math.hypot(e.x-t.x,e.y-t.y);_C&&Z.zoom(_C/i,(e.x+t.x)/2,(e.y+t.y)/2),_C=i,!hS.open&&Math.abs(n)+Math.abs(r)>(Z.follow?6:0)&&Z.slide(n/2,r/2)}SC()},e9.onpointerup=e9.onpointercancel=e=>{hC.delete(e.pointerId),_C=0;let t=performance.now();if(gC<8&&!hS.open&&!yC&&e.type===`pointerup`){if(t-vC.t<330&&Math.hypot(e.clientX-vC.x,e.clientY-vC.y)<24){if(vC.t=0,!$.el.hidden&&![`story`,`order`].includes($.kind)&&rS(),Z.centre(e.clientX,e.clientY)){SC();return}}else vC={t,x:e.clientX,y:e.clientY}}if(gC<8&&!hS.open&&e.type===`pointerup`&&($.el.hidden||![`story`,`order`].includes($.kind))){let t=Z.touch(e.clientX,e.clientY);if(!t){$.el.hidden||rS();return}t.kind===`person`?($.el.hidden||rS(),mC(t.i)):t.kind===`hill`?aS(`hill`,xS(t.i)):t.kind===`fact`?pS(t.id,t.i):(t.id===`truck`&&($.seen=!0),aS(t.id,bS[t.id]))}};var EC=!1,ew=0;e9.addEventListener(`wheel`,e=>{e.preventDefault();let t=performance.now(),n=e.wheelDeltaY??0;t-ew>180&&(EC=!e.ctrlKey&&e.deltaMode===0&&(e.deltaX!==0||Math.abs(n+3*e.deltaY)<.5)),ew=t,e.ctrlKey?Z.zoom(Math.exp(e.deltaY*.011),e.clientX,e.clientY):EC&&!hS.open?Z.slide(-e.deltaX,-e.deltaY):Z.zoom(Math.exp(vn.clamp(n?-n/120:e.deltaY/(e.deltaMode?3:100),-3,3)*.11),e.clientX,e.clientY),SC()},{passive:!1}),addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(hS.open||e.metaKey||e.ctrlKey)return;let t={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[e.key];if(t)Z.slide(...t);else if(e.key===`+`||e.key===`=`)Z.zoom(.85);else if(e.key===`-`)Z.zoom(1.18);else return;SC()}),addEventListener(`resize`,()=>Z.resize());var tw=t9.has(`speed`)?n9(`div`,`speed`):null,nw=0,rw=new T7(Z);Object.assign(window,{FARM:{stage:Z,set:cC,follow:mC,height:Y,count:nC,estate:Q,farm:hS,hear:rw,sound:X,see:gS,fact:pS,next:dS,show:aS,CARD:bS,hill:xS,FACTS:c7,upgrades:mx.map(e=>e.id),ALL:xx,more:uS,note:SS,DREAM:r5,OPEN:i5,tick:()=>{E9(9),oS(),h9(),y9(),dC(),sw(!0)}}});var iw=0;document.addEventListener(`visibilitychange`,()=>{document.hidden?(iw=Date.now(),u9()):iw&&(Q.idle((Date.now()-iw)/1e3),iw=0,Q.pearl&&Q.manage(),ES())}),addEventListener(`pagehide`,u9),o9&&setInterval(u9,1e4);var aw=Array.from({length:6},()=>{let e=n9(`button`,`bub`);return e.hidden=!0,{b:e,c:null}}),ow=0,sw=(e=!1)=>{let t=performance.now(),n=hS.open||!$.el.hidden&&[`story`,`order`].includes($.kind)||!cw.hidden;if(e||t-ow>250){ow=t;let e=n?[]:Z.chances(),r=$.el.hidden?null:$.el.getBoundingClientRect(),i=e=>{let t=Z.sees(e.x,e.up,e.z);return t&&t[0]>26&&t[0]<innerWidth-26&&t[1]>96&&t[1]<innerHeight-104&&!(t[0]<262&&t[1]<300)&&!(t[0]>innerWidth-74&&t[1]<170)&&!(r&&t[0]>r.left-24&&t[0]<r.right+24&&t[1]>r.top-8)?t:null};for(let t of aw){let n=t.c&&e.find(e=>e.key===t.c.key);t.c=n&&i(n)?n:null}let a=aw.filter(e=>e.c).map(e=>i(e.c)),o=e=>Math.hypot(e[0]-innerWidth/2,e[1]-innerHeight*.55),s=e.filter(e=>!aw.some(t=>t.c?.key===e.key)).map(e=>({c:e,p:i(e)})).filter(e=>!!e.p).sort((e,t)=>(e.c.kind===`egg`?-1e4:0)+o(e.p)-(t.c.kind===`egg`?-1e4:0)-o(t.p));for(let{c:e,p:t}of s){let n=aw.find(e=>!e.c);if(!n)break;e.kind===`yam`&&aw.filter(e=>e.c?.kind===`yam`).length>=4||a.some(e=>Math.hypot(e[0]-t[0],e[1]-t[1])<62)||(n.c=e,a.push(t))}}for(let{b:e,c:t}of aw){let r=t&&!n&&Z.sees(t.x,t.up,t.z);e.hidden=!r,r&&(e.dataset.k!==t.kind&&(e.dataset.k=t.kind,e.innerHTML=`<span>${s7[t.kind]}</span>`,e.setAttribute(`aria-label`,t.kind===`yam`?`Ripe yam hill: tap to open it`:`An egg in the grass: tap to pick it up`)),e.style.transform=`translate(${r[0]|0}px,${r[1]|0}px)`,e.classList.toggle(`say`,!Q.told.has(`helped`)&&t.kind===`yam`&&aw.find(e=>e.c?.kind===`yam`).b===e))}};for(let e of aw)e.b.onclick=()=>{let t=e.c;if(!t||(X.wake(),CS=performance.now(),!Z.help(t.kind,t.i)))return;Q.told.add(`helped`),t.kind===`egg`&&!Q.told.has(`egg`)&&(Q.told.add(`egg`),setTimeout(()=>SS(`egg`,`<h3>Your first egg</h3><p>It goes to the table in the yard and rides to market with the next truck. Every egg sells for <b>${d7(15)}</b>.</p>${Z.farm.shop?``:`<p>Miss Ivy feeds the hens and gathers eggs too. What she wants most is her mother’s cook shop open again. That is Stage 2.</p>`}`,12),900)),X.play(t.kind===`yam`?`hoe`:`pop`);let n=n9(`div`,`plus`,t.kind===`yam`?`Ready for a crate`:`+1 egg, ${d7(15)}`);n.style.transform=e.b.style.transform,setTimeout(()=>n.remove(),1300),e.c=null,e.b.hidden=!0,u9()};var cw=n9(`div`,`tip`);cw.innerHTML=`<span>Tap the truck</span>`,cw.hidden=!0;var lw=!1,uw=()=>{let e=Z.farm.truck,t=!$.seen&&!c9&&e.trips===0&&e.state===`loading`&&!e.hurry&&$.el.hidden&&!hS.open;if(t&&!lw&&(lw=!0,innerWidth<innerHeight&&Z.view(`truck`)),cw.hidden=!t,t){let[t,n]=Z.over(e.x,1.95,e.z);cw.style.transform=`translate(${t|0}px,${n|0}px)`}};if(!t9.has(`still`)){let e=performance.now(),t=n=>{let r=n-e;e=n,Z.frame(r/1e3,r),rw.step(Math.min(.1,r/1e3)),nC(),E9(Math.min(.1,r/1e3)),oS(),h9(),y9(),dC(),sw(),uw(),TC(Math.min(.1,r/1e3));let i=Z.follow;if(aC.hidden=!i||!$.el.hidden||hS.open,i){let e=`<b>${i.name}</b> is ${i.what}`+(i.w.guest&&f7[i.name]?`<small>${f7[i.name]}</small>`:``);aC.innerHTML!==e&&(aC.innerHTML=e)}if(tw&&n-nw>1e3){nw=n;let e=Z.frames.filter(e=>e<250),t=e.slice(-600),r=e=>(e.filter(e=>e<20.5).length/Math.max(1,e.length)*100).toFixed(1);tw.innerHTML=`${Z.people.list.length} people<br>${(1e3/(t.reduce((e,t)=>e+t,0)/t.length)).toFixed(0)} pictures a second<br>${r(t)}% on time now<br>${r(e)}% since start (${(e.reduce((e,t)=>e+t,0)/6e4).toFixed(1)} min)<br>sharpness ${Z.dpr.toFixed(2)}`}requestAnimationFrame(t)};requestAnimationFrame(t)}r9.style.opacity=`0`,setTimeout(()=>r9.remove(),550),Object.assign(window,{READY:!0});