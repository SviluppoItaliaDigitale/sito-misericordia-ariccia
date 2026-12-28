/* La città dell'emergenza, di Alessandro Cuollo, dal sito della Protezione Civile di Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});
if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var p0=0,ch=1,m0=2;var lh=1,pl=2,Pn=3,Jn=0,Di=1,Ii=2,Ln=0,$n=1,Ps=2,uh=3,fh=4,g0=5,Ss=100,x0=101,v0=102,_0=103,y0=104,b0=200,M0=201,S0=202,T0=203,Lc=204,Dc=205,A0=206,w0=207,E0=208,C0=209,R0=210,I0=211,P0=212,L0=213,D0=214,ml=0,gl=1,xl=2,Qs=3,vl=4,_l=5,yl=6,bl=7,hh=0,N0=1,U0=2,ts=0,F0=1,O0=2,z0=3,Ml=4,B0=5,k0=6,V0=7;var dh=300,na=301,sa=302,Sl=303,Tl=304,co=306,Nc=1e3,An=1001,Uc=1002,Xi=1003,G0=1004;var lo=1005;var Qi=1006,Al=1007;var Ls=1008;var xn=1009,ph=1010,mh=1011,Za=1012,wl=1013,Ds=1014,vn=1015,aa=1016,El=1017,Cl=1018,Ja=1020,gh=35902,xh=35899,vh=1021,_h=1022,on=1023,za=1026,$a=1027,Rl=1028,Il=1029,Pl=1030,Ll=1031;var Dl=1033,uo=33776,fo=33777,ho=33778,po=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,zl=36196,Bl=37492,kl=37496,Vl=37808,Gl=37809,Hl=37810,Wl=37811,ql=37812,Xl=37813,Yl=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,Ql=37819,jl=37820,eu=37821,tu=36492,iu=36494,nu=36495,su=36283,au=36284,ru=36285,ou=36286;var Dr=2300,Fc=2301,Pc=2302,jf=2400,eh=2401,th=2402;var H0=3200,W0=3201;var yh=0,q0=1,is="",Mi="srgb",js="srgb-linear",Nr="linear",Xt="srgb";var Ks=7680;var ih=519,X0=512,Y0=513,Z0=514,bh=515,J0=516,$0=517,K0=518,Q0=519,nh=35044;var Mh="300 es",mn=2e3,Ur=2001;function Sh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function j0(){let s=Fr("canvas");return s.style.display="block",s}var Bp={},Ba=null;function Th(...s){let e="THREE."+s.shift();Ba?Ba("log",e,...s):console.log(e,...s)}function vt(...s){let e="THREE."+s.shift();Ba?Ba("warn",e,...s):console.warn(e,...s)}function Lt(...s){let e="THREE."+s.shift();Ba?Ba("error",e,...s):console.error(e,...s)}function ka(...s){let e=s.join(" ");e in Bp||(Bp[e]=!0,vt(...s))}function em(s,e,t){return new Promise(function(n,a){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let o=0,u=a.length;o<u;o++)a[o].call(this,e);e.target=null}}},Ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tf=Math.PI/180,Oc=180/Math.PI;function mo(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ui[s&255]+Ui[s>>8&255]+Ui[s>>16&255]+Ui[s>>24&255]+"-"+Ui[e&255]+Ui[e>>8&255]+"-"+Ui[e>>16&15|64]+Ui[e>>24&255]+"-"+Ui[t&63|128]+Ui[t>>8&255]+"-"+Ui[t>>16&255]+Ui[t>>24&255]+Ui[n&255]+Ui[n>>8&255]+Ui[n>>16&255]+Ui[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function zg(s,e){return(s%e+e)%e}function Af(s,e,t){return(1-t)*s+t*e}function Mr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var at=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),o=this.x-e.x,u=this.y-e.y;return this.x=o*n-u*a+e.x,this.y=o*a+u*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,o,u,h){let m=n[a+0],d=n[a+1],y=n[a+2],b=n[a+3],v=o[u+0],g=o[u+1],w=o[u+2],R=o[u+3];if(h<=0){e[t+0]=m,e[t+1]=d,e[t+2]=y,e[t+3]=b;return}if(h>=1){e[t+0]=v,e[t+1]=g,e[t+2]=w,e[t+3]=R;return}if(b!==R||m!==v||d!==g||y!==w){let x=m*v+d*g+y*w+b*R;x<0&&(v=-v,g=-g,w=-w,R=-R,x=-x);let T=1-h;if(x<.9995){let D=Math.acos(x),N=Math.sin(D);T=Math.sin(T*D)/N,h=Math.sin(h*D)/N,m=m*T+v*h,d=d*T+g*h,y=y*T+w*h,b=b*T+R*h}else{m=m*T+v*h,d=d*T+g*h,y=y*T+w*h,b=b*T+R*h;let D=1/Math.sqrt(m*m+d*d+y*y+b*b);m*=D,d*=D,y*=D,b*=D}}e[t]=m,e[t+1]=d,e[t+2]=y,e[t+3]=b}static multiplyQuaternionsFlat(e,t,n,a,o,u){let h=n[a],m=n[a+1],d=n[a+2],y=n[a+3],b=o[u],v=o[u+1],g=o[u+2],w=o[u+3];return e[t]=h*w+y*b+m*g-d*v,e[t+1]=m*w+y*v+d*b-h*g,e[t+2]=d*w+y*g+h*v-m*b,e[t+3]=y*w-h*b-m*v-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,o=e._z,u=e._order,h=Math.cos,m=Math.sin,d=h(n/2),y=h(a/2),b=h(o/2),v=m(n/2),g=m(a/2),w=m(o/2);switch(u){case"XYZ":this._x=v*y*b+d*g*w,this._y=d*g*b-v*y*w,this._z=d*y*w+v*g*b,this._w=d*y*b-v*g*w;break;case"YXZ":this._x=v*y*b+d*g*w,this._y=d*g*b-v*y*w,this._z=d*y*w-v*g*b,this._w=d*y*b+v*g*w;break;case"ZXY":this._x=v*y*b-d*g*w,this._y=d*g*b+v*y*w,this._z=d*y*w+v*g*b,this._w=d*y*b-v*g*w;break;case"ZYX":this._x=v*y*b-d*g*w,this._y=d*g*b+v*y*w,this._z=d*y*w-v*g*b,this._w=d*y*b+v*g*w;break;case"YZX":this._x=v*y*b+d*g*w,this._y=d*g*b+v*y*w,this._z=d*y*w-v*g*b,this._w=d*y*b-v*g*w;break;case"XZY":this._x=v*y*b-d*g*w,this._y=d*g*b-v*y*w,this._z=d*y*w+v*g*b,this._w=d*y*b+v*g*w;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],o=t[8],u=t[1],h=t[5],m=t[9],d=t[2],y=t[6],b=t[10],v=n+h+b;if(v>0){let g=.5/Math.sqrt(v+1);this._w=.25/g,this._x=(y-m)*g,this._y=(o-d)*g,this._z=(u-a)*g}else if(n>h&&n>b){let g=2*Math.sqrt(1+n-h-b);this._w=(y-m)/g,this._x=.25*g,this._y=(a+u)/g,this._z=(o+d)/g}else if(h>b){let g=2*Math.sqrt(1+h-n-b);this._w=(o-d)/g,this._x=(a+u)/g,this._y=.25*g,this._z=(m+y)/g}else{let g=2*Math.sqrt(1+b-n-h);this._w=(u-a)/g,this._x=(o+d)/g,this._y=(m+y)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,o=e._z,u=e._w,h=t._x,m=t._y,d=t._z,y=t._w;return this._x=n*y+u*h+a*d-o*m,this._y=a*y+u*m+o*h-n*d,this._z=o*y+u*d+n*m-a*h,this._w=u*y-n*h-a*m-o*d,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,a=e._y,o=e._z,u=e._w,h=this.dot(e);h<0&&(n=-n,a=-a,o=-o,u=-u,h=-h);let m=1-t;if(h<.9995){let d=Math.acos(h),y=Math.sin(d);m=Math.sin(m*d)/y,t=Math.sin(t*d)/y,this._x=this._x*m+n*t,this._y=this._y*m+a*t,this._z=this._z*m+o*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+n*t,this._y=this._y*m+a*t,this._z=this._z*m+o*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*a,this.y=o[1]*t+o[4]*n+o[7]*a,this.z=o[2]*t+o[5]*n+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,o=e.elements,u=1/(o[3]*t+o[7]*n+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*a+o[12])*u,this.y=(o[1]*t+o[5]*n+o[9]*a+o[13])*u,this.z=(o[2]*t+o[6]*n+o[10]*a+o[14])*u,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,o=e.x,u=e.y,h=e.z,m=e.w,d=2*(u*a-h*n),y=2*(h*t-o*a),b=2*(o*n-u*t);return this.x=t+m*d+u*b-h*y,this.y=n+m*y+h*d-o*b,this.z=a+m*b+o*y-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*a,this.y=o[1]*t+o[5]*n+o[9]*a,this.z=o[2]*t+o[6]*n+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,o=e.z,u=t.x,h=t.y,m=t.z;return this.x=a*m-o*h,this.y=o*u-n*m,this.z=n*h-a*u,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wf.copy(this).projectOnVector(e),this.sub(wf)}reflect(e){return this.sub(wf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wf=new q,kp=new Qn,Mt=class s{constructor(e,t,n,a,o,u,h,m,d){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,o,u,h,m,d)}set(e,t,n,a,o,u,h,m,d){let y=this.elements;return y[0]=e,y[1]=a,y[2]=h,y[3]=t,y[4]=o,y[5]=m,y[6]=n,y[7]=u,y[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,o=this.elements,u=n[0],h=n[3],m=n[6],d=n[1],y=n[4],b=n[7],v=n[2],g=n[5],w=n[8],R=a[0],x=a[3],T=a[6],D=a[1],N=a[4],U=a[7],B=a[2],F=a[5],k=a[8];return o[0]=u*R+h*D+m*B,o[3]=u*x+h*N+m*F,o[6]=u*T+h*U+m*k,o[1]=d*R+y*D+b*B,o[4]=d*x+y*N+b*F,o[7]=d*T+y*U+b*k,o[2]=v*R+g*D+w*B,o[5]=v*x+g*N+w*F,o[8]=v*T+g*U+w*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8];return t*u*y-t*h*d-n*o*y+n*h*m+a*o*d-a*u*m}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8],b=y*u-h*d,v=h*m-y*o,g=d*o-u*m,w=t*b+n*v+a*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(a*d-y*n)*R,e[2]=(h*n-a*u)*R,e[3]=v*R,e[4]=(y*t-a*m)*R,e[5]=(a*o-h*t)*R,e[6]=g*R,e[7]=(n*m-d*t)*R,e[8]=(u*t-n*o)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,o,u,h){let m=Math.cos(o),d=Math.sin(o);return this.set(n*m,n*d,-n*(m*u+d*h)+u+e,-a*d,a*m,-a*(-d*u+m*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Ef.makeScale(e,t)),this}rotate(e){return this.premultiply(Ef.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ef.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ef=new Mt,Vp=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let s={enabled:!0,workingColorSpace:js,spaces:{},convert:function(a,o,u){return this.enabled===!1||o===u||!o||!u||(this.spaces[o].transfer===Xt&&(a.r=Zn(a.r),a.g=Zn(a.g),a.b=Zn(a.b)),this.spaces[o].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Xt&&(a.r=Oa(a.r),a.g=Oa(a.g),a.b=Oa(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===is?Nr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,u){return a.copy(this.spaces[o].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,o){return ka("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,o)},toWorkingColorSpace:function(a,o){return ka("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[js]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),s}var zt=Bg();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ta,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ta===void 0&&(Ta=Fr("canvas")),Ta.width=e.width,Ta.height=e.height;let a=Ta.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),o=a.data;for(let u=0;u<o.length;u++)o[u]=Zn(o[u]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,Va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let u=0,h=a.length;u<h;u++)a[u].isDataTexture?o.push(Cf(a[u].image)):o.push(Cf(a[u]))}else o=Cf(a);n.url=o}return t||(e.images[this.uuid]=n),n}};function Cf(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?zc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var Vg=0,Rf=new q,Vi=class s extends Kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=An,a=An,o=Qi,u=Ls,h=on,m=xn,d=s.DEFAULT_ANISOTROPY,y=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=mo(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=o,this.minFilter=u,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=m,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vi.DEFAULT_IMAGE=null;Vi.DEFAULT_MAPPING=dh;Vi.DEFAULT_ANISOTROPY=1;var qt=class s{constructor(e=0,t=0,n=0,a=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,o=this.w,u=e.elements;return this.x=u[0]*t+u[4]*n+u[8]*a+u[12]*o,this.y=u[1]*t+u[5]*n+u[9]*a+u[13]*o,this.z=u[2]*t+u[6]*n+u[10]*a+u[14]*o,this.w=u[3]*t+u[7]*n+u[11]*a+u[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,o,m=e.elements,d=m[0],y=m[4],b=m[8],v=m[1],g=m[5],w=m[9],R=m[2],x=m[6],T=m[10];if(Math.abs(y-v)<.01&&Math.abs(b-R)<.01&&Math.abs(w-x)<.01){if(Math.abs(y+v)<.1&&Math.abs(b+R)<.1&&Math.abs(w+x)<.1&&Math.abs(d+g+T-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(d+1)/2,U=(g+1)/2,B=(T+1)/2,F=(y+v)/4,k=(b+R)/4,W=(w+x)/4;return N>U&&N>B?N<.01?(n=0,a=.707106781,o=.707106781):(n=Math.sqrt(N),a=F/n,o=k/n):U>B?U<.01?(n=.707106781,a=0,o=.707106781):(a=Math.sqrt(U),n=F/a,o=W/a):B<.01?(n=.707106781,a=.707106781,o=0):(o=Math.sqrt(B),n=k/o,a=W/o),this.set(n,a,o,t),this}let D=Math.sqrt((x-w)*(x-w)+(b-R)*(b-R)+(v-y)*(v-y));return Math.abs(D)<.001&&(D=1),this.x=(x-w)/D,this.y=(b-R)/D,this.z=(v-y)/D,this.w=Math.acos((d+g+T-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let a={width:e,height:t,depth:n.depth},o=new Vi(a);this.textures=[];let u=n.count;for(let h=0;h<u;h++)this.textures[h]=o.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends Vi{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends Vi{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=o.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,hn):hn.fromBufferAttribute(o,u),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oc.copy(n.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}let a=e.children;for(let o=0,u=a.length;o<u;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),cc.subVectors(this.max,Sr),Aa.subVectors(e.a,Sr),wa.subVectors(e.b,Sr),Ea.subVectors(e.c,Sr),gs.subVectors(wa,Aa),xs.subVectors(Ea,wa),Ys.subVectors(Aa,Ea);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ys.z,Ys.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ys.z,0,-Ys.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ys.y,Ys.x,0];return!If(t,Aa,wa,Ea,cc)||(t=[1,0,0,0,1,0,0,0,1],!If(t,Aa,wa,Ea,cc))?!1:(lc.crossVectors(gs,xs),t=[lc.x,lc.y,lc.z],If(t,Aa,wa,Ea,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new q,new q,new q,new q,new q,new q,new q,new q],hn=new q,oc=new Cn,Aa=new q,wa=new q,Ea=new q,gs=new q,xs=new q,Ys=new q,Sr=new q,cc=new q,lc=new q,Zs=new q;function If(s,e,t,n,a){for(let o=0,u=s.length-3;o<=u;o+=3){Zs.fromArray(s,o);let h=a.x*Math.abs(Zs.x)+a.y*Math.abs(Zs.y)+a.z*Math.abs(Zs.z),m=e.dot(Zs),d=t.dot(Zs),y=n.dot(Zs);if(Math.max(-Math.max(m,d,y),Math.min(m,d,y))>h)return!1}return!0}var Gg=new Cn,Tr=new q,Pf=new q,Rn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gg.setFromPoints(e).getCenter(n);let a=0;for(let o=0,u=e.length;o<u;o++)a=Math.max(a,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Tr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Pf)),this.expandByPoint(Tr.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new q,Lf=new q,uc=new q,vs=new q,Df=new q,fc=new q,Nf=new q,Ga=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Lf.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Lf);let o=e.distanceTo(t)*.5,u=-this.direction.dot(uc),h=vs.dot(this.direction),m=-vs.dot(uc),d=vs.lengthSq(),y=Math.abs(1-u*u),b,v,g,w;if(y>0)if(b=u*m-h,v=u*h-m,w=o*y,b>=0)if(v>=-w)if(v<=w){let R=1/y;b*=R,v*=R,g=b*(b+u*v+2*h)+v*(u*b+v+2*m)+d}else v=o,b=Math.max(0,-(u*v+h)),g=-b*b+v*(v+2*m)+d;else v=-o,b=Math.max(0,-(u*v+h)),g=-b*b+v*(v+2*m)+d;else v<=-w?(b=Math.max(0,-(-u*o+h)),v=b>0?-o:Math.min(Math.max(-o,-m),o),g=-b*b+v*(v+2*m)+d):v<=w?(b=0,v=Math.min(Math.max(-o,-m),o),g=v*(v+2*m)+d):(b=Math.max(0,-(u*o+h)),v=b>0?o:Math.min(Math.max(-o,-m),o),g=-b*b+v*(v+2*m)+d);else v=u>0?-o:o,b=Math.max(0,-(u*v+h)),g=-b*b+v*(v+2*m)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,b),a&&a.copy(Lf).addScaledVector(uc,v),g}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),a=Wn.dot(Wn)-n*n,o=e.radius*e.radius;if(a>o)return null;let u=Math.sqrt(o-a),h=n-u,m=n+u;return m<0?null:h<0?this.at(m,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,o,u,h,m,d=1/this.direction.x,y=1/this.direction.y,b=1/this.direction.z,v=this.origin;return d>=0?(n=(e.min.x-v.x)*d,a=(e.max.x-v.x)*d):(n=(e.max.x-v.x)*d,a=(e.min.x-v.x)*d),y>=0?(o=(e.min.y-v.y)*y,u=(e.max.y-v.y)*y):(o=(e.max.y-v.y)*y,u=(e.min.y-v.y)*y),n>u||o>a||((o>n||isNaN(n))&&(n=o),(u<a||isNaN(a))&&(a=u),b>=0?(h=(e.min.z-v.z)*b,m=(e.max.z-v.z)*b):(h=(e.max.z-v.z)*b,m=(e.min.z-v.z)*b),n>m||h>a)||((h>n||n!==n)&&(n=h),(m<a||a!==a)&&(a=m),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,a,o){Df.subVectors(t,e),fc.subVectors(n,e),Nf.crossVectors(Df,fc);let u=this.direction.dot(Nf),h;if(u>0){if(a)return null;h=1}else if(u<0)h=-1,u=-u;else return null;vs.subVectors(this.origin,e);let m=h*this.direction.dot(fc.crossVectors(vs,fc));if(m<0)return null;let d=h*this.direction.dot(Df.cross(vs));if(d<0||m+d>u)return null;let y=-h*vs.dot(Nf);return y<0?null:this.at(y/u,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(e,t,n,a,o,u,h,m,d,y,b,v,g,w,R,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,o,u,h,m,d,y,b,v,g,w,R,x)}set(e,t,n,a,o,u,h,m,d,y,b,v,g,w,R,x){let T=this.elements;return T[0]=e,T[4]=t,T[8]=n,T[12]=a,T[1]=o,T[5]=u,T[9]=h,T[13]=m,T[2]=d,T[6]=y,T[10]=b,T[14]=v,T[3]=g,T[7]=w,T[11]=R,T[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,a=1/Ca.setFromMatrixColumn(e,0).length(),o=1/Ca.setFromMatrixColumn(e,1).length(),u=1/Ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*u,t[9]=n[9]*u,t[10]=n[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,o=e.z,u=Math.cos(n),h=Math.sin(n),m=Math.cos(a),d=Math.sin(a),y=Math.cos(o),b=Math.sin(o);if(e.order==="XYZ"){let v=u*y,g=u*b,w=h*y,R=h*b;t[0]=m*y,t[4]=-m*b,t[8]=d,t[1]=g+w*d,t[5]=v-R*d,t[9]=-h*m,t[2]=R-v*d,t[6]=w+g*d,t[10]=u*m}else if(e.order==="YXZ"){let v=m*y,g=m*b,w=d*y,R=d*b;t[0]=v+R*h,t[4]=w*h-g,t[8]=u*d,t[1]=u*b,t[5]=u*y,t[9]=-h,t[2]=g*h-w,t[6]=R+v*h,t[10]=u*m}else if(e.order==="ZXY"){let v=m*y,g=m*b,w=d*y,R=d*b;t[0]=v-R*h,t[4]=-u*b,t[8]=w+g*h,t[1]=g+w*h,t[5]=u*y,t[9]=R-v*h,t[2]=-u*d,t[6]=h,t[10]=u*m}else if(e.order==="ZYX"){let v=u*y,g=u*b,w=h*y,R=h*b;t[0]=m*y,t[4]=w*d-g,t[8]=v*d+R,t[1]=m*b,t[5]=R*d+v,t[9]=g*d-w,t[2]=-d,t[6]=h*m,t[10]=u*m}else if(e.order==="YZX"){let v=u*m,g=u*d,w=h*m,R=h*d;t[0]=m*y,t[4]=R-v*b,t[8]=w*b+g,t[1]=b,t[5]=u*y,t[9]=-h*y,t[2]=-d*y,t[6]=g*b+w,t[10]=v-R*b}else if(e.order==="XZY"){let v=u*m,g=u*d,w=h*m,R=h*d;t[0]=m*y,t[4]=-b,t[8]=d*y,t[1]=v*b+R,t[5]=u*y,t[9]=g*b-w,t[2]=w*b-g,t[6]=h*y,t[10]=R*b+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hg,e,Wg)}lookAt(e,t,n){let a=this.elements;return $i.subVectors(e,t),$i.lengthSq()===0&&($i.z=1),$i.normalize(),_s.crossVectors(n,$i),_s.lengthSq()===0&&(Math.abs(n.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),_s.crossVectors(n,$i)),_s.normalize(),hc.crossVectors($i,_s),a[0]=_s.x,a[4]=hc.x,a[8]=$i.x,a[1]=_s.y,a[5]=hc.y,a[9]=$i.y,a[2]=_s.z,a[6]=hc.z,a[10]=$i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,o=this.elements,u=n[0],h=n[4],m=n[8],d=n[12],y=n[1],b=n[5],v=n[9],g=n[13],w=n[2],R=n[6],x=n[10],T=n[14],D=n[3],N=n[7],U=n[11],B=n[15],F=a[0],k=a[4],W=a[8],P=a[12],I=a[1],G=a[5],ie=a[9],se=a[13],ce=a[2],me=a[6],ue=a[10],Re=a[14],X=a[3],Ae=a[7],we=a[11],st=a[15];return o[0]=u*F+h*I+m*ce+d*X,o[4]=u*k+h*G+m*me+d*Ae,o[8]=u*W+h*ie+m*ue+d*we,o[12]=u*P+h*se+m*Re+d*st,o[1]=y*F+b*I+v*ce+g*X,o[5]=y*k+b*G+v*me+g*Ae,o[9]=y*W+b*ie+v*ue+g*we,o[13]=y*P+b*se+v*Re+g*st,o[2]=w*F+R*I+x*ce+T*X,o[6]=w*k+R*G+x*me+T*Ae,o[10]=w*W+R*ie+x*ue+T*we,o[14]=w*P+R*se+x*Re+T*st,o[3]=D*F+N*I+U*ce+B*X,o[7]=D*k+N*G+U*me+B*Ae,o[11]=D*W+N*ie+U*ue+B*we,o[15]=D*P+N*se+U*Re+B*st,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],o=e[12],u=e[1],h=e[5],m=e[9],d=e[13],y=e[2],b=e[6],v=e[10],g=e[14],w=e[3],R=e[7],x=e[11],T=e[15];return w*(+o*m*b-a*d*b-o*h*v+n*d*v+a*h*g-n*m*g)+R*(+t*m*g-t*d*v+o*u*v-a*u*g+a*d*y-o*m*y)+x*(+t*d*b-t*h*g-o*u*b+n*u*g+o*h*y-n*d*y)+T*(-a*h*y-t*m*b+t*h*v+a*u*b-n*u*v+n*m*y)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8],b=e[9],v=e[10],g=e[11],w=e[12],R=e[13],x=e[14],T=e[15],D=b*x*d-R*v*d+R*m*g-h*x*g-b*m*T+h*v*T,N=w*v*d-y*x*d-w*m*g+u*x*g+y*m*T-u*v*T,U=y*R*d-w*b*d+w*h*g-u*R*g-y*h*T+u*b*T,B=w*b*m-y*R*m-w*h*v+u*R*v+y*h*x-u*b*x,F=t*D+n*N+a*U+o*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=D*k,e[1]=(R*v*o-b*x*o-R*a*g+n*x*g+b*a*T-n*v*T)*k,e[2]=(h*x*o-R*m*o+R*a*d-n*x*d-h*a*T+n*m*T)*k,e[3]=(b*m*o-h*v*o-b*a*d+n*v*d+h*a*g-n*m*g)*k,e[4]=N*k,e[5]=(y*x*o-w*v*o+w*a*g-t*x*g-y*a*T+t*v*T)*k,e[6]=(w*m*o-u*x*o-w*a*d+t*x*d+u*a*T-t*m*T)*k,e[7]=(u*v*o-y*m*o+y*a*d-t*v*d-u*a*g+t*m*g)*k,e[8]=U*k,e[9]=(w*b*o-y*R*o-w*n*g+t*R*g+y*n*T-t*b*T)*k,e[10]=(u*R*o-w*h*o+w*n*d-t*R*d-u*n*T+t*h*T)*k,e[11]=(y*h*o-u*b*o-y*n*d+t*b*d+u*n*g-t*h*g)*k,e[12]=B*k,e[13]=(y*R*a-w*b*a+w*n*v-t*R*v-y*n*x+t*b*x)*k,e[14]=(w*h*a-u*R*a-w*n*m+t*R*m+u*n*x-t*h*x)*k,e[15]=(u*b*a-y*h*a+y*n*m-t*b*m-u*n*v+t*h*v)*k,this}scale(e){let t=this.elements,n=e.x,a=e.y,o=e.z;return t[0]*=n,t[4]*=a,t[8]*=o,t[1]*=n,t[5]*=a,t[9]*=o,t[2]*=n,t[6]*=a,t[10]*=o,t[3]*=n,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),o=1-n,u=e.x,h=e.y,m=e.z,d=o*u,y=o*h;return this.set(d*u+n,d*h-a*m,d*m+a*h,0,d*h+a*m,y*h+n,y*m-a*u,0,d*m-a*h,y*m+a*u,o*m*m+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,o,u){return this.set(1,n,o,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,o=t._x,u=t._y,h=t._z,m=t._w,d=o+o,y=u+u,b=h+h,v=o*d,g=o*y,w=o*b,R=u*y,x=u*b,T=h*b,D=m*d,N=m*y,U=m*b,B=n.x,F=n.y,k=n.z;return a[0]=(1-(R+T))*B,a[1]=(g+U)*B,a[2]=(w-N)*B,a[3]=0,a[4]=(g-U)*F,a[5]=(1-(v+T))*F,a[6]=(x+D)*F,a[7]=0,a[8]=(w+N)*k,a[9]=(x-D)*k,a[10]=(1-(v+R))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements,o=Ca.set(a[0],a[1],a[2]).length(),u=Ca.set(a[4],a[5],a[6]).length(),h=Ca.set(a[8],a[9],a[10]).length();this.determinant()<0&&(o=-o),e.x=a[12],e.y=a[13],e.z=a[14],dn.copy(this);let d=1/o,y=1/u,b=1/h;return dn.elements[0]*=d,dn.elements[1]*=d,dn.elements[2]*=d,dn.elements[4]*=y,dn.elements[5]*=y,dn.elements[6]*=y,dn.elements[8]*=b,dn.elements[9]*=b,dn.elements[10]*=b,t.setFromRotationMatrix(dn),n.x=o,n.y=u,n.z=h,this}makePerspective(e,t,n,a,o,u,h=mn,m=!1){let d=this.elements,y=2*o/(t-e),b=2*o/(n-a),v=(t+e)/(t-e),g=(n+a)/(n-a),w,R;if(m)w=o/(u-o),R=u*o/(u-o);else if(h===mn)w=-(u+o)/(u-o),R=-2*u*o/(u-o);else if(h===Ur)w=-u/(u-o),R=-u*o/(u-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=y,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=b,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=w,d[14]=R,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,a,o,u,h=mn,m=!1){let d=this.elements,y=2/(t-e),b=2/(n-a),v=-(t+e)/(t-e),g=-(n+a)/(n-a),w,R;if(m)w=1/(u-o),R=u/(u-o);else if(h===mn)w=-2/(u-o),R=-(u+o)/(u-o);else if(h===Ur)w=-1/(u-o),R=-o/(u-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=y,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=b,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=w,d[14]=R,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ca=new q,dn=new Bt,Hg=new q(0,0,0),Wg=new q(1,1,1),_s=new q,hc=new q,$i=new q,Hp=new Bt,Wp=new Qn,gn=class s{constructor(e=0,t=0,n=0,a=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,o=a[0],u=a[4],h=a[8],m=a[1],d=a[5],y=a[9],b=a[2],v=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-y,g),this._z=Math.atan2(-u,o)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(h,g),this._z=Math.atan2(m,d)):(this._y=Math.atan2(-b,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-b,g),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(m,o));break;case"ZYX":this._y=Math.asin(-Pt(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(v,g),this._z=Math.atan2(m,o)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-y,d),this._y=Math.atan2(-b,o)):(this._x=0,this._y=Math.atan2(h,g));break;case"XZY":this._z=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-y,g),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,qp=new q,Ra=new Qn,qn=new Bt,dc=new q,Ar=new q,Xg=new q,Yg=new Qn,Xp=new q(1,0,0),Yp=new q(0,1,0),Zp=new q(0,0,1),Jp={type:"added"},Zg={type:"removed"},Ia={type:"childadded",child:null},Uf={type:"childremoved",child:null},Si=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new q,t=new gn,n=new Qn,a=new q(1,1,1);function o(){n.setFromEuler(t,!1)}function u(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Mt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ra.setFromAxisAngle(e,t),this.quaternion.multiply(Ra),this}rotateOnWorldAxis(e,t){return Ra.setFromAxisAngle(e,t),this.quaternion.premultiply(Ra),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Zp,e)}translateOnAxis(e,t){return qp.copy(e).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dc.copy(e):dc.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ar,dc,this.up):qn.lookAt(dc,Ar,this.up),this.quaternion.setFromRotationMatrix(qn),a&&(qn.extractRotation(a.matrixWorld),Ra.setFromRotationMatrix(qn),this.quaternion.premultiply(Ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let u=this.children[n].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let o=0,u=a.length;o<u;o++)a[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let o=0,u=a.length;o<u;o++)a[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(h=>({...h})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let m=h.shapes;if(Array.isArray(m))for(let d=0,y=m.length;d<y;d++){let b=m[d];o(e.shapes,b)}else o(e.shapes,m)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let m=0,d=this.material.length;m<d;m++)h.push(o(e.materials,this.material[m]));a.material=h}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){let m=this.animations[h];a.animations.push(o(e.animations,m))}}if(t){let h=u(e.geometries),m=u(e.materials),d=u(e.textures),y=u(e.images),b=u(e.shapes),v=u(e.skeletons),g=u(e.animations),w=u(e.nodes);h.length>0&&(n.geometries=h),m.length>0&&(n.materials=m),d.length>0&&(n.textures=d),y.length>0&&(n.images=y),b.length>0&&(n.shapes=b),v.length>0&&(n.skeletons=v),g.length>0&&(n.animations=g),w.length>0&&(n.nodes=w)}return n.object=a,n;function u(h){let m=[];for(let d in h){let y=h[d];delete y.metadata,m.push(y)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}};Si.DEFAULT_UP=new q(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new q,Xn=new q,Ff=new q,Yn=new q,Pa=new q,La=new q,$p=new q,Of=new q,zf=new q,Bf=new q,kf=new qt,Vf=new qt,Gf=new qt,Ms=class s{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),pn.subVectors(e,t),a.cross(pn);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,n,a,o){pn.subVectors(a,t),Xn.subVectors(n,t),Ff.subVectors(e,t);let u=pn.dot(pn),h=pn.dot(Xn),m=pn.dot(Ff),d=Xn.dot(Xn),y=Xn.dot(Ff),b=u*d-h*h;if(b===0)return o.set(0,0,0),null;let v=1/b,g=(d*m-h*y)*v,w=(u*y-h*m)*v;return o.set(1-g-w,w,g)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,a,o,u,h,m){return this.getBarycoord(e,t,n,a,Yn)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(o,Yn.x),m.addScaledVector(u,Yn.y),m.addScaledVector(h,Yn.z),m)}static getInterpolatedAttribute(e,t,n,a,o,u){return kf.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),kf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(kf,o.x),u.addScaledVector(Vf,o.y),u.addScaledVector(Gf,o.z),u}static isFrontFacing(e,t,n,a){return pn.subVectors(n,t),Xn.subVectors(e,t),pn.cross(Xn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),pn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,o){return s.getInterpolation(e,this.a,this.b,this.c,t,n,a,o)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,o=this.c,u,h;Pa.subVectors(a,n),La.subVectors(o,n),Of.subVectors(e,n);let m=Pa.dot(Of),d=La.dot(Of);if(m<=0&&d<=0)return t.copy(n);zf.subVectors(e,a);let y=Pa.dot(zf),b=La.dot(zf);if(y>=0&&b<=y)return t.copy(a);let v=m*b-y*d;if(v<=0&&m>=0&&y<=0)return u=m/(m-y),t.copy(n).addScaledVector(Pa,u);Bf.subVectors(e,o);let g=Pa.dot(Bf),w=La.dot(Bf);if(w>=0&&g<=w)return t.copy(o);let R=g*d-m*w;if(R<=0&&d>=0&&w<=0)return h=d/(d-w),t.copy(n).addScaledVector(La,h);let x=y*w-g*b;if(x<=0&&b-y>=0&&g-w>=0)return $p.subVectors(o,a),h=(b-y)/(b-y+(g-w)),t.copy(a).addScaledVector($p,h);let T=1/(x+R+v);return u=R*T,h=v*T,t.copy(n).addScaledVector(Pa,u).addScaledVector(La,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Hf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=zt.workingColorSpace){if(e=zg(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,u=2*n-o;this.r=Hf(u,o,e+1/3),this.g=Hf(u,o,e),this.b=Hf(u,o,e-1/3)}return zt.colorSpaceToWorking(this,a),this}setStyle(e,t=Mi){function n(o){o!==void 0&&parseFloat(o)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,u=a[1],h=a[2];switch(u){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=a[1],u=o.length;if(u===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(o,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){let n=tm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return zt.workingToColorSpace(Fi.copy(this),e),Math.round(Pt(Fi.r*255,0,255))*65536+Math.round(Pt(Fi.g*255,0,255))*256+Math.round(Pt(Fi.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Fi.copy(this),t);let n=Fi.r,a=Fi.g,o=Fi.b,u=Math.max(n,a,o),h=Math.min(n,a,o),m,d,y=(h+u)/2;if(h===u)m=0,d=0;else{let b=u-h;switch(d=y<=.5?b/(u+h):b/(2-u-h),u){case n:m=(a-o)/b+(a<o?6:0);break;case a:m=(o-n)/b+2;break;case o:m=(n-a)/b+4;break}m/=6}return e.h=m,e.s=d,e.l=y,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Fi.copy(this),t),e.r=Fi.r,e.g=Fi.g,e.b=Fi.b,e}getStyle(e=Mi){zt.workingToColorSpace(Fi.copy(this),e);let t=Fi.r,n=Fi.g,a=Fi.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(pc);let n=Af(ys.h,pc.h,t),a=Af(ys.s,pc.s,t),o=Af(ys.l,pc.l,t);return this.setHSL(n,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*a,this.g=o[1]*t+o[4]*n+o[7]*a,this.b=o[2]*t+o[5]*n+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fi=new gt;gt.NAMES=tm;var Jg=0,In=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=$n,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(o){let u=[];for(let h in o){let m=o[h];delete m.metadata,u.push(m)}return u}if(t){let o=a(e.textures),u=a(e.images);o.length>0&&(n.textures=o),u.length>0&&(n.images=u)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let o=0;o!==a;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ni=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _i=new q,mc=new at,$g=0,pi=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix3(e),this.setXY(t,mc.x,mc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix4(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyNormalMatrix(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.transformDirection(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=qi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=qi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=qi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qi(t,this.array),n=qi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=qi(t,this.array),n=qi(n,this.array),a=qi(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,o){return e*=this.itemSize,this.normalized&&(t=qi(t,this.array),n=qi(n,this.array),a=qi(a,this.array),o=qi(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nh&&(e.usage=this.usage),e}},Br=class extends pi{constructor(e,t,n){super(new Int8Array(e),t,n)}},kr=class extends pi{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Vr=class extends pi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends pi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends pi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kg=0,sn=new Bt,Wf=new Si,Da=new q,Ki=new Cn,wr=new Cn,Ri=new q,Jt=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?Gr:Vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Mt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,o=e.length;a<o;a++){let u=e[a];n.push(u.x,u.y,u.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Ri.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(Ri),Ri.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(Ri)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Ki.setFromBufferAttribute(e),t)for(let o=0,u=t.length;o<u;o++){let h=t[o];wr.setFromBufferAttribute(h),this.morphTargetsRelative?(Ri.addVectors(Ki.min,wr.min),Ki.expandByPoint(Ri),Ri.addVectors(Ki.max,wr.max),Ki.expandByPoint(Ri)):(Ki.expandByPoint(wr.min),Ki.expandByPoint(wr.max))}Ki.getCenter(n);let a=0;for(let o=0,u=e.count;o<u;o++)Ri.fromBufferAttribute(e,o),a=Math.max(a,n.distanceToSquared(Ri));if(t)for(let o=0,u=t.length;o<u;o++){let h=t[o],m=this.morphTargetsRelative;for(let d=0,y=h.count;d<y;d++)Ri.fromBufferAttribute(h,d),m&&(Da.fromBufferAttribute(e,d),Ri.add(Da)),a=Math.max(a,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*n.count),4));let u=this.getAttribute("tangent"),h=[],m=[];for(let W=0;W<n.count;W++)h[W]=new q,m[W]=new q;let d=new q,y=new q,b=new q,v=new at,g=new at,w=new at,R=new q,x=new q;function T(W,P,I){d.fromBufferAttribute(n,W),y.fromBufferAttribute(n,P),b.fromBufferAttribute(n,I),v.fromBufferAttribute(o,W),g.fromBufferAttribute(o,P),w.fromBufferAttribute(o,I),y.sub(d),b.sub(d),g.sub(v),w.sub(v);let G=1/(g.x*w.y-w.x*g.y);isFinite(G)&&(R.copy(y).multiplyScalar(w.y).addScaledVector(b,-g.y).multiplyScalar(G),x.copy(b).multiplyScalar(g.x).addScaledVector(y,-w.x).multiplyScalar(G),h[W].add(R),h[P].add(R),h[I].add(R),m[W].add(x),m[P].add(x),m[I].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let W=0,P=D.length;W<P;++W){let I=D[W],G=I.start,ie=I.count;for(let se=G,ce=G+ie;se<ce;se+=3)T(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let N=new q,U=new q,B=new q,F=new q;function k(W){B.fromBufferAttribute(a,W),F.copy(B);let P=h[W];N.copy(P),N.sub(B.multiplyScalar(B.dot(P))).normalize(),U.crossVectors(F,P);let G=U.dot(m[W])<0?-1:1;u.setXYZW(W,N.x,N.y,N.z,G)}for(let W=0,P=D.length;W<P;++W){let I=D[W],G=I.start,ie=I.count;for(let se=G,ce=G+ie;se<ce;se+=3)k(e.getX(se+0)),k(e.getX(se+1)),k(e.getX(se+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,g=n.count;v<g;v++)n.setXYZ(v,0,0,0);let a=new q,o=new q,u=new q,h=new q,m=new q,d=new q,y=new q,b=new q;if(e)for(let v=0,g=e.count;v<g;v+=3){let w=e.getX(v+0),R=e.getX(v+1),x=e.getX(v+2);a.fromBufferAttribute(t,w),o.fromBufferAttribute(t,R),u.fromBufferAttribute(t,x),y.subVectors(u,o),b.subVectors(a,o),y.cross(b),h.fromBufferAttribute(n,w),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,x),h.add(y),m.add(y),d.add(y),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(R,m.x,m.y,m.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let v=0,g=t.count;v<g;v+=3)a.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),y.subVectors(u,o),b.subVectors(a,o),y.cross(b),n.setXYZ(v+0,y.x,y.y,y.z),n.setXYZ(v+1,y.x,y.y,y.z),n.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(h,m){let d=h.array,y=h.itemSize,b=h.normalized,v=new d.constructor(m.length*y),g=0,w=0;for(let R=0,x=m.length;R<x;R++){h.isInterleavedBufferAttribute?g=m[R]*h.data.stride+h.offset:g=m[R]*y;for(let T=0;T<y;T++)v[w++]=d[g++]}return new pi(v,y,b)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,a=this.attributes;for(let h in a){let m=a[h],d=e(m,n);t.setAttribute(h,d)}let o=this.morphAttributes;for(let h in o){let m=[],d=o[h];for(let y=0,b=d.length;y<b;y++){let v=d[y],g=e(v,n);m.push(g)}t.morphAttributes[h]=m}t.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let h=0,m=u.length;h<m;h++){let d=u[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let m=this.parameters;for(let d in m)m[d]!==void 0&&(e[d]=m[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let m in n){let d=n[m];e.data.attributes[m]=d.toJSON(e.data)}let a={},o=!1;for(let m in this.morphAttributes){let d=this.morphAttributes[m],y=[];for(let b=0,v=d.length;b<v;b++){let g=d[b];y.push(g.toJSON(e.data))}y.length>0&&(a[m]=y,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let d in a){let y=a[d];this.setAttribute(d,y.clone(t))}let o=e.morphAttributes;for(let d in o){let y=[],b=o[d];for(let v=0,g=b.length;v<g;v++)y.push(b[v].clone(t));this.morphAttributes[d]=y}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let d=0,y=u.length;d<y;d++){let b=u[d];this.addGroup(b.start,b.count,b.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kp=new Bt,Js=new Ga,gc=new Rn,Qp=new q,xc=new q,vc=new q,_c=new q,qf=new q,yc=new q,jp=new q,bc=new q,dt=class extends Si{constructor(e=new Jt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,o=n.morphAttributes.position,u=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let h=this.morphTargetInfluences;if(o&&h){yc.set(0,0,0);for(let m=0,d=o.length;m<d;m++){let y=h[m],b=o[m];y!==0&&(qf.fromBufferAttribute(b,e),u?yc.addScaledVector(qf,y):yc.addScaledVector(qf.sub(t),y))}t.add(yc)}return t}raycast(e,t){let n=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(o),Js.copy(e.ray).recast(e.near),!(gc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(gc,Qp)===null||Js.origin.distanceToSquared(Qp)>(e.far-e.near)**2))&&(Kp.copy(o).invert(),Js.copy(e.ray).applyMatrix4(Kp),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let a,o=this.geometry,u=this.material,h=o.index,m=o.attributes.position,d=o.attributes.uv,y=o.attributes.uv1,b=o.attributes.normal,v=o.groups,g=o.drawRange;if(h!==null)if(Array.isArray(u))for(let w=0,R=v.length;w<R;w++){let x=v[w],T=u[x.materialIndex],D=Math.max(x.start,g.start),N=Math.min(h.count,Math.min(x.start+x.count,g.start+g.count));for(let U=D,B=N;U<B;U+=3){let F=h.getX(U),k=h.getX(U+1),W=h.getX(U+2);a=Mc(this,T,e,n,d,y,b,F,k,W),a&&(a.faceIndex=Math.floor(U/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let w=Math.max(0,g.start),R=Math.min(h.count,g.start+g.count);for(let x=w,T=R;x<T;x+=3){let D=h.getX(x),N=h.getX(x+1),U=h.getX(x+2);a=Mc(this,u,e,n,d,y,b,D,N,U),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(m!==void 0)if(Array.isArray(u))for(let w=0,R=v.length;w<R;w++){let x=v[w],T=u[x.materialIndex],D=Math.max(x.start,g.start),N=Math.min(m.count,Math.min(x.start+x.count,g.start+g.count));for(let U=D,B=N;U<B;U+=3){let F=U,k=U+1,W=U+2;a=Mc(this,T,e,n,d,y,b,F,k,W),a&&(a.faceIndex=Math.floor(U/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let w=Math.max(0,g.start),R=Math.min(m.count,g.start+g.count);for(let x=w,T=R;x<T;x+=3){let D=x,N=x+1,U=x+2;a=Mc(this,u,e,n,d,y,b,D,N,U),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}};function Qg(s,e,t,n,a,o,u,h){let m;if(e.side===Di?m=n.intersectTriangle(u,o,a,!0,h):m=n.intersectTriangle(a,o,u,e.side===Jn,h),m===null)return null;bc.copy(h),bc.applyMatrix4(s.matrixWorld);let d=t.ray.origin.distanceTo(bc);return d<t.near||d>t.far?null:{distance:d,point:bc.clone(),object:s}}function Mc(s,e,t,n,a,o,u,h,m,d){s.getVertexPosition(h,xc),s.getVertexPosition(m,vc),s.getVertexPosition(d,_c);let y=Qg(s,e,t,n,xc,vc,_c,jp);if(y){let b=new q;Ms.getBarycoord(jp,xc,vc,_c,b),a&&(y.uv=Ms.getInterpolatedAttribute(a,h,m,d,b,new at)),o&&(y.uv1=Ms.getInterpolatedAttribute(o,h,m,d,b,new at)),u&&(y.normal=Ms.getInterpolatedAttribute(u,h,m,d,b,new q),y.normal.dot(n.direction)>0&&y.normal.multiplyScalar(-1));let v={a:h,b:m,c:d,normal:new q,materialIndex:0};Ms.getNormal(xc,vc,_c,v.normal),y.face=v,y.barycoord=b}return y}var Ts=class s extends Jt{constructor(e=1,t=1,n=1,a=1,o=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:o,depthSegments:u};let h=this;a=Math.floor(a),o=Math.floor(o),u=Math.floor(u);let m=[],d=[],y=[],b=[],v=0,g=0;w("z","y","x",-1,-1,n,t,e,u,o,0),w("z","y","x",1,-1,n,t,-e,u,o,1),w("x","z","y",1,1,e,n,t,a,u,2),w("x","z","y",1,-1,e,n,-t,a,u,3),w("x","y","z",1,-1,e,t,n,a,o,4),w("x","y","z",-1,-1,e,t,-n,a,o,5),this.setIndex(m),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(b,2));function w(R,x,T,D,N,U,B,F,k,W,P){let I=U/k,G=B/W,ie=U/2,se=B/2,ce=F/2,me=k+1,ue=W+1,Re=0,X=0,Ae=new q;for(let we=0;we<ue;we++){let st=we*G-se;for(let _t=0;_t<me;_t++){let $=_t*I-ie;Ae[R]=$*D,Ae[x]=st*N,Ae[T]=ce,d.push(Ae.x,Ae.y,Ae.z),Ae[R]=0,Ae[x]=0,Ae[T]=F>0?1:-1,y.push(Ae.x,Ae.y,Ae.z),b.push(_t/k),b.push(1-we/W),Re+=1}}for(let we=0;we<W;we++)for(let st=0;st<k;st++){let _t=v+st+me*we,$=v+st+me*(we+1),fe=v+(st+1)+me*(we+1),Se=v+(st+1)+me*we;m.push(_t,$,Se),m.push($,fe,Se),X+=6}h.addGroup(g,X,P),g+=X,v+=Re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ra(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let a=s[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Oi(s){let e={};for(let t=0;t<s.length;t++){let n=ra(s[t]);for(let a in n)e[a]=n[a]}return e}function jg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ah(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var im={clone:ra,merge:Oi},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hr=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new q,e0=new at,t0=new at,Li=class extends Hr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(Tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,n,a,o,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tf*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,o=-.5*a,u=this.view;if(this.view!==null&&this.view.enabled){let m=u.fullWidth,d=u.fullHeight;o+=u.offsetX*a/m,t-=u.offsetY*n/d,a*=u.width/m,n*=u.height/d}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Na=-90,Ua=1,Vc=class extends Si{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Li(Na,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Li(Na,Ua,e,t);o.layers=this.layers,this.add(o);let u=new Li(Na,Ua,e,t);u.layers=this.layers,this.add(u);let h=new Li(Na,Ua,e,t);h.layers=this.layers,this.add(h);let m=new Li(Na,Ua,e,t);m.layers=this.layers,this.add(m);let d=new Li(Na,Ua,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,o,u,h,m]=t;for(let d of t)this.remove(d);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,u,h,m,d,y]=this.children,b=e.getRenderTarget(),v=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,o),e.setRenderTarget(n,1,a),e.render(t,u),e.setRenderTarget(n,2,a),e.render(t,h),e.setRenderTarget(n,3,a),e.render(t,m),e.setRenderTarget(n,4,a),e.render(t,d),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,a),e.render(t,y),e.setRenderTarget(b,v,g),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Wr=class extends Vi{constructor(e=[],t=na,n,a,o,u,h,m,d,y){super(e,t,n,a,o,u,h,m,d,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Wr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ts(5,5,5),o=new Yi({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Di,blending:Ln});o.uniforms.tEquirect.value=t;let u=new dt(a,o),h=t.minFilter;return t.minFilter===Ls&&(t.minFilter=Qi),new Vc(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let o=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,n,a);e.setRenderTarget(o)}},wn=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,o=null,u=null,h=this._targetRay,m=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(let R of e.hand.values()){let x=t.getJointPose(R,n),T=this._getHandJoint(d,R);x!==null&&(T.matrix.fromArray(x.transform.matrix),T.matrix.decompose(T.position,T.rotation,T.scale),T.matrixWorldNeedsUpdate=!0,T.jointRadius=x.radius),T.visible=x!==null}let y=d.joints["index-finger-tip"],b=d.joints["thumb-tip"],v=y.position.distanceTo(b.position),g=.02,w=.005;d.inputState.pinching&&v>g+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=g-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(m.matrix.fromArray(o.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,o.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(o.linearVelocity)):m.hasLinearVelocity=!1,o.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(o.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&o!==null&&(a=o),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return h!==null&&(h.visible=a!==null),m!==null&&(m.visible=o!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wa=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xr=class extends Vi{constructor(e=null,t=1,n=1,a,o,u,h,m,d=Xi,y=Xi,b,v){super(null,u,h,m,d,y,a,o,b,v),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends pi{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fa=new Bt,i0=new Bt,Sc=[],n0=new Cn,nx=new Bt,Er=new dt,Cr=new Rn,qa=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fa),n0.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.union(n0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fa),Cr.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=n.length+1,u=e*o+1;for(let h=0;h<n.length;h++)n[h]=a[u+h]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,Fa),i0.multiplyMatrices(n,Fa),Er.matrixWorld=i0,Er.raycast(e,Sc);for(let u=0,h=Sc.length;u<h;u++){let m=Sc[u];m.instanceId=o,m.object=this,t.push(m)}Sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(a*this.count),a,this.count,Rl,vn));let o=this.morphTexture.source.data.data,u=0;for(let d=0;d<n.length;d++)u+=n[d];let h=this.geometry.morphTargetsRelative?1:1-u,m=a*e;o[m]=h,o.set(n,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xf=new q,sx=new q,ax=new Mt,Tn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Xf.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xf),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ax.getNormalMatrix(e),a=this.coplanarPoint(Xf).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Rn,rx=new at(.5,.5),Tc=new q,Xa=class{constructor(e=new Tn,t=new Tn,n=new Tn,a=new Tn,o=new Tn,u=new Tn){this.planes=[e,t,n,a,o,u]}set(e,t,n,a,o,u){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(a),h[4].copy(o),h[5].copy(u),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let a=this.planes,o=e.elements,u=o[0],h=o[1],m=o[2],d=o[3],y=o[4],b=o[5],v=o[6],g=o[7],w=o[8],R=o[9],x=o[10],T=o[11],D=o[12],N=o[13],U=o[14],B=o[15];if(a[0].setComponents(d-u,g-y,T-w,B-D).normalize(),a[1].setComponents(d+u,g+y,T+w,B+D).normalize(),a[2].setComponents(d+h,g+b,T+R,B+N).normalize(),a[3].setComponents(d-h,g-b,T-R,B-N).normalize(),n)a[4].setComponents(m,v,x,U).normalize(),a[5].setComponents(d-m,g-v,T-x,B-U).normalize();else if(a[4].setComponents(d-m,g-v,T-x,B-U).normalize(),t===mn)a[5].setComponents(d+m,g+v,T+x,B+U).normalize();else if(t===Ur)a[5].setComponents(m,v,x,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=rx.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(Tc.x=a.normal.x>0?e.max.x:e.min.x,Tc.y=a.normal.y>0?e.max.y:e.min.y,Tc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ya=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new q,Wc=new q,s0=new Bt,Rr=new Ga,Ac=new Rn,Yf=new q,a0=new q,qc=class extends Si{constructor(e=new Jt,t=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,o=t.count;a<o;a++)Hc.fromBufferAttribute(t,a-1),Wc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=Hc.distanceTo(Wc);e.setAttribute("lineDistance",new bt(n,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,u=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(a),Ac.radius+=o,e.ray.intersectsSphere(Ac)===!1)return;s0.copy(a).invert(),Rr.copy(e.ray).applyMatrix4(s0);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,d=this.isLineSegments?2:1,y=n.index,v=n.attributes.position;if(y!==null){let g=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let R=g,x=w-1;R<x;R+=d){let T=y.getX(R),D=y.getX(R+1),N=wc(this,e,Rr,m,T,D,R);N&&t.push(N)}if(this.isLineLoop){let R=y.getX(w-1),x=y.getX(g),T=wc(this,e,Rr,m,R,x,w-1);T&&t.push(T)}}else{let g=Math.max(0,u.start),w=Math.min(v.count,u.start+u.count);for(let R=g,x=w-1;R<x;R+=d){let T=wc(this,e,Rr,m,R,R+1,R);T&&t.push(T)}if(this.isLineLoop){let R=wc(this,e,Rr,m,w-1,g,w-1);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function wc(s,e,t,n,a,o,u){let h=s.geometry.attributes.position;if(Hc.fromBufferAttribute(h,a),Wc.fromBufferAttribute(h,o),t.distanceSqToSegment(Hc,Wc,Yf,a0)>n)return;Yf.applyMatrix4(s.matrixWorld);let d=e.ray.origin.distanceTo(Yf);if(!(d<e.near||d>e.far))return{distance:d,point:a0.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}var r0=new q,o0=new q,Zr=class extends qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,o=t.count;a<o;a+=2)r0.fromBufferAttribute(t,a),o0.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+r0.distanceTo(o0);e.setAttribute("lineDistance",new bt(n,1))}else vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xc=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c0=new Bt,sh=new Ga,Ec=new Rn,Cc=new q,Jr=class extends Si{constructor(e=new Jt,t=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,u=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(a),Ec.radius+=o,e.ray.intersectsSphere(Ec)===!1)return;c0.copy(a).invert(),sh.copy(e.ray).applyMatrix4(c0);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,d=n.index,b=n.attributes.position;if(d!==null){let v=Math.max(0,u.start),g=Math.min(d.count,u.start+u.count);for(let w=v,R=g;w<R;w++){let x=d.getX(w);Cc.fromBufferAttribute(b,x),l0(Cc,x,m,a,e,t,this)}}else{let v=Math.max(0,u.start),g=Math.min(b.count,u.start+u.count);for(let w=v,R=g;w<R;w++)Cc.fromBufferAttribute(b,w),l0(Cc,w,m,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function l0(s,e,t,n,a,o,u){let h=sh.distanceSqToPoint(s);if(h<t){let m=new q;sh.closestPointToPoint(s,m),m.applyMatrix4(n);let d=a.ray.origin.distanceTo(m);if(d<a.near||d>a.far)return;o.push({distance:d,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}var jn=class extends Vi{constructor(e,t,n,a,o,u,h,m,d){super(e,t,n,a,o,u,h,m,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Vi{constructor(e,t,n=Ds,a,o,u,h=Xi,m=Xi,d,y=za,b=1){if(y!==za&&y!==$a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let v={width:e,height:t,depth:b};super(v,a,o,u,h,m,y,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends Vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qr=class s extends Jt{constructor(e=1,t=1,n=4,a=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:a,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),a=Math.max(3,Math.floor(a)),o=Math.max(1,Math.floor(o));let u=[],h=[],m=[],d=[],y=t/2,b=Math.PI/2*e,v=t,g=2*b+v,w=n*2+o,R=a+1,x=new q,T=new q;for(let D=0;D<=w;D++){let N=0,U=0,B=0,F=0;if(D<=n){let P=D/n,I=P*Math.PI/2;U=-y-e*Math.cos(I),B=e*Math.sin(I),F=-e*Math.cos(I),N=P*b}else if(D<=n+o){let P=(D-n)/o;U=-y+P*t,B=e,F=0,N=b+P*v}else{let P=(D-n-o)/n,I=P*Math.PI/2;U=y+e*Math.sin(I),B=e*Math.cos(I),F=e*Math.sin(I),N=b+v+P*b}let k=Math.max(0,Math.min(1,N/g)),W=0;D===0?W=.5/a:D===w&&(W=-.5/a);for(let P=0;P<=a;P++){let I=P/a,G=I*Math.PI*2,ie=Math.sin(G),se=Math.cos(G);T.x=-B*se,T.y=U,T.z=B*ie,h.push(T.x,T.y,T.z),x.set(-B*se,F,B*ie),x.normalize(),m.push(x.x,x.y,x.z),d.push(I+W,k)}if(D>0){let P=(D-1)*R;for(let I=0;I<a;I++){let G=P+I,ie=P+I+1,se=D*R+I,ce=D*R+I+1;u.push(G,ie,se),u.push(ie,ce,se)}}}this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},jr=class s extends Jt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let o=[],u=[],h=[],m=[],d=new q,y=new at;u.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let b=0,v=3;b<=t;b++,v+=3){let g=n+b/t*a;d.x=e*Math.cos(g),d.y=e*Math.sin(g),u.push(d.x,d.y,d.z),h.push(0,0,1),y.x=(u[v]/e+1)/2,y.y=(u[v+1]/e+1)/2,m.push(y.x,y.y)}for(let b=1;b<=t;b++)o.push(b,b+1,0);this.setIndex(o),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ea=class s extends Jt{constructor(e=1,t=1,n=1,a=32,o=1,u=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:o,openEnded:u,thetaStart:h,thetaLength:m};let d=this;a=Math.floor(a),o=Math.floor(o);let y=[],b=[],v=[],g=[],w=0,R=[],x=n/2,T=0;D(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(y),this.setAttribute("position",new bt(b,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2));function D(){let U=new q,B=new q,F=0,k=(t-e)/n;for(let W=0;W<=o;W++){let P=[],I=W/o,G=I*(t-e)+e;for(let ie=0;ie<=a;ie++){let se=ie/a,ce=se*m+h,me=Math.sin(ce),ue=Math.cos(ce);B.x=G*me,B.y=-I*n+x,B.z=G*ue,b.push(B.x,B.y,B.z),U.set(me,k,ue).normalize(),v.push(U.x,U.y,U.z),g.push(se,1-I),P.push(w++)}R.push(P)}for(let W=0;W<a;W++)for(let P=0;P<o;P++){let I=R[P][W],G=R[P+1][W],ie=R[P+1][W+1],se=R[P][W+1];(e>0||P!==0)&&(y.push(I,G,se),F+=3),(t>0||P!==o-1)&&(y.push(G,ie,se),F+=3)}d.addGroup(T,F,0),T+=F}function N(U){let B=w,F=new at,k=new q,W=0,P=U===!0?e:t,I=U===!0?1:-1;for(let ie=1;ie<=a;ie++)b.push(0,x*I,0),v.push(0,I,0),g.push(.5,.5),w++;let G=w;for(let ie=0;ie<=a;ie++){let ce=ie/a*m+h,me=Math.cos(ce),ue=Math.sin(ce);k.x=P*ue,k.y=x*I,k.z=P*me,b.push(k.x,k.y,k.z),v.push(0,I,0),F.x=me*.5+.5,F.y=ue*.5*I+.5,g.push(F.x,F.y),w++}for(let ie=0;ie<a;ie++){let se=B+ie,ce=G+ie;U===!0?y.push(ce,ce+1,se):y.push(ce+1,ce,se),W+=3}d.addGroup(T,W,U===!0?1:2),T+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},As=class s extends ea{constructor(e=1,t=1,n=32,a=1,o=!1,u=0,h=Math.PI*2){super(0,e,t,n,a,o,u,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:o,thetaStart:u,thetaLength:h}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yc=class s extends Jt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let o=[],u=[];h(a),d(n),y(),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(o.slice(),3)),this.setAttribute("uv",new bt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function h(D){let N=new q,U=new q,B=new q;for(let F=0;F<t.length;F+=3)g(t[F+0],N),g(t[F+1],U),g(t[F+2],B),m(N,U,B,D)}function m(D,N,U,B){let F=B+1,k=[];for(let W=0;W<=F;W++){k[W]=[];let P=D.clone().lerp(U,W/F),I=N.clone().lerp(U,W/F),G=F-W;for(let ie=0;ie<=G;ie++)ie===0&&W===F?k[W][ie]=P:k[W][ie]=P.clone().lerp(I,ie/G)}for(let W=0;W<F;W++)for(let P=0;P<2*(F-W)-1;P++){let I=Math.floor(P/2);P%2===0?(v(k[W][I+1]),v(k[W+1][I]),v(k[W][I])):(v(k[W][I+1]),v(k[W+1][I+1]),v(k[W+1][I]))}}function d(D){let N=new q;for(let U=0;U<o.length;U+=3)N.x=o[U+0],N.y=o[U+1],N.z=o[U+2],N.normalize().multiplyScalar(D),o[U+0]=N.x,o[U+1]=N.y,o[U+2]=N.z}function y(){let D=new q;for(let N=0;N<o.length;N+=3){D.x=o[N+0],D.y=o[N+1],D.z=o[N+2];let U=x(D)/2/Math.PI+.5,B=T(D)/Math.PI+.5;u.push(U,1-B)}w(),b()}function b(){for(let D=0;D<u.length;D+=6){let N=u[D+0],U=u[D+2],B=u[D+4],F=Math.max(N,U,B),k=Math.min(N,U,B);F>.9&&k<.1&&(N<.2&&(u[D+0]+=1),U<.2&&(u[D+2]+=1),B<.2&&(u[D+4]+=1))}}function v(D){o.push(D.x,D.y,D.z)}function g(D,N){let U=D*3;N.x=e[U+0],N.y=e[U+1],N.z=e[U+2]}function w(){let D=new q,N=new q,U=new q,B=new q,F=new at,k=new at,W=new at;for(let P=0,I=0;P<o.length;P+=9,I+=6){D.set(o[P+0],o[P+1],o[P+2]),N.set(o[P+3],o[P+4],o[P+5]),U.set(o[P+6],o[P+7],o[P+8]),F.set(u[I+0],u[I+1]),k.set(u[I+2],u[I+3]),W.set(u[I+4],u[I+5]),B.copy(D).add(N).add(U).divideScalar(3);let G=x(B);R(F,I+0,D,G),R(k,I+2,N,G),R(W,I+4,U,G)}}function R(D,N,U,B){B<0&&D.x===1&&(u[N]=D.x-1),U.x===0&&U.z===0&&(u[N]=B/2/Math.PI+.5)}function x(D){return Math.atan2(D.z,-D.x)}function T(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),o=0;t.push(0);for(let u=1;u<=e;u++)n=this.getPoint(u/e),o+=n.distanceTo(a),t.push(o),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,o=n.length,u;t?u=t:u=e*n[o-1];let h=0,m=o-1,d;for(;h<=m;)if(a=Math.floor(h+(m-h)/2),d=n[a]-u,d<0)h=a+1;else if(d>0)m=a-1;else{m=a;break}if(a=m,n[a]===u)return a/(o-1);let y=n[a],v=n[a+1]-y,g=(u-y)/v;return(a+g)/(o-1)}getTangent(e,t){let a=e-1e-4,o=e+1e-4;a<0&&(a=0),o>1&&(o=1);let u=this.getPoint(a),h=this.getPoint(o),m=t||(u.isVector2?new at:new q);return m.copy(h).sub(u).normalize(),m}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,a=[],o=[],u=[],h=new q,m=new Bt;for(let g=0;g<=e;g++){let w=g/e;a[g]=this.getTangentAt(w,new q)}o[0]=new q,u[0]=new q;let d=Number.MAX_VALUE,y=Math.abs(a[0].x),b=Math.abs(a[0].y),v=Math.abs(a[0].z);y<=d&&(d=y,n.set(1,0,0)),b<=d&&(d=b,n.set(0,1,0)),v<=d&&n.set(0,0,1),h.crossVectors(a[0],n).normalize(),o[0].crossVectors(a[0],h),u[0].crossVectors(a[0],o[0]);for(let g=1;g<=e;g++){if(o[g]=o[g-1].clone(),u[g]=u[g-1].clone(),h.crossVectors(a[g-1],a[g]),h.length()>Number.EPSILON){h.normalize();let w=Math.acos(Pt(a[g-1].dot(a[g]),-1,1));o[g].applyMatrix4(m.makeRotationAxis(h,w))}u[g].crossVectors(a[g],o[g])}if(t===!0){let g=Math.acos(Pt(o[0].dot(o[e]),-1,1));g/=e,a[0].dot(h.crossVectors(o[0],o[e]))>0&&(g=-g);for(let w=1;w<=e;w++)o[w].applyMatrix4(m.makeRotationAxis(a[w],g*w)),u[w].crossVectors(a[w],o[w])}return{tangents:a,normals:o,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},eo=class extends an{constructor(e=0,t=0,n=1,a=1,o=0,u=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=o,this.aEndAngle=u,this.aClockwise=h,this.aRotation=m}getPoint(e,t=new at){let n=t,a=Math.PI*2,o=this.aEndAngle-this.aStartAngle,u=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=a;for(;o>a;)o-=a;o<Number.EPSILON&&(u?o=0:o=a),this.aClockwise===!0&&!u&&(o===a?o=-a:o=o-a);let h=this.aStartAngle+e*o,m=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let y=Math.cos(this.aRotation),b=Math.sin(this.aRotation),v=m-this.aX,g=d-this.aY;m=v*y-g*b+this.aX,d=v*b+g*y+this.aY}return n.set(m,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends eo{constructor(e,t,n,a,o,u){super(e,t,n,n,a,o,u),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let s=0,e=0,t=0,n=0;function a(o,u,h,m){s=o,e=h,t=-3*o+3*u-2*h-m,n=2*o-2*u+h+m}return{initCatmullRom:function(o,u,h,m,d){a(u,h,d*(h-o),d*(m-u))},initNonuniformCatmullRom:function(o,u,h,m,d,y,b){let v=(u-o)/d-(h-o)/(d+y)+(h-u)/y,g=(h-u)/y-(m-u)/(y+b)+(m-h)/b;v*=y,g*=y,a(u,h,v,g)},calc:function(o){let u=o*o,h=u*o;return s+e*o+t*u+n*h}}}var Rc=new q,Zf=new wh,Jf=new wh,$f=new wh,es=class extends an{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new q){let n=t,a=this.points,o=a.length,u=(o-(this.closed?0:1))*e,h=Math.floor(u),m=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:m===0&&h===o-1&&(h=o-2,m=1);let d,y;this.closed||h>0?d=a[(h-1)%o]:(Rc.subVectors(a[0],a[1]).add(a[0]),d=Rc);let b=a[h%o],v=a[(h+1)%o];if(this.closed||h+2<o?y=a[(h+2)%o]:(Rc.subVectors(a[o-1],a[o-2]).add(a[o-1]),y=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,w=Math.pow(d.distanceToSquared(b),g),R=Math.pow(b.distanceToSquared(v),g),x=Math.pow(v.distanceToSquared(y),g);R<1e-4&&(R=1),w<1e-4&&(w=R),x<1e-4&&(x=R),Zf.initNonuniformCatmullRom(d.x,b.x,v.x,y.x,w,R,x),Jf.initNonuniformCatmullRom(d.y,b.y,v.y,y.y,w,R,x),$f.initNonuniformCatmullRom(d.z,b.z,v.z,y.z,w,R,x)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(d.x,b.x,v.x,y.x,this.tension),Jf.initCatmullRom(d.y,b.y,v.y,y.y,this.tension),$f.initCatmullRom(d.z,b.z,v.z,y.z,this.tension));return n.set(Zf.calc(m),Jf.calc(m),$f.calc(m)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new q().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u0(s,e,t,n,a){let o=(n-e)*.5,u=(a-t)*.5,h=s*s,m=s*h;return(2*t-2*n+o+u)*m+(-3*t+3*n-2*o-u)*h+o*s+t}function ox(s,e){let t=1-s;return t*t*e}function cx(s,e){return 2*(1-s)*s*e}function lx(s,e){return s*s*e}function Pr(s,e,t,n){return ox(s,e)+cx(s,t)+lx(s,n)}function ux(s,e){let t=1-s;return t*t*t*e}function fx(s,e){let t=1-s;return 3*t*t*s*e}function hx(s,e){return 3*(1-s)*s*s*e}function dx(s,e){return s*s*s*e}function Lr(s,e,t,n,a){return ux(s,e)+fx(s,t)+hx(s,n)+dx(s,a)}var Jc=class extends an{constructor(e=new at,t=new at,n=new at,a=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new at){let n=t,a=this.v0,o=this.v1,u=this.v2,h=this.v3;return n.set(Lr(e,a.x,o.x,u.x,h.x),Lr(e,a.y,o.y,u.y,h.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends an{constructor(e=new q,t=new q,n=new q,a=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new q){let n=t,a=this.v0,o=this.v1,u=this.v2,h=this.v3;return n.set(Lr(e,a.x,o.x,u.x,h.x),Lr(e,a.y,o.y,u.y,h.y),Lr(e,a.z,o.z,u.z,h.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends an{constructor(e=new at,t=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new at){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new at){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends an{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends an{constructor(e=new at,t=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new at){let n=t,a=this.v0,o=this.v1,u=this.v2;return n.set(Pr(e,a.x,o.x,u.x),Pr(e,a.y,o.y,u.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends an{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,a=this.v0,o=this.v1,u=this.v2;return n.set(Pr(e,a.x,o.x,u.x),Pr(e,a.y,o.y,u.y),Pr(e,a.z,o.z,u.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new at){let n=t,a=this.points,o=(a.length-1)*e,u=Math.floor(o),h=o-u,m=a[u===0?u:u-1],d=a[u],y=a[u>a.length-2?a.length-1:u+1],b=a[u>a.length-3?a.length-1:u+2];return n.set(u0(h,m.x,d.x,y.x,b.x),u0(h,m.y,d.y,y.y,b.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new at().fromArray(a))}return this}},px=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:es,CubicBezierCurve:Jc,CubicBezierCurve3:$c,EllipseCurve:eo,LineCurve:Kc,LineCurve3:Qc,QuadraticBezierCurve:jc,QuadraticBezierCurve3:to,SplineCurve:el});var io=class s extends Yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var rn=class s extends Jt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let o=e/2,u=t/2,h=Math.floor(n),m=Math.floor(a),d=h+1,y=m+1,b=e/h,v=t/m,g=[],w=[],R=[],x=[];for(let T=0;T<y;T++){let D=T*v-u;for(let N=0;N<d;N++){let U=N*b-o;w.push(U,-D,0),R.push(0,0,1),x.push(N/h),x.push(1-T/m)}}for(let T=0;T<m;T++)for(let D=0;D<h;D++){let N=D+d*T,U=D+d*(T+1),B=D+1+d*(T+1),F=D+1+d*T;g.push(N,U,F),g.push(U,B,F)}this.setIndex(g),this.setAttribute("position",new bt(w,3)),this.setAttribute("normal",new bt(R,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class s extends Jt{constructor(e=1,t=32,n=16,a=0,o=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:o,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let m=Math.min(u+h,Math.PI),d=0,y=[],b=new q,v=new q,g=[],w=[],R=[],x=[];for(let T=0;T<=n;T++){let D=[],N=T/n,U=0;T===0&&u===0?U=.5/t:T===n&&m===Math.PI&&(U=-.5/t);for(let B=0;B<=t;B++){let F=B/t;b.x=-e*Math.cos(a+F*o)*Math.sin(u+N*h),b.y=e*Math.cos(u+N*h),b.z=e*Math.sin(a+F*o)*Math.sin(u+N*h),w.push(b.x,b.y,b.z),v.copy(b).normalize(),R.push(v.x,v.y,v.z),x.push(F+U,1-N),D.push(d++)}y.push(D)}for(let T=0;T<n;T++)for(let D=0;D<t;D++){let N=y[T][D+1],U=y[T][D],B=y[T+1][D],F=y[T+1][D+1];(T!==0||u>0)&&g.push(N,U,F),(T!==n-1||m<Math.PI)&&g.push(U,B,F)}this.setIndex(g),this.setAttribute("position",new bt(w,3)),this.setAttribute("normal",new bt(R,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ta=class s extends Jt{constructor(e=1,t=.4,n=12,a=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:o},n=Math.floor(n),a=Math.floor(a);let u=[],h=[],m=[],d=[],y=new q,b=new q,v=new q;for(let g=0;g<=n;g++)for(let w=0;w<=a;w++){let R=w/a*o,x=g/n*Math.PI*2;b.x=(e+t*Math.cos(x))*Math.cos(R),b.y=(e+t*Math.cos(x))*Math.sin(R),b.z=t*Math.sin(x),h.push(b.x,b.y,b.z),y.x=e*Math.cos(R),y.y=e*Math.sin(R),v.subVectors(b,y).normalize(),m.push(v.x,v.y,v.z),d.push(w/a),d.push(g/n)}for(let g=1;g<=n;g++)for(let w=1;w<=a;w++){let R=(a+1)*g+w-1,x=(a+1)*(g-1)+w-1,T=(a+1)*(g-1)+w,D=(a+1)*g+w;u.push(R,x,D),u.push(x,T,D)}this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var no=class s extends Jt{constructor(e=new to(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,a=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:o};let u=e.computeFrenetFrames(t,o);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;let h=new q,m=new q,d=new at,y=new q,b=[],v=[],g=[],w=[];R(),this.setIndex(w),this.setAttribute("position",new bt(b,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2));function R(){for(let N=0;N<t;N++)x(N);x(o===!1?t:0),D(),T()}function x(N){y=e.getPointAt(N/t,y);let U=u.normals[N],B=u.binormals[N];for(let F=0;F<=a;F++){let k=F/a*Math.PI*2,W=Math.sin(k),P=-Math.cos(k);m.x=P*U.x+W*B.x,m.y=P*U.y+W*B.y,m.z=P*U.z+W*B.z,m.normalize(),v.push(m.x,m.y,m.z),h.x=y.x+n*m.x,h.y=y.y+n*m.y,h.z=y.z+n*m.z,b.push(h.x,h.y,h.z)}}function T(){for(let N=1;N<=t;N++)for(let U=1;U<=a;U++){let B=(a+1)*(N-1)+(U-1),F=(a+1)*N+(U-1),k=(a+1)*N+U,W=(a+1)*(N-1)+U;w.push(B,F,W),w.push(F,k,W)}}function D(){for(let N=0;N<=t;N++)for(let U=0;U<=a;U++)d.x=N/t,d.y=U/a,g.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new px[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ui=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Es=class extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ia=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],o=t[n-1];i:{e:{let u;t:{n:if(!(e<a)){for(let h=n+2;;){if(a===void 0){if(e<o)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=a,a=t[++n],e<a)break e}u=t.length;break t}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let m=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===m)break;if(a=o,o=t[--n-1],e>=o)break e}u=n,n=0;break t}break i}for(;n<u;){let h=n+u>>>1;e<t[h]?u=h:n=h+1}if(a=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,a)}return this.interpolate_(n,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,o=e*a;for(let u=0;u!==a;++u)t[u]=n[o+u];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends ia{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(e,t,n){let a=this.parameterPositions,o=e-2,u=e+1,h=a[o],m=a[u];if(h===void 0)switch(this.getSettings_().endingStart){case eh:o=e,h=2*t-n;break;case th:o=a.length-2,h=t+a[o]-a[o+1];break;default:o=e,h=n}if(m===void 0)switch(this.getSettings_().endingEnd){case eh:u=e,m=2*n-t;break;case th:u=1,m=n+a[1]-a[0];break;default:u=e-1,m=t}let d=(n-t)*.5,y=this.valueSize;this._weightPrev=d/(t-h),this._weightNext=d/(m-n),this._offsetPrev=o*y,this._offsetNext=u*y}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=e*h,d=m-h,y=this._offsetPrev,b=this._offsetNext,v=this._weightPrev,g=this._weightNext,w=(n-t)/(a-t),R=w*w,x=R*w,T=-v*x+2*v*R-v*w,D=(1+v)*x+(-1.5-2*v)*R+(-.5+v)*w+1,N=(-1-g)*x+(1.5+g)*R+.5*w,U=g*x-g*R;for(let B=0;B!==h;++B)o[B]=T*u[y+B]+D*u[d+B]+N*u[m+B]+U*u[b+B];return o}},sl=class extends ia{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=e*h,d=m-h,y=(n-t)/(a-t),b=1-y;for(let v=0;v!==h;++v)o[v]=u[d+v]*b+u[m+v]*y;return o}},al=class extends ia{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},ji=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){let n=this.times,a=n.length,o=0,u=a-1;for(;o!==a&&n[o]<e;)++o;for(;u!==-1&&n[u]>t;)--u;if(++u,o!==0||u!==a){o>=u&&(u=Math.max(u,1),o=u-1);let h=this.getValueSize();this.times=n.slice(o,u),this.values=this.values.slice(o*h,u*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,o=n.length;o===0&&(Lt("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let h=0;h!==o;h++){let m=n[h];if(typeof m=="number"&&isNaN(m)){Lt("KeyframeTrack: Time is not a valid number.",this,h,m),e=!1;break}if(u!==null&&u>m){Lt("KeyframeTrack: Out of order keys.",this,h,m,u),e=!1;break}u=m}if(a!==void 0&&mx(a))for(let h=0,m=a.length;h!==m;++h){let d=a[h];if(isNaN(d)){Lt("KeyframeTrack: Value is not a valid number.",this,h,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Pc,o=e.length-1,u=1;for(let h=1;h<o;++h){let m=!1,d=e[h],y=e[h+1];if(d!==y&&(h!==1||d!==e[0]))if(a)m=!0;else{let b=h*n,v=b-n,g=b+n;for(let w=0;w!==n;++w){let R=t[b+w];if(R!==t[v+w]||R!==t[g+w]){m=!0;break}}}if(m){if(h!==u){e[u]=e[h];let b=h*n,v=u*n;for(let g=0;g!==n;++g)t[v+g]=t[b+g]}++u}}if(o>0){e[u]=e[o];for(let h=o*n,m=u*n,d=0;d!==n;++d)t[m+d]=t[h+d];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Fc;var Cs=class extends ji{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Dr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends ji{constructor(e,t,n,a){super(e,t,n,a)}};rl.prototype.ValueTypeName="color";var ol=class extends ji{constructor(e,t,n,a){super(e,t,n,a)}};ol.prototype.ValueTypeName="number";var cl=class extends ia{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=(n-t)/(a-t),d=e*h;for(let y=d+h;d!==y;d+=4)Qn.slerpFlat(o,0,u,d-h,u,d,m);return o}},so=class extends ji{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ji{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Dr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ji{constructor(e,t,n,a){super(e,t,n,a)}};ll.prototype.ValueTypeName="vector";var ul=class{constructor(e,t,n){let a=this,o=!1,u=0,h=0,m,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(y){h++,o===!1&&a.onStart!==void 0&&a.onStart(y,u,h),o=!0},this.itemEnd=function(y){u++,a.onProgress!==void 0&&a.onProgress(y,u,h),u===h&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(y){a.onError!==void 0&&a.onError(y)},this.resolveURL=function(y){return m?m(y):y},this.setURLModifier=function(y){return m=y,this},this.addHandler=function(y,b){return d.push(y,b),this},this.removeHandler=function(y){let b=d.indexOf(y);return b!==-1&&d.splice(b,2),this},this.getHandler=function(y){for(let b=0,v=d.length;b<v;b+=2){let g=d[b],w=d[b+1];if(g.global&&(g.lastIndex=0),g.test(y))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new ul,fl=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,o){n.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Si{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Kf=new Bt,f0=new q,h0=new q,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;f0.setFromMatrixPosition(e.matrixWorld),t.position.copy(f0),h0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h0),t.updateMatrixWorld(),Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var d0=new Bt,Ir=new q,Qf=new q,ah=class extends hl{constructor(){super(new Li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,a=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),Qf.copy(n.position),Qf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qf),n.updateMatrixWorld(),a.makeTranslation(-Ir.x,-Ir.y,-Ir.z),d0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d0,n.coordinateSystem,n.reversedDepth)}},Is=class extends ao{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ro=class extends Hr{constructor(e=-1,t=1,n=1,a=-1,o=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=o,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,o,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=n-e,u=n+e,h=a+t,m=a-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,u=o+d*this.view.width,h-=y*this.view.offsetY,m=h-y*this.view.height}this.projectionMatrix.makeOrthographic(o,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends hl{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dl=class extends Li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Eh="\\[\\]\\.:\\/",gx=new RegExp("["+Eh+"]","g"),Ch="[^"+Eh+"]",xx="[^"+Eh.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Ch),_x=/(WCOD+)?/.source.replace("WCOD",xx),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Mx=new RegExp("^"+vx+_x+yx+bx+"$"),Sx=["material","materials","bones","map"],oh=class{constructor(e,t,n){let a=n||ii.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=n.length;a!==o;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ii=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=Mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=n.nodeName.substring(a+1);Sx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let u=0;u<o.length;u++){let h=o[u];if(h.name===t||h.uuid===t)return h;let m=n(h.children);if(m)return m}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,o=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let y=0;y<e.length;y++)if(e[y].name===d){d=y;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let u=e[a];if(u===void 0){let d=t.nodeName;Lt("PropertyBinding: Trying to update property for track: "+d+"."+a+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}m=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=o}else u.fromArray!==void 0&&u.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(m=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=a;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ii.Composite=oh;ii.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ii.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ii.prototype.GetterByBindingType=[ii.prototype._getValue_direct,ii.prototype._getValue_array,ii.prototype._getValue_arrayElement,ii.prototype._getValue_toArray];ii.prototype.SetterByBindingTypeAndVersioning=[[ii.prototype._setValue_direct,ii.prototype._setValue_direct_setNeedsUpdate,ii.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_array,ii.prototype._setValue_array_setNeedsUpdate,ii.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_arrayElement,ii.prototype._setValue_arrayElement_setNeedsUpdate,ii.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_fromArray,ii.prototype._setValue_fromArray_setNeedsUpdate,ii.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);function Rh(s,e,t,n){let a=Tx(n);switch(t){case vh:return s*e;case Rl:return s*e/a.components*a.byteLength;case Il:return s*e/a.components*a.byteLength;case Pl:return s*e*2/a.components*a.byteLength;case Ll:return s*e*2/a.components*a.byteLength;case _h:return s*e*3/a.components*a.byteLength;case on:return s*e*4/a.components*a.byteLength;case Dl:return s*e*4/a.components*a.byteLength;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ho:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Ol:return Math.max(s,16)*Math.max(e,8)/4;case Nl:case Fl:return Math.max(s,8)*Math.max(e,8)/2;case zl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tu:case iu:case nu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case su:case au:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ru:case ou:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(s){switch(s){case xn:case ph:return{byteLength:1,components:1};case Za:case mh:case aa:return{byteLength:2,components:1};case El:case Cl:return{byteLength:2,components:4};case Ds:case wl:case vn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window!="undefined"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wm(){let s=null,e=!1,t=null,n=null;function a(o,u){t(o,u),n=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function wx(s){let e=new WeakMap;function t(h,m){let d=h.array,y=h.usage,b=d.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,d,y),h.onUploadCallback();let g;if(d instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array!="undefined"&&d instanceof Float16Array)g=s.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=s.SHORT;else if(d instanceof Uint32Array)g=s.UNSIGNED_INT;else if(d instanceof Int32Array)g=s.INT;else if(d instanceof Int8Array)g=s.BYTE;else if(d instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:b}}function n(h,m,d){let y=m.array,b=m.updateRanges;if(s.bindBuffer(d,h),b.length===0)s.bufferSubData(d,0,y);else{b.sort((g,w)=>g.start-w.start);let v=0;for(let g=1;g<b.length;g++){let w=b[v],R=b[g];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++v,b[v]=R)}b.length=v+1;for(let g=0,w=b.length;g<w;g++){let R=b[g];s.bufferSubData(d,R.start*y.BYTES_PER_ELEMENT,y,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=e.get(h);if(d===void 0)e.set(h,t(h,m));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,m),d.version=h.version}}return{get:a,remove:o,update:u}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,Kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n2="gl_FragColor = linearToOutputTexel( gl_FragColor );",s2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p2=`#ifdef USE_GRADIENTMAP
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
}`,m2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v2=`uniform bool receiveShadow;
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
#endif`,_2=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,y2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T2=`PhysicalMaterial material;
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
#endif`,A2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,w2=`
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
#endif`,E2=`#if defined( RE_IndirectDiffuse )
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
#endif`,C2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F2=`#if defined( USE_POINTS_UV )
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
#endif`,O2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`#ifdef USE_MORPHTARGETS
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
#endif`,H2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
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
#endif`,$2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,l3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f3=`float getShadowMask() {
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
}`,h3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d3=`#ifdef USE_SKINNING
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
#endif`,p3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m3=`#ifdef USE_SKINNING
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
#endif`,g3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y3=`#ifdef USE_TRANSMISSION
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
#endif`,b3=`#ifdef USE_TRANSMISSION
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E3=`uniform sampler2D t2D;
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`#include <common>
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
}`,D3=`#if DEPTH_PACKING == 3200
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
}`,N3=`#define DISTANCE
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
}`,U3=`#define DISTANCE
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
}`,F3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z3=`uniform float scale;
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
}`,B3=`uniform vec3 diffuse;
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
}`,k3=`#include <common>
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
}`,V3=`uniform vec3 diffuse;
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
}`,G3=`#define LAMBERT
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
}`,H3=`#define LAMBERT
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
}`,W3=`#define MATCAP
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
}`,q3=`#define MATCAP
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
}`,X3=`#define NORMAL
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
}`,Y3=`#define NORMAL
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
}`,Z3=`#define PHONG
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
}`,J3=`#define PHONG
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
}`,$3=`#define STANDARD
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
}`,K3=`#define STANDARD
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
}`,Q3=`#define TOON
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
}`,j3=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Ex,alphahash_pars_fragment:Cx,alphamap_fragment:Rx,alphamap_pars_fragment:Ix,alphatest_fragment:Px,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:Nx,batching_pars_vertex:Ux,batching_vertex:Fx,begin_vertex:Ox,beginnormal_vertex:zx,bsdfs:Bx,iridescence_fragment:kx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:qx,color_fragment:Xx,color_pars_fragment:Yx,color_pars_vertex:Zx,color_vertex:Jx,common:$x,cube_uv_reflection_fragment:Kx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:jx,displacementmap_vertex:e2,emissivemap_fragment:t2,emissivemap_pars_fragment:i2,colorspace_fragment:n2,colorspace_pars_fragment:s2,envmap_fragment:a2,envmap_common_pars_fragment:r2,envmap_pars_fragment:o2,envmap_pars_vertex:c2,envmap_physical_pars_fragment:_2,envmap_vertex:l2,fog_vertex:u2,fog_pars_vertex:f2,fog_fragment:h2,fog_pars_fragment:d2,gradientmap_pars_fragment:p2,lightmap_pars_fragment:m2,lights_lambert_fragment:g2,lights_lambert_pars_fragment:x2,lights_pars_begin:v2,lights_toon_fragment:y2,lights_toon_pars_fragment:b2,lights_phong_fragment:M2,lights_phong_pars_fragment:S2,lights_physical_fragment:T2,lights_physical_pars_fragment:A2,lights_fragment_begin:w2,lights_fragment_maps:E2,lights_fragment_end:C2,logdepthbuf_fragment:R2,logdepthbuf_pars_fragment:I2,logdepthbuf_pars_vertex:P2,logdepthbuf_vertex:L2,map_fragment:D2,map_pars_fragment:N2,map_particle_fragment:U2,map_particle_pars_fragment:F2,metalnessmap_fragment:O2,metalnessmap_pars_fragment:z2,morphinstance_vertex:B2,morphcolor_vertex:k2,morphnormal_vertex:V2,morphtarget_pars_vertex:G2,morphtarget_vertex:H2,normal_fragment_begin:W2,normal_fragment_maps:q2,normal_pars_fragment:X2,normal_pars_vertex:Y2,normal_vertex:Z2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:$2,clearcoat_normal_fragment_maps:K2,clearcoat_pars_fragment:Q2,iridescence_pars_fragment:j2,opaque_fragment:e3,packing:t3,premultiplied_alpha_fragment:i3,project_vertex:n3,dithering_fragment:s3,dithering_pars_fragment:a3,roughnessmap_fragment:r3,roughnessmap_pars_fragment:o3,shadowmap_pars_fragment:c3,shadowmap_pars_vertex:l3,shadowmap_vertex:u3,shadowmask_pars_fragment:f3,skinbase_vertex:h3,skinning_pars_vertex:d3,skinning_vertex:p3,skinnormal_vertex:m3,specularmap_fragment:g3,specularmap_pars_fragment:x3,tonemapping_fragment:v3,tonemapping_pars_fragment:_3,transmission_fragment:y3,transmission_pars_fragment:b3,uv_pars_fragment:M3,uv_pars_vertex:S3,uv_vertex:T3,worldpos_vertex:A3,background_vert:w3,background_frag:E3,backgroundCube_vert:C3,backgroundCube_frag:R3,cube_vert:I3,cube_frag:P3,depth_vert:L3,depth_frag:D3,distanceRGBA_vert:N3,distanceRGBA_frag:U3,equirect_vert:F3,equirect_frag:O3,linedashed_vert:z3,linedashed_frag:B3,meshbasic_vert:k3,meshbasic_frag:V3,meshlambert_vert:G3,meshlambert_frag:H3,meshmatcap_vert:W3,meshmatcap_frag:q3,meshnormal_vert:X3,meshnormal_frag:Y3,meshphong_vert:Z3,meshphong_frag:J3,meshphysical_vert:$3,meshphysical_frag:K3,meshtoon_vert:Q3,meshtoon_frag:j3,points_vert:ev,points_frag:tv,shadow_vert:iv,shadow_frag:nv,sprite_vert:sv,sprite_frag:av},ze={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Dn={basic:{uniforms:Oi([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Oi([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new gt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Oi([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Oi([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Oi([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new gt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Oi([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Oi([ze.points,ze.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Oi([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Oi([ze.common,ze.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Oi([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Oi([ze.sprite,ze.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Oi([ze.common,ze.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Oi([ze.lights,ze.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Dn.physical={uniforms:Oi([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var cu={r:0,b:0,g:0},oa=new gn,rv=new Bt;function ov(s,e,t,n,a,o,u){let h=new gt(0),m=o===!0?0:1,d,y,b=null,v=0,g=null;function w(N){let U=N.isScene===!0?N.background:null;return U&&U.isTexture&&(U=(N.backgroundBlurriness>0?t:e).get(U)),U}function R(N){let U=!1,B=w(N);B===null?T(h,m):B&&B.isColor&&(T(B,1),U=!0);let F=s.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(s.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(N,U){let B=w(U);B&&(B.isCubeTexture||B.mapping===co)?(y===void 0&&(y=new dt(new Ts(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:ra(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(F,k,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(y)),oa.copy(U.backgroundRotation),oa.x*=-1,oa.y*=-1,oa.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),y.material.uniforms.envMap.value=B,y.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(oa)),y.material.toneMapped=zt.getTransfer(B.colorSpace)!==Xt,(b!==B||v!==B.version||g!==s.toneMapping)&&(y.material.needsUpdate=!0,b=B,v=B.version,g=s.toneMapping),y.layers.enableAll(),N.unshift(y,y.geometry,y.material,0,0,null)):B&&B.isTexture&&(d===void 0&&(d=new dt(new rn(2,2),new Yi({name:"BackgroundMaterial",uniforms:ra(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=B,d.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,d.material.toneMapped=zt.getTransfer(B.colorSpace)!==Xt,B.matrixAutoUpdate===!0&&B.updateMatrix(),d.material.uniforms.uvTransform.value.copy(B.matrix),(b!==B||v!==B.version||g!==s.toneMapping)&&(d.material.needsUpdate=!0,b=B,v=B.version,g=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function T(N,U){N.getRGB(cu,Ah(s)),n.buffers.color.setClear(cu.r,cu.g,cu.b,U,u)}function D(){y!==void 0&&(y.geometry.dispose(),y.material.dispose(),y=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,U=1){h.set(N),m=U,T(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,T(h,m)},render:R,addToRenderList:x,dispose:D}}function cv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},a=v(null),o=a,u=!1;function h(I,G,ie,se,ce){let me=!1,ue=b(se,ie,G);o!==ue&&(o=ue,d(o.object)),me=g(I,se,ie,ce),me&&w(I,se,ie,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(me||u)&&(u=!1,U(I,G,ie,se),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function m(){return s.createVertexArray()}function d(I){return s.bindVertexArray(I)}function y(I){return s.deleteVertexArray(I)}function b(I,G,ie){let se=ie.wireframe===!0,ce=n[I.id];ce===void 0&&(ce={},n[I.id]=ce);let me=ce[G.id];me===void 0&&(me={},ce[G.id]=me);let ue=me[se];return ue===void 0&&(ue=v(m()),me[se]=ue),ue}function v(I){let G=[],ie=[],se=[];for(let ce=0;ce<t;ce++)G[ce]=0,ie[ce]=0,se[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ie,attributeDivisors:se,object:I,attributes:{},index:null}}function g(I,G,ie,se){let ce=o.attributes,me=G.attributes,ue=0,Re=ie.getAttributes();for(let X in Re)if(Re[X].location>=0){let we=ce[X],st=me[X];if(st===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),we===void 0||we.attribute!==st||st&&we.data!==st.data)return!0;ue++}return o.attributesNum!==ue||o.index!==se}function w(I,G,ie,se){let ce={},me=G.attributes,ue=0,Re=ie.getAttributes();for(let X in Re)if(Re[X].location>=0){let we=me[X];we===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(we=I.instanceColor));let st={};st.attribute=we,we&&we.data&&(st.data=we.data),ce[X]=st,ue++}o.attributes=ce,o.attributesNum=ue,o.index=se}function R(){let I=o.newAttributes;for(let G=0,ie=I.length;G<ie;G++)I[G]=0}function x(I){T(I,0)}function T(I,G){let ie=o.newAttributes,se=o.enabledAttributes,ce=o.attributeDivisors;ie[I]=1,se[I]===0&&(s.enableVertexAttribArray(I),se[I]=1),ce[I]!==G&&(s.vertexAttribDivisor(I,G),ce[I]=G)}function D(){let I=o.newAttributes,G=o.enabledAttributes;for(let ie=0,se=G.length;ie<se;ie++)G[ie]!==I[ie]&&(s.disableVertexAttribArray(ie),G[ie]=0)}function N(I,G,ie,se,ce,me,ue){ue===!0?s.vertexAttribIPointer(I,G,ie,ce,me):s.vertexAttribPointer(I,G,ie,se,ce,me)}function U(I,G,ie,se){R();let ce=se.attributes,me=ie.getAttributes(),ue=G.defaultAttributeValues;for(let Re in me){let X=me[Re];if(X.location>=0){let Ae=ce[Re];if(Ae===void 0&&(Re==="instanceMatrix"&&I.instanceMatrix&&(Ae=I.instanceMatrix),Re==="instanceColor"&&I.instanceColor&&(Ae=I.instanceColor)),Ae!==void 0){let we=Ae.normalized,st=Ae.itemSize,_t=e.get(Ae);if(_t===void 0)continue;let $=_t.buffer,fe=_t.type,Se=_t.bytesPerElement,j=fe===s.INT||fe===s.UNSIGNED_INT||Ae.gpuType===wl;if(Ae.isInterleavedBufferAttribute){let de=Ae.data,ve=de.stride,Be=Ae.offset;if(de.isInstancedInterleavedBuffer){for(let Ue=0;Ue<X.locationSize;Ue++)T(X.location+Ue,de.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)x(X.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ue=0;Ue<X.locationSize;Ue++)N(X.location+Ue,st/X.locationSize,fe,we,ve*Se,(Be+st/X.locationSize*Ue)*Se,j)}else{if(Ae.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)T(X.location+de,Ae.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let de=0;de<X.locationSize;de++)x(X.location+de);s.bindBuffer(s.ARRAY_BUFFER,$);for(let de=0;de<X.locationSize;de++)N(X.location+de,st/X.locationSize,fe,we,st*Se,st/X.locationSize*de*Se,j)}}else if(ue!==void 0){let we=ue[Re];if(we!==void 0)switch(we.length){case 2:s.vertexAttrib2fv(X.location,we);break;case 3:s.vertexAttrib3fv(X.location,we);break;case 4:s.vertexAttrib4fv(X.location,we);break;default:s.vertexAttrib1fv(X.location,we)}}}}D()}function B(){W();for(let I in n){let G=n[I];for(let ie in G){let se=G[ie];for(let ce in se)y(se[ce].object),delete se[ce];delete G[ie]}delete n[I]}}function F(I){if(n[I.id]===void 0)return;let G=n[I.id];for(let ie in G){let se=G[ie];for(let ce in se)y(se[ce].object),delete se[ce];delete G[ie]}delete n[I.id]}function k(I){for(let G in n){let ie=n[G];if(ie[I.id]===void 0)continue;let se=ie[I.id];for(let ce in se)y(se[ce].object),delete se[ce];delete ie[I.id]}}function W(){P(),u=!0,o!==a&&(o=a,d(o.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:W,resetDefaultState:P,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfProgram:k,initAttributes:R,enableAttribute:x,disableUnusedAttributes:D}}function lv(s,e,t){let n;function a(d){n=d}function o(d,y){s.drawArrays(n,d,y),t.update(y,n,1)}function u(d,y,b){b!==0&&(s.drawArraysInstanced(n,d,y,b),t.update(y,n,b))}function h(d,y,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,y,0,b);let g=0;for(let w=0;w<b;w++)g+=y[w];t.update(g,n,1)}function m(d,y,b,v){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let w=0;w<d.length;w++)u(d[w],y[w],v[w]);else{g.multiDrawArraysInstancedWEBGL(n,d,0,y,0,v,0,b);let w=0;for(let R=0;R<b;R++)w+=y[R]*v[R];t.update(w,n,1)}}this.setMode=a,this.render=o,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function uv(s,e,t,n){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(k){return!(k!==on&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(k){let W=k===aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==xn&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==vn&&!W)}function m(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",y=m(d);y!==d&&(vt("WebGLRenderer:",d,"not supported, using",y,"instead."),d=y);let b=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),T=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),U=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=w>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:b,reversedDepthBuffer:v,maxTextures:g,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:x,maxAttributes:T,maxVertexUniforms:D,maxVaryings:N,maxFragmentUniforms:U,vertexTextures:B,maxSamples:F}}function fv(s){let e=this,t=null,n=0,a=!1,o=!1,u=new Tn,h=new Mt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(b,v){let g=b.length!==0||v||n!==0||a;return a=v,n=b.length,g},this.beginShadows=function(){o=!0,y(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(b,v){t=y(b,v,0)},this.setState=function(b,v,g){let w=b.clippingPlanes,R=b.clipIntersection,x=b.clipShadows,T=s.get(b);if(!a||w===null||w.length===0||o&&!x)o?y(null):d();else{let D=o?0:n,N=D*4,U=T.clippingState||null;m.value=U,U=y(w,v,N,g);for(let B=0;B!==N;++B)U[B]=t[B];T.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=D}};function d(){m.value!==t&&(m.value=t,m.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function y(b,v,g,w){let R=b!==null?b.length:0,x=null;if(R!==0){if(x=m.value,w!==!0||x===null){let T=g+R*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(x===null||x.length<T)&&(x=new Float32Array(T));for(let N=0,U=g;N!==R;++N,U+=4)u.copy(b[N]).applyMatrix4(D,h),u.normal.toArray(x,U),x[U+3]=u.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function hv(s){let e=new WeakMap;function t(u,h){return h===Sl?u.mapping=na:h===Tl&&(u.mapping=sa),u}function n(u){if(u&&u.isTexture){let h=u.mapping;if(h===Sl||h===Tl)if(e.has(u)){let m=e.get(u).texture;return t(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let d=new Gc(m.height);return d.fromEquirectangularTexture(s,u),e.set(u,d),u.addEventListener("dispose",a),t(d.texture,u.mapping)}else return null}}return u}function a(u){let h=u.target;h.removeEventListener("dispose",a);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var Ns=4,sm=[.125,.215,.35,.446,.526,.582],la=20,dv=256,go=new ro,am=new gt,Ih=null,Ph=0,Lh=0,Dh=!1,pv=new q,ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,o={}){let{size:u=256,position:h=pv}=o;Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,n,a,m,h),t>0&&this._blur(m,0,0,t),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Ph,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,Ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===na||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:aa,format:on,colorSpace:js,depthBuffer:!1},a=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=mv(o)),this._blurMaterial=xv(o,e,t),this._ggxMaterial=gv(o,e,t)}return a}_compileMaterial(e){let t=new dt(new Jt,e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,a,o){let m=new Li(90,1,t,n),d=[1,-1,1,1,1,1],y=[1,1,1,-1,-1,-1],b=this._renderer,v=b.autoClear,g=b.toneMapping;b.getClearColor(am),b.toneMapping=ts,b.autoClear=!1,b.state.buffers.depth.getReversed()&&(b.setRenderTarget(a),b.clearDepth(),b.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new Ts,new ni({name:"PMREM.Background",side:Di,depthWrite:!1,depthTest:!1})));let R=this._backgroundBox,x=R.material,T=!1,D=e.background;D?D.isColor&&(x.color.copy(D),e.background=null,T=!0):(x.color.copy(am),T=!0);for(let N=0;N<6;N++){let U=N%3;U===0?(m.up.set(0,d[N],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x+y[N],o.y,o.z)):U===1?(m.up.set(0,0,d[N]),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y+y[N],o.z)):(m.up.set(0,d[N],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y,o.z+y[N]));let B=this._cubeSize;Ka(a,U*B,N>2?B:0,B,B),b.setRenderTarget(a),T&&b.render(R,m),b.render(e,m)}b.toneMapping=g,b.autoClear=v,e.background=D}_textureToCubeUV(e,t){let n=this._renderer,a=e.mapping===na||e.mapping===sa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());let o=a?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=o;let h=o.uniforms;h.envMap.value=e;let m=this._cubeSize;Ka(t,0,0,3*m,2*m),n.setRenderTarget(t),n.render(u,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let a=this._lodMeshes.length;for(let o=1;o<a;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=n}_applyGGXFilter(e,t,n){let a=this._renderer,o=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[n];h.material=u;let m=u.uniforms,d=n/(this._lodMeshes.length-1),y=t/(this._lodMeshes.length-1),b=Math.sqrt(d*d-y*y),v=.05+d*.95,g=b*v,{_lodMax:w}=this,R=this._sizeLods[n],x=3*R*(n>w-Ns?n-w+Ns:0),T=4*(this._cubeSize-R);m.envMap.value=e.texture,m.roughness.value=g,m.mipInt.value=w-t,Ka(o,x,T,3*R,2*R),a.setRenderTarget(o),a.render(h,go),m.envMap.value=o.texture,m.roughness.value=0,m.mipInt.value=w-n,Ka(e,x,T,3*R,2*R),a.setRenderTarget(e),a.render(h,go)}_blur(e,t,n,a,o){let u=this._pingPongRenderTarget;this._halfBlur(e,u,t,n,a,"latitudinal",o),this._halfBlur(u,e,n,n,a,"longitudinal",o)}_halfBlur(e,t,n,a,o,u,h){let m=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Lt("blur direction must be either latitudinal or longitudinal!");let y=3,b=this._lodMeshes[a];b.material=d;let v=d.uniforms,g=this._sizeLods[n]-1,w=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*la-1),R=o/w,x=isFinite(o)?1+Math.floor(y*R):la;x>la&&vt(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${la}`);let T=[],D=0;for(let k=0;k<la;++k){let W=k/R,P=Math.exp(-W*W/2);T.push(P),k===0?D+=P:k<x&&(D+=2*P)}for(let k=0;k<T.length;k++)T[k]=T[k]/D;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=T,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);let{_lodMax:N}=this;v.dTheta.value=w,v.mipInt.value=N-n;let U=this._sizeLods[a],B=3*U*(a>N-Ns?a-N+Ns:0),F=4*(this._cubeSize-U);Ka(t,B,F,3*U,2*U),m.setRenderTarget(t),m.render(b,go)}};function mv(s){let e=[],t=[],n=[],a=s,o=s-Ns+1+sm.length;for(let u=0;u<o;u++){let h=Math.pow(2,a);e.push(h);let m=1/h;u>s-Ns?m=sm[u-s+Ns-1]:u===0&&(m=0),t.push(m);let d=1/(h-2),y=-d,b=1+d,v=[y,y,b,y,b,b,y,y,b,b,y,b],g=6,w=6,R=3,x=2,T=1,D=new Float32Array(R*w*g),N=new Float32Array(x*w*g),U=new Float32Array(T*w*g);for(let F=0;F<g;F++){let k=F%3*2/3-1,W=F>2?0:-1,P=[k,W,0,k+2/3,W,0,k+2/3,W+1,0,k,W,0,k+2/3,W+1,0,k,W+1,0];D.set(P,R*w*F),N.set(v,x*w*F);let I=[F,F,F,F,F,F];U.set(I,T*w*F)}let B=new Jt;B.setAttribute("position",new pi(D,R)),B.setAttribute("uv",new pi(N,x)),B.setAttribute("faceIndex",new pi(U,T)),n.push(new dt(B,null)),a>Ns&&a--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function rm(s,e,t){let n=new En(s,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(s,e,t,n,a){s.viewport.set(e,t,n,a),s.scissor.set(e,t,n,a)}function gv(s,e,t){return new Yi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fu(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function xv(s,e,t){let n=new Float32Array(la),a=new q(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:fu(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function om(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function cm(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function fu(){return`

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
	`}function vv(s){let e=new WeakMap,t=null;function n(h){if(h&&h.isTexture){let m=h.mapping,d=m===Sl||m===Tl,y=m===na||m===sa;if(d||y){let b=e.get(h),v=b!==void 0?b.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return t===null&&(t=new ja(s)),b=d?t.fromEquirectangular(h,b):t.fromCubemap(h,b),b.texture.pmremVersion=h.pmremVersion,e.set(h,b),b.texture;if(b!==void 0)return b.texture;{let g=h.image;return d&&g&&g.height>0||y&&g&&a(g)?(t===null&&(t=new ja(s)),b=d?t.fromEquirectangular(h):t.fromCubemap(h),b.texture.pmremVersion=h.pmremVersion,e.set(h,b),h.addEventListener("dispose",o),b.texture):null}}}return h}function a(h){let m=0,d=6;for(let y=0;y<d;y++)h[y]!==void 0&&m++;return m===d}function o(h){let m=h.target;m.removeEventListener("dispose",o);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:u}}function _v(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=s.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&ka("WebGLRenderer: "+n+" extension not supported."),a}}}function yv(s,e,t,n){let a={},o=new WeakMap;function u(b){let v=b.target;v.index!==null&&e.remove(v.index);for(let w in v.attributes)e.remove(v.attributes[w]);v.removeEventListener("dispose",u),delete a[v.id];let g=o.get(v);g&&(e.remove(g),o.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(b,v){return a[v.id]===!0||(v.addEventListener("dispose",u),a[v.id]=!0,t.memory.geometries++),v}function m(b){let v=b.attributes;for(let g in v)e.update(v[g],s.ARRAY_BUFFER)}function d(b){let v=[],g=b.index,w=b.attributes.position,R=0;if(g!==null){let D=g.array;R=g.version;for(let N=0,U=D.length;N<U;N+=3){let B=D[N+0],F=D[N+1],k=D[N+2];v.push(B,F,F,k,k,B)}}else if(w!==void 0){let D=w.array;R=w.version;for(let N=0,U=D.length/3-1;N<U;N+=3){let B=N+0,F=N+1,k=N+2;v.push(B,F,F,k,k,B)}}else return;let x=new(Sh(v)?Gr:Vr)(v,1);x.version=R;let T=o.get(b);T&&e.remove(T),o.set(b,x)}function y(b){let v=o.get(b);if(v){let g=b.index;g!==null&&v.version<g.version&&d(b)}else d(b);return o.get(b)}return{get:h,update:m,getWireframeAttribute:y}}function bv(s,e,t){let n;function a(v){n=v}let o,u;function h(v){o=v.type,u=v.bytesPerElement}function m(v,g){s.drawElements(n,g,o,v*u),t.update(g,n,1)}function d(v,g,w){w!==0&&(s.drawElementsInstanced(n,g,o,v*u,w),t.update(g,n,w))}function y(v,g,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,v,0,w);let x=0;for(let T=0;T<w;T++)x+=g[T];t.update(x,n,1)}function b(v,g,w,R){if(w===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let T=0;T<v.length;T++)d(v[T]/u,g[T],R[T]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,o,v,0,R,0,w);let T=0;for(let D=0;D<w;D++)T+=g[D]*R[D];t.update(T,n,1)}}this.setMode=a,this.setIndex=h,this.render=m,this.renderInstances=d,this.renderMultiDraw=y,this.renderMultiDrawInstances=b}function Mv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(o/3);break;case s.LINES:t.lines+=h*(o/2);break;case s.LINE_STRIP:t.lines+=h*(o-1);break;case s.LINE_LOOP:t.lines+=h*o;break;case s.POINTS:t.points+=h*o;break;default:Lt("WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Sv(s,e,t){let n=new WeakMap,a=new qt;function o(u,h,m){let d=u.morphTargetInfluences,y=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,b=y!==void 0?y.length:0,v=n.get(h);if(v===void 0||v.count!==b){let P=function(){k.dispose(),n.delete(h),h.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();let g=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],N=0;g===!0&&(N=1),w===!0&&(N=2),R===!0&&(N=3);let U=h.attributes.position.count*N,B=1;U>e.maxTextureSize&&(B=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);let F=new Float32Array(U*B*4*b),k=new Or(F,U,B,b);k.type=vn,k.needsUpdate=!0;let W=N*4;for(let I=0;I<b;I++){let G=x[I],ie=T[I],se=D[I],ce=U*B*4*I;for(let me=0;me<G.count;me++){let ue=me*W;g===!0&&(a.fromBufferAttribute(G,me),F[ce+ue+0]=a.x,F[ce+ue+1]=a.y,F[ce+ue+2]=a.z,F[ce+ue+3]=0),w===!0&&(a.fromBufferAttribute(ie,me),F[ce+ue+4]=a.x,F[ce+ue+5]=a.y,F[ce+ue+6]=a.z,F[ce+ue+7]=0),R===!0&&(a.fromBufferAttribute(se,me),F[ce+ue+8]=a.x,F[ce+ue+9]=a.y,F[ce+ue+10]=a.z,F[ce+ue+11]=se.itemSize===4?a.w:1)}}v={count:b,texture:k,size:new at(U,B)},n.set(h,v),h.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let g=0;for(let R=0;R<d.length;R++)g+=d[R];let w=h.morphTargetsRelative?1:1-g;m.getUniforms().setValue(s,"morphTargetBaseInfluence",w),m.getUniforms().setValue(s,"morphTargetInfluences",d)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:o}}function Tv(s,e,t,n){let a=new WeakMap;function o(m){let d=n.render.frame,y=m.geometry,b=e.get(m,y);if(a.get(b)!==d&&(e.update(b),a.set(b,d)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),a.get(m)!==d&&(t.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,s.ARRAY_BUFFER),a.set(m,d))),m.isSkinnedMesh){let v=m.skeleton;a.get(v)!==d&&(v.update(),a.set(v,d))}return b}function u(){a=new WeakMap}function h(m){let d=m.target;d.removeEventListener("dispose",h),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:u}}var Em=new Vi,lm=new $r(1,1),Cm=new Or,Rm=new kc,Im=new Wr,um=[],fm=[],hm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function er(s,e,t){let n=s[0];if(n<=0||n>0)return s;let a=e*t,o=um[a];if(o===void 0&&(o=new Float32Array(a),um[a]=o),e!==0){n.toArray(o,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(o,h)}return o}function Ti(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ai(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function hu(s,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ti(t,e))return;s.uniform2fv(this.addr,e),Ai(t,e)}}function Ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ti(t,e))return;s.uniform3fv(this.addr,e),Ai(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ti(t,e))return;s.uniform4fv(this.addr,e),Ai(t,e)}}function Rv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ti(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ai(t,e)}else{if(Ti(t,n))return;pm.set(n),s.uniformMatrix2fv(this.addr,!1,pm),Ai(t,n)}}function Iv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ti(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ai(t,e)}else{if(Ti(t,n))return;dm.set(n),s.uniformMatrix3fv(this.addr,!1,dm),Ai(t,n)}}function Pv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ti(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ai(t,e)}else{if(Ti(t,n))return;hm.set(n),s.uniformMatrix4fv(this.addr,!1,hm),Ai(t,n)}}function Lv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ti(t,e))return;s.uniform2iv(this.addr,e),Ai(t,e)}}function Nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ti(t,e))return;s.uniform3iv(this.addr,e),Ai(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ti(t,e))return;s.uniform4iv(this.addr,e),Ai(t,e)}}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ti(t,e))return;s.uniform2uiv(this.addr,e),Ai(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ti(t,e))return;s.uniform3uiv(this.addr,e),Ai(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ti(t,e))return;s.uniform4uiv(this.addr,e),Ai(t,e)}}function kv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a);let o;this.type===s.SAMPLER_2D_SHADOW?(lm.compareFunction=bh,o=lm):o=Em,t.setTexture2D(e||o,a)}function Vv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Rm,a)}function Gv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Im,a)}function Hv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Cm,a)}function Wv(s){switch(s){case 5126:return Av;case 35664:return wv;case 35665:return Ev;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}function qv(s,e){s.uniform1fv(this.addr,e)}function Xv(s,e){let t=er(e,this.size,2);s.uniform2fv(this.addr,t)}function Yv(s,e){let t=er(e,this.size,3);s.uniform3fv(this.addr,t)}function Zv(s,e){let t=er(e,this.size,4);s.uniform4fv(this.addr,t)}function Jv(s,e){let t=er(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $v(s,e){let t=er(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Kv(s,e){let t=er(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qv(s,e){s.uniform1iv(this.addr,e)}function jv(s,e){s.uniform2iv(this.addr,e)}function e_(s,e){s.uniform3iv(this.addr,e)}function t_(s,e){s.uniform4iv(this.addr,e)}function i_(s,e){s.uniform1uiv(this.addr,e)}function n_(s,e){s.uniform2uiv(this.addr,e)}function s_(s,e){s.uniform3uiv(this.addr,e)}function a_(s,e){s.uniform4uiv(this.addr,e)}function r_(s,e,t){let n=this.cache,a=e.length,o=hu(t,a);Ti(n,o)||(s.uniform1iv(this.addr,o),Ai(n,o));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||Em,o[u])}function o_(s,e,t){let n=this.cache,a=e.length,o=hu(t,a);Ti(n,o)||(s.uniform1iv(this.addr,o),Ai(n,o));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||Rm,o[u])}function c_(s,e,t){let n=this.cache,a=e.length,o=hu(t,a);Ti(n,o)||(s.uniform1iv(this.addr,o),Ai(n,o));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Im,o[u])}function l_(s,e,t){let n=this.cache,a=e.length,o=hu(t,a);Ti(n,o)||(s.uniform1iv(this.addr,o),Ai(n,o));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Cm,o[u])}function u_(s){switch(s){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return $v;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return i_;case 36294:return n_;case 36295:return s_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u_(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let o=0,u=a.length;o!==u;++o){let h=a[o];h.setValue(e,t[h.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function mm(s,e){s.seq.push(e),s.map[e.id]=e}function f_(s,e,t){let n=s.name,a=n.length;for(Nh.lastIndex=0;;){let o=Nh.exec(n),u=Nh.lastIndex,h=o[1],m=o[2]==="]",d=o[3];if(m&&(h=h|0),d===void 0||d==="["&&u+2===a){mm(t,d===void 0?new Uh(h,s,e):new Fh(h,s,e));break}else{let b=t.map[h];b===void 0&&(b=new Oh(h),mm(t,b)),t=b}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),u=e.getUniformLocation(t,o.name);f_(o,u,this)}}setValue(e,t,n,a){let o=this.map[t];o!==void 0&&o.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let o=0,u=t.length;o!==u;++o){let h=t[o],m=n[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,o=e.length;a!==o;++a){let u=e[a];u.id in t&&n.push(u)}return n}};function gm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var h_=37297,d_=0;function p_(s,e){let t=s.split(`
`),n=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let u=a;u<o;u++){let h=u+1;n.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return n.join(`
`)}var xm=new Mt;function m_(s){zt._getMatrix(xm,zt.workingColorSpace,s);let e=`mat3( ${xm.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(s)){case Nr:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let u=/ERROR: 0:(\d+)/.exec(o);if(u){let h=parseInt(u[1]);return t.toUpperCase()+`

`+o+`

`+p_(s.getShaderSource(e),h)}else return o}function g_(s,e){let t=m_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x_(s,e){let t;switch(e){case F0:t="Linear";break;case O0:t="Reinhard";break;case z0:t="Cineon";break;case Ml:t="ACESFilmic";break;case k0:t="AgX";break;case V0:t="Neutral";break;case B0:t="Custom";break;default:vt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new q;function v_(){zt.getLuminanceCoefficients(lu);let s=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function y_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let o=s.getActiveAttrib(e,a),u=o.name,h=1;o.type===s.FLOAT_MAT2&&(h=2),o.type===s.FLOAT_MAT3&&(h=3),o.type===s.FLOAT_MAT4&&(h=4),t[u]={type:o.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function xo(s){return s!==""}function _m(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ym(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(M_,T_)}var S_=new Map;function T_(s,e){let t=wt[e];if(t===void 0){let n=S_.get(e);if(n!==void 0)t=wt[n],vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(s){return s.replace(A_,w_)}function w_(s,e,t,n){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Mm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function C_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case na:case sa:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===sa&&(e="ENVMAP_MODE_REFRACTION"),e}function I_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case N0:e="ENVMAP_BLENDING_MIX";break;case U0:e="ENVMAP_BLENDING_ADD";break}return e}function P_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L_(s,e,t,n){let a=s.getContext(),o=t.defines,u=t.vertexShader,h=t.fragmentShader,m=E_(t),d=C_(t),y=R_(t),b=I_(t),v=P_(t),g=__(t),w=y_(o),R=a.createProgram(),x,T,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(xo).join(`
`),x.length>0&&(x+=`
`),T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(xo).join(`
`),T.length>0&&(T+=`
`)):(x=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),T=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+y:"",t.envMap?"#define "+b:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?wt.tonemapping_pars_fragment:"",t.toneMapping!==ts?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),v_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),u=zh(u),u=_m(u,t),u=ym(u,t),h=zh(h),h=_m(h,t),h=ym(h,t),u=bm(u),h=bm(h),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,T=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+T);let N=D+x+u,U=D+T+h,B=gm(a,a.VERTEX_SHADER,N),F=gm(a,a.FRAGMENT_SHADER,U);a.attachShader(R,B),a.attachShader(R,F),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function k(G){if(s.debug.checkShaderErrors){let ie=a.getProgramInfoLog(R)||"",se=a.getShaderInfoLog(B)||"",ce=a.getShaderInfoLog(F)||"",me=ie.trim(),ue=se.trim(),Re=ce.trim(),X=!0,Ae=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,R,B,F);else{let we=vm(a,B,"vertex"),st=vm(a,F,"fragment");Lt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+me+`
`+we+`
`+st)}else me!==""?vt("WebGLProgram: Program Info Log:",me):(ue===""||Re==="")&&(Ae=!1);Ae&&(G.diagnostics={runnable:X,programLog:me,vertexShader:{log:ue,prefix:x},fragmentShader:{log:Re,prefix:T}})}a.deleteShader(B),a.deleteShader(F),W=new Qa(a,R),P=b_(a,R)}let W;this.getUniforms=function(){return W===void 0&&k(this),W};let P;this.getAttributes=function(){return P===void 0&&k(this),P};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(R,h_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=F,this}var D_=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),o=this._getShaderStage(n),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(o)===!1&&(u.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function N_(s,e,t,n,a,o,u){let h=new zr,m=new Bh,d=new Set,y=[],b=a.logarithmicDepthBuffer,v=a.vertexTextures,g=a.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(P){return d.add(P),P===0?"uv":`uv${P}`}function x(P,I,G,ie,se){let ce=ie.fog,me=se.geometry,ue=P.isMeshStandardMaterial?ie.environment:null,Re=(P.isMeshStandardMaterial?t:e).get(P.envMap||ue),X=Re&&Re.mapping===co?Re.image.height:null,Ae=w[P.type];P.precision!==null&&(g=a.getMaxPrecision(P.precision),g!==P.precision&&vt("WebGLProgram.getParameters:",P.precision,"not supported, using",g,"instead."));let we=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,st=we!==void 0?we.length:0,_t=0;me.morphAttributes.position!==void 0&&(_t=1),me.morphAttributes.normal!==void 0&&(_t=2),me.morphAttributes.color!==void 0&&(_t=3);let $,fe,Se,j;if(Ae){let Dt=Dn[Ae];$=Dt.vertexShader,fe=Dt.fragmentShader}else $=P.vertexShader,fe=P.fragmentShader,m.update(P),Se=m.getVertexShaderID(P),j=m.getFragmentShaderID(P);let de=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Be=se.isInstancedMesh===!0,Ue=se.isBatchedMesh===!0,Ke=!!P.map,Ft=!!P.matcap,St=!!Re,Ht=!!P.aoMap,H=!!P.lightMap,Tt=!!P.bumpMap,Ct=!!P.normalMap,Yt=!!P.displacementMap,Qe=!!P.emissiveMap,be=!!P.metalnessMap,et=!!P.roughnessMap,yt=P.anisotropy>0,z=P.clearcoat>0,C=P.dispersion>0,ne=P.iridescence>0,pe=P.sheen>0,ye=P.transmission>0,K=yt&&!!P.anisotropyMap,je=z&&!!P.clearcoatMap,Oe=z&&!!P.clearcoatNormalMap,lt=z&&!!P.clearcoatRoughnessMap,tt=ne&&!!P.iridescenceMap,Me=ne&&!!P.iridescenceThicknessMap,Te=pe&&!!P.sheenColorMap,rt=pe&&!!P.sheenRoughnessMap,it=!!P.specularMap,Pe=!!P.specularColorMap,We=!!P.specularIntensityMap,V=ye&&!!P.transmissionMap,Fe=ye&&!!P.thicknessMap,Ce=!!P.gradientMap,Le=!!P.alphaMap,Ee=P.alphaTest>0,xe=!!P.alphaHash,qe=!!P.extensions,xt=ts;P.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(xt=s.toneMapping);let ee={shaderID:Ae,shaderType:P.type,shaderName:P.name,vertexShader:$,fragmentShader:fe,defines:P.defines,customVertexShaderID:Se,customFragmentShaderID:j,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:g,batching:Ue,batchingColor:Ue&&se._colorsTexture!==null,instancing:Be,instancingColor:Be&&se.instanceColor!==null,instancingMorph:Be&&se.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:js,alphaToCoverage:!!P.alphaToCoverage,map:Ke,matcap:Ft,envMap:St,envMapMode:St&&Re.mapping,envMapCubeUVHeight:X,aoMap:Ht,lightMap:H,bumpMap:Tt,normalMap:Ct,displacementMap:v&&Yt,emissiveMap:Qe,normalMapObjectSpace:Ct&&P.normalMapType===q0,normalMapTangentSpace:Ct&&P.normalMapType===yh,metalnessMap:be,roughnessMap:et,anisotropy:yt,anisotropyMap:K,clearcoat:z,clearcoatMap:je,clearcoatNormalMap:Oe,clearcoatRoughnessMap:lt,dispersion:C,iridescence:ne,iridescenceMap:tt,iridescenceThicknessMap:Me,sheen:pe,sheenColorMap:Te,sheenRoughnessMap:rt,specularMap:it,specularColorMap:Pe,specularIntensityMap:We,transmission:ye,transmissionMap:V,thicknessMap:Fe,gradientMap:Ce,opaque:P.transparent===!1&&P.blending===$n&&P.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ee,alphaHash:xe,combine:P.combine,mapUv:Ke&&R(P.map.channel),aoMapUv:Ht&&R(P.aoMap.channel),lightMapUv:H&&R(P.lightMap.channel),bumpMapUv:Tt&&R(P.bumpMap.channel),normalMapUv:Ct&&R(P.normalMap.channel),displacementMapUv:Yt&&R(P.displacementMap.channel),emissiveMapUv:Qe&&R(P.emissiveMap.channel),metalnessMapUv:be&&R(P.metalnessMap.channel),roughnessMapUv:et&&R(P.roughnessMap.channel),anisotropyMapUv:K&&R(P.anisotropyMap.channel),clearcoatMapUv:je&&R(P.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&R(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&R(P.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&R(P.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&R(P.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&R(P.sheenColorMap.channel),sheenRoughnessMapUv:rt&&R(P.sheenRoughnessMap.channel),specularMapUv:it&&R(P.specularMap.channel),specularColorMapUv:Pe&&R(P.specularColorMap.channel),specularIntensityMapUv:We&&R(P.specularIntensityMap.channel),transmissionMapUv:V&&R(P.transmissionMap.channel),thicknessMapUv:Fe&&R(P.thicknessMap.channel),alphaMapUv:Le&&R(P.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(Ct||yt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!me.attributes.uv&&(Ke||Le),fog:!!ce,useFog:P.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:ve,skinning:se.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:_t,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ke&&P.map.isVideoTexture===!0&&zt.getTransfer(P.map.colorSpace)===Xt,decodeVideoTextureEmissive:Qe&&P.emissiveMap.isVideoTexture===!0&&zt.getTransfer(P.emissiveMap.colorSpace)===Xt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ii,flipSided:P.side===Di,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:qe&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&P.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return ee.vertexUv1s=d.has(1),ee.vertexUv2s=d.has(2),ee.vertexUv3s=d.has(3),d.clear(),ee}function T(P){let I=[];if(P.shaderID?I.push(P.shaderID):(I.push(P.customVertexShaderID),I.push(P.customFragmentShaderID)),P.defines!==void 0)for(let G in P.defines)I.push(G),I.push(P.defines[G]);return P.isRawShaderMaterial===!1&&(D(I,P),N(I,P),I.push(s.outputColorSpace)),I.push(P.customProgramCacheKey),I.join()}function D(P,I){P.push(I.precision),P.push(I.outputColorSpace),P.push(I.envMapMode),P.push(I.envMapCubeUVHeight),P.push(I.mapUv),P.push(I.alphaMapUv),P.push(I.lightMapUv),P.push(I.aoMapUv),P.push(I.bumpMapUv),P.push(I.normalMapUv),P.push(I.displacementMapUv),P.push(I.emissiveMapUv),P.push(I.metalnessMapUv),P.push(I.roughnessMapUv),P.push(I.anisotropyMapUv),P.push(I.clearcoatMapUv),P.push(I.clearcoatNormalMapUv),P.push(I.clearcoatRoughnessMapUv),P.push(I.iridescenceMapUv),P.push(I.iridescenceThicknessMapUv),P.push(I.sheenColorMapUv),P.push(I.sheenRoughnessMapUv),P.push(I.specularMapUv),P.push(I.specularColorMapUv),P.push(I.specularIntensityMapUv),P.push(I.transmissionMapUv),P.push(I.thicknessMapUv),P.push(I.combine),P.push(I.fogExp2),P.push(I.sizeAttenuation),P.push(I.morphTargetsCount),P.push(I.morphAttributeCount),P.push(I.numDirLights),P.push(I.numPointLights),P.push(I.numSpotLights),P.push(I.numSpotLightMaps),P.push(I.numHemiLights),P.push(I.numRectAreaLights),P.push(I.numDirLightShadows),P.push(I.numPointLightShadows),P.push(I.numSpotLightShadows),P.push(I.numSpotLightShadowsWithMaps),P.push(I.numLightProbes),P.push(I.shadowMapType),P.push(I.toneMapping),P.push(I.numClippingPlanes),P.push(I.numClipIntersection),P.push(I.depthPacking)}function N(P,I){h.disableAll(),I.supportsVertexTextures&&h.enable(0),I.instancing&&h.enable(1),I.instancingColor&&h.enable(2),I.instancingMorph&&h.enable(3),I.matcap&&h.enable(4),I.envMap&&h.enable(5),I.normalMapObjectSpace&&h.enable(6),I.normalMapTangentSpace&&h.enable(7),I.clearcoat&&h.enable(8),I.iridescence&&h.enable(9),I.alphaTest&&h.enable(10),I.vertexColors&&h.enable(11),I.vertexAlphas&&h.enable(12),I.vertexUv1s&&h.enable(13),I.vertexUv2s&&h.enable(14),I.vertexUv3s&&h.enable(15),I.vertexTangents&&h.enable(16),I.anisotropy&&h.enable(17),I.alphaHash&&h.enable(18),I.batching&&h.enable(19),I.dispersion&&h.enable(20),I.batchingColor&&h.enable(21),I.gradientMap&&h.enable(22),P.push(h.mask),h.disableAll(),I.fog&&h.enable(0),I.useFog&&h.enable(1),I.flatShading&&h.enable(2),I.logarithmicDepthBuffer&&h.enable(3),I.reversedDepthBuffer&&h.enable(4),I.skinning&&h.enable(5),I.morphTargets&&h.enable(6),I.morphNormals&&h.enable(7),I.morphColors&&h.enable(8),I.premultipliedAlpha&&h.enable(9),I.shadowMapEnabled&&h.enable(10),I.doubleSided&&h.enable(11),I.flipSided&&h.enable(12),I.useDepthPacking&&h.enable(13),I.dithering&&h.enable(14),I.transmission&&h.enable(15),I.sheen&&h.enable(16),I.opaque&&h.enable(17),I.pointsUvs&&h.enable(18),I.decodeVideoTexture&&h.enable(19),I.decodeVideoTextureEmissive&&h.enable(20),I.alphaToCoverage&&h.enable(21),P.push(h.mask)}function U(P){let I=w[P.type],G;if(I){let ie=Dn[I];G=im.clone(ie.uniforms)}else G=P.uniforms;return G}function B(P,I){let G;for(let ie=0,se=y.length;ie<se;ie++){let ce=y[ie];if(ce.cacheKey===I){G=ce,++G.usedTimes;break}}return G===void 0&&(G=new L_(s,I,P,o),y.push(G)),G}function F(P){if(--P.usedTimes===0){let I=y.indexOf(P);y[I]=y[y.length-1],y.pop(),P.destroy()}}function k(P){m.remove(P)}function W(){m.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:U,acquireProgram:B,releaseProgram:F,releaseShaderCache:k,programs:y,dispose:W}}function U_(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function n(u){s.delete(u)}function a(u,h,m){s.get(u)[h]=m}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:o}}function F_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tm(){let s=[],e=0,t=[],n=[],a=[];function o(){e=0,t.length=0,n.length=0,a.length=0}function u(b,v,g,w,R,x){let T=s[e];return T===void 0?(T={id:b.id,object:b,geometry:v,material:g,groupOrder:w,renderOrder:b.renderOrder,z:R,group:x},s[e]=T):(T.id=b.id,T.object=b,T.geometry=v,T.material=g,T.groupOrder=w,T.renderOrder=b.renderOrder,T.z=R,T.group=x),e++,T}function h(b,v,g,w,R,x){let T=u(b,v,g,w,R,x);g.transmission>0?n.push(T):g.transparent===!0?a.push(T):t.push(T)}function m(b,v,g,w,R,x){let T=u(b,v,g,w,R,x);g.transmission>0?n.unshift(T):g.transparent===!0?a.unshift(T):t.unshift(T)}function d(b,v){t.length>1&&t.sort(b||F_),n.length>1&&n.sort(v||Sm),a.length>1&&a.sort(v||Sm)}function y(){for(let b=e,v=s.length;b<v;b++){let g=s[b];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:a,init:o,push:h,unshift:m,finish:y,sort:d}}function O_(){let s=new WeakMap;function e(n,a){let o=s.get(n),u;return o===void 0?(u=new Tm,s.set(n,[u])):a>=o.length?(u=new Tm,o.push(u)):u=o[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function z_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new gt};break;case"SpotLight":t={position:new q,direction:new q,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function B_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var k_=0;function V_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function G_(s){let e=new z_,t=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new q);let a=new q,o=new Bt,u=new Bt;function h(d){let y=0,b=0,v=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,w=0,R=0,x=0,T=0,D=0,N=0,U=0,B=0,F=0,k=0;d.sort(V_);for(let P=0,I=d.length;P<I;P++){let G=d[P],ie=G.color,se=G.intensity,ce=G.distance,me=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)y+=ie.r*se,b+=ie.g*se,v+=ie.b*se;else if(G.isLightProbe){for(let ue=0;ue<9;ue++)n.probe[ue].addScaledVector(G.sh.coefficients[ue],se);k++}else if(G.isDirectionalLight){let ue=e.get(G);if(ue.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Re=G.shadow,X=t.get(G);X.shadowIntensity=Re.intensity,X.shadowBias=Re.bias,X.shadowNormalBias=Re.normalBias,X.shadowRadius=Re.radius,X.shadowMapSize=Re.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=me,n.directionalShadowMatrix[g]=G.shadow.matrix,D++}n.directional[g]=ue,g++}else if(G.isSpotLight){let ue=e.get(G);ue.position.setFromMatrixPosition(G.matrixWorld),ue.color.copy(ie).multiplyScalar(se),ue.distance=ce,ue.coneCos=Math.cos(G.angle),ue.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ue.decay=G.decay,n.spot[R]=ue;let Re=G.shadow;if(G.map&&(n.spotLightMap[B]=G.map,B++,Re.updateMatrices(G),G.castShadow&&F++),n.spotLightMatrix[R]=Re.matrix,G.castShadow){let X=t.get(G);X.shadowIntensity=Re.intensity,X.shadowBias=Re.bias,X.shadowNormalBias=Re.normalBias,X.shadowRadius=Re.radius,X.shadowMapSize=Re.mapSize,n.spotShadow[R]=X,n.spotShadowMap[R]=me,U++}R++}else if(G.isRectAreaLight){let ue=e.get(G);ue.color.copy(ie).multiplyScalar(se),ue.halfWidth.set(G.width*.5,0,0),ue.halfHeight.set(0,G.height*.5,0),n.rectArea[x]=ue,x++}else if(G.isPointLight){let ue=e.get(G);if(ue.color.copy(G.color).multiplyScalar(G.intensity),ue.distance=G.distance,ue.decay=G.decay,G.castShadow){let Re=G.shadow,X=t.get(G);X.shadowIntensity=Re.intensity,X.shadowBias=Re.bias,X.shadowNormalBias=Re.normalBias,X.shadowRadius=Re.radius,X.shadowMapSize=Re.mapSize,X.shadowCameraNear=Re.camera.near,X.shadowCameraFar=Re.camera.far,n.pointShadow[w]=X,n.pointShadowMap[w]=me,n.pointShadowMatrix[w]=G.shadow.matrix,N++}n.point[w]=ue,w++}else if(G.isHemisphereLight){let ue=e.get(G);ue.skyColor.copy(G.color).multiplyScalar(se),ue.groundColor.copy(G.groundColor).multiplyScalar(se),n.hemi[T]=ue,T++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=y,n.ambient[1]=b,n.ambient[2]=v;let W=n.hash;(W.directionalLength!==g||W.pointLength!==w||W.spotLength!==R||W.rectAreaLength!==x||W.hemiLength!==T||W.numDirectionalShadows!==D||W.numPointShadows!==N||W.numSpotShadows!==U||W.numSpotMaps!==B||W.numLightProbes!==k)&&(n.directional.length=g,n.spot.length=R,n.rectArea.length=x,n.point.length=w,n.hemi.length=T,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=U,n.spotShadowMap.length=U,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=U+B-F,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=k,W.directionalLength=g,W.pointLength=w,W.spotLength=R,W.rectAreaLength=x,W.hemiLength=T,W.numDirectionalShadows=D,W.numPointShadows=N,W.numSpotShadows=U,W.numSpotMaps=B,W.numLightProbes=k,n.version=k_++)}function m(d,y){let b=0,v=0,g=0,w=0,R=0,x=y.matrixWorldInverse;for(let T=0,D=d.length;T<D;T++){let N=d[T];if(N.isDirectionalLight){let U=n.directional[b];U.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(x),b++}else if(N.isSpotLight){let U=n.spot[g];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(x),g++}else if(N.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),u.identity(),o.copy(N.matrixWorld),o.premultiply(x),u.extractRotation(o),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),w++}else if(N.isPointLight){let U=n.point[v];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),v++}else if(N.isHemisphereLight){let U=n.hemi[R];U.direction.setFromMatrixPosition(N.matrixWorld),U.direction.transformDirection(x),R++}}}return{setup:h,setupView:m,state:n}}function Am(s){let e=new G_(s),t=[],n=[];function a(y){d.camera=y,t.length=0,n.length=0}function o(y){t.push(y)}function u(y){n.push(y)}function h(){e.setup(t)}function m(y){e.setupView(t,y)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:m,pushLight:o,pushShadow:u}}function H_(s){let e=new WeakMap;function t(a,o=0){let u=e.get(a),h;return u===void 0?(h=new Am(s),e.set(a,[h])):o>=u.length?(h=new Am(s),u.push(h)):h=u[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function X_(s,e,t){let n=new Xa,a=new at,o=new at,u=new qt,h=new tl({depthPacking:W0}),m=new il,d={},y=t.maxTextureSize,b={[Jn]:Di,[Di]:Jn,[Ii]:Ii},v=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:W_,fragmentShader:q_}),g=v.clone();g.defines.HORIZONTAL_PASS=1;let w=new Jt;w.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new dt(w,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let T=this.type;this.render=function(F,k,W){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||F.length===0)return;let P=s.getRenderTarget(),I=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(Ln),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let se=T!==Pn&&this.type===Pn,ce=T===Pn&&this.type!==Pn;for(let me=0,ue=F.length;me<ue;me++){let Re=F[me],X=Re.shadow;if(X===void 0){vt("WebGLShadowMap:",Re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let Ae=X.getFrameExtents();if(a.multiply(Ae),o.copy(X.mapSize),(a.x>y||a.y>y)&&(a.x>y&&(o.x=Math.floor(y/Ae.x),a.x=o.x*Ae.x,X.mapSize.x=o.x),a.y>y&&(o.y=Math.floor(y/Ae.y),a.y=o.y*Ae.y,X.mapSize.y=o.y)),X.map===null||se===!0||ce===!0){let st=this.type!==Pn?{minFilter:Xi,magFilter:Xi}:{};X.map!==null&&X.map.dispose(),X.map=new En(a.x,a.y,st),X.map.texture.name=Re.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let we=X.getViewportCount();for(let st=0;st<we;st++){let _t=X.getViewport(st);u.set(o.x*_t.x,o.y*_t.y,o.x*_t.z,o.y*_t.w),ie.viewport(u),X.updateMatrices(Re,st),n=X.getFrustum(),U(k,W,X.camera,Re,this.type)}X.isPointLightShadow!==!0&&this.type===Pn&&D(X,W),X.needsUpdate=!1}T=this.type,x.needsUpdate=!1,s.setRenderTarget(P,I,G)};function D(F,k){let W=e.update(R);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,g.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,g.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new En(a.x,a.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(k,null,W,v,R,null),g.uniforms.shadow_pass.value=F.mapPass.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(k,null,W,g,R,null)}function N(F,k,W,P){let I=null,G=W.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)I=G;else if(I=W.isPointLight===!0?m:h,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let ie=I.uuid,se=k.uuid,ce=d[ie];ce===void 0&&(ce={},d[ie]=ce);let me=ce[se];me===void 0&&(me=I.clone(),ce[se]=me,k.addEventListener("dispose",B)),I=me}if(I.visible=k.visible,I.wireframe=k.wireframe,P===Pn?I.side=k.shadowSide!==null?k.shadowSide:k.side:I.side=k.shadowSide!==null?k.shadowSide:b[k.side],I.alphaMap=k.alphaMap,I.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,I.map=k.map,I.clipShadows=k.clipShadows,I.clippingPlanes=k.clippingPlanes,I.clipIntersection=k.clipIntersection,I.displacementMap=k.displacementMap,I.displacementScale=k.displacementScale,I.displacementBias=k.displacementBias,I.wireframeLinewidth=k.wireframeLinewidth,I.linewidth=k.linewidth,W.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let ie=s.properties.get(I);ie.light=W}return I}function U(F,k,W,P,I){if(F.visible===!1)return;if(F.layers.test(k.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&I===Pn)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,F.matrixWorld);let se=e.update(F),ce=F.material;if(Array.isArray(ce)){let me=se.groups;for(let ue=0,Re=me.length;ue<Re;ue++){let X=me[ue],Ae=ce[X.materialIndex];if(Ae&&Ae.visible){let we=N(F,Ae,P,I);F.onBeforeShadow(s,F,k,W,se,we,X),s.renderBufferDirect(W,null,se,we,F,X),F.onAfterShadow(s,F,k,W,se,we,X)}}}else if(ce.visible){let me=N(F,ce,P,I);F.onBeforeShadow(s,F,k,W,se,me,null),s.renderBufferDirect(W,null,se,me,F,null),F.onAfterShadow(s,F,k,W,se,me,null)}}let ie=F.children;for(let se=0,ce=ie.length;se<ce;se++)U(ie[se],k,W,P,I)}function B(F){F.target.removeEventListener("dispose",B);for(let W in d){let P=d[W],I=F.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}var Y_={[ml]:gl,[xl]:yl,[vl]:bl,[Qs]:_l,[gl]:ml,[yl]:xl,[bl]:vl,[_l]:Qs};function Z_(s,e){function t(){let V=!1,Fe=new qt,Ce=null,Le=new qt(0,0,0,0);return{setMask:function(Ee){Ce!==Ee&&!V&&(s.colorMask(Ee,Ee,Ee,Ee),Ce=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,xe,qe,xt,ee){ee===!0&&(Ee*=xt,xe*=xt,qe*=xt),Fe.set(Ee,xe,qe,xt),Le.equals(Fe)===!1&&(s.clearColor(Ee,xe,qe,xt),Le.copy(Fe))},reset:function(){V=!1,Ce=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,Fe=!1,Ce=null,Le=null,Ee=null;return{setReversed:function(xe){if(Fe!==xe){let qe=e.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Fe=xe;let xt=Ee;Ee=null,this.setClear(xt)}},getReversed:function(){return Fe},setTest:function(xe){xe?de(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(xe){Ce!==xe&&!V&&(s.depthMask(xe),Ce=xe)},setFunc:function(xe){if(Fe&&(xe=Y_[xe]),Le!==xe){switch(xe){case ml:s.depthFunc(s.NEVER);break;case gl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case vl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case yl:s.depthFunc(s.GREATER);break;case bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=xe}},setLocked:function(xe){V=xe},setClear:function(xe){Ee!==xe&&(Fe&&(xe=1-xe),s.clearDepth(xe),Ee=xe)},reset:function(){V=!1,Ce=null,Le=null,Ee=null,Fe=!1}}}function a(){let V=!1,Fe=null,Ce=null,Le=null,Ee=null,xe=null,qe=null,xt=null,ee=null;return{setTest:function(Dt){V||(Dt?de(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Dt){Fe!==Dt&&!V&&(s.stencilMask(Dt),Fe=Dt)},setFunc:function(Dt,Ot,kt){(Ce!==Dt||Le!==Ot||Ee!==kt)&&(s.stencilFunc(Dt,Ot,kt),Ce=Dt,Le=Ot,Ee=kt)},setOp:function(Dt,Ot,kt){(xe!==Dt||qe!==Ot||xt!==kt)&&(s.stencilOp(Dt,Ot,kt),xe=Dt,qe=Ot,xt=kt)},setLocked:function(Dt){V=Dt},setClear:function(Dt){ee!==Dt&&(s.clearStencil(Dt),ee=Dt)},reset:function(){V=!1,Fe=null,Ce=null,Le=null,Ee=null,xe=null,qe=null,xt=null,ee=null}}}let o=new t,u=new n,h=new a,m=new WeakMap,d=new WeakMap,y={},b={},v=new WeakMap,g=[],w=null,R=!1,x=null,T=null,D=null,N=null,U=null,B=null,F=null,k=new gt(0,0,0),W=0,P=!1,I=null,G=null,ie=null,se=null,ce=null,me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,Re=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Re=parseFloat(/^WebGL (\d)/.exec(X)[1]),ue=Re>=1):X.indexOf("OpenGL ES")!==-1&&(Re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ue=Re>=2);let Ae=null,we={},st=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),$=new qt().fromArray(st),fe=new qt().fromArray(_t);function Se(V,Fe,Ce,Le){let Ee=new Uint8Array(4),xe=s.createTexture();s.bindTexture(V,xe),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<Ce;qe++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(Fe+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return xe}let j={};j[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),u.setClear(1),h.setClear(0),de(s.DEPTH_TEST),u.setFunc(Qs),Tt(!1),Ct(ch),de(s.CULL_FACE),Ht(Ln);function de(V){y[V]!==!0&&(s.enable(V),y[V]=!0)}function ve(V){y[V]!==!1&&(s.disable(V),y[V]=!1)}function Be(V,Fe){return b[V]!==Fe?(s.bindFramebuffer(V,Fe),b[V]=Fe,V===s.DRAW_FRAMEBUFFER&&(b[s.FRAMEBUFFER]=Fe),V===s.FRAMEBUFFER&&(b[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function Ue(V,Fe){let Ce=g,Le=!1;if(V){Ce=v.get(Fe),Ce===void 0&&(Ce=[],v.set(Fe,Ce));let Ee=V.textures;if(Ce.length!==Ee.length||Ce[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,qe=Ee.length;xe<qe;xe++)Ce[xe]=s.COLOR_ATTACHMENT0+xe;Ce.length=Ee.length,Le=!0}}else Ce[0]!==s.BACK&&(Ce[0]=s.BACK,Le=!0);Le&&s.drawBuffers(Ce)}function Ke(V){return w!==V?(s.useProgram(V),w=V,!0):!1}let Ft={[Ss]:s.FUNC_ADD,[x0]:s.FUNC_SUBTRACT,[v0]:s.FUNC_REVERSE_SUBTRACT};Ft[_0]=s.MIN,Ft[y0]=s.MAX;let St={[b0]:s.ZERO,[M0]:s.ONE,[S0]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[R0]:s.SRC_ALPHA_SATURATE,[E0]:s.DST_COLOR,[A0]:s.DST_ALPHA,[T0]:s.ONE_MINUS_SRC_COLOR,[Dc]:s.ONE_MINUS_SRC_ALPHA,[C0]:s.ONE_MINUS_DST_COLOR,[w0]:s.ONE_MINUS_DST_ALPHA,[I0]:s.CONSTANT_COLOR,[P0]:s.ONE_MINUS_CONSTANT_COLOR,[L0]:s.CONSTANT_ALPHA,[D0]:s.ONE_MINUS_CONSTANT_ALPHA};function Ht(V,Fe,Ce,Le,Ee,xe,qe,xt,ee,Dt){if(V===Ln){R===!0&&(ve(s.BLEND),R=!1);return}if(R===!1&&(de(s.BLEND),R=!0),V!==g0){if(V!==x||Dt!==P){if((T!==Ss||U!==Ss)&&(s.blendEquation(s.FUNC_ADD),T=Ss,U=Ss),Dt)switch(V){case $n:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",V);break}else switch(V){case $n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",V);break}D=null,N=null,B=null,F=null,k.set(0,0,0),W=0,x=V,P=Dt}return}Ee=Ee||Fe,xe=xe||Ce,qe=qe||Le,(Fe!==T||Ee!==U)&&(s.blendEquationSeparate(Ft[Fe],Ft[Ee]),T=Fe,U=Ee),(Ce!==D||Le!==N||xe!==B||qe!==F)&&(s.blendFuncSeparate(St[Ce],St[Le],St[xe],St[qe]),D=Ce,N=Le,B=xe,F=qe),(xt.equals(k)===!1||ee!==W)&&(s.blendColor(xt.r,xt.g,xt.b,ee),k.copy(xt),W=ee),x=V,P=!1}function H(V,Fe){V.side===Ii?ve(s.CULL_FACE):de(s.CULL_FACE);let Ce=V.side===Di;Fe&&(Ce=!Ce),Tt(Ce),V.blending===$n&&V.transparent===!1?Ht(Ln):Ht(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),u.setFunc(V.depthFunc),u.setTest(V.depthTest),u.setMask(V.depthWrite),o.setMask(V.colorWrite);let Le=V.stencilWrite;h.setTest(Le),Le&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Qe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(V){I!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),I=V)}function Ct(V){V!==p0?(de(s.CULL_FACE),V!==G&&(V===ch?s.cullFace(s.BACK):V===m0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),G=V}function Yt(V){V!==ie&&(ue&&s.lineWidth(V),ie=V)}function Qe(V,Fe,Ce){V?(de(s.POLYGON_OFFSET_FILL),(se!==Fe||ce!==Ce)&&(s.polygonOffset(Fe,Ce),se=Fe,ce=Ce)):ve(s.POLYGON_OFFSET_FILL)}function be(V){V?de(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function et(V){V===void 0&&(V=s.TEXTURE0+me-1),Ae!==V&&(s.activeTexture(V),Ae=V)}function yt(V,Fe,Ce){Ce===void 0&&(Ae===null?Ce=s.TEXTURE0+me-1:Ce=Ae);let Le=we[Ce];Le===void 0&&(Le={type:void 0,texture:void 0},we[Ce]=Le),(Le.type!==V||Le.texture!==Fe)&&(Ae!==Ce&&(s.activeTexture(Ce),Ae=Ce),s.bindTexture(V,Fe||j[V]),Le.type=V,Le.texture=Fe)}function z(){let V=we[Ae];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ne(){try{s.compressedTexImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function pe(){try{s.texSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ye(){try{s.texSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function je(){try{s.compressedTexSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Oe(){try{s.texStorage2D(...arguments)}catch(V){V("WebGLState:",V)}}function lt(){try{s.texStorage3D(...arguments)}catch(V){V("WebGLState:",V)}}function tt(){try{s.texImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function Me(){try{s.texImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Te(V){$.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),$.copy(V))}function rt(V){fe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),fe.copy(V))}function it(V,Fe){let Ce=d.get(Fe);Ce===void 0&&(Ce=new WeakMap,d.set(Fe,Ce));let Le=Ce.get(V);Le===void 0&&(Le=s.getUniformBlockIndex(Fe,V.name),Ce.set(V,Le))}function Pe(V,Fe){let Le=d.get(Fe).get(V);m.get(Fe)!==Le&&(s.uniformBlockBinding(Fe,Le,V.__bindingPointIndex),m.set(Fe,Le))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},Ae=null,we={},b={},v=new WeakMap,g=[],w=null,R=!1,x=null,T=null,D=null,N=null,U=null,B=null,F=null,k=new gt(0,0,0),W=0,P=!1,I=null,G=null,ie=null,se=null,ce=null,$.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),u.reset(),h.reset()}return{buffers:{color:o,depth:u,stencil:h},enable:de,disable:ve,bindFramebuffer:Be,drawBuffers:Ue,useProgram:Ke,setBlending:Ht,setMaterial:H,setFlipSided:Tt,setCullFace:Ct,setLineWidth:Yt,setPolygonOffset:Qe,setScissorTest:be,activeTexture:et,bindTexture:yt,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:ne,texImage2D:tt,texImage3D:Me,updateUBOMapping:it,uniformBlockBinding:Pe,texStorage2D:Oe,texStorage3D:lt,texSubImage2D:pe,texSubImage3D:ye,compressedTexSubImage2D:K,compressedTexSubImage3D:je,scissor:Te,viewport:rt,reset:We}}function J_(s,e,t,n,a,o,u){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new at,y=new WeakMap,b,v=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function w(z,C){return g?new OffscreenCanvas(z,C):Fr("canvas")}function R(z,C,ne){let pe=1,ye=yt(z);if((ye.width>ne||ye.height>ne)&&(pe=ne/Math.max(ye.width,ye.height)),pe<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let K=Math.floor(pe*ye.width),je=Math.floor(pe*ye.height);b===void 0&&(b=w(K,je));let Oe=C?w(K,je):b;return Oe.width=K,Oe.height=je,Oe.getContext("2d").drawImage(z,0,0,K,je),vt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+K+"x"+je+")."),Oe}else return"data"in z&&vt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),z;return z}function x(z){return z.generateMipmaps}function T(z){s.generateMipmap(z)}function D(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(z,C,ne,pe,ye=!1){if(z!==null){if(s[z]!==void 0)return s[z];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let K=C;if(C===s.RED&&(ne===s.FLOAT&&(K=s.R32F),ne===s.HALF_FLOAT&&(K=s.R16F),ne===s.UNSIGNED_BYTE&&(K=s.R8)),C===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(K=s.R8UI),ne===s.UNSIGNED_SHORT&&(K=s.R16UI),ne===s.UNSIGNED_INT&&(K=s.R32UI),ne===s.BYTE&&(K=s.R8I),ne===s.SHORT&&(K=s.R16I),ne===s.INT&&(K=s.R32I)),C===s.RG&&(ne===s.FLOAT&&(K=s.RG32F),ne===s.HALF_FLOAT&&(K=s.RG16F),ne===s.UNSIGNED_BYTE&&(K=s.RG8)),C===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(K=s.RG8UI),ne===s.UNSIGNED_SHORT&&(K=s.RG16UI),ne===s.UNSIGNED_INT&&(K=s.RG32UI),ne===s.BYTE&&(K=s.RG8I),ne===s.SHORT&&(K=s.RG16I),ne===s.INT&&(K=s.RG32I)),C===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(K=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(K=s.RGB16UI),ne===s.UNSIGNED_INT&&(K=s.RGB32UI),ne===s.BYTE&&(K=s.RGB8I),ne===s.SHORT&&(K=s.RGB16I),ne===s.INT&&(K=s.RGB32I)),C===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),ne===s.UNSIGNED_INT&&(K=s.RGBA32UI),ne===s.BYTE&&(K=s.RGBA8I),ne===s.SHORT&&(K=s.RGBA16I),ne===s.INT&&(K=s.RGBA32I)),C===s.RGB&&(ne===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),C===s.RGBA){let je=ye?Nr:zt.getTransfer(pe);ne===s.FLOAT&&(K=s.RGBA32F),ne===s.HALF_FLOAT&&(K=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(K=je===Xt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function U(z,C){let ne;return z?C===null||C===Ds||C===Ja?ne=s.DEPTH24_STENCIL8:C===vn?ne=s.DEPTH32F_STENCIL8:C===Za&&(ne=s.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ds||C===Ja?ne=s.DEPTH_COMPONENT24:C===vn?ne=s.DEPTH_COMPONENT32F:C===Za&&(ne=s.DEPTH_COMPONENT16),ne}function B(z,C){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==Xi&&z.minFilter!==Qi?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function F(z){let C=z.target;C.removeEventListener("dispose",F),W(C),C.isVideoTexture&&y.delete(C)}function k(z){let C=z.target;C.removeEventListener("dispose",k),I(C)}function W(z){let C=n.get(z);if(C.__webglInit===void 0)return;let ne=z.source,pe=v.get(ne);if(pe){let ye=pe[C.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&P(z),Object.keys(pe).length===0&&v.delete(ne)}n.remove(z)}function P(z){let C=n.get(z);s.deleteTexture(C.__webglTexture);let ne=z.source,pe=v.get(ne);delete pe[C.__cacheKey],u.memory.textures--}function I(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(C.__webglFramebuffer[pe]))for(let ye=0;ye<C.__webglFramebuffer[pe].length;ye++)s.deleteFramebuffer(C.__webglFramebuffer[pe][ye]);else s.deleteFramebuffer(C.__webglFramebuffer[pe]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[pe])}else{if(Array.isArray(C.__webglFramebuffer))for(let pe=0;pe<C.__webglFramebuffer.length;pe++)s.deleteFramebuffer(C.__webglFramebuffer[pe]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pe=0;pe<C.__webglColorRenderbuffer.length;pe++)C.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[pe]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ne=z.textures;for(let pe=0,ye=ne.length;pe<ye;pe++){let K=n.get(ne[pe]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),u.memory.textures--),n.remove(ne[pe])}n.remove(z)}let G=0;function ie(){G=0}function se(){let z=G;return z>=a.maxTextures&&vt("WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+a.maxTextures),G+=1,z}function ce(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function me(z,C){let ne=n.get(z);if(z.isVideoTexture&&be(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ne.__version!==z.version){let pe=z.image;if(pe===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(ne,z,C);return}}else z.isExternalTexture&&(ne.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+C)}function ue(z,C){let ne=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ne.__version!==z.version){j(ne,z,C);return}else z.isExternalTexture&&(ne.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+C)}function Re(z,C){let ne=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ne.__version!==z.version){j(ne,z,C);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+C)}function X(z,C){let ne=n.get(z);if(z.version>0&&ne.__version!==z.version){de(ne,z,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+C)}let Ae={[Nc]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[Uc]:s.MIRRORED_REPEAT},we={[Xi]:s.NEAREST,[G0]:s.NEAREST_MIPMAP_NEAREST,[lo]:s.NEAREST_MIPMAP_LINEAR,[Qi]:s.LINEAR,[Al]:s.LINEAR_MIPMAP_NEAREST,[Ls]:s.LINEAR_MIPMAP_LINEAR},st={[X0]:s.NEVER,[Q0]:s.ALWAYS,[Y0]:s.LESS,[bh]:s.LEQUAL,[Z0]:s.EQUAL,[K0]:s.GEQUAL,[J0]:s.GREATER,[$0]:s.NOTEQUAL};function _t(z,C){if(C.type===vn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Qi||C.magFilter===Al||C.magFilter===lo||C.magFilter===Ls||C.minFilter===Qi||C.minFilter===Al||C.minFilter===lo||C.minFilter===Ls)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,Ae[C.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,Ae[C.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,Ae[C.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,we[C.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,we[C.minFilter]),C.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,st[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xi||C.minFilter!==lo&&C.minFilter!==Ls||C.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,a.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function $(z,C){let ne=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",F));let pe=C.source,ye=v.get(pe);ye===void 0&&(ye={},v.set(pe,ye));let K=ce(C);if(K!==z.__cacheKey){ye[K]===void 0&&(ye[K]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),ye[K].usedTimes++;let je=ye[z.__cacheKey];je!==void 0&&(ye[z.__cacheKey].usedTimes--,je.usedTimes===0&&P(C)),z.__cacheKey=K,z.__webglTexture=ye[K].texture}return ne}function fe(z,C,ne){return Math.floor(Math.floor(z/ne)/C)}function Se(z,C,ne,pe){let K=z.updateRanges;if(K.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,ne,pe,C.data);else{K.sort((Me,Te)=>Me.start-Te.start);let je=0;for(let Me=1;Me<K.length;Me++){let Te=K[je],rt=K[Me],it=Te.start+Te.count,Pe=fe(rt.start,C.width,4),We=fe(Te.start,C.width,4);rt.start<=it+1&&Pe===We&&fe(rt.start+rt.count-1,C.width,4)===Pe?Te.count=Math.max(Te.count,rt.start+rt.count-Te.start):(++je,K[je]=rt)}K.length=je+1;let Oe=s.getParameter(s.UNPACK_ROW_LENGTH),lt=s.getParameter(s.UNPACK_SKIP_PIXELS),tt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Me=0,Te=K.length;Me<Te;Me++){let rt=K[Me],it=Math.floor(rt.start/4),Pe=Math.ceil(rt.count/4),We=it%C.width,V=Math.floor(it/C.width),Fe=Pe,Ce=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,We,V,Fe,Ce,ne,pe,C.data)}z.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,tt)}}function j(z,C,ne){let pe=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pe=s.TEXTURE_3D);let ye=$(z,C),K=C.source;t.bindTexture(pe,z.__webglTexture,s.TEXTURE0+ne);let je=n.get(K);if(K.version!==je.__version||ye===!0){t.activeTexture(s.TEXTURE0+ne);let Oe=zt.getPrimaries(zt.workingColorSpace),lt=C.colorSpace===is?null:zt.getPrimaries(C.colorSpace),tt=C.colorSpace===is||Oe===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Me=R(C.image,!1,a.maxTextureSize);Me=et(C,Me);let Te=o.convert(C.format,C.colorSpace),rt=o.convert(C.type),it=N(C.internalFormat,Te,rt,C.colorSpace,C.isVideoTexture);_t(pe,C);let Pe,We=C.mipmaps,V=C.isVideoTexture!==!0,Fe=je.__version===void 0||ye===!0,Ce=K.dataReady,Le=B(C,Me);if(C.isDepthTexture)it=U(C.format===$a,C.type),Fe&&(V?t.texStorage2D(s.TEXTURE_2D,1,it,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,Te,rt,null));else if(C.isDataTexture)if(We.length>0){V&&Fe&&t.texStorage2D(s.TEXTURE_2D,Le,it,We[0].width,We[0].height);for(let Ee=0,xe=We.length;Ee<xe;Ee++)Pe=We[Ee],V?Ce&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Pe.width,Pe.height,Te,rt,Pe.data):t.texImage2D(s.TEXTURE_2D,Ee,it,Pe.width,Pe.height,0,Te,rt,Pe.data);C.generateMipmaps=!1}else V?(Fe&&t.texStorage2D(s.TEXTURE_2D,Le,it,Me.width,Me.height),Ce&&Se(C,Me,Te,rt)):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,Te,rt,Me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,it,We[0].width,We[0].height,Me.depth);for(let Ee=0,xe=We.length;Ee<xe;Ee++)if(Pe=We[Ee],C.format!==on)if(Te!==null)if(V){if(Ce)if(C.layerUpdates.size>0){let qe=Rh(Pe.width,Pe.height,C.format,C.type);for(let xt of C.layerUpdates){let ee=Pe.data.subarray(xt*qe/Pe.data.BYTES_PER_ELEMENT,(xt+1)*qe/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,xt,Pe.width,Pe.height,1,Te,ee)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Pe.width,Pe.height,Me.depth,Te,Pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,it,Pe.width,Pe.height,Me.depth,0,Pe.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Pe.width,Pe.height,Me.depth,Te,rt,Pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,it,Pe.width,Pe.height,Me.depth,0,Te,rt,Pe.data)}else{V&&Fe&&t.texStorage2D(s.TEXTURE_2D,Le,it,We[0].width,We[0].height);for(let Ee=0,xe=We.length;Ee<xe;Ee++)Pe=We[Ee],C.format!==on?Te!==null?V?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,Pe.width,Pe.height,Te,Pe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,it,Pe.width,Pe.height,0,Pe.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ce&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Pe.width,Pe.height,Te,rt,Pe.data):t.texImage2D(s.TEXTURE_2D,Ee,it,Pe.width,Pe.height,0,Te,rt,Pe.data)}else if(C.isDataArrayTexture)if(V){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,it,Me.width,Me.height,Me.depth),Ce)if(C.layerUpdates.size>0){let Ee=Rh(Me.width,Me.height,C.format,C.type);for(let xe of C.layerUpdates){let qe=Me.data.subarray(xe*Ee/Me.data.BYTES_PER_ELEMENT,(xe+1)*Ee/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,Me.width,Me.height,1,Te,rt,qe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Te,rt,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,it,Me.width,Me.height,Me.depth,0,Te,rt,Me.data);else if(C.isData3DTexture)V?(Fe&&t.texStorage3D(s.TEXTURE_3D,Le,it,Me.width,Me.height,Me.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Te,rt,Me.data)):t.texImage3D(s.TEXTURE_3D,0,it,Me.width,Me.height,Me.depth,0,Te,rt,Me.data);else if(C.isFramebufferTexture){if(Fe)if(V)t.texStorage2D(s.TEXTURE_2D,Le,it,Me.width,Me.height);else{let Ee=Me.width,xe=Me.height;for(let qe=0;qe<Le;qe++)t.texImage2D(s.TEXTURE_2D,qe,it,Ee,xe,0,Te,rt,null),Ee>>=1,xe>>=1}}else if(We.length>0){if(V&&Fe){let Ee=yt(We[0]);t.texStorage2D(s.TEXTURE_2D,Le,it,Ee.width,Ee.height)}for(let Ee=0,xe=We.length;Ee<xe;Ee++)Pe=We[Ee],V?Ce&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Te,rt,Pe):t.texImage2D(s.TEXTURE_2D,Ee,it,Te,rt,Pe);C.generateMipmaps=!1}else if(V){if(Fe){let Ee=yt(Me);t.texStorage2D(s.TEXTURE_2D,Le,it,Ee.width,Ee.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,rt,Me)}else t.texImage2D(s.TEXTURE_2D,0,it,Te,rt,Me);x(C)&&T(pe),je.__version=K.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function de(z,C,ne){if(C.image.length!==6)return;let pe=$(z,C),ye=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+ne);let K=n.get(ye);if(ye.version!==K.__version||pe===!0){t.activeTexture(s.TEXTURE0+ne);let je=zt.getPrimaries(zt.workingColorSpace),Oe=C.colorSpace===is?null:zt.getPrimaries(C.colorSpace),lt=C.colorSpace===is||je===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Me=C.image[0]&&C.image[0].isDataTexture,Te=[];for(let xe=0;xe<6;xe++)!tt&&!Me?Te[xe]=R(C.image[xe],!0,a.maxCubemapSize):Te[xe]=Me?C.image[xe].image:C.image[xe],Te[xe]=et(C,Te[xe]);let rt=Te[0],it=o.convert(C.format,C.colorSpace),Pe=o.convert(C.type),We=N(C.internalFormat,it,Pe,C.colorSpace),V=C.isVideoTexture!==!0,Fe=K.__version===void 0||pe===!0,Ce=ye.dataReady,Le=B(C,rt);_t(s.TEXTURE_CUBE_MAP,C);let Ee;if(tt){V&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,We,rt.width,rt.height);for(let xe=0;xe<6;xe++){Ee=Te[xe].mipmaps;for(let qe=0;qe<Ee.length;qe++){let xt=Ee[qe];C.format!==on?it!==null?V?Ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,xt.width,xt.height,it,xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,We,xt.width,xt.height,0,xt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,xt.width,xt.height,it,Pe,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,We,xt.width,xt.height,0,it,Pe,xt.data)}}}else{if(Ee=C.mipmaps,V&&Fe){Ee.length>0&&Le++;let xe=yt(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,We,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Me){V?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te[xe].width,Te[xe].height,it,Pe,Te[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,We,Te[xe].width,Te[xe].height,0,it,Pe,Te[xe].data);for(let qe=0;qe<Ee.length;qe++){let ee=Ee[qe].image[xe].image;V?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,ee.width,ee.height,it,Pe,ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,We,ee.width,ee.height,0,it,Pe,ee.data)}}else{V?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,it,Pe,Te[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,We,it,Pe,Te[xe]);for(let qe=0;qe<Ee.length;qe++){let xt=Ee[qe];V?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,it,Pe,xt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,We,it,Pe,xt.image[xe])}}}x(C)&&T(s.TEXTURE_CUBE_MAP),K.__version=ye.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ve(z,C,ne,pe,ye,K){let je=o.convert(ne.format,ne.colorSpace),Oe=o.convert(ne.type),lt=N(ne.internalFormat,je,Oe,ne.colorSpace),tt=n.get(C),Me=n.get(ne);if(Me.__renderTarget=C,!tt.__hasExternalTextures){let Te=Math.max(1,C.width>>K),rt=Math.max(1,C.height>>K);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,K,lt,Te,rt,C.depth,0,je,Oe,null):t.texImage2D(ye,K,lt,Te,rt,0,je,Oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),Qe(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ye,Me.__webglTexture,0,Yt(C)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,ye,Me.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(z,C,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,z),C.depthBuffer){let pe=C.depthTexture,ye=pe&&pe.isDepthTexture?pe.type:null,K=U(C.stencilBuffer,ye),je=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=Yt(C);Qe(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,K,C.width,C.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,K,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,K,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,je,s.RENDERBUFFER,z)}else{let pe=C.textures;for(let ye=0;ye<pe.length;ye++){let K=pe[ye],je=o.convert(K.format,K.colorSpace),Oe=o.convert(K.type),lt=N(K.internalFormat,je,Oe,K.colorSpace),tt=Yt(C);ne&&Qe(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,lt,C.width,C.height):Qe(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,lt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,lt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(C.depthTexture);pe.__renderTarget=C,(!pe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),me(C.depthTexture,0);let ye=pe.__webglTexture,K=Yt(C);if(C.depthTexture.format===za)Qe(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(C.depthTexture.format===$a)Qe(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Ke(z){let C=n.get(z),ne=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let pe=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pe){let ye=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pe.removeEventListener("dispose",ye)};pe.addEventListener("dispose",ye),C.__depthDisposeCallback=ye}C.__boundDepthTexture=pe}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let pe=z.texture.mipmaps;pe&&pe.length>0?Ue(C.__webglFramebuffer[0],z):Ue(C.__webglFramebuffer,z)}else if(ne){C.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[pe]),C.__webglDepthbuffer[pe]===void 0)C.__webglDepthbuffer[pe]=s.createRenderbuffer(),Be(C.__webglDepthbuffer[pe],z,!1);else{let ye=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,K)}}else{let pe=z.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Be(C.__webglDepthbuffer,z,!1);else{let ye=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,K)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(z,C,ne){let pe=n.get(z);C!==void 0&&ve(pe.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Ke(z)}function St(z){let C=z.texture,ne=n.get(z),pe=n.get(C);z.addEventListener("dispose",k);let ye=z.textures,K=z.isWebGLCubeRenderTarget===!0,je=ye.length>1;if(je||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=C.version,u.memory.textures++),K){ne.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer[Oe]=[];for(let lt=0;lt<C.mipmaps.length;lt++)ne.__webglFramebuffer[Oe][lt]=s.createFramebuffer()}else ne.__webglFramebuffer[Oe]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Oe=0;Oe<C.mipmaps.length;Oe++)ne.__webglFramebuffer[Oe]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(je)for(let Oe=0,lt=ye.length;Oe<lt;Oe++){let tt=n.get(ye[Oe]);tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture(),u.memory.textures++)}if(z.samples>0&&Qe(z)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Oe=0;Oe<ye.length;Oe++){let lt=ye[Oe];ne.__webglColorRenderbuffer[Oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Oe]);let tt=o.convert(lt.format,lt.colorSpace),Me=o.convert(lt.type),Te=N(lt.internalFormat,tt,Me,lt.colorSpace,z.isXRRenderTarget===!0),rt=Yt(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,Te,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Be(ne.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),_t(s.TEXTURE_CUBE_MAP,C);for(let Oe=0;Oe<6;Oe++)if(C.mipmaps&&C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ve(ne.__webglFramebuffer[Oe][lt],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt);else ve(ne.__webglFramebuffer[Oe],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);x(C)&&T(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Oe=0,lt=ye.length;Oe<lt;Oe++){let tt=ye[Oe],Me=n.get(tt),Te=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Te=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,Me.__webglTexture),_t(Te,tt),ve(ne.__webglFramebuffer,z,tt,s.COLOR_ATTACHMENT0+Oe,Te,0),x(tt)&&T(Te)}t.unbindTexture()}else{let Oe=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Oe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,pe.__webglTexture),_t(Oe,C),C.mipmaps&&C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ve(ne.__webglFramebuffer[lt],z,C,s.COLOR_ATTACHMENT0,Oe,lt);else ve(ne.__webglFramebuffer,z,C,s.COLOR_ATTACHMENT0,Oe,0);x(C)&&T(Oe),t.unbindTexture()}z.depthBuffer&&Ke(z)}function Ht(z){let C=z.textures;for(let ne=0,pe=C.length;ne<pe;ne++){let ye=C[ne];if(x(ye)){let K=D(z),je=n.get(ye).__webglTexture;t.bindTexture(K,je),T(K),t.unbindTexture()}}}let H=[],Tt=[];function Ct(z){if(z.samples>0){if(Qe(z)===!1){let C=z.textures,ne=z.width,pe=z.height,ye=s.COLOR_BUFFER_BIT,K=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,je=n.get(z),Oe=C.length>1;if(Oe)for(let tt=0;tt<C.length;tt++)t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);let lt=z.texture.mipmaps;lt&&lt.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let tt=0;tt<C.length;tt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),Oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,je.__webglColorRenderbuffer[tt]);let Me=n.get(C[tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Me,0)}s.blitFramebuffer(0,0,ne,pe,0,0,ne,pe,ye,s.NEAREST),m===!0&&(H.length=0,Tt.length=0,H.push(s.COLOR_ATTACHMENT0+tt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(H.push(K),Tt.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Oe)for(let tt=0;tt<C.length;tt++){t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,je.__webglColorRenderbuffer[tt]);let Me=n.get(C[tt]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,Me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){let C=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Yt(z){return Math.min(a.maxSamples,z.samples)}function Qe(z){let C=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function be(z){let C=u.render.frame;y.get(z)!==C&&(y.set(z,C),z.update())}function et(z,C){let ne=z.colorSpace,pe=z.format,ye=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ne!==js&&ne!==is&&(zt.getTransfer(ne)===Xt?(pe!==on||ye!==xn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",ne)),C}function yt(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(d.width=z.naturalWidth||z.width,d.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(d.width=z.displayWidth,d.height=z.displayHeight):(d.width=z.width,d.height=z.height),d}this.allocateTextureUnit=se,this.resetTextureUnits=ie,this.setTexture2D=me,this.setTexture2DArray=ue,this.setTexture3D=Re,this.setTextureCube=X,this.rebindTextures=Ft,this.setupRenderTarget=St,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Qe}function $_(s,e){function t(n,a=is){let o,u=zt.getTransfer(a);if(n===xn)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return s.BYTE;if(n===mh)return s.SHORT;if(n===Za)return s.UNSIGNED_SHORT;if(n===wl)return s.INT;if(n===Ds)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===aa)return s.HALF_FLOAT;if(n===vh)return s.ALPHA;if(n===_h)return s.RGB;if(n===on)return s.RGBA;if(n===za)return s.DEPTH_COMPONENT;if(n===$a)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===Pl)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===uo||n===fo||n===ho||n===po)if(u===Xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===uo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===uo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Nl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Bl||n===kl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===zl||n===Bl)return u===Xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===kl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===eu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Vl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return u===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tu||n===iu||n===nu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===tu)return u===Xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===iu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===au||n===ru||n===ou)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===su)return o.COMPRESSED_RED_RGTC1_EXT;if(n===au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ru)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ou)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ja?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yi({vertexShader:K_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Kn{constructor(e,t){super();let n=this,a=null,o=1,u=null,h="local-floor",m=1,d=null,y=null,b=null,v=null,g=null,w=null,R=typeof XRWebGLBinding!="undefined",x=new Vh,T={},D=t.getContextAttributes(),N=null,U=null,B=[],F=[],k=new at,W=null,P=new Li;P.viewport=new qt;let I=new Li;I.viewport=new qt;let G=[P,I],ie=new dl,se=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=B[j];return de===void 0&&(de=new Ha,B[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=B[j];return de===void 0&&(de=new Ha,B[j]=de),de.getGripSpace()},this.getHand=function(j){let de=B[j];return de===void 0&&(de=new Ha,B[j]=de),de.getHandSpace()};function me(j){let de=F.indexOf(j.inputSource);if(de===-1)return;let ve=B[de];ve!==void 0&&(ve.update(j.inputSource,j.frame,d||u),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function ue(){a.removeEventListener("select",me),a.removeEventListener("selectstart",me),a.removeEventListener("selectend",me),a.removeEventListener("squeeze",me),a.removeEventListener("squeezestart",me),a.removeEventListener("squeezeend",me),a.removeEventListener("end",ue),a.removeEventListener("inputsourceschange",Re);for(let j=0;j<B.length;j++){let de=F[j];de!==null&&(F[j]=null,B[j].disconnect(de))}se=null,ce=null,x.reset();for(let j in T)delete T[j];e.setRenderTarget(N),g=null,v=null,b=null,a=null,U=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){h=j,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(j){d=j},this.getBaseLayer=function(){return v!==null?v:g},this.getBinding=function(){return b===null&&R&&(b=new XRWebGLBinding(a,t)),b},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(N=e.getRenderTarget(),a.addEventListener("select",me),a.addEventListener("selectstart",me),a.addEventListener("selectend",me),a.addEventListener("squeeze",me),a.addEventListener("squeezestart",me),a.addEventListener("squeezeend",me),a.addEventListener("end",ue),a.addEventListener("inputsourceschange",Re),D.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(k),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Be=null,Ue=null;D.depth&&(Ue=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=D.stencil?$a:za,Be=D.stencil?Ja:Ds);let Ke={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:o};b=this.getBinding(),v=b.createProjectionLayer(Ke),a.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new En(v.textureWidth,v.textureHeight,{format:on,type:xn,depthTexture:new $r(v.textureWidth,v.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{let ve={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),U=new En(g.framebufferWidth,g.framebufferHeight,{format:on,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),d=null,u=await a.requestReferenceSpace(h),Se.setContext(a),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Re(j){for(let de=0;de<j.removed.length;de++){let ve=j.removed[de],Be=F.indexOf(ve);Be>=0&&(F[Be]=null,B[Be].disconnect(ve))}for(let de=0;de<j.added.length;de++){let ve=j.added[de],Be=F.indexOf(ve);if(Be===-1){for(let Ke=0;Ke<B.length;Ke++)if(Ke>=F.length){F.push(ve),Be=Ke;break}else if(F[Ke]===null){F[Ke]=ve,Be=Ke;break}if(Be===-1)break}let Ue=B[Be];Ue&&Ue.connect(ve)}}let X=new q,Ae=new q;function we(j,de,ve){X.setFromMatrixPosition(de.matrixWorld),Ae.setFromMatrixPosition(ve.matrixWorld);let Be=X.distanceTo(Ae),Ue=de.projectionMatrix.elements,Ke=ve.projectionMatrix.elements,Ft=Ue[14]/(Ue[10]-1),St=Ue[14]/(Ue[10]+1),Ht=(Ue[9]+1)/Ue[5],H=(Ue[9]-1)/Ue[5],Tt=(Ue[8]-1)/Ue[0],Ct=(Ke[8]+1)/Ke[0],Yt=Ft*Tt,Qe=Ft*Ct,be=Be/(-Tt+Ct),et=be*-Tt;if(de.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(et),j.translateZ(be),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ue[10]===-1)j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let yt=Ft+be,z=St+be,C=Yt-et,ne=Qe+(Be-et),pe=Ht*St/z*yt,ye=H*St/z*yt;j.projectionMatrix.makePerspective(C,ne,pe,ye,yt,z),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function st(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let de=j.near,ve=j.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),ie.near=I.near=P.near=de,ie.far=I.far=P.far=ve,(se!==ie.near||ce!==ie.far)&&(a.updateRenderState({depthNear:ie.near,depthFar:ie.far}),se=ie.near,ce=ie.far),ie.layers.mask=j.layers.mask|6,P.layers.mask=ie.layers.mask&3,I.layers.mask=ie.layers.mask&5;let Be=j.parent,Ue=ie.cameras;st(ie,Be);for(let Ke=0;Ke<Ue.length;Ke++)st(Ue[Ke],Be);Ue.length===2?we(ie,P,I):ie.projectionMatrix.copy(P.projectionMatrix),_t(j,ie,Be)};function _t(j,de,ve){ve===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(v===null&&g===null))return m},this.setFoveation=function(j){m=j,v!==null&&(v.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ie)},this.getCameraTexture=function(j){return T[j]};let $=null;function fe(j,de){if(y=de.getViewerPose(d||u),w=de,y!==null){let ve=y.views;g!==null&&(e.setRenderTargetFramebuffer(U,g.framebuffer),e.setRenderTarget(U));let Be=!1;ve.length!==ie.cameras.length&&(ie.cameras.length=0,Be=!0);for(let St=0;St<ve.length;St++){let Ht=ve[St],H=null;if(g!==null)H=g.getViewport(Ht);else{let Ct=b.getViewSubImage(v,Ht);H=Ct.viewport,St===0&&(e.setRenderTargetTextures(U,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(U))}let Tt=G[St];Tt===void 0&&(Tt=new Li,Tt.layers.enable(St),Tt.viewport=new qt,G[St]=Tt),Tt.matrix.fromArray(Ht.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Ht.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(H.x,H.y,H.width,H.height),St===0&&(ie.matrix.copy(Tt.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),Be===!0&&ie.cameras.push(Tt)}let Ue=a.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){b=n.getBinding();let St=b.getDepthInformation(ve[0]);St&&St.isValid&&St.texture&&x.init(St,a.renderState)}if(Ue&&Ue.includes("camera-access")&&R){e.state.unbindTexture(),b=n.getBinding();for(let St=0;St<ve.length;St++){let Ht=ve[St].camera;if(Ht){let H=T[Ht];H||(H=new Kr,T[Ht]=H);let Tt=b.getCameraImage(Ht);H.sourceTexture=Tt}}}}for(let ve=0;ve<B.length;ve++){let Be=F[ve],Ue=B[ve];Be!==null&&Ue!==void 0&&Ue.update(Be,de,d||u)}$&&$(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),w=null}let Se=new wm;Se.setAnimationLoop(fe),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}},ca=new gn,j_=new Bt;function ey(s,e){function t(x,T){x.matrixAutoUpdate===!0&&x.updateMatrix(),T.value.copy(x.matrix)}function n(x,T){T.color.getRGB(x.fogColor.value,Ah(s)),T.isFog?(x.fogNear.value=T.near,x.fogFar.value=T.far):T.isFogExp2&&(x.fogDensity.value=T.density)}function a(x,T,D,N,U){T.isMeshBasicMaterial||T.isMeshLambertMaterial?o(x,T):T.isMeshToonMaterial?(o(x,T),b(x,T)):T.isMeshPhongMaterial?(o(x,T),y(x,T)):T.isMeshStandardMaterial?(o(x,T),v(x,T),T.isMeshPhysicalMaterial&&g(x,T,U)):T.isMeshMatcapMaterial?(o(x,T),w(x,T)):T.isMeshDepthMaterial?o(x,T):T.isMeshDistanceMaterial?(o(x,T),R(x,T)):T.isMeshNormalMaterial?o(x,T):T.isLineBasicMaterial?(u(x,T),T.isLineDashedMaterial&&h(x,T)):T.isPointsMaterial?m(x,T,D,N):T.isSpriteMaterial?d(x,T):T.isShadowMaterial?(x.color.value.copy(T.color),x.opacity.value=T.opacity):T.isShaderMaterial&&(T.uniformsNeedUpdate=!1)}function o(x,T){x.opacity.value=T.opacity,T.color&&x.diffuse.value.copy(T.color),T.emissive&&x.emissive.value.copy(T.emissive).multiplyScalar(T.emissiveIntensity),T.map&&(x.map.value=T.map,t(T.map,x.mapTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.bumpMap&&(x.bumpMap.value=T.bumpMap,t(T.bumpMap,x.bumpMapTransform),x.bumpScale.value=T.bumpScale,T.side===Di&&(x.bumpScale.value*=-1)),T.normalMap&&(x.normalMap.value=T.normalMap,t(T.normalMap,x.normalMapTransform),x.normalScale.value.copy(T.normalScale),T.side===Di&&x.normalScale.value.negate()),T.displacementMap&&(x.displacementMap.value=T.displacementMap,t(T.displacementMap,x.displacementMapTransform),x.displacementScale.value=T.displacementScale,x.displacementBias.value=T.displacementBias),T.emissiveMap&&(x.emissiveMap.value=T.emissiveMap,t(T.emissiveMap,x.emissiveMapTransform)),T.specularMap&&(x.specularMap.value=T.specularMap,t(T.specularMap,x.specularMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest);let D=e.get(T),N=D.envMap,U=D.envMapRotation;N&&(x.envMap.value=N,ca.copy(U),ca.x*=-1,ca.y*=-1,ca.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ca.y*=-1,ca.z*=-1),x.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(ca)),x.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=T.reflectivity,x.ior.value=T.ior,x.refractionRatio.value=T.refractionRatio),T.lightMap&&(x.lightMap.value=T.lightMap,x.lightMapIntensity.value=T.lightMapIntensity,t(T.lightMap,x.lightMapTransform)),T.aoMap&&(x.aoMap.value=T.aoMap,x.aoMapIntensity.value=T.aoMapIntensity,t(T.aoMap,x.aoMapTransform))}function u(x,T){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,T.map&&(x.map.value=T.map,t(T.map,x.mapTransform))}function h(x,T){x.dashSize.value=T.dashSize,x.totalSize.value=T.dashSize+T.gapSize,x.scale.value=T.scale}function m(x,T,D,N){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,x.size.value=T.size*D,x.scale.value=N*.5,T.map&&(x.map.value=T.map,t(T.map,x.uvTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest)}function d(x,T){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,x.rotation.value=T.rotation,T.map&&(x.map.value=T.map,t(T.map,x.mapTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest)}function y(x,T){x.specular.value.copy(T.specular),x.shininess.value=Math.max(T.shininess,1e-4)}function b(x,T){T.gradientMap&&(x.gradientMap.value=T.gradientMap)}function v(x,T){x.metalness.value=T.metalness,T.metalnessMap&&(x.metalnessMap.value=T.metalnessMap,t(T.metalnessMap,x.metalnessMapTransform)),x.roughness.value=T.roughness,T.roughnessMap&&(x.roughnessMap.value=T.roughnessMap,t(T.roughnessMap,x.roughnessMapTransform)),T.envMap&&(x.envMapIntensity.value=T.envMapIntensity)}function g(x,T,D){x.ior.value=T.ior,T.sheen>0&&(x.sheenColor.value.copy(T.sheenColor).multiplyScalar(T.sheen),x.sheenRoughness.value=T.sheenRoughness,T.sheenColorMap&&(x.sheenColorMap.value=T.sheenColorMap,t(T.sheenColorMap,x.sheenColorMapTransform)),T.sheenRoughnessMap&&(x.sheenRoughnessMap.value=T.sheenRoughnessMap,t(T.sheenRoughnessMap,x.sheenRoughnessMapTransform))),T.clearcoat>0&&(x.clearcoat.value=T.clearcoat,x.clearcoatRoughness.value=T.clearcoatRoughness,T.clearcoatMap&&(x.clearcoatMap.value=T.clearcoatMap,t(T.clearcoatMap,x.clearcoatMapTransform)),T.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=T.clearcoatRoughnessMap,t(T.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),T.clearcoatNormalMap&&(x.clearcoatNormalMap.value=T.clearcoatNormalMap,t(T.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(T.clearcoatNormalScale),T.side===Di&&x.clearcoatNormalScale.value.negate())),T.dispersion>0&&(x.dispersion.value=T.dispersion),T.iridescence>0&&(x.iridescence.value=T.iridescence,x.iridescenceIOR.value=T.iridescenceIOR,x.iridescenceThicknessMinimum.value=T.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=T.iridescenceThicknessRange[1],T.iridescenceMap&&(x.iridescenceMap.value=T.iridescenceMap,t(T.iridescenceMap,x.iridescenceMapTransform)),T.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=T.iridescenceThicknessMap,t(T.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),T.transmission>0&&(x.transmission.value=T.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),T.transmissionMap&&(x.transmissionMap.value=T.transmissionMap,t(T.transmissionMap,x.transmissionMapTransform)),x.thickness.value=T.thickness,T.thicknessMap&&(x.thicknessMap.value=T.thicknessMap,t(T.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=T.attenuationDistance,x.attenuationColor.value.copy(T.attenuationColor)),T.anisotropy>0&&(x.anisotropyVector.value.set(T.anisotropy*Math.cos(T.anisotropyRotation),T.anisotropy*Math.sin(T.anisotropyRotation)),T.anisotropyMap&&(x.anisotropyMap.value=T.anisotropyMap,t(T.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=T.specularIntensity,x.specularColor.value.copy(T.specularColor),T.specularColorMap&&(x.specularColorMap.value=T.specularColorMap,t(T.specularColorMap,x.specularColorMapTransform)),T.specularIntensityMap&&(x.specularIntensityMap.value=T.specularIntensityMap,t(T.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,T){T.matcap&&(x.matcap.value=T.matcap)}function R(x,T){let D=e.get(T).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function ty(s,e,t,n){let a={},o={},u=[],h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(D,N){let U=N.program;n.uniformBlockBinding(D,U)}function d(D,N){let U=a[D.id];U===void 0&&(w(D),U=y(D),a[D.id]=U,D.addEventListener("dispose",x));let B=N.program;n.updateUBOMapping(D,B);let F=e.render.frame;o[D.id]!==F&&(v(D),o[D.id]=F)}function y(D){let N=b();D.__bindingPointIndex=N;let U=s.createBuffer(),B=D.__size,F=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,B,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,U),U}function b(){for(let D=0;D<h;D++)if(u.indexOf(D)===-1)return u.push(D),D;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(D){let N=a[D.id],U=D.uniforms,B=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let F=0,k=U.length;F<k;F++){let W=Array.isArray(U[F])?U[F]:[U[F]];for(let P=0,I=W.length;P<I;P++){let G=W[P];if(g(G,F,P,B)===!0){let ie=G.__offset,se=Array.isArray(G.value)?G.value:[G.value],ce=0;for(let me=0;me<se.length;me++){let ue=se[me],Re=R(ue);typeof ue=="number"||typeof ue=="boolean"?(G.__data[0]=ue,s.bufferSubData(s.UNIFORM_BUFFER,ie+ce,G.__data)):ue.isMatrix3?(G.__data[0]=ue.elements[0],G.__data[1]=ue.elements[1],G.__data[2]=ue.elements[2],G.__data[3]=0,G.__data[4]=ue.elements[3],G.__data[5]=ue.elements[4],G.__data[6]=ue.elements[5],G.__data[7]=0,G.__data[8]=ue.elements[6],G.__data[9]=ue.elements[7],G.__data[10]=ue.elements[8],G.__data[11]=0):(ue.toArray(G.__data,ce),ce+=Re.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(D,N,U,B){let F=D.value,k=N+"_"+U;if(B[k]===void 0)return typeof F=="number"||typeof F=="boolean"?B[k]=F:B[k]=F.clone(),!0;{let W=B[k];if(typeof F=="number"||typeof F=="boolean"){if(W!==F)return B[k]=F,!0}else if(W.equals(F)===!1)return W.copy(F),!0}return!1}function w(D){let N=D.uniforms,U=0,B=16;for(let k=0,W=N.length;k<W;k++){let P=Array.isArray(N[k])?N[k]:[N[k]];for(let I=0,G=P.length;I<G;I++){let ie=P[I],se=Array.isArray(ie.value)?ie.value:[ie.value];for(let ce=0,me=se.length;ce<me;ce++){let ue=se[ce],Re=R(ue),X=U%B,Ae=X%Re.boundary,we=X+Ae;U+=Ae,we!==0&&B-we<Re.storage&&(U+=B-we),ie.__data=new Float32Array(Re.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=U,U+=Re.storage}}}let F=U%B;return F>0&&(U+=B-F),D.__size=U,D.__cache={},this}function R(D){let N={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(N.boundary=4,N.storage=4):D.isVector2?(N.boundary=8,N.storage=8):D.isVector3||D.isColor?(N.boundary=16,N.storage=12):D.isVector4?(N.boundary=16,N.storage=16):D.isMatrix3?(N.boundary=48,N.storage=48):D.isMatrix4?(N.boundary=64,N.storage=64):D.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):vt("WebGLRenderer: Unsupported uniform value type.",D),N}function x(D){let N=D.target;N.removeEventListener("dispose",x);let U=u.indexOf(N.__bindingPointIndex);u.splice(U,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete o[N.id]}function T(){for(let D in a)s.deleteBuffer(a[D]);u=[],a={},o={}}return{bind:m,update:d,dispose:T}}var iy=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ns=null;function ny(){return ns===null&&(ns=new Xr(iy,32,32,Pl,aa),ns.minFilter=Qi,ns.magFilter=Qi,ns.wrapS=An,ns.wrapT=An,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var uu=class{constructor(e={}){let{canvas:t=j0(),context:n=null,depth:a=!0,stencil:o=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:d=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=u;let w=new Set([Dl,Ll,Il]),R=new Set([xn,Ds,Za,Ja,El,Cl]),x=new Uint32Array(4),T=new Int32Array(4),D=null,N=null,U=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,k=!1;this._outputColorSpace=Mi;let W=0,P=0,I=null,G=-1,ie=null,se=new qt,ce=new qt,me=null,ue=new gt(0),Re=0,X=t.width,Ae=t.height,we=1,st=null,_t=null,$=new qt(0,0,X,Ae),fe=new qt(0,0,X,Ae),Se=!1,j=new Xa,de=!1,ve=!1,Be=new Bt,Ue=new q,Ke=new qt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Ht(){return I===null?we:1}let H=n;function Tt(L,Q){return t.getContext(L,Q)}try{let L={alpha:!0,depth:a,stencil:o,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:d,powerPreference:y,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",qe,!1),H===null){let Q="webgl2";if(H=Tt(Q,L),H===null)throw Tt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw L("WebGLRenderer: "+L.message),L}let Ct,Yt,Qe,be,et,yt,z,C,ne,pe,ye,K,je,Oe,lt,tt,Me,Te,rt,it,Pe,We,V,Fe;function Ce(){Ct=new _v(H),Ct.init(),We=new $_(H,Ct),Yt=new uv(H,Ct,e,We),Qe=new Z_(H,Ct),Yt.reversedDepthBuffer&&v&&Qe.buffers.depth.setReversed(!0),be=new Mv(H),et=new U_,yt=new J_(H,Ct,Qe,et,Yt,We,be),z=new hv(F),C=new vv(F),ne=new wx(H),V=new cv(H,ne),pe=new yv(H,ne,be,V),ye=new Tv(H,pe,ne,be),rt=new Sv(H,Yt,yt),tt=new fv(et),K=new N_(F,z,C,Ct,Yt,V,tt),je=new ey(F,et),Oe=new O_,lt=new H_(Ct),Te=new ov(F,z,C,Qe,ye,g,m),Me=new X_(F,ye,Yt),Fe=new ty(H,be,Yt,Qe),it=new lv(H,Ct,be),Pe=new bv(H,Ct,be),be.programs=K.programs,F.capabilities=Yt,F.extensions=Ct,F.properties=et,F.renderLists=Oe,F.shadowMap=Me,F.state=Qe,F.info=be}Ce();let Le=new Gh(F,H);this.xr=Le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=Ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(L){L!==void 0&&(we=L,this.setSize(X,Ae,!1))},this.getSize=function(L){return L.set(X,Ae)},this.setSize=function(L,Q,re=!0){if(Le.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,Ae=Q,t.width=Math.floor(L*we),t.height=Math.floor(Q*we),re===!0&&(t.style.width=L+"px",t.style.height=Q+"px"),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(X*we,Ae*we).floor()},this.setDrawingBufferSize=function(L,Q,re){X=L,Ae=Q,we=re,t.width=Math.floor(L*re),t.height=Math.floor(Q*re),this.setViewport(0,0,L,Q)},this.getCurrentViewport=function(L){return L.copy(se)},this.getViewport=function(L){return L.copy($)},this.setViewport=function(L,Q,re,oe){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,Q,re,oe),Qe.viewport(se.copy($).multiplyScalar(we).round())},this.getScissor=function(L){return L.copy(fe)},this.setScissor=function(L,Q,re,oe){L.isVector4?fe.set(L.x,L.y,L.z,L.w):fe.set(L,Q,re,oe),Qe.scissor(ce.copy(fe).multiplyScalar(we).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(L){Qe.setScissorTest(Se=L)},this.setOpaqueSort=function(L){st=L},this.setTransparentSort=function(L){_t=L},this.getClearColor=function(L){return L.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,re=!0){let oe=0;if(L){let te=!1;if(I!==null){let De=I.texture.format;te=w.has(De)}if(te){let De=I.texture.type,Ge=R.has(De),Ze=Te.getClearColor(),Ve=Te.getClearAlpha(),ut=Ze.r,mt=Ze.g,ke=Ze.b;Ge?(x[0]=ut,x[1]=mt,x[2]=ke,x[3]=Ve,H.clearBufferuiv(H.COLOR,0,x)):(T[0]=ut,T[1]=mt,T[2]=ke,T[3]=Ve,H.clearBufferiv(H.COLOR,0,T))}else oe|=H.COLOR_BUFFER_BIT}Q&&(oe|=H.DEPTH_BUFFER_BIT),re&&(oe|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Te.dispose(),Oe.dispose(),lt.dispose(),et.dispose(),z.dispose(),C.dispose(),ye.dispose(),V.dispose(),Fe.dispose(),K.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",fi),Le.removeEventListener("sessionend",cn),yi.stop()};function Ee(L){L.preventDefault(),Th("WebGLRenderer: Context Lost."),k=!0}function xe(){Th("WebGLRenderer: Context Restored."),k=!1;let L=be.autoReset,Q=Me.enabled,re=Me.autoUpdate,oe=Me.needsUpdate,te=Me.type;Ce(),be.autoReset=L,Me.enabled=Q,Me.autoUpdate=re,Me.needsUpdate=oe,Me.type=te}function qe(L){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function xt(L){let Q=L.target;Q.removeEventListener("dispose",xt),ee(Q)}function ee(L){Dt(L),et.remove(L)}function Dt(L){let Q=et.get(L).programs;Q!==void 0&&(Q.forEach(function(re){K.releaseProgram(re)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,re,oe,te,De){Q===null&&(Q=Ft);let Ge=te.isMesh&&te.matrixWorld.determinant()<0,Ze=pu(L,Q,re,oe,te);Qe.setMaterial(oe,Ge);let Ve=re.index,ut=1;if(oe.wireframe===!0){if(Ve=pe.getWireframeAttribute(re),Ve===void 0)return;ut=2}let mt=re.drawRange,ke=re.attributes.position,At=mt.start*ut,Vt=(mt.start+mt.count)*ut;De!==null&&(At=Math.max(At,De.start*ut),Vt=Math.min(Vt,(De.start+De.count)*ut)),Ve!==null?(At=Math.max(At,0),Vt=Math.min(Vt,Ve.count)):ke!=null&&(At=Math.max(At,0),Vt=Math.min(Vt,ke.count));let ai=Vt-At;if(ai<0||ai===1/0)return;V.setup(te,oe,Ze,re,Ve);let Qt,Wt=it;if(Ve!==null&&(Qt=ne.get(Ve),Wt=Pe,Wt.setIndex(Qt)),te.isMesh)oe.wireframe===!0?(Qe.setLineWidth(oe.wireframeLinewidth*Ht()),Wt.setMode(H.LINES)):Wt.setMode(H.TRIANGLES);else if(te.isLine){let ft=oe.linewidth;ft===void 0&&(ft=1),Qe.setLineWidth(ft*Ht()),te.isLineSegments?Wt.setMode(H.LINES):te.isLineLoop?Wt.setMode(H.LINE_LOOP):Wt.setMode(H.LINE_STRIP)}else te.isPoints?Wt.setMode(H.POINTS):te.isSprite&&Wt.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)ka("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Wt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))Wt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let ft=te._multiDrawStarts,jt=te._multiDrawCounts,Nt=te._multiDrawCount,ci=Ve?ne.get(Ve).bytesPerElement:1,ge=et.get(oe).currentProgram.getUniforms();for(let hi=0;hi<Nt;hi++)ge.setValue(H,"_gl_DrawID",hi),Wt.render(ft[hi]/ci,jt[hi])}else if(te.isInstancedMesh)Wt.renderInstances(At,ai,te.count);else if(re.isInstancedBufferGeometry){let ft=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,jt=Math.min(re.instanceCount,ft);Wt.renderInstances(At,ai,jt)}else Wt.render(At,ai)};function Ot(L,Q,re){L.transparent===!0&&L.side===Ii&&L.forceSinglePass===!1?(L.side=Di,L.needsUpdate=!0,un(L,Q,re),L.side=Jn,L.needsUpdate=!0,un(L,Q,re),L.side=Ii):un(L,Q,re)}this.compile=function(L,Q,re=null){re===null&&(re=L),N=lt.get(re),N.init(Q),B.push(N),re.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(N.pushLight(te),te.castShadow&&N.pushShadow(te))}),L!==re&&L.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(N.pushLight(te),te.castShadow&&N.pushShadow(te))}),N.setupLights();let oe=new Set;return L.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let De=te.material;if(De)if(Array.isArray(De))for(let Ge=0;Ge<De.length;Ge++){let Ze=De[Ge];Ot(Ze,re,te),oe.add(Ze)}else Ot(De,re,te),oe.add(De)}),N=B.pop(),oe},this.compileAsync=function(L,Q,re=null){let oe=this.compile(L,Q,re);return new Promise(te=>{function De(){if(oe.forEach(function(Ge){et.get(Ge).currentProgram.isReady()&&oe.delete(Ge)}),oe.size===0){te(L);return}setTimeout(De,10)}Ct.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let kt=null;function mi(L){kt&&kt(L)}function fi(){yi.stop()}function cn(){yi.start()}let yi=new wm;yi.setAnimationLoop(mi),typeof self!="undefined"&&yi.setContext(self),this.setAnimationLoop=function(L){kt=L,Le.setAnimationLoop(L),L===null?yi.stop():yi.start()},Le.addEventListener("sessionstart",fi),Le.addEventListener("sessionend",cn),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Q),Q=Le.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,Q,I),N=lt.get(L,B.length),N.init(Q),B.push(N),Be.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),j.setFromProjectionMatrix(Be,mn,Q.reversedDepth),ve=this.localClippingEnabled,de=tt.init(this.clippingPlanes,ve),D=Oe.get(L,U.length),D.init(),U.push(D),Le.enabled===!0&&Le.isPresenting===!0){let De=F.xr.getDepthSensingMesh();De!==null&&Us(De,Q,-1/0,F.sortObjects)}Us(L,Q,0,F.sortObjects),D.finish(),F.sortObjects===!0&&D.sort(st,_t),St=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,St&&Te.addToRenderList(D,L),this.info.render.frame++,de===!0&&tt.beginShadows();let re=N.state.shadowsArray;Me.render(re,L,Q),de===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=D.opaque,te=D.transmissive;if(N.setupLights(),Q.isArrayCamera){let De=Q.cameras;if(te.length>0)for(let Ge=0,Ze=De.length;Ge<Ze;Ge++){let Ve=De[Ge];ir(oe,te,L,Ve)}St&&Te.render(L);for(let Ge=0,Ze=De.length;Ge<Ze;Ge++){let Ve=De[Ge];Fs(D,L,Ve,Ve.viewport)}}else te.length>0&&ir(oe,te,L,Q),St&&Te.render(L),Fs(D,L,Q);I!==null&&P===0&&(yt.updateMultisampleRenderTarget(I),yt.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(F,L,Q),V.resetDefaultState(),G=-1,ie=null,B.pop(),B.length>0?(N=B[B.length-1],de===!0&&tt.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,U.pop(),U.length>0?D=U[U.length-1]:D=null};function Us(L,Q,re,oe){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)N.pushLight(L),L.castShadow&&N.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||j.intersectsSprite(L)){oe&&Ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Be);let Ge=ye.update(L),Ze=L.material;Ze.visible&&D.push(L,Ge,Ze,re,Ke.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||j.intersectsObject(L))){let Ge=ye.update(L),Ze=L.material;if(oe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ke.copy(L.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Ke.copy(Ge.boundingSphere.center)),Ke.applyMatrix4(L.matrixWorld).applyMatrix4(Be)),Array.isArray(Ze)){let Ve=Ge.groups;for(let ut=0,mt=Ve.length;ut<mt;ut++){let ke=Ve[ut],At=Ze[ke.materialIndex];At&&At.visible&&D.push(L,Ge,At,re,Ke.z,ke)}}else Ze.visible&&D.push(L,Ge,Ze,re,Ke.z,null)}}let De=L.children;for(let Ge=0,Ze=De.length;Ge<Ze;Ge++)Us(De[Ge],Q,re,oe)}function Fs(L,Q,re,oe){let{opaque:te,transmissive:De,transparent:Ge}=L;N.setupLightsView(re),de===!0&&tt.setGlobalState(F.clippingPlanes,re),oe&&Qe.viewport(se.copy(oe)),te.length>0&&ln(te,Q,re),De.length>0&&ln(De,Q,re),Ge.length>0&&ln(Ge,Q,re),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function ir(L,Q,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[oe.id]===void 0&&(N.state.transmissionRenderTarget[oe.id]=new En(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?aa:xn,minFilter:Ls,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let De=N.state.transmissionRenderTarget[oe.id],Ge=oe.viewport||se;De.setSize(Ge.z*F.transmissionResolutionScale,Ge.w*F.transmissionResolutionScale);let Ze=F.getRenderTarget(),Ve=F.getActiveCubeFace(),ut=F.getActiveMipmapLevel();F.setRenderTarget(De),F.getClearColor(ue),Re=F.getClearAlpha(),Re<1&&F.setClearColor(16777215,.5),F.clear(),St&&Te.render(re);let mt=F.toneMapping;F.toneMapping=ts;let ke=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),N.setupLightsView(oe),de===!0&&tt.setGlobalState(F.clippingPlanes,oe),ln(L,re,oe),yt.updateMultisampleRenderTarget(De),yt.updateRenderTargetMipmap(De),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Vt=0,ai=Q.length;Vt<ai;Vt++){let Qt=Q[Vt],{object:Wt,geometry:ft,material:jt,group:Nt}=Qt;if(jt.side===Ii&&Wt.layers.test(oe.layers)){let ci=jt.side;jt.side=Di,jt.needsUpdate=!0,Zi(Wt,re,oe,ft,jt,Nt),jt.side=ci,jt.needsUpdate=!0,At=!0}}At===!0&&(yt.updateMultisampleRenderTarget(De),yt.updateRenderTargetMipmap(De))}F.setRenderTarget(Ze,Ve,ut),F.setClearColor(ue,Re),ke!==void 0&&(oe.viewport=ke),F.toneMapping=mt}function ln(L,Q,re){let oe=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,De=L.length;te<De;te++){let Ge=L[te],{object:Ze,geometry:Ve,group:ut}=Ge,mt=Ge.material;mt.allowOverride===!0&&oe!==null&&(mt=oe),Ze.layers.test(re.layers)&&Zi(Ze,Q,re,Ve,mt,ut)}}function Zi(L,Q,re,oe,te,De){L.onBeforeRender(F,Q,re,oe,te,De),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),te.onBeforeRender(F,Q,re,oe,L,De),te.transparent===!0&&te.side===Ii&&te.forceSinglePass===!1?(te.side=Di,te.needsUpdate=!0,F.renderBufferDirect(re,Q,oe,te,L,De),te.side=Jn,te.needsUpdate=!0,F.renderBufferDirect(re,Q,oe,te,L,De),te.side=Ii):F.renderBufferDirect(re,Q,oe,te,L,De),L.onAfterRender(F,Q,re,oe,te,De)}function un(L,Q,re){Q.isScene!==!0&&(Q=Ft);let oe=et.get(L),te=N.state.lights,De=N.state.shadowsArray,Ge=te.state.version,Ze=K.getParameters(L,te.state,De,Q,re),Ve=K.getProgramCacheKey(Ze),ut=oe.programs;oe.environment=L.isMeshStandardMaterial?Q.environment:null,oe.fog=Q.fog,oe.envMap=(L.isMeshStandardMaterial?C:z).get(L.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,ut===void 0&&(L.addEventListener("dispose",xt),ut=new Map,oe.programs=ut);let mt=ut.get(Ve);if(mt!==void 0){if(oe.currentProgram===mt&&oe.lightsStateVersion===Ge)return ua(L,Ze),mt}else Ze.uniforms=K.getUniforms(L),L.onBeforeCompile(Ze,F),mt=K.acquireProgram(Ze,Ve),ut.set(Ve,mt),oe.uniforms=Ze.uniforms;let ke=oe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ke.clippingPlanes=tt.uniform),ua(L,Ze),oe.needsLights=he(L),oe.lightsStateVersion=Ge,oe.needsLights&&(ke.ambientLightColor.value=te.state.ambient,ke.lightProbe.value=te.state.probe,ke.directionalLights.value=te.state.directional,ke.directionalLightShadows.value=te.state.directionalShadow,ke.spotLights.value=te.state.spot,ke.spotLightShadows.value=te.state.spotShadow,ke.rectAreaLights.value=te.state.rectArea,ke.ltc_1.value=te.state.rectAreaLTC1,ke.ltc_2.value=te.state.rectAreaLTC2,ke.pointLights.value=te.state.point,ke.pointLightShadows.value=te.state.pointShadow,ke.hemisphereLights.value=te.state.hemi,ke.directionalShadowMap.value=te.state.directionalShadowMap,ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ke.spotShadowMap.value=te.state.spotShadowMap,ke.spotLightMatrix.value=te.state.spotLightMatrix,ke.spotLightMap.value=te.state.spotLightMap,ke.pointShadowMap.value=te.state.pointShadowMap,ke.pointShadowMatrix.value=te.state.pointShadowMatrix),oe.currentProgram=mt,oe.uniformsList=null,mt}function nr(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=Qa.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function ua(L,Q){let re=et.get(L);re.outputColorSpace=Q.outputColorSpace,re.batching=Q.batching,re.batchingColor=Q.batchingColor,re.instancing=Q.instancing,re.instancingColor=Q.instancingColor,re.instancingMorph=Q.instancingMorph,re.skinning=Q.skinning,re.morphTargets=Q.morphTargets,re.morphNormals=Q.morphNormals,re.morphColors=Q.morphColors,re.morphTargetsCount=Q.morphTargetsCount,re.numClippingPlanes=Q.numClippingPlanes,re.numIntersection=Q.numClipIntersection,re.vertexAlphas=Q.vertexAlphas,re.vertexTangents=Q.vertexTangents,re.toneMapping=Q.toneMapping}function pu(L,Q,re,oe,te){Q.isScene!==!0&&(Q=Ft),yt.resetTextureUnits();let De=Q.fog,Ge=oe.isMeshStandardMaterial?Q.environment:null,Ze=I===null?F.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:js,Ve=(oe.isMeshStandardMaterial?C:z).get(oe.envMap||Ge),ut=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,mt=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),ke=!!re.morphAttributes.position,At=!!re.morphAttributes.normal,Vt=!!re.morphAttributes.color,ai=ts;oe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ai=F.toneMapping);let Qt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Wt=Qt!==void 0?Qt.length:0,ft=et.get(oe),jt=N.state.lights;if(de===!0&&(ve===!0||L!==ie)){let gi=L===ie&&oe.id===G;tt.setState(oe,L,gi)}let Nt=!1;oe.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==jt.state.version||ft.outputColorSpace!==Ze||te.isBatchedMesh&&ft.batching===!1||!te.isBatchedMesh&&ft.batching===!0||te.isBatchedMesh&&ft.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&ft.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&ft.instancing===!1||!te.isInstancedMesh&&ft.instancing===!0||te.isSkinnedMesh&&ft.skinning===!1||!te.isSkinnedMesh&&ft.skinning===!0||te.isInstancedMesh&&ft.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ft.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ft.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ft.instancingMorph===!1&&te.morphTexture!==null||ft.envMap!==Ve||oe.fog===!0&&ft.fog!==De||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==tt.numPlanes||ft.numIntersection!==tt.numIntersection)||ft.vertexAlphas!==ut||ft.vertexTangents!==mt||ft.morphTargets!==ke||ft.morphNormals!==At||ft.morphColors!==Vt||ft.toneMapping!==ai||ft.morphTargetsCount!==Wt)&&(Nt=!0):(Nt=!0,ft.__version=oe.version);let ci=ft.currentProgram;Nt===!0&&(ci=un(oe,Q,te));let ge=!1,hi=!1,Et=!1,ot=ci.getUniforms(),Pi=ft.uniforms;if(Qe.useProgram(ci.program)&&(ge=!0,hi=!0,Et=!0),oe.id!==G&&(G=oe.id,hi=!0),ge||ie!==L){Qe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ot.setValue(H,"projectionMatrix",L.projectionMatrix),ot.setValue(H,"viewMatrix",L.matrixWorldInverse);let ei=ot.map.cameraPosition;ei!==void 0&&ei.setValue(H,Ue.setFromMatrixPosition(L.matrixWorld)),Yt.logarithmicDepthBuffer&&ot.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&ot.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),ie!==L&&(ie=L,hi=!0,Et=!0)}if(te.isSkinnedMesh){ot.setOptional(H,te,"bindMatrix"),ot.setOptional(H,te,"bindMatrixInverse");let gi=te.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),ot.setValue(H,"boneTexture",gi.boneTexture,yt))}te.isBatchedMesh&&(ot.setOptional(H,te,"batchingTexture"),ot.setValue(H,"batchingTexture",te._matricesTexture,yt),ot.setOptional(H,te,"batchingIdTexture"),ot.setValue(H,"batchingIdTexture",te._indirectTexture,yt),ot.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&ot.setValue(H,"batchingColorTexture",te._colorsTexture,yt));let Gi=re.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&rt.update(te,re,ci),(hi||ft.receiveShadow!==te.receiveShadow)&&(ft.receiveShadow=te.receiveShadow,ot.setValue(H,"receiveShadow",te.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Pi.envMap.value=Ve,Pi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Q.environment!==null&&(Pi.envMapIntensity.value=Q.environmentIntensity),Pi.dfgLUT!==void 0&&(Pi.dfgLUT.value=ny()),hi&&(ot.setValue(H,"toneMappingExposure",F.toneMappingExposure),ft.needsLights&&vo(Pi,Et),De&&oe.fog===!0&&je.refreshFogUniforms(Pi,De),je.refreshMaterialUniforms(Pi,oe,we,Ae,N.state.transmissionRenderTarget[L.id]),Qa.upload(H,nr(ft),Pi,yt)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Qa.upload(H,nr(ft),Pi,yt),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&ot.setValue(H,"center",te.center),ot.setValue(H,"modelViewMatrix",te.modelViewMatrix),ot.setValue(H,"normalMatrix",te.normalMatrix),ot.setValue(H,"modelMatrix",te.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let gi=oe.uniformsGroups;for(let ei=0,sr=gi.length;ei<sr;ei++){let $t=gi[ei];Fe.update($t,ci),Fe.bind($t,ci)}}return ci}function vo(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function he(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,Q,re){let oe=et.get(L);oe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),et.get(L.texture).__webglTexture=Q,et.get(L.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let re=et.get(L);re.__webglFramebuffer=Q,re.__useDefaultFramebuffer=Q===void 0};let ss=H.createFramebuffer();this.setRenderTarget=function(L,Q=0,re=0){I=L,W=Q,P=re;let oe=!0,te=null,De=!1,Ge=!1;if(L){let Ve=et.get(L);if(Ve.__useDefaultFramebuffer!==void 0)Qe.bindFramebuffer(H.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)yt.setupRenderTarget(L);else if(Ve.__hasExternalTextures)yt.rebindTextures(L,et.get(L.texture).__webglTexture,et.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ke=L.depthTexture;if(Ve.__boundDepthTexture!==ke){if(ke!==null&&et.has(ke)&&(L.width!==ke.image.width||L.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(L)}}let ut=L.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ge=!0);let mt=et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(mt[Q])?te=mt[Q][re]:te=mt[Q],De=!0):L.samples>0&&yt.useMultisampledRTT(L)===!1?te=et.get(L).__webglMultisampledFramebuffer:Array.isArray(mt)?te=mt[re]:te=mt,se.copy(L.viewport),ce.copy(L.scissor),me=L.scissorTest}else se.copy($).multiplyScalar(we).floor(),ce.copy(fe).multiplyScalar(we).floor(),me=Se;if(re!==0&&(te=ss),Qe.bindFramebuffer(H.FRAMEBUFFER,te)&&oe&&Qe.drawBuffers(L,te),Qe.viewport(se),Qe.scissor(ce),Qe.setScissorTest(me),De){let Ve=et.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,re)}else if(Ge){let Ve=Q;for(let ut=0;ut<L.textures.length;ut++){let mt=et.get(L.textures[ut]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ut,mt.__webglTexture,re,Ve)}}else if(L!==null&&re!==0){let Ve=et.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ve.__webglTexture,re)}G=-1},this.readRenderTargetPixels=function(L,Q,re,oe,te,De,Ge,Ze=0){if(!(L&&L.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge]),Ve){Qe.bindFramebuffer(H.FRAMEBUFFER,Ve);try{let ut=L.textures[Ze],mt=ut.format,ke=ut.type;if(!Yt.textureFormatReadable(mt)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(ke)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-oe&&re>=0&&re<=L.height-te&&(L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ze),H.readPixels(Q,re,oe,te,We.convert(mt),We.convert(ke),De))}finally{let ut=I!==null?et.get(I).__webglFramebuffer:null;Qe.bindFramebuffer(H.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(L,Q,re,oe,te,De,Ge,Ze=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge]),Ve)if(Q>=0&&Q<=L.width-oe&&re>=0&&re<=L.height-te){Qe.bindFramebuffer(H.FRAMEBUFFER,Ve);let ut=L.textures[Ze],mt=ut.format,ke=ut.type;if(!Yt.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,At),H.bufferData(H.PIXEL_PACK_BUFFER,De.byteLength,H.STREAM_READ),L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ze),H.readPixels(Q,re,oe,te,We.convert(mt),We.convert(ke),0);let Vt=I!==null?et.get(I).__webglFramebuffer:null;Qe.bindFramebuffer(H.FRAMEBUFFER,Vt);let ai=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await em(H,ai,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,At),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,De),H.deleteBuffer(At),H.deleteSync(ai),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,re=0){let oe=Math.pow(2,-re),te=Math.floor(L.image.width*oe),De=Math.floor(L.image.height*oe),Ge=Q!==null?Q.x:0,Ze=Q!==null?Q.y:0;yt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Ge,Ze,te,De),Qe.unbindTexture()};let fa=H.createFramebuffer(),mu=H.createFramebuffer();this.copyTextureToTexture=function(L,Q,re=null,oe=null,te=0,De=null){De===null&&(te!==0?(ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=te,te=0):De=0);let Ge,Ze,Ve,ut,mt,ke,At,Vt,ai,Qt=L.isCompressedTexture?L.mipmaps[De]:L.image;if(re!==null)Ge=re.max.x-re.min.x,Ze=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,ut=re.min.x,mt=re.min.y,ke=re.isBox3?re.min.z:0;else{let Gi=Math.pow(2,-te);Ge=Math.floor(Qt.width*Gi),Ze=Math.floor(Qt.height*Gi),L.isDataArrayTexture?Ve=Qt.depth:L.isData3DTexture?Ve=Math.floor(Qt.depth*Gi):Ve=1,ut=0,mt=0,ke=0}oe!==null?(At=oe.x,Vt=oe.y,ai=oe.z):(At=0,Vt=0,ai=0);let Wt=We.convert(Q.format),ft=We.convert(Q.type),jt;Q.isData3DTexture?(yt.setTexture3D(Q,0),jt=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(yt.setTexture2DArray(Q,0),jt=H.TEXTURE_2D_ARRAY):(yt.setTexture2D(Q,0),jt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Nt=H.getParameter(H.UNPACK_ROW_LENGTH),ci=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ge=H.getParameter(H.UNPACK_SKIP_PIXELS),hi=H.getParameter(H.UNPACK_SKIP_ROWS),Et=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Qt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Qt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ut),H.pixelStorei(H.UNPACK_SKIP_ROWS,mt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ke);let ot=L.isDataArrayTexture||L.isData3DTexture,Pi=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let Gi=et.get(L),gi=et.get(Q),ei=et.get(Gi.__renderTarget),sr=et.get(gi.__renderTarget);Qe.bindFramebuffer(H.READ_FRAMEBUFFER,ei.__webglFramebuffer),Qe.bindFramebuffer(H.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let $t=0;$t<Ve;$t++)ot&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(L).__webglTexture,te,ke+$t),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(Q).__webglTexture,De,ai+$t)),H.blitFramebuffer(ut,mt,Ge,Ze,At,Vt,Ge,Ze,H.DEPTH_BUFFER_BIT,H.NEAREST);Qe.bindFramebuffer(H.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||L.isRenderTargetTexture||et.has(L)){let Gi=et.get(L),gi=et.get(Q);Qe.bindFramebuffer(H.READ_FRAMEBUFFER,fa),Qe.bindFramebuffer(H.DRAW_FRAMEBUFFER,mu);for(let ei=0;ei<Ve;ei++)ot?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gi.__webglTexture,te,ke+ei):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Gi.__webglTexture,te),Pi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gi.__webglTexture,De,ai+ei):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gi.__webglTexture,De),te!==0?H.blitFramebuffer(ut,mt,Ge,Ze,At,Vt,Ge,Ze,H.COLOR_BUFFER_BIT,H.NEAREST):Pi?H.copyTexSubImage3D(jt,De,At,Vt,ai+ei,ut,mt,Ge,Ze):H.copyTexSubImage2D(jt,De,At,Vt,ut,mt,Ge,Ze);Qe.bindFramebuffer(H.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pi?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(jt,De,At,Vt,ai,Ge,Ze,Ve,Wt,ft,Qt.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(jt,De,At,Vt,ai,Ge,Ze,Ve,Wt,Qt.data):H.texSubImage3D(jt,De,At,Vt,ai,Ge,Ze,Ve,Wt,ft,Qt):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,De,At,Vt,Ge,Ze,Wt,ft,Qt.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,De,At,Vt,Qt.width,Qt.height,Wt,Qt.data):H.texSubImage2D(H.TEXTURE_2D,De,At,Vt,Ge,Ze,Wt,ft,Qt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ci),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ge),H.pixelStorei(H.UNPACK_SKIP_ROWS,hi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Et),De===0&&Q.generateMipmaps&&H.generateMipmap(jt),Qe.unbindTexture()},this.initRenderTarget=function(L){et.get(L).__webglFramebuffer===void 0&&yt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?yt.setTextureCube(L,0):L.isData3DTexture?yt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?yt.setTexture2DArray(L,0):yt.setTexture2D(L,0),Qe.unbindTexture()},this.resetState=function(){W=0,P=0,I=null,Qe.reset(),V.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var Pm=typeof document=="undefined"?"/":document.documentElement.getAttribute("data-base")||"/",ct=[{id:"allerta",t:"Allerta meteo",p:[-13,16],y:12,cam:[17,-.25,1.2],i:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona.",si:["Controlla il colore della tua zona quando è previsto maltempo.","Segui gli avvisi del Comune.","Fissa o porta in casa vasi e oggetti che il vento può far cadere."],no:["Non pensare che verde significhi rischio zero: un temporale improvviso è sempre possibile.","Non aspettare l’ultimo momento per organizzarti."],l:["allerte-meteo/","Guarda l’allerta di oggi"],v:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona. Verde, giallo, arancione, rosso. Controlla la tua zona, e segui gli avvisi del Comune."},{id:"casa",t:"Il kit di emergenza",p:[7,21],y:10,cam:[13.5,.12,1.2],on:"Apri lo zaino",off:"Richiudi lo zaino",i:"Prepara uno zaino pronto da prendere e tienilo vicino all’uscita. Accordati prima con la tua famiglia.",si:["Metti nello zaino acqua, cibo a lunga conservazione, torcia, radio a pile e medicine.","Aggiungi le copie dei documenti e i numeri importanti scritti su carta.","Scegli con la famiglia due punti di ritrovo: uno vicino a casa e uno più lontano.","Impara dove si chiudono gas, acqua e luce.","Controlla lo zaino almeno due volte l’anno."],no:["Non riempire troppo lo zaino: devi riuscire a portarlo.","Non dimenticare le necessità di bambini, anziani, persone con disabilità e animali."],l:["rischi-prevenzione/kit-emergenza/","Prepara il tuo kit"],v:"Prepara uno zaino, e tienilo vicino all’uscita. Dentro metti acqua, cibo, torcia, radio, medicine e copie dei documenti. E decidi con la tua famiglia dove ritrovarvi."},{id:"temporale",t:"Temporali e vento",p:[-33,10],y:9,cam:[27,-.6,1.34],on:"Fai arrivare il temporale",off:"Fai tornare il sereno",i:"Se senti un tuono, anche lontano, il temporale è già vicino. Cerca subito un riparo.",si:["Entra in un edificio. Se non ce ne sono, ripara in auto con i finestrini chiusi.","Se sei in acqua, esci e allontanati dalla riva.","Aspetta 30 minuti dopo l’ultimo tuono prima di uscire.","Con vento forte stai lontano da alberi, impalcature e cartelloni."],no:["Non ripararti sotto un albero isolato.","Non restare vicino a recinzioni e strutture metalliche.","In casa non usare apparecchi collegati alla corrente."],l:["rischi-prevenzione/temporali-intensi/","Approfondisci temporali e fulmini"],v:"Se senti un tuono, il temporale è già vicino. Entra in un edificio, oppure in auto con i finestrini chiusi. Mai sotto un albero isolato. E aspetta trenta minuti dall’ultimo tuono."},{id:"alluvione",t:"Alluvione",p:[32,9],y:8,cam:[23,-.12,1.02],range:"Alza il livello dell’acqua",i:"L’acqua sale in fretta. Sottopassi, garage e cantine sono i primi ad allagarsi.",si:["Sali ai piani superiori senza usare l’ascensore.","Chiudi il gas e disattiva l’impianto elettrico, solo se puoi farlo in sicurezza.","All’aperto raggiungi un punto più alto, lontano da pendii e scarpate.","Dopo, aspetta le indicazioni delle autorità prima di rientrare."],no:["Non scendere in cantina o in garage per salvare l’auto o altri beni.","Non entrare in un sottopasso allagato, a piedi o in auto.","Non camminare nell’acqua: anche pochi centimetri possono farti cadere.","Non fermarti su ponti e argini."],l:["rischi-prevenzione/rischio-idrogeologico/","Approfondisci il rischio idrogeologico"],v:"L’acqua sale in fretta. Vai ai piani alti, senza ascensore. Non scendere mai in cantina o in garage, e non entrare in un sottopasso allagato. Bastano pochi centimetri d’acqua per farti cadere."},{id:"frana",t:"Frana",p:[26,-24],y:15,cam:[22,.12,1.05],on:"Fai scendere la frana",off:"Ricomincia",i:"Dopo piogge intense un pendio può cedere. Crepe nel terreno e muri che si inclinano sono segnali da non ignorare.",si:["Allontanati subito, di lato rispetto alla frana, verso un punto più alto e stabile.","Se non riesci a scappare, rannicchiati e proteggi la testa.","Se sei in strada, segnala il pericolo alle altre auto.","Segnala al Comune crepe, muri inclinati e piccole frane."],no:["Non fermarti sotto pali e tralicci.","Non avvicinarti al bordo della frana.","Non tornare nella zona: il terreno può muoversi ancora."],l:["comunicazioni/2026-11-12-frane-video-3d/","Guarda il video in 3D sulle frane"],v:"Dopo piogge intense, un pendio può franare. Allontanati in fretta verso un punto più alto e stabile. E non tornare indietro: il terreno può muoversi ancora."},{id:"terremoto",t:"Terremoto",p:[17,-7],y:14,cam:[19,.12,1.2],on:"Avvia la scossa",off:"Ferma la scossa",i:"Durante la scossa resta dove sei e riparati. Non correre fuori.",si:["Riparati sotto un tavolo resistente, sotto una trave o nel vano di una porta in un muro portante.","All’aperto allontanati da edifici, alberi, lampioni e linee elettriche.","Dopo la scossa metti le scarpe, chiudi gas, acqua e luce ed esci con prudenza.","Raggiungi l’area di attesa più vicina."],no:["Non precipitarti verso le scale e non usare l’ascensore.","Non restare al centro della stanza o vicino a mobili alti.","Non occupare telefono e strade: servono ai soccorsi."],l:["rischi-prevenzione/rischio-sismico/","Approfondisci il rischio sismico"],v:"Durante la scossa, resta dove sei e riparati sotto un tavolo resistente, o vicino a un muro portante. Non usare l’ascensore. Dopo la scossa esci con prudenza e raggiungi l’area di attesa."},{id:"incendio",t:"Incendio di bosco",p:[-34,-15],y:15,cam:[27,-.5,1.16],on:"Cambia la direzione del vento",off:"Cambia ancora il vento",i:"Il fuoco segue il vento e può cambiare direzione in pochi minuti. Quasi sempre lo provoca l’uomo.",si:["Se vedi fumo o fiamme chiama subito il 112 e spiega dove sei.","Cerca una via di fuga sicura, come una strada o un corso d’acqua.","Allontanati dalla direzione in cui il vento spinge il fumo.","Lascia libere le strade per i mezzi di soccorso."],no:["Non gettare mozziconi o fiammiferi accesi.","Non parcheggiare con la marmitta sull’erba secca.","Non accendere fuochi quando c’è vento.","Non fermarti a guardare l’incendio."],l:["rischi-prevenzione/rischio-incendio/","Approfondisci il rischio incendio"],v:"Il fuoco segue il vento, e può cambiare direzione in pochi minuti. Se vedi fumo, chiama subito l’uno uno due. Poi cerca una via di fuga sicura, come una strada o un corso d’acqua."},{id:"neve",t:"Neve e ghiaccio",p:[0,-27],y:16,cam:[21,-.1,1.12],on:"Fai passare lo spazzaneve",off:"Fai nevicare di nuovo",i:"Spostati solo se serve e lascia libera la strada ai mezzi che la puliscono.",si:["Tieni pronti pala, sale e catene o pneumatici invernali.","Se devi guidare, vai piano, usa il freno motore e tieni la distanza.","Togli la neve davanti all’ingresso.","Fai attenzione alle lastre di neve che cadono dai tetti.","In montagna leggi il bollettino valanghe prima di partire e porta con te ARTVA, sonda e pala."],no:["Non buttare in strada la neve che togli.","Non usare moto, bici e monopattini.","Non intralciare i mezzi spazzaneve.","Fuori pista non andare mai da solo."],l:["conoscere/catalogo-dei-rischi/rischio-neve-gelo/","Approfondisci neve e gelo"],v:"Con la neve e con il ghiaccio, spostati solo se serve. In auto vai piano, usa il freno motore e tieni la distanza. E lascia passare i mezzi spazzaneve."},{id:"112",h:"chiamata-112",t:"Chiama il 112",p:[2,40],y:8,cam:[16,.1,.86],tg:[2.2,4.6,41.6],on:"Fai arrivare i soccorsi",off:"Ricomincia",i:"Il 112 è il numero unico per le emergenze. È gratuito e funziona anche senza credito.",si:["Spiega dove sei: comune, via, numero civico o un punto riconoscibile.","Racconta che cosa è successo e quante persone sono coinvolte.","Rispondi con calma alle domande.","Di’ come ti chiami e lascia il tuo numero di telefono."],no:["Non chiudere la chiamata prima che te lo dica l’operatore.","Non chiamare il 112 per chiedere informazioni sul meteo o sulla viabilità.","Non dare per scontato che abbia già chiamato qualcun altro."],l:["/numeri-utili/","Salva i numeri utili"],v:"Per ogni emergenza, chiama l’uno uno due. È gratuito. Spiega dove sei, che cosa è successo e quante persone sono coinvolte. Poi rispondi alle domande, e non chiudere finché non te lo dicono."},{id:"attesa",h:"area-di-attesa",t:"Area di attesa",p:[22,33],y:8,cam:[17,.3,1.1],on:"Raggiungi l’area di attesa",off:"Ricomincia",i:"È un luogo sicuro all’aperto dove ritrovarsi subito dopo un terremoto o un’evacuazione. Qui ricevi le prime informazioni.",si:["Scopri oggi qual è l’area più vicina a casa, alla scuola e al lavoro.","Vai a piedi, se puoi.","Fatti registrare e segui le indicazioni di chi gestisce l’area.","Cerca le aree di attesa nel piano di protezione civile del tuo Comune."],no:["Non usare l’auto se non è necessario: le strade servono ai soccorsi.","Non tornare in casa finché le autorità non lo permettono."],l:["aree-attesa/","Un esempio: le aree di attesa di Genzano di Roma"],v:"L’area di attesa è un luogo sicuro all’aperto, dove ritrovarsi subito dopo un terremoto o un’evacuazione. Scopri oggi qual è la più vicina a casa tua, e raggiungila a piedi."},{id:"coc",t:"Centro operativo comunale",p:[0,0],y:17,cam:[15.5,.05,.56],on:"Apri il tetto del municipio",off:"Richiudi il tetto",i:"Nelle emergenze il Comune apre il Centro operativo comunale (COC). Da qui il sindaco coordina soccorsi e assistenza.",si:["Segui le comunicazioni ufficiali del Comune.","Segnala al Comune chi ha bisogno di assistenza, come persone sole o con disabilità.","Leggi il piano di protezione civile del tuo Comune prima che serva."],no:["Non diffondere notizie che non arrivano da fonti ufficiali.","Non chiamare il 112 per avere informazioni: serve a chi è in pericolo."],l:["piano-emergenza/","Un esempio: il piano di emergenza di Genzano di Roma"],v:"Nelle emergenze, il Comune apre il Centro operativo comunale. Da qui il sindaco coordina soccorsi e assistenza. Segui solo le comunicazioni ufficiali."},{id:"ricovero",h:"area-di-ricovero",t:"Area di ricovero",p:[-18,34],y:8,cam:[25,-.12,.96],tg:[-17.6,4.6,34.6],on:"Monta le tende",off:"Smonta le tende",i:"Qui trova un alloggio temporaneo chi non può tornare a casa. I volontari montano tende e servizi e assistono le persone.",si:["Fatti registrare all’arrivo.","Mostra la scheda con medicine, allergie e altri bisogni a chi ti accoglie.","Porta con te lo zaino di emergenza.","Se vuoi aiutare, diventa volontario: la formazione si fa prima dell’emergenza."],no:["Non andare nelle zone colpite di tua iniziativa: puoi intralciare i soccorsi.","Non confonderla con l’area di attesa, dove si va subito dopo l’evento."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Chi non può tornare a casa, trova qui un alloggio temporaneo. I volontari montano le tende e assistono le persone. Vuoi dare una mano? Diventa volontario."}];ct.push({id:"calore",t:"Ondata di calore",p:[-47,27],y:11,cam:[17,-.45,1.16],tg:[-47,5.9,27],on:"Alza la temperatura",off:"Rinfresca l’aria",i:"Il caldo intenso può mettere in pericolo la salute, soprattutto di anziani, bambini piccoli e persone malate.",si:["Bevi acqua anche se non hai sete.","Stai al fresco o all’ombra dalle 11 alle 18.","Abbassa le tapparelle quando il sole batte sulle finestre.","Chiama o visita i vicini anziani e chi vive da solo.","Controlla il bollettino sul caldo del Ministero della Salute."],no:["Non lasciare mai persone o animali in un’auto parcheggiata al sole.","Non fare sforzi nelle ore più calde.","Non bere alcolici."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#colpo-calore","Guarda che cosa fare per un colpo di calore"],v:"Con il caldo intenso, bevi acqua anche se non hai sete. Stai al fresco dalle undici alle diciotto. E chiama i vicini anziani, o chi vive da solo. Mai lasciare qualcuno in un’auto al sole."},{id:"siccita",t:"Siccità e crisi idrica",p:[-54,-5],y:10,cam:[16,-1.2,1.1],tg:[-54,4.4,-2.6],on:"Abbassa il livello del bacino",off:"Riempi il bacino",i:"Quando manca la pioggia l’acqua può essere razionata. Ogni litro risparmiato conta.",si:["Rispetta le ordinanze del Comune sull’uso dell’acqua.","Fai docce brevi e chiudi il rubinetto mentre ti lavi i denti.","Usa lavatrice e lavastoviglie solo a pieno carico.","Ripara le perdite in casa e segnala al gestore quelle in strada.","Controlla che i vicini fragili abbiano acqua."],no:["Non bere da pozzi, sorgenti o fontanili non controllati.","Non usare acqua potabile per lavare auto e cortili.","Non accumulare scorte eccessive."],l:["rischi-prevenzione/siccita/","Approfondisci siccità e crisi idrica"],v:"Quando manca la pioggia, ogni litro conta. Rispetta le ordinanze del Comune, fai docce brevi e ripara le perdite. E non bere da pozzi o sorgenti non controllati."},{id:"incendio-casa",t:"Incendio in casa",p:[18,51],y:12,cam:[16.5,.14,1.24],tg:[17.6,6.6,50],on:"Chiudi la porta",off:"Riapri la porta",i:"Il fumo è più pericoloso delle fiamme. Una porta chiusa rallenta il fuoco e ti fa guadagnare tempo.",si:["Esci subito e chiudi le porte dietro di te.","Usa le scale e chiama il 112 quando sei al sicuro.","Se c’è fumo abbassati: vicino al pavimento si respira meglio.","Se non puoi uscire, chiudi la porta, metti panni bagnati nelle fessure e fatti vedere dalla finestra."],no:["Non usare l’ascensore.","Non aprire una porta calda: dall’altra parte c’è il fuoco.","Non rientrare per recuperare oggetti.","Non gettare acqua sull’olio che brucia.","Non usare acqua su apparecchi elettrici in tensione."],l:["comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/","Approfondisci gli incendi in casa"],v:"In casa, il fumo è più pericoloso delle fiamme. Esci, chiudi le porte dietro di te e usa le scale. Se non puoi uscire, chiudi la porta e metti panni bagnati nelle fessure."},{id:"gas",h:"fuga-di-gas",t:"Gas e monossido",p:[51,19],y:9,cam:[13.5,.12,1.2],tg:[52,5.1,17.9],on:"Apri porta e finestre",off:"Richiudi tutto",i:"Il gas di casa ha un odore forte. Il monossido di carbonio invece non si vede e non si sente: per questo è più insidioso. Qui il gas è giallo solo per fartelo vedere.",si:["Se senti odore di gas apri porte e finestre. Chiudi il rubinetto solo se lo raggiungi subito.","Esci e chiama il 112 da fuori.","Fai controllare ogni anno caldaia, stufe e canna fumaria da un tecnico.","Se più persone in casa hanno mal di testa, nausea o vertigini, aprite le finestre, uscite tutti e chiamate il 112 da fuori."],no:["Non accendere luci, fiamme o apparecchi elettrici e non usare il telefono in casa.","Non usare bracieri, barbecue o generatori al chiuso.","Non tappare le prese d’aria."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#monossido","Guarda che cosa fare con il monossido di carbonio"],v:"Se senti odore di gas, apri porte e finestre, esci e chiama l’uno uno due da fuori. Non accendere luci o fiamme. Attenzione anche al monossido: non ha odore. Fai controllare la caldaia da un tecnico."},{id:"blackout",t:"Blackout",p:[40,41],y:10,cam:[17,-.05,1.16],tg:[40,5.4,40.6],on:"Togli la corrente",off:"Riporta la corrente",i:"Di solito la corrente torna presto. Con una torcia e una radio a pile puoi aspettare in sicurezza.",si:["Usa la torcia, non le candele.","Stacca gli elettrodomestici e lascia accesa una sola lampada, per capire quando torna la corrente.","Tieni chiusi frigorifero e congelatore.","Quando torna la corrente, riaccendi gli apparecchi uno alla volta."],no:["Non usare generatori, barbecue o fornelli da campeggio al chiuso.","Non usare l’ascensore.","Non chiamare il 112 se non c’è un pericolo reale."],l:["rischi-prevenzione/blackout/","Approfondisci il blackout"],v:"Se manca la corrente, usa la torcia e non le candele. Stacca gli elettrodomestici, e tieni chiusi frigorifero e congelatore. Mai accendere un generatore al chiuso."},{id:"scuola",t:"Emergenza a scuola",p:[-2,53],y:12,cam:[20,.1,1.08],tg:[-1.5,5.2,53],on:"Avvia l’evacuazione",off:"Ricomincia",i:"Ogni scuola ha un piano di emergenza e un punto di raccolta. Le prove servono a sapere già cosa fare.",si:["Ascolta l’insegnante e segui il percorso indicato.","Con il terremoto riparati sotto il banco ed esci solo quando te lo dicono.","Raggiungi il punto di raccolta con la tua classe.","Avvisa subito se manca un compagno o se qualcuno sta male."],no:["Non correre e non usare l’ascensore.","Non tornare indietro per zaino o telefono.","Non diffondere voci o messaggi non verificati."],l:["/bambini-e-scuole/","Guarda i giochi e i materiali della Misericordia per le scuole"],v:"A scuola, ascolta l’insegnante e segui il percorso indicato. Non correre, e non tornare indietro per lo zaino. Raggiungi il punto di raccolta con la tua classe."},{id:"sostanze",h:"sostanze-pericolose",t:"Sostanze pericolose",p:[55,-17],y:11,cam:[21,.3,1.08],tg:[54,4.8,-18],on:"Fai uscire la nube",off:"Ferma la perdita",i:"Un incidente a uno stabilimento o a un’autocisterna può liberare sostanze tossiche. La regola è: entra, chiudi, ascolta. Chi lavora vicino alla perdita indossa una tuta che protegge dalle sostanze chimiche.",si:["Entra nell’edificio più vicino.","Chiudi porte e finestre e spegni ventilazione e condizionatori.","Sigilla le fessure con nastro o panni umidi. Se l’edificio ha più piani, sali ai piani alti: di solito le nubi tossiche pesano più dell’aria. Se le autorità dicono altro, segui le loro istruzioni.","Ascolta radio e canali ufficiali e aspetta il cessato allarme. Se le autorità ordinano di evacuare, esci e segui le istruzioni."],no:["Non attraversare la nube, a piedi o in auto.","Non avvicinarti per curiosità o per fare video.","Non andare a prendere i bambini a scuola durante l’allarme: la scuola applica il proprio piano."],l:["rischi-prevenzione/rischio-industriale/","Approfondisci l’incidente chimico-industriale"],v:"Se c’è una nube tossica, ricorda tre parole: entra, chiudi, ascolta. Entra nell’edificio più vicino, chiudi porte e finestre, e ascolta i canali ufficiali. Non attraversare mai la nube."},{id:"animali",t:"Animali in emergenza",p:[-37,42],y:10,cam:[17,-.3,1.12],tg:[-37,5,42],on:"Metti in salvo gli animali",off:"Ricomincia",i:"Anche gli animali fanno parte del piano familiare. Prepara prima tutto quello che serve a loro.",si:["Prepara cibo, acqua, ciotola, medicine, guinzaglio e trasportino.","Tieni con te il libretto sanitario e una foto recente.","Controlla che il microchip sia registrato con i tuoi dati attuali.","Scrivi nel piano familiare il numero del veterinario.","Con il caldo garantisci sempre acqua e ombra."],no:["Non lasciare mai un animale in auto al sole.","Non portare il cane sull’asfalto rovente.","Non metterti in pericolo per recuperarlo: avvisa i soccorritori."],l:["formazione/kit-calamita-animali/","Prepara il kit per gli animali"],v:"Anche gli animali fanno parte del piano familiare. Prepara cibo, acqua, guinzaglio, trasportino e libretto sanitario. E non metterti in pericolo per recuperarli: avvisa i soccorritori."},{id:"it-alert",t:"IT-alert",p:[48,-1],y:12,cam:[16,.05,1.24],tg:[48,6.6,-1],on:"Fai arrivare il messaggio",off:"Ricomincia",i:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza app.",si:["Leggi tutto il messaggio: dice che cosa succede e che cosa fare.","Avvisa familiari e vicini che potrebbero non averlo ricevuto.","Segui radio, televisione e canali ufficiali.","Se il messaggio inizia con TEST, non devi fare nulla."],no:["Non chiamare il 112 per chiedere informazioni sul messaggio.","Non dare dati o denaro a chi scrive a nome di IT-alert: è una truffa.","Non aspettarti un IT-alert per terremoti, incendi o allerte meteo: per questi non è attivo."],l:["comunicazioni/2026-06-11-it-alert-come-funziona-reagire/","Scopri come funziona IT-alert"],v:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza installare nulla. Leggilo tutto, segui le indicazioni e avvisa chi ti sta vicino."},{id:"defibrillatore",t:"Arresto cardiaco",p:[-20,52],y:9,cam:[10.5,.25,1.05],tg:[-19.7,4.4,51.9],on:"Porta il defibrillatore",off:"Ricomincia",i:"Se una persona non risponde e non respira normalmente, il cuore può essersi fermato. I primi minuti sono decisivi e tutti possono aiutare.",si:["Se non risponde, chiama subito il 112 e metti il vivavoce. Intanto controlla se respira.","Se non respira normalmente comincia il massaggio cardiaco: mani al centro del torace, da 100 a 120 compressioni al minuto, profonde 5-6 centimetri in un adulto.","Manda qualcuno a prendere il defibrillatore (DAE), accendilo e segui la voce.","Continua fino all’arrivo dei soccorsi."],no:["Non perdere tempo aspettando l’ambulanza senza fare nulla.","Non toccare la persona quando il defibrillatore analizza il ritmo o dà la scarica."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/","Guarda che cosa fare con i nostri video"],v:"Se una persona non risponde, chiama subito l’uno uno due. Se non respira normalmente, comincia il massaggio cardiaco, forte e veloce al centro del torace. E manda qualcuno a prendere il defibrillatore."},{id:"dispersi",t:"Persona dispersa",p:[-48,-27],y:14,cam:[18,-.35,1.12],tg:[-48,9.4,-27],on:"Fai partire la ricerca",off:"Ricomincia",i:"Perdersi in un bosco può capitare a tutti. Prima si avvisano i soccorsi, prima iniziano le ricerche.",si:["Se ti perdi fermati, mantieni la calma e chiama il 112.","Descrivi che cosa vedi e da dove sei partito.","Torna sui tuoi passi solo se riconosci la strada ed è sicura.","Prima di partire di’ a qualcuno dove vai e quando torni."],no:["Non andare avanti alla cieca.","Non andare nel bosco da solo o senza telefono carico.","Non aspettare ore prima di segnalare una persona scomparsa."],l:["comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/","Leggi come non perdersi nei boschi"],v:"Se ti perdi nel bosco, fermati e mantieni la calma. Chiama l’uno uno due, e descrivi che cosa vedi. Prima di partire, di’ sempre a qualcuno dove vai e quando torni."},{id:"sede",h:"sala-radio",t:"Volontari della Misericordia",p:[-25,-38],y:15,cam:[21,.1,1.05],tg:[-25,8.6,-38],on:"Attiva la squadra",off:"Ricomincia",i:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi e aiutano le famiglie in difficoltà.",si:["In emergenza chiama il 112: è la centrale a mandare i soccorsi.","Per prenotare un trasporto o l’assistenza a un evento chiama la Misericordia di Ariccia: 348 4068657.","Se vuoi aiutare, puoi cominciare dai 16 anni: la formazione si fa insieme."],no:["Non chiamare la sede per chiedere un soccorso urgente.","Non partire da solo verso le zone colpite.","Non intralciare i mezzi di soccorso."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi, e aiutano le famiglie in difficoltà. In emergenza chiama sempre l’uno uno due. Vuoi aiutare? Diventa volontario."},{id:"treno",h:"treno-e-binari",t:"Treno e binari",p:[41,10],y:10,cam:[25,.12,1.02],tg:[42,5.4,10],i:"Un guasto, un’auto o un albero sui binari possono fermare un treno. Scegli una scena e guarda che cosa si fa.",si:["Se il treno si ferma in linea, resta a bordo e segui le indicazioni del personale.","Attraversa i binari solo quando le sbarre sono completamente alzate.","Se resti chiuso fra le sbarre con l’auto, vai avanti e abbatti la sbarra: così escono dai binari le persone e si attivano i segnali che fermano i treni.","Se l’auto non riparte, fai scendere tutti, allontanatevi dai binari e chiama il numero scritto sul cartello del passaggio a livello o il 112.","Se vedi un ostacolo sui binari, stai lontano e chiama il 112."],no:["Non scendere sui binari di tua iniziativa.","Non passare sotto le sbarre e non girarci intorno.","Non provare a togliere un ostacolo dai binari."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Se il treno si ferma in mezzo alla linea, resta a bordo e segui il personale. Al passaggio a livello attraversa solo con le sbarre alzate. E se vedi un ostacolo sui binari, stai lontano e chiama il 112."},{id:"elicottero",h:"elisoccorso-in-montagna",t:"Elisoccorso in montagna",p:[-46,-66],y:22,cam:[27,.5,1.08],tg:[-41,16,-64],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Quando non si può più scendere a piedi, arriva l’elicottero con il Soccorso alpino.",si:["Se sei bloccato, fermati in un punto sicuro, copriti e chiama il 112.","Di’ dove sei, quante persone siete e come state. Tieni il telefono libero.","Quando vedi l’elicottero, uno solo alza le due braccia a forma di Y: vuol dire «Sì, ci serve aiuto».","Un braccio alzato e uno abbassato vuol dire «No, non serve aiuto».","Resta fermo e aspetta il tecnico: ti dice lui che cosa fare."],no:["Non provare a scendere fuori dal sentiero.","Non correre verso l’elicottero e non passare vicino alla coda.","Non lasciare in giro cappelli, teli e zaini aperti: l’aria delle pale li fa volare."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Sei bloccato in montagna? Fermati, copriti e chiama l’uno uno due. Quando arriva l’elicottero, alza le due braccia a forma di ipsilon: vuol dire sì, ci serve aiuto. Poi resta fermo e aspetta il tecnico del Soccorso alpino."},{id:"ospedale",h:"ospedale",t:"Ospedale ed evacuazione",p:[73,-5],y:11.5,cam:[24,.12,1.06],tg:[73.5,6,-5],on:"Evacua l’ospedale",off:"Rivedi l’evacuazione",i:"Le ambulanze arrivano e ripartono ogni giorno. E se il pericolo è dentro l’ospedale? C’è un piano.",si:["Se sei in visita, segui subito il personale del reparto.","Usa l’uscita di emergenza più vicina e raggiungi il punto di raccolta.","Se vedi fumo o fuoco, avvisa subito il personale.","Al punto di raccolta resta con il tuo gruppo: serve per l’appello."],no:["Non usare gli ascensori.","Non spostare da solo un malato: ci pensa il personale.","Non tornare indietro a prendere le tue cose."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Anche un ospedale ha il suo piano di emergenza. Prima ci si sposta nella zona sicura dello stesso piano. Poi, se serve, si esce. Se sei in visita, segui il personale e usa le scale. Mai prendere l’ascensore. Poi raggiungi il punto di raccolta."},{id:"incidente",h:"maxi-incidente",t:"Maxi-incidente stradale",p:[9,75],y:8,cam:[22,.12,1],tg:[8,5,73.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Tanti feriti insieme: ogni ente ha il suo compito e nessuno lavora da solo.",si:["Se non sei ferito, metti il giubbotto ad alta visibilità, esci dal lato sicuro e vai oltre la barriera.","Chiama il 112: di’ la strada, la direzione, il chilometro e quanti feriti vedi.","Se sei in coda, lascia libero il passaggio per i mezzi di soccorso.","Segui le indicazioni della Polizia e dei soccorritori."],no:["Non restare in piedi sulla carreggiata.","Non spostare i feriti, se non c’è un pericolo immediato come il fuoco.","Non fermarti a guardare e non fare foto alle persone."],l:["/numeri-utili/","Vai ai numeri utili"],v:"In un grande incidente arrivano tutti insieme. La Polizia ferma il traffico, i Vigili del fuoco liberano chi è incastrato, i sanitari danno un colore a ogni ferito: rosso, giallo o verde. Tu mettiti al sicuro oltre la barriera e chiama l’uno uno due."},{id:"ordigno",h:"ordigno-bellico",t:"Ordigno bellico",p:[-74,11],y:8,cam:[20,.25,.98],tg:[-72,4.6,11.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Sotto terra ci sono ancora bombe della guerra. Dopo tanti anni possono scoppiare.",si:["Se trovi un oggetto che sembra una bomba, fermati e allontanati.","Chiama il 112 e spiega bene dove si trova.","Avvisa chi è vicino di non avvicinarsi.","Se il Comune ordina di uscire di casa, esci all’ora indicata e porta con te medicine e documenti.","Se hai bisogno di aiuto per uscire, dillo prima al Comune."],no:["Non toccarla, non spostarla e non coprirla.","Non tornare a casa prima del cessato allarme.","Non andare a guardare gli artificieri al lavoro."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Hai trovato un oggetto che sembra una bomba? Fermati, non toccarlo, allontanati e chiama l’uno uno due. A renderlo sicuro ci pensano gli artificieri dell’Esercito. Se il Comune ti chiede di uscire di casa, esci. Potrai tornare soltanto dopo il cessato allarme."},{id:"grotta",h:"soccorso-in-grotta",t:"Soccorso in grotta",p:[60,-52],y:14,cam:[20,-.12,1.18],tg:[57.5,6.6,-52.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Sotto terra è buio, fa freddo e il telefono non prende. Qui la grotta è tagliata a metà per vedere dentro.",si:["In grotta si va solo con persone esperte, casco e luci di riserva.","Prima di entrare di’ a qualcuno dove vai e a che ora torni.","Se qualcuno si fa male, tienilo al caldo e non lasciarlo solo, se siete abbastanza.","Chi esce chiama il 112 e chiede il Soccorso speleologico."],no:["Non scendere in un pozzo per aiutare: potresti cadere anche tu.","Non entrare in grotte, cave o pozzi abbandonati.","Non muovere chi è caduto, se non c’è un pericolo immediato."],l:["/numeri-utili/","Vai ai numeri utili"],v:"In grotta il telefono non prende. Per questo prima di entrare si dice sempre a qualcuno dove si va e a che ora si torna. Se una persona cade, non scendere anche tu: esci e chiama l’uno uno due. Arriva il Soccorso speleologico."},{id:"caserme",h:"sedi-del-soccorso",t:"Sedi del soccorso",p:[-61,44],y:10,cam:[25,.12,.68],tg:[-61,5,45.4],on:"Suona l’allarme",off:"Rivedi le partenze",i:"Da qui partono i soccorsi. Tanti enti diversi formano il Servizio nazionale della protezione civile.",si:["Per ogni emergenza chiama il 112: la centrale avvisa l’ente giusto.","Rispondi con calma: che cosa succede, dove, quante persone.","Se senti una sirena, lascia passare i mezzi di soccorso.","Vuoi aiutare? Puoi diventare volontario."],no:["Non chiamare il 112 per scherzo.","Non parcheggiare davanti alle uscite dei mezzi di soccorso.","Non seguire i mezzi di soccorso."],l:["conoscere/servizio-nazionale/","Scopri il Servizio nazionale"],v:"Vigili del fuoco, Carabinieri, Polizia, Polizia locale, Guardia di finanza, Esercito, Misericordia, Croce Rossa, Soccorso alpino, tecnici dell’Istituto nazionale di geofisica e vulcanologia. Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: uno uno due."});var ay={allerta:[["Se organizzi un evento all’aperto",["Controlla il bollettino il giorno prima e la mattina stessa.","Segui le ordinanze del Comune: può rinviare o annullare l’evento."]],["Se abiti in un seminterrato",["Con allerta per pioggia non dormire e non restare ai piani interrati."]]],casa:[["Se hai bambini piccoli",["Aggiungi pannolini, latte e un oggetto che li tranquillizzi.","Insegna loro nome, indirizzo e un numero da chiamare."]],["Se prendi medicine o usi apparecchi medici",["Metti nello zaino le medicine per alcuni giorni e la lista delle terapie.","Prepara una batteria di riserva per gli apparecchi."]],["In auto",["Tieni acqua, torcia, coperta termica, giubbotto ad alta visibilità e caricatore."]]],temporale:[["In montagna",["Scendi di quota ed evita creste e vette.","Tieni i piedi uniti, non sdraiarti e stai lontano dalle altre persone."]],["In campeggio",["Ripara in un edificio in muratura o in auto.","In tenda non toccare le pareti e isolati dal terreno."]],["In casa",["Usa il cellulare, non il telefono fisso.","Evita di usare l’acqua e stai lontano da porte e finestre."]],["In auto con vento forte",["Vai piano e fai attenzione all’uscita di gallerie e viadotti."]]],alluvione:[["In auto",["Non entrare in sottopassi e strade allagate.","Se l’acqua ti blocca e puoi uscire senza entrare nella corrente, lascia l’auto e raggiungi un punto più alto.","Se la corrente è forte, resta dentro e chiama il 112."]],["Al piano terra o in un seminterrato",["Sali subito ai piani superiori.","Aiuta anziani e persone con disabilità."]],["Durante l’allerta",["Proteggi i locali al piano strada, solo se non corri pericoli.","Non rischiare per mettere al sicuro l’auto."]],["Quando l’acqua si ritira",["Non bere dal rubinetto finché è vietato.","Butta i cibi toccati dall’acqua.","Non passare sulle strade allagate: possono nascondere buche e tombini aperti."]]],frana:[["In auto",["Fermati prima della frana e avvisa chi arriva.","Resta lontano dai detriti e chiama il 112."]],["Se la frana ha colpito una casa",["Se qualcuno è rimasto intrappolato, chiama il 112 e non entrare nell’area.","Se senti odore di gas non entrare e chiama il 112."]]],terremoto:[["A scuola o al lavoro",["Riparati sotto il banco o la scrivania.","Alla fine della scossa segui il piano di evacuazione."]],["All’aperto",["Allontanati da edifici, alberi, lampioni e linee elettriche."]],["In spiaggia",["Allontanati dalla riva e raggiungi un luogo più alto: può arrivare un maremoto."]],["In sedia a rotelle",["Blocca le ruote, piegati in avanti e copri testa e collo con le braccia o con un cuscino.","Finita la scossa, allontanati dalle finestre e non usare l’ascensore."]]],incendio:[["Se il fuoco è vicino a casa",["Segui subito l’ordine di evacuazione.","Se non puoi uscire, chiudi porte e finestre e sigilla le fessure con panni bagnati."]],["In auto",["Non fermarti lungo la strada.","Lascia passare i mezzi di soccorso."]],["Se sei circondato dal fumo",["Cerca un punto senza vegetazione e stenditi a terra: il fumo sale e così ne respiri meno.","In auto chiudi i finestrini, accendi i fari e rallenta."]]],neve:[["Se devi guidare",["Libera tutta l’auto dalla neve e tieni le luci accese.","Evita frenate e sterzate brusche e non fermarti in salita."]],["A piedi",["Metti scarpe con suola antiscivolo.","Cammina lontano dai cornicioni."]],["Se il tetto è carico di neve",["Fai controllare che regga il peso.","Non salire sul tetto: guardalo da terra e chiama un’impresa."]]],112:[["Se non puoi parlare",["Usa l’app «112 Where Are U»: permette una chiamata muta e invia la tua posizione."]],["Se non parli italiano",["Chiama lo stesso e di’ subito quale lingua parli: possono passarti un interprete."]],["Se è una segnalazione di protezione civile non urgente",["Chiama la Sala operativa della Regione Lazio all’803 555. Se qualcuno è in pericolo chiama sempre il 112."]]],attesa:[["Se non puoi muoverti da solo",["Individua già oggi almeno due persone di fiducia che possano aiutarti a uscire.","Prepara una scheda con medicine, ausili e contatti."]],["Se i tuoi figli sono a scuola",["Non correre a prenderli: la scuola segue il proprio piano.","Chiedi oggi alla scuola dove troverai le comunicazioni per le famiglie."]]],coc:[["Se assisti una persona fragile",["Segnala oggi la sua situazione al Comune o ai servizi sociali. Se ti serve un consiglio, ad Ariccia c’è anche il Centro di Ascolto della Misericordia."]],["Se leggi una notizia allarmante",["Controllala sui canali del Comune prima di condividerla."]]],ricovero:[["Se hai una terapia salvavita",["Porta le medicine per alcuni giorni e la lista delle terapie.","Dillo subito a chi ti accoglie."]],["Se hai animali",["Porta guinzaglio, trasportino e libretto sanitario.","Chiedi prima al Comune come è prevista l’accoglienza degli animali."]]],calore:[["Se qualcuno ha un colpo di calore",["Se è confuso, ha convulsioni o perde i sensi chiama subito il 112.","Portalo all’ombra, togli i vestiti in più, bagnalo e fagli aria.","Dagli da bere solo se è del tutto sveglio."]],["Se lavori all’aperto",["Fai pause all’ombra e bevi spesso.","Evita i lavori pesanti nelle ore più calde."]],["Se prendi medicine",["Tienile lontano dal caldo.","Non cambiare la terapia senza parlare con il medico."]]],siccita:[["Se l’acqua arriva solo in alcune ore",["Riempi contenitori puliti, coprili e tienili al fresco."]],["Quando l’acqua torna",["Falla scorrere qualche minuto prima di berla.","Segui gli avvisi del gestore."]],["In giardino e nell’orto",["Annaffia la sera e copri il terreno per tenerlo umido."]]],"incendio-casa":[["Se prende fuoco una padella",["Spegni il fornello e copri con un coperchio, se puoi farlo senza bruciarti.","Non usare acqua e non spostare la padella."]],["Se le scale sono piene di fumo",["Resta in casa, chiudi la porta e metti panni bagnati sotto.","Vai alla finestra e fatti vedere."]],["Se brucia un apparecchio elettrico",["Stacca la corrente dal quadro generale, se puoi farlo in sicurezza.","Non usare acqua.","Se il fuoco non si ferma subito, esci e chiama il 112."]]],gas:[["Se rientri e senti odore di gas",["Non suonare il campanello e non accendere la luce.","Esci subito e avvisa i vicini a voce."]],["Se usi una bombola di GPL",["Il GPL è più pesante dell’aria e si raccoglie in basso, anche negli scantinati.","Non lasciare le bombole al sole o vicino a fonti di calore."]],["Se qualcuno è svenuto",["Chiama subito il 112: può essere monossido.","Non entrare in una stanza piena di fumi. Porta fuori la persona solo se puoi farlo senza rischi."]]],blackout:[["Se sei bloccato in ascensore",["Premi il pulsante di allarme e aspetta.","Non forzare le porte."]],["Se usi un apparecchio medico",["Attiva la batteria di riserva.","Se l’apparecchio è salvavita e resta senza corrente, chiama il 112."]],["Il cibo nel congelatore",["Se resta chiuso si conserva fino a 24 ore."]]],scuola:[["Se sei un genitore",["Non andare subito a scuola e non intasare le linee.","Segui le comunicazioni della scuola e del Comune."]],["Se sei in bagno o in corridoio",["Esci con il primo adulto che incontri.","Raggiungi la tua classe al punto di raccolta."]],["Se un compagno ha una disabilità",["L’aiuto è già previsto dal piano: segui le indicazioni dell’insegnante."]]],sostanze:[["In auto",["Chiudi i finestrini e spegni la ventilazione.","Segui le indicazioni delle autorità per allontanarti."]],["Se un’autocisterna con pannelli arancioni ha un incidente o una perdita",["Allontanati e chiama il 112. Fallo anche se vedi fumo o senti un odore insolito.","Riferisci i numeri del pannello solo se li leggi da lontano, senza avvicinarti."]],["Dopo l’allarme",["Arieggia bene la casa.","Non mangiare frutta e verdura dell’orto finché le autorità non lo permettono.","Se hai tosse o bruciore agli occhi chiama il 112."]]],animali:[["Se la casa non è agibile",["Scegli prima un parente, un amico o un luogo che possa ospitare l’animale."]],["Se l’animale è rimasto in una zona evacuata",["Non rientrare: segnala ai soccorritori che è lì."]],["Se trovi un animale ferito",["Ai Castelli Romani avvisa il servizio veterinario della ASL Roma 6 o i Carabinieri forestali.","Se c’è un pericolo immediato chiama il 112."]]],"it-alert":[["Se il telefono è spento o senza rete",["Il messaggio non arriva: chiedi a chi ti sta vicino e ascolta la radio."]],["Se il telefono è silenzioso",["Il messaggio arriva, ma il suono può non partire."]],["Se non senti bene",["Tieni attivi la vibrazione e il segnale luminoso del telefono.","In base al modello, il messaggio può arrivare anche allo smartwatch collegato."]]],defibrillatore:[["Se non hai mai fatto un corso",["Fai solo le compressioni: l’operatore del 112 ti guida.","Poi impara dal vivo: la Misericordia di Ariccia organizza corsi di primo soccorso e BLSD."]],["Se siete in due",["Uno fa il massaggio, l’altro chiama il 112 e cerca il defibrillatore."]],["Se la persona respira normalmente",["Resta con lei, chiama il 112 e controlla che continui a respirare."]]],dispersi:[["Se qualcuno non rientra",["Chiama subito il 112.","Racconta come è vestito, dove andava e se ha bisogno di medicine."]],["Prima di un’escursione",["Installa le app «112 Where Are U» e GeoResQ.","Porta acqua, torcia, fischietto e telefono carico."]],["Se arriva il buio",["Copriti, resta fermo e usa la torcia per farti vedere.","Fischia sei volte in un minuto, poi fai una pausa di un minuto e ripeti."]]],elicottero:[["Se siete in due",["Uno solo parla con i soccorritori e fa i segnali. L’altro resta seduto e fermo."]],["Se sta arrivando il buio",["Copritevi e restate vicini.","Tenete una luce accesa: aiuta a trovarvi."]]],ospedale:[["Se sei ricoverato",["Resta nel letto o nella tua stanza e aspetta il personale.","Se riesci a camminare, segui chi ti accompagna."]],["Se il pronto soccorso è pieno",["Il colore dice quanto è urgente, non chi è arrivato prima."]]],incidente:[["Che cosa vogliono dire i colori",["Rosso: cure subito.","Giallo: cure urgenti, ma può aspettare un poco.","Verde: ferite leggere."]],["Se un’auto prende fuoco",["Allontanati e avvisa il 112.","Non aprire il cofano."]]],ordigno:[["Se l’hai trovata in cantina o in soffitta",["Non portarla dai Carabinieri: sono loro che vengono da te.","Esci e chiama il 112."]],["Il giorno dell’evacuazione",["Chiudi il gas e le finestre come scritto nell’ordinanza.","Porta con te anche gli animali."]]],grotta:[["Se cade in un pozzo un animale o un oggetto",["Non sporgerti e non scendere.","Chiama il 112."]]],caserme:[["Se non puoi parlare",["Puoi usare l’app «Where are U» del 112, dove il servizio è attivo."]]],treno:[["Se il treno è fermo al sole",["Chiedi al personale acqua e aiuto per chi sta male.","Se qualcuno perde i sensi chiama il 112."]],["In stazione",["Resta dietro la linea gialla finché il treno non è fermo.","Non attraversare i binari: usa il sottopasso."]],["Se ci sono due binari",["Dopo un treno può arrivarne un altro: aspetta che le sbarre si alzino del tutto."]]],sede:[["Se vuoi diventare volontario",["Passa in sede o chiama il 328 8105399 o lo 06 933 3717: ti raccontiamo che cosa facciamo."]],["Se devi andare a una visita e non puoi muoverti da solo",["La Misericordia di Ariccia ti accompagna in ambulanza, in auto o con il mezzo con la pedana. Prenota al 348 4068657."]],["Se una famiglia è in difficoltà",["Il Centro di Ascolto e il Banco Alimentare della Misericordia di Ariccia possono aiutarla: chiama il 348 4068657."]],["Se incontri una squadra al lavoro",["Resta fuori dall’area e segui le indicazioni."]]]},ry=[["allerta","Per domani è prevista allerta arancione per temporali. Hai una gita nel bosco.","Rimandi la gita e segui gli avvisi del Comune","Vai lo stesso: è arancione, non rossa","Vai e porti l’ombrello","Con l’arancione i fenomeni possono essere diffusi e pericolosi."],["casa","Stai preparando lo zaino di emergenza. Che cosa non può mancare?","Acqua, torcia, radio a pile e medicine","Il computer e la console","Tutti i vestiti dell’armadio","Lo zaino deve contenere l’essenziale ed essere leggero da portare."],["temporale","Sei in un prato e senti un tuono lontano.","Entri subito in un edificio o in auto","Ti ripari sotto l’albero più alto","Aspetti di vedere se piove","Se senti il tuono il temporale è già vicino. Un albero isolato attira i fulmini."],["alluvione","Piove forte e l’acqua entra in garage, dove c’è la tua auto.","Sali ai piani alti e lasci l’auto dov’è","Scendi di corsa a spostarla","Scendi solo a prendere i documenti dall’auto","Garage e cantine si allagano in pochi minuti: si può restare intrappolati."],["frana","Vedi scendere terra e sassi dal pendio sopra la strada.","Ti allontani in fretta verso un punto più alto e stabile","Ti fermi a filmare","Resti vicino a un traliccio per ripararti","Pali e tralicci possono cadere e la frana può muoversi ancora."],["terremoto","Sei al terzo piano e la casa comincia a tremare.","Ti ripari sotto un tavolo resistente","Corri giù per le scale","Prendi l’ascensore, che è più veloce","Scale e ascensore sono pericolosi durante la scossa."],["incendio","Durante una passeggiata vedi del fumo nel bosco.","Chiami il 112 e spieghi dove sei","Vai a vedere che cosa brucia","Pensi che avrà già chiamato qualcun altro","Non dare per scontato che abbia già chiamato un altro. Prima arrivano i soccorsi, prima si ferma il fuoco."],["neve","Nevica forte e arriva lo spazzaneve.","Lasci libera la strada e aspetti che passi","Lo superi per arrivare prima","Butti in strada la neve del cortile, tanto la toglie lui","La neve buttata in strada intralcia i mezzi che la stanno pulendo."],["112","Hai chiamato il 112. Che cosa dici per prima cosa?","Dove ti trovi","La targa della tua auto","Il tuo codice fiscale","È la prima cosa che chiede l’operatore: senza il luogo i soccorsi non possono partire."],["attesa","La scossa è finita e sei uscito di casa. Dove vai?","Nell’area di attesa più vicina, a piedi","In auto, verso un altro paese","Di nuovo in casa a prendere una giacca","Nell’area di attesa ricevi le prime informazioni e lasci libere le strade."],["coc","In una chat leggi: «Tra un’ora un’altra scossa fortissima».","Non la inoltri e controlli i canali ufficiali","La mandi subito a tutti","Chiami il 112 per sapere se è vero","Oggi nessuno può prevedere l’ora di un terremoto."],["ricovero","Arrivi nell’area di ricovero con la tua famiglia.","Vi fate registrare e segnalate le medicine necessarie","Entrate nella prima tenda libera","Ve ne andate senza dire nulla","La registrazione fa sapere chi è al sicuro e chi ha bisogno di qualcosa."],["calore","Un anziano al parco è confuso e ha la pelle bollente.","Chiami il 112, lo porti all’ombra e lo rinfreschi","Gli fai bere una bibita e lo lasci riposare al sole","Lo accompagni a casa a piedi","Confusione e temperatura alta possono indicare un colpo di calore: è un’emergenza."],["siccita","Il Comune ha limitato l’uso dell’acqua.","Rispetti l’ordinanza e fai docce brevi","Lavi l’auto di notte, così non ti vede nessuno","Riempi la piscina prima che manchi l’acqua","L’acqua che risparmi serve a tutti, prima di tutto per bere."],["incendio-casa","Brucia una stanza e la casa si riempie di fumo.","Esci, chiudi le porte dietro di te e usi le scale","Apri tutte le porte per far uscire il fumo","Prendi l’ascensore","Le porte chiuse rallentano fuoco e fumo. Con un incendio l’ascensore non si usa mai."],["gas","Rientri a casa e senti un forte odore di gas.","Apri porte e finestre, esci e chiami da fuori","Accendi la luce per vedere meglio","Accendi un fiammifero per trovare la perdita","Basta una scintilla per causare un’esplosione."],["blackout","Manca la corrente in tutto il quartiere.","Usi la torcia e tieni chiuso il frigorifero","Accendi il generatore in cantina","Chiami il 112 per sapere quando torna","Un generatore al chiuso produce monossido di carbonio, che può uccidere."],["scuola","A scuola suona l’allarme mentre fai un compito in classe.","Lasci tutto e segui la fila con l’insegnante","Metti via libri e astuccio","Corri fuori per primo","Zaini e corse rallentano tutti e fanno inciampare."],["sostanze","Un’autocisterna perde una nube di fumo giallo vicino a casa tua.","Entri, chiudi porte e finestre e ascolti la radio","Scappi in auto attraverso la nube","Esci sul balcone a guardare","Entra, chiudi, ascolta: di solito al chiuso sei più protetto."],["animali","Devi lasciare casa e hai un gatto.","Lo metti nel trasportino e prendi il libretto","Lo porti in braccio, tanto è tranquillo","Lo lasci in auto sotto il sole mentre cerchi aiuto","Un animale spaventato scappa facilmente. Un’auto al sole diventa caldissima in pochi minuti."],["it-alert","Il telefono suona forte e compare un messaggio IT-alert.","Lo leggi tutto e segui le indicazioni","Lo chiudi: sarà pubblicità","Chiami il 112 per chiedere che cosa significa","Il messaggio dice che cosa succede e che cosa fare."],["defibrillatore","Una persona cade, non risponde e non respira normalmente.","Chiami il 112 e cominci il massaggio cardiaco","La metti seduta e le dai da bere","Aspetti l’ambulanza senza toccarla","I primi minuti sono decisivi: l’operatore del 112 ti guida al telefono."],["dispersi","Ti sei perso nel bosco e il telefono prende.","Ti fermi e chiami il 112","Cammini più in fretta per uscirne","Spegni il telefono per risparmiare la batteria","Chi resta fermo si trova prima, e il telefono aiuta a localizzarti."],["elicottero","Sei bloccato in montagna e arriva l’elicottero. Come dici «Sì, ci serve aiuto»?","Alzi le due braccia a forma di Y","Corri verso l’elicottero","Alzi un braccio solo","Le due braccia alzate a Y sono il segnale di richiesta di aiuto. Poi si resta fermi."],["ospedale","Sei in visita in ospedale e suona l’allarme. Che cosa fai?","Seguo il personale e uso le scale","Prendo l’ascensore","Torno in stanza a prendere la borsa","L’ascensore può fermarsi. Il personale conosce la via sicura."],["incidente","C’è stato un tamponamento e tu stai bene. Dove aspetti?","Oltre la barriera, lontano dalle auto","In piedi fra le auto","Seduto in macchina con le porte chiuse","Oltre la barriera sei lontano dai veicoli che arrivano."],["ordigno","In un campo vedi un oggetto che sembra una bomba. Che cosa fai?","Mi allontano e chiamo il 112","La sposto dove non dà fastidio","La copro con la terra","Dopo tanti anni può ancora scoppiare: non si tocca mai."],["grotta","Un amico è caduto in un pozzo naturale. Che cosa fai?","Non scendo, esco e chiamo il 112","Scendo subito ad aiutarlo","Gli lancio una corda e tiro","Chi scende senza attrezzatura rischia di cadere. Servono tecnici con le corde."],["caserme","Serve un’ambulanza e c’è anche un incendio. Quanti numeri chiami?","Uno solo: il 112","Due numeri diversi","Nessuno, aspetto che passi qualcuno","La centrale del 112 avvisa tutti gli enti che servono."],["treno","Sei in auto sul passaggio a livello e le sbarre si chiudono davanti e dietro di te.","Vai avanti e abbatti la sbarra","Resti fermo e suoni il clacson","Scendi e provi ad alzare la sbarra","La sbarra abbattuta libera i binari e attiva i segnali che fermano i treni."],["sede","Una vicina anziana ha una visita in ospedale la prossima settimana e non può muoversi da sola.","Chiami la Misericordia e prenoti un trasporto","Chiami il 112 la mattina della visita","Le consigli di rinunciare alla visita","Il 112 serve per le emergenze. Per una visita il trasporto si prenota prima."]],du=[["Natura",["allerta","temporale","alluvione","frana","terremoto","incendio","neve","calore","siccita"]],["Casa e città",["casa","incendio-casa","gas","blackout","treno","ordigno","scuola","sostanze","animali","it-alert"]],["Soccorsi",["112","defibrillatore","dispersi","attesa","coc","ricovero","ospedale","incidente","elicottero","grotta","sede","caserme"]]],tr=["Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche","https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/"],oy={allerta:[["Allerte meteo: che cosa significano i colori","allerte-meteo/"],tr],casa:[["Kit di emergenza","rischi-prevenzione/kit-emergenza/"],["Piano familiare","piano-familiare/"]],temporale:[tr,["Temporali intensi","rischi-prevenzione/temporali-intensi/"]],alluvione:[tr,["Rischio idrogeologico","rischi-prevenzione/rischio-idrogeologico/"]],frana:[tr,["Frane: riconoscerle e mettersi al sicuro","comunicazioni/2026-11-12-frane-video-3d/"]],terremoto:[["Rischio sismico, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-sismico/"]],incendio:[["Rischio incendi boschivi, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-incendio/"]],neve:[tr,["Neve e ghiaccio: come prepararsi","comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/"]],112:[["Numeri utili","/numeri-utili/"],["Segnalare un’emergenza al 112","comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/"],["L’app Where Are U","comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/"]],attesa:[["Le aree di attesa di Genzano di Roma","aree-attesa/"],["Piano familiare","piano-familiare/"]],coc:[["Piano di emergenza comunale","piano-emergenza/"],["Il modello di intervento","conoscere/le-quattro-fasi/modello-di-intervento/"]],ricovero:[["Cartografia: le aree di ricovero","cartografia/"],["Piano familiare","piano-familiare/"]],calore:[["Ondate di calore, sulle indicazioni del Ministero della Salute","rischi-prevenzione/ondate-di-calore/"]],siccita:[tr,["Siccità e crisi idrica","rischi-prevenzione/siccita/"]],"incendio-casa":[["Incendi domestici","comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/"],["Cosa fare in caso di emergenza","formazione/cosa-fare-in-caso-di/"]],gas:[["Vigili del Fuoco, «Attenti al monossido» (PDF)","https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf"],["Monossido di carbonio","comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/"],["Idee sbagliate: odore di gas","rischi-prevenzione/idee-sbagliate/"]],blackout:[["Blackout","rischi-prevenzione/blackout/"]],scuola:[["Scuole di Genzano e rischi del territorio","rischi-prevenzione/scuole-genzano-rischi-locali/"],["Kit per il docente supplente","formazione/schede-stampabili/kit-docente-supplente/"]],sostanze:[["Rischio chimico-industriale","rischi-prevenzione/rischio-industriale/"],["Io non rischio: industrie, cosa fare","https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/"],["Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)","https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf"]],animali:[["Kit calamità per gli animali","formazione/kit-calamita-animali/"],["Piano familiare","piano-familiare/"],["Dossier: gli animali nell’emergenza","dossier/animali-nell-emergenza/"]],"it-alert":[["IT-alert, domande frequenti","https://www.it-alert.gov.it/it/faq/"],["IT-alert: come funziona e come reagire","comunicazioni/2026-06-11-it-alert-come-funziona-reagire/"]],defibrillatore:[["Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)","https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf"],["Massaggio cardiaco","formazione/primo-soccorso/massaggio-cardiaco/"]],dispersi:[["Perdersi nei boschi dei Castelli Romani","comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/"],["La ricerca dei dispersi","comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/"]],elicottero:[["Regione autonoma Valle d’Aosta, segnali convenzionali per l’elicottero (PDF)","https://gestionewww.regione.vda.it/allegato.aspx?pk=38053"],["Soccorso alpino e speleologico, come comportarsi quando arriva l’elicottero (Montagna.tv)","https://www.montagna.tv/96326/come-comportarsi-quando-arriva-lelicottero-lo-spiega-il-cnsas/amp/"]],ospedale:[["ASL Cuneo 2, ABC delle emergenze per degenti e visitatori (PDF)","https://www.aslcn2.it/media/2014/06/ABC-delle-emergenze.pdf"],["ASST Mantova, estratto del piano di emergenza e di evacuazione (PDF)","https://www.asst-mantova.it/documents/338413/0/PIANO+D%27+EMERGENZA%2C+DI+INCENDIO+E+DI+EVACUAZIONE+-+ESTRATTO.pdf/0d7f9615-dcfa-bcf5-2cb2-0a7517594e9c"]],incidente:[["Dipartimento della Protezione Civile, criteri per i soccorsi sanitari nelle catastrofi, decreto 13 febbraio 2001 (PDF)","https://www.epicentro.iss.it/focus/terremoti/pdf/decreto_prot-civile.pdf"]],ordigno:[["Ministero della Difesa, che cosa fare se trovi un oggetto sospetto (in inglese)","https://www.difesa.it/eng/primo-piano/defense-culture-ghost-bombs/111294.html"],["Prefettura di Ravenna, ritrovamento di ordigni bellici: che cosa fare (PDF)","https://prefettura.interno.gov.it/sites/default/files/64/2024-03/vademecum_ordigni.pdf"]],grotta:[["Soccorso alpino e speleologico, chiedere soccorso in montagna e in grotta (Montagna.tv)","https://www.montagna.tv/195697/richiesta-di-soccorso-in-montagna-quali-numeri-chiamare-cosa-fare-e-non-fare/amp/"]],caserme:[["Il Servizio Nazionale della Protezione Civile: chi ne fa parte","conoscere/servizio-nazionale/"]],treno:[["Rete Ferroviaria Italiana, passaggi a livello: l’articolo 147 del Codice della strada","https://www.rfi.it/it/Sicurezza-e-tecnologie/sicurezza-first/guida-ai-comportamenti-sicuri/passaggi-a-livello.html"],["Ministero delle Infrastrutture e dei Trasporti, relazione d’indagine su un urto al passaggio a livello: abbattere le barriere (PDF)","https://www.era.europa.eu/system/files/2023-07/IT%2030.06.2015%20RELAZIONE.pdf"],["Polizia di Stato, regole per viaggiare sicuri: soste impreviste lungo la linea (PDF)","https://www.poliziadistato.it/statics/34/consigli-per-evitare-infortuni--1-.pdf"]],sede:[["Diventa volontario della Misericordia di Ariccia","/diventa-volontario/"],["Numeri utili","/numeri-utili/"]]};var si=(()=>{let s=self.AudioContext||self.webkitAudioContext,e=($,fe)=>$+Math.random()*(fe-$),t=$=>{try{return localStorage.getItem($)!=="0"}catch(fe){return!0}},n=($,fe)=>{try{localStorage.setItem($,fe?"1":"0")}catch(Se){}},a={musica:t("citta-musica"),effetti:t("citta-effetti")},o={musica:.34,effetti:.8},u=null,h,m,d,y,b,v=0,g=0,w=null,R="",x=0,T=0,D=0,N=0,U=()=>{if(!u)return;let $=u.currentTime,fe=v?.3:1;h.gain.setTargetAtTime(a.musica?o.musica*fe:0,$,.35),m.gain.setTargetAtTime(a.effetti?o.effetti*(v?.25:1):0,$,.15)};function B(){if(!s||u||!self.cittaPronta)return;try{u=new s}catch(j){return}d=u.createDynamicsCompressor(),d.threshold.value=-16,d.ratio.value=6,d.connect(u.destination),h=u.createGain(),m=u.createGain(),h.gain.value=m.gain.value=0,h.connect(d),m.connect(d),y=u.createDelay(1),y.delayTime.value=.42;let $=u.createGain(),fe=u.createBiquadFilter();$.gain.value=.38,fe.type="lowpass",fe.frequency.value=1800,y.connect(fe),fe.connect($),$.connect(y),fe.connect(h),b=u.createBuffer(1,u.sampleRate*3,u.sampleRate);let Se=b.getChannelData(0);for(let j=0;j<Se.length;j++)Se[j]=Math.random()*2-1;D=u.currentTime+.3,U(),R&&X(R,1),setInterval(st,200)}let F=($,fe,Se,j,de)=>{$.gain.setValueAtTime(1e-4,fe),$.gain.linearRampToValueAtTime(Se,fe+j),$.gain.exponentialRampToValueAtTime(1e-4,fe+j+de)};function k($,fe,Se,j,de,ve={}){let Be=u.createOscillator(),Ue=u.createGain();Be.type=ve.tipo||"sine",Be.frequency.setValueAtTime($,fe),ve.a&&Be.frequency.exponentialRampToValueAtTime(ve.a,fe+j+de),F(Ue,fe,Se,j,de),Be.connect(Ue),Ue.connect(ve.in||m),ve.eco&&Ue.connect(y),Be.start(fe),Be.stop(fe+j+de+.05)}function W($,fe,Se,j,de,ve,Be={}){let Ue=u.createBufferSource(),Ke=u.createBiquadFilter(),Ft=u.createGain();Ue.buffer=b,Ue.loop=!0,Ke.type=de,Ke.frequency.setValueAtTime(ve,$),Be.a&&Ke.frequency.exponentialRampToValueAtTime(Be.a,$+Se+j),Ke.Q.value=Be.q||.7,F(Ft,$,fe,Se,j),Ue.connect(Ke),Ke.connect(Ft),Ft.connect(Be.in||m),Ue.start($,e(0,2)),Ue.stop($+Se+j+.05)}function P($,fe,Se,j,de={}){let ve=u.createBufferSource(),Be=u.createBiquadFilter(),Ue=u.createGain();ve.buffer=b,ve.loop=!0,Be.type=Se,Be.frequency.value=j,Be.Q.value=de.q||.7,Ue.gain.value=fe,ve.connect(Be),Be.connect(Ue),Ue.connect($),ve.start(0,e(0,2));let Ke=[ve];if(de.l){let Ft=u.createOscillator(),St=u.createGain();Ft.frequency.value=de.l,St.gain.value=de.lf?de.lf:fe*(de.lv||.5),Ft.connect(St),St.connect(de.lf?Be.frequency:Ue.gain),Ft.start(),Ke.push(Ft)}return{n:Ke,g:Ue,q:Be}}let I=()=>{let $=u.currentTime+.05;W($,.5,.03,.5,"lowpass",420,{a:120}),W($+.15,.55,.25,2.6,"lowpass",170,{a:60}),W($+.8,.3,.2,1.6,"lowpass",130)},G=()=>{let $=u.currentTime+.02,fe=e(2300,3300),Se=2+Math.floor(e(0,3));for(let j=0;j<Se;j++)k(fe*e(.95,1.1),$+j*.13,.045,.015,.07,{a:fe*e(1.1,1.35)})},ie=()=>W(u.currentTime+.01,e(.05,.2),.002,e(.02,.06),"bandpass",e(1200,3800),{q:2}),se=()=>W(u.currentTime+.01,e(.12,.35),.004,e(.08,.22),"bandpass",e(180,620),{q:3}),ce=($=6)=>{for(let fe=0;fe<$;fe++)W(u.currentTime+.05+fe*.3,.34,.006,.09,"bandpass",fe%2?330:400,{q:1.5})},me=()=>W(u.currentTime+.01,.3,.001,.05,"bandpass",1900,{q:2}),ue=($=.1)=>fe=>P(fe,$,"bandpass",420,{q:.9,l:.13,lf:190}),Re={casa:[null,0,0,()=>{for(let $=0;$<14;$++)W(u.currentTime+$*.028,.32,.002,.02,"bandpass",1500+$*130,{q:3})}],allerta:[ue(.05),4,G],temporale:[$=>P($,.045,"highpass",1300,{l:.2,lv:.25}),0,0,$=>$?I():G()],alluvione:[$=>{let fe=P($,.12,"bandpass",520,{q:.6,l:.31,lf:160});return P($,.022,"highpass",2200).n.forEach(Se=>fe.n.push(Se)),fe}],frana:[ue(.06),0,0,$=>{if(!$)return;let fe=u.currentTime;W(fe,.7,.5,3,"lowpass",210,{a:90});for(let Se=0;Se<22;Se++)setTimeout(()=>u&&R==="frana"&&!g&&se(),e(200,2800))}],terremoto:[$=>{let fe=P($,1e-4,"lowpass",95);return fe.v=.95,fe},.16,()=>w.on&&W(u.currentTime+.01,e(.03,.1),.003,.05,"bandpass",e(700,1900),{q:5}),$=>$&&W(u.currentTime,.4,.4,1.2,"lowpass",160)],incendio:[$=>P($,.17,"lowpass",430,{l:.7,lv:.3}),.09,ie,()=>W(u.currentTime,.25,.5,1.4,"bandpass",500,{a:900})],neve:[ue(.14),0,0,()=>W(u.currentTime,.3,.5,2.4,"lowpass",260,{a:150})],112:[null,0,0,$=>{let fe=u.currentTime+.05;if($){for(let Se of[0,1])k(425,fe+Se*.75,.13,.02,.42);for(let Se=0;Se<4;Se++)k(Se%2?590:440,fe+1.7+Se*.42,.07,.05,.36,{tipo:"triangle"})}}],attesa:[ue(.04),3.5,G,()=>ce(8)],coc:[null,0,0,()=>W(u.currentTime,.4,.3,.9,"bandpass",300,{a:700})],ricovero:[ue(.04),4.5,G,()=>{for(let $=0;$<4;$++)W(u.currentTime+$*.4,.22,.03,.2,"lowpass",650),k(900,u.currentTime+.2+$*.4,.03,.002,.05,{tipo:"triangle"})}],calore:[$=>P($,.03,"bandpass",5200,{q:6,l:13,lv:.9}),0,0,()=>W(u.currentTime,.12,.6,1.2,"bandpass",700,{a:420})],siccita:[ue(.07),0,0,$=>W(u.currentTime,.2,.4,1.8,"bandpass",$?900:450,{a:$?350:900})],"incendio-casa":[$=>P($,.12,"lowpass",430,{l:.7,lv:.3}),.13,ie,()=>{W(u.currentTime+.75,.5,.004,.16,"lowpass",260),me()}],gas:[$=>{let fe=P($,.035,"highpass",4200);return fe.v=.004,fe},0,0,()=>{me(),W(u.currentTime+.1,.16,.3,1,"bandpass",500,{a:900})}],blackout:[null,5,()=>W(u.currentTime,.02,.4,.8,"bandpass",420),$=>{me(),k($?190:60,u.currentTime+.04,.12,.03,.8,{a:$?45:190,tipo:"triangle"})}],scuola:[null,0,0,$=>{if($){for(let fe=0;fe<3;fe++)for(let Se=0;Se<9;Se++)k(1250+Se%2*90,u.currentTime+.05+fe*.75+Se*.05,.075,.004,.07,{tipo:"triangle"});setTimeout(()=>u&&ce(12),2100)}}],sostanze:[$=>{let fe=P($,.008,"highpass",3e3);return fe.v=.022,fe},0,0,()=>me()],animali:[ue(.03),2.2,G,()=>ce(8)],"it-alert":[null,0,0,$=>{if(!$)return;let fe=u.currentTime+.35;for(let Se=0;Se<3;Se++)W(fe+Se*.5,.9,.02,.32,"bandpass",210,{q:3}),k(180,fe+Se*.5,.12,.02,.3,{tipo:"square"})}],defibrillatore:[null],dispersi:[$=>P($,.02,"bandpass",4300,{q:12,l:7,lv:.95}),0,0,$=>{if($)for(let fe=0;fe<3;fe++)k(2350,u.currentTime+.1+fe*.7,.03,.03,.4,{a:2500,tipo:"triangle"})}],elicottero:[ue(.09),5,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Se=0;Se<26;Se++)W(fe+Se*.13,.13,.02,.09,"lowpass",210)}],ospedale:[null,7,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Se=0;Se<8;Se++)k(Se%2?660:880,fe+Se*.4,.05,.01,.34,{tipo:"triangle"})}],incidente:[ue(.04),6,G,$=>{if(!$)return;let fe=u.currentTime+.05;W(fe,.3,.01,.4,"lowpass",300)}],ordigno:[ue(.05),5,G,null],grotta:[ue(.05),6,G,null],caserme:[null,6,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Se=0;Se<6;Se++)k(Se%2?587:784,fe+Se*.45,.05,.02,.4,{tipo:"triangle"})}],treno:[ue(.05),5,G,$=>{if(!$)return;let fe=u.currentTime+.05;if($===2)for(let Se=0;Se<12;Se++)k(1180,fe+.6+Se*.32,.06,.003,.16,{tipo:"triangle"});else $===3?(W(fe,.3,.3,1.6,"bandpass",420,{a:800}),W(fe+1.7,.6,.01,.35,"lowpass",240)):W(fe,.22,.2,1.8,"bandpass",2300,{q:5,a:1200})}],sede:[null,6,()=>W(u.currentTime,.05,.02,.3,"bandpass",1700,{q:1.2}),()=>{let $=u.currentTime;W($,.24,.01,.35,"bandpass",1700,{q:1.2}),k(1200,$+.4,.05,.005,.12),k(1600,$+.55,.05,.005,.14)}]};function X($,fe){if(R=$||"",!u)return;if(w){let ve=w;ve.b.gain.setTargetAtTime(0,u.currentTime,.25),setTimeout(()=>ve.n.forEach(Be=>{try{Be.stop()}catch(Ue){}}),1400),w=null}let Se=u.createGain();Se.gain.value=0,Se.gain.setTargetAtTime(g?0:1,u.currentTime+(fe?0:.5),.5),Se.connect(m);let j=Re[R],de=j&&j[0]?j[0](Se):{n:[]};w={b:Se,n:de.n,x:de,v0:de.g?de.g.gain.value:0,on:0,poi:u.currentTime+1}}let Ae=[[261.6,329.6,392,587.3],[220,329.6,392,523.3],[174.6,261.6,440,659.3],[196,293.7,440,587.3]],we=[523.3,587.3,659.3,784,880,1046.5];function st(){if(!u||u.state!=="running")return;let $=u.currentTime;if(a.musica&&!document.hidden&&D<$+1.5){D<$&&(D=$+.1),Ae[T++%4].forEach((Se,j)=>{for(let de of[-2,2]){let ve=u.createOscillator(),Be=u.createGain(),Ue=u.createBiquadFilter();ve.type="triangle",ve.frequency.value=Se,ve.detune.value=de*2,Ue.type="lowpass",Ue.frequency.value=950;let Ke=.05-j*.008;Be.gain.setValueAtTime(0,D),Be.gain.linearRampToValueAtTime(Ke,D+2.6),Be.gain.setValueAtTime(Ke,D+6),Be.gain.linearRampToValueAtTime(0,D+10),ve.connect(Ue),Ue.connect(Be),Be.connect(h),ve.start(D),ve.stop(D+10.1)}});for(let Se=0;Se<3;Se++)Math.random()<.75&&k(we[Math.floor(Math.random()*6)],D+1.2+Se*2.3+e(0,.8),.045,.02,1.7,{in:h,eco:1});D+=8}if(w&&!g&&a.effetti&&!document.hidden){let fe=Re[R];fe&&fe[1]&&$>w.poi&&(fe[2](),w.poi=$+fe[1]*e(.6,1.5)),R==="temporale"&&w.on&&Math.random()<.02&&I()}}document.addEventListener("visibilitychange",()=>{u&&(document.hidden?u.suspend():u.resume())});for(let $ of["pointerup","keydown"])document.addEventListener($,()=>{!a.musica&&!a.effetti||(B(),u&&u.state==="suspended"&&u.resume())},{passive:!0});let _t=$=>(...fe)=>{u&&u.state==="running"&&a.effetti&&$(...fe)};return{on:a,ambiente:$=>X($),attiva:($,fe)=>{if(!u||R!==$)return;w.on=fe,w.x.v&&w.x.g.gain.setTargetAtTime(fe?w.x.v:w.v0,u.currentTime,.5);let Se=Re[$];Se&&Se[3]&&_t(Se[3])(fe)},battito:_t(()=>{w&&w.on&&k(880,u.currentTime,.09,.002,.05,{tipo:"triangle"})}),volo:_t(()=>W(u.currentTime,.07,.35,.8,"bandpass",350,{a:900})),tocco:_t(()=>k(660,u.currentTime,.035,.003,.05,{tipo:"triangle"})),giusto:_t(()=>{let $=u.currentTime;k(659.3,$,.11,.008,.22,{tipo:"triangle"}),k(987.8,$+.13,.11,.008,.4,{tipo:"triangle"})}),sbagliato:_t(()=>{let $=u.currentTime;k(293.7,$,.1,.01,.2,{tipo:"triangle"}),k(246.9,$+.16,.1,.01,.34,{tipo:"triangle"})}),fine:_t(()=>[523.3,659.3,784,1046.5].forEach(($,fe)=>k($,u.currentTime+fe*.13,.1,.01,.5,{tipo:"triangle"}))),tempo:_t(()=>k(740,u.currentTime,.06,.002,.06,{tipo:"triangle"})),voce:$=>{v=$,U()},ferma:$=>{g=$,w&&w.b.gain.setTargetAtTime($?0:1,u.currentTime,.2)},scegli:($,fe)=>{a[$]=fe,n("citta-"+$,fe),fe&&(B(),u&&u.state==="suspended"&&u.resume(),D=u?Math.max(D,u.currentTime+.1):0),U()},prova:()=>({c:u,uscita:d,gM:h,gE:m})}})();{let Ct=function(i,r){let c=i.st.at(-1),l=i.J,f=i.fase||0;H.set(0,0,0).applyMatrix4(c),Tt.set(0,1,0).transformDirection(c);let p=c.getMaxScaleOnAxis();l&&(Ht.set(l.p[0],l.p[1],l.p[2]).applyMatrix4(c),j.set(l.a[0],l.a[1],l.a[2]).transformDirection(c));let _=i.p.length;for(let M=0;M<r;M++){let S=_-(r-M)*3,A=h(0,(i.p[S]-H.x)*Tt.x+(i.p[S+1]-H.y)*Tt.y+(i.p[S+2]-H.z)*Tt.z)*(i.rigido?0:1);l?(i.pv.push(Ht.x,Ht.y,Ht.z,A),i.ax.push(j.x*127,j.y*127,j.z*127,0),i.mv.push(l.t,f*255,u(255,l.v*255),u(255,l.m*127.5))):(i.pv.push(0,0,0,A),i.ax.push(0,0,0,0),i.mv.push(0,f*255,0,0))}},K=function(i,r){let c=3.9+N(i*.09,r*.09)*1.1+19*ye(i,r,-4,-46,7.5)+10*ye(i,r,-17,-43,6)+13*ye(i,r,26,-37,7.5)+8*ye(i,r,-38,-20,9)+3.4*ye(i,r,0,-2,14)+6*ye(i,r,-60,-52,8)+7*ye(i,r,-34,-78,8)+5*ye(i,r,22,-74,10)+4*ye(i,r,-78,-28,8);c+=N(i*.3,r*.3)*v((c-8)*.25)*1.6;for(let[p,_,M,S]of yt){let A=m(i-p,r-_);A<S+6&&(c=g(c,M,w(S+6,S,A)))}let l=pe(i,r,ne);l<6&&m(i-31,r-9)>10&&(c=h(c,3.5)),l<3.4&&(c=g(c,.5,w(3.4,1.5,l))),i>26.8&&i<31.2&&(c=g(c,1.55,w(5,2.4,o(r-9))*w(2.2,1.5,o(i-29)))),i>38&&(c=g(c,u(c,3.7),w(4.5,2.2,o(r-9))));{let p=m(i+54.5,r+8);p<5&&(c=g(c,1.85,w(4.6,1.4,p)))}let f=m((i+36)/1.15,r-10);return f<14&&(c=g(c,g(3.1,.8,w(9.5,5,f)),w(14,9.6,f))),c},Oe=function(){let i=ce?3584:u(5632,se.capabilities.maxTextureSize),r=i/et,c=document.createElement("canvas");c.width=c.height=i;let l=c.getContext("2d"),f=860,p=document.createElement("canvas");p.width=p.height=f;let _=p.getContext("2d"),M=_.createImageData(f,f),S=(Y,le,ae)=>Y.map((_e,$e)=>g(_e,le[$e],ae));for(let Y=0;Y<f;Y++)for(let le=0;le<f;le++){let ae=(le/f-.5)*et,_e=(Y/f-.5)*et,$e=[108,140,62];if(m(ae,_e)<99){let Kt=K(ae,_e),Xe=m(K(ae+.5,_e)-Kt,K(ae,_e+.5)-Kt)*2,nt=N(ae*.14,_e*.14),ri=N(ae*.6,_e*.6);$e=S([98,132,56],[150,163,78],v(.45+nt)),$e=S($e,[70,104,48],w(14,6,m(ae+35,_e+16))*.7),$e=S($e,[128,112,92],w(.9,1.5,Xe+ri*.35)),$e=S($e,[243,247,252],h(w(9.6,11,Kt+ri*1.4)*w(16,8,o(ae+6)),w(9.5,7.5,m(ae,_e+27)+ri*2)));let Ut=m((ae+36)/1.15,_e-10);$e=S($e,[206,186,132],w(9.9,9,Ut)*w(-1,1,1));let vi=pe(ae,_e,ne);$e=S($e,[166,150,112],w(3.3,2.4,vi)),$e=S($e,[132,92,58],w(5.5,3,o(ae-26)+ri*2)*w(-34,-32,_e)*w(-20,-22,_e)*.9)}let It=(Y*f+le)*4;M.data[It]=$e[0],M.data[It+1]=$e[1],M.data[It+2]=$e[2],M.data[It+3]=255}_.putImageData(M,0,0),l.drawImage(p,0,0,i,i);let A=Y=>(Y+et/2)*r,E=(Y,le,ae,_e)=>{l.fillStyle=_e,l.beginPath(),l.arc(A(Y),A(le),ae*r,0,e),l.fill()};for(let Y=0;Y<36e3;Y++){let le=x(-65,65),ae=x(-65,65);l.fillStyle=x()<.5?`rgba(30,50,10,${x(.05,.16)})`:`rgba(255,250,200,${x(.04,.14)})`;let _e=x(.05,.22)*r;l.fillRect(A(le),A(ae),_e,_e)}let O=(Y,le,ae,_e,$e,It,Kt,Xe)=>{l.save(),l.translate(A(Y),A(le)),l.rotate($e),l.fillStyle=It,l.fillRect(-ae*r/2,-_e*r/2,ae*r,_e*r),l.fillStyle=Kt;for(let nt=-ae/2+.1;nt<ae/2-.1;nt+=Xe)l.fillRect(nt*r,-_e*r/2,Xe*r*.45,_e*r);l.restore()};O(17,14,7,6,.3,"#a98a55","#5d7d33",.55),O(-8,27,7,8,-.2,"#b9a45e","#d8c274",.5),O(-3.5,11.8,4,3,.1,"#8f9d4d","#6d8a38",.4),O(-24,-4,6,8,.4,"#b99b5c","#64863a",.55),O(17,24,5,4,.7,"#93a951","#7b953d",.4);let Z=(Y,le,ae)=>{let _e=($e,It,Kt=[])=>{l.strokeStyle=$e,l.lineWidth=It*r,l.setLineDash(Kt.map(Xe=>Xe*r)),l.beginPath(),Y.forEach(([Xe,nt],ri)=>{if(!ri)return l.moveTo(A(Xe),A(nt));let Ut=Y[ri+1];Ut?l.quadraticCurveTo(A(Xe),A(nt),A((Xe+Ut[0])/2),A((nt+Ut[1])/2)):l.lineTo(A(Xe),A(nt))}),l.stroke()};if(l.lineCap="round",l.lineJoin="round",ae===2){_e("#b59b6c",le+.4),_e("#d2bd90",le);return}_e(ae?"#cfd8e2":"#c9bfa6",le+.55),_e(ae?"#8d959e":"#5b6067",le),l.lineCap="butt",_e("#f2f2ee",.09,[.7,.6])};Z([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9),Z([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2),Z([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9),Z([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],2),z.forEach(Y=>Z(Y,1.1,2)),Z([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9),Z([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1),Z(C[1],1.9),Z(C[2],1.8),Z(C[3],1.2,2),Z(C[4],1.4,2),Z(C[5],1.2,2),Z(C[6],2),Z(C[0],3.6),E(0,1,8.8,"#b7a88f"),l.strokeStyle="#cdbfa6",l.lineWidth=.12*r,l.setLineDash([]);for(let Y=1;Y<9;Y+=1)l.beginPath(),l.arc(A(0),A(4),Y*r,0,e),l.stroke();E(17,-5,6.4,"#aeb0ae"),l.fillStyle="#c5c6c2";for(let Y=0;Y<9;Y++)for(let le=0;le<9;le++)(Y+le)%2&&l.fillRect(A(12.5+Y),A(-9.5+le),r,r);l.fillStyle="#6a6f76",l.fillRect(A(16),A(28.5),12*r,9*r),l.fillStyle="#f4f4f0";for(let Y=0;Y<9;Y++)l.fillRect(A(16.6+Y*1.3),A(28.7),.09*r,2.2*r);l.lineWidth=.16*r,l.strokeStyle="#3ddc6a",l.strokeRect(A(16.6),A(31.6),10.8*r,5.4*r),l.fillStyle="#3ddc6a22",l.fillRect(A(16.6),A(31.6),10.8*r,5.4*r);{E(-54.5,-8,4.5,"#b89a6a"),E(-54.5,-8,3.6,"#a98a5c"),l.strokeStyle="#6f5636",l.lineWidth=.07*r;for(let Y=0;Y<70;Y++){let le=-54.5+x(-3.4,3.4),ae=-8+x(-3.4,3.4);if(!(m(le+54.5,ae+8)>3.6)){l.beginPath(),l.moveTo(A(le),A(ae));for(let _e=0;_e<4;_e++)le+=x(-.55,.55),ae+=x(-.55,.55),l.lineTo(A(le),A(ae));l.stroke()}}}l.fillStyle="#b9764a",l.fillRect(A(-7.5),A(52.6),12.5*r,5*r),l.strokeStyle="#fff",l.lineWidth=.1*r,l.strokeRect(A(-.2),A(54.3),3.2*r,2.6*r),l.fillStyle="#5f9a45",l.fillRect(A(-26),A(28),16*r,11.6*r),l.fillStyle="#6aa74e";for(let Y=0;Y<8;Y+=2)l.fillRect(A(-26+Y*2),A(28),2*r,11.6*r);l.strokeStyle="#fff",l.lineWidth=.12*r,l.strokeRect(A(-25.5),A(28.5),15*r,10.6*r),l.beginPath(),l.moveTo(A(-18),A(28.5)),l.lineTo(A(-18),A(39.1)),l.stroke(),l.beginPath(),l.arc(A(-18),A(33.8),1.7*r,0,e),l.stroke(),l.fillStyle="#fff";for(let Y=0;Y<6;Y++)l.fillRect(A(-1.2+Y*.42),A(37.4),.24*r,1.5*r);let J=new jn(c);return J.colorSpace=Mi,J.anisotropy=8,J},rt=function(i,r,c,l,f,p="#3f6b4f"){i.in(r,c,l,f),i.box("#f6efe2",0,-.07,0,.62,.94,.07),i.box("#2d4154",0,0,.02,.44,.78,.08),i.box("#f6efe2",0,0,.045,.05,.78,.07),i.box(p,-.4,0,.03,.26,.8,.07),i.box(p,.4,0,.03,.26,.8,.07),i.box("#d9cdb8",0,-.13,.06,.8,.08,.16),i.out()},it=function(i,r,c,l,f,p){let _=c*.32;i.a("tet",f,0,l,0,r+.5,_,c+.6),i.box("#8f5a3c",0,l-.1,0,r+.36,.12,c+.46);for(let M=-r/2;M<=r/2;M+=.42)for(let S of[1,-1])i.a("box",f,M,l+_*.5+.05,S*(c+.6)*.25,.07,.07,m(_,(c+.6)/2),S*Math.atan2(_,(c+.6)/2),0,0);i.box(f,0,l+_-.05,0,r+.5,.13,.18),p&&i.a("tet","#f7faff",0,l+.12,0,r+.55,_+.12,c+.5)},Pe=function(i,r,c,l,f,p,_,M,S={}){i.in(r,c,l,f);let A=M*1.55,E=S.m||Te(lt),O=S.p||Te(["#3f6b4f","#7b4a34","#56738a"]);i.box(E,0,-1.2,0,p,A+1.2,_),i.box("#b9aa92",0,-1.2,0,p+.1,1.65,_+.1);for(let Y=1;Y<M;Y++)i.box("#f5ead6",0,Y*1.55-.04,0,p+.08,.09,_+.08);i.box("#f5ead6",0,A-.16,0,p+.18,.16,_+.18);let Z=h(1,b(p/1.45)),J=h(1,b(_/1.5));for(let Y=0;Y<M;Y++){let le=Y*1.55+.42;for(let ae=0;ae<Z;ae++){let _e=(ae-(Z-1)/2)*p/Z;Y===0&&ae===b(Z/2)&&!S.np||rt(i,_e,le,_/2,0,O),rt(i,_e,le,-_/2,d,O)}for(let ae=0;ae<J;ae++){let _e=(ae-(J-1)/2)*_/J;rt(i,p/2,le,_e,d/2,O),rt(i,-p/2,le,_e,-d/2,O)}}if(!S.np){let Y=(b(Z/2)-(Z-1)/2)*p/Z;i.box("#d8cbb2",Y,0,_/2,.86,1.3,.12),i.box("#5a3825",Y,0,_/2+.03,.62,1.16,.12),i.box("#cbbca2",Y,0,_/2+.2,1,.1,.4)}if(S.piatto){i.box("#cfc4b0",0,A,0,p+.2,.1,_+.2);for(let Y of[1,-1])i.box(E,0,A,Y*_/2,p+.2,.42,.14),i.box(E,Y*p/2,A,0,.14,.42,_+.2)}else it(i,p,_,A,S.t||Te(tt),S.neve),i.box("#b98d6c",p*.27,A+_*.08,-_*.18,.36,_*.3+.25,.36),i.box("#8a4b33",p*.27,A+_*.38+.2,-_*.18,.46,.1,.46);i.out()},ee=function(i,r,c,l,f=0,p={}){if(p.div&&i.stat){j.set(r,c,l).applyMatrix4(i.st.at(-1));let Xe=xt(j.x,j.z);if(Xe){let nt=xe[Xe]||(xe[Xe]=new Ke);nt.st=[i.st.at(-1)],i=nt}}let _=p.s||1,M=p.pe||Te(We),S=p.c||Te(Me),A=p.g||Te(["#34435e","#4c4a48","#6a5641","#2f4b3e"]),E=p.k;i.in(r,c,l,f,_,p.rx||0);let O=i.vivo(),Z=O.fase=++Fe*.618%1;O.rigido=p.fermo;let J=(Xe,nt,ri,Ut,vi)=>{O.J=p.fermo||!vi?null:{p:Xe,a:nt,t:ri,v:Ut*(.85+Z*.3),m:vi}},Y=E==="giu"||E==="gin",le=E==="sed"||E==="man",ae=Y?.2:le?.24:.44,_e=ae+.38;for(let Xe of[-1,1]){let nt=[Xe*.085,ae+.02,0];E==="cam"||E==="sca"||E==="por"?J(nt,[Xe,0,0],E==="sca"?1:2,.35,E==="sca"?.3:.62):E==="sed"?J([Xe*.085,ae,.24],[1,0,0],1,.07,.12):J(),Y?(Le(O,A,[Xe*.09,.24,-.04],[Xe*.1,.15,.2],.075),Le(O,A,[Xe*.1,.15,.2],[Xe*.1,.05,E==="gin"?-.12:.05],.065)):le?(Le(O,A,nt,[Xe*.095,ae+.02,.24],.075),Le(O,A,[Xe*.095,ae,.25],[Xe*.095,.05,.27],.065),O.box("#2b2624",Xe*.095,0,.31,.12,.08,.22)):(Le(O,A,nt,[Xe*.085,.06,0],.075),O.box("#2b2624",Xe*.085,0,.04,.12,.08,.22),p.gi&&O.box(p.gi,Xe*.085,.2,.03,.13,.1,.1),p.fa&&O.box(p.fa,Xe*.158,.08,0,.015,.36,.05),p.st&&O.a("cyl",p.st,Xe*.085,.15,0,.08,.035,.08))}J(),O.a("cyl",S,0,ae+.22,0,.165,.42,.115),O.a("sph",p.sp||S,0,ae+.41,0,.172,.085,.12),p.v?(O.a("cyl",p.v,0,ae+.24,0,.178,.34,.128),O.a("cyl","#f4f6f8",0,ae+.18,0,.182,.05,.132)):p.st&&O.a("cyl",p.st,0,ae+.16,0,.172,.05,.122),p.tri&&["#0a8a43","#fff","#d3202a"].forEach((Xe,nt)=>O.a("box",Xe,-.05+nt*.05,ae+.24,.118,.05,.44,.03,0,0,-.62));let $e=Ee[E]||[.08,.08,0],It=$e[2];[-1,1].forEach((Xe,nt)=>{let ri=$e[nt],Ut=[Xe*.19,_e,0],vi=[Xe*(.23-It),_e-a(ri)*.33,n(ri)*.33];E==="cam"?J(Ut,[-Xe,0,0],2,0,.5):E==="por"?J():E==="su"?J(Ut,[0,0,Xe],1,.62,.34):E==="sal"?J(Ut,[0,0,1],1,.55,nt?.36:.05):E==="av"?J(Ut,[-1,0,Xe*.2],1,.27+nt*.06,.17):E==="tel"?J(Ut,[-1,0,0],nt?1:3,nt?.12:.14,nt?.05:.7):E==="giu"?J(Ut,[1,0,0],1,1.3,.05):E==="ind"?nt?J(Ut,[0,1,.1],1,.1,.42):J(Ut,[-1,0,0],1,.09,.12):E==="pia"?J(Ut,[1,0,0],1,.85,.07):E==="sed"?J(Ut,[-1,0,0],3,.09+nt*.03,.35):E==="man"?nt?J(Ut,[-1,0,0],3,.2,1.2):J(Ut,[-1,0,0],1,.1,.05):E==="gin"?J(Ut,[-1,0,0],1,.42,.2):E==="naso"?J(Ut,[0,1,0],1,.16,.12):E==="sca"?J(Ut,[-Xe,0,0],1,.35,.4):E==="spa"?J(Ut,[-1,0,0],1,.4,.42):nt?J(Ut,[-1,0,-.15],3,.075,1.15):J(Ut,[-1,0,0],1,.1,.09),Le(O,p.br||S,Ut,vi,.052),O.a("ico",p.gu||M,vi[0],vi[1],vi[2],.057,.057,.057),nt&&p.ma&&p.ma(O,...vi),!nt&&p.ms&&p.ms(O,...vi),nt&&E==="tel"&&O.box("#111",vi[0]-.02,vi[1]-.06,vi[2],.03,.15,.07)});let Kt=[0,ae+.47,0];E==="pia"?J(Kt,[1,0,0],1,.3,.12):E==="giu"?J(Kt,[1,0,0],1,.5,.06):J(Kt,[0,1,0],1,.07,.5),O.a("cyl",M,0,ae+.47,0,.055,.1,.055),O.a("sph",M,0,ae+.63,.005,.135,.15,.135);for(let Xe of[-.05,.05])O.box("#1d1d22",Xe,ae+.625,.127,.03,.036,.02);if(p.e)O.a("sph",p.e,0,ae+.69,0,.165,.12,.165),O.a("cyl",p.e,0,ae+.665,.02,.19,.025,.2);else if(p.b)O.a("cyl",p.b,0,ae+.755,-.01,.165,.07,.165),p.bf&&O.a("cyl",p.bf,0,ae+.725,-.01,.158,.035,.158),O.box("#111",0,ae+.7,.15,.2,.02,.12);else{let Xe=p.h||Te(V);O.a("sph",Xe,0,ae+.69,-.025,.148,.115,.145),p.lu&&O.a("sph",Xe,0,ae+.58,-.08,.13,.17,.08),p.cu&&O.box("#fff",0,ae+.76,-.01,.24,.14,.24)}p.cf&&(O.a("cyl","#222",0,ae+.65,0,.155,.03,.05),O.box("#222",.1,ae+.56,.12,.03,.03,.1)),J(),p.cas&&O.box(p.cas,0,ae+.12,.36,.4,.26,.26),p.z&&O.a("box",p.z,0,ae+.24,-.17,.24,.32,.14),O.J=null,O.rigido=0,i.out()},cn=function(i,r,c,l=.2){for(let f of r)for(let p of[-1,1])i.a("cyl","#1b1c1f",f,l,p*c,l,.16,l,d/2),i.a("cyl","#b9bec5",f,l,p*(c+.07),l*.5,.04,l*.5,d/2)},yi=function(i,r,c,l,f,p){i.in(r,c,l,f),i.box(p,0,.16,0,1.75,.36,.84),i.box(p,-.08,.5,0,1,.32,.74),i.box("#27323f",-.08,.53,0,1.03,.25,.66),i.box("#27323f",-.08,.53,0,.84,.25,.76),i.box(p,-.08,.77,0,.94,.05,.72),i.box("#fff6cf",.86,.3,.27,.05,.12,.18),i.box("#fff6cf",.86,.3,-.27,.05,.12,.18),i.box("#c22",-.86,.3,.27,.05,.12,.18),i.box("#c22",-.86,.3,-.27,.05,.12,.18),cn(i,[-.53,.55],.38),i.out()},Us=function(i,r,c,l){i.box(r,-.2,.22,0,2.1,1.12,1),i.box(r,1.02,.22,0,.5,.58,.98),i.a("box",r,.92,.98,0,.44,.62,.94,0,0,-.5),i.a("box","#26313e",1.02,.99,0,.36,.44,.84,0,0,-.5),i.box("#26313e",.62,.8,0,.42,.36,1.02),i.box(c,-.2,.52,0,2.12,.2,1.02),l&&(i.box(l,-.5,.82,.51,.36,.12,.03),i.box(l,-.5,.7,.51,.12,.36,.03),i.box(l,-.5,.82,-.51,.36,.12,.03),i.box(l,-.5,.7,-.51,.12,.36,.03)),i.box("#2a6bff",.45,1.34,.24,.2,.13,.3),i.box("#2a6bff",.45,1.34,-.24,.2,.13,.3),i.box("#fff6cf",1.27,.45,.3,.04,.14,.2),i.box("#fff6cf",1.27,.45,-.3,.04,.14,.2),cn(i,[-.75,.85],.46,.24)},Fs=function(i,r){i.box("#24272c",0,.3,0,3.3,.16,.9),i.box(r,1.25,.36,0,.9,1.1,1.08),i.box("#26313e",1.55,.88,0,.34,.42,.98),i.box("#26313e",1.3,.88,0,.5,.4,1.1),i.box("#fff6cf",1.71,.5,.34,.04,.14,.2),i.box("#fff6cf",1.71,.5,-.34,.04,.14,.2),i.box("#2a6bff",1.2,1.46,0,.22,.13,.8),cn(i,[-1.05,-.55,1.15],.48,.27)},ln=function(i){let r=new Ke;return i(r),{g:r.geo(),l:[]}},Ge=function(i,r,c,l=0,f=0){let p=new dt(i,r);return p.rotation.x=-d/2,p.position.set(l,c,f),p.receiveShadow=!0,X.add(p),p},Vm=function(i,r){let c=He&&He.id==="treno",l=c?zn.n:0;c?l&&(zn.q=U?1:v(zn.q+r/zm[l-1])):(zn.n=zn.q=0,Co=-1);let f=zn.q,p=J=>(J=v(J),J*J*(3-2*J)),_=c?38:g(22,44,.5+.5*n(i*.12)),M=-1,S=l===1;S&&(_=f<.5?g(54,36,1-(1-v(f/.14))**2):g(36,24.9,p((f-.52)/.2)),M=f<.32?20.6:f<.5?g(20.6,33.05,p((f-.32)/.17)):_-2.95),cr.visible=S&&f>.3||!c,cr.position.set(S?M:20.9,5.05,9),cr.visible=S&&f>.3,nd.visible=S;for(let J of Um){let Y=v((f-.76-J.i*.015)/.13);ot(J,g(J.a,J.c,Y),5.02,g(9.9,J.z,Y),r,J.i%2?-.4:.5),J.g.visible=S&&f>.76+J.i*.015}let A=l===2;{let J=A?p((f-.2)/.1):0,Y=A&&f>.455&&f<.84;if(os[0].rotation.z=g(-1.4,0,J),os[1].rotation.z=g(1.4,0,J),Y){let $e=v((f-.455)/.04);os[1].rotation.order="YXZ",os[1].rotation.set(0,$e*1.4,$e*.44),os[1].position.set(On+1.2,5.35-$e*.12,10.62)}else os[1].position.set(On+1.2,5.35,10.62),os[1].rotation.x=os[1].rotation.y=0;if(ed.color.set(A&&f>.17&&(U||n(i*7)>-.3)?"#ff1030":"#5a0008"),Os.visible=A,pa.visible=A&&f<.5,A){let $e=f<.4?g(1.2,9.05,p(f/.15)):g(9.05,13.7,p((f-.42)/.12)),It=v((f-.56)/.08);if(rd(Os,$e),It>0){let[nt,ri]=$t([[On,13.7],[51.3,14.2],[48.6,14.2]],It),Ut=Os.position,vi=nt-Ut.x,yr=ri-Ut.z;Os.position.set(nt,3.78,ri),Os.rotation.set(0,g(-d/2,-d,w(0,.45,It)),0)}let Kt=f<.3?g(4.6,12.1,p((f+.06)/.13)):12.1,Xe=v((f-.3)/.1);if(rd(pa,Kt),Xe>0){let[nt,ri]=$t([[On,12.1],[On,13.9],[51.3,14.2],[45.5,14.2]],Xe);pa.position.set(nt,Xe<.25?rs(ri):3.78,ri),pa.rotation.set(0,g(-d/2,-d,w(.15,.45,Xe)),0)}_=f<.52?g(12,20,v(f/.52)):g(20,41.2,1-(1-v((f-.52)/.18))**2)+11*v((f-.87)/.13)**2,f<.5&&(_=-60)}let le=v((f-.68)/.06),ae=g(48.6,49.6,le),_e=g(14.7,12.7,le);ot(id,ae,3.78,_e,r,.6),id.g.visible=A&&f>.68&&le<1,To.visible=A&&le>=1,To.position.set(49.6,3.78,12.7),To.rotation.y=.7}for(let J of Gm){let Y=v((f-.71)/.08),[le,ae]=$t(J.P,Y);ot(J.w,le,ae>13.4?3.78:rs(ae),ae,r,J.r),J.w.g.visible=A&&Y>0&&Y<1,J.l.visible=A&&Y>=1,J.l.position.set(le,rs(ae),ae),J.l.rotation.y=J.r}let E=l===3,O=E?p((f-.03)/.08):0,Z=E?p((f-.7)/.07):0;wo.rotation.x=-O*.93+(E&&f<.05||!E?n(i*2.1)*.02:0),Eo.position.set(0,g(2.35,4.3,Z)+n(Z*d)*.5,g(0,-2.7,Z)),Eo.rotation.x=-.66*O+Z*.1,Eo.rotation.z=Z*.5,wo.visible=!0,E&&(_=f<.8?g(17,34.4,1-(1-v((f-.1)/.2))**2):g(34.4,43.5,((f-.8)/.2)**2)),E&&f<.1&&(_=-60);for(let J of sd){let Y=v((f-.34-J.i*.015)/.12),le=v((f-.77)/.1),ae=le>0?1-le*(J.i===2?.55:.62):Y,[_e,$e]=$t(J.P,ae),It=$e>12.5?3.76:$e<10.7?5.05:g(5.05,3.76,($e-10.7)/1.8);ot(J.w,_e,It,$e,r);let Kt=Y>=1&&le<=0;J.w.g.visible=E&&Y>0&&!Kt,J.l.visible=E&&Kt,J.l.position.set(_e,It,$e),J.l.rotation.y=J.i===2?-1.9:J.i?d/2+.3:-d/2-.3}if(ad.o.visible=E,E&&ad.step(r,f>.48&&f<.7?1:0),Su.position.x=_,Su.visible=_>-30,c&&l){let J=Bm[l-1],Y=J.filter(le=>f>=le).length;if(Y!==Co){Co=Y;let le=s("faseV");if(le&&(le.textContent=Om[l-1][Y]),!nn.size){let ae=l===1&&Y===4?{x:25.2,y:5.5,z:10.7,r:9.5,t:1.1,p:.92}:l===1&&Y===3?{x:29,y:5.5,z:10,r:16,t:.1,p:1.02}:km[l-1][0];Object.assign(Ye,ae),Ye.r=ae.r*fs(He)}}}},t1=function(i,r){let c=He===ct[7],l=Hi.q=c?v(Hi.q+(Hi.go?r*.036:-Hi.q)):0;c||(Hi.go=0),U&&Hi.go&&(Hi.q=1);let f=Jm,p=v(l/.2),_=p*p*(3-2*p);Ym.visible=l<=0,pd.visible=l>0,Ro.visible=l>.13;{let S=w(.13,.2,l);Ro.scale.y=1,Ro.position.y=-.6*(1-S)}Cu.o.visible=c&&l>0,Cu.o.visible&&Cu.step(r,l<.2?1:0),Zm.forEach((S,A)=>{let E=v((l-S.d*.12)/.17),O=E*E*(3-2*E),[Z,J]=Eu(O*.92),Y=w(.7,1,O),le=g(Z+S.o*2.2*(.5+.5*O),S.f[0],Y),ae=g(J-S.d*3*(1-O),S.f[1],Y);ve.position.set(le,K(le,ae)+.05+o(n(O*14+S.r))*.5*n(O*d),ae),ve.rotation.set(O*S.r*3,S.r,O*S.r*2);{let _e=l>0?S.s*w(0,.05,E+.001):1e-4,$e=1+.5*Y;ve.scale.set(_e*$e,_e*g(1.15,.5,Y),_e*$e)}ve.updateMatrix(),Bs.setMatrixAt(A,ve.matrix)}),Bs.instanceMatrix.needsUpdate=!0,Bs.visible=l>0;{let S=i*.12%1,A=v((l-.02)/.09),E=-8.4+n(i*.25)*.9,O=-36.2;ot(Do[0],g(E,-10.2,A),f(g(E,-10.2,A),g(O,-33,A)),g(O,-33,A),r,.4),Do[0].g.visible=c&&l<.1;let Z=g(E+1.6,-3.9,A),J=g(O-.3,-34.6,A);ot(Do[1],Z,f(Z,J),J,r,-1.3),Do[1].g.visible=c&&l<.13,No.visible=c&&l>=.13,No.position.set(-3.9,f(-3.9,-34.6),-34.6),No.rotation.y=-1.1}for(let S of jm){let A=l<.22?0:l<.36?1:l<.66?2:l<.88?3:4,E,O,Z=0,J=v((l-.22)/.13),Y=.5-.5*a(v((l-.38)/.27)*d*3),le=v((l-.66)/.05);l<.36?([E,O]=$t([S.a,[-9.4,-28],S.b],J),J>=1&&(Z="cerca")):l<.66?(E=g(S.b[0],S.c[0],Y),O=g(S.b[1],S.c[1],Y),Z=(i*.5+S.ry)%2<1.4?"cerca":0):(E=g(S.c[0],S.d[0],le),O=g(S.c[1],S.d[1],le),Z=le<1?0:l<.88?"scava":"fine"),Z==="cerca"&&l>=.36?(E=S.fx===void 0?E:S.fx,O=S.fz===void 0?O:S.fz):(S.fx=E,S.fz=O),ot(S.w,E,f(E,O),O,r,Z==="cerca"?d:void 0),S.w.g.visible=c&&A>0&&!Z;for(let ae in S.P){let _e=S.P[ae];_e.visible=c&&A>0&&Z===ae,_e.visible&&(_e.position.set(E,f(E,O),O),_e.rotation.y=ae==="cerca"?d:Math.atan2(Io[0]-E,Io[1]-O))}}{let S=v((l-.21)/.12),A=v((l-.35)/.29),E=A*d*7,O,Z;if(l<.35)[O,Z]=$t([[-8.2,-24.2],[-9.2,-28],[-10,-29.6]],S);else{let J=w(.8,1,A);if(O=g(-10.4+n(E)*2.1,Io[0]+.95,J),Z=g(-29.6-A*3.2+a(E*1.7)*.4,Io[1]+.25,J),l>.66){let Y=w(.66,.7,l);O=g(O,-12.4,Y),Z=g(Z,-30,Y)}}ot(gd,O,f(O,Z)+(l>.6&&l<.66?o(n(i*9))*.12:0),Z,r,l>.6&&l<.68?-2.2:1.9),gd.g.visible=c&&l>.22}{let S=v((l-.68)/.12),[A,E]=$t([[-8,-24.6],[-9,-28],[-9.6,-29.3]],S);Po.visible=c&&l>.68,Po.position.set(A,f(A,E)+.02,E),Po.rotation.y=.4,Lo.visible=c&&l>.88,Lo.position.set(A,f(A,E)+.12,E),Lo.rotation.y=.4}let M=l<=0?0:l<.2?1:l<.36?2:l<.6?3:l<.86?4:5;if(c&&M!==lr){lr=M;let S=s("faseV");S&&(Hi.go||M)&&(S.textContent=e1[M]),M===3&&!nn.size&&Object.assign(Ye,{x:-10.6,y:10,z:-31.2,r:10*fs(ct[7]),t:-.05,p:1})}c||(lr=-1)},f1=function(i,r){let c=!He||He===ct[11];for(let S of[c1,l1,u1])S.o.visible=He===ct[11],S.o.visible&&S.step(r,1);if(!c)return;wd(Md,Td,zi,i+2,o1);let l=0;if(r){let S=Id[Lu],A=(S[0]-Uo+Vs)%Vs;ur>0?(ur-=r,ur<=0&&(Lu=(Lu+1)%Id.length)):A<Pd*r*1.5?ur=S[1]:Uo=(Uo+Pd*r)%Vs}let f=Uo/Vs,p=Pu.getPointAt(f),_=Pu.getTangentAt(f);Rd.position.set(p.x,K(p.x,p.z)+.04,p.z),Rd.rotation.y=Math.atan2(-_.z,_.x);let M=m(p.x+23.1,p.z-41.4);l=M<2.6&&!(ur>1.2&&M<2.6)?1:0,Iu.rotation.z=g(Iu.rotation.z,l*1.35,r?u(1,r*4):1)},C1=function(i,r,c,l){let f=_=>He===ct[_],p=(_,M)=>{_.visible=M};{let _=c(12);d1.parent.scale.y=.45+.55*_;let M=2.2+_*1.1+n(r*1.5)*.06;Fo.scale.setScalar(M),Fo.visible=!He||f(12);for(let S of h1){let A=v((_-.15-S.k)/.6),E=A?0:1,O=r*.7+S.k*50;ot(S,g(S.a,S.c,A)+E*n(O)*.8,3.74,g(S.b,S.d,A)+E*a(O)*.5,i,-.5)}}Ld.o.visible=f(13),f(13)&&Ld.step(i,gi.some(_=>_.alt.riempi&&_.alt.riempi.visible)?1:0);{let _=l(c(13));ma.position.y=g(3.35,2.02,_),ma.scale.setScalar(g(4.05,1.5,_))}{let _=l(c(14));Dd.rotation.y=g(1.45,0,_);let M=!He||f(14);p(Kd.o,M),p(Qd.o,M),p(Ud.o,f(14)),f(14)&&Ud.step(i,1);{let S=.5-.5*a(r*.45),[A,E]=Nd,O=Du.g;O.position.set(g(A[0],E[0],S*.84),g(A[1],E[1],S*.84)-.02,g(A[2],E[2],S*.84)),O.rotation.y=Math.atan2(E[0]-A[0],E[2]-A[2])}M&&(Kd.step(i,1),Qd.step(i,1))}{let _=c(15),M=l(v(_/.28));for(let{g:S,q:A}of Fd)S.rotation.y=A*M*1.9;Od.rotation.y=M*1.75,Bo.material.color.set(_>.93?"#00c853":n(r*8)>-.2?"#f0001c":"#5a0008");for(let S of m1){let A=v((_-S.k)/.68),[E,O]=$t(S.P,A);ot(S,E,Wi+.02,O,i,A>.5?.1:Math.PI-.3),S.tel&&(S.tel.visible=A>=1,S.g.visible=A<1)}p(zd.o,f(15)),f(15)&&zd.step(i,1)}{let _=f(16)?c(16):0,M=f(16);Bd.forEach((S,A)=>{S.material.color.setScalar(M?_>.25+A*.2?.06:1:.32)}),x1.forEach((S,A)=>S.material.color.set(M&&_<.3+A*.3?"#ffe9a8":"#6f6a58")),ko.material.opacity=M?.2*v(_*2-1):0}{let _=c(17);for(let M of kd){let S=v((_-M.k)/.36),A=v(S/.3),E=v((S-.3)/.7);ot(M,g(-2,M.f[0],E),3.74,g(g(52,53.6,A),M.f[1],E),i,d*.9),M.g.visible=S>0}}p(Nu.o,f(18)||!He),p(Vd.o,f(18)),p(Gd.o,f(18)),f(18)&&(Vd.step(i,1),Gd.step(i,1)),Nu.o.visible&&Nu.step(i,f(18)?c(18)>.3?1:.05:.35);{let _=c(19),M=3.74,S=A=>w(0,1,A);{let A=v(_/.62),[E,O]=$t([[-40.2,42.6],[-39,41.4],[-37.4,40.8],[-36.9,40.7],[-35.72,40.47],[-34.7,40.26]],A),Z=v((E+37.1)/1.35);ot(v1,E,M+.38*Z,O,i,1.77);let J=v(_/.6),[Y,le]=$t([[-40.6,43.4],[-39,42.4],[-37.2,41.75],[-36.3,41.65]],J);ot(_1,Y,M,le,i,2.6)}Uu.rotation.set(0,.2,g(.24,-1.42,S((_-.74)/.14)));{let A=v((_-.12)/.4),E=v((_-.52)/.07),[O,Z]=$t([[-38.4,44.4],[-36.6,46],[-34,46.1],[-33.1,45.6]],A);ot(y1,g(O,-33.1,E),M+(E>0?g(0,.36,E)+n(E*d)*.45:0),g(Z,44.05,E),i,E>=1?.6:d);let J=v((_-.1)/.42),[Y,le]=$t([[-38.9,45],[-36.8,46.8],[-34.4,46.7]],J);ot(b1,Y,M,le,i,2.5)}{let A=v(_/.16),[E,O]=$t([[-34.6,45.7],[-35.1,44.95],[-35.75,44.92]],A),Z=v((_-.24)/.05),J=.36*v((_-.3)/.14)+.64*v((_-.61)/.17),Y=v((_-.79)/.06);Hd.rotation.y=g(1.7,0,S((_-.16)/.05));let[le,ae]=$t([[-35.9,45.5],[-34.6,45.9],[-32.3,45.2]],J);if(Ho.visible=_<.29,Ho.position.set(-35.55,M,45.55),Ho.rotation.y=-2.7,Go.g.visible=_>=.29,ot(Go,le,M,ae,i,d),_<.29)en.position.set(-35.9,3.74,44.9),en.rotation.y=0;else if(Y<=0){let _e=Go.r;en.position.set(le+n(_e)*.38,M+.42,ae+a(_e)*.38),en.rotation.y=_e}else{let _e=Go.r;en.position.set(g(le+n(_e)*.38,-32.35,Y),M+g(.42,.36,Y)+n(Y*d)*.1,g(ae+a(_e)*.38,44.1,Y)),en.rotation.y=d*.5+d*.5*0}_<.24?ot(Vo,E,M+(A>.8?.05:0),O,i,-1.6):(Vo.g.position.set(en.position.x,en.position.y+.05,en.position.z),Vo.g.rotation.y=en.rotation.y+d/2,Vo.u.V.value=0)}}{let _=c(20),M=f(20),S=M?_:0;qd.scale.setScalar(h(.001,l(v(S*2)))),qd.visible=S>.01,Wo.rotation.z=U?0:S>.02&&S<.95?n(r*46)*.012:0,M1.forEach((A,E)=>{let O=(r*.45+E/3)%1;A.visible=S>.3,A.scale.setScalar(2+O*4),A.material.opacity=(1-O)*.55})}{let _=c(21);{let M=(r*1.83+.75)%1;M<jd&&f(21)&&i&&si.battito(),jd=M}Yd.rotation.x=.12+.12*n(r*e*1.83),ot(Zd,g(-17.3,-19.1,_),3.74,g(51.1,52.9,_),i,_>.5?-1.6:.6),Zd.g.visible=_<1,Ou.visible=_>=1}{let _=f(22)?c(22):0,M=_>0&&_<1;Jd.forEach((S,A)=>{let E=-44.6+A*.7,O=-19.4-A*1.35,Z=-48.4+(A-2)*.55-o(A-2)*.3,J=-26.9+(A-2)*-1.15,Y=(r*.09+A*.37)%1,le=Y<.5?Y*2:2-Y*2;ot(S,g(E-(M?0:le*.8),Z,_),8.04,g(O-(M?0:le*.7),J,_),i,-2.4)});{let S=_<=0?n(r*.5)*.9:0;ot(S1,g(-46,-50,_)+S,8.04,g(-22.4,-27.8,_)+(_<=0?a(r*.5)*.5:0),i,-2.4)}zu.position.set(g(-45,-50,_)+a(r*.5)*(1-_)*2.4,12.4+n(r*1.3)*.15,g(-24,-28.2,_)+n(r*.5)*(1-_)*2)}{let _=c(23),M=ct[23],S=M.d||0,A=v(_/.42),E=l(v((_-.46)/.54));ar(T1,-24.6,7.06,-40+E*6.4,-d/2,S,.6,1),ar(A1,-20.6+E*1.75,7.02,-39.5+E*4.6,-1.2,S,.6,1);for(let O of w1){let Z=v((A-O.i*.05)/.82);ot(O,g(O.x,O.a,Z),7.02,g(O.z,O.c,Z),i,.3),O.g.visible=Z<1}E1.forEach((O,Z)=>{let J=(r*.4+Z/3)%1;O.visible=f(23)||!He,O.scale.setScalar(.3+J*2.4),O.material.opacity=(1-J)*.8,O.quaternion.copy(Ae.quaternion)})}f(14)?(fn.position.set(15.2,6.6,50),fn.color.set("#ff8a33"),fn.intensity=26+8*n(r*11)+5*n(r*17)):f(16)?(fn.position.set(41,4.9,42.6),fn.color.set("#ffe2a0"),fn.intensity=g(26,9,v(c(16)))):f(22)?(fn.position.set(-49,13,-26),fn.color.set("#dfeaff"),fn.intensity=30):fn.intensity=0},ip=function(){let i=wi/Ei;return i<.8?u(510,107/Math.tan(.279)/i*.92):u(365,h(258,258*(1.4/i)))},I1=function(){document.body.classList.toggle("lim",!!Hs&&innerWidth>1e3),s("bLim").setAttribute("aria-pressed",!!Hs)},qo=function(){wi=innerWidth,Ei=innerHeight,ku=wi<=1e3||Ei<=520?1:v(u(wi/1440,Ei/800),1,3)*(Hs?1.16:1),document.documentElement.style.setProperty("--z",ku.toFixed(3)),I1(),Re=ue(),se.setPixelRatio(Re),se.setSize(wi,Ei,!1),Ae.aspect=wi/Ei,Ae.updateProjectionMatrix(),mt.value=Ei*Re/(2*Math.tan(Ae.fov*d/360)),He||(Ye.r=ip()*(li&&!fr()?1.28:1))},fs=function(i){let r=s("scheda").getBoundingClientRect(),c=fr(),l=c?1:h(.35,1-(wi-r.left)/wi),f=c?h(.3,1-r.height/Ei):1;return u(2.6,h(1,.98/(wi/Ei*l),.8/f)*(i.id==="casa"?1.12:1))},np=function(i){s("scheda").classList.toggle("compatta",i),s("leggi").setAttribute("aria-expanded",!i),s("leggi").textContent=i?"Cosa fare e cosa evitare":"Torna alla scena"},L1=function(){Gu();let i=1e9,r=null;Mf();for(let c of Np){if(c.hidden)continue;let l=c.getBoundingClientRect(),f=m(l.left+22-wi/2,l.top+22-Ei/2);f<i&&(i=f,r=c)}r&&(r.classList.add("guida"),r.focus({preventScroll:!0}))},Ni=function(i,r=1){if(i&&(Gu(),Hu()),Wu(),Qo(),i!==He&&si.volo(),He=i,si.ambiente(i&&i.id),document.body.classList.toggle("aperta",!!i),s("scheda").hidden=!i||!!li,s("spilli").hidden=!!i,yu.forEach(S=>S.e.hidden=!0),!i){Object.assign(Ye,{x:0,y:1,z:0,r:ip()*(li&&!fr()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,"",location.pathname+location.search)}catch(S){}r&&s("scena").focus({preventScroll:!0});return}let[c,l]=i.p,[f,p,_]=i.cam;for(Ye.x=c,Ye.z=l,Ye.y=K(c,l)+1.7,i.tg&&([Ye.x,Ye.y,Ye.z]=i.tg),i.id==="coc"&&(Ye.y=7.9,Ye.z=-2.9),i.id==="allerta"&&(Ye.y=8),i.id==="terremoto"&&(Ye.y=7.8,Ye.z=-9),i.id==="temporale"&&(Ye.y=7.6),i.id==="incendio"&&(Ye.y=10),i.id==="frana"&&(Ye.y=7.5),i.id==="casa"&&(Ye.x=9.4,Ye.z=22,Ye.y=6.3),i.id==="alluvione"&&(Ye.x=29.5,Ye.z=10,Ye.y=3.4),Ye.t=p,Ye.p=_,np(!0);Rt.t-Ye.t>d;)Rt.t-=e;for(;Ye.t-Rt.t>d;)Rt.t+=e;s("tit").textContent=i.t,s("intro").textContent=i.i,s("si").innerHTML=W(i.si),s("no").innerHTML=W(i.no),s("casi").innerHTML=i.c.map(S=>`<details><summary>${S[0]}</summary><ul>${W(S[1])}</ul></details>`).join(""),s("link").innerHTML=`<a href="${P1(i.l[0])}">${i.l[1]}</a>`,s("fonti").innerHTML=(oy[i.id]||[]).map(S=>`<li><a href="${/^https/.test(S[1])?S[1]:Pm+S[1]}">${S[0]}</a></li>`).join(""),s("conta").textContent=`${i.k} di ${ct.length}`,s("corpo").scrollTop=0,U1(i);{let S=document.createElement("div");S.id="viag",S.hidden=!0,S.innerHTML='<span role="status"></span><button type="button">Salta il tragitto</button>',s("azione").append(S)}let M=sg(i);Ye.r=f*fs(i),i.q=0,i.go=0,i.d=0,M&&!Mn[i.id]&&(Bi[i.id].prima?setTimeout(()=>{He===i&&Je.id===i.id&&!Je.s&&uf(()=>{He===i&&!i.toc&&dr(i,1)})},1700):setTimeout(()=>{He===i&&Je.id===i.id&&uf()},i.id==="treno"?6500:4600)),Mn[i.id]?setTimeout(()=>{He===i&&!i.toc&&sp(i)},U?0:1300):i.range?(i.go=.75,s("acqua").value=75):M&&Bi[i.id].prima||(i.id==="treno"?setTimeout(()=>{He===i&&!i.toc&&!U&&s("azione").querySelector("button").click()},1500):i.on&&i.id!=="incendio"&&setTimeout(()=>{He===i&&!i.toc&&dr(i,1)},U?0:1500)),i.toc=0;try{history.replaceState(0,"","#"+i.h)}catch(S){}r&&s("tit").focus({preventScroll:!0})},hr=function(i){let[r,c]=i.p,[l,f,p]=i.cam;Object.assign(Ye,{x:r,z:c,y:K(r,c)+1.7,r:l*fs(i),t:f,p}),i.tg&&([Ye.x,Ye.y,Ye.z]=i.tg)},U1=function(i){let r=s("azione");if(i.id==="allerta"){r.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${D1.map((l,f)=>`<button type="button" data-l="${f}" style="background:${["#1fa34a","#ffd21f","#ff9c2b","#c8161f"][f]};color:${f===3?"#fff":"#111"}">${l}</button>`).join("")}</div><p id="esito" role="status"></p>`;let c=l=>{bo=l,s("esito").textContent=N1[l],r.querySelectorAll("button").forEach((f,p)=>f.setAttribute("aria-pressed",p===l))};r.onclick=l=>{let f=l.target.closest("button");f&&c(+f.dataset.l)},c(bo)}else if(i.range)r.onclick=null,r.innerHTML=`<label for="acqua">${i.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`,s("acqua").oninput=c=>{i.go=c.target.value/100,U&&(i.q=i.go)};else if(i.id==="treno")r.innerHTML=`<div class="tre" role="group" aria-label="Scene">${["Treno fermo","Auto sui binari","Albero sui binari"].map((c,l)=>`<button type="button" data-n="${l+1}">${c}</button>`).join("")}</div><p id="faseV" role="status"></p>`,r.onclick=c=>{let l=c.target.closest("button");l&&(zn.n=+l.dataset.n,zn.q=0,Co=-1,i.toc=1,r.querySelectorAll("button").forEach(f=>f.setAttribute("aria-pressed",f===l)),si.attiva("treno",zn.n))};else if(i.id==="neve"||i.id==="ricovero"){let c=i.id==="ricovero";r.innerHTML=`<button type="button">${i.on}</button><button type="button" id="due">${c?"Entra nel campo":"Fai scendere la valanga"}</button><p id="faseV" role="status"></p>`;let l=-1;r.onclick=f=>{let p=f.target.closest("button");if(p){if(p.id!=="due"){i.toc=1,dr(i,i.go?0:1),c||(Hi.go=Hi.q=0,lr=0,s("faseV").textContent="",s("due").textContent="Fai scendere la valanga",hr(i));return}if(c){l=(l+1)%(Xo.length+1);let _=Xo[l];_?Object.assign(Ye,{x:_[2],y:_[3],z:_[4],r:_[5]*fs(i),t:_[6],p:_[7]}):(l=-1,hr(i)),p.textContent=_?Xo[l+1]?"Avanti: "+Xo[l+1][0]:"Torna a tutto il campo":"Entra nel campo",s("faseV").innerHTML=_?`<b>${_[0]}.</b> ${_[1]}`:""}else{let _=Hi.go?0:1;Hi.go=_,Hi.q=0,lr=-1,p.textContent=_?"Rimetti la neve sulla montagna":"Fai scendere la valanga",_?(Object.assign(Ye,{x:-9,y:11.6,z:-33.2,r:16.5*fs(i),t:-.1,p:1.12}),si.attiva("frana",1)):(s("faseV").textContent="",hr(i))}}}}else Mn[i.id]?(r.innerHTML=`<button type="button">${i.on}</button><p id="faseV" role="status"></p>`,r.onclick=c=>{c.target.closest("#viag")||!c.target.closest("button")||(i.toc=1,sp(i))}):(r.innerHTML=`<button type="button">${i.on}</button>`,r.onclick=c=>{c.target.closest("button")&&(i.toc=1,dr(i,i.go?0:1))})},sp=function(i){let r=Mn[i.id],c=s("azione").querySelector("button");if(Je.s===1){Je.dopo=0,jo();return}r.fatto=0,rg(i.id),Je.id&&(r.viaggio=Je.s===2?1:0),hr(i),c.textContent="Ricomincia",si.attiva(i.id,1)},dr=function(i,r){i.go=r,si.attiva(i.id,r);let c=s("azione").querySelector("button");c&&(c.textContent=r?i.off:i.on),i.id==="incendio"&&(At=r?-1:1),(U||kn)&&(i.q=r)},Wu=function(){Ws.pause(),si.voce(0),clearTimeout(mr),s("ascolta").textContent="Ascolta"},rp=function(){let i=He;if(!i)return;let r="voci/"+i.h+".mp3";Ws.src.endsWith(r)||(Ws.src=r),Ws.currentTime=0,s("ascolta").textContent="Ferma",si.voce(1),Ws.play().catch(()=>{si.voce(0),s("ascolta").textContent="Ascolta",hs&&(mr=setTimeout(qu,11e3))})},qu=function(){if(!hs)return;let i=P(),r=i.indexOf(He);if(r===i.length-1){tn(),Ni(null);return}Ni(i[r+1]),mr=setTimeout(rp,1300)},tn=function(){hs=0,clearTimeout(mr),s("bTour").setAttribute("aria-pressed",!1),s("bTour").textContent=ap},Zu=function(i,r){s("gTit").textContent=i,s("gPunti").textContent=r||"",s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0})},Ju=function(){Gu(),Hu(),va(),tn(),li={menu:1},Ni(null,0),document.body.classList.add("gioca"),s("gioco").hidden=!1,z1(),Zu("Come vuoi giocare?")},z1=function(){let i=(r,c,l)=>`<div class="scelta" role="group" aria-label="${r}"><b>${r}</b><div>${l.map(([f,p])=>`<button type="button" data-c="${c}" data-v="${f}" aria-pressed="${xa[c]===f}">${p}</button>`).join("")}</div></div>`;s("gCorpo").innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><button type="button" class="largo" id="gApri">Gioca a squadre</button><div id="gOpz" hidden>${i("Squadre","s",[[2,"2"],[3,"3"],[4,"4"]])}${i("Domande per squadra","d",[[3,"3"],[4,"4"],[6,"6"]])}${i("Tempo per rispondere","t",[[0,"Libero"],[30,"30 s"],[60,"60 s"]])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p></div>`,s("gPiede").innerHTML='<button type="button" class="via" id="gSquadre" hidden>Inizia la sfida</button>'},Zo=function(){va(),li=null,document.body.classList.remove("gioca"),s("gioco").hidden=!0,Ni(null)},$u=function(){let i=li;if(!i||!i.sq||i.finita)return Zo();i.chiede||(i.chiede=[...s("gPiede").childNodes],i.sosp=1,s("gPiede").innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>',s("gResta").focus({preventScroll:!0}))},B1=function(){let i=li,r=s("gPiede");r.textContent="",i.chiede.forEach(c=>r.appendChild(c)),i.chiede=null,i.sosp=0},lp=function(){let i=li,r=i.l[i.i];i.ruba=0,i.fatta=0,i.no=0,i.chi=i.sq?i.i%i.sq.length:0,Ni(null,0),s("gCorpo").innerHTML=`${i.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${qs(i.chi)}</p>`:""}${i.i?"":'<p class="come">Leggi e tocca la risposta giusta.</p>'}<p class="sit">${r[1]}</p><div class="risp">${cp([2,3,4]).map(c=>`<button type="button" data-k="${c}">${r[c]}</button>`).join("")}</div><div id="gEsito" role="status"></div>`,s("gPiede").innerHTML="",i.sq&&Ku(),Zu(`Missione ${i.i+1} di ${i.l.length}`,i.sq?"":`Punti: ${i.p}`),i.t&&up()},up=function(){let i=li;va();let r=i.ruba?Math.ceil(i.t/2):i.t;s("gPunti").textContent=r+" s",s("gPiede").innerHTML='<button type="button" id="gStop">Ferma il tempo</button>',Yu=setInterval(()=>{li!==i||i.sosp||document.hidden||(r--,s("gPunti").textContent=r+" s",r>0&&r<=5&&si.tempo(),r<=0&&(va(),fp(0)))},1e3)},fp=function(i){let r=li,c=r.l[r.i],l=i===2,f=ct.find(S=>S.id===c[0]);if(r.fatta||r.sosp)return;va(),r.sq&&(s("gPunti").textContent="");let p=[...s("gCorpo").querySelectorAll(".risp button")],_=(S,A,E)=>{S.disabled=!0,S.className=A,S.append(E)};if(r.sq&&!l&&!r.ruba){si.sbagliato(),r.ruba=1,r.no=i;let S=p.find(E=>+E.dataset.k===i);S&&_(S,"ko"," ✗");let A=r.chi;r.chi=(r.chi+1)%r.sq.length,Ku(),s("gTurno").innerHTML=`${i?"Risposta sbagliata":"Tempo scaduto"} per la squadra ${qs(A)}. La squadra ${qs(r.chi)} può rubare 1 punto.`,s("gPiede").innerHTML="",r.t&&up(),s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0});return}r.fatta=1,l?si.giusto():si.sbagliato();let M=0;l?r.sq?(M=r.ruba?1:2,r.sq[r.chi]+=M):r.p++:r.e.push(f);for(let S of p){let A=+S.dataset.k;A===2?_(S,"ok"," ✓"):A===i?_(S,"ko"," ✗"):S.disabled=!0}s("gEsito").innerHTML=`<p><b>${l?"Risposta giusta.":i?"Risposta sbagliata.":"Tempo scaduto."}</b> ${c[5]}</p>`,r.sq?(s("gTurno").innerHTML=l?`${M===1?"1 punto rubato dalla":"2 punti alla"} squadra ${qs(r.chi)}`:"Nessun punto per questa missione",Ku()):s("gPunti").textContent=`Punti: ${r.p}`,s("gPiede").innerHTML=`<button type="button" class="via" id="gAvanti">${r.i<r.l.length-1?r.sq?`Avanti: squadra ${ds[(r.i+1)%r.sq.length][0]}`:"Prossima missione":"Guarda il risultato"}</button>`,Ni(f,0),s("gAvanti").focus({preventScroll:!0}),s("gEsito").scrollIntoView({block:"nearest"})},V1=function(){let i=li,r=i.l.length;i.finita=1,Ni(null,0),si.fine();let c;if(i.sq){let l=h(...i.sq),f=i.sq.map((_,M)=>[_,M]).sort((_,M)=>M[0]-_[0]),p=f.filter(_=>_[0]===l);c=`<p class="vince">${l===0?"Nessun punto: ripassate e riprovate":p.length>1?`Parità fra ${p.map(_=>qs(_[1])).join(" ")}`:`Vince la squadra ${qs(p[0][1])}`}</p><ol class="clas">${f.map(([_,M])=>`<li>${qs(M)}<i><u style="width:${l?_/l*100:0}%;background:${ds[M][1]}"></u></i><b>${O1(_)}</b></li>`).join("")}</ol>`}else c=`<p class="tot"><b>${i.p}</b> su ${r}</p><p>${i.p===r?"Tutte giuste. Ora spiega queste regole a chi vive con te: anche questo è aiutare il prossimo.":i.p>=7?"Bene: conosci già molte regole importanti.":"Riguarda le schede e riprova: serve a essere pronti davvero."}</p>`;s("gCorpo").innerHTML=c+k1(i.e),s("gPiede").innerHTML=`<button type="button" class="via" id="gAncora">${i.sq?"Rivincita":"Gioca ancora"}</button><button type="button" id="gFine">Torna al menu</button>`,Zu(i.sq?"Sfida finita":"Partita finita")},pp=function(i,r){let c=Rt.r*.0011;Ye.x=v(Ye.x-(a(Rt.t)*i+n(Rt.t)*r)*c,-88,88),Ye.z=v(Ye.z-(-n(Rt.t)*i+a(Rt.t)*r)*c,-88,88)},G1=function(i){if(li)return;let r=130,c=null;for(let l of P()){j.set(l.p[0],K(...l.p)+1.5,l.p[1]).project(Ae);let f=m((j.x+1)*wi/2-i.clientX,(1-j.y)*Ei/2-i.clientY);f<r&&(r=f,c=l)}c&&(tn(),Ni(c,0))},Qo=function(){Je.id&&(lf(Je.id,!0),Bi[Je.id].m.forEach((r,c)=>{let l=cf[Je.id+c];l&&(l.g.visible=!1,l.e.forEach(f=>f.g.visible=f.f.visible=!1))})),Je.id=0,Je.s=0;let i=s("viag");i&&(i.hidden=!0)},sg=function(i){return Qo(),!Bi[i.id]||U||li||hs?!1:(Je.id=i.id,Je.s=0,lf(i.id,!1),!0)},uf=function(i){let r=Je.id;if(!r||Je.s)return;let c=Bi[r].m.map((f,p)=>{let _=ng(r,p,f);return _.g.visible=!0,_.e.forEach(M=>M.g.visible=M.f.visible=!1),_});Je.f=c,Je.s=1,Je.t=0,Je.dopo=i,Je.v=h(12,h(...c.map(f=>f.L))/8.5),Je.k=0;let l=s("viag");l&&(l.hidden=!1,l.firstChild.textContent="Partono: "+[...new Set(Bi[r].m.map(f=>Q1[f[0]]))].join(", ")+"."),si.attiva("112",1)},ag=function(i){if(Je.id){if(!He||He.id!==Je.id)return Qo();if(Je.s===1){Je.t+=i;let r=1;Je.f.forEach((c,l)=>{let f=v((Je.t-1.1-l*.55)*Je.v/c.L),p=Bi[Je.id].m[l];f<1&&(r=0);let[_,M,S]=Vn(c.g,c.P,f,void 0,i,p[3]);if(l===Je.k&&!nn.size){let A=c.g.rotation.y,E=Math.atan2(-a(A),n(A)),O=u(1,i*(Je.t<1.2?5:9));Ye.x=_,Ye.y=M+.8,Ye.z=S,Ye.r=20*(fr()?1.2:1),Ye.p=.76,Ye.t=hi(Ye.t,E,u(1,i*1.6)),Rt.x=g(Rt.x,_,O),Rt.y=g(Rt.y,M+.8,O),Rt.z=g(Rt.z,S,O)}}),r&&jo()}Je.s===2&&(Je.a+=i,Je.f.forEach((r,c)=>{let l=Bi[Je.id].m[c],f=l[3];r.e.forEach((p,_)=>{let M=v((Je.a-_*.4)/1.6),S=_?-1.1:.2,A=_?1.5:1.35,E=S*M,O=.6+(A-.6)*M,Z=l[1]+a(f)*E+n(f)*O,J=l[2]-n(f)*E+a(f)*O;ot(p,Z,K(Z,J)+.02,J,i,f),p.g.visible=M<1,p.f.visible=M>=1,p.f.position.set(Z,K(Z,J)+.02,J),p.f.rotation.y=f+(_?.5:-.2)})}))}},og=function(i,r){for(let c in Mn){let l=Mn[c];if(!(!!He&&He.id===c)){if(l.n=l.q=0,l.k=-1,!l.sporco)continue;l.sporco=0,l.f(0,i,0,0,0);continue}if(l.sporco=1,l.n){let p=Je.s===1&&Je.id===c;U?l.q=1:p||(l.q=v(l.q+r/l.dur),!l.viaggio&&l.arr&&l.q>=l.arr&&(l.viaggio=1,Je.id===c&&!Je.s&&uf()));let _=l.S.filter(M=>l.q>=M).length;if(_!==l.k){l.k=_;let M=s("faseV");M&&(M.textContent=l.T[_]||"");let S=l.cam&&l.cam[_];S&&!nn.size&&Je.s!==1&&Object.assign(Ye,S,{r:S.r*fs(He)})}if(l.q>=1&&!l.fatto){l.fatto=1;let M=s("azione").querySelector("button");M&&(M.textContent=He.off)}}l.f(l.q,i,r,1,l.n)}},Fg=function(i,r){{let c=rf.attributes.position;for(let l=0;l<c.count;l++){let f=c.getX(l);c.setZ(l,n(f*5-i*4.2)*.085*f)}c.needsUpdate=!0}ag(r),og(i,r)},rc=function(i){ga+=i;let r=ga;Ft.t.value=r;for(let M of ct){let S=M===He?1:0;!S&&M.go>0&&M.id!=="incendio"&&(M.go=0),M.a=g(M.a,S,1-y(-i*2.2)),U&&(M.a=S);let A={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.13,112:.16,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,"incendio-casa":.8,gas:.15,blackout:.5,scuola:.13,sostanze:.5,animali:.085,"it-alert":.5,defibrillatore:.3,dispersi:.2,sede:.15}[M.id]||1;if(H1[M.id]){let E=M.go>=M.q?0:1,O=M.d||0;if(U)M.d=0;else if(O!==E){let Z=O+i*.75;E&&O<1&&Z>=1?Z=1:Z>=2&&(Z=E?Z-2:0),M.d=Z;continue}M.q+=v(M.go-M.q,-i*A,i*A)}else{let E={attesa:1,scuola:1,animali:1,defibrillatore:1,dispersi:1,calore:1,frana:1,gas:1,temporale:1}[M.id]?1.15:2;M.q+=v(M.go-M.q,-i*A*(M.go<M.q?E:1),i*A)}}Wh.color.set(U||n(r*9)>0?"#3f7bff":"#dbe6ff"),sr(r,i),f1(r,i),t1(r,i),Vm(r,Je.s===1?0:i),Fg(r,i);let c=M=>ct[M].q,l=M=>ct[M].a,f=M=>M*M*M*(M*(6*M-15)+10);Dm.forEach((M,S)=>{let A=S===bo;M.material.color.set($h[S]).multiplyScalar(A?1:.45),M.scale.x=M.scale.z=A?1.12+.04*n(r*3):.94});{let M=f(c(1));yu.forEach(({g:S,i:A})=>{let E=g(-1.45,1.45,A/6),O=M*1.5;S.position.set(n(E)*O,.5+M*(.35+a(E)*1.45)+n(r*1.4+A)*.04*M,.12*M),S.scale.setScalar(.2+M*.8),S.rotation.y=r*.4*M*0+.15*n(r*.8+A),S.visible=M>.01})}{let M=h(c(2),0),S=.3+.7*M;if(Ft.tp.value=He===ct[2]?M:.25,Kh.opacity=v(M*1.2)*.94,bu.visible=M>.01,ci.material.opacity=M*.55,ci.visible=M>.01,bu.position.x=-34+(1-M)*-10+n(r*.2),ci.visible&&i){let O=ci.geometry.attributes.position.array;for(let Z=0;Z<Nt;Z++){let J=Z*6,Y=O[J+1]-i*15,le=O[J]+i*4;Y<2.4&&(Y=14,le=-47+(le+47+13*T(Z,3))%26),O[J]=le,O[J+1]=Y,O[J+3]=le-.26,O[J+4]=Y+.95}ci.geometry.attributes.position.needsUpdate=!0}let A=r%5.2,E=!U&&!kn&&M>.7&&A<.5?w(.5,.05,A):0;Mu.visible=E>.12||U&&M>.7,st.intensity=E*420;for(let O of Nm){let Z=v((M-.12-O.k)/.6),J=g(O.a,O.c,Z)+(Z?0:n(r*.35+O.k*60)*.5),Y=g(O.b,O.d,Z)+(Z?0:a(r*.35+O.k*60)*.3);ot(O,J,K(J,Y),Y,i,.6)}{let O=f(v(M*1.3)),Z=r*.12,J=g(-37+a(Z)*3,-32.2,O),Y=g(11.5+n(Z)*3,7.3,O),le=J-Fn.position.x,ae=Y-Fn.position.z;i&&m(le,ae)>.002&&m(le,ae)<1&&(Fn.rotation.y=hi(Fn.rotation.y,Math.atan2(-ae,le),u(1,i*2))),Fn.position.x=J,Fn.position.z=Y}Fn.rotation.z=n(r*(1+M))*(.03+.12*M),Fn.rotation.x=n(r*.9)*(.02+.08*M)}{let M=c(3),S=1.35+M*2.05;Ve.position.y=S+n(r*1.7)*.02,Ve.material.color.set("#3d86a3").lerp(tf.set("#a98a5c"),v(M*1.6)),Ve.material.opacity=.86+.1*M,Mo.position.y=h(1.62,S-.28+n(r*1.5)*.04);let A=v((S-1.9)*1.5);Mo.rotation.set(n(r*1.1)*.05*A,A*.5,n(r*1.3)*.07*A),Mo.position.z=9.6+A*2.2;{let E=S>2.55&&He===ct[3],O=r*.022%1,Z=Qh.getPointAt(O),J=Qh.getTangentAt(O);So.visible=E,E&&(So.position.set(Z.x,S+.02+n(r*2.3)*.03,Z.z),So.rotation.set(n(r*1.9)*.04,Math.atan2(-J.z,J.x),n(r*2.3)*.04))}}{let M=c(4);for(let S of Hm){let A=v((M-.03-S.k)/.5),E=g(S.a,S.c,A),O=g(S.b,S.d,A);ot(S,E,K(E,O),O,i,M>.5?S.c>S.a?-1.9:1.9:-2.8*t(S.a-26))}for(let S of od){let A=f(v((M-S.k*.6)/(1-S.k*.6))),E=g(S.z0,S.z1,A);S.m.position.set(S.x+(S.x-26)*.35*A,K(S.x+(S.x-26)*.35*A,E)+.15+o(n(A*d*4+S.r))*.5*n(A*d),E),S.m.rotation.x=A*S.r}Tu.rotation.x=f(v(M*2-.9))*1.15,Tu.rotation.z=f(v(M*2-.9))*.4}{let M=U?0:c(5)*(He===ct[5]?1:0),S=M*(.6+.4*n(r*.9));Au.forEach((A,E)=>{A.rotation.z=n(r*13+E*1.7)*.016*S,A.rotation.x=n(r*11+E)*.009*S,A.position.x+=[11.6,22.4,23.4,17][E]+n(r*17+E)*.07*S-A.position.x}),Wm.visible=c(5)>.5;for(let{g:A,w:E,x:O,z:Z,i:J}of qm){let Y=c(5)>.12,le=r*.4+J*2;A.visible=Y,E.g.visible=!Y,ot(E,Y?O:O+n(le)*1.1,5.62,Y?Z:Z+a(le*.8)*.9,Y?0:i)}nf=M*.05;for(let A of cd)if(M>.5){A.k+=i*.8;let E=h(0,A.k-A.d),O=h(5.68,A.y-9*E*E);A.m.visible=E>0,A.m.position.set(A.x,O,A.z+u(E,.65)*1.8),A.m.rotation.set(u(E,.65)*7,A.x,0),E>4&&(A.k=0)}else A.k=0,A.m.visible=!1}{let M=r*.42;Bn.position.set(-34+a(M)*8,17.5+n(M*2)*.5,-14.5+n(M)*5),Bn.rotation.y=-M-d/2,Bn.rotation.x=0,ld.rotation.y=r*24,ud.rotation.z=n(r*2)*.1;let S=n(M)>.1&&a(M)>-.7;_t.intensity=60+18*n(r*9)+12*n(r*14),Qt.o.visible=!He||He===ct[6],ai.step(i,1),Qt.step(i,1),Xm.step(i,S?1:0),wu.o.visible=He===ct[6],wu.o.visible&&wu.step(i,1)}{let M=c(7),S=ct[7],A=S.go!==M&&!(S.d%1);ar(cs,g(-8.6,8.6,M),9.05,-25.4,0,S.d||0,.75,-1),cs.updateMatrixWorld(),fd.rotation.y=A?r*14:0,hd.o.visible=He===S,He===S&&hd.step(i,A?1:0);let E=cs.position.x;zs.scale.x=h(.001,(9-v(E,-9,9))/18),zs.position.x=(9+v(E,-9,9))/2,M>=1&&(zs.scale.x=.001),Wt.step(i,M>.9&&He===S?.12:1)}{let M=c(8),A=(Z=>1-(1-v(Z))**3)(M/.55),E=ct[8].d||0,O=v((M-.6)/.36);ar(xd,g(-30,.1,A),3.75,42.1,0,E,.55,1),ar(vd,g(-40,-4.7,A),3.75,43,0,E,.55,-1),xd.visible=M>.02,vd.visible=M>.04,s1.forEach(({w:Z,l:J,a:Y,z:le,r:ae})=>{let _e=O>=1;ot(Z,g(Y[0],le[0],O),3.72,g(Y[1],le[1],O),i,ae),Z.g.visible=O>0&&!_e,J.visible=_e}),_d.o.visible=He===ct[8],He===ct[8]&&_d.step(i,O>=1?1:0),a1.forEach((Z,J)=>{let Y=(r*.55+J/3)%1;Z.scale.setScalar(.35+Y*2.1),Z.material.opacity=(1-Y)*.9*(1-v(M*2)),Z.quaternion.copy(Ae.quaternion)}),jt.step(i,c(8)>.96?.25:1)}{let M=c(9);yd.forEach((S,A)=>{let E=v((M-S.k)/.65),O=v(E/.6),Z=v((E-.6)/.4),J=33.75+A*.56,Y=g(g(11.5,20.5,O),24.5,Z),le=g(g(36.5-S.k*8,37.6,O),J,Z);ot(S,Y,g(K(Y,le),3.72,w(14,16,Y)),le,i,d)}),(!He||He===ct[9])&&wd(bd,Sd,3.72,r,r1)}{let M=f(c(10));Ru.position.y=10.35+M*5.2,Ru.rotation.y=M*.22}if(Ed.forEach((M,S)=>{let A=He===ct[11]?f(v(c(11)*2-S*.13)):1;M.scale.set(g(.9,1,A),h(.04,A),g(.9,1,A))}),C1(i,r,c,f),ft.step(i,He===ct[4]||He===ct[5]?1:0),ep.forEach((M,S)=>{let[A,E]=M.userData,O=A+r*.012;M.position.x=a(O)*E,M.position.z=n(O)*E}),Je.id&&Je.s<2){for(let M of gu[Je.id]||[])M.visible=!1;Je.id==="incendio-casa"&&(Du.g.visible=!1)}else Je.id==="incendio-casa"&&(Du.g.visible=!0);let p=Bu[He?He.id:"x"]||Bu.x;He===ct[0]&&(p=[...R1[bo],"#fff0d6",.5]),He===ct[2]&&c(2)<.3&&(p=Bu.x);let _=U?1:1-y(-h(i,.016)*2);ef.copy(X.background).lerp(tf.set(p[0]),_),X.background.copy(ef),X.fog.color.copy(ef),we.intensity=g(we.intensity,p[1],_),we.color.lerp(tf.set(p[2]),_),X.environmentIntensity=g(X.environmentIntensity,p[3],_)},Pp=function(i){let r=U?1:1-y(-i*(He?2.6:3));for(let E in Rt)Rt[E]=g(Rt[E],Ye[E],E==="t"||E==="p"?u(1,r*2):r);!He&&!kn&&!nn.size&&!hs&&performance.now()-Dp>4e3&&(Ye.t+=i*.035);let c=n(Rt.p),l=nf*n(ga*31),f=nf*n(ga*27);Ae.position.set(Rt.x+Rt.r*c*n(Rt.t)+l,Rt.y+Rt.r*a(Rt.p)+f,Rt.z+Rt.r*c*a(Rt.t)),Ae.lookAt(Rt.x+l,Rt.y+f,Rt.z);let p=fr(),_=li?s("gioco"):He?s("scheda"):0,M=_&&p?_.offsetHeight/2:0,S=_&&!p?Ei<=520?190:(li?213:203)*ku:0;tp=g(tp,1,r),yf=g(yf,S,r),bf=g(bf,M,r),Ae.setViewOffset(wi,Ei,yf,bf,wi,Ei);let A=v(Rt.r*.62,17,104);if(we.target.position.set(Rt.x,3,Rt.z),we.position.set(Rt.x-74,102,Rt.z+71),o(A-Lp)>.6){Lp=A;let E=we.shadow.camera;E.left=E.bottom=-A,E.right=E.top=A,E.near=5,E.far=340,E.updateProjectionMatrix()}Ae.updateMatrixWorld()},Mf=function(){He?He===ct[1]&&yu.forEach(({g:i,e:r,i:c})=>{let l=ct[1].q>.8;r.hidden=!l,l&&(i.getWorldPosition(j),j.y+=c===3?1.15:-.22,j.project(Ae),r.style.transform=`translate(-50%,0) translate(${(j.x+1)*wi/2}px,${(1-j.y)*Ei/2}px)`)}):F.forEach((i,r)=>{j.set(i.p[0],i.y,i.p[1]).project(Ae),Np[r].style.transform=`translate(${(j.x+1)*wi/2}px,${(1-j.y)*Ei/2}px)`})},Up=function(){let i=He===ct[15]&&!li;if(Gs.hidden=!i,!i)return;let r=ct[15].q,c=r<.2?0:r<.93?1:2;Gs.textContent=["Gas in casa: pericolo","Il gas sta uscendo","Aria pulita"][c],Gs.style.background=["#b3121d","#9a4300","#0b6b34"][c],j.set(_n,Wi+3.35,yn-.2).project(Ae),Gs.style.transform=`translate(-50%,-100%) translate(${(j.x+1)*wi/2}px,${(1-j.y)*Ei/2}px)`},Fp=function(){se.render(X,Ae)},zp=function(i){requestAnimationFrame(zp);let r=u(.05,(i-Sf)/1e3||.016),c=i-Sf;Sf=i,rc(kn?0:r),Pp(r),gp++%(B?3:2)===0&&(se.shadowMap.needsUpdate=!0),Fp(),Mf(),Up(),gp>8&&c<8e3&&!document.hidden&&(Jo=g(Jo,c>40?1:0,1-y(-u(c,900)/2200)),Jo>.7&&(Jo=0,me>.45?(me*=.78,qo()):Op&&(Op=0,we.castShadow=!1)))},s=i=>document.getElementById(i),e=Math.PI*2,{sign:t,sin:n,cos:a,abs:o,min:u,max:h,hypot:m,PI:d,exp:y,floor:b}=Math,v=(i,r=0,c=1)=>u(c,h(r,i)),g=(i,r,c)=>i+(r-i)*c,w=(i,r,c)=>(c=v((c-i)/(r-i)),c*c*(3-2*c)),R=7,x=(i=1,r)=>{R=R*16807%2147483647;let c=R/2147483647;return r===void 0?c*i:i+c*(r-i)},T=(i,r)=>{let c=i*374761393+r*668265263|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},D=(i,r)=>{let c=b(i),l=b(r),f=w(0,1,i-c),p=w(0,1,r-l);return g(g(T(c,l),T(c+1,l),f),g(T(c,l+1),T(c+1,l+1),f),p)*2-1},N=(i,r)=>D(i,r)*.55+D(i*2.1,r*2.1)*.3+D(i*4.3,r*4.3)*.15,U=matchMedia("(prefers-reduced-motion:reduce)").matches,B=u(innerWidth,innerHeight)<600,F=[].concat(...du.map(i=>i[1])).map(i=>ct.find(r=>r.id===i));du.forEach((i,r)=>i[1].forEach(c=>ct.find(l=>l.id===c).g=r)),F.forEach((i,r)=>i.k=r+1);let k=u(innerWidth,innerHeight)<600?0:-1;ct.forEach((i,r)=>{i.n=r,i.c=ay[i.id]||[],i.h=i.h||i.id,i.q=0,i.go=0,i.a=0});let W=i=>i.map(r=>`<li>${r}</li>`).join("");s("gruppi").innerHTML=du.map((i,r)=>`<h3>${i[0]}</h3><ol class="lista">${F.filter(c=>c.g===r).map(c=>`<li><button type="button" data-n="${c.n}">${c.k}. ${c.t}</button></li>`).join("")}</ol>`).join(""),s("spilli").innerHTML=F.map(i=>`<button type="button" data-n="${i.n}" aria-label="${i.k}. ${i.t}"><i class="g${i.g}">${i.k}</i><span>${i.t}</span></button>`).join(""),s("filtri").innerHTML=[["Tutti",0],...du].map((i,r)=>`<button type="button" data-f="${r-1}">${i[0]}</button>`).join("");let P=()=>k<0?F:F.filter(i=>i.g===k),I=()=>{document.body.classList.toggle("tutti",k<0);for(let i of s("filtri").children)i.setAttribute("aria-pressed",+i.dataset.f===k);for(let i of s("spilli").children)i.hidden=k>=0&&ct[i.dataset.n].g!==k};s("filtri").onclick=i=>{let r=i.target.closest("button");r&&(k=+r.dataset.f,I())},I();let G=s("elenco"),ie=()=>G.showModal?G.showModal():G.setAttribute("open","");s("bElenco").onclick=ie,s("eChiudi").onclick=()=>G.close?G.close():G.removeAttribute("open");let se;se=new uu({canvas:s("scena"),antialias:!0,powerPreference:"high-performance"});let ce=B||(navigator.deviceMemory||8)<=4,me=1,ue=()=>me*u(devicePixelRatio||1,B?1.75:2,Math.sqrt((ce?19e5:37e5)/(innerWidth*innerHeight))),Re=ue();se.setPixelRatio(Re),se.shadowMap.enabled=!0,se.shadowMap.type=pl,se.shadowMap.autoUpdate=!1,se.toneMapping=Ml,se.toneMappingExposure=1.08;let X=new Wa,Ae=new Li(32,1,1,900);X.background=new gt("#8fc4e6"),X.fog=new qr("#8fc4e6",460,1e3);{let i=new Wa,r=new ws(10,24,12),c=[],l=r.attributes.position,f=new gt("#3f86c4"),p=new gt("#fff3dc"),_=new gt("#6f7a58");for(let S=0;S<l.count;S++){let A=l.getY(S)/10,E=A>0?p.clone().lerp(f,Math.pow(A,.6)):p.clone().lerp(_,v(-A*3));c.push(E.r,E.g,E.b)}r.setAttribute("color",new bt(c,3)),i.add(new dt(r,new ni({vertexColors:!0,side:Di})));let M=new ja(se);X.environment=M.fromScene(i,.03).texture,X.environmentIntensity=.55}let we=new oo("#fff0d6",3.1);we.castShadow=!0,we.shadow.mapSize.setScalar(ce?2048:4096),we.shadow.bias=-4e-4,we.shadow.normalBias=.04,X.add(we,we.target);let st=new Is("#dfe9ff",0,70,1.2);st.position.set(-33,18,10),X.add(st);let _t=new Is("#ff7a22",0,19,1.4);_t.position.set(-33,12,-14),X.add(_t);let $={box:new Ts(1,1,1),cyl:new ea(1,1,1,12),con:new As(1,1,10),sph:new ws(1,12,9),ico:new io(1,1),cap:new Qr(1,2,3,8)};$.tet=(()=>{let i=new Jt,r=[-.5,0,.5],c=[.5,0,.5],l=[.5,0,-.5],f=[-.5,0,-.5],p=[-.5,1,0],_=[.5,1,0];return i.setAttribute("position",new bt([r,c,_,r,_,p,l,f,p,l,p,_,f,r,p,c,l,_,r,f,l,r,l,c].flat(),3)),i.computeVertexNormals(),i})();for(let i in $)$[i].index&&($[i]=$[i].toNonIndexed());let fe=new ui({vertexColors:!0,roughness:.78,metalness:0}),Se=new ui({vertexColors:!0,roughness:.35,metalness:.1}),j=new q,de=new Mt,ve=new Si,Be={},Ue=i=>Be[i]||(Be[i]=new gt(i));class Ke{constructor(){this.p=[],this.n=[],this.c=[],this.st=[new Bt]}vivo(){return this.uo||(this.uo=new Ke,this.uo.J=null,this.uo.pv=[],this.uo.ax=[],this.uo.mv=[]),this.uo.st=this.st,this.uo}in(r=0,c=0,l=0,f=0,p=1,_=0,M=0){return ve.position.set(r,c,l),ve.rotation.set(_,f,M),ve.scale.setScalar(p),ve.updateMatrix(),this.st.push(this.st.at(-1).clone().multiply(ve.matrix)),this}out(){return this.st.pop(),this}a(r,c,l,f,p,_,M,S,A=0,E=0,O=0,Z=0){r=$[r]||r,ve.position.set(l,f,p),ve.rotation.set(A,E,O),ve.scale.set(_,M,S),ve.updateMatrix();let J=this.st.at(-1).clone().multiply(ve.matrix);de.getNormalMatrix(J);let Y=r.attributes.position,le=r.attributes.normal,ae=Ue(c);for(let _e=0;_e<Y.count;_e++){if(j.fromBufferAttribute(Y,_e),Z){let $e=1+Z*(T(b(j.x*9+l*31),b(j.y*9+j.z*17+p*13))-.5);j.multiplyScalar($e)}j.applyMatrix4(J),this.p.push(j.x,j.y,j.z),j.fromBufferAttribute(le,_e).applyMatrix3(de).normalize(),this.n.push(j.x,j.y,j.z),this.c.push(ae.r,ae.g,ae.b)}return this.pv&&Ct(this,Y.count),this}box(r,c,l,f,p,_,M,S=0,A=0,E=0){return this.a("box",r,c,l+_/2,f,p,_,M,A,S,E)}cyl(r,c,l,f,p,_,M){return M===void 0?this.a("cyl",r,c,l+_/2,f,p,_,p):this.a("cyl",r,c,l+_/2,f,p,_,M)}geo(){let r=new Jt;return r.setAttribute("position",new bt(this.p,3)),r.setAttribute("normal",new bt(this.n,3)),r.setAttribute("color",new bt(this.c,3)),r}mesh(r=X,c=fe,l=St){let f=this.p.length?new dt(this.geo(),c):new wn;if(f.castShadow=f.receiveShadow=!0,r.add(f),this.uo){let p=this.uo.geo();p.setAttribute("aP",new bt(this.uo.pv,4)),p.setAttribute("aA",new Br(this.uo.ax,4,!0)),p.setAttribute("aF",new kr(this.uo.mv,4,!0));let _=new dt(p,Qe(l));_.castShadow=_.receiveShadow=!0,f.add(_)}return f}}let Ft={t:{value:0},tp:{value:0}},St={V:{value:0},F:{value:0}},Ht=new q,H=new q,Tt=new q,Yt=i=>r=>{r.uniforms.uT=Ft.t,r.uniforms.uV=i.V,r.uniforms.uF=i.F,r.vertexShader=`attribute vec4 aP;attribute vec4 aA;attribute vec4 aF;uniform float uT,uV,uF;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float ff=aF.y*6.2832,ty=aF.x*255.;if(ty>.5){float w=uT*aF.z*10.+ff,g=ty<1.5?sin(w):ty<2.5?sin(uF+ff)*uV:smoothstep(.05,.85,sin(w))*(.8+.2*sin(w*5.));g*=aF.w*2.;
 vec3 q=transformed-aP.xyz,x=normalize(aA.xyz);float c=cos(g),n=sin(g);transformed=aP.xyz+q*c+cross(x,q)*n+x*dot(x,q)*(1.-c);}
 transformed.x+=aP.w*.028*sin(uT*1.3+ff);transformed.z+=aP.w*.022*sin(uT*1.05+ff*2.);`)},Qe=i=>{if(i.m)return i.m;let r=fe.clone();return r.onBeforeCompile=Yt(i),i.m=r},be=(i,r,c,l=X)=>{let f=new wn;return f.position.set(i,r,c),l.add(f),f},et=198,yt=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7],[73,-5,3.7,11],[10,75,3.7,10],[-74,12,3.7,9],[60,-51,3.7,9],[-46,-66,18,1.5],[-29,-62,5.4,4.6],[-60,47,3.7,11.5]],z=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]],C=[[[-97,36],[-76,52],[-44,68],[-6,75.4],[26,74.6],[44,82],[50,98]],[[27,40.5],[31,50],[30,62],[24,74.6]],[[82,-16.9],[82,-8],[80,-3.6],[66,-3.6],[64,-8],[64,-18.8]],[[-52.5,18],[-60,19],[-68,17],[-74,15]],[[38,-22],[46,-34],[56,-44]],[[-22,-44],[-26,-54],[-29,-60]],[[-31,37],[-41,34.6],[-49,41],[-52,51],[-66,51],[-71,54.5]]],ne=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41],[79,49],[96,57]],pe=(i,r,c)=>{let l=1e9;for(let f=1;f<c.length;f++){let[p,_]=c[f-1],[M,S]=c[f],A=M-p,E=S-_,O=v(((i-p)*A+(r-_)*E)/(A*A+E*E));l=u(l,m(i-p-A*O,r-_-E*O))}return l},ye=(i,r,c,l,f)=>y(-((i-c)**2+(r-l)**2)/(2*f*f)),je=i=>92+D(a(i)*4+9,n(i)*4)*2.2+D(a(i)*13,n(i)*13+5)*.8;{let i=ce?150:215,r=ce?330:480,c=[],l=[],f=[];for(let Y=0;Y<=i;Y++)for(let le=0;le<=r;le++){let ae=le/r*e,_e=je(ae)*Y/i,$e=a(ae)*_e,It=n(ae)*_e;c.push($e,K($e,It),It),l.push($e/et+.5,.5-It/et)}for(let Y=0;Y<i;Y++)for(let le=0;le<r;le++){let ae=Y*(r+1)+le,_e=ae+r+1;f.push(ae,ae+1,_e,_e,ae+1,_e+1)}let p=new Jt;p.setAttribute("position",new bt(c,3)),p.setAttribute("uv",new bt(l,2)),p.setIndex(f),p.computeVertexNormals();let _=new dt(p,new ui({map:Oe(),roughness:.95}));_.receiveShadow=_.castShadow=!0,X.add(_);let M=[],S=[],A=[],E=46,O=["#5d7a37","#6b4a2c","#8a6238","#a8794a","#7c5a3e","#b08d63","#8d7358","#6d5c4e","#5b5048"].map(Y=>new gt(Y));for(let Y=0;Y<=E;Y++)for(let le=0;le<=r;le++){let ae=le/r*e,_e=Y/E,$e=a(ae),It=n(ae),Kt=je(ae),Xe=K($e*Kt,It*Kt),nt=D(ae*26,_e*7)*.9+D(ae*70,_e*22)*.45+o(D(ae*11+3,_e*2))*2.6*_e,ri=Kt*(1-.62*Math.pow(_e,1.7))+(Y?nt*(1.1+_e*2):0),Ut=g(Xe,-24-5*D(ae*5,2),Math.pow(_e,1.05));M.push($e*ri,Ut,It*ri);let vi=v(_e*1.25)*7.4+D(ae*8,_e*3)*.55+.75*(Y>0),yr=v(b(vi),0,8),br=O[Y<1?0:yr].clone().multiplyScalar(.82+.3*T(le,Y)+.18*nt);S.push(br.r,br.g,br.b)}for(let Y=0;Y<E;Y++)for(let le=0;le<r;le++){let ae=Y*(r+1)+le,_e=ae+r+1;A.push(ae,ae+1,_e,_e,ae+1,_e+1)}let Z=new Jt;Z.setAttribute("position",new bt(M,3)),Z.setAttribute("color",new bt(S,3)),Z.setIndex(A),Z=Z.toNonIndexed(),Z.computeVertexNormals();let J=new dt(Z,new ui({vertexColors:!0,roughness:1}));J.castShadow=J.receiveShadow=!0,X.add(J)}let lt=["#e9c98f","#e2a878","#f0dcb4","#d98f6a","#efd0a0","#e8b9a0","#f3e6cc"],tt=["#b2543a","#a3492f","#bd6545"],Me=["#c0392b","#2e86ab","#f2b134","#6a4c93","#3b8f5a","#e07a5f","#4a6fa5","#d9d4c7"],Te=i=>i[b(x(i.length))],We=["#f0c9a4","#d9a07a","#a86f4b","#f3d3b5"],V=["#3a2a20","#6b4426","#1f1a18","#b58a4c","#8c8c8c"],Fe=0,Ce=new q,Le=(i,r,c,l,f)=>{Ce.set(l[0]-c[0],l[1]-c[1],l[2]-c[2]);let p=Ce.length();Ce.divideScalar(p),i.a("cap",r,(c[0]+l[0])/2,(c[1]+l[1])/2,(c[2]+l[2])/2,f,p/4+.012,f,Math.atan2(Ce.z,Ce.y),0,-Math.asin(v(Ce.x,-1,1)))},Ee={su:[2.6,2.6,0],tel:[.3,2.45,.09],cam:[.05,.05,0],av:[1.2,1.2,.05],giu:[2.7,2.7,.08],ind:[.5,1.12,0],pia:[2.25,2.25,.17],sed:[.95,.95,.06],man:[.95,1.05,.07],gin:[.85,.95,.06],naso:[.8,1.2,.12],sca:[2.5,2.1,.02],spa:[.7,1,.08],sal:[.15,2.8,0],por:[1.25,1.25,.05]},xe={},qe={},xt=(i,r)=>{let c=13,l="";for(let f of ct){let p=m(f.p[0]-i,f.p[1]-r);p<c&&(c=p,l=f.id)}return l==="sede"||l==="caserme"?"":l},Dt=(i,r,c,l,f,p,_,M)=>{i.in(r,c,l,f,p);let S=i.vivo();S.fase=++Fe*.618%1,S.rigido=1;let A=(J,Y,le,ae,_e)=>S.J={p:J,a:Y,t:le,v:ae,m:_e},E=M==="cav"?1.05:.42,O=M==="cav"?.62:.36,Z=M==="cav"?.26:.15;S.J=null,S.a("cap",_,0,E,0,Z,O*.42,Z,d/2);for(let J of[-1,1])for(let Y of[-1,1])A([J*Z*.6,E*.8,Y*O*.62],[J*Y,0,0],2,0,.5),S.a("cap",_,J*Z*.6,E*.45,Y*O*.62,Z*.26,E*.2,Z*.26),M==="cav"&&S.cyl("#2b2624",J*Z*.6,0,Y*O*.62,.085,.12);A([0,E+Z*.3,O*.6],[1,0,0],1,.12,.2),S.a("cap",_,0,E+O*.5,O*.95,Z*.55,O*.24,Z*.55,.7),S.a("cap",_,0,E+O*.85,O*1.35,Z*.5,O*.16,Z*.45,1.9);for(let J of[-1,1])S.a("con",_,J*Z*.35,E+O*1.12,O*1.15,Z*.2,Z*.7,Z*.2),S.a("sph","#1d1d22",J*Z*.42,E+O*.95,O*1.35,.022,.026,.022);M==="cav"&&S.a("box","#3a2a20",0,E+O*.75,O*.78,.06,.62,.2,.7),A([0,E+.05,-O*.95],[0,1,0],1,M==="cav"?.2:.9,.45),M==="cav"?S.a("cap","#3a2a20",0,E-.12,-O*1.15,.06,.16,.06,.25):S.a("cap",_,0,E+.12,-O*1.05,.04,.08,.04,-.8),S.J=null,S.rigido=0,i.out()},Ot={div:1,c:"#c4242b",sp:"#1c2b52",g:"#b5222a",gi:"#1c2b52",st:"#dfe3e8"},kt=(i,r,c,l,f,p,_)=>ee(i,r,c,l,f,Object.assign({k:p,e:x()<.6?"#ffffff":0,s:1.05},Ot,_)),mi={div:1,c:"#2b2f38",g:"#2b2f38",v:"#e8e23a",e:"#d3202a",st:"#e8e23a",gu:"#33302c",h:"#222",pe:"#e0b48c"},fi={div:1,c:"#1d9ad6",g:"#1d9ad6",v:"#e3ee3a",gi:"#1b2c4a",st:"#dfe3e8",pe:"#e0b48c",h:"#3a2a20"},ir=fe.clone();ir.onBeforeCompile=i=>{i.uniforms.uT=Ft.t,i.uniforms.uTp=Ft.tp,i.vertexShader=`uniform float uT,uTp;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};let Zi={abete:ln(i=>{i.cyl("#6b4a30",0,0,0,.12,.8);for(let r=0;r<5;r++)i.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][r],0,.95+r*.46,0,.86-r*.15,.85,.86-r*.15,0,r,0,.16)}),neve:ln(i=>{i.cyl("#5d4433",0,0,0,.12,.8);for(let r=0;r<5;r++)i.a("con","#3a6248",0,.9+r*.46,0,.86-r*.15,.8,.86-r*.15,0,r),i.a("con","#f4f8ff",0,1.06+r*.46,0,.74-r*.13,.66,.74-r*.13,0,r,0,.15)}),foglia:ln(i=>{i.cyl("#6e4e34",0,0,0,.13,1.3),i.a("cyl","#6e4e34",.2,1.2,0,.06,.7,.06,0,0,-.7),[[0,1.9,0,.8,"#5c8a3a"],[.5,1.6,.2,.55,"#6b9a43"],[-.45,1.65,.25,.56,"#547f35"],[.05,1.55,-.5,.55,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.86,f,0,r*9,0,.3))}),pino:ln(i=>{i.a("cyl","#8a5f42",.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let r=0;r<5;r++)i.a("cyl","#7c553b",.12+a(r*1.26)*.35,2.75,n(r*1.26)*.35,.04,.8,.04,n(r*1.26)*.8,0,-a(r*1.26)*.8);[[.1,3.15,0,1.05,"#3f7038"],[.75,3.05,.3,.62,"#4a7f41"],[-.6,3.05,.2,.66,"#376533"],[.1,3.05,-.7,.62,"#366331"],[.15,3.4,.1,.6,"#5a9049"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.42,f,0,r*7,0,.28))}),cipresso:ln(i=>{i.cyl("#5d4433",0,0,0,.09,.5),i.a("ico","#2f5534",0,1.75,0,.36,1.5,.36,0,0,0,.22),i.a("ico","#3b6540",.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),secco:ln(i=>{i.cyl("#2a211d",0,0,0,.1,2);for(let r=0;r<7;r++)i.a("cyl","#2f2621",a(r*2.1)*.22,.9+r*.2,n(r*2.1)*.22,.03,.7-r*.05,.03,n(r*2.1)*.9,0,-a(r*2.1)*.9)})},un=(i,r,c,l=1)=>Zi[i].l.push([r,K(r,c)-.06,c,l*x(.8,1.2),x(e)]),nr=ct.filter(i=>!["incendio","coc","temporale"].includes(i.id)).map(i=>{let[r,c,l]=i.cam,f=i.tg?i.tg[0]:i.p[0],p=i.tg?i.tg[2]:i.p[1],_=r*n(l)*1.05;return[[f,p],[f+n(c)*_,p+a(c)*_]]}),ua=[...z,...C,[[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]],pu=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]],vo=(i,r,c=1.9)=>m(i,r)<60.5&&pe(i,r,ne)>3.6&&m((i+36)/1.15,r-10)>10.6&&ua.every(l=>pe(i,r,l)>c)&&pu.every(([l,f,p])=>m(i-l,r-f)>p)&&yt.every(([l,f,,p])=>m(i-l,r-f)>p+.6)&&nr.every(l=>pe(i,r,l)>2.7)&&m(i-10,r-26)>5.5&&m(i-27,r-20)>4,he=new Ke;he.stat=1;let ss=(i,r)=>K(i,r),fa=[0,-3.2];[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([i,r,c,l,f,p])=>Pe(he,i,7,r,c,l,f,p)),he.in(-7.3,7,-2.2,.45),he.box("#efe0c2",0,-1,0,2.8,4,4.2),it(he,2.8,4.2,3,"#b2543a"),he.box("#e6d3ae",0,-1,2.15,3,4.9,.24),he.a("tet","#e6d3ae",0,3.9,2.15,3.2,1,.3),he.box("#5a3825",0,0,2.26,.8,1.5,.12),he.a("cyl","#33506b",0,2.6,2.28,.42,.1,.42,d/2),he.a("cyl","#f5ead6",0,2.6,2.26,.54,.08,.54,d/2),he.box("#efe0c2",-2,-1,-.9,1.25,7.6,1.25),he.box("#33302c",-2,5.2,-.9,.6,.9,1.3),he.box("#33302c",-2,5.2,-.9,1.3,.9,.6),he.box("#f5ead6",-2,6.5,-.9,1.5,.16,1.5),he.a("con","#b2543a",-2,7.35,-.9,1.05,1.5,1.05,0,.3),he.box("#d8b04a",-2,8.05,-.9,.05,.6,.05),he.box("#d8b04a",-2,8.35,-.9,.3,.05,.05),he.out(),he.cyl("#d9cdb8",0,7,5.4,1.35,.35),he.cyl("#5aa9d6",0,7.3,5.4,1.15,.08),he.cyl("#d9cdb8",0,7,5.4,.2,1.1),he.cyl("#d9cdb8",0,8,5.4,.55,.12),he.a("sph","#d9cdb8",0,8.3,5.4,.17,.22,.17);let mu=(i,r)=>{let c=ss(i,r);he.cyl("#2d3b45",i,c,r,.05,1.9),he.a("sph","#fff3c4",i,c+2,r,.16,.18,.16),he.a("con","#2d3b45",i,c+2.2,r,.2,.12,.2)};[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(i=>mu(...i));for(let[i,r,c]of[[-2.6,5.4,d/2],[2.6,5.4,-d/2],[-1.6,8,d],[1.6,8,d]])he.in(i,7,r,c),he.box("#8a5a36",0,.26,0,1.1,.07,.36),he.box("#8a5a36",0,.42,-.17,1.1,.26,.06),he.box("#333",-.4,0,0,.07,.28,.3),he.box("#333",.4,0,0,.07,.28,.3),he.out();ee(he,-1.8,7,4.3,2,{}),ee(he,2.2,7,3.4,-1,{lu:1}),ee(he,1.7,7,3,1.6,{}),kt(he,-2.6,7,.9,.3),kt(he,2.9,7,.8,-.4),[[-5.2,36.5,.1,3,2.6,2],[-5.4,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([i,r,c,l,f,p])=>Pe(he,i,u(ss(i+l/2,r),ss(i-l/2,r),ss(i,r+f/2)),r,c,l,f,p)),[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([i,r,c,l,f,p])=>Pe(he,i,9,r,c,l,f,p,{neve:1})),ee(he,-2.6,9,-28,.4,{c:"#c0392b",k:"spa",ma:(i,r,c,l)=>{i.a("cyl","#8a5a36",r-.1,c-.1,l+.1,.02,.9,.02,.8),i.a("box","#7d8790",r-.1,c-.42,l+.44,.3,.03,.26,.4)}}),he.a("sph","#fff",5.6,9.35,-27.7,.42,.42,.42),he.a("sph","#fff",5.6,9.95,-27.7,.3,.3,.3),he.a("con","#f08a24",5.6,9.98,-27.33,.05,.26,.05,d/2),he.cyl("#222",5.6,10.2,-27.7,.22,.22),he.cyl("#222",5.6,10.2,-27.7,.32,.03);{for(let r=20;r<=92;r+=1)he.box(r%2?"#c4a77d":"#b99a70",r,4.35,9,1.01,.5,2);he.box("#9a8f80",56,4.85,9,73,.14,1.7);for(let r of[-.4,.4])he.box("#5b5f66",56,5,9+r,73,.08,.09);for(let r=20;r<92;r+=.7)he.box("#6b4c33",r,4.96,9,.18,.06,1.3);for(let r of[-1,1])he.box("#d3bb92",56,4.85,9+r,73,.3,.12);for(let r of[20.2,26,32,34,39.6,44.5,49.8,55,60.4,66,71.6,77.2,82.8,88.4])he.box("#b99a70",r,-1,9,.9,5.5,1.7),he.box("#d3bb92",r,3.9,9,1.3,.45,1.9);he.in(19,4.6,9,0),he.box("#e9c98f",-1.6,-2.5,0,3,4.6,2.6),he.in(-1.6,0,0),it(he,3,2.6,2.1,"#a3492f"),he.out(),rt(he,-2.2,.7,1.3,0),rt(he,-1,.7,1.3,0),he.out()}Pe(he,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:"#f0dcb4"}),Pe(he,24.6,2.5,4.4,-.1,3,2.8,2,{m:"#d98f6a"}),Pe(he,33,2.5,2.6,0,2.6,2.4,2,{m:"#e9c98f"}),Pe(he,33.6,u(2.5,K(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:"#e8b9a0"}),ee(he,24.6,5.62,14,.6,{k:"su",c:"#c0392b"}),ee(he,25.5,5.62,13.9,.9,{k:"su",c:"#f2b134",s:.72}),ee(he,25.6,5.62,12.8,.8,{c:"#2e86ab",lu:1}),he.in(27.2,2.5,14.2),he.cyl("#888",0,0,0,.05,1.9),he.a("con","#fff",0,2.2,0,.5,.8,.04,0,0,0),he.a("con","#d3202a",0,2.2,-.03,.62,.98,.04),he.out();{let i=ss(-24.5,14);Pe(he,-24.8,i,13.4,-.9,3,2.6,1,{m:"#f0dcb4"});for(let r=0;r<7;r++)he.box("#9b7350",-28.2-r*.42,2.6,6.2,.36,.1,1);for(let r of[-28.2,-29.5,-30.7])for(let c of[-.42,.42])he.cyl("#6b4c33",r,1,6.2+c,.06,1.8);for(let r=0;r<4;r++){let c=-28-r*1.3,l=17.8+r*.5,f=ss(c,l);he.cyl("#ddd",c,f,l,.03,1.2),he.a("con",r%2?"#e4572e":"#2e86ab",c,f+1.3,l,.62,.3,.62)}ee(new Ke,0,0,0,0,{c:"#f2b134"}),ee(new Ke,0,0,0,0,{c:"#c0392b"})}{he.in(-13,5.4,16),he.cyl("#d5d9dd",0,-.4,0,3,.46),he.cyl("#eef1f4",0,0,0,2.7,.1),he.box("#27333f",0,0,-.5,1.7,.3,1),he.box("#27333f",0,.3,-.5,1.5,5.1,.6),he.in(-2,.1,.5),he.cyl("#e8ecf0",0,0,0,.05,2.4),he.box("#e8ecf0",0,2.35,0,1,.05,.05),he.a("con","#c0392b",.55,2.38,0,.12,.4,.12,0,0,-d/2),he.box("#fff",0,1.1,0,.46,.5,.46);for(let i=0;i<4;i++)he.box("#cfd6dc",0,1.15+i*.12,0,.54,.04,.54);he.out(),he.in(2,.1,.4),he.cyl("#9aa3ab",0,0,0,.2,.7),he.cyl("#dfe5ea",0,.7,0,.24,.16),he.out(),ee(he,1,.1,1.4,d-.4,{c:"#2e86ab",k:"av"}),ee(he,-.6,.1,1.6,.3,{c:"#c0392b",s:.75}),he.out()}{he.in(27.2,3.7,31.4),he.cyl("#9aa3ab",0,0,0,.07,3),he.box("#fff",0,2.5,.06,2.1,1.5,.08),he.box("#0a8a43",0,2.57,.1,1.96,1.36,.06);for(let[i,r]of[[-.5,.9],[0,1.1],[.5,.9]])he.a("sph","#fff",i,3.52*r+(1-r)*2.7,.15,.12,.12,.04),he.box("#fff",i,2.85,.14,.2,.5*r,.03);for(let[i,r,c]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])he.box("#fff",i,r-.1,.14,.22,.07,.03,0,0,c);he.out(),he.in(24.5,3.7,32.6),he.box("#e8ecf0",0,.55,0,1.8,.07,.7);for(let i of[-.8,.8])he.box("#8b949c",i,0,0,.06,.56,.6);he.box("#fff",-.4,.62,0,.3,.03,.4),he.box("#fff",.2,.62,.1,.3,.03,.4),he.out(),kt(he,24.1,3.7,32,0,"man"),kt(he,25.1,3.7,32,0,"man"),he.in(24.5,3.7,32.3);for(let i of[-1.4,1.4])for(let r of[-1,1.1])he.cyl("#cdd3d8",i,0,r,.04,2.1);he.a("con","#1f5fbf",0,2.5,.05,2.05,.9,1.6,0,d/10),he.out();for(let[i,r]of[[17.3,"#d9d4c7"],[19.9,"#3b6ea5"]])yi(he,i,3.7,29.8,d/2,r);{let i=new Ke;[18.4,19.2,20.6,21.6,23,26,18].forEach(r=>ee(i,r,3.7,0,x(-.6,.6),{lu:x()<.5,s:x()<.25?.72:1}))}}yi(he,3.4,3.72,41.9,.5,"#c0392b"),yi(he,5.6,3.72,41.1,2.6,"#e8e6df"),ee(he,1.2,3.72,39.6,.25,{k:"tel",c:"#f2b134",s:1.15}),he.box("#111",1.02,4.47,39.9,.07,.17,.03),ee(he,4.4,3.72,39.9,-.4,{k:"giu",c:"#2e86ab"}),ee(he,4.95,3.72,40,-1,{lu:1,c:"#6a4c93"}),he.a("con","#d3202a",6.9,3.95,42.2,.3,.5,.03);{let i=0;for(let r=0;r<16e3&&i<(ce?520:830);r++){let c=x(-61,61),l=x(-61,61);if(!vo(c,l))continue;let f=K(c,l),p=m(c+36,l+17)<14,_=m(c+36,l-10)<17;if(f>17||m(c-26,l+28)<7.5&&o(c-26)<4.6||!p&&!_&&N(c*.12+3,l*.12)<-.02&&x()<.86)continue;let M=f>9.8&&o(c+4)<16&&l<-22;un(M?"neve":p?x()<.7?"abete":"pino":l<-20?"abete":Te(["foglia","foglia","pino","cipresso","foglia"]),c,l,p?1.05:.95),i++}for(let r=0;r<9;r++)un("cipresso",-6+a(r*.7+2.4)*0-r*0,0,0),Zi.cipresso.l.pop();[[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([r,c])=>un("foglia",r,c,.75));for(let r=0;r<6;r++)un("cipresso",-2.2+r%2*2.9-(r>3?1.5:0),14.5+r*1.9,.9);for(let r=0;r<5;r++)un("pino",-28+r*0+x(-1,1),23+r*1.6,1);for(let[r,c]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])un("secco",r,c,1.1)}let L=7,Q=(i=1,r)=>{L=L*16807%2147483647;let c=L/2147483647;return r===void 0?c*i:i+(r-i)*c};{let i=0;for(let r=0;r<14e3&&i<(ce?300:620);r++){let c=Q(e),l=Q(58,je(c)-1.6),f=a(c)*l,p=n(c)*l;if(l<60.5||pe(f,p,ne)<=3.6||ua.some(S=>pe(f,p,S)<=(S===C[0]?5.2:2.3))||yt.some(([S,A,,E])=>m(f-S,p-A)<=E+.8)||nr.some(S=>pe(f,p,S)<=2.9)||o(p-9)<3&&f>38)continue;let _=K(f,p);if(_>12.5||N(f*.1+9,p*.1)<-.03&&Q()<.88)continue;let M=p<-34?Q()<.8?"abete":"pino":["foglia","foglia","pino","cipresso","foglia"][b(Q(5))];Zi[M].l.push([f,_-.06,p,Q(.76,1.16),Q(e)]),i++}}let re=[[-5.6,-43.2],[-7.4,-37.6],[-10.4,-31.4]];for(let i in Zi)Zi[i].l=Zi[i].l.filter(([r,,c])=>pe(r,c,re)>3.6&&pe(r,c,[[-10.4,-31.4],[-9.4,-25.4]])>2.4&&pe(r,c,[[15,-14.5],[36,-15.5]])>2.6&&pe(r,c,[[52.4,3],[52.4,14.4],[44.6,14.4],[44.6,5]])>1.9);let oe=new Bt,te=new gt;for(let i in Zi){let r=Zi[i],c=new qa(r.g,ir,h(1,r.l.length));c.count=r.l.length,r.l.forEach(([l,f,p,_,M],S)=>{ve.position.set(l,f,p),ve.rotation.set(0,M,0),ve.scale.setScalar(_),ve.updateMatrix(),c.setMatrixAt(S,ve.matrix),c.setColorAt(S,te.setHSL(.1+x(.08),.35,x(.72,1)))}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,r.m=c,X.add(c)}for(let i=0;i<520;i++){let r=x(-60,60),c=x(-60,60);!vo(r,c,1.3)||K(r,c)>9||(x()<.6?he.a("ico",Te(["#6f9a45","#5b8438","#86a852"]),r,K(r,c)+.1,c,x(.2,.4),x(.16,.3),x(.2,.4),0,x(6),0,.3):he.a("ico",Te(["#9a9184","#857d72"]),r,K(r,c)+.03,c,x(.12,.34),x(.1,.24),x(.12,.3),0,x(6),0,.4))}for(let i=0;i<8;i++)for(let r=0;r<7;r++){let c=14.2+i*.8,l=11.6+r*.8;he.a("ico","#5f8a35",c,K(c,l)+.28,l,.2,.26,.34,0,i+r,0,.3)}he.mesh();let De=(i,r=.86)=>new Es({color:i,roughness:.12,metalness:0,transparent:!0,opacity:r,clearcoat:.6,envMapIntensity:1.5}),Ze=Ge(new rn(25,22,40,36),De("#2f7fa8"),2.35,-36,10);{let i=Ze.geometry.attributes.position,r=Ze.geometry.index.array,c=[];for(let l=0;l<r.length;l+=3){let f=1;for(let p=0;p<3;p++)(m(i.getX(r[l+p])/1.15,i.getY(r[l+p]))>10.4||m(i.getX(r[l+p])-36,10-i.getY(r[l+p]))>60)&&(f=0);f&&c.push(r[l],r[l+1],r[l+2])}Ze.geometry.setIndex(c)}let Ve;{let i=[],r=[],c=new es(ne.map(([_,M])=>new q(_,0,M))),l=100;for(let _=0;_<=l;_++){let M=c.getPoint(_/l),S=c.getTangent(_/l);for(let A=0;A<=6;A++){let E=(A/6-.5)*6.4*(_<4?_/4:1),O=M.x-S.z*E,Z=M.z+S.x*E,J=m(O,Z),Y=je(Math.atan2(Z,O))+.15,le=J>Y?Y/J:1;i.push(O*le,0,Z*le)}}for(let _=0;_<l;_++)for(let M=0;M<6;M++){let S=_*7+M,A=S+7;r.push(S,A,S+1,A,A+1,S+1)}let f=i.length/3;i.push(30.5,0,9);for(let _=0;_<=48;_++){let M=_/48*e;i.push(30.5+a(M)*10.4,0,9+n(M)*11),_&&r.push(f,f+_+1,f+_)}let p=new Jt;p.setAttribute("position",new bt(i,3)),p.setIndex(r),p.computeVertexNormals(),Ve=new dt(p,new Es({color:"#3d86a3",roughness:.14,transparent:!0,opacity:.88,clearcoat:.5,side:Ii,envMapIntensity:1.4})),Ve.receiveShadow=!0,X.add(Ve)}let ut=i=>{i.onBeforeCompile=r=>{r.uniforms.uT=Ft.t,r.vertexShader=`varying vec3 vMo;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMo=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 vMo;uniform float uT;
`+r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};ut(Ze.material),ut(Ve.material);let mt={value:1};class ke{constructor(r,c,l,f){this.n=r,this.v=Array.from({length:r},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0})),this.nasci=l,this.muovi=f;let p=this.g=new Jt;this.P=new Float32Array(r*3),this.C=new Float32Array(r*4),this.D=new Float32Array(r),p.setAttribute("position",new pi(this.P,3)),p.setAttribute("col",new pi(this.C,4)),p.setAttribute("dim",new pi(this.D,1)),this.o=new Jr(p,new Yi({uniforms:{uS:mt},transparent:!0,depthWrite:!1,blending:c?Ps:$n,vertexShader:"attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,X.add(this.o)}step(r,c){for(let l=0;l<this.n;l++){let f=this.v[l];f.l-=r,f.l<=0?x()<c?this.nasci(f,l):(f.a=0,f.l=x(.3)):this.muovi(f,r),this.P[l*3]=f.x,this.P[l*3+1]=f.y,this.P[l*3+2]=f.z,this.C.set([f.r,f.g,f.b,f.a],l*4),this.D[l]=f.s}for(let l in this.g.attributes)this.g.attributes[l].needsUpdate=!0}}let At=1,Vt=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]],ai=new ke(B?130:210,1,i=>{let r=Te(Vt);i.x=r[0]+x(-1.1,1.1),i.z=r[1]+x(-1.1,1.1),i.y=K(i.x,i.z)+x(0,1.4),i.m=i.l=x(.5,1.1),i.s=x(1,2),i.r=1,i.g=x(.25,.5),i.b=.05,i.a=.8},(i,r)=>{i.y+=r*2.6,i.x+=r*At*1.3;let c=i.l/i.m;i.s*=1-r*.9,i.a=.6*c,i.g=.12+.42*c}),Qt=new ke(B?110:170,0,i=>{let r=Te(Vt);i.x=r[0]+x(-1,1),i.z=r[1]+x(-1,1),i.y=K(i.x,i.z)+2.4,i.m=i.l=x(3,6),i.s=2,i.q=x(.7,1.3);let c=x(.16,.4);i.r=i.g=i.b=c,i.a=0},(i,r)=>{let c=1-i.l/i.m;i.y+=r*2.1*i.q,i.x+=r*At*(1.2+c*3.2)*i.q,i.z+=r*x(-.4,.4),i.s=2+c*5,i.a=.42*w(0,.12,c)*(1-c)}),Wt=new ke(B?380:650,0,i=>{i.x=x(-13,11),i.z=x(-39,-17),i.y=x(11,21),i.l=9,i.s=x(.13,.3),i.r=i.g=i.b=1,i.a=.95,i.f=x(6),i.w=x(1.1,2)},(i,r)=>{i.y-=r*i.w,i.x+=r*n(i.f+=r)*.6,i.y<9&&(i.l=0)}),ft=new ke(150,0,i=>{(ct[5].go>.05&&He===ct[5]?0:1)?(i.x=26+x(-3,3),i.z=g(-32,-20,ct[4].q)+x(-1.5,1.5),i.y=K(i.x,i.z)+.5,i.a=ct[4].q>.02&&ct[4].q<.9?.24:0):(i.x=17+x(-6,6),i.z=-6+x(-3,3),i.y=5.6+x(0,.4),i.a=.17),i.a0=i.a,i.m=i.l=x(1,2.2),i.s=x(1,2.4),i.r=.62,i.g=.5,i.b=.38},(i,r)=>{i.y+=r*.7,i.s+=r*1.2,i.a=i.a0*i.l/i.m}),jt=new ke(36,0,i=>{i.x=4.15,i.z=41.45,i.y=4.3,i.m=i.l=x(1.5,3),i.s=.5,i.r=i.g=i.b=.75,i.a=.4},(i,r)=>{let c=1-i.l/i.m;i.y+=r*1.1,i.x+=r*.35,i.s=.5+c*1.6,i.a=.4*(1-c)}),Nt=B?420:700,ci=new Zr(new Jt,new Ya({color:"#d6e8f7",transparent:!0,opacity:0}));{let i=new Float32Array(Nt*6);for(let r=0;r<Nt;r++){let c=x(-47,-21),l=x(-2,24),f=x(2,15);i.set([c,f,l,c+.28,f-.95,l],r*6)}ci.geometry.setAttribute("position",new pi(i,3)),ci.frustumCulled=!1,X.add(ci)}let ge=(i,r,c,l)=>{let f=new Ke;return f.stat=i===X&&!l,r(f),f.mesh(i,c,l)},hi=(i,r,c)=>{let l=(r-i)%e;return l>d&&(l-=e),l<-d&&(l+=e),i+l*c},Et=(i,r=X)=>{let c={V:{value:0},F:{value:0}},l=be(0,-60,0,r);return ge(l,i,fe,c),{g:l,u:c,r:0,v:0}},ot=(i,r,c,l,f,p)=>{let _=i.g.position,M=r-_.x,S=l-_.z,A=m(M,S),E=f>0&&A>.0015&&A<1.2;_.set(r,c,l),i.v=f>0?g(i.v,E?1:0,u(1,f*9)):0,E?(i.u.F.value+=A*6.2,i.r=hi(i.r,Math.atan2(M,S),u(1,f*9))):p!==void 0&&(i.r=f>0?hi(i.r,p,u(1,f*6)):p),i.u.V.value=i.v,i.g.rotation.y=i.r},Pi=(i,r=.95)=>{let c=0;return{L:i.map((f,p)=>{let _=i[(p+1)%i.length],M={a:f,b:_,t0:c,pa:f[2]||0,tm:h(.01,m(_[0]-f[0],_[1]-f[1])/r)};return c+=M.pa+M.tm,M}),T:c}},Gi=(i,r)=>{r%=i.T;for(let c of i.L){let l=r-c.t0;if(l<c.pa)return{x:c.a[0],z:c.a[1],s:c.a};if(l<c.pa+c.tm){let f=(l-c.pa)/c.tm;return{x:g(c.a[0],c.b[0],f),z:g(c.a[1],c.b[1],f)}}}return{x:i.L[0].a[0],z:i.L[0].a[1]}},gi=[],ei=(i,r,c,l,f=0,p,_={})=>{let M=Et(S=>ee(S,0,0,0,0,Object.assign({k:"cam"},l)));M.G=Pi(c,p),M.off=f,M.y=r,M.luogo=i,M.div=l.div,M.alt={};for(let S in _){let A=be(0,-60,0);ge(A,E=>_[S](E,Object.assign({},l))),M.alt[S]=A}return gi.push(M),M},sr=(i,r)=>{for(let c of gi){if(He&&He.id!==c.luogo)continue;if(c.div&&Je.id===c.luogo&&Je.s<2){c.g.visible=!1;for(let _ in c.alt)c.alt[_].visible=!1;continue}let l=Gi(c.G,i+c.off),f=typeof c.y=="function"?c.y(l.x,l.z):c.y,p=l.s&&l.s[4];ot(c,l.x,f,l.z,r,l.s&&l.s[3]),c.g.visible=!p;for(let _ in c.alt){let M=c.alt[_];M.visible=p===_,M.visible&&(M.position.set(l.x,f,l.z),M.rotation.y=l.s[3]||0)}}},$t=(i,r)=>{let c=0,l=i.slice(1).map((p,_)=>{let M=m(p[0]-i[_][0],p[1]-i[_][1]);return c+=M,M}),f=v(r)*c;for(let p=0;p<l.length;p++){if(f<=l[p]||p===l.length-1)return[g(i[p][0],i[p+1][0],l[p]?v(f/l[p]):1),g(i[p][1],i[p+1][1],l[p]?v(f/l[p]):1)];f-=l[p]}},ar=(i,r,c,l,f,p,_=.7,M=1)=>{let S=p*d,A=_*n(S),E=M*_*(1-a(S));i.position.set(r+a(f)*A-n(f)*E,c,l-n(f)*A-a(f)*E),i.rotation.y=f+M*S},gu={},rr=(i,r,c,l,f=.35,p=.26)=>{let _=new ke(B?l*.65|0:l,0,S=>{S.m=S.l=x(.75,1),S.u=x(-1,1),S.w=x(-1,1),S.h=x(-1,1),S.x=i[0],S.y=i[1],S.z=i[2],S.r=.8,S.g=.93,S.b=1,S.s=p,S.a=.85},S=>{let A=1-S.l/S.m;S.x=g(i[0],r[0],A)+S.u*f*A,S.z=g(i[2],r[2],A)+S.w*f*A,S.y=g(i[1],r[1],A)+c*4*A*(1-A)+S.h*f*.6*A,S.s=p*(1+A*2.6),S.a=.85*(1-A*.75)});_.a=i,_.b=r;let M=xt(i[0],i[2]);return M&&(gu[M]||(gu[M]=[])).push(_.o),_},_o=(i,r="#e3d6b0",c=.05)=>{let l=new dt(new no(new es(i.map(p=>new q(...p))),40,c,6),new ui({color:r,roughness:.8}));l.castShadow=!0,X.add(l);let f=xt(i[0][0],i[0][2]);return f&&(qe[f]||(qe[f]=[])).push(l),l},or=(i,r,c,l)=>{i.a("cyl","#33302c",r,c,l+.12,.035,.42,.035,d/2-.2),i.a("cyl","#d3202a",r,c+.05,l+.34,.045,.08,.045,d/2-.2)},xu={},Hh='"Montserrat",Arial,sans-serif',Ji=(i,r,c,l)=>xu[i]||(xu[i]=(()=>{let f=document.createElement("canvas"),p=200;f.width=r*p,f.height=c*p;let _=f.getContext("2d");_.scale(p,p),l(_,r,c);let M=new jn(f);M.colorSpace=Mi,M.anisotropy=8;let S=new ui({map:M,roughness:.45,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});return S.w=r,S.h=c,S.t=M,S})()),xi=(i,r,c,l,f,p=0)=>{let _=new dt(new rn(r.w,r.h),r);return _.position.set(c,l,f),_.rotation.y=p,_.receiveShadow=!0,i.add(_),_},di=(i,r,c,l,f,p,_,M="center")=>{i.fillStyle=p,i.textAlign=M,i.textBaseline="middle",i.font=`700 ${f}px ${Hh}`;let S=i.measureText(r).width;_&&S>_&&(i.font=`700 ${f*_/S}px ${Hh}`),i.fillText(r,c,l)},Lm=(i,r,c,l,f)=>{i.fillStyle=f;for(let p=0;p<3;p++)i.save(),i.translate(r,c),i.rotate(p*d/3),i.fillRect(-l*.3,-l,l*.6,l*2),i.restore()},Wh=new ni({color:"#2a6bff",toneMapped:!1}),as=(i,r,c,l,f=.2,p=.7)=>{let _=new dt($.box,Wh);_.position.set(r,c,l),_.scale.set(f,.13,p),i.add(_)},qh=i=>Ji("amb"+i,1.6,1.1,(r,c,l)=>{let f=M=>i?c-M:M,p=(M,S,A,E,O)=>{r.fillStyle=M,r.fillRect(u(f(S),f(E)),A,o(E-S),O)},_=(M,S)=>{r.fillStyle=M,r.beginPath(),S.forEach(([A,E],O)=>O?r.lineTo(f(A),E):r.moveTo(f(A),E)),r.fill()};p("#fbfbf6",0,0,c,.55),p("#f5e98e",0,.55,c,.55),p("#1b2733",.42,.2,c,.34),_("#f5e34a",[[.1,.55],[.3,.55],[.52,0],[.32,0]]),_("#35a8dc",[[.02,.55],[.1,.55],[.32,0],[.24,0]]),_("#35a8dc",[[.3,.55],[.38,.55],[.6,0],[.52,0]]),p("#ee5a24",0,.55,c,.13),_("#35a8dc",[[.08,.98],[.15,.98],[.25,.72],[.18,.72]]),_("#35a8dc",[[.24,.98],[.31,.98],[.41,.72],[.34,.72]]),Lm(r,f(1.08),.37,.12,"#35a8dc"),di(r,"UNITÀ MOBILE DI SOCCORSO",f(1.08),.1,.1,"#1b84bd",.98),di(r,"MISERICORDIA",f(.98),.78,.17,"#1179b5",1.06),di(r,"ARICCIA",f(.98),.95,.17,"#1179b5",.8),p("#3a3f46",0,1.05,c,.05)}),vu=i=>(ge(i,r=>{Us(r,"#f5e98e","#ee5a24"),r.box("#fbfbf6",-.2,.94,0,2.11,.41,1.01),r.box("#fbfbf6",-1.1,1.34,0,.3,.14,.9),r.box("#3a3f46",1.2,.2,0,.2,.2,1.02)}),xi(i,qh(0),-.46,.8,.532),xi(i,qh(1),-.46,.8,-.532,d),as(i,.45,1.42,0,.24,.86),xi(i,Ji("ambd",.96,1,(r,c)=>{r.fillStyle="#f5e98e",r.fillRect(0,0,c,1),r.fillStyle="#1b2733",r.fillRect(.08,.1,.36,.32),r.fillRect(.52,.1,.36,.32),r.fillStyle="#ee5a24",r.fillRect(0,.5,c,.12),di(r,"MISERICORDIA",.48,.75,.14,"#1179b5",.86),di(r,"ARICCIA",.48,.9,.12,"#1179b5",.6)}),-1.262,.8,0,-d/2),i),Xh=new Image,Yh=[];Xh.onload=()=>Yh.forEach(([i,r,c,l,f])=>{r.drawImage(Xh,c-f,l-f,f*2,f*2),i.t.needsUpdate=!0});let yo=(i,r,c,l,f,p,_)=>xu[i]||(()=>{let M,S=Ji(i,r,c,(A,E,O)=>{M=A,l(A,E,O)});return Yh.push([S,M,f,p,_]),S})(),Zh=(i,r)=>{let c=l=>r?2-l:l;return(i==="pc"?yo:Ji)(i+r,2,1,l=>{let f=(p,_,M,S,A)=>{l.fillStyle=p,l.fillRect(u(c(_),c(S)),M,o(S-_),A)};if(f("#c4242b",0,0,2,1),i==="pc"){f("#c9ced3",1.5,.2,1.92,.62);for(let p=0;p<9;p++)f("#a9b0b7",1.5,.24+p*.066,1.92,.02);f("#a81d24",.06,.3,1.42,.03),f("#a81d24",.06,.5,1.42,.03),di(l,"PROTEZIONE CIVILE",c(.98),.12,.17,"#fff",1.84),di(l,"CITTÀ DI GENZANO DI ROMA",c(.9),.68,.12,"#fff",1.02),f("#fff",0,.9,2,.05),f("#ffd21f",0,.95,2,.05)}else f("#e8ecf0",0,.36,2,.26),di(l,"VIGILI DEL FUOCO",c(1),.5,.23,"#c4242b",1.86),f("#c9ced3",.08,.68,.9,.24),f("#c9ced3",1.05,.68,1.9,.24),f("#ffd21f",0,.95,2,.05)},c(.2),.68,.15)},Nn=(i,r)=>{if(ge(i,c=>{Fs(c,"#c4242b"),c.box("#c4242b",-.5,.46,0,2,1,1.04),c.box("#c9ced3",-.5,1.46,.42,2,.08,.06),c.box("#c9ced3",-.5,1.46,-.42,2,.08,.06),c.box("#e8ecf0",1.72,.33,0,.06,.16,1.04),r==="vf"?c.box("#c9ced3",-.4,1.5,0,2.3,.08,.4):c.a("cyl","#222",-1.2,1.55,0,.16,.4,.16,d/2)}),xi(i,Zh(r,0),-.5,.97,.527),xi(i,Zh(r,1),-.5,.97,-.527,d),as(i,1.2,1.53,0,.2,.8),r==="pc")for(let c of[1,-1])xi(i,yo("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*c,c>0?0:d);return i},ha=i=>{ge(i,c=>{let l="#2c4d38";c.box(l,0,.3,0,2.1,.42,.92),c.box(l,-.02,.72,0,1,.36,.88),c.box("#26313e",-.02,.76,0,1.03,.26,.78),c.box("#26313e",-.02,.76,0,.84,.26,.9),c.box("#f0ead8",-.02,1.08,0,1.06,.06,.92),c.box("#1b1c1f",1.07,.26,0,.08,.16,.94),c.box("#5b646b",1.055,.42,0,.03,.24,.5);for(let f of[-1,1])c.box("#fff6cf",1.055,.46,f*.35,.04,.15,.15),c.box("#c22",-1.055,.42,f*.38,.03,.16,.1),c.a("cyl","#22372a",-.55,.95,f*.42,.02,.5,.02),c.a("cyl","#22372a",-1,.95,f*.42,.02,.5,.02),c.box("#22372a",-.78,1.18,f*.42,.5,.04,.04);c.box("#b5222a",-.66,.72,0,.26,.34,.66),c.a("cyl","#1b1c1f",-.92,.9,0,.17,.5,.17,d/2),c.a("cyl","#777",-.92,.9,0,.05,.56,.05,d/2),cn(c,[-.68,.68],.42,.26)});for(let c of[1,-1])xi(i,Ji("def",1.9,.36,(l,f)=>{di(l,"PROTEZIONE CIVILE",f/2,.13,.2,"#fff",1.3),di(l,"GENZANO DI ROMA",f/2,.29,.1,"#fff",1)}),0,.55,.466*c,c>0?0:d);return xi(i,yo("cofano",.46,.46,()=>{},.23,.23,.21),.78,.727,0).rotation.set(-d/2,0,d/2),as(i,.3,1.18,.28,.12,.12),as(i,.3,1.18,-.28,.12,.12),i},Jh=i=>{ge(i,r=>{Fs(r,"#eef1f4"),r.box("#2f9a57",1.22,1.44,0,.86,.07,1.1),r.box("#8b949c",1.72,.32,0,.06,.24,1.04),r.a("cyl","#f4f6f8",-.6,1.05,0,.52,2.2,.52,0,0,d/2);for(let c of[-1.4,.2])r.a("cyl","#2b6fd1",c,1.05,0,.53,.07,.53,0,0,d/2);r.box("#777",-1.75,.5,0,.1,.3,.1)});for(let r of[1,-1])xi(i,Ji("act",1.5,.4,(c,l)=>{di(c,"PROTEZIONE CIVILE",l/2,.13,.19,"#12407f",1.44),di(c,"ACQUA POTABILE",l/2,.31,.13,"#1d9ad6",1)}),-.6,1.08,.535*r,r>0?0:d),xi(i,yo("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*r,r>0?0:d);return as(i,1.2,1.56,0,.2,.8),i},Un=(i,r,c,l,f,p=1)=>{let _=be(r,c,l);_.rotation.y=f,_.scale.setScalar(p),_.mezzo=1;let M=xt(r,l);return M&&(qe[M]||(qe[M]=[])).push(_),i(_)},$h=["#00b84a","#ffe500","#ff7a00","#f0001c"],bo=1,Dm=$h.map((i,r)=>{let c=new dt(new ea(.5,.5,.16,28),new ni({color:i,toneMapped:!1,fog:!1}));return c.rotation.x=d/2,c.position.set(-13,10.2-r*1.22,15.86),X.add(c),c}),da=(i,r,c,l,f,p,_)=>{i.box(p,0,-.12,0,r,.12,c),i.box(f,0,0,-c/2+.06,r,l,.12);for(let M of[-1,1])i.box(f,M*(r/2-.06),0,0,.12,l,c);_(i)};ge(X,i=>{i.in(3.4,4.6,18.6,.12),i.box("#b9aa92",0,-1,0,5,1,3.6),da(i,5,3.6,1.7,"#f3e2c0","#b98a5b",r=>{r.box("#fff",-1.8,0,-1.4,1,.75,.6),r.box("#c9ced3",-.9,0,-1.4,.7,1.3,.6),r.box("#8a5a36",.6,.62,-.2,1.3,.08,.8);for(let c of[.05,1.15])for(let l of[-.5,.1])r.box("#8a5a36",c,0,l,.07,.62,.07);ee(r,.6,0,-.95,0,{c:"#2e86ab",k:"av"}),ee(r,1.6,0,.1,-1.3,{c:"#6a4c93",lu:1,k:"av"}),ee(r,-.3,0,.3,.9,{c:"#f2b134",s:.7}),r.box("#fff",.5,.7,-.15,.5,.02,.35),r.box("#5a3825",2.38,0,.9,.1,1.3,.7),r.box("#33506b",-1.4,.8,-1.7,.7,.6,.05)}),i.in(0,1.82,0),da(i,5,3.6,1.6,"#e7c9b0","#a87848",r=>{r.box("#eae6dc",-1.5,0,-.8,1.2,.4,1.9),r.box("#3b6ea5",-1.5,.4,-.5,1.24,.08,1.3),r.box("#fff",-1.5,.4,-1.45,.8,.14,.35),r.box("#8a5a36",1.6,0,-1.45,1,1.35,.5),r.box("#33506b",.3,.6,-1.7,.8,.7,.05),r.box("#c0392b",.7,.01,.3,1.4,.02,1)}),i.in(0,1.6,-.4),it(i,5,3.6,0,"#b2543a"),i.out(),i.out(),i.out()});let _u=be(9.9,4.45,22.6);_u.scale.setScalar(1.5),ge(_u,i=>{i.a("cap","#e8590c",0,.55,0,.42,.24,.3),i.box("#e8590c",0,.02,0,.8,.62,.52),i.box("#c44a00",0,.1,.27,.6,.42,.14),i.box("#ffe08a",0,.36,.35,.5,.05,.02);for(let r of[-1,1])i.box("#5b2a0c",r*.22,.1,-.29,.1,.8,.06);i.cyl("#d8d2c0",0,-.06,0,1,.06)});let yu=[["Acqua",i=>{i.cyl("#6fc3ee",0,0,0,.12,.5),i.cyl("#1f6fb2",0,.5,0,.06,.1)}],["Torcia",i=>{i.cyl("#333",0,0,0,.08,.4),i.cyl("#f2b134",0,.4,0,.13,.14)}],["Radio a pile",i=>{i.box("#b5322a",0,0,0,.5,.32,.16),i.a("cyl","#222",-.12,.16,.09,.1,.03,.1,d/2),i.cyl("#ddd",.2,.3,0,.012,.4)}],["Pronto soccorso",i=>{i.box("#fff",0,0,0,.5,.36,.2),i.box("#0a8a43",0,.15,.11,.24,.07,.02),i.box("#0a8a43",0,.065,.11,.07,.24,.02)}],["Medicine",i=>{i.cyl("#f08a24",0,0,0,.12,.3),i.cyl("#fff",0,.3,0,.13,.09)}],["Documenti",i=>{i.box("#1d4f91",0,0,0,.38,.5,.05),i.box("#e9d9a0",0,.18,.03,.2,.14,.01)}],["Cibo",i=>{i.cyl("#c9ced3",0,0,0,.16,.3),i.cyl("#3b8f5a",0,.05,0,.163,.2)}]].map(([i,r],c)=>{let l=be(0,.5,0,_u);ge(l,r);let f=document.createElement("b");return f.textContent=i,f.hidden=!0,s("targhe").append(f),{g:l,e:f,i:c}});{let i={c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"},r=(c,l)=>h(K(c,l),0);ei("casa",r,[[6.6,20.2,2,-2.6],[8.3,23.3,3,d/2-.2,"gin"],[7.2,22.4]],{...i,k:"por",cas:"#6fc3ee"},0,1,{gin:c=>ee(c,0,0,0,0,{...i,k:"gin"})}),ei("casa",r,[[6.9,20.9,1.5,-2.6],[11.6,24.2,3.5,-2.4,"gin"],[9.6,24.6],[7.4,22.8]],{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"por",cas:"#c9ced3"},3,1,{gin:c=>ee(c,0,0,0,0,{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"gin"})})}let bu=be(-34,14.5,10),Kh=new ui({color:"#5f6b7a",roughness:1,transparent:!0,opacity:0});for(let i=0;i<26;i++){let r=new dt($.sph,Kh);r.position.set(x(-9,9),x(-.8,1.6),x(-7,7)),r.scale.set(x(2,4),x(1.2,2.1),x(2,3.4)),bu.add(r)}let Mu=new dt((()=>{let i=new Ke,r=0,c=0;for(let l=0;l<7;l++){let f=r+x(-1.1,1.1),p=c-1.65,_=m(f-r,p-c);i.a("box","#fff",(r+f)/2,(c+p)/2,0,.16,_+.1,.16,0,0,-Math.atan2(f-r,c-p)*-1),r=f,c=p}return i.geo()})(),new ni({color:"#fdfbe6"}));Mu.position.set(-38,14,8),X.add(Mu);let Fn=be(-37,2.35,12.5);ge(Fn,i=>{i.a("sph","#f4f1ea",0,.12,0,1.1,.36,.4),i.box("#a4703f",0,.36,0,1.5,.05,.5),i.cyl("#c9ab7b",0,.3,0,.04,2.4),i.a("tet","#fff",.42,.65,0,.8,1.8,.03)});let Nm=[[-28.6,17,-25.7,14.6,0,{c:"#f2b134",lu:1}],[-29.4,17.6,-26.2,15.1,.05,{c:"#c0392b",s:.75}],[-30.6,18.4,-26.5,14.3,.02,{c:"#2e86ab"}],[-31.8,18.8,-26.9,15.6,.1,{c:"#3b8f5a",lu:1}]].map(([i,r,c,l,f,p])=>({...Et(_=>ee(_,0,0,0,0,{k:"cam",...p})),a:i,b:r,c,d:l,k:f})),Mo=be(29,1.62,9.6);ge(Mo,i=>yi(i,0,0,0,d/2-.1,"#2f7ac0"));let So=be(0,-60,0);ge(So,i=>{for(let r of[-1,1])i.a("cap","#e8590c",0,.16,r*.42,.16,.52,.16,0,0,d/2);i.a("cap","#e8590c",.85,.2,0,.16,.18,.16,d/2),i.box("#33302c",-.05,.06,0,1.7,.08,.7),i.box("#22272d",-1.05,.1,0,.2,.5,.26),ee(i,.45,.14,0,d/2,{...mi,k:"sal",v:"#ff7a1a"}),ee(i,-.6,.14,.05,d/2,{...mi,k:"man",v:"#ff7a1a"})});let Qh=new es([[45.5,24],[41,18.5],[36.6,15],[31.5,14.9],[28.4,15.4],[27.6,12.6],[29.8,11.6],[34,12.6],[38.2,15.6],[42.5,20.5]].map(([i,r])=>new q(i,0,r)),!0),jh=[],Su=be(44,5.05,9);ge(Su,i=>{for(let r=0;r<3;r++){i.in(r*3.1,0,0),i.box("#2b2f36",0,.08,0,2.7,.12,.8),i.box("#8b949c",0,.18,0,2.95,.04,1.02);for(let c of[-1,1]){i.box("#e8ecf0",0,.2,c*.5,2.95,.48,.05),i.box("#1c4f9c",0,.3,c*.515,2.97,.22,.05),i.box("#e8ecf0",0,1.12,c*.5,2.95,.18,.05);for(let l=0;l<=4;l++)i.box("#e8ecf0",-1.45+l*.725,.6,c*.5,.07,.6,.05)}for(let c of[-1,1])i.box("#e8ecf0",c*1.46,.2,0,.05,1.05,1);i.box("#c9ced3",0,1.26,0,2.95,.1,1.05);for(let c of[-.95,0,.95])for(let l of[-1,1])i.a("cyl","#1b1c1f",c,.06,l*.36,.13,.06,.13,d/2);for(let c=0;c<4;c++)(r*4+c)%5!==4&&ee(i,-1.08+c*.725,.2,.12-c%2*.3,c%2?.4:-.5,{s:.7,k:(r+c)%4===1?"tel":"",lu:c%2,c:Me[(r*3+c)%Me.length],pe:We[(r+c)%4],h:V[(r*2+c)%5]});i.out()}for(let r of[-1.5,7.7])for(let c of[-.3,.3])i.box("#fff6cf",r,.4,c,.04,.12,.18);i.box("#26313e",-1.495,.72,0,.03,.4,.8),i.box("#26313e",7.695,.72,0,.03,.4,.8)});let On=52.4,rs=i=>i<4.6||i>13.4?3.76:i<7.9?g(3.76,5.18,(i-4.6)/3.3):i>10.1?g(5.18,3.76,(i-10.1)/3.3):5.18;ge(X,i=>{i.in(On,0,0),i.box("#5a5f68",0,5.08,9,2.3,.1,2.24);for(let r of[-.4,.4])i.box("#9aa3ab",0,5.17,9+r,2.3,.03,.09);for(let r of[-1,1]){i.a("box","#5a5f68",0,4.42,9+r*2.75,2.3,.1,3.62,r*.404);for(let c=0;c<7;c++){let l=1.3+c*.47;i.box("#b99a70",0,3,9+r*l,2.2,h(.1,rs(9+r*(l+.24))-3.1),.48)}for(let c of[-1,1])i.a("box","#e8ecf0",c*1.05,4.49,9+r*2.75,.07,.02,3.6,r*.404);i.box("#5a5f68",0,3.68,9+r*5.1,2.3,.07,1.5),i.box("#fff",0,rs(9+r*1.75)+.05,9+r*1.75,2.1,.02,.12)}for(let r of[-1,1]){let c=9+r*1.62;i.cyl("#e8ecf0",r*1.35,4.3,c,.05,2.5);for(let l of[.6,-.6])i.a("box","#fff",r*1.35,6.75,c+r*.06,.1,.62,.03,0,0,l);for(let l of[.6,-.6])i.a("box","#d3202a",r*1.35,6.75,c+r*.075,.1,.2,.02,0,0,l);i.box("#1b1c1f",r*1.35,6.05,c+r*.03,.36,.42,.08),i.box("#f2d21f",r*1.35-0,5.45,c+r*.05,.42,.34,.03),i.box("#1b1c1f",r*1.35,5.53,c+r*.07,.3,.05,.01),i.box("#1b1c1f",r*1.35,5.64,c+r*.07,.3,.05,.01),i.box("#8b949c",r*1.2,4.7,c,.24,.75,.24)}i.out(),i.box("#cfc4b0",25.2,4.35,10.95,5.4,.66,1.75),i.box("#f2d21f",25.2,5.01,10.3,5.4,.02,.12);for(let r of[23,27.4])i.box("#b99a70",r,1.5,11,.6,2.9,1.2);for(let r of[23.4,26.9])i.cyl("#2d3b45",r,5,11.6,.05,1.7);i.box("#1746a2",25.15,6.45,11.6,3.7,.42,.06),i.box("#8a5a36",27.2,5.25,11.35,.9,.06,.35);for(let r of[-.35,.35])i.box("#333",27.2+r,5,11.35,.05,.25,.3);for(let r=0;r<7;r++)i.box("#8b949c",46.7,3.75+r*.18,12.4-r*.3,.9,.05,.28);i.a("cyl","#c9ced3",47.12,4.9,11.5,.025,2.3,.025,-.98)}),jh.push(()=>bi("STAZIONE",3.5,.36,25.15,6.67,11.64,0,"#1746a2"));let ed=new ni({color:"#5a0008",toneMapped:!1});for(let i of[-1,1]){let r=new dt($.sph,ed);r.position.set(On+i*1.35,6.27,9+i*1.7),r.scale.setScalar(.12),X.add(r)}let td=i=>{let r=be(On+i*1.2,5.35,9+i*1.62);return ge(r,c=>{for(let l=0;l<7;l++)c.box(l%2?"#fff":"#d3202a",-i*(.2+l*.34),-.04,0,.34,.08,.06)}),r},os=[td(-1),td(1)],Os=be(0,-60,0),pa=be(0,-60,0);ge(Os,i=>{yi(i,0,0,0,0,"#2f9e57"),ee(i,.05,.2,-.18,d/2,{s:.62,k:"sed",c:"#f2b134",pe:We[0],h:V[0]})}),ge(pa,i=>yi(i,0,0,0,0,"#e8e6df"));for(let i of[Os,pa])i.rotation.order="YXZ";let id=Et(i=>ee(i,0,0,0,0,{k:"cam",c:"#f2b134",pe:We[0],h:V[0]})),To=be(0,-60,0);ge(To,i=>ee(i,0,0,0,0,{k:"tel",c:"#f2b134",pe:We[0],h:V[0]}));let Ao={c:"#ff7a1a",g:"#ff7a1a",st:"#f4f6f8",e:"#ffffff",pe:"#e0b48c",h:"#222"},cr=be(0,-60,0);ge(cr,i=>{i.box("#2b2f36",0,.08,0,2.5,.16,.8),i.box("#e8a317",0,.24,0,2.6,.62,.98),i.box("#b5222a",0,.34,0,2.62,.14,1),i.box("#e8a317",-.4,.86,0,1.1,.5,.96),i.box("#26313e",-.4,.92,0,1.13,.3,.8),i.box("#26313e",-.4,.92,0,.85,.3,.99),i.box("#c9ced3",-.4,1.36,0,1.2,.06,1);for(let r of[-.8,0,.8])for(let c of[-1,1])i.a("cyl","#1b1c1f",r,.1,c*.38,.17,.06,.17,d/2);i.box("#444",1.4,.24,0,.3,.1,.14),ee(i,-.4,.35,0,d/2,{...Ao,s:.72,k:"man"})});let cy=[cr],Um=[[24.1,23.4],[24.4,24.2],[25,25.7],[25.6,26.4],[26.9,25],[27.1,27]].map(([i,r],c)=>({...Et(l=>ee(l,0,0,0,0,{k:"cam",lu:c%2,s:c===3?.72:1,c:Me[c%Me.length],pe:We[c%4],h:V[(c+1)%5]})),a:i,c:r,z:10.75+c%2*.5,i:c})),nd=be(0,0,0);ge(nd,i=>{ee(i,22.9,5.02,11.3,1.3,{...Ot,k:"man",ma:(r,c,l,f)=>r.cyl("#6fc3ee",c,l-.03,f+.05,.04,.18)}),ee(i,26.9,5.02,11.55,-2.2,{...Ot,k:"av",lu:1}),i.box("#c0563b",26.75,5.62,11.25,.4,.08,.3),i.box("#2f7ac0",22.7,5.02,11.65,.5,.35,.3)});let wo=be(44.6,3.7,11.9),Eo=be(0,2.35,0,wo);ge(wo,i=>{i.cyl("#6b4a30",0,0,0,.17,2.4)}),ge(Eo,i=>{i.cyl("#6b4a30",0,0,0,.14,1.5),[[0,1.7,0,.95,"#4c7631"],[.55,1.35,.1,.65,"#5c8a3a"],[-.5,1.4,-.1,.65,"#547f35"],[0,2.3,0,.65,"#6b9a43"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.85,f,0,r*7,0,.3))});let Fm=(i,r,c,l)=>{i.box("#e8590c",r-.1,c-.06,l+.08,.16,.18,.26),i.box("#c9ced3",r-.1,c,l+.42,.03,.09,.5)},sd=[[[47.4,14],[46.7,12.6],[46.7,10.6],[45.5,9.5]],[[48,14.4],[46.7,12.6],[46.7,10.6],[43.6,9.45]],[[48.6,14.2],[46.7,12.6],[46.7,10.5],[46.5,9.3]]].map((i,r)=>{let c=r===2?Ao:mi,l=Et(p=>ee(p,0,0,0,0,{...c,k:"cam"})),f=be(0,-60,0);return ge(f,p=>ee(p,0,0,0,0,{...c,k:r===2?"sal":"spa",ma:r<2?Fm:0})),{w:l,l:f,P:i,i:r}}),ad=new ke(40,0,i=>{let r=sd[x()<.5?0:1].l.position;i.x=r.x+(44.6-r.x)*.5,i.y=r.y+.5,i.z=r.z,i.vx=x(-1,1),i.vz=x(-1,1),i.vy=x(.5,1.6),i.m=i.l=x(.4,.8),i.s=.13,i.r=.93,i.g=.8,i.b=.55,i.a=.95},(i,r)=>{i.vy-=r*6,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r}),zn={n:0,q:0},Om=[["Il treno si ferma per un guasto.","I passeggeri restano a bordo. Il personale spiega che cosa succede: nessuno scende sui binari.","Arriva un locomotore di soccorso e aggancia il treno.","Il treno viene portato in stazione, piano piano.","In stazione i volontari danno acqua e coperte a chi ha aspettato."],["Un’auto entra sui binari, ma davanti c’è la fila e non riesce a uscire.","Suona la campanella, luce rossa: le sbarre si chiudono davanti e dietro.","Che cosa fare? Avanti, abbattendo la sbarra! Così l’auto esce dai binari.","La sbarra abbattuta attiva i segnali: il treno si ferma prima.","Ora il conducente è al sicuro e avvisa. I tecnici riparano la sbarra. Poi il treno riparte."],["Il temporale fa cadere un albero sui binari.","Il treno viene avvisato e si ferma prima dell’ostacolo.","Arrivano i vigili del fuoco e i tecnici della ferrovia. La linea è ferma, quindi possono lavorare.","Tagliano l’albero con le motoseghe e liberano i binari.","Linea libera: il treno riparte piano."]],zm=[24,26,24],Bm=[[.14,.32,.5,.74],[.2,.36,.52,.74],[.14,.32,.48,.76]],km=[[{x:33,y:5.4,z:10,r:21,t:.05,p:1.03}],[{x:49.6,y:5.1,z:10,r:14.5,t:.42,p:.98}],[{x:42.8,y:5.2,z:9.8,r:13.5,t:.72,p:.9}]],Co=-1,rd=(i,r,c)=>{let l=rs(r);i.position.set(On,l+.02,r),i.rotation.set(0,-d/2,Math.atan2(rs(r+.4)-rs(r-.4),.8))},Gm=[[[56.4,12.9],[53.6,12.6],[53.5,11.4]],[[57,13.2],[54.2,13],[54.1,11.5]]].map((i,r)=>{let c=Et(f=>ee(f,0,0,0,0,{...Ao,k:"por",cas:r?0:"#d3202a"})),l=be(0,-60,0);return ge(l,f=>ee(f,0,0,0,0,{...Ao,k:"gin",lu:r})),{w:c,l,P:i,r:d+.3}}),od=[];for(let i=0;i<46;i++){let r=new Ke,c=x(.35,1.05);r.a("ico",Te(["#7b5637","#8f6a45","#6b4a2f","#94836d"]),0,0,0,c,c*.75,c,x(3),x(3),0,.5);let l=r.mesh();od.push({m:l,x:26+x(-3,3),z0:x(-34,-28.5),z1:x(-23,-17.6),k:x(0,.35),r:x(3,9)})}let Tu=be(29.8,K(29.8,-22.5),-22.5);ge(Tu,i=>{i.cyl("#7a5a3c",0,-.3,0,.09,3.4),i.box("#7a5a3c",0,2.7,0,1.3,.1,.1)}),ge(X,i=>{yi(i,17.6,K(17.6,-18.6)+.05,-18.6,0,"#e8e6df")});let Hm=[[30.4,-18.6,34.9,-18.6,0,{c:"#c0392b"}],[31,-19.3,35.8,-19.4,.05,{c:"#f2b134",s:.75}],[28.6,-16.6,34.2,-17.4,.02,{c:"#33698f",lu:1}],[22.4,-17,16.6,-16.9,0,{c:"#2e86ab"}],[21.6,-16.2,15.6,-16,.06,{c:"#6a4c93",lu:1}]].map(([i,r,c,l,f,p])=>({...Et(_=>ee(_,0,0,0,0,{k:"cam",...p})),a:i,b:r,c,d:l,k:f})),Au=[];[[11.6,-11,.25,3,3,3,{m:"#e2a878"}],[22.4,-10.6,-.25,3,3,3,{m:"#e9c98f"}],[23.4,-5.8,-.5,2.6,2.6,2,{m:"#f0dcb4"}]].forEach(([i,r,c,l,f,p,_])=>{let M=be(i,5.6,r);ge(M,S=>Pe(S,0,0,0,c,l,f,p,_)),Au.push(M)});{let i=be(17,5.6,-11);Au.push(i),ge(i,r=>{r.box("#b9aa92",0,-1,0,5.2,1,3.6);for(let c=0;c<3;c++)r.in(0,c*1.75,0),da(r,5.2,3.6,1.63,["#f3e2c0","#dcd3e6","#d6e3d2"][c],"#b98a5b",l=>{if(c)if(c==1){l.box("#eae6dc",-1.4,0,-.7,1.4,.4,2),l.box("#c0563b",-1.4,.4,-.4,1.44,.08,1.4),l.box("#7d5433",1.5,0,-1.4,1.3,1.35,.4);for(let f=0;f<5;f++)l.box(Me[f],1.05+f*.22,.75,-1.2,.14,.4,.16)}else l.box("#3b6ea5",0,0,-1.1,2,.45,.8),l.box("#3b6ea5",0,.45,-1.42,2,.45,.2),l.box("#222",1.9,.6,-1.68,1,.6,.06);else{l.box("#8a5a36",0,.78,.4,1.9,.12,1.2);for(let f of[-.85,.85])for(let p of[-.08,.88])l.box("#6d4526",f,0,p,.13,.78,.13);ee(l,-.38,0,.5,.2,{k:"giu",c:"#c0392b",s:.86}),ee(l,.4,0,.45,-.2,{k:"giu",c:"#2e86ab",s:.72}),l.box("#7d5433",2.1,0,-1.3,.7,1.4,.5),l.box("#fff",-2,0,-1.35,.8,.8,.5)}}),r.out();r.in(0,5.25,-.2),it(r,5.2,3.6,0,"#a3492f"),r.out()})}let Wm=ge(X,i=>{for(let r=0;r<4;r++){let c=13+r*2.4,l=-6.4+x(2);for(let f=0;f<6;f++){let p=x(-.7,.7)+r,_=x(.5,.9);i.box("#2b2624",c+a(p)*_/2,5.6,l+n(p)*_/2,_,.035,.09,-p),c+=a(p)*_,l+=n(p)*_}}}),qm=[[17.4,-3.4,{c:"#2e86ab"}],[18.3,-3,{c:"#f2b134",s:.72}],[15.6,-2.6,{c:"#6a4c93",lu:1}],[19.8,-2.2,{c:"#3b8f5a"}]].map(([i,r,c],l)=>{let f={pe:We[l%4],h:V[l],g:"#34435e",...c},p=be(i,5.62,r);return ge(p,_=>ee(_,0,0,0,l*1.4,{...f,k:"giu"})),{g:p,w:Et(_=>ee(_,0,0,0,0,{...f,k:"cam"})),x:i,z:r,i:l}}),cd=[];for(let i=0;i<14;i++){let r=new Ke;r.box("#b2543a",0,0,0,.34,.09,.24);let c=r.mesh();cd.push({m:c,x:x(12.5,21.5),z:x(-8.8,-7.6),y:x(9,11),d:x(1.5),k:0})}let Bn=be(0,0,0);ge(Bn,i=>{i.a("sph","#f2c230",0,0,0,1,.62,.6),i.a("sph","#26313e",.5,.08,0,.6,.45,.5),i.a("cyl","#d3202a",-1.5,.12,0,.12,2,.12,0,0,d/2),i.box("#d3202a",-2.4,.1,0,.4,.7,.07);for(let r of[-.4,.4])i.box("#444",0,-.85,r,1.6,.05,.05),i.cyl("#444",.3,-.85,r,.03,.5),i.cyl("#444",-.3,-.85,r,.03,.5);i.cyl("#444",0,.55,0,.06,.3)});let ld=be(0,.88,0,Bn);ge(ld,i=>{i.box("#333",0,0,0,4.8,.03,.16),i.box("#333",0,0,0,.16,.03,4.8)});let ud=be(0,-3,0,Bn);ge(ud,i=>{i.cyl("#ff7a1a",0,0,0,.4,.6),i.cyl("#333",0,.6,0,.015,2)});let Xm=new ke(70,0,i=>{i.x=Bn.position.x+x(-.3,.3),i.y=Bn.position.y-3.1,i.z=Bn.position.z+x(-.3,.3),i.l=1.1,i.s=x(.4,.9),i.r=.75,i.g=.9,i.b=1,i.a=.6},(i,r)=>{i.y-=r*7,i.s+=r,i.a-=r*.4});Un(i=>Nn(i,"pc"),-22.4,K(-22.8,-9),-9.6,1.2),Un(ha,-20.6,K(-20.6,-5.4)+.05,-5.4,2.2),ge(X,i=>{let r=(c,l,f,p,_)=>kt(i,c,K(c,l),l,f,p,Object.assign({e:"#1b1c1f"},_));r(-25.3,-10.6,-2,"naso",{ma:or}),r(-24.6,-10,-2,"naso"),r(-23.6,-8,2.2,"av"),r(-25.4,-12.8,-1.9,"spa",{ma:(c,l,f,p)=>{c.a("cyl","#8a5a36",l-.1,f-.12,p+.1,.02,.9,.02,.8),c.box("#33302c",l-.1,f-.5,p+.38,.26,.02,.3)}})});let wu=rr([-25.75,K(-25.3,-10.6)+.95,-10.85],[-32.4,K(-32.4,-13.8)+1.1,-13.8],1.5,110,.7);_o([[-23.2,K(-23,-9)+.5,-9],[-23.8,K(-23.8,-9.6)+.08,-9.4],[-24.5,K(-24.5,-9.6)+.5,-9.9],[-25.6,K(-25.3,-10.6)+.88,-10.8]]);let cs=be(-8.5,9.05,-25.4);Nn(cs,"pc"),ge(cs,i=>{i.a("tet","#ff7a1a",-.75,2.05,0,1.7,-.55,1.1),i.box("#eef4fb",-.75,2,0,1.5,.1,.86),i.box("#ff7a1a",-1.68,.5,0,.24,.9,.4),i.a("box","#ff7a1a",2.15,.42,0,.12,.72,2.1,0,.32,-.15),i.box("#444",1.9,.3,0,.4,.12,.4)});let fd=be(-1.86,.42,0,cs);ge(fd,i=>{i.cyl("#c9ced3",0,0,0,.3,.05);for(let r=0;r<4;r++)i.box("#8b949c",a(r*d/2)*.15,.05,n(r*d/2)*.15,.26,.06,.03,-r*d/2)});let hd=new ke(B?260:420,0,i=>{j.set(-1.9,.5,0).applyMatrix4(cs.matrixWorld),i.x=j.x,i.y=j.y,i.z=j.z;let r=cs.rotation.y+d+x(-1.15,1.15),c=x(1.6,4.4);i.vx=a(r)*c,i.vz=-n(r)*c,i.vy=x(.6,1.9),i.m=i.l=x(3,5),i.s=x(.13,.22);let l=x(.86,1);i.r=l,i.g=l*.97,i.b=l*.9,i.a=1},(i,r)=>{i.y>9.1&&(i.vy-=r*7,i.x+=i.vx*r,i.z+=i.vz*r,i.y=h(9.1,i.y+i.vy*r)),i.a=u(1,i.l*1.2)*(i.x>-9.6&&i.x<10?1:0)}),zs=new dt(new rn(18,2.6),new ui({color:"#f6f9ff",roughness:1}));zs.rotation.x=-d/2,zs.position.set(0,9.07,-25.4),zs.receiveShadow=!0,X.add(zs);let Eu=i=>{let r=i<.45?i/.45:1,c=i<.45?0:(i-.45)/.55;return c?[g(re[1][0],re[2][0],c),g(re[1][1],re[2][1],c)]:[g(re[0][0],re[1][0],r),g(re[0][1],re[1][1],r)]},dd=(i,r,c,l,f)=>{let p=[],_=[];for(let O=0;O<=30;O++){let Z=g(i,r,O/30),[J,Y]=Eu(Z),le=c*(.55+.45*Z)*(1+.12*D(O*.7,3));for(let ae=0;ae<=6;ae++){let _e=J+(ae/6-.5)*2*le;if(p.push(_e,K(_e,Y)+.07,Y),O<30&&ae<6){let $e=O*7+ae,It=$e+6+1;_.push($e,It,$e+1,It,It+1,$e+1)}}}let A=new Jt;A.setAttribute("position",new bt(p,3)),A.setIndex(_),A.computeVertexNormals();let E=new dt(A,new ui({color:l,roughness:1,transparent:!0,opacity:f,side:Ii,polygonOffset:!0,polygonOffsetFactor:-3}));return E.receiveShadow=!0,X.add(E),E},Ym=dd(0,.93,2.7,"#fbfdff",1),pd=dd(0,.95,2.5,"#c9d8ea",1);pd.visible=!1;let md=B?70:110,Bs=new qa($.ico,new ui({color:"#f4f8fd",roughness:.95}),md);Bs.castShadow=Bs.receiveShadow=!0,Bs.frustumCulled=!1,X.add(Bs);let Zm=Array.from({length:md},(i,r)=>({d:x(.34),o:x(-1,1),s:x(.14,.42),f:[-10.4+x(-3,3),-31.8+x(-2.4,1.9)],r:x(6)})),Ro=(()=>{let i=[],r=[];for(let _=0;_<=9;_++)for(let M=0;M<=22;M++){let S=M/22*e,A=(3.7+D(a(S)*3,n(S)*3+7)*.6)*_/9,E=-10.5+a(S)*A,O=-31.9+n(S)*A*.85;if(i.push(E,K(E,O)+.1+.35*(1-(_/9)**2)*(.7+.3*D(E*1.3,O*1.3)),O),_<9&&M<22){let Z=_*23+M,J=Z+22+1;r.push(Z,Z+1,J,J,Z+1,J+1)}}let f=new Jt;f.setAttribute("position",new bt(i,3)),f.setIndex(r),f.computeVertexNormals();let p=new dt(f,new ui({color:"#eef4fb",roughness:1,side:Ii}));return p.receiveShadow=!0,p.visible=!1,X.add(p),p})(),Jm=(i,r)=>{let c=m(i+10.5,(r+31.9)/.85)/3.7;return K(i,r)+.08+(c<1?.3*(1-c*c)*Ro.scale.y:0)},Cu=new ke(B?90:150,0,i=>{let r=v(Hi.q/.2),[c,l]=Eu(v(r-x(.22)));i.x=c+x(-2.3,2.3),i.z=l+x(-.8,.8),i.y=K(i.x,i.z)+x(.2,1),i.m=i.l=x(1.2,2.8),i.s=x(1,2),i.r=i.g=i.b=1,i.a0=x(.35,.7),i.a=0,i.on=1},(i,r)=>{if(!i.on)return i.a=0;i.l<=r&&(i.on=0);let c=1-i.l/i.m;i.y+=r*.7*(1-c),i.z+=r*1.4*(1-c),i.s+=r*1.5,i.a=i.a0*w(0,.12,c)*(1-c)}),ks={div:1,c:"#d3202a",sp:"#1b1c1f",g:"#1b1c1f",e:"#ffffff",st:"#ffd21f",pe:"#e0b48c",h:"#222"},$m=(i,r,c,l)=>{i.a("cyl","#f2b134",r-.12,c+.1,l,.016,1.7,.016),i.a("cyl","#c9ced3",r-.12,c+.95,l,.018,.1,.018)},Km=(i,r,c,l)=>{i.a("cyl","#e8590c",r-.1,c-.1,l+.1,.02,.85,.02,.8),i.a("box","#c9ced3",r-.1,c-.42,l+.42,.26,.03,.26,.4)},Qm=(i,r,c,l)=>{i.box("#f2d21f",r-.1,c-.03,l+.03,.15,.06,.2),i.box("#0b6b34",r-.1,c+.03,l+.03,.1,.01,.12)},Hi={q:0,go:0},Io=[-10.9,-31.3],jm=[[[-9.2,-25.2],[-12.6,-30.2],[-11.6,-31],[-11.75,-31.1],1.45,"sond"],[[-8.9,-24.6],[-11.4,-30],[-10.8,-30.6],[-10.9,-30.3],d,"scav"],[[-9.6,-24.4],[-10.2,-29.9],[-9.9,-30.6],[-9.95,-31.1],-1.4,"scav"],[[-10,-25],[-8.9,-32.2],[-9.6,-32],[-10.3,-32.25],-.6,"artv"],[[-8.4,-25],[-11.9,-32.2],[-11.4,-32.3],[-11.6,-32.2],.7,"cond"]].map(([i,r,c,l,f,p])=>{let _=Et(A=>ee(A,0,0,0,0,{...ks,k:"cam",z:"#e8590c",ma:p==="sond"||p==="scav"?(E,O,Z,J)=>E.a("cyl","#f2b134",O,Z,J,.02,.8,.02,1.2):0})),M={},S=(A,E)=>{let O=be(0,-60,0);ge(O,E),M[A]=O};return S("cerca",A=>ee(A,0,0,0,0,{...ks,...p==="artv"?{k:"man",ma:Qm}:p==="cond"?{k:"ind"}:{k:"spa",ma:$m}})),S("scava",A=>ee(A,0,0,0,0,{...ks,...p==="scav"||p==="sond"?{k:"spa",ma:Km}:{k:"gin"}})),S("fine",A=>ee(A,0,0,0,0,{...ks,k:p==="artv"?"tel":"gin"})),{w:_,P:M,a:i,b:r,c,d:l,ry:f,k:p}}),gd=Et(i=>{Dt(i,0,0,0,0,1.15,"#6b4426"),i.box("#d3202a",0,.42,-.02,.4,.16,.42)}),Po=be(0,-60,0);ge(Po,i=>{i.box("#e8590c",0,.06,0,.62,.08,1.6);for(let r of[-1,1])i.box("#e8590c",r*.31,.1,0,.05,.16,1.6);i.box("#e8590c",0,.1,.8,.62,.24,.06)});let Lo=be(0,-60,0);ge(Lo,i=>{i.in(0,.2,-.5,0,1,-.75),ee(i,0,0,0,0,{k:"sal",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426"}),i.out(),i.a("box","#f2c94c",0,.36,.05,.56,.2,.95,-.05),i.a("box","#fff3b8",0,.47,-.02,.5,.02,.8,-.05)});let Do=[Et(i=>ee(i,0,0,0,0,{k:"cam",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426",z:"#3b8f5a"})),Et(i=>ee(i,0,0,0,0,{k:"cam",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}))],No=be(0,-60,0);ge(No,i=>ee(i,0,0,0,0,{k:"tel",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}));let e1=["Due escursionisti attraversano un pendio ripido.","La valanga scende di colpo. Chi può, scappa di lato.","L’amica chiama il 112. Arriva il soccorso alpino con il cane.","Il cane fiuta la neve. I soccorritori cercano con l’ARTVA, un apparecchio radio, e con le sonde.","Il cane ha trovato il punto: si scava con le pale.","Salvo! Una coperta termica per scaldarlo e il toboga per portarlo a valle."],lr=-1,xd=vu(be(-24,3.75,42.2)),vd=Nn(be(-24,3.75,42.8),"vf"),i1=(i,r,c,l)=>or(i,r,c,l),n1=(i,r,c,l)=>{i.box("#d3202a",r,c-.3,l,.16,.24,.34),i.box("#fff",r+.085,c-.2,l,.01,.05,.14)},s1=[[[1.2,41.3],[3.75,40.55],i=>ee(i,0,0,0,0,{...fi,k:"cam",ma:n1}),i=>{ee(i,0,0,0,0,{...fi,k:"gin"}),i.box("#d3202a",.4,0,.1,.3,.22,.2)},2.2],[[.9,41],[3.6,39.6],i=>ee(i,0,0,0,0,{...fi,k:"cam",lu:1}),i=>ee(i,0,0,0,0,{...fi,k:"gin",lu:1}),1.3],[[-2.9,44],[2.5,43.6],i=>ee(i,0,0,0,0,{...mi,k:"cam"}),i=>ee(i,0,0,0,0,{...mi,k:"naso",ma:i1}),2.45],[[-3.2,44.2],[6.9,42.9],i=>ee(i,0,0,0,0,{...mi,k:"cam",ma:(r,c,l,f)=>r.box("#f2b134",c,l-.16,f,.12,.16,.4)}),i=>{ee(i,0,0,0,0,{...mi,k:"spa",ma:(r,c,l,f)=>{r.box("#f2b134",c-.12,l-.06,f+.1,.12,.14,.4),r.box("#c9ced3",c-.12,l-.02,f+.4,.05,.06,.3)}})},-2.5]].map(([i,r,c,l,f])=>{let p=Et(c),_=be(r[0],3.72,r[1]);return _.rotation.y=f,ge(_,l),{w:p,l:_,a:i,z:r,r:f}}),_d=rr([2.75,4.55,43.35],[4.1,4.3,41.6],.35,60,.35,.2),a1=[0,1,2].map(i=>{let r=new dt(new ta(.5,.035,8,30),new ni({color:"#ffffff",transparent:!0}));return r.position.set(1.05,5,39.9),X.add(r),r}),yd=[];for(let i=0;i<7;i++)yd.push(Object.assign(Et(r=>ee(r,0,0,0,0,{k:"cam",lu:i%2,s:i%3===2?.72:1,z:Te(["#e8590c","#3b6ea5","#3b8f5a"])})),{k:i*.05}));{let r=(c,l,f,p)=>{c.in(l,3.72,f,p),c.box("#e8ecf0",0,.2,.06,.4,.05,.4),c.box("#e8ecf0",0,.25,-.14,.4,.36,.05);for(let _ of[-1,1])for(let M of[-.1,.22])c.box("#8b949c",_*.17,0,M,.04,.2,.04);c.out()};ge(X,c=>{ee(c,18.6,3.72,35.9,.5,{k:"pia",c:"#6a4c93",lu:1}),kt(c,18.15,3.72,36.05,1.2,"man"),ee(c,19,3.72,36.35,-.6,{k:"pia",c:"#f2b134",s:.72}),r(c,20.9,33.7,.3),ee(c,20.9,3.72,33.7,.3,{k:"sed",c:"#2e86ab",g:"#4c4a48"}),c.box("#fff",21.1,3.72+.24,33.98,.13,.14,.17,.3),ee(c,21.35,3.72,34.45,-2.6,{...fi,k:"gin"}),c.box("#d3202a",21.9,3.72,34.3,.36,.26,.24),c.box("#fff",21.9,3.72+.09,34.425,.18,.06,.01),c.box("#fff",21.9,3.72+.03,34.425,.06,.18,.01);for(let[l,f,p,_]of[[18.1,33.3,.5,"#d9d4c7"],[18.95,33.05,.2,"#8fb0c4"]])r(c,l,f,p),ee(c,l,3.72,f,p,{k:"sed",c:_,h:"#e2e2e2",lu:_==="#8fb0c4"}),c.box("#c0563b",l+n(p)*.13,3.72+.3,f+a(p)*.13,.42,.05,.4,p);ee(c,26.3,3.72,35.9,-.6,{k:"tel",c:"#3b8f5a"}),ee(c,22.9,3.72,33.6,d/2,{k:"man",c:"#c0392b"}),ee(c,23.32,3.72,33.6,-d/2,{k:"man",c:"#33698f",lu:1}),ee(c,23.1,3.72,33.95,d,{k:"man",c:"#f2b134",s:.68}),ee(c,19.7,3.72,37.1,.4,{c:"#4c7a5a"}),Dt(c,20.25,3.72,37.2,.6,.9,"#b58a4c")}),ei("attesa",3.72,[[25.3,33.2,1.5,d],[25.4,34.6],[22.4,34.9],[19.6,34.6,3,-2.2],[18.7,34.4,2.5,-2.6],[19.7,35.6,2,-1.3],[22.3,35.1]],{...Ot,k:"por",e:"#ffffff",cas:"#6fc3ee"},0,1)}let bd=(()=>{let i=new dt(new ws(.15,16,12),new ui({color:"#e8590c",roughness:.5}));return i.castShadow=!0,X.add(i),i})(),Md=bd.clone();X.add(Md);let Sd=[[21.3,36.6],[22.9,37],[22.5,35.6]],Td=[[-12.6,39.2],[-10.4,39],[-10.9,40.7],[-12.4,40.6]],Ad=(i,r)=>i.map(([c,l],f)=>{let p=i.reduce((S,A)=>S+A[0],0)/i.length,_=i.reduce((S,A)=>S+A[1],0)/i.length,M=be(c,r,l);return M.rotation.y=Math.atan2(p-c,_-l),ge(M,S=>ee(S,0,0,0,0,{k:"su",s:.72,lu:f%2,c:["#e8590c","#2e86ab","#3b8f5a","#c0392b"][f]})),M}),r1=Ad(Sd,3.72),wd=(i,r,c,l,f)=>{let p=r.length,_=l*.75,M=b(_)%p,S=_%1,A=r[M],E=r[(M+1)%p];i.position.set(g(A[0],E[0],S),c+.75+1.5*S*(1-S)*2,g(A[1],E[1],S)),f.forEach((O,Z)=>O.position.y=c+(Z===(M+1)%p?h(0,n((S-.6)*d*2.5))*.16:o(n(l*4+Z*2))*.03))};ge(X,i=>{i.in(fa[0],7,fa[1]);let r=7.4,c=5;i.box("#cbbca2",0,-1,0,r+.6,1.15,c+.6),i.box("#a88b64",0,.14,0,r,.04,c);let l="#f0c98a";i.box(l,0,.15,-c/2,r,3.2,.2);for(let f of[-1,1])i.box(l,f*r/2,.15,0,.2,3.2,c);i.box(l,0,2.6,c/2,r,.75,.2);for(let f=0;f<=5;f++){let p=(f/5-.5)*(r-.4);i.box("#f7ecd4",p,.15,c/2+.05,.42,2.5,.36),i.box("#e2cfa6",p,2.5,c/2+.05,.6,.14,.5)}i.box("#f7ecd4",0,3.25,c/2,r+.3,.14,.4),i.box("#f7ecd4",0,3.25,-c/2,r+.3,.14,.4);for(let f of[-1,1])i.box("#f7ecd4",f*r/2,3.25,0,.4,.14,c+.3);i.box("#7b5637",0,.75,-.1,3.6,.1,1.7);for(let f of[-1.6,1.6])i.box("#5d4029",f,.15,-.1,.12,.6,1.4);i.box("#8cc06a",0,.86,-.1,2.8,.02,1.2),i.box("#4a9ed0",.5,.875,-.1,.3,.02,1.2),i.box("#d3202a",-.6,.88,.1,.14,.1,.14),i.box("#ff8a00",.9,.88,-.3,.14,.1,.14);for(let f of[-2.4,-.8,.8,2.4])i.box("#20303f",f,1.3,-c/2+.16,1.35,.85,.06),i.box(["#7ec8f0","#8cd19a","#f5cf6b","#f09a8a"][(f+2.4)/1.6|0],f,1.36,-c/2+.2,1.22,.73,.03);{let p={c:"#1a2340",g:"#1a2340",fa:"#d3202a",b:"#1a2340",bf:"#d3202a"},_={c:"#22406e",g:"#22406e",fa:"#e8ecf0",b:"#fff",bf:"#22406e"},M=(S,A,E,O,Z)=>ee(i,S,.15,A,E,Object.assign({k:O,pe:We[(o(S*10+A*7)|0)%4],h:V[(o(S*13+A*5)|0)%5]},Z));M(0,-1.14,0,"ind",{c:"#27333f",g:"#27333f",tri:1,pe:"#f0c9a4",h:"#6b6b6b",ma:(S,A,E,O)=>{S.a("cyl","#8a5a36",A-.02,E-.02,O+.36,.016,.8,.016,d/2+.05)}}),M(-2.15,-1.3,.35,"",p),M(-1.45,-1.36,.25,"av",{...Ot}),M(-.72,-1.4,.1,"",_),M(.72,-1.4,-.1,"av",{...mi,e:0,b:"#2b2f38",bf:"#d3202a"}),M(1.45,-1.36,-.25,"",{...fi,lu:1}),M(2.15,-1.3,-.35,"av",{c:"#d9d4c7",v:"#ff7a1a",e:"#fff"}),M(-2.35,-.5,1.5,"tel",{c:"#3b6ea5",cf:1,lu:1}),M(-2.4,.35,1.55,"",{c:"#5c6b7a",v:"#ff7a1a",e:"#f2d21f"}),M(2.35,-.5,-1.5,"man",{c:"#8fb0c4",lu:1,ms:(S,A,E,O)=>S.box("#fff",A,E,O+.06,.24,.02,.3)}),M(2.4,.35,-1.55,"av",Ot),M(-1.35,1.2,d-.2,"av",{c:"#4c7a5a",lu:1}),M(1.35,1.2,d+.2,"",Ot),M(-.5,1.25,d,"",{...mi,b:"#2b2f38",e:0,bf:"#d3202a"}),M(.5,1.28,d,"av",{c:"#6a4c93",lu:1}),M(-3,-1.75,d,"av",{...Ot,cf:1}),M(3,-1.75,d,"av",{c:"#33698f",cf:1,lu:1});for(let S of[-3,3])i.box("#5d4029",S,.15,-2.1,.9,.62,.4),i.box("#222",S,.77,-2.1,.5,.03,.24)}for(let[f,p]of[[-3,["#0a8a43","#fff","#d3202a"]],[3,["#1746a2","#1746a2","#1746a2"]]])i.a("cyl","#c9ab7b",f,4,c/2+.6,.03,1.5,.03,.6),p.forEach((_,M)=>i.box(_,f+(M-1)*.26,3.7,c/2+1.02,.26,.62,.02));i.out()});let Ru=be(fa[0],10.35,fa[1]);ge(Ru,i=>{it(i,7.6,5.2,.05,"#a3492f"),i.box("#f0c98a",0,.2,2.2,1.9,1.7,.6),i.a("tet","#a3492f",0,1.9,2.2,2.2,.6,.9),i.a("cyl","#fff",0,1.15,2.52,.5,.06,.5,d/2),i.box("#222",0,1.15,2.57,.05,.36,.03),i.box("#222",.1,1.12,2.57,.24,.05,.03)}),Un(ha,-4.7,7.02,5.1,-2.2,.95),Un(vu,4.9,7.02,5.6,-1.1,.92),[[[[-3.4,9.6],[0,10.6],[3.2,9.4],[3.6,6.8,2,-2],[2,3.6],[-2,3.4],[-3.4,6.4]],{c:"#c0392b",g:"#34435e",lu:1},0],[[[2.6,1.4,3,d],[3.2,4.6],[1.8,9.4],[0,13],[.2,10],[-2.2,8.8],[-2.6,4]],{c:"#33698f",g:"#4c4a48"},9],[[[-3.4,1.3,2,0],[-2,4],[-2.4,9],[0,9.8],[2.3,8.8],[2.2,2.2]],{c:"#f2b134",g:"#6a5641",s:.74},4],[[[0,14],[-.8,10],[-2.4,6],[-1,1.6,3,d],[1.6,2.4],[2.4,8]],{...Ot,e:0},14]].forEach(([i,r,c])=>ei("coc",(l,f)=>h(7,K(l,f)),i,{pe:"#d9a07a",h:"#3a2a20",...r},c));let Ed=[],zi=3.72;for(let i=0;i<8;i++){let r=be(-24.2+i%4*4.1,zi,26.4+b(i/4)*3.5),c=i===5||i===6;ge(r,l=>{if(!c)l.box("#1f5fbf",0,0,0,2.6,.75,2.1),l.a("tet","#2b6fd1",0,.74,0,2.8,.85,2.4,0,0,0),l.box("#12407f",0,0,1.06,.8,1.05,.03),l.box("#fff",0,1.12,1.12,.5,.2,.02);else{l.box("#6d7f92",0,-.02,0,2.8,.06,2.4);for(let f of[-1,1])l.box("#1f5fbf",f*1.34,0,0,.06,.8,2.2);l.box("#1f5fbf",0,0,-1.1,2.7,.8,.06),l.a("box","#2b6fd1",0,1.16,-.6,2.8,.05,1.4,-.62);for(let f of[-1,1])l.cyl("#dfe3e8",f*1.34,0,1.08,.03,.85);[[-.86,i%2],[0,1],[.86,i%2^1]].forEach(([f,p],_)=>{l.box("#8b949c",f,.1,0,.6,.07,1.6);for(let S of[-.7,.7])l.box("#5b646b",f,0,S,.5,.1,.05);l.box("#f7f9fb",f,.17,0,.58,.08,1.56),l.box("#fff",f,.25,-.62,.46,.09,.28);let M=["#c0563b","#3b6ea5","#4c7a5a"][(i+_)%3];p?(l.in(f,.36,.62,0,.98,-d/2),ee(l,0,0,0,0,{c:"#d9d4c7",pe:We[(i+_)%4],h:V[(i*2+_)%5],lu:_%2}),l.out(),l.box(M,f,.27,.2,.62,.27,.98)):l.box(M,f,.25,.25,.6,.05,.9)})}for(let f of[-1,1])l.a("cyl","#eee",f*1.6,.4,1.2,.015,1.1,.015,0,0,f*.75),l.a("cyl","#eee",f*1.6,.4,-1.2,.015,1.1,.015,0,0,f*.75)}),Ed.push(r)}let bi=(i,r,c,l,f,p,_=0,M="#0b3a75",S="#fff",A=X,E=0)=>{let O=document.createElement("canvas"),Z=128;O.width=r*Z,O.height=c*Z;let J=O.getContext("2d");J.fillStyle=M,J.fillRect(0,0,O.width,O.height),J.fillStyle=S,J.textAlign="center",J.textBaseline="middle";let Y=[].concat(i),le=O.height/(Y.length+.35);Y.forEach(($e,It)=>{let Kt=le*.72;J.font=`700 ${Kt}px "Montserrat",Arial,sans-serif`;let Xe=J.measureText($e).width;Xe>O.width*.9&&(Kt*=O.width*.9/Xe),J.font=`700 ${Kt}px "Montserrat",Arial,sans-serif`,J.fillText($e,O.width/2,(It+.68)*le)});let ae=new jn(O);ae.colorSpace=Mi,ae.anisotropy=8;let _e=new dt(new rn(r,c),E?new ni({map:ae}):new ui({map:ae,roughness:.6}));return _e.position.set(l,f,p),_e.rotation.y=_,A.add(_e),_e};for(let i of jh)i();let Cd=(i,r,c,l,f,p="#0b3a75",_=zi,M=1.75)=>{ge(X,S=>{for(let A of[-1,1])S.cyl("#cdd3d8",l+A*(r/2-.08),_,f-.04,.03,M+c);S.box(p,l,_+M,f-.03,r+.06,c+.04,.04)}),bi(i,r,c,l,_+M+c/2+.02,f,0,p)},Iu=be(-24.05,zi+.75,41.5);{let i=zi,r=(f,p,_,M,S,A)=>{f.box("#7d8b98",p,i-.02,_,M,.05,S),f.box(A,p,i,_-S/2,M,1.5,.05);for(let E of[-1,1])f.box(A,p+E*M/2,i,_-S*.2,.05,1.5,S*.6),f.cyl("#dfe3e8",p+E*M/2,i,_+S/2,.035,1.5);f.a("box",A,p,i+1.78,_-S*.3,M+.2,.05,S*.75,-.5)},c=(f,p,_,M,S)=>{f.box("#e8ecf0",p,i+.5,_,M,.05,S);for(let A of[-1,1])f.box("#8b949c",p+A*(M/2-.1),i,_,.05,.5,S*.8)},l=(f,p,_,M)=>{f.box("#a5713f",p,i+.2,_,M,.05,.26);for(let S of[-1,1])f.box("#5b646b",p+S*(M/2-.12),i,_,.05,.2,.2)};ge(X,f=>{for(let p=-28;p<=-7.8;p+=1.01){if(p>-24.3&&p<-19.6||p>-9.3&&p<-7)continue;let _=K(p,41.6);f.cyl("#5b646b",p,_,41.6,.03,.8),f.box("#c9ced3",p+.5,_+.2,41.6,1,.03,.02),f.box("#c9ced3",p+.5,_+.45,41.6,1,.03,.02),f.box("#ff7a1a",p+.5,_+.68,41.6,1,.07,.03)}f.box("#8b949c",-24.05,i,41.5,.22,.85,.22),f.box("#f4f6f8",-21.15,i,40.9,1.15,1.7,1),f.box("#26313e",-21.15,i+.75,41.42,.8,.5,.03),f.box("#26313e",-21.74,i+.75,40.9,.03,.5,.6),f.box("#1746a2",-21.15,i+1.7,40.9,1.3,.1,1.15),kt(f,-21.95,i,41.75,-.9,"sal",{e:0});for(let p of[-20.35,-19.35])f.cyl("#0a8a43",p,i,41.6,.05,1.5);f.box("#0a8a43",-19.85,i+1.5,41.6,1.1,.12,.12),kt(f,-20.55,i,40.75,.9,"man",{e:0,lu:1}),r(f,-17.2,38.6,3.4,2,"#1f5fbf"),c(f,-17.2,39.35,2.9,.6);for(let[p,_]of[[-18,{}],[-16.4,{lu:1}]])f.box("#3a4653",p,i+.18,38.75,.36,.05,.36),f.box("#3a4653",p,i+.2,38.58,.36,.4,.05),kt(f,p,i,38.72,0,"sed",{e:0,..._}),f.box("#222",p,i+.56,39.35,.42,.02,.28),f.box("#7ec8f0",p,i+.57,39.5,.42,.28,.02);f.box("#fff",-17.2,i+.56,39.4,.3,.05,.22),f.box("#3b8f5a",-18.6,i,37.95,.4,1.1,.35),ee(f,-16.4,i,40.35,d,{c:"#6a4c93",lu:1,ms:(p,_,M,S)=>p.box("#fff",_,M,S+.04,.02,.2,.15)}),ee(f,-15.95,i,40.95,d+.3,{c:"#2e86ab",s:.72}),ee(f,-16.5,i,41.05,d,{c:"#d9d4c7",h:"#e2e2e2"}),r(f,-19.1,33,3.4,2.1,"#f4f6f8"),f.box("#8b949c",-19.9,i+.2,33,.7,.08,1.6),f.box("#fff",-19.9,i+.28,33,.68,.08,1.56),f.box("#fff",-19.9,i+.36,32.4,.5,.1,.3),f.in(-19.9,i+.46,33.6,0,.98,-d/2),ee(f,0,0,0,0,{c:"#c0392b",k:"",pe:We[0],h:V[1]}),f.out(),f.box("#9fc3e6",-19.9,i+.38,33.35,.7,.26,.8),ee(f,-19.15,i,32.9,-d/2,{...fi,k:"man"}),f.cyl("#c9ced3",-20.4,i,32.3,.025,1.4),f.box("#d8f0ff",-20.4,i+1.2,32.3,.16,.26,.06),f.box("#a5713f",-18,i+.2,33.1,.5,.05,.5),ee(f,-18,i,33.1,0,{k:"sed",c:"#4c7a5a",lu:1}),ee(f,-17.95,i,33.95,d,{...fi,k:"gin",lu:1}),f.box("#d3202a",-18.6,i,32.3,.5,.4,.3),f.box("#fff",-18.6,i+.17,32.46,.2,.06,.01),f.box("#fff",-18.6,i+.1,32.46,.06,.2,.01),f.box("#e8ecf0",-25.2,i+.12,32.3,4.6,1.75,.1);for(let p of[-27.5,-26.35,-25.2,-24.05,-22.9])f.box("#e8ecf0",p,i+.12,33,.07,1.75,1.45);f.box("#c9d2da",-25.2,i,33,4.7,.12,1.6);for(let[p,_]of[[-26.92,"#1746a2"],[-25.78,"#0a8a43"]])f.box(_,p,i+.12,33.72,1.05,1.7,.05),f.box("#fff",p+.36,i+.85,33.76,.05,.14,.03);f.box("#f4f6f8",-25.2,i+1.87,32.9,4.75,.09,1.75),f.a("box","#8b98a5",-25.78,i+.04,34.45,1,.06,1.5,.08);for(let p of[-24.63,-23.48])f.box("#5aa9d6",p,i+.42,33.72,.98,.72,.04),f.cyl("#c9ced3",p,i+1.62,32.75,.03,.2),f.a("cyl","#c9ced3",p,i+1.6,32.95,.12,.04,.12),ee(f,p,i+.12,33.05,0,{k:"su",c:We[p<-24?0:1],pe:We[p<-24?0:1],g:"#33698f",lu:p>-24});f.box("#d5dbe0",-22.4,i,33.2,.5,.55,1),f.a("cyl","#c9ced3",-22.4,i+.7,33.4,.02,.3,.02),ee(f,-21.85,i,33.35,-d/2,{k:"man",c:"#f2b134",s:.72}),f.box("#e8ecf0",-11.6,i,31.6,4.4,1.7,.1),f.box("#c0563b",-11.6,i+1.75,31.9,4.6,.08,1.1);for(let p of[-1,1])f.box("#e8ecf0",-11.6+p*2.2,i,32,.08,1.75,.9);f.box("#c9ced3",-11.6,i,33.5,4.2,.62,.5),f.box("#8b949c",-12.6,i,32.15,1.7,.55,.55);for(let p of[-13.05,-12.2])f.cyl("#b9c0c7",p,i+.55,32.15,.27,.36),f.cyl("#c0563b",p,i+.88,32.15,.24,.03);for(let[p,_,M,S,A]of[[-13.05,32.62,d,"spa",{ma:(E,O,Z,J)=>E.a("cyl","#c9ced3",O-.1,Z,J+.1,.02,.6,.02,.5)}],[-12.2,32.62,d,"man",{lu:1}],[-13.2,33.02,0,"av",{}],[-11.6,33,0,"man",{lu:1}],[-10.3,32.6,-d/2,"av",{}]])ee(f,p,i,_,M,{c:"#fff",g:Ot.g,cu:1,k:S,...A});for(let p=0;p<5;p++)f.cyl(["#c0563b","#8cc06a","#f2b134"][p%3],-12.9+p*.62,i+.62,33.5,.18,.08);f.box("#3b8f5a",-9.9,i,32.2,.5,.9,.6),[["#c0392b",0],["#33698f",1],["#4c7a5a",0],["#6a4c93",1]].forEach(([p,_],M)=>ee(f,-14.35-M*.66,i,34.2+M*.03,d/2,{c:p,lu:_,s:M===2?.72:1,ma:(S,A,E,O)=>0})),[[-12.9,35.5],[-10,35.5]].forEach(([p,_],M)=>{c(f,p,_,2.2,.7),l(f,p,_-.62,2.1),l(f,p,_+.62,2.1),[[-.7,-1],[0,-1],[.7,-1],[-.7,1],[.6,1]].forEach(([S,A],E)=>{M&&E===4||(ee(f,p+S,i,_+A*.68,A>0?d:0,{k:"man",c:Me[(M*3+E)%Me.length],lu:E%2,s:E===2?.76:1,ma:(O,Z,J,Y)=>O.a("cyl","#c9ced3",Z,J+.03,Y+.05,.012,.16,.012,1.1)}),f.cyl("#fff",p+S,i+.55,_+A*.2,.13,.03),f.cyl("#c0563b",p+S,i+.58,_+A*.2,.09,.02))}),f.cyl("#6fc3ee",p,i+.55,_,.06,.24)}),f.cyl("#8cc06a",-11.5,i-.05,39.9,1.95,.08),f.cyl("#f2d21f",-11.5,i-.045,39.9,1.55,.08),f.cyl("#8cc06a",-11.5,i-.04,39.9,1.45,.08),ee(f,-13.1,i,38.3,.9,{...Ot,k:"sal",lu:1});for(let p=0;p<6;p++)f.box(["#a5713f","#1f5fbf","#e8ecf0"][p%3],-9.1+p%2*.6,i+b(p/2)*.42,37.6,.52,.4,.5);for(let[p,_]of[[-26.8,29.6],[-9.3,29.8],[-22.5,36.2]])f.cyl("#cdd3d8",p,i,_,.06,4),f.box("#fff6cf",p,i+3.9,_,.8,.32,.18);f.box("#f2b134",-27,i,28.6,.95,.7,.65),f.box("#33302c",-27,i+.7,28.6,.5,.05,.4)}),ge(Iu,f=>{for(let p=0;p<8;p++)f.box(p%2?"#fff":"#d3202a",.16+p*.27,-.04,0,.27,.08,.07)}),Cd("INGRESSO MEZZI",1.7,.34,-23,42,"#1746a2",zi,2.1),bi("PERSONE",1.05,.26,-19.85,i+1.78,41.68,0,"#0a8a43"),bi("SEGRETERIA",2.2,.4,-17.2,i+2.2,37.75),bi("INFERMERIA",2.2,.4,-19.1,i+2.2,32.1,0,"#fff","#1179b5"),bi("BAGNI",1.4,.3,-26.35,i+2.12,33.82),bi("DOCCE",1.4,.3,-24.05,i+2.12,33.82),bi("CUCINA E MENSA",2.8,.36,-11.6,i+2.02,32.5,0,"#8f3d28"),Cd("AREA GIOCO",1.4,.32,-11.5,37.8,"#3b7a2f",zi,1.1),bi("GUARDIANIA",1.05,.24,-21.15,i+1.55,41.43,0,"#1746a2")}Un(i=>Nn(i,"pc"),-14.7,zi,39.7,d/2,.95);let o1=Ad(Td,zi);{let i={c:"#e07a5f",g:"#4c4a48",pe:"#f0c9a4",h:"#6b4426",lu:1},r={c:"#33698f",g:"#6a5641",pe:"#d9a07a",h:"#1f1a18"},c=(_,M)=>ee(_,0,0,0,0,{...M,k:"man"}),l=(_,M,S,A,E)=>ei("ricovero",zi,_,M,S,A,E),f=[[-19.85,45,1,d,"h"],[-19.85,41],[-17.9,40.15,6,d],[-19.4,40],[-19.9,36.4],[-22.3,35.6],[-22,31.7],[-24.2,31.1,9,d,"h"],[-22,31.6],[-21.9,35],[-15.8,35.2],[-13.4,34.1,4,d],[-14.6,34.9],[-14.7,37.2],[-19.6,38],[-19.85,41]];l(f,{...i,z:"#e8590c"},4),l(f.map((_,M)=>[_[0]+(M===7?0:.45),_[1]+(M===2?.35:.1),..._.slice(2)]),{c:"#f2b134",g:"#33698f",pe:"#f0c9a4",h:"#b58a4c",s:.7},3.6),l([[-24.2,31.1,6,d,"h"],[-22,31.7],[-22,35],[-24.6,34.7,5,d,"h"],[-22,35.1],[-21.9,31.6]],{...r,k:"por",cas:"#fff"},2),l([[-11.9,31.05,7,d,"h"],[-9,31.2],[-8.8,34.4],[-11.4,34.15,4,d],[-8.5,34.9],[-8.4,36.7],[-9.4,36.18,8,d,"siede"],[-8.4,36.7],[-8.6,31.3]],{c:"#4c7a5a",g:"#34435e",pe:"#a86f4b",h:"#1f1a18"},9,.95,{siede:c}),l([[-14.7,38.2,2,d/2],[-14.8,36.8],[-8.3,36.9],[-8.5,33],[-9.2,32.9,2,-d/2],[-8.4,33.2],[-8.3,36.8]],{...Ot,k:"por",cas:"#a5713f"},0,1.1),l([[-14.7,38.2,2,d/2],[-14.8,36.7],[-8.2,36.8],[-8.4,33],[-9.2,32.9,2,-d/2],[-8.3,33.2],[-8.2,36.7]],{...Ot,k:"por",cas:"#1f5fbf"},11,1.1),l([[-18.5,34.7,3,d],[-18.6,37],[-19.3,39,3,d/2],[-19.2,37]],{...fi},2),l([[-22.9,34.9,3,-d/2],[-26.9,34.9,4,d],[-27.8,36.3],[-23.2,36.4]],{...Ot,ma:(_,M,S,A)=>{_.a("cyl","#8a5a36",M,S,A,.02,1,.02),_.box("#7ec8f0",M,S-.55,A,.3,.12,.08)}},0,.8),l([[-16,31.05,5,d,"h"],[-18,31.3],[-22,31.8],[-22,35.2],[-26.9,34.7,5,d,"h"],[-21.9,35.3],[-21.8,31.7],[-18,31.2]],{c:"#8fb0c4",g:"#4c4a48",pe:"#f3d3b5",h:"#e2e2e2",lu:1},14,.8);let p=Et(_=>{ee(_,0,.06,0,0,{k:"sed",c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"}),_.box("#22272d",0,.28,0,.38,.05,.38),_.box("#22272d",0,.3,-.18,.38,.42,.05);for(let M of[-1,1])_.a("cyl","#33302c",M*.25,.25,-.03,.25,.04,.25,0,0,d/2),_.a("cyl","#c9ced3",M*.25,.25,-.03,.2,.05,.2,0,0,d/2),_.a("cyl","#33302c",M*.18,.08,.3,.08,.04,.08,0,0,d/2)});gi.push(Object.assign(p,{G:Pi([[-21.4,36.4,3,0],[-25.6,35.8],[-25.78,34.9,5,d],[-25.4,36.2],[-21.6,37]],.8),off:0,y:zi,luogo:"ricovero",alt:{}}));for(let _=0;_<2;_++)ei("ricovero",zi,[[-13.2,41.2],[-9.7,41.1],[-9.4,38.4],[-13.3,38.7]],{c:["#c0392b","#2e86ab"][_],g:"#34435e",pe:We[_],h:V[_],s:.68,lu:_},_*3.2,1.9)}let Rd=ha(be(0,-60,0)),Pu=new es([[-23.1,41.2],[-23.1,39],[-22,37.2],[-19,36.75],[-14,36.75],[-10,37],[-8.1,38.6],[-8.1,41.2],[-9.4,43.6],[-13,44.3],[-18,44.3],[-21.6,44],[-22.9,42.9]].map(([i,r])=>new q(i,0,r)),!0),Vs=Pu.getLength(),Id=[[Vs*.945,4],[Vs*.33,5]].sort((i,r)=>i[0]-r[0]),Pd=1.7,Uo=Vs*.6,ur=0,Lu=0,c1=new ke(40,0,i=>{i.x=Te([-13.05,-12.2])+x(-.15,.15),i.z=32.2,i.y=zi+1,i.m=i.l=x(1,2),i.s=.3,i.r=i.g=i.b=.95,i.a=.3},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.7,i.s=.3+c*.8,i.a=.35*(1-c)}),l1=new ke(B?60:100,0,i=>{let r=Te([-24.63,-23.48]);i.x=r+x(-.13,.13),i.z=32.98+x(-.1,.12),i.y=zi+1.55,i.m=i.l=.45,i.s=.09,i.r=.75,i.g=.9,i.b=1,i.a=.9},(i,r)=>{i.y-=r*3.2}),u1=new ke(24,0,i=>{i.x=Te([-24.63,-23.48])+x(-.3,.3),i.z=33,i.y=zi+1,i.m=i.l=x(1.5,2.5),i.s=.4,i.r=i.g=i.b=1,i.a=.2},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.45,i.s=.4+c*.9,i.a=.25*(1-c)}),fn=new Is("#ffd9a0",0,16,1.3);X.add(fn),ge(X,i=>{i.cyl("#e2d2ad",-47,3.5,27,4.8,.24),i.in(-49.6,3.72,28,0,2.3),i.cyl("#6e4e34",0,0,0,.14,1.5),i.a("cyl","#6e4e34",.3,1.45,.05,.07,.7,.07,0,0,-.7),i.a("cyl","#6e4e34",-.3,1.45,.05,.07,.7,.07,0,0,.7),[[0,2.1,0,.95,"#5c8a3a"],[.75,1.85,.2,.68,"#6b9a43"],[-.7,1.9,.25,.68,"#547f35"],[.05,1.8,-.7,.68,"#4c7631"],[.1,2.65,.05,.62,"#78a84c"],[.5,2.3,-.5,.6,"#639040"],[-.5,2.35,-.4,.6,"#5c8a3a"]].forEach(([c,l,f,p,_])=>i.a("ico",_,c,l,f,p,p*.8,p,0,c*9,0,.3)),i.out(),i.in(-46.6,3.72,24.4,-.35),i.box("#8a5a36",0,.24,0,1.9,.08,.45),i.box("#8a5a36",0,.44,-.22,1.9,.3,.06);for(let c of[-.8,.8])i.box("#333",c,0,0,.08,.24,.4);i.out(),ee(i,-47,3.72+.04,24.55,-.35,{k:"sed",c:"#d9d4c7",h:"#e2e2e2",lu:1,g:"#4c4a48"}),ee(i,-47.65,3.72,25.2,1.9,{k:"man",c:"#2e86ab",ma:(c,l,f,p)=>c.cyl("#9fdcf5",l,f-.02,p+.05,.045,.16)}),i.cyl("#9aa3ab",-44.6,3.72,29.2,.28,.8),i.cyl("#6fc3ee",-44.6,3.72+.78,29.2,.22,.05),i.a("cyl","#777",-44.6,3.72+1,29,.03,.4,.03,.6),i.cyl("#c0392b",-45.4,3.72,25.6,.16,.08),i.cyl("#6fc3ee",-45.4,3.72+.07,25.6,.13,.03),i.box("#f4f6f8",-43.4,3.72,26,1.1,5,.3),i.cyl("#f4f6f8",-43.4,3.72+.2,26.18,.42,.2),i.a("sph","#d3202a",-43.4,3.72+.75,26.2,.4,.4,.16);for(let c=0;c<7;c++)i.box("#444",-43.12,3.72+1.5+c*.5,26.17,.24,.05,.03);i.box("#dfe5ea",-43.4,3.72+1,26.16,.34,3.7,.03)});let h1=[[-45.6,28.6,-45.8,24.9,0,i=>ee(i,0,0,0,0,{k:"cam",c:"#c0392b",h:"#3a2a20"})],[-46.8,29.6,-45.2,24.3,.06,i=>ee(i,0,0,0,0,{k:"cam",c:"#f2b134",s:.72})],[-47.8,29.9,-46.6,25.5,.1,i=>ee(i,0,0,0,0,{k:"cam",c:"#3b8f5a",lu:1,s:.72})],[-46,30.1,-45.1,25.4,.04,i=>Dt(i,0,0,0,0,1,"#b58a4c")]].map(([i,r,c,l,f,p])=>({...Et(p),a:i,b:r,c,d:l,k:f})),d1=ge(be(-43.4,4.72,26.2),i=>i.box("#d3202a",0,0,0,.24,3.5,.05)),Fo=new dt(new ws(1,24,16),new ni({color:"#ffe680",fog:!1}));Fo.position.set(-51,16,14),X.add(Fo);let ls=[-53.42,0,-.3],Oo=["#2e86ab","#f2b134","#ffffff","#e07a5f"];[0,1,2,3].forEach(i=>{let r={c:["#6a4c93","#3b8f5a","#c0392b","#33698f"][i],g:"#4c4a48",pe:We[i],h:V[i],lu:i%2,s:i===2?.8:1},c=(f,p,_)=>{f.box(Oo[i],p,0,_,.24,.32,.2),f.box(Oo[i],p,.32,_,.1,.05,.08)};ei("siccita",3.72,[...[[-56.2,2.5],[-55.5,1.85],[-54.8,1.2],[-53.95,.15]].map(([f,p],_)=>[f,p,4,_===3?2.3:2.4,_===3?"riempi":0]),[-54.9,-.9],[-57.2,-.6],[-57.6,1.6]],{...r,ma:(f,p,_,M)=>{f.box(Oo[i],p,_-.36,M,.2,.3,.24),f.box(Oo[i],p,_-.07,M,.08,.06,.1)}},i*5,1,{riempi:f=>{ee(f,0,0,0,0,{...r,k:"gin"}),c(f,.05,.68)}})});let Ld=new ke(46,0,i=>{i.x=ls[0]+x(-.02,.02),i.z=ls[2]+x(-.02,.02),i.y=4.42,i.m=i.l=x(.2,.3),i.s=.13,i.r=.55,i.g=.82,i.b=1,i.a=.95},(i,r)=>{i.y-=r*1.9,i.y<4.02&&(i.y=4.02,i.a*=.6)}),ma=new dt(new jr(1,40),new Es({color:"#3f93b8",roughness:.12,clearcoat:.5,envMapIntensity:1.4}));ma.rotation.x=-d/2,ma.position.set(-54.5,3,-8),X.add(ma),ut(ma.material),ge(X,i=>{Un(Jh,-51.5,3.72,-1,.35),kt(i,-53.05,3.72,.35,-2.4,"man"),i.cyl("#c9ced3",ls[0],3.72+.72,ls[2],.05,.12),i.a("cyl","#c9ced3",ls[0]+.18,3.72+.8,ls[2]-.07,.04,.42,.04,0,-.35,d/2),i.box("#d3202a",ls[0],3.72+.86,ls[2],.14,.03,.04),i.box("#8b949c",-50.4,3.72,-10.6,.5,2.2,.5),i.box("#fff",-50.4,3.72+2.1,-10.35,1.2,.8,.06),i.a("cyl","#3f93b8",-50.4,3.72+2.5,-10.3,.2,.03,.2,d/2),i.a("con","#3f93b8",-50.4,3.72+2.72,-10.3,.17,.24,.03)});{let i=be(17,3.72,49.4);ge(i,r=>{r.box("#b9aa92",0,-1,0,6.2,1,3.8);for(let c=0;c<3;c++)r.in(0,c*1.75,0),da(r,6.2,3.8,1.63,["#efe2c6","#f0dcc0","#dfe3ea"][c],"#a87848",l=>{if(l.box("#e9dcc2",0,0,-.55,.1,1.63,2.6),!c){l.box("#5a3825",-1.6,0,-1.8,.8,1.3,.08);for(let f=0;f<6;f++)l.box("#9a8f80",1+f*.32,0,-1.2,.32,.22*(f+1),1)}c===1&&(l.box("#e8ecf0",-2.5,0,-1.5,.8,.8,.6),l.box("#33302c",-1.6,0,-1.5,.8,.8,.6),l.box("#222",-1.6,.8,-1.5,.5,.12,.4),l.box("#8a5a36",-1.7,.55,.2,1.1,.07,.7),l.box("#8a5a36",-1.7,0,.2,.12,.56,.12),l.box("#eae6dc",2.1,0,-.8,1.2,.4,1.9),l.box("#3b6ea5",2.1,.4,-.5,1.24,.08,1.3),l.box("#9fdcf5",.17,0,.95,.14,.1,.8),ee(l,1,0,.9,.1,{k:"su",c:"#c0392b"})),c===2&&(l.box("#7d5433",-2,0,-1.5,1.4,1.3,.45),l.box("#3b6ea5",1.8,0,-1.2,1.7,.45,.7),ee(l,.9,0,1,0,{k:"su",c:"#f2b134",lu:1}))}),r.out();r.in(0,5.25,-.2),it(r,6.2,3.8,0,"#a3492f"),r.out()})}let Dd=be(17,5.47,50.2);ge(Dd,i=>i.box("#7b4a34",0,0,.45,.08,1.35,.9)),Un(i=>Nn(i,"vf"),21.5,3.72,53.6,2.75);let Nd=[[21.6,5.3,53.5],[18.5,8.05,51.55]];ge(X,i=>{let c=(_,M,S,A)=>{i.st.push(new Bt),Ce.set(S[0]-M[0],S[1]-M[1],S[2]-M[2]);let E=Ce.length();Ce.divideScalar(E),i.a("cyl",_,(M[0]+S[0])/2,(M[1]+S[1])/2,(M[2]+S[2])/2,A,E,A,Math.atan2(Ce.z,Ce.y),0,-Math.asin(Ce.x)),i.st.pop()},[l,f]=Nd,p=[.15,0,-.2];for(let _ of[-1,1])c("#c9ced3",[l[0]+_*p[0],l[1],l[2]+_*p[2]],[f[0]+_*p[0],f[1],f[2]+_*p[2]],.04);for(let _=0;_<14;_++){let M=_/13,S=[0,1,2].map(A=>g(l[A],f[A],M));c("#8b949c",[S[0]-p[0],S[1],S[2]-p[2]],[S[0]+p[0],S[1],S[2]+p[2]],.028)}i.cyl("#8b949c",l[0],l[1]-.1,l[2],.32,.16),ee(i,18.5,3.72,53.6,-2.45,{...mi,k:"naso",ma:or}),ee(i,19.1,3.72,54.1,-2.45,{...mi,k:"naso"}),ee(i,20.4,3.72,54.6,-1.4,{...mi,k:"spa"}),ee(i,14.6,3.72,53.4,2.4,{k:"tel",c:"#6a4c93",lu:1}),ee(i,15.5,3.72,52.5,.4,{k:"pia",c:"#3b8f5a"}),ee(i,15.1,3.72,52.8,.4,{c:"#e07a5f",s:.72})});let Ud=rr([18.25,4.65,53.3],[15.3,6.15,49.4],1.1,110,.5),Du=Et(i=>ee(i,0,0,0,0,{...mi,k:"sca"}));_o([[20.6,4.2,54],[20,3.8,54.6],[19.3,4.2,54.3],[18.4,4.6,53.5]]);let _n=50.8,yn=17.4,Wi=3.72,zo=[-1.3,1.05];ge(X,i=>{i.in(_n,Wi,yn);let r="#f3e6cc",c=5.4;i.box("#b9aa92",0,-1,0,c,1,3.8),i.box("#c79a68",0,-.02,0,c,.04,3.8),i.box(r,0,0,-1.84,c,1,.12),i.box(r,0,1.8,-1.84,c,.25,.12);for(let[l,f]of[[-2.7,-1.85],[-.75,.5],[1.6,2.7]])i.box(r,(l+f)/2,1,-1.84,f-l,.8,.12);for(let l of zo){i.box("#fff",l,.95,-1.84,1.24,.07,.2),i.box("#fff",l,1.78,-1.84,1.24,.07,.2);for(let f of[-1,1])i.box("#fff",l+f*.585,1,-1.84,.07,.8,.2)}i.box(r,-2.64,0,0,.12,2.05,3.8),i.box(r,2.64,0,-.8,.12,2.05,2.2),i.box(r,2.64,0,1.62,.12,2.05,.56),i.box(r,2.64,1.6,.82,.12,.45,1.05);for(let l of[.3,1.34])i.box("#7b4a34",2.64,0,l,.18,1.62,.07);i.box("#7b4a34",2.64,1.58,.82,.18,.07,1.1),i.box("#cbbca2",2.95,-.06,.82,.6,.06,1),i.a("box","#b2543a",0,2.42,-1.1,c+.5,.1,2.1,-.42),i.box("#a3492f",0,2.8,-.16,c+.5,.12,.2),i.box("#8f5a3c",0,2.02,-1.95,c+.3,.08,.25),i.box("#e8ecf0",-2.2,0,-1.42,.8,.85,.7),i.box("#33302c",-1.35,0,-1.42,.85,.85,.7),i.box("#5b646b",-1.35,.2,-1.06,.6,.4,.02);for(let l of[-.2,.2])i.cyl("#111",-1.35+l,.85,-1.42,.13,.05);i.cyl("#c9ced3",-1.15,.9,-1.42,.16,.16),i.box("#e8ecf0",-.5,0,-1.42,.8,.85,.7),i.box("#fff",2.15,1,-1.66,.55,.75,.3),i.cyl("#c9ced3",2.15,1.75,-1.66,.08,.3),i.box("#f2d21f",.15,.35,-1.75,.06,.55,.06),i.box("#d3202a",.15,.6,-1.66,.24,.07,.07),i.box("#8a5a36",.9,.62,-.1,1.3,.08,.8);for(let l of[.4,1.4])i.box("#8a5a36",l,0,-.1,.1,.62,.6);i.cyl("#fff",.7,.7,-.1,.14,.03),i.cyl("#fff",1.15,.7,0,.14,.03),i.out(),i.box("#c9ced3",54.3,Wi,15.7,.5,.8,.35),i.box("#f2d21f",54.3,Wi+.3,15.89,.3,.3,.04)});let p1=new Es({color:"#bfe6fb",transparent:!0,opacity:.55,roughness:.08,metalness:0}),Fd=[];for(let i of zo)for(let r of[-1,1]){let c=be(_n+i+r*.55,Wi+1.02,yn-1.86);ge(c,f=>{for(let p of[0,.7])f.box("#fff",-r*.27,p,0,.54,.06,.05);for(let p of[.03,.51])f.box("#fff",-r*p,0,0,.06,.76,.05)});let l=new dt($.box,p1);l.scale.set(.46,.68,.02),l.position.set(-r*.27,.38,0),c.add(l),Fd.push({g:c,q:r})}let Od=be(_n+2.66,Wi,yn+.32);ge(Od,i=>{i.box("#a5673f",0,0,.5,.07,1.56,1),i.box("#8a5232",.04,.15,.5,.02,.5,.7),i.box("#8a5232",.04,.8,.5,.02,.55,.7),i.a("sph","#d8b04a",.07,.78,.88,.05,.05,.05)});let Bo=new dt($.box,new ni({color:"#f0001c",toneMapped:!1}));Bo.position.set(_n-.12,Wi+1.62,yn-1.75),Bo.scale.set(.16,.16,.05),X.add(Bo),ge(X,i=>i.box("#fff",_n-.12,Wi+1.48,yn-1.77,.36,.28,.05));let m1=[[[[49.9,16.75],[50.9,18.6],[52.6,18.25],[54.6,18.3],[54.7,20.2]],.2,{c:"#2e86ab",s:1.05}],[[[51.1,18.3],[52.6,18.25],[54.6,18.3],[55.7,20]],.12,{c:"#e07a5f",lu:1}],[[[52,18.7],[52.7,18.25],[54.7,18.3],[56.5,20.3]],.06,{c:"#f2b134",s:.72}]].map(([i,r,c],l)=>{let f={pe:We[1],h:V[0],g:"#34435e",...c},p={...Et(_=>ee(_,0,0,0,0,{k:"cam",...f})),P:i,k:r};return l||(p.tel=be(54.7,Wi,20.2),ge(p.tel,_=>ee(_,0,0,0,.1,{...f,k:"tel"}))),p}),g1=[[_n+zo[0],Wi+1.45,yn-2.1],[_n+zo[1],Wi+1.45,yn-2.1],[_n+3,Wi+1,yn+.82]],zd=new ke(B?130:190,0,i=>{if(ct[15].q>.35){i.l=.2,i.a=0,i.s=0;return}i.x=_n+x(-2.4,2.4),i.z=yn+x(-1.4,1.5),i.y=Wi+x(.25,1.75),i.m=i.l=x(2,4.5),i.s=x(1,1.7),i.r=.86,i.g=.86,i.b=.2,i.a0=x(.24,.4),i.a=0,i.u=-1,i.f=x(6)},(i,r)=>{let c=ct[15].q;if(i.s)if(i.u<0&&c>.25+i.f*.03&&(i.u=b(x(3)),i.m=i.l=9,i.v=0,i.a1=h(i.a,.16)),i.u<0){let l=1-i.l/i.m;i.x+=n(ga*.9+i.f)*r*.25,i.y+=a(ga*.7+i.f*2)*r*.12,i.a=i.a0*w(0,.15,l)*w(1,.85,l)}else{let l=g1[i.u];if(i.v)i.u===2?i.x+=r*1.5:i.z-=r*1.5,i.y+=r*.8,i.s+=r*.9,i.a1-=r*.17,i.a1<=0&&(i.l=0);else{let f=l[0]-i.x,p=l[1]-i.y,_=l[2]-i.z,M=m(f,p,_),S=r*2.3/h(M,.1);i.x+=f*S,i.y+=p*S,i.z+=_*S,i.s=h(.7,i.s-r*.5),M<.35&&(i.v=1)}i.a=h(0,i.a1)}}),Gs=document.createElement("b");Gs.className="avviso",Gs.hidden=!0,s("targhe").append(Gs);let Bd=[];{let i=(r,c,l,f,p,_,M)=>{let S=be(r,c,l);S.rotation.y=f;let A=new Ke,E=h(1,b(p/1.45));for(let Z=0;Z<M;Z++)for(let J=0;J<E;J++)(Z||J!==b(E/2))&&A.box("#ffd77a",(J-(E-1)/2)*p/E,Z*1.55+.42,_/2+.05,.44,.78,.05);let O=new dt(A.geo(),new ni({vertexColors:!0}));S.add(O),Bd.push(O)};[[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([r,c,l,f,p,_])=>{let M=be(0,0,0);ge(M,S=>Pe(S,r,3.72,c,l,f,p,_)),i(r,3.72,c,l,f,p,_)}),ge(X,r=>{r.in(40.2,3.72,41.4),r.box("#b9aa92",0,-1,0,4.8,1,3.2),da(r,4.8,3.2,1.8,"#e6d9c2","#9c7450",c=>{c.box("#3b6ea5",-1.4,0,-1,1.6,.45,.7),c.box("#3b6ea5",-1.4,.45,-1.28,1.6,.42,.16),c.box("#e8ecf0",1.9,0,-1.2,.75,1.45,.65),c.box("#8a5a36",.4,.5,-.1,1.1,.07,.7),c.box("#8a5a36",.4,0,-.1,.12,.5,.12),c.box("#b5322a",.65,.57,-.2,.36,.24,.12),ee(c,-.5,0,.3,.9,{k:"av",c:"#c0392b"}),ee(c,1.2,0,.3,-1.2,{c:"#6a4c93",lu:1}),ee(c,-1.5,.2,-.75,.2,{k:"giu",c:"#f2b134",s:.72}),c.a("cyl","#333",-.1,.78,.62,.05,.2,.05,d/2,0,-.8)}),r.in(0,1.8,-.1),it(r,4.8,3.2,0,"#a3492f"),r.out(),r.out();for(let c of[36.6,43.9])r.cyl("#2d3b45",c,3.7,43.4,.06,2.6)})}let x1=[36.6,43.9].map(i=>{let r=new dt($.sph,new ni({color:"#ffe9a8"}));return r.position.set(i,6.45,43.4),r.scale.setScalar(.26),X.add(r),r}),ko=new dt(new As(.55,1.7,20,1,!0),new ni({color:"#fff0b8",transparent:!0,opacity:0,side:Ii,depthWrite:!1,blending:Ps}));ko.position.set(40.85,4.45,42.35),ko.rotation.set(0,0,d/2+.15),X.add(ko),ge(X,i=>{Pe(i,-2,3.72,49.8,0,9,4,2,{m:"#f0c98a",p:"#33698f",t:"#a3492f"}),i.box("#f5ead6",-2,3.72,52.1,2.2,2.1,.5),i.box("#3a5a74",-2,3.72,52.3,1.5,1.7,.2),i.in(3.4,3.72,56.2),i.cyl("#9aa3ab",0,0,0,.06,2.4),i.out();for(let c=0;c<5;c++)i.box("#fff",-6.8+c*.5,3.72+.01,54.8,.4,.02,.4);i.box("#d9a441",-7.2,3.72,53.6,.1,1.4,1.4),i.box("#d9a441",-6,3.72+1.35,53.6,2.5,.08,.1),kt(i,4.4,3.72,56,-1.2,"av")}),bi("SCUOLA",3,.62,-2,6.55,51.98,0,"#33698f"),bi(["PUNTO DI","RACCOLTA"],1.7,1,3.4,6,56.27,0,"#0a8a43");let kd=[];for(let i=0;i<12;i++)kd.push({...Et(r=>ee(r,0,0,0,0,{k:"cam",lu:i%2,s:i?.74:1.02,c:i?void 0:"#33698f"})),k:i*.055,f:i?[.4+(i-1)%4*.72,54.9+b((i-1)/4)*.72]:[2.6,54.4]});let us={div:1,c:"#c6d62f",g:"#c6d62f",e:"#c6d62f",gu:"#22272d",s:1.08,pe:"#9fb6c8"};ge(X,i=>{i.in(55,3.75+.75,-19.6,.35,1.15,-1.35),Fs(i,"#2b6fd1"),i.a("cyl","#d9dfe4",-.6,1.1,0,.6,2.3,.6,0,0,d/2),i.a("sph","#d9dfe4",-1.75,1.1,0,.25,.6,.6),i.box("#ff8a1a",-1,.75,.62,.6,.4,.03),i.box("#111",-1,.94,.64,.6,.03,.03),i.out(),i.cyl("#b9c46a",53.4,3.75-.06,-17.8,1.5,.06),ee(i,50.9,3.75,-15.9,2.4,{...us,k:"naso",ma:or}),ee(i,50.3,3.75,-15.3,2.4,{...us,k:"naso"}),ee(i,54.7,3.75,-15.4,d+.35,{...us,k:"naso",ma:or}),ee(i,53.1,3.75,-18.35,.9,{...us,k:"spa",ma:(c,l,f,p)=>{c.a("cyl","#8a5a36",l-.1,f-.12,p+.1,.02,.9,.02,.8),c.box("#33302c",l-.1,f-.5,p+.38,.26,.02,.3)}}),ee(i,49.2,3.75,-14.4,.9,{...mi,k:"tel"});for(let c=0;c<6;c++){let l=48.6+c*1.5,f=-13.6-(c===0?1.2:0);i.cyl("#ddd",l,3.75,f,.05,.9)}i.box("#d3202a",52.3,3.75+.75,-13.6,7.6,.1,.03),i.box("#fff",52.3,3.75+.62,-13.6,7.6,.1,.03),Un(c=>Nn(c,"vf"),47.6,3.75,-15.6,.7),Pe(i,59.2,K(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:"#e9c98f"})});let Vd=rr([51.25,4.7,-16.25],[53.6,4.9,-18.6],.5,90,.75,.24),Gd=rr([54.55,4.7,-15.85],[53.9,5,-18.3],.5,70,.7,.24);_o([[48.6,4.3,-15.2],[49.2,3.82,-15],[50,4.1,-15.1],[50.85,4.65,-15.85]]),_o([[48.6,4.3,-15],[50.5,3.82,-14.6],[53,3.82,-14.7],[54.3,4,-14.9],[54.65,4.65,-15.35]]),ei("sostanze",3.75,[[49.4,-16.4,2,d*.7],[51,-17.4],[52.1,-18.2,4,1,"gin"],[51,-17.2]],{...us,k:"por",cas:"#f2b134"},0,.8,{gin:(i,r)=>{ee(i,0,0,0,0,{...us,k:"gin"}),i.box("#f2b134",-.4,0,.1,.3,.24,.3)}}),ei("sostanze",3.75,[[49.6,-14.7,2,1.2],[55.6,-14.6],[56.4,-16.6,3,d,"gin"],[55.7,-14.5]],{...us,k:"por",cas:"#e8ecf0"},5,.8,{gin:i=>ee(i,0,0,0,0,{...us,k:"gin"})});let Nu=new ke(B?80:120,0,i=>{i.x=53.4+x(-.8,.8),i.z=-18+x(-.8,.8),i.y=4,i.m=i.l=x(3,6),i.s=1.2,i.q=x(.6,1.3),i.r=.74,i.g=.8,i.b=.34},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.55*i.q*(1-c),i.x+=r*1.5*i.q*c*1.6,i.z-=r*.9*i.q*c,i.s=1.4+c*4.4,i.a=.4*w(0,.1,c)*(1-c)});ge(X,i=>{Pe(i,-40.6,3.72,38.6,.5,3.6,2.8,1,{m:"#c0563b",t:"#7b4a34"});for(let c=0;c<9;c++){let l=2.2+c*.42;i.cyl("#8a5a36",-37+a(l)*4.4,3.72,42+n(l)*4.4,.07,.9);let f=l+.21;if(c<8)for(let p of[.35,.7])i.box("#a5713f",-37+a(f)*4.32,3.72+p,42+n(f)*4.32,1.85,.08,.05,-f-d/2)}i.in(-34.4,3.72,40.2,-.2),i.box("#8b949c",0,.3,0,2.7,.08,1.4),i.box("#d8c274",0,.38,0,2.5,.05,1.2),i.box("#f4f6f8",0,.38,-.66,2.7,1.9,.06),i.box("#f4f6f8",1.32,.38,0,.06,1.9,1.36),i.box("#f4f6f8",0,.38,.66,2.7,.62,.06),i.box("#1f5fbf",0,.6,.695,2.7,.2,.02),i.box("#1f5fbf",0,.6,-.695,2.7,.2,.02);for(let c of[-1.32,0,1.32])i.box("#dfe3e8",c,1,.66,.07,1.28,.07);i.box("#f4f6f8",0,2.24,-.2,2.8,.07,1),i.box("#dfe3e8",0,2.24,.66,2.7,.07,.07),cn(i,[-.4,.4],.66,.26),i.box("#666",1.75,.35,0,.9,.1,.12),i.out(),Un(ha,-31.5,3.72,39.65,-.2),i.cyl("#c0392b",-38.6,3.72,44.4,.2,.1),i.box("#d8c274",-39.6,3.72,43.6,.9,.6,.6)});let v1=Et(i=>Dt(i,0,0,0,0,.92,"#8a5530","cav")),_1=Et(i=>kt(i,0,0,0,0,"cam",{e:0})),y1=Et(i=>Dt(i,0,0,0,0,1.05,"#d9b382")),b1=Et(i=>kt(i,0,0,0,0,"cam",{lu:1,e:0})),Vo=Et(i=>Dt(i,0,0,0,0,.72,"#e07f2e")),Uu=be(-34.4-1.34*a(.2),3.72+.34,40.2-1.34*n(.2));Uu.rotation.order="YXZ",ge(Uu,i=>{i.box("#b98d6c",-.75,0,0,1.5,.06,1.2);for(let r=0;r<6;r++)i.box("#8a5a36",-.2-r*.24,.06,0,.05,.03,1.15)});let Fu=be(-32.7,3.72,44.1);Fu.rotation.y=.12,ge(Fu,i=>{let r="#f4f6f8";i.box("#8b949c",-.3,.28,0,2.3,.1,1),i.box(r,-.3,.38,-.48,2.3,1,.05),i.box(r,-1.42,.38,0,.05,1,1),i.box(r,-.3,1.36,0,2.35,.07,1.04),i.box(r,.6,.38,.48,.5,1,.05),i.box(r,-1.28,.38,.48,.3,1,.05),i.box(r,.84,.38,0,.05,1,1),i.box("#dfe3e8",-1.55,.42,.56,.6,.92,.05),i.box(r,1.12,.24,0,.62,.62,1.02),i.a("box",r,1,1.03,0,.5,.62,.98,0,0,-.42),i.a("box","#26313e",1.13,1.02,0,.38,.42,.86,0,0,-.42),i.box("#26313e",.72,.86,0,.36,.36,1.04),i.box("#c4242b",-.3,.24,.515,2.3,.09,.02),i.box("#fff6cf",1.44,.42,.32,.03,.14,.18),i.box("#fff6cf",1.44,.42,-.32,.03,.14,.18),cn(i,[-.85,.95],.47,.24),i.box("#8b949c",-.4,.1,.72,1.1,.06,.42)}),xi(Fu,Ji("trasa",1.7,.2,(i,r)=>di(i,"TRASPORTO ANIMALI",r/2,.1,.17,"#1c2b52",1.6)),-.35,1.395,.53);let en=be(-35.9,3.72,44.9);ge(en,i=>{let r="#9fb6c8";i.box(r,0,0,0,.6,.05,.42),i.box(r,0,.05,-.19,.6,.36,.04),i.box(r,-.28,.05,0,.04,.36,.42),i.box(r,0,.4,0,.62,.05,.44);for(let c=0;c<6;c++)i.box("#5b7183",-.24+c*.1,.05,.19,.025,.36,.025);i.box("#5b7183",0,.45,0,.26,.05,.06)});let Hd=be(.29,.05,-.19,en);ge(Hd,i=>{for(let r=0;r<5;r++)i.box("#5b7183",0,0,.02+r*.09,.025,.35,.025);i.box("#5b7183",0,.16,.2,.03,.03,.4)});let Wd={c:"#3b8f5a",g:"#34435e",pe:"#f0c9a4",h:"#6b4426",lu:1,s:.85},Go=Et(i=>ee(i,0,0,0,0,{...Wd,k:"por"})),Ho=be(0,-60,0);ge(Ho,i=>ee(i,0,0,0,0,{...Wd,k:"gin"}));let Wo=be(48,3.8,-2.4);ge(Wo,i=>{i.box("#1a1d22",0,.2,0,3.1,6,.34),i.box("#3a3f46",0,.14,0,3.22,.14,.42),i.box("#3a3f46",0,6.12,0,3.22,.14,.42)});let ly=bi("12:00",2.8,5.6,0,3.2,.18,0,"#16324f","#9fc3e6",Wo,1),qd=(()=>{let i=document.createElement("canvas");i.width=560,i.height=700;let r=i.getContext("2d");r.fillStyle="#fff",r.beginPath(),r.roundRect(0,0,560,700,40),r.fill(),r.fillStyle="#c44a00",r.beginPath(),r.roundRect(0,0,560,130,[40,40,0,0]),r.fill(),r.fillStyle="#fff",r.font='700 66px "Montserrat",Arial',r.textAlign="center",r.fillText("IT-alert",280,88),r.fillStyle="#14253d",r.font='700 52px "Montserrat",Arial',r.fillText("MESSAGGIO",280,225),r.fillText("DI ESEMPIO",280,285),r.font='400 42px "Montserrat",Arial',["Leggi tutto il testo","e segui le indicazioni","delle autorità.","Avvisa chi ti è vicino."].forEach((f,p)=>r.fillText(f,280,380+p*62));let c=new jn(i);c.colorSpace=Mi,c.anisotropy=8;let l=new dt(new rn(2.6,3.25),new ni({map:c,transparent:!0}));return l.position.set(0,3.1,.21),Wo.add(l),l})();ge(X,i=>{i.cyl("#d5d9dd",48,3.5,-1,4.3,.26),[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([c,l,f,p],_)=>{ee(i,c,3.72,l,f,{k:"av",lu:p,s:_===1?.8:1}),i.box("#111",c+n(f)*.36,3.72+.62,l+a(f)*.36,.1,.18,.03,f)}),ee(i,48.2,3.72,1.9,.4,{c:"#d9d4c7",h:"#d8d8d8"})});let M1=[0,1,2].map(()=>{let i=new dt(new ta(1,.02,8,48),new ni({color:"#ffffff",transparent:!0}));return i.position.set(48,7,-2.5),X.add(i),i});ge(X,i=>{i.cyl("#c9b79a",-20,3.5,52,4.4,.25),i.in(-19.3,3.72+.17,52.34,d/2).in(0,0,0,0,1,-d/2),ee(i,0,0,0,0,{c:"#2e86ab",g:"#34435e",fermo:1}),i.out().out(),i.in(-16.9,3.72,50.2,-.35),i.box("#e8ecf0",0,0,0,.6,2.3,.4),i.box("#0a8a43",0,1.15,.2,.52,.9,.06),i.box("#0a8a43",0,2.3,0,.9,.55,.3),i.out(),i.in(-23,3.72,50,.4),i.box("#8a5a36",0,.28,0,1.5,.08,.42),i.box("#8a5a36",0,.46,-.2,1.5,.28,.06),i.out(),ee(i,-21.9,3.72,51.1,.9,{k:"tel",c:"#6a4c93",lu:1}),i.box("#6fc3ee",-22.4,3.72,52.9,.16,.16,.3)}),bi("DAE",.8,.42,-16.85,6.28,50.38,-.35,"#0a8a43");let Xd=be(-20,3.72,51.72);ge(Xd,i=>{let r="#c0392b",c="#f0c9a4";i.a("cap","#34435e",-.11,.12,-.1,.08,.12,.08,d/2),i.a("cap","#34435e",.11,.12,-.1,.08,.12,.08,d/2)});let Yd=be(0,.2,0,Xd);ge(Yd,i=>{let r="#f0c9a4",c="#c0392b";i.a("cyl",c,0,.24,.09,.17,.5,.12,.35);for(let l of[-1,1])i.a("cap",c,l*.11,.32,.42,.05,.1,.05,1.15,l*-.35);i.a("sph",r,0,.17,.62,.08,.07,.08),i.a("sph",r,0,.62,.24,.135,.15,.135),i.a("sph","#3a2a20",0,.68,.2,.148,.115,.145)});let Zd=Et(i=>{ee(i,0,0,0,0,{k:"cam",c:"#f2b134"}),i.box("#0a8a43",.3,.38,.12,.34,.28,.16),i.box("#fff",.3,.49,.21,.16,.05,.01),i.box("#fff",.3,.435,.21,.05,.16,.01)}),Ou=be(-19.2,3.72,53);Ou.rotation.y=-2.5,ge(Ou,i=>{ee(i,0,0,0,0,{k:"gin",c:"#f2b134",pe:We[1],h:V[0]}),i.box("#0a8a43",-.45,0,.15,.34,.16,.28),i.box("#fff",-.45,.161,.15,.14,.01,.04),i.box("#fff",-.45,.161,.15,.04,.01,.14)}),ge(X,i=>{for(let[c,l,f]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){i.in(c,K(c,l)-.05,l,c,1.35*f),i.cyl("#6b4a30",0,0,0,.12,.8);for(let p=0;p<5;p++)i.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][p],0,.95+p*.46,0,.86-p*.15,.85,.86-p*.15,0,p,0,.16);i.out()}ee(i,-50.7,8.02,-28.6,.9,{k:"sal",c:"#ff5a1f",h:"#8c8c8c"}),i.a("cyl","#6b4a30",-49.6,8.02+.14,-29.9,.16,1.5,.16,0,.4,d/2),i.cyl("#b98a52",-50,8.02,-28,.18,.16)});let Jd=[];for(let i=0;i<5;i++){let r=Et(f=>kt(f,0,0,0,0,"cam",{e:"#ffffff"})),c=r.g,l=new dt(new As(.5,2,16,1,!0),new ni({color:"#fff3c0",transparent:!0,opacity:.13,side:Ii,depthWrite:!1,blending:Ps}));l.position.set(.2,.65,1.35),l.rotation.x=-d/2-.12,c.add(l),Jd.push(r)}let S1=Et(i=>Dt(i,0,0,0,0,1.1,"#5a3a24")),zu=be(-48,12.4,-27);ge(zu,i=>{i.box("#2b2f38",0,0,0,.5,.18,.4);for(let r of[-1,1])for(let c of[-1,1])i.box("#444",r*.35,.08,c*.35,.5,.05,.06,r*c*-.78),i.cyl("#c9ced3",r*.52,.16,c*.52,.3,.02);i.a("sph","#ff7a1a",0,-.06,.1,.1,.1,.1)});let $d=new dt(new As(1.6,4.3,24,1,!0),new ni({color:"#dff0ff",transparent:!0,opacity:.09,side:Ii,depthWrite:!1,blending:Ps}));$d.position.y=-2.2,zu.add($d),ge(X,i=>{i.in(-26.4,7.02,-40.2),i.box("#b9aa92",0,-1.4,0,7.4,1.4,4.2),i.in(-1.9,0,0),da(i,3.6,4.2,2.3,"#dfe7ee","#8b98a5",c=>{c.box("#5d6a77",0,.7,-1.2,2.8,.1,.9);for(let l of[-1.2,1.2])c.box("#5d6a77",l,0,-1.2,.1,.7,.7);for(let l of[-.9,0,.9])c.box("#1b2733",l,.8,-1.45,.7,.5,.06),c.box(l?"#7ec8f0":"#8cd19a",l,.84,-1.41,.62,.42,.02);c.box("#222",-1.15,.8,-1,.4,.2,.3),c.box("#222",.55,.8,-.95,.4,.2,.3),c.box("#3d7f4d",0,1.45,-2,2.2,.65,.04),kt(c,-.6,0,-.4,d,"av"),kt(c,.6,0,-.4,d,"tel")}),i.out(),i.in(1.8,0,0),i.box("#e9eef3",0,0,-2,3.8,2.3,.12),i.box("#e9eef3",1.84,0,0,.12,2.3,4.2),i.box("#aab4be",0,-.1,0,3.8,.1,4.2),i.box("#e9eef3",0,1.85,2.04,3.8,.45,.12),i.box("#ff7a1a",0,1.72,2.08,3.7,.14,.14),i.out(),i.box("#c9d2da",0,2.3,0,7.8,.22,4.6),i.box("#1746a2",0,2.5,2.1,7.8,.6,.2),i.box("#1746a2",0,2.5,-2.1,7.8,.6,.2);for(let c of[-3.8,3.8])i.box("#1746a2",c,2.5,0,.2,.6,4.4);for(let c=0;c<7;c++)i.cyl("#c0392b",-2.6,2.5+c*1.1,-1,.07-.004*c,.55),i.cyl("#fff",-2.6,3.05+c*1.1,-1,.07-.004*c,.55);for(let c of[7.4,8.6])i.box("#ddd",-2.6,c,-1,1.4,.05,.05),i.box("#ddd",-2.6,c,-1,.05,.05,1.4);i.out(),kt(i,-29.8,7.02,-36.6,.7,"sal"),i.box("#8a5a36",-29,7.02,-35.2,1.1,.5,.5),i.box("#d3202a",-29.2,7.02+.5,-35.2,.4,.2,.3),kt(i,-29,7.02,-35.9,0,"spa")}),bi("MISERICORDIA",5.6,.5,-26.4,9.82,-37.9,0,"#1746a2");let T1=ha(be(-24.6,7.06,-40)),A1=Nn(be(-20.6,7.02,-39.5),"pc"),w1=[[-28.4,-37,-25.3,-38.4,"por","#d3202a"],[-27.4,-36.6,-24,-38.2,"cam"],[-28,-36,-21.6,-38.6,"por","#f2b134"],[-26.6,-35.8,-20,-38.1,"cam"]].map(([i,r,c,l,f,p],_)=>Object.assign(Et(M=>kt(M,0,0,0,0,f,{cas:p,e:"#ffffff"})),{x:i,z:r,a:c,c:l,i:_}));ei("sede",7.02,[[-23.2,-37.2,2,d],[-22.6,-36],[-29,-34.6,2,-.4],[-23.6,-35]],{...Ot,k:"por",cas:"#8b949c",e:0},3,1);let E1=[0,1,2].map(()=>{let i=new dt(new ta(1,.03,8,40),new ni({color:"#ffffff",transparent:!0}));return i.position.set(-29,15.9,-41.2),X.add(i),i}),Kd=new ke(46,1,i=>{i.x=15.2+x(-.8,.8),i.z=48.2+x(-.4,.6),i.y=5.6+x(0,.5),i.m=i.l=x(.35,.8),i.s=x(.5,1),i.r=1,i.b=.05,i.a=.6},(i,r)=>{i.y+=r*1.5;let c=i.l/i.m;i.a=.65*c,i.g=.12+.42*c,i.s*=1-r*.8}),Qd=new ke(70,0,i=>{let r=ct[14].q>.5;i.u=!r&&x()<.5?1:0,i.x=15.2+x(-.8,.8),i.z=49.4+x(-.6,.9),i.y=6.3,i.m=i.l=x(2,4),i.s=.8;let c=x(.18,.38);i.r=i.g=i.b=c},(i,r)=>{let c=1-i.l/i.m;i.u?(i.x+=r*1.3,i.y=u(7,i.y+r*.25),i.z+=r*.35,i.s=.8+c*1.5):(i.z+=r*1.1,i.y+=r*(c>.35?1.9:.25),i.s=.9+c*2.8),i.a=.42*w(0,.12,c)*(1-c)}),jd=0,ep=[];{let i=new ui({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#9fc3dd",emissiveIntensity:.25});for(let r=0;r<7;r++){let c=be(0,x(-20,-7),0);for(let l=0;l<6;l++){let f=new dt($.sph,i);f.position.set(x(-5,5),x(-.6,1),x(-2,2)),f.scale.set(x(2,4),x(1.1,2),x(1.6,2.6)),c.add(f)}c.userData=[r/7*e,x(76,92)],ep.push(c)}}let Bu={calore:["#f1cd88",3.7,"#ffe09a",.6],siccita:["#ecd09a",3.3,"#ffe6b0",.55],"incendio-casa":["#a7b0ba",1.9,"#f0ece6",.5],blackout:["#22335a",.4,"#9db4e8",.2],sostanze:["#c3cba6",2.3,"#f2f0d2",.5],dispersi:["#40557e",.75,"#a9bfe8",.3],x:["#8fc4e6",3.1,"#fff0d6",.55],allerta:["#8fc4e6",3,"#fff0d6",.55],temporale:["#6d8296",1.1,"#c9d8ea",.4],alluvione:["#9db8c9",2.5,"#eef2f4",.6],frana:["#9db3bd",2.1,"#f0e8da",.5],incendio:["#d9a57c",2.4,"#ffc58a",.45],neve:["#c3d7e8",2.2,"#f3f6ff",.65],ricovero:["#f0c49a",2.8,"#ffd6a0",.5],attesa:["#a9d3ec",3.1,"#fff0d6",.55]},R1=[["#8fc4e6",3.1],["#a9c3cf",2.4],["#9aa9b5",1.7],["#77889a",1.2]],li=null,He=null,kn=U,ga=0,wi=1,Ei=1,tp=0,Rt={x:0,y:2,z:0,r:150,t:.35,p:1.07},Ye={x:0,y:1,z:0,r:150,t:.35,p:1.07},Hs=0,ku=1;try{let i=localStorage.getItem("citta-lim");Hs=i===null?matchMedia("(pointer:coarse)").matches&&innerWidth>=1500?1:0:+i}catch(i){}let fr=()=>wi<=760&&!(Ei<=520&&wi>=600);addEventListener("resize",qo);let P1=i=>/^(https|\/)/.test(i)?i:Pm+i;s("leggi").onclick=()=>{np(s("leggi").getAttribute("aria-expanded")==="true"),He&&(Ye.r=He.cam[0]*fs(He)),s("corpo").scrollTop=0};let Vu=()=>{Hu(),document.body.classList.add("avvio"),s("avvio").hidden=!1,s("aTit").focus({preventScroll:!0})};s("bMenu").onclick=()=>{let i=li;if(i&&i.sq&&!i.finita)return $u();i&&Zo(),tn(),Ni(null,0),Vu()};let Gu=()=>{s("avvio").hidden=!0,document.body.classList.remove("avvio")},Hu=()=>{let i=document.querySelector(".guida");i&&i.classList.remove("guida")},D1=["Verde","Gialla","Arancione","Rossa"],N1=["Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.","Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.","Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.","Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni."],Xo=[["Ingresso","La guardiania registra chi entra e chi esce. Mezzi e persone hanno passaggi separati.",-21.6,5,41,10,.12,1.12],["Segreteria","Qui ti registri all’arrivo e segnali medicine, allergie e altri bisogni.",-17.2,4.9,39.4,9,.1,1.1],["Infermeria","I soccorritori della Misericordia assistono chi si è fatto male o non sta bene.",-19.1,4.8,33.2,8.5,.1,1.08],["Bagni e docce","Stanno lontani dalla cucina e si puliscono più volte al giorno. Un bagno è accessibile a chi usa la carrozzina.",-25,4.8,33.4,9.5,.1,1.12],["Cucina e mensa","I volontari cucinano e servono i pasti. Si fa la fila e si mangia insieme.",-12.4,4.8,34,10.5,.05,1.06],["Tende","Ogni famiglia ha i suoi letti e le coperte per dormire.",-18,4.8,30,10.5,.05,1.02],["Area gioco","I bambini giocano con un volontario: anche questo aiuta a stare meglio.",-11.6,4.8,39.8,8.5,.1,1.05]];s("azione").addEventListener("click",i=>{let r=i.target.closest("button");if(r){if(r.closest("#viag")){i.stopPropagation(),jo();return}Je.s===1&&!(He&&Mn[He.id])?(Je.dopo=0,jo()):Je.id&&!Je.s&&Bi[Je.id].prima&&Qo()}},!0);let pr=i=>Ni(F[((He?He.k-1:-1)+i+ct.length)%ct.length]),Ws=s("voce"),hs=0,mr=0,ap=innerWidth<=760?"Visita":"Visita guidata";s("bTour").textContent=ap,Ws.onended=()=>{si.voce(0),s("ascolta").textContent="Ascolta",hs&&(mr=setTimeout(qu,2200))},s("ascolta").onclick=()=>{Ws.paused?rp():(tn(),Wu())},s("bTour").onclick=()=>{if(hs){tn(),Wu();return}hs=1,s("bTour").setAttribute("aria-pressed",!0),s("bTour").textContent=innerWidth<=760?"Ferma":"Ferma visita",He=null,qu()};let Xu=i=>(...r)=>{tn(),i(...r)};s("prec").onclick=Xu(()=>pr(-1)),s("succ").onclick=Xu(()=>pr(1)),s("chiudi").onclick=s("bCasa").onclick=Xu(()=>Ni(null));let op=()=>{si.ferma(kn?1:0),s("bPausa").textContent=kn?"Riprendi":"Pausa",s("bPausa").setAttribute("aria-pressed",kn)};s("bPausa").onclick=()=>{kn=!kn,op()},op();for(let i of["spilli","gruppi"])s(i).onclick=r=>{let c=r.target.closest("button");c&&(s("eChiudi").click(),tn(),Ni(ct[c.dataset.n]))};{let i=s("pSuoni"),r=s("bSuoni"),c=()=>{for(let p of i.querySelectorAll("[data-s]"))p.setAttribute("aria-checked",si.on[p.dataset.s]);let f=si.on.musica||si.on.effetti;r.classList.toggle("muto",!f),r.setAttribute("aria-label",f?"Suoni accesi: scegli musica ed effetti":"Suoni spenti: scegli musica ed effetti")},l=f=>{i.hidden=!f,r.setAttribute("aria-expanded",f)};r.onclick=()=>l(i.hidden),i.onclick=f=>{let p=f.target.closest("[data-s]");p&&(si.scegli(p.dataset.s,!si.on[p.dataset.s]),c())},document.addEventListener("pointerdown",f=>{!i.hidden&&!s("mossa").contains(f.target)&&l(!1)}),i.onkeydown=r.onkeydown=f=>{f.key==="Escape"&&!i.hidden&&(l(!1),r.focus(),f.stopPropagation())},c()}document.addEventListener("click",i=>{let r=i.target.closest("button");r&&!r.closest(".risp,#azione,#mossa")&&si.tocco()}),s("bLim").onclick=()=>{Hs=Hs?0:1;try{localStorage.setItem("citta-lim",Hs)}catch(i){}qo()};let F1=document.documentElement;document.fullscreenEnabled||(s("bPieno").hidden=!0),s("bPieno").onclick=()=>{let i=document.fullscreenElement?document.exitFullscreen():F1.requestFullscreen();i&&i.catch&&i.catch(()=>{s("bPieno").hidden=!0})},document.addEventListener("fullscreenchange",()=>s("bPieno").textContent=document.fullscreenElement?"Esci da schermo intero":"Schermo intero");{let i=0,r={sx:()=>Ye.t-=.045,dx:()=>Ye.t+=.045,piu:()=>_a(.975),meno:()=>_a(1.026)},c=()=>{clearInterval(i),i=0};for(let l of s("mossa").querySelectorAll("[data-m]"))l.onpointerdown=()=>{c(),r[l.dataset.m](),i=setInterval(r[l.dataset.m],30)},l.onpointerup=l.onpointerleave=l.onpointercancel=c,l.oncontextmenu=f=>f.preventDefault(),l.onclick=f=>{if(f.detail===0)for(let p=0;p<5;p++)r[l.dataset.m]()};addEventListener("blur",c)}let cp=i=>{i=[...i];for(let r=i.length-1;r>0;r--){let c=b(Math.random()*(r+1));[i[r],i[c]]=[i[c],i[r]]}return i},ds=[["Rossa","#b3221b","#fff"],["Blu","#0b3a75","#fff"],["Verde","#11733a","#fff"],["Gialla","#ffd21f","#14253d"]],xa={s:2,d:3,t:0},qs=i=>`<span class="sq" style="background:${ds[i][1]};color:${ds[i][2]}">${ds[i][0]}</span>`,O1=i=>i===1?"1 punto":i+" punti",Yu=0,va=()=>{clearInterval(Yu),Yu=0},Yo=i=>{let r=i?xa.s*xa.d:10;li={l:cp(ry).slice(0,r),i:0,p:0,e:[],sq:i?Array(xa.s).fill(0):null,t:i?xa.t:0},lp()},Ku=()=>{let i=li;s("gTab").innerHTML=i.sq.map((r,c)=>`<li class="${!i.finita&&c===i.chi?"ora":""}" style="--c:${ds[c][1]};--k:${ds[c][2]}"><span>${ds[c][0]}</span><b>${r}</b></li>`).join("")},k1=i=>i.length?`<h3>Da ripassare</h3><ul class="lista rip">${i.map(r=>`<li><button type="button" data-n="${r.n}">${r.k}. ${r.t}</button></li>`).join("")}</ul>`:"",hp=()=>{s("gOpz").hidden=s("gSquadre").hidden=!1,s("gSolo").hidden=s("gApri").hidden=!0,s("gTit").textContent="Sfida a squadre"};s("bGioca").onclick=Ju,s("aSquadre").onclick=()=>{Ju(),hp()},s("aGioca").onclick=()=>{Ju(),Yo(0)},s("aEsplora").onclick=L1,s("gChiudi").onclick=$u,s("gioco").onclick=i=>{var f,p;let r=i.target.closest("button"),c=li;if(!r||!c)return;let l=r.dataset;if(l.k)fp(+l.k);else if(l.c){xa[l.c]=+l.v;for(let _ of r.parentNode.children)_.setAttribute("aria-pressed",_===r)}else if(l.n){let _=ct[l.n];Zo(),Ni(_)}else(p=(f={gApri:hp,gSolo:()=>Yo(0),gSquadre:()=>Yo(1),gAvanti:()=>{c.i<c.l.length-1?(c.i++,lp()):V1()},gAncora:()=>Yo(c.sq?1:0),gFine:()=>{Zo(),Vu()},gResta:B1,gStop:()=>{va(),s("gPunti").textContent="",r.remove(),s("gTit").focus({preventScroll:!0})}})[r.id])==null||p.call(f)};let ps=s("scena"),nn=new Map,gr=0,Qu=0,ju=0;ps.onpointerdown=i=>{ps.setPointerCapture(i.pointerId),nn.set(i.pointerId,[i.clientX,i.clientY]),ju=0,gr=0},ps.onpointermove=i=>{let r=nn.get(i.pointerId);if(!r)return;let c=i.clientX-r[0],l=i.clientY-r[1];if(ju+=o(c)+o(l),r[0]=i.clientX,r[1]=i.clientY,nn.size>1){let[f,p]=[...nn.values()],_=m(f[0]-p[0],f[1]-p[1]);gr&&_a(gr/_),gr=_,pp(c/2,l/2)}else i.buttons&2||i.shiftKey?pp(c,l):(Ye.t-=c*.0055,Ye.p=v(Ye.p-l*.0045,.25,1.5))};let dp=i=>{nn.delete(i.pointerId),gr=0};ps.onpointerup=i=>{if(dp(i),ju<8&&!nn.size){let r=performance.now();r-Qu<340?(G1(i),Qu=0):Qu=r}},ps.onpointercancel=dp,ps.oncontextmenu=i=>i.preventDefault(),ps.addEventListener("wheel",i=>{i.preventDefault(),_a(y(v(i.deltaY,-90,90)*.0016))},{passive:!1});let _a=i=>Ye.r=v(Ye.r*i,8,370);addEventListener("keydown",i=>{if(s("elenco").open||i.ctrlKey||i.metaKey||i.altKey||i.target.tagName==="INPUT")return;let r=i.key;if(li){r==="Escape"?$u():r==="PageDown"&&s("gAvanti")&&(i.preventDefault(),s("gAvanti").click());return}if(r==="PageDown"||r==="PageUp"){i.preventDefault(),tn(),pr(r==="PageDown"?1:-1);return}if(r==="Escape"&&He)tn(),Ni(null);else if(r==="n"||r==="N")tn(),pr(1);else if(r==="p"||r==="P")tn(),pr(-1);else if(document.activeElement===ps){if(r==="ArrowLeft")Ye.t-=.18;else if(r==="ArrowRight")Ye.t+=.18;else if(r==="ArrowUp")Ye.p=v(Ye.p-.1,.25,1.5);else if(r==="ArrowDown")Ye.p=v(Ye.p+.1,.25,1.5);else if(r==="+"||r==="=")_a(.86);else if(r==="-")_a(1.16);else return;i.preventDefault()}});let mp=()=>{let i=ct.find(r=>"#"+r.h===location.hash);i&&i!==He&&Ni(i,0)};addEventListener("hashchange",mp);let ef=new gt,tf=new gt,gp=0,Jo=0,nf=0,H1={neve:1,112:1,sede:1},W1={c:"#1b2233",g:"#1b2233",st:"#d3202a",b:"#1b2233",bf:"#d3202a",pe:"#e0b48c",h:"#222",div:1},q1={c:"#24406e",g:"#8fa3bd",st:"#dfe3e8",b:"#24406e",bf:"#dfe3e8",pe:"#d9a07a",h:"#222",div:1},X1={c:"#22345c",g:"#22345c",v:"#e8e23a",st:"#f4f6f8",b:"#ffffff",bf:"#22345c",pe:"#e0b48c",h:"#3a2a20",div:1},Y1={c:"#7c858d",g:"#5b646d",st:"#ffd21f",b:"#5b646d",bf:"#ffd21f",pe:"#e0b48c",h:"#222",div:1},Z1={c:"#6b7350",g:"#5f6647",e:"#5b6344",pe:"#d9a07a",h:"#222",div:1},sf={c:"#d3202a",g:"#d3202a",st:"#f4f6f8",v:"#f4f6f8",pe:"#e0b48c",h:"#3a2a20",div:1},J1={c:"#1f5fbf",g:"#4c4a48",v:"#ff7a1a",pe:"#f0c9a4",h:"#6b4426",div:1},oi=(i,r)=>({c:Me[i%Me.length],pe:We[i%4],h:V[i%5],lu:i%2,g:["#34435e","#4c4a48","#6a5641"][i%3],...r}),uy=(i,r,c)=>Ji("b"+i,1.5,.3,(l,f,p)=>{c(l,f,p)}),$o=(i,r,c)=>l=>{ge(l,p=>yi(p,0,0,0,0,r));let f=Ji("m"+i,1.6,.3,c);return xi(l,f,0,.34,.428),xi(l,f,0,.34,-.428,d),as(l,-.1,.87,0,.18,.62),l},$1=(i,r,c,l=.17)=>(f,p,_)=>{f.fillStyle=i,f.fillRect(0,.03,p,_-.06),di(f,r,p/2,_/2,l,c,p*.86)},xp=(i,r,c,l,f,p=1)=>_=>{ge(_,S=>Us(S,r,c));let M=Ji("f"+i,1.7,.34,(S,A,E)=>di(S,l,A/2,E/2,.24,f,A*.94));return xi(_,M,-.3,1.02,.512),xi(_,M,-.3,1.02,-.512,d),p&&as(_,.45,1.42,0,.24,.86),_},K1=(i,r,c,l)=>f=>{ge(f,_=>{_.box(r,0,.3,0,2.1,.46,.94),_.box(r,-.3,.76,0,1.45,.42,.9),_.box("#26313e",-.3,.82,0,1.48,.26,.8),_.box("#26313e",-.3,.82,0,1.25,.26,.92),_.box("#f4f6f8",-.3,1.18,0,1.5,.05,.92),_.box("#1b1c1f",1.07,.26,0,.08,.16,.94);for(let M of[-1,1])_.box("#fff6cf",1.055,.5,M*.33,.04,.15,.18);cn(_,[-.68,.68],.42,.26)});let p=Ji("u"+i,1.9,.26,(_,M,S)=>di(_,c,M/2,S/2,.19,l,M*.94));return xi(f,p,0,.56,.478),xi(f,p,0,.56,-.478,d),as(f,.1,1.24,0,.18,.7),f},ya={pc:i=>Nn(i,"pc"),jeep:ha,acqua:Jh,vvf:i=>Nn(i,"vf"),mis:vu,cc:$o("cc","#1a2340",(i,r,c)=>{i.fillStyle="#d3202a",i.fillRect(0,.22,r,.05),di(i,"CARABINIERI",r/2,.12,.18,"#fff",r*.8)}),ps:$o("ps","#3f8fd0",(i,r,c)=>{i.fillStyle="#fff",i.fillRect(0,.03,r,.22),di(i,"POLIZIA",r/2,.145,.2,"#1b4f8a",r*.7)}),pl:$o("pl","#f4f6f8",$1("#1c3f7a","POLIZIA LOCALE","#fff")),gdf:$o("gdf","#6b757e",(i,r,c)=>{i.fillStyle="#ffd21f",i.fillRect(0,.23,r,.05),di(i,"GUARDIA DI FINANZA",r/2,.12,.16,"#fff",r*.9)}),cri:xp("cri","#f7f8fa","#d3202a","CROCE ROSSA","#d3202a"),ingv:xp("ingv","#f4f6f8","#1f5fbf","INGV","#1f5fbf",0),sa:K1("sa","#c8202a","SOCCORSO ALPINO","#fff"),ei:i=>{ge(i,c=>{Fs(c,"#5c6645"),c.box("#4c5539",-.5,.46,0,2.1,.5,1.02),c.box("#727b58",-.5,.96,0,2.1,.62,1)});let r=Ji("ei",1.5,.3,(c,l,f)=>di(c,"ESERCITO",l/2,f/2,.22,"#fff",l*.8));return xi(i,r,-.5,1.28,.512),xi(i,r,-.5,1.28,-.512,d),i}},Q1={pc:"Protezione Civile",jeep:"Protezione Civile",acqua:"Protezione Civile",vvf:"Vigili del fuoco",mis:"Misericordia",cc:"Carabinieri",ps:"Polizia di Stato",pl:"Polizia locale",gdf:"Guardia di finanza",cri:"Croce Rossa",ingv:"INGV",sa:"Soccorso alpino",ei:"Esercito"},af={pc:Ot,jeep:Ot,acqua:Ot,vvf:mi,mis:fi,cc:W1,ps:q1,pl:X1,gdf:Y1,cri:sf,ingv:J1,sa:ks,ei:Z1},rf=new rn(1.15,.76,10,1);rf.translate(.575,0,0);let vp=i=>{let r=document.createElement("canvas");r.width=192,r.height=128,i(r.getContext("2d"));let c=new jn(r);return c.colorSpace=Mi,new ui({map:c,side:Ii,roughness:.8})},j1=vp(i=>["#0a8a43","#ffffff","#d3202a"].forEach((r,c)=>{i.fillStyle=r,i.fillRect(c*64,0,64,128)})),eg=vp(i=>{i.fillStyle="#003399",i.fillRect(0,0,192,128),i.fillStyle="#ffcc00";for(let r=0;r<12;r++){let c=r*d/6,l=96+n(c)*42,f=64-a(c)*42;i.beginPath();for(let p=0;p<10;p++){let _=p%2?3.4:8.6,M=p*d/5;i[p?"lineTo":"moveTo"](l+n(M)*_,f-a(M)*_)}i.fill()}}),xr=(i,r,c,l,f=3.6,p=0)=>[-1,1].forEach((_,M)=>{let S=i+_*l*a(p),A=c-_*l*n(p);ge(X,O=>{O.cyl("#dfe3e8",S,r,A,.045,f),O.a("sph","#d8b04a",S,r+f,A,.08,.08,.08),O.cyl("#b9aa92",S,r-.3,A,.2,.42)});let E=new dt(rf,M?eg:j1);E.position.set(S+.04,r+f-.45,A),E.rotation.y=p,E.castShadow=!0,X.add(E)});xr(0,7,1.9,5.1,4.6),xr(-25,7,-34.9,4.4,3.6),xr(3.7,3.72,52.7,.75,4);let bn=[],Xs=[];for(let i of ua){let r=-1,c=(p,_)=>{if(m(p,_)>91)return r=-1;let M=bn.push([p,_])-1;Xs.push([]),r>=0&&(Xs[r].push(M),Xs[M].push(r)),r=M},l=(p,_,M)=>{let S=h(2,Math.ceil((m(_[0]-p[0],_[1]-p[1])+m(M[0]-_[0],M[1]-_[1]))/1.5));for(let A=1;A<=S;A++){let E=A/S,O=1-E;c(O*O*p[0]+2*O*E*_[0]+E*E*M[0],O*O*p[1]+2*O*E*_[1]+E*E*M[1])}},f=i[0];c(f[0],f[1]);for(let p=1;p<i.length;p++){let _=i[p+1],M=_?[(i[p][0]+_[0])/2,(i[p][1]+_[1])/2]:i[p];_?l(f,i[p],M):l(f,[(f[0]+M[0])/2,(f[1]+M[1])/2],M),f=M}}bn.forEach((i,r)=>bn.forEach((c,l)=>{l>r&&m(i[0]-c[0],i[1]-c[1])<2.3&&!Xs[r].includes(l)&&(Xs[r].push(l),Xs[l].push(r))}));let _p=(i,r)=>{let c=1e9,l=0;return bn.forEach((f,p)=>{let _=m(f[0]-i,f[1]-r);_<c&&(c=_,l=p)}),l},tg=(i,r)=>{let c=_p(...i),l=_p(...r),f=bn.map(()=>1e9),p=[],_=new Set([c]);for(f[c]=0;_.size;){let S=-1;for(let A of _)(S<0||f[A]<f[S])&&(S=A);if(_.delete(S),S===l)break;for(let A of Xs[S]){let E=f[S]+m(bn[S][0]-bn[A][0],bn[S][1]-bn[A][1]);E<f[A]&&(f[A]=E,p[A]=S,_.add(A))}}let M=[r];if(f[l]<1e9)for(let S=l;S!==void 0;S=p[S])M.unshift(bn[S]);return M.unshift(i),M},of=i=>i.slice(1).reduce((r,c,l)=>r+m(c[0]-i[l][0],c[1]-i[l][1]),0),Vn=(i,r,c,l,f,p,_=r.L||(r.L=of(r)))=>{let[M,S]=$t(r,c),A=$t(r,h(0,c-.8/_)),E=$t(r,u(1,c+.8/_)),O=E[0]-A[0],Z=E[1]-A[1],J=l===void 0?K(M,S)+.04:l,Y=m(O,Z)>.01?Math.atan2(-Z,O):i.rotation.y;return p!==void 0&&c>=1&&(Y=p),i.position.set(M,J,S),i.rotation.y=f>0&&c>0?hi(i.rotation.y,Y,u(1,f*8)):Y,[M,J,S]},ig=[["cc","CARABINIERI",-69,39.2,"#ead9b4","#1a2340"],["ps","POLIZIA DI STATO",-65,39.2,"#dfe6ef","#24569c"],["pl","POLIZIA LOCALE",-61,39.2,"#f3efe6","#1c3f7a"],["gdf","GUARDIA DI FINANZA",-57,39.2,"#e6e2d4","#4d5861"],["ei","ESERCITO",-53,39.2,"#d8d5bd","#4c5539"],["vvf","VIGILI DEL FUOCO",-69,47,"#e9c1a6","#c4242b"],["mis","MISERICORDIA DI ARICCIA",-65,47,"#f4f6f8","#003f85"],["cri","CROCE ROSSA",-61,47,"#fbfbfb","#d3202a"],["sa","SOCCORSO ALPINO",-57,47,"#eee3cf","#c8202a"],["ingv","INGV",-53,47,"#e4ebf3","#1f5fbf"]],yp={pc:[-21.6,-36.4,0],jeep:[-21.4,-34.6,0],acqua:[-21.8,-38,0]},Ko=[];ig.forEach(([i,r,c,l,f,p],_)=>{ge(X,A=>{if(Pe(A,c,3.72,l,0,3.3,2.8,2,{m:f,p:"#5b646d",t:"#a3492f",piatto:_%3===1}),i==="vvf"||i==="mis"||i==="cri"){A.box(i==="vvf"?"#c4242b":"#dfe3e8",c+.62,3.72,l+1.42,1.5,1.4,.1);for(let E=1;E<4;E++)A.box("#8b949c",c+.62,3.72+E*.34,l+1.475,1.5,.03,.02)}}),bi(r,3.1,.34,c,3.72+1.62,l+1.53,0,p),xr(c,3.72+3.1,l+1.32,1.35,1.5),yp[i]=[c+.3,l+2.9,0];let S=be(c+.3,3.72,l+2.9);ya[i](S),Ko.push({k:i,g:S,x:c,z:l,w:Et(A=>ee(A,0,0,0,0,{...af[i],div:0,k:"cam"})),w2:Et(A=>ee(A,0,0,0,0,{...af[i],div:0,k:"cam",lu:_%2}))})});let Bi={alluvione:{m:[["vvf",30.6,1.8,d/2],["pl",27.8,-2.6,.4,"av"],["jeep",24.4,-4.6,0,"ind"]]},frana:{m:[["vvf",22.6,-17.2,0,"ind"],["cc",30.4,-17.2,d,"av"],["pc",19.4,-17.4,0,"tel"]]},terremoto:{m:[["vvf",10.4,-11.6,-1.9,"spa"],["mis",10.2,-3.6,-.3,"man"],["ingv",22.8,-2.6,2.8,"gin"],["cc",9.6,-7.6,-1.6,"av"]]},incendio:{m:[["pc",-22.4,-9.6,1.2],["jeep",-20.6,-5.4,2.2],["cc",-20.6,-1.8,1.6,"tel"]]},neve:{prima:1,m:[["ps",9.8,-23.2,2.6,"av"]]},112:{prima:1,m:[["pl",8.6,42.6,d,"av"],["cc",-4.6,40.6,.1,"tel"]]},attesa:{m:[["cri",30.2,37.4,d/2,"man"],["jeep",29.8,40.4,2.7,"ind"]]},coc:{m:[["jeep",-4.7,5.1,-2.2],["mis",4.9,5.6,-1.1],["cc",7.2,2.9,-.9,"tel"],["pl",-6.8,2.6,-2.2,"av"]]},ricovero:{prima:1,m:[["pc",-14.7,39.7,d/2],["ei",-25.6,42.2,.4,"por"],["cri",-22.6,44.8,.1,"man"]]},calore:{m:[["mis",-42.6,30.8,d-.2,"man"]]},siccita:{m:[["acqua",-51.5,-1,.35]]},"incendio-casa":{m:[["vvf",21.5,53.6,2.75],["mis",15.6,46.9,0,"man"],["ps",17.6,44.6,.2,"av"]]},gas:{prima:1,m:[["vvf",46.8,14.6,1.6,"tel"]]},scuola:{prima:1,m:[["vvf",2.6,46.9,.3,"ind"],["pl",-2.4,44.9,.1,"av"]]},sostanze:{m:[["vvf",47.6,-15.6,.7],["cc",44.6,-20.6,2.6,"av"],["mis",43.6,-17.6,1.2,"tel"]]},animali:{prima:1,m:[["jeep",-31.5,39.65,-.2]]},defibrillatore:{m:[["mis",-16.4,46.6,-1.9,"man"]]},dispersi:{prima:1,m:[["sa",-41.6,-28.4,d,"ind"],["vvf",-39.4,-30.6,d,"tel"],["cc",-37.4,-29.8,d,"av"]]},elicottero:{m:[["sa",-26.6,-58.6,2.4,"tel"],["mis",-32.4,-59.4,1.2],["gdf",-24.6,-56.2,1.2,"ind"]]},ospedale:{m:[["vvf",66.6,-1.6,0],["cc",63.6,-5.4,1.5,"av"],["pc",70,1.6,0,"ind"]]},incidente:{m:[["vvf",5.6,75.9,0],["mis",2,72.9,0],["ps",18.4,75.8,d,"av"],["cri",-1.2,73,0,"man"],["pc",14.6,69.4,d,"ind"]]},ordigno:{m:[["cc",-68.4,14.2,2.8,"av"],["pl",-71.4,20.6,0,"ind"],["ei",-77.4,14.2,0],["jeep",-70.8,17.6,0]]},grotta:{m:[["sa",49.2,-46.6,.3],["mis",52.2,-45,.3],["cc",46.6,-42.6,1,"tel"]]},treno:{m:[["vvf",46.1,16.8,d/2],["ps",44.3,14.4,d,"av"]]}};for(let i in xe){let r=xe[i].mesh(X);(qe[i]||(qe[i]=[])).push(r)}for(let i in Zi){let r=Zi[i],c=0;r.l.forEach(([l,,f],p)=>{Object.values(Bi).some(_=>_.m.some(M=>m(M[1]-l,M[2]-f)<2.4))&&(ve.position.set(0,-90,0),ve.scale.setScalar(.001),ve.updateMatrix(),r.m.setMatrixAt(p,ve.matrix),c=1)}),c&&(r.m.instanceMatrix.needsUpdate=!0)}let fy=[];{let i={};for(let r in Bi)Bi[r].m.forEach(c=>{let l=(qe[r]||[]).find(f=>f.mezzo&&m(f.position.x-c[1],f.position.z-c[2])<1.6);c.fisso=l})}let cf={},ng=(i,r,c)=>cf[i+r]||(cf[i+r]=(()=>{let l=be(0,-60,0);ya[c[0]](l);let f=c[4]?[0,1].map(M=>{let S={...af[c[0]],div:0,pe:We[(r+M)%4],h:V[(r*2+M)%5],lu:M&&r%2},A=Et(E=>ee(E,0,0,0,0,{...S,k:"cam"}));return A.f=be(0,-60,0),ge(A.f,E=>ee(E,0,0,0,0,{...S,k:M?["tel","ind","av"][r%3]:c[4]})),A}):[],p=yp[c[0]],_=tg([p[0],p[1]],[c[1],c[2]]);return{g:l,e:f,P:_,L:of(_)}})()),Je={id:0,s:0,t:0},lf=(i,r)=>{for(let c of qe[i]||[])c.visible=r},jo=()=>{if(Je.s!==1)return;Je.s=2,Je.t=99;let i=He;Bi[Je.id].m.forEach((c,l)=>{let f=Je.f[l];Vn(f.g,f.P,1,void 0,0,c[3]),c.fisso&&(f.g.visible=!1)}),lf(Je.id,!0);let r=s("viag");r&&(r.hidden=!0),i&&!nn.size&&hr(i),Je.a=0,Je.dopo&&Je.dopo()},Zt=(i,r,c)=>{let l=Et(f=>ee(f,0,0,0,0,{...i,div:0,k:"cam"}));return l.f=0,r&&(l.f=be(0,-60,0),ge(l.f,f=>ee(f,0,0,0,0,{...i,div:0,k:r,...c}))),l},ec=(i,r)=>{let[c,l]=$t(i.map(M=>[M[0],M[M.length-1]]),r);if(i[0].length<3)return[c,,l];let f=0,p=i.slice(1).map((M,S)=>{let A=m(M[0]-i[S][0],M[2]-i[S][2]);return f+=A,A}),_=v(r)*f;for(let M=0;M<p.length;M++){if(_<=p[M]||M===p.length-1)return[c,g(i[M][1],i[M+1][1],p[M]?v(_/p[M]):1),l];_-=p[M]}},ki=(i,r,c,l,f=0,p=3.75,_=1)=>{let M=ec(r,c),S=M[1]===void 0?typeof p=="function"?p(M[0],M[2]):p:M[1],A=i.f&&(c>=1||c<=0&&i.pos0);return ot(i,M[0],S,M[2],l,f),i.g.visible=!!_&&!A,i.f&&(i.f.visible=!!_&&!!A,i.f.position.set(M[0],S,M[2]),i.f.rotation.y=f),[M[0],S,M[2]]},ba=(i,r="#9fc3e6")=>{let c=be(0,-60,0);return ge(c,l=>{l.box("#c9ced3",0,.42,0,.5,.05,1.35),l.box("#f4f6f8",0,.47,0,.46,.07,1.3);for(let f of[-.2,.2])for(let p of[-.5,.5])l.cyl("#8b949c",f,.06,p,.02,.38),l.a("cyl","#222",f,.05,p,.05,.04,.05,0,0,d/2);l.in(0,.62,.62,0,.92,-d/2),ee(l,0,0,0,0,{...i,fermo:1,k:""}),l.out(),l.box(r,0,.55,.18,.5,.2,.86)}),c},ms=(i,r,c,l,f,p,_=.95)=>{let M=c.L3||(c.L3=of(c.map(ae=>[ae[0],ae[ae.length-1]]))),S=ec(c,l),A=ec(c,u(1,l+.7/M)),E=ec(c,h(0,l-.7/M)),O=A[0]-E[0],Z=A[2]-E[2],J=m(O,Z)>.01?Math.atan2(O,Z):i.rotation.y,Y=S[1]===void 0?3.75:S[1];i.position.set(S[0],Y,S[2]),i.rotation.y=f>0?hi(i.rotation.y,J,u(1,f*7)):J,i.visible=!!p;let le=i.rotation.y;ot(r,S[0]-n(le)*_,Y,S[2]-a(le)*_,f,le),r.g.visible=!!p,r.f&&(r.f.visible=!1)},ff=i=>{let r=be(0,-60,0);return ge(r,c=>{ee(c,0,.06,0,0,{...i,k:"sed"}),c.box("#22272d",0,.28,0,.38,.05,.38),c.box("#22272d",0,.3,-.18,.38,.42,.05);for(let l of[-1,1])c.a("cyl","#33302c",l*.25,.25,-.03,.25,.04,.25,0,0,d/2),c.a("cyl","#c9ced3",l*.25,.25,-.03,.2,.05,.2,0,0,d/2)}),r},Mn={},Ma=(i,r,c,l,f,p={})=>Mn[i]={id:i,n:0,q:0,dur:r,S:c,T:l,f,k:-1,sporco:1,...p},rg=i=>{let r=Mn[i];r.n=1,r.q=0,r.k=-1,r.viaggio=0},Ci=i=>(i=v(i),i*i*(3-2*i)),pt=(i,r,c)=>v((i-r)/(c-r)),hf=18.02;ge(X,i=>{for(let[r,c,l]of[[-47.6,-67.2,.9],[-44.6,-67.1,.7],[-47.9,-64.6,.8],[-43.4,-65.6,.6]])i.a("ico","#8d8478",r,K(r,c)+.1,c,l,l*.7,l,0,r,0,.5);for(let r=0;r<13;r++){if(r===4||r===5||r===6)continue;let c=.5+r*.16,l=1.7+r*.52,f=-46+n(c)*l,p=-66+a(c)*l;i.box("#cbb389",f,K(f,p)-.08,p,.75,.14,.75,c)}for(let r=0;r<9;r++){let c=1.3+T(r,2)*.3,l=4+T(r,5)*2,f=-46+n(c)*l,p=-66+a(c)*l;i.a("ico","#77695a",f,K(f,p)+.1,p,.3,.24,.3,0,r,0,.5)}i.cyl("#c9ced3",-29,5.36,-62,2.3,.09),i.cyl("#ffffff",-29,5.37,-62,2.05,.09),i.cyl("#5b6067",-29,5.38,-62,1.9,.09);for(let r of[-.55,.55])i.box("#fff",-29+r,5.48,-62,.24,.02,1.6);i.box("#fff",-29,5.48,-62,1,.02,.24)});let Sa=be(-29,6.42,-62);ge(Sa,i=>{i.a("sph","#f4f6f8",0,0,0,1.05,.64,.62),i.a("sph","#26313e",.52,.08,0,.62,.46,.52),i.a("cyl","#d3202a",-1.55,.12,0,.13,2.1,.13,0,0,d/2),i.box("#d3202a",-2.5,.1,0,.42,.74,.07),i.box("#26313e",-.15,-.2,.6,.62,.6,.06),i.box("#8b949c",.1,.52,.62,.14,.12,.34);for(let r of[-.4,.4])i.box("#444",0,-.9,r,1.7,.05,.05),i.cyl("#444",.3,-.9,r,.03,.55),i.cyl("#444",-.3,-.9,r,.03,.55);i.cyl("#444",0,.58,0,.06,.3),ee(i,.45,-.55,.18,d/2,{c:"#d3202a",e:"#f4f6f8",k:"sed",s:.8})});{let i=Ji("elis",1.5,.24,(r,c,l)=>di(r,"ELISOCCORSO",c/2,l/2,.2,"#d3202a",c*.92));for(let r of[1,-1])xi(Sa,i,-1.45,.13,.137*r,r>0?0:d)}let bp=be(0,.92,0,Sa);ge(bp,i=>{i.box("#333",0,0,0,5,.03,.17),i.box("#333",0,0,0,.17,.03,5)});let tc=new dt($.cyl,new ui({color:"#222"}));X.add(tc);let ic=be(0,-60,0);ge(ic,i=>ee(i,0,0,0,0,{...ks,k:"man"}));let cg=[oi(1,{c:"#2e86ab",z:"#e8590c"}),oi(2,{c:"#f2b134",z:"#3b8f5a",lu:1})].map((i,r)=>{let c=l=>{let f=be(0,-60,0);return ge(f,p=>ee(p,0,0,0,0,{...i,k:l})),f};return{y:c(r?"sed":"su"),a:c("por"),g:Zt(i)}}),lg=[Zt(fi,"man"),Zt({...fi,lu:1},"gin")],nc=be(0,-60,0);ge(nc,i=>{ee(i,0,0,0,0,{...oi(1,{c:"#2e86ab"}),k:"sed"}),i.box("#f2c94c",0,.42,-.08,.52,.42,.34),ee(i,.8,0,.1,0,{...oi(2,{c:"#f2b134",lu:1}),k:"sed"}),i.box("#f2c94c",.8,.42,.02,.52,.42,.34),i.box("#8a5a36",.4,0,-.02,1.6,.22,.4)}),Ma("elicottero",34,[.1,.24,.4,.5,.76],["Due escursionisti sono in cima. Una frana ha portato via il sentiero e non riescono più a scendere.","Hanno chiamato il 112. Restano fermi in un punto sicuro. Uno solo alza le braccia a forma di Y: vuol dire «Sì, ci serve aiuto».","L’elicottero arriva: stanno fermi, lontani dal bordo, con cappelli e zaini tenuti stretti.","Il tecnico del soccorso alpino scende con il verricello e li aggancia all’imbracatura.","Salgono a bordo uno alla volta.","A valle li controllano i soccorritori: coperta, qualcosa di caldo e via, al sicuro."],(i,r,c,l,f)=>{bp.rotation.y=r*(i>.2&&i<.93||Je.s===1?25:0);let p=[-29,6.42,-62],_=[-38,19,-56],M=[-45.6,25.6,-65.6],S=Ci(pt(i,.2,.4)),A=Ci(pt(i,.76,.93)),E=S<1?[g(g(p[0],_[0],S),g(_[0],M[0],S),S),g(g(p[1],24,S),g(24,M[1],S),S),g(g(p[2],_[2],S),g(_[2],M[2],S),S)]:M;A>0&&(E=[g(M[0],p[0],A),g(M[1],p[1],A*A),g(M[2],p[2],A)]),f||(E=p);let O=i>.2&&i<.93;Sa.position.set(E[0]+(O?n(r*1.3)*.07:0),E[1]+(O?n(r*1.9)*.08:0),E[2]),Sa.rotation.y=A>0?hi(2.9,-.2+e,v(A*3)):g(-.3,2.9-0,S)*1,Sa.rotation.z=O?-.06*(S<1?1:A>0?-1:0):0;let Z=[[.42,.48,1,0],[.51,.57,0,1],[.59,.64,1,0],[.67,.73,0,1]],J=0,Y=-1;i>.42&&i<.735&&(J=i<.48?pt(i,.42,.48):i<.51?1:i<.57?1-pt(i,.51,.57):i<.59?0:i<.64?pt(i,.59,.64):i<.67?1:1-pt(i,.67,.73),i>.505&&i<.57&&(Y=0),i>.665&&(Y=1));let le=g(E[1]-.5,hf,Ci(J)),ae=E[0]+.1,_e=E[2]+.75,$e=i>.42&&i<.735&&l;ic.visible=$e,ic.position.set(ae,le,_e),ic.rotation.y=2.6,tc.visible=$e,tc.position.set(ae,(le+1+E[1]+.5)/2,_e),tc.scale.set(.02,h(.05,E[1]+.5-le-1),.02);let It=[[-46.5,-65.5],[-45.3,-66.6]];cg.forEach((Xe,nt)=>{let ri=i>[.57,.73][nt],Ut=Y===nt,vi=i>[.48,.64][nt]&&!Ut&&!ri,yr=pt(i,[.48,.64][nt],[.505,.665][nt]);Xe.y.visible=!!l&&!ri&&!Ut&&!vi||!l,Xe.y.position.set(It[nt][0],hf+0,It[nt][1]),Xe.y.rotation.y=nt?.6:.4,Xe.g.g.visible=vi&&!!l;let br=g(It[nt][0],ae-.3,yr),Og=g(It[nt][1],_e+.35,yr);ot(Xe.g,br,hf,Og,c,1),Xe.a.visible=Ut,Xe.a.position.set(ae-.05,le,_e+.32),Xe.a.rotation.y=d+2.6-d*.1});let Kt=i>.94||f&&i>=1;nc.visible=Kt&&!!l,nc.position.set(-31.3,5.42,-59.6),nc.rotation.y=.5,lg.forEach((Xe,nt)=>ki(Xe,nt?[[-32,-58.6],[-31.6,-58.6]]:[[-32.6,-59],[-32.2,-59.5]],pt(i,.9,.95),c,nt?1.9:1.2,5.42,l&&i>.2))},{arr:.2,cam:{2:{x:-45,y:20.5,z:-65,r:17,t:.45,p:1.2},3:{x:-45,y:21,z:-65,r:15,t:.35,p:1.22},5:{x:-30,y:6.6,z:-61,r:13,t:.35,p:1.04}}});let Ie=73,Ne=-9,ht=3.72,Gt=1.8;ge(X,i=>{i.box("#b9aa92",Ie,ht-1,Ne,11.4,1,3.9);for(let c=0;c<3;c++){let l=ht+c*Gt;i.box("#d9dee3",Ie,l-.1,Ne,11.2,.1,3.6),i.box(["#f3f6f8","#e6f0ea","#e8edf6"][c],Ie,l,Ne-1.74,11.2,Gt-.1,.12);for(let f of[-5.55,5.55])i.box("#f4f6f8",Ie+f,l,Ne,.12,Gt-.1,3.6);i.box("#f4f6f8",Ie,l+Gt-.24,Ne+1.78,11.2,.16,.08),i.box("#cfd8e0",Ie,l,Ne-1.1,.1,Gt-.1,1.2),i.box("#cfd8e0",Ie,l,Ne+1.25,.1,Gt-.1,1.05),i.box("#c4242b",Ie,l+1.35,Ne+.1,.12,.12,1.2);for(let f=0;f<7;f++)i.box("#7ec8f0",Ie-4.8+f*1.6,l+.7,Ne-1.665,.7,.6,.03)}i.box("#cfd6dc",Ie,ht+3*Gt-.1,Ne,11.4,.16,3.8);for(let c of[1,-1])i.box("#f4f6f8",Ie,ht+3*Gt+.05,Ne+c*1.86,11.4,.3,.1);for(let c of[-2.5,3])i.box("#aab3bb",Ie+c,ht+3*Gt+.05,Ne-.4,1.1,.5,.9);i.box("#d3202a",Ie-2.8,ht+1.62,Ne+2.9,4,.12,2.2);for(let c of[-4.6,-1])i.cyl("#c9ced3",Ie+c,ht,Ne+3.8,.06,1.62);let r=(c,l,f)=>{i.box("#c9ced3",c,l+.26,f,.62,.06,1.35),i.box("#f4f6f8",c,l+.32,f,.58,.08,1.3),i.box("#c9ced3",c,l,f-.68,.62,.62,.05)};r(Ie+4.6,ht+Gt,Ne-.8),r(Ie-1.3,ht+Gt,Ne-.8),i.in(Ie-1.3,ht+Gt+.5,Ne-.2,0,.92,-d/2),ee(i,0,0,0,0,{...oi(3),fermo:1,k:""}),i.out(),i.box("#9fc3e6",Ie-1.3,ht+Gt+.42,Ne-.42,.6,.2,.8),i.box("#8fb0c4",Ie+2.6,ht,Ne-.6,2.2,.75,.5),ee(i,Ie+2.6,ht,Ne-1.1,0,{c:"#f4f6f8",g:"#f4f6f8",pe:We[0],h:V[1],lu:1,k:"av"});for(let c=0;c<4;c++)i.box("#3b6ea5",Ie+1.1+c*.7,ht+.24,Ne+.9,.5,.06,.45);ee(i,Ie+1.1,ht,Ne+.9,0,oi(4,{k:"sed"})),ee(i,Ie+2.5,ht,Ne+.9,0,oi(6,{k:"sed",h:"#e2e2e2"}));for(let c of[-4.4,-3.2])i.cyl("#c9ced3",Ie+c,ht+2*Gt,Ne-1.3,.02,1.2);i.box("#8b949c",Ie+3.4,ht+2*Gt,Ne-1.2,.8,.7,.5),i.box("#7fd6a0",Ie+3.4,ht+2*Gt+.72,Ne-1.05,.5,.34,.04);for(let c=0;c<2;c++)for(let l=0;l<9;l++){let f=c?1:-1;i.box("#8b949c",Ie+(c?6.1+l*.28:8.35-l*.28)+0*f,ht+c*Gt+(c?1-l/9:(1-(8-l)/9)*1)*Gt-Gt/9,Ne+(c?.3:1.15),.32,.06,.8)}for(let c of[5.9,8.7])for(let l of[-.15,1.6])i.cyl("#6b757e",Ie+c,ht,Ne+l,.05,3.8);i.box("#8b949c",Ie+8.6,ht+Gt-.06,Ne+.72,.7,.06,1.7),i.box("#8b949c",Ie+5.9,ht+2*Gt-.06,Ne+.3,.6,.06,.8),i.cyl("#ffffff",Ie+7,ht-.02,Ne+10.6,2.1,.06),i.cyl("#5b6067",Ie+7,ht-.01,Ne+10.6,1.9,.06);for(let c of[-.5,.5])i.box("#fff",Ie+7+c,ht+.06,Ne+10.6,.24,.02,1.5);i.box("#fff",Ie+7,ht+.06,Ne+10.6,.9,.02,.24)}),bi("OSPEDALE",4.6,.62,Ie,ht+3*Gt+.62,Ne+1.95,0,"#0b6b34"),bi("PRONTO SOCCORSO",3.8,.36,Ie-2.8,ht+1.68+.12,Ne+4.02,0,"#d3202a"),xr(Ie,ht,Ne+3.2,1.6,3.8),bi(["PUNTO DI","RACCOLTA"],1.5,.95,Ie+1.6,ht+1.5,Ne+9.6,0,"#0a8a43"),ge(X,i=>{i.cyl("#9aa3ab",Ie+1.6,ht,Ne+9.55,.05,2)});let ug=[0,1,2].map(i=>{let r=be(Ie,ht+i*Gt,Ne-.5);return ge(r,c=>{c.box("#c4242b",0,0,.6,.07,1.34,1.16),c.box("#ffe08a",.05,.75,.95,.02,.3,.2)}),r}),Sn=[be(0,-60,0),be(0,-60,0)];ya.mis(Sn[0]),ya.cri(Sn[1]);let Mp={c:"#4fb3a5",g:"#4fb3a5",pe:We[1],h:V[0],cf:0},df={c:"#f4f6f8",g:"#f4f6f8",pe:We[0],h:V[1],lu:1},pf=[ba(oi(5,{c:"#c0392b"})),ba(oi(2),"#9fe0c2"),ba(oi(7),"#c9d6f0")],mf=[Zt(fi),Zt(df),Zt(Mp)],fg=[ff(oi(8,{h:"#e2e2e2"})),ff(oi(1))],hg=[Zt(df),Zt(Ot)],dg=Array.from({length:7},(i,r)=>({...Zt(oi(r+3)),i:r})),Sp=[Zt(Mp,"ind"),Zt(df,"tel")],pg=[Zt(mi),Zt(mi)],gf=new ke(B?40:70,0,i=>{i.x=Ie-4.6+x(-.5,.5),i.z=Ne+x(-1,1.6),i.y=ht+2*Gt+x(.3,1),i.m=i.l=x(1.6,3),i.s=x(.7,1.2),i.r=i.g=i.b=x(.25,.45),i.a0=x(.25,.4),i.a=0},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.8,i.z+=r*.7,i.s+=r*.9,i.a=i.a0*w(0,.12,c)*(1-c)}),sc=new dt($.sph,new ni({color:"#5a0008",toneMapped:!1}));sc.position.set(Ie+5.2,ht+3*Gt+.2,Ne+1.95),sc.scale.setScalar(.16),X.add(sc);let mg=[[Ie-5.2,Ne+5.4],[Ie-3.4,Ne+3.3],[Ie-3.2,Ne+.6],[Ie-1.6,Ne+.4]];Ma("ospedale",36,[.12,.3,.52,.78],["Suona l’allarme: c’è del fumo in un reparto. Il personale chiude le porte tagliafuoco e chiama i soccorsi.","Prima ci si sposta sullo stesso piano, oltre la porta tagliafuoco: i malati a letto vengono spinti nella zona sicura.","Chi cammina esce dalla scala di emergenza. Niente ascensori, niente corse.","Barelle e carrozzine escono con il personale e i volontari verso il punto di raccolta.","Si fa l’appello: ci sono tutti. Le ambulanze portano i malati in altri ospedali."],(i,r,c,l,f)=>{l?(Gn.position.set(Ie,ht+3.4,Ne+4.6),Gn.distance=15,Gn.intensity=34):Gn.intensity=0,sc.material.color.set(f&&(U||n(r*8)>0)?"#ff1030":"#5a0008");let p=f?Ci(pt(i,.02,.09)):0;ug.forEach((A,E)=>A.rotation.y=g(1.5,E===2&&i>.12&&i<.34?1.5:0,p)),gf.o.visible=!!l&&!!f,gf.o.visible&&gf.step(c,i<.8?1:.2);let _=r*.055%1,M=[[82,-16.5],[82,-8],[80.4,-4.2],[Ie-1,-3.6],[Ie-4.4,-3.6]],S=[[Ie-7,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]];if(!f)Vn(Sn[0],M,Ci(pt(_,0,.3)),3.76,c),Vn(Sn[1],S,Ci(pt(_,.3,.6)),3.76,c),Sn[0].visible=!0,Sn[1].visible=_<.6,ms(pf[0],mf[0],mg,pt(_,.4,.75),c,_>.36&&_<.96);else{let A=pt(i,.8,1);Vn(Sn[0],[[Ie-4.4,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]],Ci(pt(i,.86,1)),3.76,c),Vn(Sn[1],[[82,-16.5],[82,-8],[80.4,-4.2],[Ie+2,-3.6],[Ie-1.6,-3.6]],Ci(pt(i,.6,.76)),3.76,c),Sn[0].visible=!0,Sn[1].visible=i>.6,ms(pf[0],mf[0],[[Ie-1.6,Ne+.4],[Ie-3.2,Ne+.6],[Ie-3.2,Ne+4],[Ie-1.6,Ne+8.2]],pt(i,.54,.74),c,1)}[1,2].forEach(A=>{let E=ht+2*Gt,O=[Ie-(A===1?1.6:3.2),E,Ne-.5],Z=[O,[Ie-.6,E,Ne+.1],[Ie+1.2,E,Ne+.1],[Ie+(A===1?4:2.2),E,Ne-(A===1?.3:.5)]];ms(pf[A],mf[A],Z,f?pt(i,.12+(A-1)*.05,.27+(A-1)*.05):0,c,1)}),dg.forEach(A=>{let E=A.i,O=E%2?2:1,Z=ht+O*Gt,J=[[Ie+1.6+E%3*1.1,Z,Ne+.8-E%2*.7],[Ie+5.6,Z,Ne+(O===2?.3:.7)]],Y=O===2?[...J,[Ie+6,Z,Ne+.3],[Ie+8.5,ht+Gt,Ne+.3],[Ie+8.5,ht+Gt,Ne+1.15],[Ie+6,ht,Ne+1.15],[Ie+5.4,ht,Ne+4],[Ie+2.6+E%4*.75,ht,Ne+8.4+b(E/4)*.8]]:[...J,[Ie+8.5,ht+Gt,Ne+.7],[Ie+8.5,ht+Gt,Ne+1.15],[Ie+6,ht,Ne+1.15],[Ie+5.4,ht,Ne+4],[Ie+2.6+E%4*.75,ht,Ne+8.4+b(E/4)*.8]],le=f?pt(i,.3+E*.022,.56+E*.026):0;ki(A,Y,le,c,le>=1?d*.95:.2,ht)}),fg.forEach((A,E)=>ms(A,hg[E],[[Ie+(E?3.6:-.8),Ne+1.1],[Ie+(E?2:-1.6),Ne+2.8],[Ie+(E?1.8:-1.2),Ne+5],[Ie+(E?.4:-.6),Ne+8.4+E*.9]],f?pt(i,.5+E*.05,.72+E*.05):0,c,1,.55)),ki(Sp[0],[[Ie+4.4,Ne+4.4],[Ie+2.6,Ne+7.2]],f?pt(i,.3,.4):0,c,.4),ki(Sp[1],[[Ie+.6,Ne+4.4],[Ie+.5,Ne+7.4]],f?pt(i,.08,.16):0,c,.2,ht),pg.forEach((A,E)=>ki(A,[[67.2+E*.6,-2.6],[Ie-3.6,Ne+4.4],[Ie-3.4,Ne+.8+E*.5],[Ie-4.4+E*.6,Ne+.2]],pt(i,.2+E*.02,.34+E*.02),c,0,3.75,l&&f&&i>.17&&i<.9))},{arr:.16,cam:{1:{x:Ie,y:ht+3.2,z:Ne+2,r:17.5,t:.02,p:1.16},3:{x:Ie+1.5,y:ht+1.8,z:Ne+5,r:21,t:.15,p:1}}}),ge(X,i=>{for(let c of[72.75,78])for(let l=-14;l<34;l+=2){if(c<74&&l>21&&l<27)continue;let f=l<-6?(-6-l)*.42:(l>26,0);i.cyl("#9aa3ab",l,K(l,c-f)-.1,c-f,.05,.62),i.box("#c9ced3",l+1,K(l,c-f)+.32,c-f,2.05,.2,.06,l<-6?.4:0)}i.in(9.1,3.74,75.6,.55),yi(i,0,0,0,0,"#c0392b"),i.box("#8a1f18",.86,.2,0,.3,.3,.7,.3),i.out(),i.in(11,3.74,74.6,2.5),yi(i,0,0,0,0,"#3b6ea5"),i.box("#274c74",.86,.2,.1,.3,.28,.6,-.3),i.out(),i.in(13.6,3.74,76,.16),Us(i,"#e8e6df","#8b949c"),i.box("#e8e6df",.45,1.33,0,.24,.15,.86),i.out(),yi(i,16.2,3.74,74.2,d,"#d9d4c7");for(let c=0;c<26;c++)i.a("ico","#dfeaf2",8.4+T(c,1)*4.6,3.74+.03,74+T(c,4)*2.6,.07,.04,.07,0,c);i.a("tet","#ff2020",18.9,3.74+.02,73.6,.5,.5,.12);for(let c=0;c<2;c++){let l=3.2+c*3.3;i.box("#f4f6f8",l,3.74,68.3,3,.06,2.8),i.box("#1f5fbf",l,3.74,66.95,3,1.5,.08),i.box("#1f5fbf",l-1.5,3.74,68.3,.08,1.5,2.8),i.a("tet","#2b6fd1",l,3.74+1.5,68.3,3.2,.9,3),i.box("#f4f6f8",l,3.74+.3,67.9,.6,.06,1.4)}}),bi("POSTO MEDICO AVANZATO",4.6,.42,4.85,5.42,69.86,0,"#d3202a");let gg=[[10.3,78.9,"v","sed"],[11.6,79,"v","tel"],[8,73.7,"g","sed"],[12.4,73.6,"r",""]].map(([i,r,c,l],f)=>{let p=be(i,3.76,r);ge(p,M=>{l?ee(M,0,0,0,f<2?2.8:.3,{...oi(f+2),k:l}):(M.in(0,.16,.5,0,1,-d/2),ee(M,0,0,0,0,{...oi(f+2),fermo:1,k:""}),M.out(),M.box("#f2c94c",0,.12,.1,.5,.16,.8))});let _=new dt($.sph,new ni({color:{v:"#1fd05a",g:"#ffd21f",r:"#ff2038"}[c],toneMapped:!1}));return _.position.set(i,l?5.15:4.8,r),_.scale.setScalar(.17),X.add(_),{g:p,m:_,i:f}}),Tp=be(9.15,4,75.62);ge(Tp,i=>ee(i,0,0,0,d/2+.55,{...oi(9),k:"sed",s:.7}));let xg=(i,r,c,l)=>{i.box("#e8a317",r-.1,c-.08,l+.12,.14,.14,.42),i.a("con","#c9ced3",r-.1,c,l+.5,.07,.34,.07,d/2)},vg=[[8.2,76.6,2.2],[9.9,76.7,-2.6]].map(([i,r,c],l)=>({...Zt(mi,"spa",{ma:xg}),x:i,z:r,r:c,i:l})),_g=Zt(fi,"gin"),yg=[Zt({...sf},"man"),Zt({...fi,lu:1},"man")],bg=ba(oi(9)),Mg=Zt(fi),Sg=ba(oi(5),"#f2c94c"),Tg=Zt(sf),xf=be(0,-60,0);ya.mis(xf);let vf=new ke(B?30:50,1,i=>{i.x=9+x(-.2,.2),i.y=4.45,i.z=76.1,i.vx=x(-1.6,1.6),i.vy=x(.6,2.4),i.vz=x(0,1.8),i.m=i.l=x(.2,.5),i.s=.1,i.r=1,i.g=.75,i.b=.3,i.a=1},(i,r)=>{i.vy-=r*7,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r});Ma("incidente",36,[.1,.24,.42,.6,.8],["Tamponamento fra più mezzi. Chi non è ferito esce dal lato sicuro, passa oltre la barriera e chiama il 112.","Arrivano insieme: la Polizia ferma il traffico, i Vigili del fuoco mettono in sicurezza i mezzi.","I Vigili del fuoco tagliano le lamiere e liberano la persona incastrata.","Triage: un colore per ogni ferito. Rosso è il più urgente, poi giallo, poi verde.","Nel posto medico avanzato medici e soccorritori curano e preparano i feriti per il viaggio.","Le ambulanze portano i feriti in ospedali diversi, per non riempirne uno solo."],(i,r,c,l,f)=>{let p=f&&l,_=i>.44;Tp.visible=!p||i<.42,vg.forEach(M=>ki(M,[[6.4+M.i*.5,75],[7.4,76.9+M.i*.2],[M.x,M.z]],pt(i,.12+M.i*.02,.2+M.i*.02),c,M.r,3.76,p&&i>.1)),vf.o.visible=p&&i>.24&&i<.41,vf.o.visible&&vf.step(c,n(r*3)>-.2?1:0),gg.forEach(M=>{let S=i>.44+M.i*.035;M.m.visible=p&&S&&!(M.i===3&&i>.62),M.g.visible=!(p&&M.i===3&&i>.62)});{let M=[[2.6,73.8],[9.4,73.4],[9.9,76.6],[11.8,76.7],[8.2,73.2],[11.8,73.3]],S=pt(i,.36,.58);ki(_g,M,S,c,.4,3.76,p&&i>.1)}ms(bg,Mg,[[8.4,76.9],[6.6,74.2],[4.4,71.4],[3.4,69.3]],pt(i,.44,.6),c,p&&i>.42),ms(Sg,Tg,[[12.2,73.3],[9.6,72],[7.6,70.6],[6.6,69.3]],pt(i,.62,.74),c,p&&i>.6),yg.forEach((M,S)=>ki(M,[[1.4+S,72],[2.8+S*3.3,69]],pt(i,.14,.22),c,.6,3.76,p&&i>.1)),xf.visible=p&&i>.8,Vn(xf,[[2.4,71.8],[-2,72.8],[-14,72.4],[-34,66.5]],Ci(pt(i,.82,1)),void 0,c)},{arr:.1,cam:{2:{x:9.8,y:4.6,z:75.6,r:11.5,t:-.25,p:1},3:{x:10,y:4.6,z:75.2,r:14,t:.15,p:.95},4:{x:5,y:4.8,z:70,r:12.5,t:.1,p:1.02},5:{x:2,y:4.8,z:71.5,r:19,t:.1,p:.98}}}),ge(X,i=>{i.cyl("#6b4a2c",-74,3.72-.04,10,2.1,.08),i.cyl("#4f3620",-74,3.72-.02,10,1.5,.08);for(let c=0;c<16;c++){let l=c/16*e;l>1&&l<2.2||i.a("ico","#8a6238",-74+a(l)*2,3.72+.1,10+n(l)*2,.42,.32,.42,0,c,0,.4)}for(let c=0;c<3;c++)for(let l=0;l<9;l++){let f=2.6+l*.28+c*.12;i.box(l%2?"#cbb583":"#bfa873",-74+a(f)*2.9,3.72+c*.2,10+n(f)*2.9,.72,.2,.34,-f+d/2)}Pe(i,-66.4,3.72,8.6,-.3,3,2.8,2,{m:"#e9c98f"}),Pe(i,-81.4,3.72,5.6,.5,2.8,2.6,1,{m:"#d98f6a"}),Pe(i,-68,3.72,3.8,.1,2.8,2.6,2,{m:"#f0dcb4"}),i.in(-78.5,3.72,7.7,-.5),i.box("#22272d",0,0,-.5,1.9,.4,.4),i.box("#22272d",0,0,.5,1.9,.4,.4),i.box("#f2b134",0,.42,0,1.6,.6,1.1),i.box("#f2b134",.25,1,-.2,.8,.75,.6),i.box("#26313e",.3,1.1,-.2,.82,.5,.62),i.a("box","#f2b134",1.4,1.5,.25,1.9,.2,.22,0,0,.55),i.a("box","#f2b134",2.5,1.35,.25,1.5,.18,.18,0,0,-1),i.box("#5b646d",2.85,.42,.25,.5,.4,.6),i.out()});let ac=be(-74,3.74,10);ge(ac,i=>{i.a("cap","#6f7365",0,.24,0,.24,.42,.24,0,0,d/2),i.a("cyl","#5c6053",-.98,.24,0,.22,.3,.22,0,0,d/2);for(let r=0;r<4;r++)i.box("#5c6053",-1.05,.24-.02,0,.34,.03,.62,0,r*d/4);i.a("cyl","#b08d2a",.78,.24,0,.08,.16,.08,0,0,d/2)});let Ap=be(0,0,0);ge(Ap,i=>{let r=[[-69.6,12.9],[-70.6,15],[-73.4,15.9],[-76.6,15.2],[-78.6,12.8]];r.forEach(([c,l],f)=>{if(i.cyl("#ddd",c,3.72,l,.05,.95),f){let[p,_]=r[f-1],M=m(c-p,l-_),S=Math.atan2(-(l-_),c-p);for(let A=0;A<6;A++)i.box(A%2?"#fff":"#d3202a",g(p,c,(A+.5)/6),4.45,g(_,l,(A+.5)/6),M/6,.12,.03,S)}})});let Ag=Zt({c:"#ff7a1a",g:"#34435e",v:"#e8e23a",e:"#ffffff",pe:We[1],h:V[0]},"tel"),wg=Array.from({length:6},(i,r)=>({...Zt(oi(r,{s:r===3?.72:1})),i:r})),Eg=[Zt({...Ot},"av"),Zt({...Ot,lu:1},"ind")],Cg=ff(oi(4,{h:"#e2e2e2"})),wp=Zt(Ot),Rg=[[-73,11.1,d+.5],[-74.9,8.8,.5]].map(([i,r,c],l)=>({...Zt({c:"#55603f",g:"#55603f",e:"#4a5436",v:"#3f4a30",gu:"#33302c",pe:We[1],h:V[0],s:1.1},"gin"),x:i,z:r,r:c,i:l})),Ig=be(-62.8,3.76,22);ge(Ig,i=>{i.box("#1f5fbf",0,.28,0,4.4,.62,1.2),i.box("#26313e",0,.9,0,4.3,.56,1.18),i.box("#f4f6f8",0,1.46,0,4.4,.14,1.2);for(let r=0;r<6;r++)i.box("#1f5fbf",-2+r*.8,.9,0,.08,.56,1.22);i.box("#fff6cf",2.2,.45,.4,.04,.16,.2),i.box("#fff6cf",2.2,.45,-.4,.04,.16,.2),cn(i,[-1.4,1.4],.54,.28)});let vr=be(0,-60,0);ya.ei(vr);let _f=be(0,-60,0);ge(_f,i=>{i.box("#8a5a36",0,0,0,.6,.36,.42),i.a("cyl","#b08d2a",0,.42,0,.08,.2,.08,0,0,d/2)}),Ma("ordigno",38,[.1,.24,.46,.68,.86],["Durante uno scavo spunta una vecchia bomba. L’operaio si ferma, non la tocca, si allontana e chiama il 112.","Carabinieri e Polizia locale chiudono la zona: nessuno si avvicina.","Il giorno del disinnesco tutti escono di casa, all’ora scritta nell’ordinanza. I volontari aiutano chi ha bisogno.","Nella zona vuota restano solo gli artificieri dell’Esercito: tolgono la spoletta, la parte che può far scoppiare la bomba.","L’ordigno viene caricato con cura e portato in una cava, dove sarà fatto brillare.","Cessato allarme: lo dice il Comune. Adesso si può tornare a casa."],(i,r,c,l,f)=>{let p=f&&l;ki(Ag,[[-75.6,11.6],[-72.6,13.6],[-70.4,16.8]],p?pt(i,.02,.07):0,c,1.4,3.74,!p||i<.3),Ap.visible=p&&i>.11&&i<.94;let _=Ci(pt(i,.68,.72)),M=i>.76;ac.visible=!p||i<.8,ac.position.set(-74,3.74+(p?1.2*Ci(pt(i,.7,.74)):0),10+(p?2.4*Ci(pt(i,.735,.785)):0)),ac.rotation.z=0,wg.forEach(S=>{let A=S.i,E=A%2?[-66.2,10.8]:[-67.4,6],O=[E,[-68.6,11.6],[-66.4,17.2],[-64+A%3*.7,20.6+b(A/3)*.4]],Z=pt(i,.25+A*.022,.4+A*.022)-pt(i,.88+A*.008,.97+A*.004);ki(S,O,p?Z:0,c,i>.88?-2:.6,3.75,1)}),Eg.forEach((S,A)=>ki(S,[[-70+A,17],[-67.8+A*2.2,13.4+A*3.4]],pt(i,.2,.26),c,A?-2.4:-.6,3.75,p&&i>.12&&(i<.45||i>.86))),ms(Cg,wp,[[-66,11],[-66.8,14],[-65.6,18.6],[-65,20.4]],p?pt(i,.3,.44)-pt(i,.88,.98):0,c,1,.55),wp.g.visible=!!p&&i>.24,Rg.forEach(S=>{let A=[[-76.8,13],[-75.2,12.6],[S.x,S.z]],E=pt(i,.46,.52)-pt(i,.76,.82);ki(S,A,E,c,S.r,3.76,p&&i>.44&&i<.83)}),_f.visible=p&&i>.6&&i<.83,_f.position.set(-72.2,3.76,11.9),vr.visible=p&&i>.68,Vn(vr,i<.79?[[-80.4,14.4],[-77,13.6],[-74.4,13.4]]:[[-74.4,13.4],[-70,16.2],[-62,18.8],[-54,17],[-53,4]],i<.79?Ci(pt(i,.68,.73)):Ci(pt(i,.8,.95)),void 0,c),vr.visible&&i>.95&&(vr.visible=!1)},{arr:.1,cam:{2:{x:-68,y:4.6,z:13.6,r:17,t:.35,p:.98},3:{x:-74,y:4.4,z:10.6,r:10.5,t:.25,p:.96},4:{x:-73,y:4.6,z:12,r:15,t:.2,p:.98},5:{x:-68,y:4.8,z:12.5,r:18,t:.3,p:.98}}});let ti=9.6;ge(X,i=>{let r="#9c8f7c",c="#8a7d6b",l=(f,p,_,M,S,A,E)=>i.box(E,(f+p)/2,_,S,p-f,M-_,A);l(55,64.8,3.4,ti-.3,-56.8,1.4,"#5c5246"),l(55,59.2,6.3,ti-.3,-54.4,3.6,r),l(61.1,64.8,6.3,ti-.3,-54.4,3.6,c),l(55,56.9,3.4,6.3,-54.4,3.6,c),l(62.9,64.8,3.4,6.3,-54.4,3.6,r),l(56.9,62.9,3.4,3.95,-54.4,3.6,"#7a6d5c"),l(55,59.2,ti-.3,ti,-54.4,3.8,"#7f9a4b"),l(61.1,64.8,ti-.3,ti,-54.4,3.8,"#7f9a4b"),l(59.2,61.1,ti-.3,ti,-56.5,.9,"#7f9a4b");for(let f=0;f<46;f++){let p=55.2+T(f,1)*9.4,_=3.8+T(f,2)*5.4;p>56.6&&p<63.2&&_<6.6||p>58.8&&p<61.5||i.a("ico",f%2?r:"#ab9d88",p,_,-52.6,.3+T(f,3)*.5,.22+T(f,4)*.3,.16,0,0,f,.4)}for(let f=0;f<7;f++){let p=57.3+f*.85;p>58.9&&p<61.3||i.a("con","#cfc4b0",p,6.05,-54.6+T(f,7),.12,.7,.12,d)}for(let f of[57.2,62.4])i.a("con","#cfc4b0",f,4.2,-54.9,.16,.6,.16);i.box("#3c78a0",62.1,3.96,-54.2,1.2,.02,1.4),i.a("box","#7f9a4b",51,6.35,-55,9.4,.5,4.2,0,0,.62),i.a("box","#8a7d6b",52.4,5,-55,6,2.6,4,0,0,.62),i.a("box","#cbb389",51,6.62,-54.3,9.3,.05,1,0,0,.62);for(let[f,p]of[[56,-55.6],[63.8,-55.4]])i.a("ico","#5b8438",f,ti+.2,p,.6,.45,.55,0,f,0,.3);for(let f of[.6,2.7,4.7])i.a("cyl","#c9ced3",60.15+a(f)*.62,ti+.95,-54.3+n(f)*.62,.04,2.1,.04,n(f)*-.58,0,a(f)*.58);i.a("cyl","#e8590c",60.15,ti+1.82,-54.3,.12,.14,.12)});let Gn=new Is("#ffd9a0",0,9,1.3);Gn.position.set(60,5.4,-53),X.add(Gn);let Ep={...ks,c:"#e8590c",g:"#e8590c",sp:"#e8590c"},Cp=be(61.6,3.98,-54.1);ge(Cp,i=>ee(i,0,0,0,-.5,{...oi(6,{c:"#f2b134",e:"#d3202a"}),k:"sed"}));let Pg=Zt(oi(3,{c:"#3b6ea5",e:"#f2d21f"}),"tel"),Lg=[0,1,2,3].map(i=>({...Zt(i===3?{...fi,e:"#fff"}:Ep,["ind","man","man","tel"][i]),i})),Dg=[0,1].map(i=>{let r=c=>{let l=be(0,-60,0);return ge(l,f=>ee(f,0,0,0,0,{...Ep,k:c,lu:i})),l};return{s:r("man"),t:r("gin"),i}}),_r=ba(oi(6,{c:"#f2b134",e:"#d3202a"}),"#f2c94c"),Rp=Zt(fi),Ng=[0,1].map(()=>{let i=new dt($.cyl,new ui({color:"#f4f6f8"}));return X.add(i),i});Ma("grotta",36,[.1,.24,.4,.58,.82],["Uno speleologo è caduto in un pozzo. L’amico non scende: gli parla, esce e chiama il 112.","Arriva il Soccorso speleologico, con chi conosce le grotte e sa muoversi con le corde.","Montano il treppiede e scendono in due. Uno resta sempre in contatto con chi è in superficie.","Sotto lo curano, lo tengono al caldo e lo sistemano sulla barella.","Si risale piano, senza scosse: in una grotta vera possono servire molte ore.","Fuori! I soccorritori della Misericordia lo portano all’ambulanza."],(i,r,c,l,f)=>{let p=f&&l;l&&(Gn.position.set(60,5.4,-53),Gn.distance=9),Gn.intensity=l?26:0;let _=[[46.8,3.85,-53.4],[47.6,3.9,-54.2],[55,ti+.02,-54.2]];ki(Pg,[[59,ti,-53.6],[57.4,ti,-53.3]],p?pt(i,.03,.07):0,c,.3,ti,1),Lg.forEach(A=>ki(A,[..._,[[57.6,59.1,61.6,56.6][A.i],ti,[-55,-53.6,-54.6,-54.2][A.i]]],pt(i,.12+A.i*.018,.26+A.i*.018),c,[1.4,1.3,-1.4,.3][A.i],ti,p&&i>.1)),Dg.forEach(A=>{let E=Ci(pt(i,.28+A.i*.05,.4+A.i*.05)),O=Ci(A.i?pt(i,.7,.85):pt(i,.6,.78)),Z=p&&i>.27+A.i*.05,J=g(ti+.1,3.98,E),Y=E>=1,le=J,ae=60.15+(A.i?-.5:.3),_e=A.i?i>.69:i>.58;Y&&!_e&&(ae=g(ae,A.i?60.7:61.2,pt(i,.41+A.i*.05,.45+A.i*.05))),Y&&_e&&(le=g(3.98,ti-(A.i?0:.3),O)),A.s.visible=Z&&(!Y||_e)&&i<(A.i?.87:.8),A.t.visible=Z&&Y&&!_e,A.s.position.set(ae,le,-54.1),A.t.position.set(ae,3.98,-53.7),A.s.rotation.y=.4,A.t.rotation.y=1.3;let $e=Ng[A.i],It=ti+1.75;$e.visible=Z&&i<(A.i?.87:.82),$e.position.set(60.15,(It+le+.9)/2,-54.25),$e.scale.set(.018,h(.05,It-le-.9),.018)});let M=Ci(pt(i,.6,.78));Cp.visible=!p||i<.5,i>.8?ms(_r,Rp,[[60.15,ti+.02,-53],[57,ti+.02,-53.2],[55,ti+.02,-54.2],[47.6,3.9,-54.2],[50.6,3.8,-46.6]],pt(i,.82,.98),c,!!p):(_r.visible=p&&i>=.5,_r.position.set(i<.59?61.4:60.15,g(4,ti+.1,M),-54.2),_r.rotation.y=i<.59?1.2:.2,_r.rotation.x=0,Rp.g.visible=!1)},{arr:.1,cam:{2:{x:60,y:6.9,z:-53.5,r:13,t:-.12,p:1.3},5:{x:55,y:6.4,z:-51.5,r:17.5,t:-.15,p:1.15}}});let Ug=[["mis",.1,.2],["vvf",.26,.36],["cc",.42,.52],["ps",.45,.55],["pl",.58,.68],["gdf",.61,.71],["ei",.74,.82],["cri",.76,.84],["sa",.78,.86],["ingv",.8,.88]],Ip={};Ko.forEach(i=>{let r=i.z<43?44:51.1;Ip[i.k]=[[i.x+.3,i.z+2.9],[i.x+1.6,i.z+3.4],[i.x+3.2,r],...i.z<43?[[-52.4,44],[-49.6,41.6],[-44,36.6],[-40.4,34.8],[-31,37]]:[[-54,51.1],[-52.2,49.4],[-49.4,42],[-44,36.6],[-40.4,34.8],[-31,37]]]}),Ma("caserme",34,[.09,.25,.41,.57,.73,.92],["Al 112 arriva una chiamata. La centrale capisce che cosa serve e avvisa chi deve partire.","Parte l’ambulanza della Misericordia: cura i feriti e li porta in ospedale.","Partono i Vigili del fuoco: spengono gli incendi, liberano chi è bloccato e guidano il soccorso tecnico urgente.","Carabinieri e Polizia di Stato proteggono le persone, chiudono le zone pericolose e fanno le indagini.","La Polizia locale regola il traffico e aiuta il Comune. La Guardia di finanza lavora anche in mare e in montagna.","Nelle grandi emergenze arrivano Esercito, Croce Rossa, Soccorso alpino e i tecnici dell’INGV, che studiano terremoti e vulcani.","Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: 112."],(i,r,c,l,f)=>{let p=f&&l;Ko.forEach((_,M)=>{let[,S,A]=Ug.find(O=>O[0]===_.k),E=p?pt(i,S+.03,A+.1):0;Vn(_.g,Ip[_.k],Ci(E),E>.2?void 0:3.72,E>0?c:0),E<=0&&(_.g.rotation.y=0),_.g.visible=E<1,[_.w,_.w2].forEach((O,Z)=>{let J=p?pt(i,S-.02+Z*.012,S+.035+Z*.008):0,Y=r*.5+M*1.7+Z*2.4,le=[[_.x-.9+Z*.5,_.z+1.7],[_.x-.5+Z*.9,_.z+2.25+Z*.1]],ae=J>0?J:0;ki(O,le,ae,c,J>0?.4:n(Y)*.8,3.74,J<1||!p)})})}),Ko.forEach(i=>Bi.caserme=0),delete Bi.caserme;for(let i in Mn)if(!ct.find(r=>r.id===i))throw Error("scena senza luogo: "+i);let yf=0,bf=0,Lp=0,Dp=0;for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>Dp=performance.now(),{passive:!0});let Np=[...s("spilli").children],Sf=0,Op=1;if(qo(),Object.assign(Rt,{r:Ye.r*(U?1:1.35),t:U?Ye.t:Ye.t-.7}),U)for(let i=0;i<60;i++)rc(.05);else for(let i=0;i<60;i++)rc(.05);s("attesa").hidden=!0,window.cittaPronta=1,mp(),He||Vu(),self.__prova?self.P={Z:ct,C:Rt,D:Ye,vai:i=>Ni(i===null?null:ct[i]),avanza:i=>{for(let r=0;r<i*20;r++)rc(.05),Pp(.05);se.shadowMap.needsUpdate=!0,Fp(),Mf(),Up()},attiva:(i,r)=>dr(ct[i],r),info:()=>se.info.render,suoni:si.prova}:requestAnimationFrame(zp)}})();
