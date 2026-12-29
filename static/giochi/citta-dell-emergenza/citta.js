/* La città dell'emergenza, di Alessandro Cuollo, dal sito della Protezione Civile di Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});
if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _0=0,lh=1,y0=2;var uh=1,gl=2,Pn=3,Qn=0,Li=1,Ci=2,Ln=0,jn=1,Ns=2,fh=3,hh=4,b0=5,ws=100,M0=101,S0=102,T0=103,A0=104,w0=200,E0=201,C0=202,R0=203,Nc=204,Uc=205,I0=206,P0=207,L0=208,D0=209,N0=210,U0=211,F0=212,O0=213,z0=214,xl=0,vl=1,_l=2,ta=3,yl=4,bl=5,Ml=6,Sl=7,dh=0,B0=1,k0=2,ss=0,V0=1,G0=2,H0=3,Tl=4,W0=5,q0=6,X0=7;var ph=300,ra=301,oa=302,Al=303,wl=304,uo=306,Fc=1e3,An=1001,Oc=1002,Ji=1003,Y0=1004;var fo=1005;var tn=1006,El=1007;var Us=1008;var xn=1009,mh=1010,gh=1011,Ka=1012,Cl=1013,Fs=1014,vn=1015,ca=1016,Rl=1017,Il=1018,Qa=1020,xh=35902,vh=35899,_h=1021,yh=1022,un=1023,Va=1026,ja=1027,Pl=1028,Ll=1029,Dl=1030,Nl=1031;var Ul=1033,ho=33776,po=33777,mo=33778,go=33779,Fl=35840,Ol=35841,zl=35842,Bl=35843,kl=36196,Vl=37492,Gl=37496,Hl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,Ql=37817,jl=37818,eu=37819,tu=37820,iu=37821,nu=36492,su=36494,au=36495,ru=36283,ou=36284,cu=36285,lu=36286;var Ur=2300,zc=2301,Dc=2302,eh=2400,th=2401,ih=2402;var Z0=3200,J0=3201;var bh=0,$0=1,as="",xi="srgb",ia="srgb-linear",Fr="linear",qt="srgb";var ea=7680;var nh=519,K0=512,Q0=513,j0=514,Mh=515,em=516,tm=517,im=518,nm=519,sh=35044;var Sh="300 es",mn=2e3,Or=2001;function Th(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sm(){let s=zr("canvas");return s.style.display="block",s}var Wp={},Ga=null;function Ah(...s){let e="THREE."+s.shift();Ga?Ga("log",e,...s):console.log(e,...s)}function _t(...s){let e="THREE."+s.shift();Ga?Ga("warn",e,...s):console.warn(e,...s)}function Lt(...s){let e="THREE."+s.shift();Ga?Ga("error",e,...s):console.error(e,...s)}function Ha(...s){let e=s.join(" ");e in Wp||(Wp[e]=!0,_t(...s))}function am(s,e,t){return new Promise(function(n,a){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let o=0,u=a.length;o<u;o++)a[o].call(this,e);e.target=null}}},Ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Af=Math.PI/180,Bc=180/Math.PI;function xo(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ui[s&255]+Ui[s>>8&255]+Ui[s>>16&255]+Ui[s>>24&255]+"-"+Ui[e&255]+Ui[e>>8&255]+"-"+Ui[e>>16&15|64]+Ui[e>>24&255]+"-"+Ui[t&63|128]+Ui[t>>8&255]+"-"+Ui[t>>16&255]+Ui[t>>24&255]+Ui[n&255]+Ui[n>>8&255]+Ui[n>>16&255]+Ui[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function Vg(s,e){return(s%e+e)%e}function wf(s,e,t){return(1-t)*s+t*e}function Tr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ct=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),o=this.x-e.x,u=this.y-e.y;return this.x=o*n-u*a+e.x,this.y=o*a+u*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ts=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,o,u,h){let m=n[a+0],d=n[a+1],y=n[a+2],M=n[a+3],_=o[u+0],g=o[u+1],w=o[u+2],R=o[u+3];if(h<=0){e[t+0]=m,e[t+1]=d,e[t+2]=y,e[t+3]=M;return}if(h>=1){e[t+0]=_,e[t+1]=g,e[t+2]=w,e[t+3]=R;return}if(M!==R||m!==_||d!==g||y!==w){let x=m*_+d*g+y*w+M*R;x<0&&(_=-_,g=-g,w=-w,R=-R,x=-x);let T=1-h;if(x<.9995){let D=Math.acos(x),N=Math.sin(D);T=Math.sin(T*D)/N,h=Math.sin(h*D)/N,m=m*T+_*h,d=d*T+g*h,y=y*T+w*h,M=M*T+R*h}else{m=m*T+_*h,d=d*T+g*h,y=y*T+w*h,M=M*T+R*h;let D=1/Math.sqrt(m*m+d*d+y*y+M*M);m*=D,d*=D,y*=D,M*=D}}e[t]=m,e[t+1]=d,e[t+2]=y,e[t+3]=M}static multiplyQuaternionsFlat(e,t,n,a,o,u){let h=n[a],m=n[a+1],d=n[a+2],y=n[a+3],M=o[u],_=o[u+1],g=o[u+2],w=o[u+3];return e[t]=h*w+y*M+m*g-d*_,e[t+1]=m*w+y*_+d*M-h*g,e[t+2]=d*w+y*g+h*_-m*M,e[t+3]=y*w-h*M-m*_-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,o=e._z,u=e._order,h=Math.cos,m=Math.sin,d=h(n/2),y=h(a/2),M=h(o/2),_=m(n/2),g=m(a/2),w=m(o/2);switch(u){case"XYZ":this._x=_*y*M+d*g*w,this._y=d*g*M-_*y*w,this._z=d*y*w+_*g*M,this._w=d*y*M-_*g*w;break;case"YXZ":this._x=_*y*M+d*g*w,this._y=d*g*M-_*y*w,this._z=d*y*w-_*g*M,this._w=d*y*M+_*g*w;break;case"ZXY":this._x=_*y*M-d*g*w,this._y=d*g*M+_*y*w,this._z=d*y*w+_*g*M,this._w=d*y*M-_*g*w;break;case"ZYX":this._x=_*y*M-d*g*w,this._y=d*g*M+_*y*w,this._z=d*y*w-_*g*M,this._w=d*y*M+_*g*w;break;case"YZX":this._x=_*y*M+d*g*w,this._y=d*g*M+_*y*w,this._z=d*y*w-_*g*M,this._w=d*y*M-_*g*w;break;case"XZY":this._x=_*y*M-d*g*w,this._y=d*g*M-_*y*w,this._z=d*y*w+_*g*M,this._w=d*y*M+_*g*w;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],o=t[8],u=t[1],h=t[5],m=t[9],d=t[2],y=t[6],M=t[10],_=n+h+M;if(_>0){let g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(y-m)*g,this._y=(o-d)*g,this._z=(u-a)*g}else if(n>h&&n>M){let g=2*Math.sqrt(1+n-h-M);this._w=(y-m)/g,this._x=.25*g,this._y=(a+u)/g,this._z=(o+d)/g}else if(h>M){let g=2*Math.sqrt(1+h-n-M);this._w=(o-d)/g,this._x=(a+u)/g,this._y=.25*g,this._z=(m+y)/g}else{let g=2*Math.sqrt(1+M-n-h);this._w=(u-a)/g,this._x=(o+d)/g,this._y=(m+y)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,o=e._z,u=e._w,h=t._x,m=t._y,d=t._z,y=t._w;return this._x=n*y+u*h+a*d-o*m,this._y=a*y+u*m+o*h-n*d,this._z=o*y+u*d+n*m-a*h,this._w=u*y-n*h-a*m-o*d,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,a=e._y,o=e._z,u=e._w,h=this.dot(e);h<0&&(n=-n,a=-a,o=-o,u=-u,h=-h);let m=1-t;if(h<.9995){let d=Math.acos(h),y=Math.sin(d);m=Math.sin(m*d)/y,t=Math.sin(t*d)/y,this._x=this._x*m+n*t,this._y=this._y*m+a*t,this._z=this._z*m+o*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+n*t,this._y=this._y*m+a*t,this._z=this._z*m+o*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*a,this.y=o[1]*t+o[4]*n+o[7]*a,this.z=o[2]*t+o[5]*n+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,o=e.elements,u=1/(o[3]*t+o[7]*n+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*a+o[12])*u,this.y=(o[1]*t+o[5]*n+o[9]*a+o[13])*u,this.z=(o[2]*t+o[6]*n+o[10]*a+o[14])*u,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,o=e.x,u=e.y,h=e.z,m=e.w,d=2*(u*a-h*n),y=2*(h*t-o*a),M=2*(o*n-u*t);return this.x=t+m*d+u*M-h*y,this.y=n+m*y+h*d-o*M,this.z=a+m*M+o*y-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*a,this.y=o[1]*t+o[5]*n+o[9]*a,this.z=o[2]*t+o[6]*n+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,o=e.z,u=t.x,h=t.y,m=t.z;return this.x=a*m-o*h,this.y=o*u-n*m,this.z=n*h-a*u,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new q,qp=new ts,Tt=class s{constructor(e,t,n,a,o,u,h,m,d){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,o,u,h,m,d)}set(e,t,n,a,o,u,h,m,d){let y=this.elements;return y[0]=e,y[1]=a,y[2]=h,y[3]=t,y[4]=o,y[5]=m,y[6]=n,y[7]=u,y[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,o=this.elements,u=n[0],h=n[3],m=n[6],d=n[1],y=n[4],M=n[7],_=n[2],g=n[5],w=n[8],R=a[0],x=a[3],T=a[6],D=a[1],N=a[4],U=a[7],B=a[2],O=a[5],k=a[8];return o[0]=u*R+h*D+m*B,o[3]=u*x+h*N+m*O,o[6]=u*T+h*U+m*k,o[1]=d*R+y*D+M*B,o[4]=d*x+y*N+M*O,o[7]=d*T+y*U+M*k,o[2]=_*R+g*D+w*B,o[5]=_*x+g*N+w*O,o[8]=_*T+g*U+w*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8];return t*u*y-t*h*d-n*o*y+n*h*m+a*o*d-a*u*m}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8],M=y*u-h*d,_=h*m-y*o,g=d*o-u*m,w=t*M+n*_+a*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=M*R,e[1]=(a*d-y*n)*R,e[2]=(h*n-a*u)*R,e[3]=_*R,e[4]=(y*t-a*m)*R,e[5]=(a*o-h*t)*R,e[6]=g*R,e[7]=(n*m-d*t)*R,e[8]=(u*t-n*o)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,o,u,h){let m=Math.cos(o),d=Math.sin(o);return this.set(n*m,n*d,-n*(m*u+d*h)+u+e,-a*d,a*m,-a*(-d*u+m*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cf=new Tt,Xp=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gg(){let s={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(a,o,u){return this.enabled===!1||o===u||!o||!u||(this.spaces[o].transfer===qt&&(a.r=Kn(a.r),a.g=Kn(a.g),a.b=Kn(a.b)),this.spaces[o].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===qt&&(a.r=ka(a.r),a.g=ka(a.g),a.b=ka(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===as?Fr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,u){return a.copy(this.spaces[o].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,o){return Ha("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,o)},toWorkingColorSpace:function(a,o){return Ha("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ia]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Xp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Xp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}var Ot=Gg();function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ka(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ea,kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ea===void 0&&(Ea=zr("canvas")),Ea.width=e.width,Ea.height=e.height;let a=Ea.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),o=a.data;for(let u=0;u<o.length;u++)o[u]=Kn(o[u]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hg=0,Wa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let u=0,h=a.length;u<h;u++)a[u].isDataTexture?o.push(Rf(a[u].image)):o.push(Rf(a[u]))}else o=Rf(a);n.url=o}return t||(e.images[this.uuid]=n),n}};function Rf(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var Wg=0,If=new q,Wi=class s extends es{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=An,a=An,o=tn,u=Us,h=un,m=xn,d=s.DEFAULT_ANISOTROPY,y=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=xo(),this.name="",this.source=new Wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=o,this.minFilter=u,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=m,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fc:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fc:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wi.DEFAULT_IMAGE=null;Wi.DEFAULT_MAPPING=ph;Wi.DEFAULT_ANISOTROPY=1;var Wt=class s{constructor(e=0,t=0,n=0,a=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,o=this.w,u=e.elements;return this.x=u[0]*t+u[4]*n+u[8]*a+u[12]*o,this.y=u[1]*t+u[5]*n+u[9]*a+u[13]*o,this.z=u[2]*t+u[6]*n+u[10]*a+u[14]*o,this.w=u[3]*t+u[7]*n+u[11]*a+u[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,o,m=e.elements,d=m[0],y=m[4],M=m[8],_=m[1],g=m[5],w=m[9],R=m[2],x=m[6],T=m[10];if(Math.abs(y-_)<.01&&Math.abs(M-R)<.01&&Math.abs(w-x)<.01){if(Math.abs(y+_)<.1&&Math.abs(M+R)<.1&&Math.abs(w+x)<.1&&Math.abs(d+g+T-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(d+1)/2,U=(g+1)/2,B=(T+1)/2,O=(y+_)/4,k=(M+R)/4,W=(w+x)/4;return N>U&&N>B?N<.01?(n=0,a=.707106781,o=.707106781):(n=Math.sqrt(N),a=O/n,o=k/n):U>B?U<.01?(n=.707106781,a=0,o=.707106781):(a=Math.sqrt(U),n=O/a,o=W/a):B<.01?(n=.707106781,a=.707106781,o=0):(o=Math.sqrt(B),n=k/o,a=W/o),this.set(n,a,o,t),this}let D=Math.sqrt((x-w)*(x-w)+(M-R)*(M-R)+(_-y)*(_-y));return Math.abs(D)<.001&&(D=1),this.x=(x-w)/D,this.y=(M-R)/D,this.z=(_-y)/D,this.w=Math.acos((d+g+T-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let a={width:e,height:t,depth:n.depth},o=new Wi(a);this.textures=[];let u=n.count;for(let h=0;h<u;h++)this.textures[h]=o.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Wa(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Wi{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends Wi{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=o.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,hn):hn.fromBufferAttribute(o,u),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let a=e.children;for(let o=0,u=a.length;o<u;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),uc.subVectors(this.max,Ar),Ca.subVectors(e.a,Ar),Ra.subVectors(e.b,Ar),Ia.subVectors(e.c,Ar),_s.subVectors(Ra,Ca),ys.subVectors(Ia,Ra),$s.subVectors(Ca,Ia);let t=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-$s.z,$s.y,_s.z,0,-_s.x,ys.z,0,-ys.x,$s.z,0,-$s.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-$s.y,$s.x,0];return!Pf(t,Ca,Ra,Ia,uc)||(t=[1,0,0,0,1,0,0,0,1],!Pf(t,Ca,Ra,Ia,uc))?!1:(fc.crossVectors(_s,ys),t=[fc.x,fc.y,fc.z],Pf(t,Ca,Ra,Ia,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new q,new q,new q,new q,new q,new q,new q,new q],hn=new q,lc=new Cn,Ca=new q,Ra=new q,Ia=new q,_s=new q,ys=new q,$s=new q,Ar=new q,uc=new q,fc=new q,Ks=new q;function Pf(s,e,t,n,a){for(let o=0,u=s.length-3;o<=u;o+=3){Ks.fromArray(s,o);let h=a.x*Math.abs(Ks.x)+a.y*Math.abs(Ks.y)+a.z*Math.abs(Ks.z),m=e.dot(Ks),d=t.dot(Ks),y=n.dot(Ks);if(Math.max(-Math.max(m,d,y),Math.min(m,d,y))>h)return!1}return!0}var qg=new Cn,wr=new q,Lf=new q,Rn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qg.setFromPoints(e).getCenter(n);let a=0;for(let o=0,u=e.length;o<u;o++)a=Math.max(a,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(wr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Lf)),this.expandByPoint(wr.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yn=new q,Df=new q,hc=new q,bs=new q,Nf=new q,dc=new q,Uf=new q,qa=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Df.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(Df);let o=e.distanceTo(t)*.5,u=-this.direction.dot(hc),h=bs.dot(this.direction),m=-bs.dot(hc),d=bs.lengthSq(),y=Math.abs(1-u*u),M,_,g,w;if(y>0)if(M=u*m-h,_=u*h-m,w=o*y,M>=0)if(_>=-w)if(_<=w){let R=1/y;M*=R,_*=R,g=M*(M+u*_+2*h)+_*(u*M+_+2*m)+d}else _=o,M=Math.max(0,-(u*_+h)),g=-M*M+_*(_+2*m)+d;else _=-o,M=Math.max(0,-(u*_+h)),g=-M*M+_*(_+2*m)+d;else _<=-w?(M=Math.max(0,-(-u*o+h)),_=M>0?-o:Math.min(Math.max(-o,-m),o),g=-M*M+_*(_+2*m)+d):_<=w?(M=0,_=Math.min(Math.max(-o,-m),o),g=_*(_+2*m)+d):(M=Math.max(0,-(u*o+h)),_=M>0?o:Math.min(Math.max(-o,-m),o),g=-M*M+_*(_+2*m)+d);else _=u>0?-o:o,M=Math.max(0,-(u*_+h)),g=-M*M+_*(_+2*m)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,M),a&&a.copy(Df).addScaledVector(hc,_),g}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),a=Yn.dot(Yn)-n*n,o=e.radius*e.radius;if(a>o)return null;let u=Math.sqrt(o-a),h=n-u,m=n+u;return m<0?null:h<0?this.at(m,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,o,u,h,m,d=1/this.direction.x,y=1/this.direction.y,M=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,a=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,a=(e.min.x-_.x)*d),y>=0?(o=(e.min.y-_.y)*y,u=(e.max.y-_.y)*y):(o=(e.max.y-_.y)*y,u=(e.min.y-_.y)*y),n>u||o>a||((o>n||isNaN(n))&&(n=o),(u<a||isNaN(a))&&(a=u),M>=0?(h=(e.min.z-_.z)*M,m=(e.max.z-_.z)*M):(h=(e.max.z-_.z)*M,m=(e.min.z-_.z)*M),n>m||h>a)||((h>n||n!==n)&&(n=h),(m<a||a!==a)&&(a=m),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,a,o){Nf.subVectors(t,e),dc.subVectors(n,e),Uf.crossVectors(Nf,dc);let u=this.direction.dot(Uf),h;if(u>0){if(a)return null;h=1}else if(u<0)h=-1,u=-u;else return null;bs.subVectors(this.origin,e);let m=h*this.direction.dot(dc.crossVectors(bs,dc));if(m<0)return null;let d=h*this.direction.dot(Nf.cross(bs));if(d<0||m+d>u)return null;let y=-h*bs.dot(Uf);return y<0?null:this.at(y/u,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(e,t,n,a,o,u,h,m,d,y,M,_,g,w,R,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,o,u,h,m,d,y,M,_,g,w,R,x)}set(e,t,n,a,o,u,h,m,d,y,M,_,g,w,R,x){let T=this.elements;return T[0]=e,T[4]=t,T[8]=n,T[12]=a,T[1]=o,T[5]=u,T[9]=h,T[13]=m,T[2]=d,T[6]=y,T[10]=M,T[14]=_,T[3]=g,T[7]=w,T[11]=R,T[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,a=1/Pa.setFromMatrixColumn(e,0).length(),o=1/Pa.setFromMatrixColumn(e,1).length(),u=1/Pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*u,t[9]=n[9]*u,t[10]=n[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,o=e.z,u=Math.cos(n),h=Math.sin(n),m=Math.cos(a),d=Math.sin(a),y=Math.cos(o),M=Math.sin(o);if(e.order==="XYZ"){let _=u*y,g=u*M,w=h*y,R=h*M;t[0]=m*y,t[4]=-m*M,t[8]=d,t[1]=g+w*d,t[5]=_-R*d,t[9]=-h*m,t[2]=R-_*d,t[6]=w+g*d,t[10]=u*m}else if(e.order==="YXZ"){let _=m*y,g=m*M,w=d*y,R=d*M;t[0]=_+R*h,t[4]=w*h-g,t[8]=u*d,t[1]=u*M,t[5]=u*y,t[9]=-h,t[2]=g*h-w,t[6]=R+_*h,t[10]=u*m}else if(e.order==="ZXY"){let _=m*y,g=m*M,w=d*y,R=d*M;t[0]=_-R*h,t[4]=-u*M,t[8]=w+g*h,t[1]=g+w*h,t[5]=u*y,t[9]=R-_*h,t[2]=-u*d,t[6]=h,t[10]=u*m}else if(e.order==="ZYX"){let _=u*y,g=u*M,w=h*y,R=h*M;t[0]=m*y,t[4]=w*d-g,t[8]=_*d+R,t[1]=m*M,t[5]=R*d+_,t[9]=g*d-w,t[2]=-d,t[6]=h*m,t[10]=u*m}else if(e.order==="YZX"){let _=u*m,g=u*d,w=h*m,R=h*d;t[0]=m*y,t[4]=R-_*M,t[8]=w*M+g,t[1]=M,t[5]=u*y,t[9]=-h*y,t[2]=-d*y,t[6]=g*M+w,t[10]=_-R*M}else if(e.order==="XZY"){let _=u*m,g=u*d,w=h*m,R=h*d;t[0]=m*y,t[4]=-M,t[8]=d*y,t[1]=_*M+R,t[5]=u*y,t[9]=g*M-w,t[2]=w*M-g,t[6]=h*y,t[10]=R*M+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,Yg)}lookAt(e,t,n){let a=this.elements;return ji.subVectors(e,t),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Ms.crossVectors(n,ji),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Ms.crossVectors(n,ji)),Ms.normalize(),pc.crossVectors(ji,Ms),a[0]=Ms.x,a[4]=pc.x,a[8]=ji.x,a[1]=Ms.y,a[5]=pc.y,a[9]=ji.y,a[2]=Ms.z,a[6]=pc.z,a[10]=ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,o=this.elements,u=n[0],h=n[4],m=n[8],d=n[12],y=n[1],M=n[5],_=n[9],g=n[13],w=n[2],R=n[6],x=n[10],T=n[14],D=n[3],N=n[7],U=n[11],B=n[15],O=a[0],k=a[4],W=a[8],P=a[12],I=a[1],G=a[5],ee=a[9],ne=a[13],ce=a[2],me=a[6],ue=a[10],Pe=a[14],X=a[3],we=a[7],Ce=a[11],nt=a[15];return o[0]=u*O+h*I+m*ce+d*X,o[4]=u*k+h*G+m*me+d*we,o[8]=u*W+h*ee+m*ue+d*Ce,o[12]=u*P+h*ne+m*Pe+d*nt,o[1]=y*O+M*I+_*ce+g*X,o[5]=y*k+M*G+_*me+g*we,o[9]=y*W+M*ee+_*ue+g*Ce,o[13]=y*P+M*ne+_*Pe+g*nt,o[2]=w*O+R*I+x*ce+T*X,o[6]=w*k+R*G+x*me+T*we,o[10]=w*W+R*ee+x*ue+T*Ce,o[14]=w*P+R*ne+x*Pe+T*nt,o[3]=D*O+N*I+U*ce+B*X,o[7]=D*k+N*G+U*me+B*we,o[11]=D*W+N*ee+U*ue+B*Ce,o[15]=D*P+N*ne+U*Pe+B*nt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],o=e[12],u=e[1],h=e[5],m=e[9],d=e[13],y=e[2],M=e[6],_=e[10],g=e[14],w=e[3],R=e[7],x=e[11],T=e[15];return w*(+o*m*M-a*d*M-o*h*_+n*d*_+a*h*g-n*m*g)+R*(+t*m*g-t*d*_+o*u*_-a*u*g+a*d*y-o*m*y)+x*(+t*d*M-t*h*g-o*u*M+n*u*g+o*h*y-n*d*y)+T*(-a*h*y-t*m*M+t*h*_+a*u*M-n*u*_+n*m*y)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],o=e[3],u=e[4],h=e[5],m=e[6],d=e[7],y=e[8],M=e[9],_=e[10],g=e[11],w=e[12],R=e[13],x=e[14],T=e[15],D=M*x*d-R*_*d+R*m*g-h*x*g-M*m*T+h*_*T,N=w*_*d-y*x*d-w*m*g+u*x*g+y*m*T-u*_*T,U=y*R*d-w*M*d+w*h*g-u*R*g-y*h*T+u*M*T,B=w*M*m-y*R*m-w*h*_+u*R*_+y*h*x-u*M*x,O=t*D+n*N+a*U+o*B;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=D*k,e[1]=(R*_*o-M*x*o-R*a*g+n*x*g+M*a*T-n*_*T)*k,e[2]=(h*x*o-R*m*o+R*a*d-n*x*d-h*a*T+n*m*T)*k,e[3]=(M*m*o-h*_*o-M*a*d+n*_*d+h*a*g-n*m*g)*k,e[4]=N*k,e[5]=(y*x*o-w*_*o+w*a*g-t*x*g-y*a*T+t*_*T)*k,e[6]=(w*m*o-u*x*o-w*a*d+t*x*d+u*a*T-t*m*T)*k,e[7]=(u*_*o-y*m*o+y*a*d-t*_*d-u*a*g+t*m*g)*k,e[8]=U*k,e[9]=(w*M*o-y*R*o-w*n*g+t*R*g+y*n*T-t*M*T)*k,e[10]=(u*R*o-w*h*o+w*n*d-t*R*d-u*n*T+t*h*T)*k,e[11]=(y*h*o-u*M*o-y*n*d+t*M*d+u*n*g-t*h*g)*k,e[12]=B*k,e[13]=(y*R*a-w*M*a+w*n*_-t*R*_-y*n*x+t*M*x)*k,e[14]=(w*h*a-u*R*a-w*n*m+t*R*m+u*n*x-t*h*x)*k,e[15]=(u*M*a-y*h*a+y*n*m-t*M*m-u*n*_+t*h*_)*k,this}scale(e){let t=this.elements,n=e.x,a=e.y,o=e.z;return t[0]*=n,t[4]*=a,t[8]*=o,t[1]*=n,t[5]*=a,t[9]*=o,t[2]*=n,t[6]*=a,t[10]*=o,t[3]*=n,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),o=1-n,u=e.x,h=e.y,m=e.z,d=o*u,y=o*h;return this.set(d*u+n,d*h-a*m,d*m+a*h,0,d*h+a*m,y*h+n,y*m-a*u,0,d*m-a*h,y*m+a*u,o*m*m+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,o,u){return this.set(1,n,o,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,o=t._x,u=t._y,h=t._z,m=t._w,d=o+o,y=u+u,M=h+h,_=o*d,g=o*y,w=o*M,R=u*y,x=u*M,T=h*M,D=m*d,N=m*y,U=m*M,B=n.x,O=n.y,k=n.z;return a[0]=(1-(R+T))*B,a[1]=(g+U)*B,a[2]=(w-N)*B,a[3]=0,a[4]=(g-U)*O,a[5]=(1-(_+T))*O,a[6]=(x+D)*O,a[7]=0,a[8]=(w+N)*k,a[9]=(x-D)*k,a[10]=(1-(_+R))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements,o=Pa.set(a[0],a[1],a[2]).length(),u=Pa.set(a[4],a[5],a[6]).length(),h=Pa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(o=-o),e.x=a[12],e.y=a[13],e.z=a[14],dn.copy(this);let d=1/o,y=1/u,M=1/h;return dn.elements[0]*=d,dn.elements[1]*=d,dn.elements[2]*=d,dn.elements[4]*=y,dn.elements[5]*=y,dn.elements[6]*=y,dn.elements[8]*=M,dn.elements[9]*=M,dn.elements[10]*=M,t.setFromRotationMatrix(dn),n.x=o,n.y=u,n.z=h,this}makePerspective(e,t,n,a,o,u,h=mn,m=!1){let d=this.elements,y=2*o/(t-e),M=2*o/(n-a),_=(t+e)/(t-e),g=(n+a)/(n-a),w,R;if(m)w=o/(u-o),R=u*o/(u-o);else if(h===mn)w=-(u+o)/(u-o),R=-2*u*o/(u-o);else if(h===Or)w=-u/(u-o),R=-u*o/(u-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=y,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=M,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=w,d[14]=R,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,a,o,u,h=mn,m=!1){let d=this.elements,y=2/(t-e),M=2/(n-a),_=-(t+e)/(t-e),g=-(n+a)/(n-a),w,R;if(m)w=1/(u-o),R=u/(u-o);else if(h===mn)w=-2/(u-o),R=-(u+o)/(u-o);else if(h===Or)w=-1/(u-o),R=-o/(u-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=y,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=M,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=w,d[14]=R,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pa=new q,dn=new Bt,Xg=new q(0,0,0),Yg=new q(1,1,1),Ms=new q,pc=new q,ji=new q,Zp=new Bt,Jp=new ts,gn=class s{constructor(e=0,t=0,n=0,a=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,o=a[0],u=a[4],h=a[8],m=a[1],d=a[5],y=a[9],M=a[2],_=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-y,g),this._z=Math.atan2(-u,o)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(h,g),this._z=Math.atan2(m,d)):(this._y=Math.atan2(-M,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-M,g),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(m,o));break;case"ZYX":this._y=Math.asin(-Pt(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(m,o)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-y,d),this._y=Math.atan2(-M,o)):(this._x=0,this._y=Math.atan2(h,g));break;case"XZY":this._z=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-y,g),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zg=0,$p=new q,La=new ts,Zn=new Bt,mc=new q,Er=new q,Jg=new q,$g=new ts,Kp=new q(1,0,0),Qp=new q(0,1,0),jp=new q(0,0,1),e0={type:"added"},Kg={type:"removed"},Da={type:"childadded",child:null},Ff={type:"childremoved",child:null},vi=class s extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new q,t=new gn,n=new ts,a=new q(1,1,1);function o(){n.setFromEuler(t,!1)}function u(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Tt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.multiply(La),this}rotateOnWorldAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.premultiply(La),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(jp,e)}translateOnAxis(e,t){return $p.copy(e).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Er,mc,this.up):Zn.lookAt(mc,Er,this.up),this.quaternion.setFromRotationMatrix(Zn),a&&(Zn.extractRotation(a.matrixWorld),La.setFromRotationMatrix(Zn),this.quaternion.premultiply(La.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),Da.child=e,this.dispatchEvent(Da),Da.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),Da.child=e,this.dispatchEvent(Da),Da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let u=this.children[n].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let o=0,u=a.length;o<u;o++)a[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,$g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let o=0,u=a.length;o<u;o++)a[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(h=>({...h})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let m=h.shapes;if(Array.isArray(m))for(let d=0,y=m.length;d<y;d++){let M=m[d];o(e.shapes,M)}else o(e.shapes,m)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let m=0,d=this.material.length;m<d;m++)h.push(o(e.materials,this.material[m]));a.material=h}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){let m=this.animations[h];a.animations.push(o(e.animations,m))}}if(t){let h=u(e.geometries),m=u(e.materials),d=u(e.textures),y=u(e.images),M=u(e.shapes),_=u(e.skeletons),g=u(e.animations),w=u(e.nodes);h.length>0&&(n.geometries=h),m.length>0&&(n.materials=m),d.length>0&&(n.textures=d),y.length>0&&(n.images=y),M.length>0&&(n.shapes=M),_.length>0&&(n.skeletons=_),g.length>0&&(n.animations=g),w.length>0&&(n.nodes=w)}return n.object=a,n;function u(h){let m=[];for(let d in h){let y=h[d];delete y.metadata,m.push(y)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}};vi.DEFAULT_UP=new q(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new q,Jn=new q,Of=new q,$n=new q,Na=new q,Ua=new q,t0=new q,zf=new q,Bf=new q,kf=new q,Vf=new Wt,Gf=new Wt,Hf=new Wt,As=class s{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),pn.subVectors(e,t),a.cross(pn);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,n,a,o){pn.subVectors(a,t),Jn.subVectors(n,t),Of.subVectors(e,t);let u=pn.dot(pn),h=pn.dot(Jn),m=pn.dot(Of),d=Jn.dot(Jn),y=Jn.dot(Of),M=u*d-h*h;if(M===0)return o.set(0,0,0),null;let _=1/M,g=(d*m-h*y)*_,w=(u*y-h*m)*_;return o.set(1-g-w,w,g)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,a,o,u,h,m){return this.getBarycoord(e,t,n,a,$n)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(o,$n.x),m.addScaledVector(u,$n.y),m.addScaledVector(h,$n.z),m)}static getInterpolatedAttribute(e,t,n,a,o,u){return Vf.setScalar(0),Gf.setScalar(0),Hf.setScalar(0),Vf.fromBufferAttribute(e,t),Gf.fromBufferAttribute(e,n),Hf.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Vf,o.x),u.addScaledVector(Gf,o.y),u.addScaledVector(Hf,o.z),u}static isFrontFacing(e,t,n,a){return pn.subVectors(n,t),Jn.subVectors(e,t),pn.cross(Jn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),pn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,o){return s.getInterpolation(e,this.a,this.b,this.c,t,n,a,o)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,o=this.c,u,h;Na.subVectors(a,n),Ua.subVectors(o,n),zf.subVectors(e,n);let m=Na.dot(zf),d=Ua.dot(zf);if(m<=0&&d<=0)return t.copy(n);Bf.subVectors(e,a);let y=Na.dot(Bf),M=Ua.dot(Bf);if(y>=0&&M<=y)return t.copy(a);let _=m*M-y*d;if(_<=0&&m>=0&&y<=0)return u=m/(m-y),t.copy(n).addScaledVector(Na,u);kf.subVectors(e,o);let g=Na.dot(kf),w=Ua.dot(kf);if(w>=0&&g<=w)return t.copy(o);let R=g*d-m*w;if(R<=0&&d>=0&&w<=0)return h=d/(d-w),t.copy(n).addScaledVector(Ua,h);let x=y*w-g*M;if(x<=0&&M-y>=0&&g-w>=0)return t0.subVectors(o,a),h=(M-y)/(M-y+(g-w)),t.copy(a).addScaledVector(t0,h);let T=1/(x+R+_);return u=R*T,h=_*T,t.copy(n).addScaledVector(Na,u).addScaledVector(Ua,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Wf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ot.workingColorSpace){if(e=Vg(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,u=2*n-o;this.r=Wf(u,o,e+1/3),this.g=Wf(u,o,e),this.b=Wf(u,o,e-1/3)}return Ot.colorSpaceToWorking(this,a),this}setStyle(e,t=xi){function n(o){o!==void 0&&parseFloat(o)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,u=a[1],h=a[2];switch(u){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=a[1],u=o.length;if(u===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(o,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let n=rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Ot.workingToColorSpace(Fi.copy(this),e),Math.round(Pt(Fi.r*255,0,255))*65536+Math.round(Pt(Fi.g*255,0,255))*256+Math.round(Pt(Fi.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Fi.copy(this),t);let n=Fi.r,a=Fi.g,o=Fi.b,u=Math.max(n,a,o),h=Math.min(n,a,o),m,d,y=(h+u)/2;if(h===u)m=0,d=0;else{let M=u-h;switch(d=y<=.5?M/(u+h):M/(2-u-h),u){case n:m=(a-o)/M+(a<o?6:0);break;case a:m=(o-n)/M+2;break;case o:m=(n-a)/M+4;break}m/=6}return e.h=m,e.s=d,e.l=y,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Fi.copy(this),t),e.r=Fi.r,e.g=Fi.g,e.b=Fi.b,e}getStyle(e=xi){Ot.workingToColorSpace(Fi.copy(this),e);let t=Fi.r,n=Fi.g,a=Fi.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(gc);let n=wf(Ss.h,gc.h,t),a=wf(Ss.s,gc.s,t),o=wf(Ss.l,gc.l,t);return this.setHSL(n,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*a,this.g=o[1]*t+o[4]*n+o[7]*a,this.b=o[2]*t+o[5]*n+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fi=new vt;vt.NAMES=rm;var Qg=0,In=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=jn,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jn&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Uc&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ea&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ea&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ea&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(o){let u=[];for(let h in o){let m=o[h];delete m.metadata,u.push(m)}return u}if(t){let o=a(e.textures),u=a(e.images);o.length>0&&(n.textures=o),u.length>0&&(n.images=u)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let o=0;o!==a;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pi=new q,xc=new ct,jg=0,fi=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zi(t,this.array),n=Zi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Zi(t,this.array),n=Zi(n,this.array),a=Zi(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,o){return e*=this.itemSize,this.normalized&&(t=Zi(t,this.array),n=Zi(n,this.array),a=Zi(a,this.array),o=Zi(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}},Vr=class extends fi{constructor(e,t,n){super(new Int8Array(e),t,n)}},Gr=class extends fi{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Hr=class extends fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends fi{constructor(e,t,n){super(new Float32Array(e),t,n)}},ex=0,on=new Bt,qf=new vi,Fa=new q,en=new Cn,Cr=new Cn,Ei=new q,Zt=class s extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Tt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return qf.lookAt(e),qf.updateMatrix(),this.applyMatrix4(qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,o=e.length;a<o;a++){let u=e[a];n.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];en.setFromBufferAttribute(o),this.morphTargetsRelative?(Ei.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ei),Ei.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ei)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let o=0,u=t.length;o<u;o++){let h=t[o];Cr.setFromBufferAttribute(h),this.morphTargetsRelative?(Ei.addVectors(en.min,Cr.min),en.expandByPoint(Ei),Ei.addVectors(en.max,Cr.max),en.expandByPoint(Ei)):(en.expandByPoint(Cr.min),en.expandByPoint(Cr.max))}en.getCenter(n);let a=0;for(let o=0,u=e.count;o<u;o++)Ei.fromBufferAttribute(e,o),a=Math.max(a,n.distanceToSquared(Ei));if(t)for(let o=0,u=t.length;o<u;o++){let h=t[o],m=this.morphTargetsRelative;for(let d=0,y=h.count;d<y;d++)Ei.fromBufferAttribute(h,d),m&&(Fa.fromBufferAttribute(e,d),Ei.add(Fa)),a=Math.max(a,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fi(new Float32Array(4*n.count),4));let u=this.getAttribute("tangent"),h=[],m=[];for(let W=0;W<n.count;W++)h[W]=new q,m[W]=new q;let d=new q,y=new q,M=new q,_=new ct,g=new ct,w=new ct,R=new q,x=new q;function T(W,P,I){d.fromBufferAttribute(n,W),y.fromBufferAttribute(n,P),M.fromBufferAttribute(n,I),_.fromBufferAttribute(o,W),g.fromBufferAttribute(o,P),w.fromBufferAttribute(o,I),y.sub(d),M.sub(d),g.sub(_),w.sub(_);let G=1/(g.x*w.y-w.x*g.y);isFinite(G)&&(R.copy(y).multiplyScalar(w.y).addScaledVector(M,-g.y).multiplyScalar(G),x.copy(M).multiplyScalar(g.x).addScaledVector(y,-w.x).multiplyScalar(G),h[W].add(R),h[P].add(R),h[I].add(R),m[W].add(x),m[P].add(x),m[I].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let W=0,P=D.length;W<P;++W){let I=D[W],G=I.start,ee=I.count;for(let ne=G,ce=G+ee;ne<ce;ne+=3)T(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let N=new q,U=new q,B=new q,O=new q;function k(W){B.fromBufferAttribute(a,W),O.copy(B);let P=h[W];N.copy(P),N.sub(B.multiplyScalar(B.dot(P))).normalize(),U.crossVectors(O,P);let G=U.dot(m[W])<0?-1:1;u.setXYZW(W,N.x,N.y,N.z,G)}for(let W=0,P=D.length;W<P;++W){let I=D[W],G=I.start,ee=I.count;for(let ne=G,ce=G+ee;ne<ce;ne+=3)k(e.getX(ne+0)),k(e.getX(ne+1)),k(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,g=n.count;_<g;_++)n.setXYZ(_,0,0,0);let a=new q,o=new q,u=new q,h=new q,m=new q,d=new q,y=new q,M=new q;if(e)for(let _=0,g=e.count;_<g;_+=3){let w=e.getX(_+0),R=e.getX(_+1),x=e.getX(_+2);a.fromBufferAttribute(t,w),o.fromBufferAttribute(t,R),u.fromBufferAttribute(t,x),y.subVectors(u,o),M.subVectors(a,o),y.cross(M),h.fromBufferAttribute(n,w),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,x),h.add(y),m.add(y),d.add(y),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(R,m.x,m.y,m.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let _=0,g=t.count;_<g;_+=3)a.fromBufferAttribute(t,_+0),o.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),y.subVectors(u,o),M.subVectors(a,o),y.cross(M),n.setXYZ(_+0,y.x,y.y,y.z),n.setXYZ(_+1,y.x,y.y,y.z),n.setXYZ(_+2,y.x,y.y,y.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(h,m){let d=h.array,y=h.itemSize,M=h.normalized,_=new d.constructor(m.length*y),g=0,w=0;for(let R=0,x=m.length;R<x;R++){h.isInterleavedBufferAttribute?g=m[R]*h.data.stride+h.offset:g=m[R]*y;for(let T=0;T<y;T++)_[w++]=d[g++]}return new fi(_,y,M)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,a=this.attributes;for(let h in a){let m=a[h],d=e(m,n);t.setAttribute(h,d)}let o=this.morphAttributes;for(let h in o){let m=[],d=o[h];for(let y=0,M=d.length;y<M;y++){let _=d[y],g=e(_,n);m.push(g)}t.morphAttributes[h]=m}t.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let h=0,m=u.length;h<m;h++){let d=u[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let m=this.parameters;for(let d in m)m[d]!==void 0&&(e[d]=m[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let m in n){let d=n[m];e.data.attributes[m]=d.toJSON(e.data)}let a={},o=!1;for(let m in this.morphAttributes){let d=this.morphAttributes[m],y=[];for(let M=0,_=d.length;M<_;M++){let g=d[M];y.push(g.toJSON(e.data))}y.length>0&&(a[m]=y,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let d in a){let y=a[d];this.setAttribute(d,y.clone(t))}let o=e.morphAttributes;for(let d in o){let y=[],M=o[d];for(let _=0,g=M.length;_<g;_++)y.push(M[_].clone(t));this.morphAttributes[d]=y}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let d=0,y=u.length;d<y;d++){let M=u[d];this.addGroup(M.start,M.count,M.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},i0=new Bt,Qs=new qa,vc=new Rn,n0=new q,_c=new q,yc=new q,bc=new q,Xf=new q,Mc=new q,s0=new q,Sc=new q,mt=class extends vi{constructor(e=new Zt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,o=n.morphAttributes.position,u=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let h=this.morphTargetInfluences;if(o&&h){Mc.set(0,0,0);for(let m=0,d=o.length;m<d;m++){let y=h[m],M=o[m];y!==0&&(Xf.fromBufferAttribute(M,e),u?Mc.addScaledVector(Xf,y):Mc.addScaledVector(Xf.sub(t),y))}t.add(Mc)}return t}raycast(e,t){let n=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(o),Qs.copy(e.ray).recast(e.near),!(vc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(vc,n0)===null||Qs.origin.distanceToSquared(n0)>(e.far-e.near)**2))&&(i0.copy(o).invert(),Qs.copy(e.ray).applyMatrix4(i0),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let a,o=this.geometry,u=this.material,h=o.index,m=o.attributes.position,d=o.attributes.uv,y=o.attributes.uv1,M=o.attributes.normal,_=o.groups,g=o.drawRange;if(h!==null)if(Array.isArray(u))for(let w=0,R=_.length;w<R;w++){let x=_[w],T=u[x.materialIndex],D=Math.max(x.start,g.start),N=Math.min(h.count,Math.min(x.start+x.count,g.start+g.count));for(let U=D,B=N;U<B;U+=3){let O=h.getX(U),k=h.getX(U+1),W=h.getX(U+2);a=Tc(this,T,e,n,d,y,M,O,k,W),a&&(a.faceIndex=Math.floor(U/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let w=Math.max(0,g.start),R=Math.min(h.count,g.start+g.count);for(let x=w,T=R;x<T;x+=3){let D=h.getX(x),N=h.getX(x+1),U=h.getX(x+2);a=Tc(this,u,e,n,d,y,M,D,N,U),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(m!==void 0)if(Array.isArray(u))for(let w=0,R=_.length;w<R;w++){let x=_[w],T=u[x.materialIndex],D=Math.max(x.start,g.start),N=Math.min(m.count,Math.min(x.start+x.count,g.start+g.count));for(let U=D,B=N;U<B;U+=3){let O=U,k=U+1,W=U+2;a=Tc(this,T,e,n,d,y,M,O,k,W),a&&(a.faceIndex=Math.floor(U/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let w=Math.max(0,g.start),R=Math.min(m.count,g.start+g.count);for(let x=w,T=R;x<T;x+=3){let D=x,N=x+1,U=x+2;a=Tc(this,u,e,n,d,y,M,D,N,U),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}};function tx(s,e,t,n,a,o,u,h){let m;if(e.side===Li?m=n.intersectTriangle(u,o,a,!0,h):m=n.intersectTriangle(a,o,u,e.side===Qn,h),m===null)return null;Sc.copy(h),Sc.applyMatrix4(s.matrixWorld);let d=t.ray.origin.distanceTo(Sc);return d<t.near||d>t.far?null:{distance:d,point:Sc.clone(),object:s}}function Tc(s,e,t,n,a,o,u,h,m,d){s.getVertexPosition(h,_c),s.getVertexPosition(m,yc),s.getVertexPosition(d,bc);let y=tx(s,e,t,n,_c,yc,bc,s0);if(y){let M=new q;As.getBarycoord(s0,_c,yc,bc,M),a&&(y.uv=As.getInterpolatedAttribute(a,h,m,d,M,new ct)),o&&(y.uv1=As.getInterpolatedAttribute(o,h,m,d,M,new ct)),u&&(y.normal=As.getInterpolatedAttribute(u,h,m,d,M,new q),y.normal.dot(n.direction)>0&&y.normal.multiplyScalar(-1));let _={a:h,b:m,c:d,normal:new q,materialIndex:0};As.getNormal(_c,yc,bc,_.normal),y.face=_,y.barycoord=M}return y}var Es=class s extends Zt{constructor(e=1,t=1,n=1,a=1,o=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:o,depthSegments:u};let h=this;a=Math.floor(a),o=Math.floor(o),u=Math.floor(u);let m=[],d=[],y=[],M=[],_=0,g=0;w("z","y","x",-1,-1,n,t,e,u,o,0),w("z","y","x",1,-1,n,t,-e,u,o,1),w("x","z","y",1,1,e,n,t,a,u,2),w("x","z","y",1,-1,e,n,-t,a,u,3),w("x","y","z",1,-1,e,t,n,a,o,4),w("x","y","z",-1,-1,e,t,-n,a,o,5),this.setIndex(m),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(M,2));function w(R,x,T,D,N,U,B,O,k,W,P){let I=U/k,G=B/W,ee=U/2,ne=B/2,ce=O/2,me=k+1,ue=W+1,Pe=0,X=0,we=new q;for(let Ce=0;Ce<ue;Ce++){let nt=Ce*G-ne;for(let yt=0;yt<me;yt++){let $=yt*I-ee;we[R]=$*D,we[x]=nt*N,we[T]=ce,d.push(we.x,we.y,we.z),we[R]=0,we[x]=0,we[T]=O>0?1:-1,y.push(we.x,we.y,we.z),M.push(yt/k),M.push(1-Ce/W),Pe+=1}}for(let Ce=0;Ce<W;Ce++)for(let nt=0;nt<k;nt++){let yt=_+nt+me*Ce,$=_+nt+me*(Ce+1),fe=_+(nt+1)+me*(Ce+1),Te=_+(nt+1)+me*Ce;m.push(yt,$,Te),m.push($,fe,Te),X+=6}h.addGroup(g,X,P),g+=X,_+=Pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function la(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let a=s[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Oi(s){let e={};for(let t=0;t<s.length;t++){let n=la(s[t]);for(let a in n)e[a]=n[a]}return e}function ix(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function wh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var om={clone:la,merge:Oi},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new q,a0=new ct,r0=new ct,Pi=class extends qr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bc*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,a0,r0),t.subVectors(r0,a0)}setViewOffset(e,t,n,a,o,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Af*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,o=-.5*a,u=this.view;if(this.view!==null&&this.view.enabled){let m=u.fullWidth,d=u.fullHeight;o+=u.offsetX*a/m,t-=u.offsetY*n/d,a*=u.width/m,n*=u.height/d}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oa=-90,za=1,Hc=class extends vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Pi(Oa,za,e,t);a.layers=this.layers,this.add(a);let o=new Pi(Oa,za,e,t);o.layers=this.layers,this.add(o);let u=new Pi(Oa,za,e,t);u.layers=this.layers,this.add(u);let h=new Pi(Oa,za,e,t);h.layers=this.layers,this.add(h);let m=new Pi(Oa,za,e,t);m.layers=this.layers,this.add(m);let d=new Pi(Oa,za,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,o,u,h,m]=t;for(let d of t)this.remove(d);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,u,h,m,d,y]=this.children,M=e.getRenderTarget(),_=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,o),e.setRenderTarget(n,1,a),e.render(t,u),e.setRenderTarget(n,2,a),e.render(t,h),e.setRenderTarget(n,3,a),e.render(t,m),e.setRenderTarget(n,4,a),e.render(t,d),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,a),e.render(t,y),e.setRenderTarget(M,_,g),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Xr=class extends Wi{constructor(e=[],t=ra,n,a,o,u,h,m,d,y){super(e,t,n,a,o,u,h,m,d,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Xr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Es(5,5,5),o=new $i({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Li,blending:Ln});o.uniforms.tEquirect.value=t;let u=new mt(a,o),h=t.minFilter;return t.minFilter===Us&&(t.minFilter=tn),new Hc(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let o=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,n,a);e.setRenderTarget(o)}},wn=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,o=null,u=null,h=this._targetRay,m=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(let R of e.hand.values()){let x=t.getJointPose(R,n),T=this._getHandJoint(d,R);x!==null&&(T.matrix.fromArray(x.transform.matrix),T.matrix.decompose(T.position,T.rotation,T.scale),T.matrixWorldNeedsUpdate=!0,T.jointRadius=x.radius),T.visible=x!==null}let y=d.joints["index-finger-tip"],M=d.joints["thumb-tip"],_=y.position.distanceTo(M.position),g=.02,w=.005;d.inputState.pinching&&_>g+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=g-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(m.matrix.fromArray(o.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,o.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(o.linearVelocity)):m.hasLinearVelocity=!1,o.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(o.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&o!==null&&(a=o),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return h!==null&&(h.visible=a!==null),m!==null&&(m.visible=o!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Yr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ya=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zr=class extends Wi{constructor(e=null,t=1,n=1,a,o,u,h,m,d=Ji,y=Ji,M,_){super(null,u,h,m,d,y,a,o,M,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends fi{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ba=new Bt,o0=new Bt,Ac=[],c0=new Cn,rx=new Bt,Rr=new mt,Ir=new Rn,Za=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,rx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),c0.copy(e.boundingBox).applyMatrix4(Ba),this.boundingBox.union(c0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),Ir.copy(e.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=n.length+1,u=e*o+1;for(let h=0;h<n.length;h++)n[h]=a[u+h]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,Ba),o0.multiplyMatrices(n,Ba),Rr.matrixWorld=o0,Rr.raycast(e,Ac);for(let u=0,h=Ac.length;u<h;u++){let m=Ac[u];m.instanceId=o,m.object=this,t.push(m)}Ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(a*this.count),a,this.count,Pl,vn));let o=this.morphTexture.source.data.data,u=0;for(let d=0;d<n.length;d++)u+=n[d];let h=this.geometry.morphTargetsRelative?1:1-u,m=a*e;o[m]=h,o.set(n,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yf=new q,ox=new q,cx=new Tt,Tn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Yf.subVectors(n,t).cross(ox.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yf),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cx.getNormalMatrix(e),a=this.coplanarPoint(Yf).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new Rn,lx=new ct(.5,.5),wc=new q,Ja=class{constructor(e=new Tn,t=new Tn,n=new Tn,a=new Tn,o=new Tn,u=new Tn){this.planes=[e,t,n,a,o,u]}set(e,t,n,a,o,u){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(a),h[4].copy(o),h[5].copy(u),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let a=this.planes,o=e.elements,u=o[0],h=o[1],m=o[2],d=o[3],y=o[4],M=o[5],_=o[6],g=o[7],w=o[8],R=o[9],x=o[10],T=o[11],D=o[12],N=o[13],U=o[14],B=o[15];if(a[0].setComponents(d-u,g-y,T-w,B-D).normalize(),a[1].setComponents(d+u,g+y,T+w,B+D).normalize(),a[2].setComponents(d+h,g+M,T+R,B+N).normalize(),a[3].setComponents(d-h,g-M,T-R,B-N).normalize(),n)a[4].setComponents(m,_,x,U).normalize(),a[5].setComponents(d-m,g-_,T-x,B-U).normalize();else if(a[4].setComponents(d-m,g-_,T-x,B-U).normalize(),t===mn)a[5].setComponents(d+m,g+_,T+x,B+U).normalize();else if(t===Or)a[5].setComponents(m,_,x,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=lx.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(wc.x=a.normal.x>0?e.max.x:e.min.x,wc.y=a.normal.y>0?e.max.y:e.min.y,wc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $a=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qc=new q,Xc=new q,l0=new Bt,Pr=new qa,Ec=new Rn,Zf=new q,u0=new q,Yc=class extends vi{constructor(e=new Zt,t=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,o=t.count;a<o;a++)qc.fromBufferAttribute(t,a-1),Xc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=qc.distanceTo(Xc);e.setAttribute("lineDistance",new Mt(n,1))}else _t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,u=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(a),Ec.radius+=o,e.ray.intersectsSphere(Ec)===!1)return;l0.copy(a).invert(),Pr.copy(e.ray).applyMatrix4(l0);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,d=this.isLineSegments?2:1,y=n.index,_=n.attributes.position;if(y!==null){let g=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let R=g,x=w-1;R<x;R+=d){let T=y.getX(R),D=y.getX(R+1),N=Cc(this,e,Pr,m,T,D,R);N&&t.push(N)}if(this.isLineLoop){let R=y.getX(w-1),x=y.getX(g),T=Cc(this,e,Pr,m,R,x,w-1);T&&t.push(T)}}else{let g=Math.max(0,u.start),w=Math.min(_.count,u.start+u.count);for(let R=g,x=w-1;R<x;R+=d){let T=Cc(this,e,Pr,m,R,R+1,R);T&&t.push(T)}if(this.isLineLoop){let R=Cc(this,e,Pr,m,w-1,g,w-1);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function Cc(s,e,t,n,a,o,u){let h=s.geometry.attributes.position;if(qc.fromBufferAttribute(h,a),Xc.fromBufferAttribute(h,o),t.distanceSqToSegment(qc,Xc,Zf,u0)>n)return;Zf.applyMatrix4(s.matrixWorld);let d=e.ray.origin.distanceTo(Zf);if(!(d<e.near||d>e.far))return{distance:d,point:u0.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}var f0=new q,h0=new q,$r=class extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,o=t.count;a<o;a+=2)f0.fromBufferAttribute(t,a),h0.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+f0.distanceTo(h0);e.setAttribute("lineDistance",new Mt(n,1))}else _t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zc=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},d0=new Bt,ah=new qa,Rc=new Rn,Ic=new q,Kr=class extends vi{constructor(e=new Zt,t=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,u=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(a),Rc.radius+=o,e.ray.intersectsSphere(Rc)===!1)return;d0.copy(a).invert(),ah.copy(e.ray).applyMatrix4(d0);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,d=n.index,M=n.attributes.position;if(d!==null){let _=Math.max(0,u.start),g=Math.min(d.count,u.start+u.count);for(let w=_,R=g;w<R;w++){let x=d.getX(w);Ic.fromBufferAttribute(M,x),p0(Ic,x,m,a,e,t,this)}}else{let _=Math.max(0,u.start),g=Math.min(M.count,u.start+u.count);for(let w=_,R=g;w<R;w++)Ic.fromBufferAttribute(M,w),p0(Ic,w,m,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=a.length;o<u;o++){let h=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function p0(s,e,t,n,a,o,u){let h=ah.distanceSqToPoint(s);if(h<t){let m=new q;ah.closestPointToPoint(s,m),m.applyMatrix4(n);let d=a.ray.origin.distanceTo(m);if(d<a.near||d>a.far)return;o.push({distance:d,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}var is=class extends Wi{constructor(e,t,n,a,o,u,h,m,d){super(e,t,n,a,o,u,h,m,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends Wi{constructor(e,t,n=Fs,a,o,u,h=Ji,m=Ji,d,y=Va,M=1){if(y!==Va&&y!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:e,height:t,depth:M};super(_,a,o,u,h,m,y,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jr=class extends Wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},eo=class s extends Zt{constructor(e=1,t=1,n=4,a=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:a,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),a=Math.max(3,Math.floor(a)),o=Math.max(1,Math.floor(o));let u=[],h=[],m=[],d=[],y=t/2,M=Math.PI/2*e,_=t,g=2*M+_,w=n*2+o,R=a+1,x=new q,T=new q;for(let D=0;D<=w;D++){let N=0,U=0,B=0,O=0;if(D<=n){let P=D/n,I=P*Math.PI/2;U=-y-e*Math.cos(I),B=e*Math.sin(I),O=-e*Math.cos(I),N=P*M}else if(D<=n+o){let P=(D-n)/o;U=-y+P*t,B=e,O=0,N=M+P*_}else{let P=(D-n-o)/n,I=P*Math.PI/2;U=y+e*Math.sin(I),B=e*Math.cos(I),O=e*Math.sin(I),N=M+_+P*M}let k=Math.max(0,Math.min(1,N/g)),W=0;D===0?W=.5/a:D===w&&(W=-.5/a);for(let P=0;P<=a;P++){let I=P/a,G=I*Math.PI*2,ee=Math.sin(G),ne=Math.cos(G);T.x=-B*ne,T.y=U,T.z=B*ee,h.push(T.x,T.y,T.z),x.set(-B*ne,O,B*ee),x.normalize(),m.push(x.x,x.y,x.z),d.push(I+W,k)}if(D>0){let P=(D-1)*R;for(let I=0;I<a;I++){let G=P+I,ee=P+I+1,ne=D*R+I,ce=D*R+I+1;u.push(G,ee,ne),u.push(ee,ce,ne)}}}this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},to=class s extends Zt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let o=[],u=[],h=[],m=[],d=new q,y=new ct;u.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let M=0,_=3;M<=t;M++,_+=3){let g=n+M/t*a;d.x=e*Math.cos(g),d.y=e*Math.sin(g),u.push(d.x,d.y,d.z),h.push(0,0,1),y.x=(u[_]/e+1)/2,y.y=(u[_+1]/e+1)/2,m.push(y.x,y.y)}for(let M=1;M<=t;M++)o.push(M,M+1,0);this.setIndex(o),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},na=class s extends Zt{constructor(e=1,t=1,n=1,a=32,o=1,u=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:o,openEnded:u,thetaStart:h,thetaLength:m};let d=this;a=Math.floor(a),o=Math.floor(o);let y=[],M=[],_=[],g=[],w=0,R=[],x=n/2,T=0;D(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(y),this.setAttribute("position",new Mt(M,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2));function D(){let U=new q,B=new q,O=0,k=(t-e)/n;for(let W=0;W<=o;W++){let P=[],I=W/o,G=I*(t-e)+e;for(let ee=0;ee<=a;ee++){let ne=ee/a,ce=ne*m+h,me=Math.sin(ce),ue=Math.cos(ce);B.x=G*me,B.y=-I*n+x,B.z=G*ue,M.push(B.x,B.y,B.z),U.set(me,k,ue).normalize(),_.push(U.x,U.y,U.z),g.push(ne,1-I),P.push(w++)}R.push(P)}for(let W=0;W<a;W++)for(let P=0;P<o;P++){let I=R[P][W],G=R[P+1][W],ee=R[P+1][W+1],ne=R[P][W+1];(e>0||P!==0)&&(y.push(I,G,ne),O+=3),(t>0||P!==o-1)&&(y.push(G,ee,ne),O+=3)}d.addGroup(T,O,0),T+=O}function N(U){let B=w,O=new ct,k=new q,W=0,P=U===!0?e:t,I=U===!0?1:-1;for(let ee=1;ee<=a;ee++)M.push(0,x*I,0),_.push(0,I,0),g.push(.5,.5),w++;let G=w;for(let ee=0;ee<=a;ee++){let ce=ee/a*m+h,me=Math.cos(ce),ue=Math.sin(ce);k.x=P*ue,k.y=x*I,k.z=P*me,M.push(k.x,k.y,k.z),_.push(0,I,0),O.x=me*.5+.5,O.y=ue*.5*I+.5,g.push(O.x,O.y),w++}for(let ee=0;ee<a;ee++){let ne=B+ee,ce=G+ee;U===!0?y.push(ce,ce+1,ne):y.push(ce+1,ce,ne),W+=3}d.addGroup(T,W,U===!0?1:2),T+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class s extends na{constructor(e=1,t=1,n=32,a=1,o=!1,u=0,h=Math.PI*2){super(0,e,t,n,a,o,u,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:o,thetaStart:u,thetaLength:h}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jc=class s extends Zt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let o=[],u=[];h(a),d(n),y(),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(o.slice(),3)),this.setAttribute("uv",new Mt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function h(D){let N=new q,U=new q,B=new q;for(let O=0;O<t.length;O+=3)g(t[O+0],N),g(t[O+1],U),g(t[O+2],B),m(N,U,B,D)}function m(D,N,U,B){let O=B+1,k=[];for(let W=0;W<=O;W++){k[W]=[];let P=D.clone().lerp(U,W/O),I=N.clone().lerp(U,W/O),G=O-W;for(let ee=0;ee<=G;ee++)ee===0&&W===O?k[W][ee]=P:k[W][ee]=P.clone().lerp(I,ee/G)}for(let W=0;W<O;W++)for(let P=0;P<2*(O-W)-1;P++){let I=Math.floor(P/2);P%2===0?(_(k[W][I+1]),_(k[W+1][I]),_(k[W][I])):(_(k[W][I+1]),_(k[W+1][I+1]),_(k[W+1][I]))}}function d(D){let N=new q;for(let U=0;U<o.length;U+=3)N.x=o[U+0],N.y=o[U+1],N.z=o[U+2],N.normalize().multiplyScalar(D),o[U+0]=N.x,o[U+1]=N.y,o[U+2]=N.z}function y(){let D=new q;for(let N=0;N<o.length;N+=3){D.x=o[N+0],D.y=o[N+1],D.z=o[N+2];let U=x(D)/2/Math.PI+.5,B=T(D)/Math.PI+.5;u.push(U,1-B)}w(),M()}function M(){for(let D=0;D<u.length;D+=6){let N=u[D+0],U=u[D+2],B=u[D+4],O=Math.max(N,U,B),k=Math.min(N,U,B);O>.9&&k<.1&&(N<.2&&(u[D+0]+=1),U<.2&&(u[D+2]+=1),B<.2&&(u[D+4]+=1))}}function _(D){o.push(D.x,D.y,D.z)}function g(D,N){let U=D*3;N.x=e[U+0],N.y=e[U+1],N.z=e[U+2]}function w(){let D=new q,N=new q,U=new q,B=new q,O=new ct,k=new ct,W=new ct;for(let P=0,I=0;P<o.length;P+=9,I+=6){D.set(o[P+0],o[P+1],o[P+2]),N.set(o[P+3],o[P+4],o[P+5]),U.set(o[P+6],o[P+7],o[P+8]),O.set(u[I+0],u[I+1]),k.set(u[I+2],u[I+3]),W.set(u[I+4],u[I+5]),B.copy(D).add(N).add(U).divideScalar(3);let G=x(B);R(O,I+0,D,G),R(k,I+2,N,G),R(W,I+4,U,G)}}function R(D,N,U,B){B<0&&D.x===1&&(u[N]=D.x-1),U.x===0&&U.z===0&&(u[N]=B/2/Math.PI+.5)}function x(D){return Math.atan2(D.z,-D.x)}function T(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),o=0;t.push(0);for(let u=1;u<=e;u++)n=this.getPoint(u/e),o+=n.distanceTo(a),t.push(o),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,o=n.length,u;t?u=t:u=e*n[o-1];let h=0,m=o-1,d;for(;h<=m;)if(a=Math.floor(h+(m-h)/2),d=n[a]-u,d<0)h=a+1;else if(d>0)m=a-1;else{m=a;break}if(a=m,n[a]===u)return a/(o-1);let y=n[a],_=n[a+1]-y,g=(u-y)/_;return(a+g)/(o-1)}getTangent(e,t){let a=e-1e-4,o=e+1e-4;a<0&&(a=0),o>1&&(o=1);let u=this.getPoint(a),h=this.getPoint(o),m=t||(u.isVector2?new ct:new q);return m.copy(h).sub(u).normalize(),m}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,a=[],o=[],u=[],h=new q,m=new Bt;for(let g=0;g<=e;g++){let w=g/e;a[g]=this.getTangentAt(w,new q)}o[0]=new q,u[0]=new q;let d=Number.MAX_VALUE,y=Math.abs(a[0].x),M=Math.abs(a[0].y),_=Math.abs(a[0].z);y<=d&&(d=y,n.set(1,0,0)),M<=d&&(d=M,n.set(0,1,0)),_<=d&&n.set(0,0,1),h.crossVectors(a[0],n).normalize(),o[0].crossVectors(a[0],h),u[0].crossVectors(a[0],o[0]);for(let g=1;g<=e;g++){if(o[g]=o[g-1].clone(),u[g]=u[g-1].clone(),h.crossVectors(a[g-1],a[g]),h.length()>Number.EPSILON){h.normalize();let w=Math.acos(Pt(a[g-1].dot(a[g]),-1,1));o[g].applyMatrix4(m.makeRotationAxis(h,w))}u[g].crossVectors(a[g],o[g])}if(t===!0){let g=Math.acos(Pt(o[0].dot(o[e]),-1,1));g/=e,a[0].dot(h.crossVectors(o[0],o[e]))>0&&(g=-g);for(let w=1;w<=e;w++)o[w].applyMatrix4(m.makeRotationAxis(a[w],g*w)),u[w].crossVectors(a[w],o[w])}return{tangents:a,normals:o,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends cn{constructor(e=0,t=0,n=1,a=1,o=0,u=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=o,this.aEndAngle=u,this.aClockwise=h,this.aRotation=m}getPoint(e,t=new ct){let n=t,a=Math.PI*2,o=this.aEndAngle-this.aStartAngle,u=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=a;for(;o>a;)o-=a;o<Number.EPSILON&&(u?o=0:o=a),this.aClockwise===!0&&!u&&(o===a?o=-a:o=o-a);let h=this.aStartAngle+e*o,m=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let y=Math.cos(this.aRotation),M=Math.sin(this.aRotation),_=m-this.aX,g=d-this.aY;m=_*y-g*M+this.aX,d=_*M+g*y+this.aY}return n.set(m,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends io{constructor(e,t,n,a,o,u){super(e,t,n,n,a,o,u),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let s=0,e=0,t=0,n=0;function a(o,u,h,m){s=o,e=h,t=-3*o+3*u-2*h-m,n=2*o-2*u+h+m}return{initCatmullRom:function(o,u,h,m,d){a(u,h,d*(h-o),d*(m-u))},initNonuniformCatmullRom:function(o,u,h,m,d,y,M){let _=(u-o)/d-(h-o)/(d+y)+(h-u)/y,g=(h-u)/y-(m-u)/(y+M)+(m-h)/M;_*=y,g*=y,a(u,h,_,g)},calc:function(o){let u=o*o,h=u*o;return s+e*o+t*u+n*h}}}var Pc=new q,Jf=new Eh,$f=new Eh,Kf=new Eh,ns=class extends cn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new q){let n=t,a=this.points,o=a.length,u=(o-(this.closed?0:1))*e,h=Math.floor(u),m=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:m===0&&h===o-1&&(h=o-2,m=1);let d,y;this.closed||h>0?d=a[(h-1)%o]:(Pc.subVectors(a[0],a[1]).add(a[0]),d=Pc);let M=a[h%o],_=a[(h+1)%o];if(this.closed||h+2<o?y=a[(h+2)%o]:(Pc.subVectors(a[o-1],a[o-2]).add(a[o-1]),y=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,w=Math.pow(d.distanceToSquared(M),g),R=Math.pow(M.distanceToSquared(_),g),x=Math.pow(_.distanceToSquared(y),g);R<1e-4&&(R=1),w<1e-4&&(w=R),x<1e-4&&(x=R),Jf.initNonuniformCatmullRom(d.x,M.x,_.x,y.x,w,R,x),$f.initNonuniformCatmullRom(d.y,M.y,_.y,y.y,w,R,x),Kf.initNonuniformCatmullRom(d.z,M.z,_.z,y.z,w,R,x)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(d.x,M.x,_.x,y.x,this.tension),$f.initCatmullRom(d.y,M.y,_.y,y.y,this.tension),Kf.initCatmullRom(d.z,M.z,_.z,y.z,this.tension));return n.set(Jf.calc(m),$f.calc(m),Kf.calc(m)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new q().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function m0(s,e,t,n,a){let o=(n-e)*.5,u=(a-t)*.5,h=s*s,m=s*h;return(2*t-2*n+o+u)*m+(-3*t+3*n-2*o-u)*h+o*s+t}function ux(s,e){let t=1-s;return t*t*e}function fx(s,e){return 2*(1-s)*s*e}function hx(s,e){return s*s*e}function Dr(s,e,t,n){return ux(s,e)+fx(s,t)+hx(s,n)}function dx(s,e){let t=1-s;return t*t*t*e}function px(s,e){let t=1-s;return 3*t*t*s*e}function mx(s,e){return 3*(1-s)*s*s*e}function gx(s,e){return s*s*s*e}function Nr(s,e,t,n,a){return dx(s,e)+px(s,t)+mx(s,n)+gx(s,a)}var Kc=class extends cn{constructor(e=new ct,t=new ct,n=new ct,a=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new ct){let n=t,a=this.v0,o=this.v1,u=this.v2,h=this.v3;return n.set(Nr(e,a.x,o.x,u.x,h.x),Nr(e,a.y,o.y,u.y,h.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends cn{constructor(e=new q,t=new q,n=new q,a=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new q){let n=t,a=this.v0,o=this.v1,u=this.v2,h=this.v3;return n.set(Nr(e,a.x,o.x,u.x,h.x),Nr(e,a.y,o.y,u.y,h.y),Nr(e,a.z,o.z,u.z,h.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends cn{constructor(e=new ct,t=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ct){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ct){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends cn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends cn{constructor(e=new ct,t=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ct){let n=t,a=this.v0,o=this.v1,u=this.v2;return n.set(Dr(e,a.x,o.x,u.x),Dr(e,a.y,o.y,u.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends cn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,a=this.v0,o=this.v1,u=this.v2;return n.set(Dr(e,a.x,o.x,u.x),Dr(e,a.y,o.y,u.y),Dr(e,a.z,o.z,u.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ct){let n=t,a=this.points,o=(a.length-1)*e,u=Math.floor(o),h=o-u,m=a[u===0?u:u-1],d=a[u],y=a[u>a.length-2?a.length-1:u+1],M=a[u>a.length-3?a.length-1:u+2];return n.set(m0(h,m.x,d.x,y.x,M.x),m0(h,m.y,d.y,y.y,M.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new ct().fromArray(a))}return this}},xx=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:ns,CubicBezierCurve:Kc,CubicBezierCurve3:Qc,EllipseCurve:io,LineCurve:jc,LineCurve3:el,QuadraticBezierCurve:tl,QuadraticBezierCurve3:no,SplineCurve:il});var so=class s extends Jc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ln=class s extends Zt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let o=e/2,u=t/2,h=Math.floor(n),m=Math.floor(a),d=h+1,y=m+1,M=e/h,_=t/m,g=[],w=[],R=[],x=[];for(let T=0;T<y;T++){let D=T*_-u;for(let N=0;N<d;N++){let U=N*M-o;w.push(U,-D,0),R.push(0,0,1),x.push(N/h),x.push(1-T/m)}}for(let T=0;T<m;T++)for(let D=0;D<h;D++){let N=D+d*T,U=D+d*(T+1),B=D+1+d*(T+1),O=D+1+d*T;g.push(N,U,O),g.push(U,B,O)}this.setIndex(g),this.setAttribute("position",new Mt(w,3)),this.setAttribute("normal",new Mt(R,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class s extends Zt{constructor(e=1,t=32,n=16,a=0,o=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:o,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let m=Math.min(u+h,Math.PI),d=0,y=[],M=new q,_=new q,g=[],w=[],R=[],x=[];for(let T=0;T<=n;T++){let D=[],N=T/n,U=0;T===0&&u===0?U=.5/t:T===n&&m===Math.PI&&(U=-.5/t);for(let B=0;B<=t;B++){let O=B/t;M.x=-e*Math.cos(a+O*o)*Math.sin(u+N*h),M.y=e*Math.cos(u+N*h),M.z=e*Math.sin(a+O*o)*Math.sin(u+N*h),w.push(M.x,M.y,M.z),_.copy(M).normalize(),R.push(_.x,_.y,_.z),x.push(O+U,1-N),D.push(d++)}y.push(D)}for(let T=0;T<n;T++)for(let D=0;D<t;D++){let N=y[T][D+1],U=y[T][D],B=y[T+1][D],O=y[T+1][D+1];(T!==0||u>0)&&g.push(N,U,O),(T!==n-1||m<Math.PI)&&g.push(U,B,O)}this.setIndex(g),this.setAttribute("position",new Mt(w,3)),this.setAttribute("normal",new Mt(R,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sa=class s extends Zt{constructor(e=1,t=.4,n=12,a=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:o},n=Math.floor(n),a=Math.floor(a);let u=[],h=[],m=[],d=[],y=new q,M=new q,_=new q;for(let g=0;g<=n;g++)for(let w=0;w<=a;w++){let R=w/a*o,x=g/n*Math.PI*2;M.x=(e+t*Math.cos(x))*Math.cos(R),M.y=(e+t*Math.cos(x))*Math.sin(R),M.z=t*Math.sin(x),h.push(M.x,M.y,M.z),y.x=e*Math.cos(R),y.y=e*Math.sin(R),_.subVectors(M,y).normalize(),m.push(_.x,_.y,_.z),d.push(w/a),d.push(g/n)}for(let g=1;g<=n;g++)for(let w=1;w<=a;w++){let R=(a+1)*g+w-1,x=(a+1)*(g-1)+w-1,T=(a+1)*(g-1)+w,D=(a+1)*g+w;u.push(R,x,D),u.push(x,T,D)}this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ao=class s extends Zt{constructor(e=new no(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,a=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:o};let u=e.computeFrenetFrames(t,o);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;let h=new q,m=new q,d=new ct,y=new q,M=[],_=[],g=[],w=[];R(),this.setIndex(w),this.setAttribute("position",new Mt(M,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2));function R(){for(let N=0;N<t;N++)x(N);x(o===!1?t:0),D(),T()}function x(N){y=e.getPointAt(N/t,y);let U=u.normals[N],B=u.binormals[N];for(let O=0;O<=a;O++){let k=O/a*Math.PI*2,W=Math.sin(k),P=-Math.cos(k);m.x=P*U.x+W*B.x,m.y=P*U.y+W*B.y,m.z=P*U.z+W*B.z,m.normalize(),_.push(m.x,m.y,m.z),h.x=y.x+n*m.x,h.y=y.y+n*m.y,h.z=y.z+n*m.z,M.push(h.x,h.y,h.z)}}function T(){for(let N=1;N<=t;N++)for(let U=1;U<=a;U++){let B=(a+1)*(N-1)+(U-1),O=(a+1)*N+(U-1),k=(a+1)*N+U,W=(a+1)*(N-1)+U;w.push(B,O,W),w.push(O,k,W)}}function D(){for(let N=0;N<=t;N++)for(let U=0;U<=a;U++)d.x=N/t,d.y=U/a,g.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new xx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ri=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Is=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function vx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var aa=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],o=t[n-1];i:{e:{let u;t:{n:if(!(e<a)){for(let h=n+2;;){if(a===void 0){if(e<o)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=a,a=t[++n],e<a)break e}u=t.length;break t}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let m=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===m)break;if(a=o,o=t[--n-1],e>=o)break e}u=n,n=0;break t}break i}for(;n<u;){let h=n+u>>>1;e<t[h]?u=h:n=h+1}if(a=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,a)}return this.interpolate_(n,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,o=e*a;for(let u=0;u!==a;++u)t[u]=n[o+u];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends aa{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let a=this.parameterPositions,o=e-2,u=e+1,h=a[o],m=a[u];if(h===void 0)switch(this.getSettings_().endingStart){case th:o=e,h=2*t-n;break;case ih:o=a.length-2,h=t+a[o]-a[o+1];break;default:o=e,h=n}if(m===void 0)switch(this.getSettings_().endingEnd){case th:u=e,m=2*n-t;break;case ih:u=1,m=n+a[1]-a[0];break;default:u=e-1,m=t}let d=(n-t)*.5,y=this.valueSize;this._weightPrev=d/(t-h),this._weightNext=d/(m-n),this._offsetPrev=o*y,this._offsetNext=u*y}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=e*h,d=m-h,y=this._offsetPrev,M=this._offsetNext,_=this._weightPrev,g=this._weightNext,w=(n-t)/(a-t),R=w*w,x=R*w,T=-_*x+2*_*R-_*w,D=(1+_)*x+(-1.5-2*_)*R+(-.5+_)*w+1,N=(-1-g)*x+(1.5+g)*R+.5*w,U=g*x-g*R;for(let B=0;B!==h;++B)o[B]=T*u[y+B]+D*u[d+B]+N*u[m+B]+U*u[M+B];return o}},rl=class extends aa{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=e*h,d=m-h,y=(n-t)/(a-t),M=1-y;for(let _=0;_!==h;++_)o[_]=u[d+_]*M+u[m+_]*y;return o}},ol=class extends aa{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lc(t,this.TimeBufferType),this.values=Lc(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lc(e.times,Array),values:Lc(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case zc:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _t("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){let n=this.times,a=n.length,o=0,u=a-1;for(;o!==a&&n[o]<e;)++o;for(;u!==-1&&n[u]>t;)--u;if(++u,o!==0||u!==a){o>=u&&(u=Math.max(u,1),o=u-1);let h=this.getValueSize();this.times=n.slice(o,u),this.values=this.values.slice(o*h,u*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,o=n.length;o===0&&(Lt("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let h=0;h!==o;h++){let m=n[h];if(typeof m=="number"&&isNaN(m)){Lt("KeyframeTrack: Time is not a valid number.",this,h,m),e=!1;break}if(u!==null&&u>m){Lt("KeyframeTrack: Out of order keys.",this,h,m,u),e=!1;break}u=m}if(a!==void 0&&vx(a))for(let h=0,m=a.length;h!==m;++h){let d=a[h];if(isNaN(d)){Lt("KeyframeTrack: Value is not a valid number.",this,h,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Dc,o=e.length-1,u=1;for(let h=1;h<o;++h){let m=!1,d=e[h],y=e[h+1];if(d!==y&&(h!==1||d!==e[0]))if(a)m=!0;else{let M=h*n,_=M-n,g=M+n;for(let w=0;w!==n;++w){let R=t[M+w];if(R!==t[_+w]||R!==t[g+w]){m=!0;break}}}if(m){if(h!==u){e[u]=e[h];let M=h*n,_=u*n;for(let g=0;g!==n;++g)t[_+g]=t[M+g]}++u}}if(o>0){e[u]=e[o];for(let h=o*n,m=u*n,d=0;d!==n;++d)t[m+d]=t[h+d];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=zc;var Ps=class extends nn{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ur;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};cl.prototype.ValueTypeName="color";var ll=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};ll.prototype.ValueTypeName="number";var ul=class extends aa{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let o=this.resultBuffer,u=this.sampleValues,h=this.valueSize,m=(n-t)/(a-t),d=e*h;for(let y=d+h;d!==y;d+=4)ts.slerpFlat(o,0,u,d-h,u,d,m);return o}},ro=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends nn{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ur;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};fl.prototype.ValueTypeName="vector";var hl=class{constructor(e,t,n){let a=this,o=!1,u=0,h=0,m,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(y){h++,o===!1&&a.onStart!==void 0&&a.onStart(y,u,h),o=!0},this.itemEnd=function(y){u++,a.onProgress!==void 0&&a.onProgress(y,u,h),u===h&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(y){a.onError!==void 0&&a.onError(y)},this.resolveURL=function(y){return m?m(y):y},this.setURLModifier=function(y){return m=y,this},this.addHandler=function(y,M){return d.push(y,M),this},this.removeHandler=function(y){let M=d.indexOf(y);return M!==-1&&d.splice(M,2),this},this.getHandler=function(y){for(let M=0,_=d.length;M<_;M+=2){let g=d[M],w=d[M+1];if(g.global&&(g.lastIndex=0),g.test(y))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new hl,dl=class{constructor(e){this.manager=e!==void 0?e:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,o){n.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends vi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Qf=new Bt,g0=new q,x0=new q,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;g0.setFromMatrixPosition(e.matrixWorld),t.position.copy(g0),x0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(x0),t.updateMatrixWorld(),Qf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var v0=new Bt,Lr=new q,jf=new q,rh=class extends pl{constructor(){super(new Pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,a=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),jf.copy(n.position),jf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jf),n.updateMatrixWorld(),a.makeTranslation(-Lr.x,-Lr.y,-Lr.z),v0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(v0,n.coordinateSystem,n.reversedDepth)}},Ds=class extends oo{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},co=class extends qr{constructor(e=-1,t=1,n=1,a=-1,o=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=o,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,o,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=n-e,u=n+e,h=a+t,m=a-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,u=o+d*this.view.width,h-=y*this.view.offsetY,m=h-y*this.view.height}this.projectionMatrix.makeOrthographic(o,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends pl{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ml=class extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ch="\\[\\]\\.:\\/",_x=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",yx="[^"+Ch.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Mx=/(WCOD+)?/.source.replace("WCOD",yx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Ax=new RegExp("^"+bx+Mx+Sx+Tx+"$"),wx=["material","materials","bones","map"],ch=class{constructor(e,t,n){let a=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=n.length;a!==o;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=n.nodeName.substring(a+1);wx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let u=0;u<o.length;u++){let h=o[u];if(h.name===t||h.uuid===t)return h;let m=n(h.children);if(m)return m}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,o=n.length;a!==o;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,o=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let y=0;y<e.length;y++)if(e[y].name===d){d=y;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let u=e[a];if(u===void 0){let d=t.nodeName;Lt("PropertyBinding: Trying to update property for track: "+d+"."+a+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}m=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=o}else u.fromArray!==void 0&&u.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(m=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=a;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=ch;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);function Ih(s,e,t,n){let a=Ex(n);switch(t){case _h:return s*e;case Pl:return s*e/a.components*a.byteLength;case Ll:return s*e/a.components*a.byteLength;case Dl:return s*e*2/a.components*a.byteLength;case Nl:return s*e*2/a.components*a.byteLength;case yh:return s*e*3/a.components*a.byteLength;case un:return s*e*4/a.components*a.byteLength;case Ul:return s*e*4/a.components*a.byteLength;case ho:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Bl:return Math.max(s,16)*Math.max(e,8)/4;case Fl:case zl:return Math.max(s,8)*Math.max(e,8)/2;case kl:case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case eu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case tu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nu:case su:case au:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ru:case ou:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cu:case lu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(s){switch(s){case xn:case mh:return{byteLength:1,components:1};case Ka:case gh:case ca:return{byteLength:2,components:1};case Rl:case Il:return{byteLength:2,components:4};case Fs:case Cl:case vn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window!="undefined"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pm(){let s=null,e=!1,t=null,n=null;function a(o,u){t(o,u),n=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function Rx(s){let e=new WeakMap;function t(h,m){let d=h.array,y=h.usage,M=d.byteLength,_=s.createBuffer();s.bindBuffer(m,_),s.bufferData(m,d,y),h.onUploadCallback();let g;if(d instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array!="undefined"&&d instanceof Float16Array)g=s.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=s.SHORT;else if(d instanceof Uint32Array)g=s.UNSIGNED_INT;else if(d instanceof Int32Array)g=s.INT;else if(d instanceof Int8Array)g=s.BYTE;else if(d instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:M}}function n(h,m,d){let y=m.array,M=m.updateRanges;if(s.bindBuffer(d,h),M.length===0)s.bufferSubData(d,0,y);else{M.sort((g,w)=>g.start-w.start);let _=0;for(let g=1;g<M.length;g++){let w=M[_],R=M[g];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++_,M[_]=R)}M.length=_+1;for(let g=0,w=M.length;g<w;g++){let R=M[g];s.bufferSubData(d,R.start*y.BYTES_PER_ELEMENT,y,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=e.get(h);if(d===void 0)e.set(h,t(h,m));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,m),d.version=h.version}}return{get:a,remove:o,update:u}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,e2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t2=`vec3 transformedNormal = objectNormal;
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
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r2="gl_FragColor = linearToOutputTexel( gl_FragColor );",o2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h2=`#ifdef USE_ENVMAP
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
#endif`,d2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x2=`#ifdef USE_GRADIENTMAP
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
}`,v2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b2=`uniform bool receiveShadow;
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
#endif`,M2=`#ifdef USE_ENVMAP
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
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E2=`PhysicalMaterial material;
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
#endif`,C2=`uniform sampler2D dfgLUT;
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
}`,R2=`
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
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
#endif`,P2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B2=`#if defined( USE_POINTS_UV )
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
#endif`,k2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`#ifdef USE_MORPHTARGETS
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
#endif`,X2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q2=`#ifdef USE_NORMALMAP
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
#endif`,j2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p3=`float getShadowMask() {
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
}`,m3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g3=`#ifdef USE_SKINNING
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
#endif`,x3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v3=`#ifdef USE_SKINNING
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
#endif`,_3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S3=`#ifdef USE_TRANSMISSION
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
#endif`,T3=`#ifdef USE_TRANSMISSION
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
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I3=`uniform sampler2D t2D;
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U3=`#include <common>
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
}`,F3=`#if DEPTH_PACKING == 3200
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
}`,O3=`#define DISTANCE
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
}`,z3=`#define DISTANCE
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
}`,B3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V3=`uniform float scale;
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
}`,G3=`uniform vec3 diffuse;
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
}`,H3=`#include <common>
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
}`,W3=`uniform vec3 diffuse;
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
}`,q3=`#define LAMBERT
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
}`,X3=`#define LAMBERT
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
}`,Y3=`#define MATCAP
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
}`,Z3=`#define MATCAP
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
}`,J3=`#define NORMAL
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
}`,$3=`#define NORMAL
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
}`,K3=`#define PHONG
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
}`,Q3=`#define PHONG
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
}`,j3=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,iv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Ix,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:zx,batching_vertex:Bx,begin_vertex:kx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Hx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:qx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Zx,color_fragment:Jx,color_pars_fragment:$x,color_pars_vertex:Kx,color_vertex:Qx,common:jx,cube_uv_reflection_fragment:e2,defaultnormal_vertex:t2,displacementmap_pars_vertex:i2,displacementmap_vertex:n2,emissivemap_fragment:s2,emissivemap_pars_fragment:a2,colorspace_fragment:r2,colorspace_pars_fragment:o2,envmap_fragment:c2,envmap_common_pars_fragment:l2,envmap_pars_fragment:u2,envmap_pars_vertex:f2,envmap_physical_pars_fragment:M2,envmap_vertex:h2,fog_vertex:d2,fog_pars_vertex:p2,fog_fragment:m2,fog_pars_fragment:g2,gradientmap_pars_fragment:x2,lightmap_pars_fragment:v2,lights_lambert_fragment:_2,lights_lambert_pars_fragment:y2,lights_pars_begin:b2,lights_toon_fragment:S2,lights_toon_pars_fragment:T2,lights_phong_fragment:A2,lights_phong_pars_fragment:w2,lights_physical_fragment:E2,lights_physical_pars_fragment:C2,lights_fragment_begin:R2,lights_fragment_maps:I2,lights_fragment_end:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:D2,logdepthbuf_pars_vertex:N2,logdepthbuf_vertex:U2,map_fragment:F2,map_pars_fragment:O2,map_particle_fragment:z2,map_particle_pars_fragment:B2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:V2,morphinstance_vertex:G2,morphcolor_vertex:H2,morphnormal_vertex:W2,morphtarget_pars_vertex:q2,morphtarget_vertex:X2,normal_fragment_begin:Y2,normal_fragment_maps:Z2,normal_pars_fragment:J2,normal_pars_vertex:$2,normal_vertex:K2,normalmap_pars_fragment:Q2,clearcoat_normal_fragment_begin:j2,clearcoat_normal_fragment_maps:e3,clearcoat_pars_fragment:t3,iridescence_pars_fragment:i3,opaque_fragment:n3,packing:s3,premultiplied_alpha_fragment:a3,project_vertex:r3,dithering_fragment:o3,dithering_pars_fragment:c3,roughnessmap_fragment:l3,roughnessmap_pars_fragment:u3,shadowmap_pars_fragment:f3,shadowmap_pars_vertex:h3,shadowmap_vertex:d3,shadowmask_pars_fragment:p3,skinbase_vertex:m3,skinning_pars_vertex:g3,skinning_vertex:x3,skinnormal_vertex:v3,specularmap_fragment:_3,specularmap_pars_fragment:y3,tonemapping_fragment:b3,tonemapping_pars_fragment:M3,transmission_fragment:S3,transmission_pars_fragment:T3,uv_pars_fragment:A3,uv_pars_vertex:w3,uv_vertex:E3,worldpos_vertex:C3,background_vert:R3,background_frag:I3,backgroundCube_vert:P3,backgroundCube_frag:L3,cube_vert:D3,cube_frag:N3,depth_vert:U3,depth_frag:F3,distanceRGBA_vert:O3,distanceRGBA_frag:z3,equirect_vert:B3,equirect_frag:k3,linedashed_vert:V3,linedashed_frag:G3,meshbasic_vert:H3,meshbasic_frag:W3,meshlambert_vert:q3,meshlambert_frag:X3,meshmatcap_vert:Y3,meshmatcap_frag:Z3,meshnormal_vert:J3,meshnormal_frag:$3,meshphong_vert:K3,meshphong_frag:Q3,meshphysical_vert:j3,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:iv,points_vert:nv,points_frag:sv,shadow_vert:av,shadow_frag:rv,sprite_vert:ov,sprite_frag:cv},Be={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Dn={basic:{uniforms:Oi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Oi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Oi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Oi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Oi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Oi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Oi([Be.points,Be.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Oi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Oi([Be.common,Be.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Oi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Oi([Be.sprite,Be.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Oi([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Oi([Be.lights,Be.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Dn.physical={uniforms:Oi([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var uu={r:0,b:0,g:0},ua=new gn,lv=new Bt;function uv(s,e,t,n,a,o,u){let h=new vt(0),m=o===!0?0:1,d,y,M=null,_=0,g=null;function w(N){let U=N.isScene===!0?N.background:null;return U&&U.isTexture&&(U=(N.backgroundBlurriness>0?t:e).get(U)),U}function R(N){let U=!1,B=w(N);B===null?T(h,m):B&&B.isColor&&(T(B,1),U=!0);let O=s.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(s.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(N,U){let B=w(U);B&&(B.isCubeTexture||B.mapping===uo)?(y===void 0&&(y=new mt(new Es(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:la(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(O,k,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(y)),ua.copy(U.backgroundRotation),ua.x*=-1,ua.y*=-1,ua.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),y.material.uniforms.envMap.value=B,y.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(ua)),y.material.toneMapped=Ot.getTransfer(B.colorSpace)!==qt,(M!==B||_!==B.version||g!==s.toneMapping)&&(y.material.needsUpdate=!0,M=B,_=B.version,g=s.toneMapping),y.layers.enableAll(),N.unshift(y,y.geometry,y.material,0,0,null)):B&&B.isTexture&&(d===void 0&&(d=new mt(new ln(2,2),new $i({name:"BackgroundMaterial",uniforms:la(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=B,d.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,d.material.toneMapped=Ot.getTransfer(B.colorSpace)!==qt,B.matrixAutoUpdate===!0&&B.updateMatrix(),d.material.uniforms.uvTransform.value.copy(B.matrix),(M!==B||_!==B.version||g!==s.toneMapping)&&(d.material.needsUpdate=!0,M=B,_=B.version,g=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function T(N,U){N.getRGB(uu,wh(s)),n.buffers.color.setClear(uu.r,uu.g,uu.b,U,u)}function D(){y!==void 0&&(y.geometry.dispose(),y.material.dispose(),y=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,U=1){h.set(N),m=U,T(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,T(h,m)},render:R,addToRenderList:x,dispose:D}}function fv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},a=_(null),o=a,u=!1;function h(I,G,ee,ne,ce){let me=!1,ue=M(ne,ee,G);o!==ue&&(o=ue,d(o.object)),me=g(I,ne,ee,ce),me&&w(I,ne,ee,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(me||u)&&(u=!1,U(I,G,ee,ne),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function m(){return s.createVertexArray()}function d(I){return s.bindVertexArray(I)}function y(I){return s.deleteVertexArray(I)}function M(I,G,ee){let ne=ee.wireframe===!0,ce=n[I.id];ce===void 0&&(ce={},n[I.id]=ce);let me=ce[G.id];me===void 0&&(me={},ce[G.id]=me);let ue=me[ne];return ue===void 0&&(ue=_(m()),me[ne]=ue),ue}function _(I){let G=[],ee=[],ne=[];for(let ce=0;ce<t;ce++)G[ce]=0,ee[ce]=0,ne[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ee,attributeDivisors:ne,object:I,attributes:{},index:null}}function g(I,G,ee,ne){let ce=o.attributes,me=G.attributes,ue=0,Pe=ee.getAttributes();for(let X in Pe)if(Pe[X].location>=0){let Ce=ce[X],nt=me[X];if(nt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),Ce===void 0||Ce.attribute!==nt||nt&&Ce.data!==nt.data)return!0;ue++}return o.attributesNum!==ue||o.index!==ne}function w(I,G,ee,ne){let ce={},me=G.attributes,ue=0,Pe=ee.getAttributes();for(let X in Pe)if(Pe[X].location>=0){let Ce=me[X];Ce===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Ce=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Ce=I.instanceColor));let nt={};nt.attribute=Ce,Ce&&Ce.data&&(nt.data=Ce.data),ce[X]=nt,ue++}o.attributes=ce,o.attributesNum=ue,o.index=ne}function R(){let I=o.newAttributes;for(let G=0,ee=I.length;G<ee;G++)I[G]=0}function x(I){T(I,0)}function T(I,G){let ee=o.newAttributes,ne=o.enabledAttributes,ce=o.attributeDivisors;ee[I]=1,ne[I]===0&&(s.enableVertexAttribArray(I),ne[I]=1),ce[I]!==G&&(s.vertexAttribDivisor(I,G),ce[I]=G)}function D(){let I=o.newAttributes,G=o.enabledAttributes;for(let ee=0,ne=G.length;ee<ne;ee++)G[ee]!==I[ee]&&(s.disableVertexAttribArray(ee),G[ee]=0)}function N(I,G,ee,ne,ce,me,ue){ue===!0?s.vertexAttribIPointer(I,G,ee,ce,me):s.vertexAttribPointer(I,G,ee,ne,ce,me)}function U(I,G,ee,ne){R();let ce=ne.attributes,me=ee.getAttributes(),ue=G.defaultAttributeValues;for(let Pe in me){let X=me[Pe];if(X.location>=0){let we=ce[Pe];if(we===void 0&&(Pe==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),Pe==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),we!==void 0){let Ce=we.normalized,nt=we.itemSize,yt=e.get(we);if(yt===void 0)continue;let $=yt.buffer,fe=yt.type,Te=yt.bytesPerElement,K=fe===s.INT||fe===s.UNSIGNED_INT||we.gpuType===Cl;if(we.isInterleavedBufferAttribute){let de=we.data,ve=de.stride,ke=we.offset;if(de.isInstancedInterleavedBuffer){for(let Oe=0;Oe<X.locationSize;Oe++)T(X.location+Oe,de.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)x(X.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Oe=0;Oe<X.locationSize;Oe++)N(X.location+Oe,nt/X.locationSize,fe,Ce,ve*Te,(ke+nt/X.locationSize*Oe)*Te,K)}else{if(we.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)T(X.location+de,we.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let de=0;de<X.locationSize;de++)x(X.location+de);s.bindBuffer(s.ARRAY_BUFFER,$);for(let de=0;de<X.locationSize;de++)N(X.location+de,nt/X.locationSize,fe,Ce,nt*Te,nt/X.locationSize*de*Te,K)}}else if(ue!==void 0){let Ce=ue[Pe];if(Ce!==void 0)switch(Ce.length){case 2:s.vertexAttrib2fv(X.location,Ce);break;case 3:s.vertexAttrib3fv(X.location,Ce);break;case 4:s.vertexAttrib4fv(X.location,Ce);break;default:s.vertexAttrib1fv(X.location,Ce)}}}}D()}function B(){W();for(let I in n){let G=n[I];for(let ee in G){let ne=G[ee];for(let ce in ne)y(ne[ce].object),delete ne[ce];delete G[ee]}delete n[I]}}function O(I){if(n[I.id]===void 0)return;let G=n[I.id];for(let ee in G){let ne=G[ee];for(let ce in ne)y(ne[ce].object),delete ne[ce];delete G[ee]}delete n[I.id]}function k(I){for(let G in n){let ee=n[G];if(ee[I.id]===void 0)continue;let ne=ee[I.id];for(let ce in ne)y(ne[ce].object),delete ne[ce];delete ee[I.id]}}function W(){P(),u=!0,o!==a&&(o=a,d(o.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:W,resetDefaultState:P,dispose:B,releaseStatesOfGeometry:O,releaseStatesOfProgram:k,initAttributes:R,enableAttribute:x,disableUnusedAttributes:D}}function hv(s,e,t){let n;function a(d){n=d}function o(d,y){s.drawArrays(n,d,y),t.update(y,n,1)}function u(d,y,M){M!==0&&(s.drawArraysInstanced(n,d,y,M),t.update(y,n,M))}function h(d,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,y,0,M);let g=0;for(let w=0;w<M;w++)g+=y[w];t.update(g,n,1)}function m(d,y,M,_){if(M===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let w=0;w<d.length;w++)u(d[w],y[w],_[w]);else{g.multiDrawArraysInstancedWEBGL(n,d,0,y,0,_,0,M);let w=0;for(let R=0;R<M;R++)w+=y[R]*_[R];t.update(w,n,1)}}this.setMode=a,this.render=o,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function dv(s,e,t,n){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(k){return!(k!==un&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(k){let W=k===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==xn&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==vn&&!W)}function m(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",y=m(d);y!==d&&(_t("WebGLRenderer:",d,"not supported, using",y,"instead."),d=y);let M=t.logarithmicDepthBuffer===!0,_=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),T=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),U=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=w>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:M,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:x,maxAttributes:T,maxVertexUniforms:D,maxVaryings:N,maxFragmentUniforms:U,vertexTextures:B,maxSamples:O}}function pv(s){let e=this,t=null,n=0,a=!1,o=!1,u=new Tn,h=new Tt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(M,_){let g=M.length!==0||_||n!==0||a;return a=_,n=M.length,g},this.beginShadows=function(){o=!0,y(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(M,_){t=y(M,_,0)},this.setState=function(M,_,g){let w=M.clippingPlanes,R=M.clipIntersection,x=M.clipShadows,T=s.get(M);if(!a||w===null||w.length===0||o&&!x)o?y(null):d();else{let D=o?0:n,N=D*4,U=T.clippingState||null;m.value=U,U=y(w,_,N,g);for(let B=0;B!==N;++B)U[B]=t[B];T.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=D}};function d(){m.value!==t&&(m.value=t,m.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function y(M,_,g,w){let R=M!==null?M.length:0,x=null;if(R!==0){if(x=m.value,w!==!0||x===null){let T=g+R*4,D=_.matrixWorldInverse;h.getNormalMatrix(D),(x===null||x.length<T)&&(x=new Float32Array(T));for(let N=0,U=g;N!==R;++N,U+=4)u.copy(M[N]).applyMatrix4(D,h),u.normal.toArray(x,U),x[U+3]=u.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function mv(s){let e=new WeakMap;function t(u,h){return h===Al?u.mapping=ra:h===wl&&(u.mapping=oa),u}function n(u){if(u&&u.isTexture){let h=u.mapping;if(h===Al||h===wl)if(e.has(u)){let m=e.get(u).texture;return t(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let d=new Wc(m.height);return d.fromEquirectangularTexture(s,u),e.set(u,d),u.addEventListener("dispose",a),t(d.texture,u.mapping)}else return null}}return u}function a(u){let h=u.target;h.removeEventListener("dispose",a);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var Os=4,lm=[.125,.215,.35,.446,.526,.582],ha=20,gv=256,vo=new co,um=new vt,Ph=null,Lh=0,Dh=0,Nh=!1,xv=new q,ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,o={}){let{size:u=256,position:h=xv}=o;Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,n,a,m,h),t>0&&this._blur(m,0,0,t),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Lh,Dh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ra||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ca,format:un,colorSpace:ia,depthBuffer:!1},a=fm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fm(e,t,n);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vv(o)),this._blurMaterial=yv(o,e,t),this._ggxMaterial=_v(o,e,t)}return a}_compileMaterial(e){let t=new mt(new Zt,e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,a,o){let m=new Pi(90,1,t,n),d=[1,-1,1,1,1,1],y=[1,1,1,-1,-1,-1],M=this._renderer,_=M.autoClear,g=M.toneMapping;M.getClearColor(um),M.toneMapping=ss,M.autoClear=!1,M.state.buffers.depth.getReversed()&&(M.setRenderTarget(a),M.clearDepth(),M.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new Es,new ei({name:"PMREM.Background",side:Li,depthWrite:!1,depthTest:!1})));let R=this._backgroundBox,x=R.material,T=!1,D=e.background;D?D.isColor&&(x.color.copy(D),e.background=null,T=!0):(x.color.copy(um),T=!0);for(let N=0;N<6;N++){let U=N%3;U===0?(m.up.set(0,d[N],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x+y[N],o.y,o.z)):U===1?(m.up.set(0,0,d[N]),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y+y[N],o.z)):(m.up.set(0,d[N],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y,o.z+y[N]));let B=this._cubeSize;er(a,U*B,N>2?B:0,B,B),M.setRenderTarget(a),T&&M.render(R,m),M.render(e,m)}M.toneMapping=g,M.autoClear=_,e.background=D}_textureToCubeUV(e,t){let n=this._renderer,a=e.mapping===ra||e.mapping===oa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let o=a?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=o;let h=o.uniforms;h.envMap.value=e;let m=this._cubeSize;er(t,0,0,3*m,2*m),n.setRenderTarget(t),n.render(u,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let a=this._lodMeshes.length;for(let o=1;o<a;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=n}_applyGGXFilter(e,t,n){let a=this._renderer,o=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[n];h.material=u;let m=u.uniforms,d=n/(this._lodMeshes.length-1),y=t/(this._lodMeshes.length-1),M=Math.sqrt(d*d-y*y),_=.05+d*.95,g=M*_,{_lodMax:w}=this,R=this._sizeLods[n],x=3*R*(n>w-Os?n-w+Os:0),T=4*(this._cubeSize-R);m.envMap.value=e.texture,m.roughness.value=g,m.mipInt.value=w-t,er(o,x,T,3*R,2*R),a.setRenderTarget(o),a.render(h,vo),m.envMap.value=o.texture,m.roughness.value=0,m.mipInt.value=w-n,er(e,x,T,3*R,2*R),a.setRenderTarget(e),a.render(h,vo)}_blur(e,t,n,a,o){let u=this._pingPongRenderTarget;this._halfBlur(e,u,t,n,a,"latitudinal",o),this._halfBlur(u,e,n,n,a,"longitudinal",o)}_halfBlur(e,t,n,a,o,u,h){let m=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Lt("blur direction must be either latitudinal or longitudinal!");let y=3,M=this._lodMeshes[a];M.material=d;let _=d.uniforms,g=this._sizeLods[n]-1,w=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*ha-1),R=o/w,x=isFinite(o)?1+Math.floor(y*R):ha;x>ha&&_t(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ha}`);let T=[],D=0;for(let k=0;k<ha;++k){let W=k/R,P=Math.exp(-W*W/2);T.push(P),k===0?D+=P:k<x&&(D+=2*P)}for(let k=0;k<T.length;k++)T[k]=T[k]/D;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=T,_.latitudinal.value=u==="latitudinal",h&&(_.poleAxis.value=h);let{_lodMax:N}=this;_.dTheta.value=w,_.mipInt.value=N-n;let U=this._sizeLods[a],B=3*U*(a>N-Os?a-N+Os:0),O=4*(this._cubeSize-U);er(t,B,O,3*U,2*U),m.setRenderTarget(t),m.render(M,vo)}};function vv(s){let e=[],t=[],n=[],a=s,o=s-Os+1+lm.length;for(let u=0;u<o;u++){let h=Math.pow(2,a);e.push(h);let m=1/h;u>s-Os?m=lm[u-s+Os-1]:u===0&&(m=0),t.push(m);let d=1/(h-2),y=-d,M=1+d,_=[y,y,M,y,M,M,y,y,M,M,y,M],g=6,w=6,R=3,x=2,T=1,D=new Float32Array(R*w*g),N=new Float32Array(x*w*g),U=new Float32Array(T*w*g);for(let O=0;O<g;O++){let k=O%3*2/3-1,W=O>2?0:-1,P=[k,W,0,k+2/3,W,0,k+2/3,W+1,0,k,W,0,k+2/3,W+1,0,k,W+1,0];D.set(P,R*w*O),N.set(_,x*w*O);let I=[O,O,O,O,O,O];U.set(I,T*w*O)}let B=new Zt;B.setAttribute("position",new fi(D,R)),B.setAttribute("uv",new fi(N,x)),B.setAttribute("faceIndex",new fi(U,T)),n.push(new mt(B,null)),a>Os&&a--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function fm(s,e,t){let n=new En(s,e,t);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(s,e,t,n,a){s.viewport.set(e,t,n,a),s.scissor.set(e,t,n,a)}function _v(s,e,t){return new $i({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:du(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function yv(s,e,t){let n=new Float32Array(ha),a=new q(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:ha,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:du(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function hm(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function dm(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function bv(s){let e=new WeakMap,t=null;function n(h){if(h&&h.isTexture){let m=h.mapping,d=m===Al||m===wl,y=m===ra||m===oa;if(d||y){let M=e.get(h),_=M!==void 0?M.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return t===null&&(t=new ir(s)),M=d?t.fromEquirectangular(h,M):t.fromCubemap(h,M),M.texture.pmremVersion=h.pmremVersion,e.set(h,M),M.texture;if(M!==void 0)return M.texture;{let g=h.image;return d&&g&&g.height>0||y&&g&&a(g)?(t===null&&(t=new ir(s)),M=d?t.fromEquirectangular(h):t.fromCubemap(h),M.texture.pmremVersion=h.pmremVersion,e.set(h,M),h.addEventListener("dispose",o),M.texture):null}}}return h}function a(h){let m=0,d=6;for(let y=0;y<d;y++)h[y]!==void 0&&m++;return m===d}function o(h){let m=h.target;m.removeEventListener("dispose",o);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:u}}function Mv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=s.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Ha("WebGLRenderer: "+n+" extension not supported."),a}}}function Sv(s,e,t,n){let a={},o=new WeakMap;function u(M){let _=M.target;_.index!==null&&e.remove(_.index);for(let w in _.attributes)e.remove(_.attributes[w]);_.removeEventListener("dispose",u),delete a[_.id];let g=o.get(_);g&&(e.remove(g),o.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(M,_){return a[_.id]===!0||(_.addEventListener("dispose",u),a[_.id]=!0,t.memory.geometries++),_}function m(M){let _=M.attributes;for(let g in _)e.update(_[g],s.ARRAY_BUFFER)}function d(M){let _=[],g=M.index,w=M.attributes.position,R=0;if(g!==null){let D=g.array;R=g.version;for(let N=0,U=D.length;N<U;N+=3){let B=D[N+0],O=D[N+1],k=D[N+2];_.push(B,O,O,k,k,B)}}else if(w!==void 0){let D=w.array;R=w.version;for(let N=0,U=D.length/3-1;N<U;N+=3){let B=N+0,O=N+1,k=N+2;_.push(B,O,O,k,k,B)}}else return;let x=new(Th(_)?Wr:Hr)(_,1);x.version=R;let T=o.get(M);T&&e.remove(T),o.set(M,x)}function y(M){let _=o.get(M);if(_){let g=M.index;g!==null&&_.version<g.version&&d(M)}else d(M);return o.get(M)}return{get:h,update:m,getWireframeAttribute:y}}function Tv(s,e,t){let n;function a(_){n=_}let o,u;function h(_){o=_.type,u=_.bytesPerElement}function m(_,g){s.drawElements(n,g,o,_*u),t.update(g,n,1)}function d(_,g,w){w!==0&&(s.drawElementsInstanced(n,g,o,_*u,w),t.update(g,n,w))}function y(_,g,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,_,0,w);let x=0;for(let T=0;T<w;T++)x+=g[T];t.update(x,n,1)}function M(_,g,w,R){if(w===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let T=0;T<_.length;T++)d(_[T]/u,g[T],R[T]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,o,_,0,R,0,w);let T=0;for(let D=0;D<w;D++)T+=g[D]*R[D];t.update(T,n,1)}}this.setMode=a,this.setIndex=h,this.render=m,this.renderInstances=d,this.renderMultiDraw=y,this.renderMultiDrawInstances=M}function Av(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(o/3);break;case s.LINES:t.lines+=h*(o/2);break;case s.LINE_STRIP:t.lines+=h*(o-1);break;case s.LINE_LOOP:t.lines+=h*o;break;case s.POINTS:t.points+=h*o;break;default:Lt("WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function wv(s,e,t){let n=new WeakMap,a=new Wt;function o(u,h,m){let d=u.morphTargetInfluences,y=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,M=y!==void 0?y.length:0,_=n.get(h);if(_===void 0||_.count!==M){let P=function(){k.dispose(),n.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let g=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],N=0;g===!0&&(N=1),w===!0&&(N=2),R===!0&&(N=3);let U=h.attributes.position.count*N,B=1;U>e.maxTextureSize&&(B=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);let O=new Float32Array(U*B*4*M),k=new Br(O,U,B,M);k.type=vn,k.needsUpdate=!0;let W=N*4;for(let I=0;I<M;I++){let G=x[I],ee=T[I],ne=D[I],ce=U*B*4*I;for(let me=0;me<G.count;me++){let ue=me*W;g===!0&&(a.fromBufferAttribute(G,me),O[ce+ue+0]=a.x,O[ce+ue+1]=a.y,O[ce+ue+2]=a.z,O[ce+ue+3]=0),w===!0&&(a.fromBufferAttribute(ee,me),O[ce+ue+4]=a.x,O[ce+ue+5]=a.y,O[ce+ue+6]=a.z,O[ce+ue+7]=0),R===!0&&(a.fromBufferAttribute(ne,me),O[ce+ue+8]=a.x,O[ce+ue+9]=a.y,O[ce+ue+10]=a.z,O[ce+ue+11]=ne.itemSize===4?a.w:1)}}_={count:M,texture:k,size:new ct(U,B)},n.set(h,_),h.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let g=0;for(let R=0;R<d.length;R++)g+=d[R];let w=h.morphTargetsRelative?1:1-g;m.getUniforms().setValue(s,"morphTargetBaseInfluence",w),m.getUniforms().setValue(s,"morphTargetInfluences",d)}m.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:o}}function Ev(s,e,t,n){let a=new WeakMap;function o(m){let d=n.render.frame,y=m.geometry,M=e.get(m,y);if(a.get(M)!==d&&(e.update(M),a.set(M,d)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),a.get(m)!==d&&(t.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,s.ARRAY_BUFFER),a.set(m,d))),m.isSkinnedMesh){let _=m.skeleton;a.get(_)!==d&&(_.update(),a.set(_,d))}return M}function u(){a=new WeakMap}function h(m){let d=m.target;d.removeEventListener("dispose",h),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:u}}var Lm=new Wi,pm=new Qr(1,1),Dm=new Br,Nm=new Gc,Um=new Xr,mm=[],gm=[],xm=new Float32Array(16),vm=new Float32Array(9),_m=new Float32Array(4);function nr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let a=e*t,o=mm[a];if(o===void 0&&(o=new Float32Array(a),mm[a]=o),e!==0){n.toArray(o,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(o,h)}return o}function _i(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yi(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function pu(s,e){let t=gm[e];t===void 0&&(t=new Int32Array(e),gm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;s.uniform2fv(this.addr,e),yi(t,e)}}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_i(t,e))return;s.uniform3fv(this.addr,e),yi(t,e)}}function Pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;s.uniform4fv(this.addr,e),yi(t,e)}}function Lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yi(t,e)}else{if(_i(t,n))return;_m.set(n),s.uniformMatrix2fv(this.addr,!1,_m),yi(t,n)}}function Dv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yi(t,e)}else{if(_i(t,n))return;vm.set(n),s.uniformMatrix3fv(this.addr,!1,vm),yi(t,n)}}function Nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yi(t,e)}else{if(_i(t,n))return;xm.set(n),s.uniformMatrix4fv(this.addr,!1,xm),yi(t,n)}}function Uv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;s.uniform2iv(this.addr,e),yi(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_i(t,e))return;s.uniform3iv(this.addr,e),yi(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;s.uniform4iv(this.addr,e),yi(t,e)}}function Bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;s.uniform2uiv(this.addr,e),yi(t,e)}}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_i(t,e))return;s.uniform3uiv(this.addr,e),yi(t,e)}}function Gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;s.uniform4uiv(this.addr,e),yi(t,e)}}function Hv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a);let o;this.type===s.SAMPLER_2D_SHADOW?(pm.compareFunction=Mh,o=pm):o=Lm,t.setTexture2D(e||o,a)}function Wv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Nm,a)}function qv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Um,a)}function Xv(s,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(s.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Dm,a)}function Yv(s){switch(s){case 5126:return Cv;case 35664:return Rv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return kv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Zv(s,e){s.uniform1fv(this.addr,e)}function Jv(s,e){let t=nr(e,this.size,2);s.uniform2fv(this.addr,t)}function $v(s,e){let t=nr(e,this.size,3);s.uniform3fv(this.addr,t)}function Kv(s,e){let t=nr(e,this.size,4);s.uniform4fv(this.addr,t)}function Qv(s,e){let t=nr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jv(s,e){let t=nr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function e_(s,e){let t=nr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function t_(s,e){s.uniform1iv(this.addr,e)}function i_(s,e){s.uniform2iv(this.addr,e)}function n_(s,e){s.uniform3iv(this.addr,e)}function s_(s,e){s.uniform4iv(this.addr,e)}function a_(s,e){s.uniform1uiv(this.addr,e)}function r_(s,e){s.uniform2uiv(this.addr,e)}function o_(s,e){s.uniform3uiv(this.addr,e)}function c_(s,e){s.uniform4uiv(this.addr,e)}function l_(s,e,t){let n=this.cache,a=e.length,o=pu(t,a);_i(n,o)||(s.uniform1iv(this.addr,o),yi(n,o));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||Lm,o[u])}function u_(s,e,t){let n=this.cache,a=e.length,o=pu(t,a);_i(n,o)||(s.uniform1iv(this.addr,o),yi(n,o));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||Nm,o[u])}function f_(s,e,t){let n=this.cache,a=e.length,o=pu(t,a);_i(n,o)||(s.uniform1iv(this.addr,o),yi(n,o));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Um,o[u])}function h_(s,e,t){let n=this.cache,a=e.length,o=pu(t,a);_i(n,o)||(s.uniform1iv(this.addr,o),yi(n,o));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Dm,o[u])}function d_(s){switch(s){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return Qv;case 35675:return jv;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return i_;case 35668:case 35672:return n_;case 35669:case 35673:return s_;case 5125:return a_;case 36294:return r_;case 36295:return o_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return h_}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let o=0,u=a.length;o!==u;++o){let h=a[o];h.setValue(e,t[h.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function ym(s,e){s.seq.push(e),s.map[e.id]=e}function p_(s,e,t){let n=s.name,a=n.length;for(Uh.lastIndex=0;;){let o=Uh.exec(n),u=Uh.lastIndex,h=o[1],m=o[2]==="]",d=o[3];if(m&&(h=h|0),d===void 0||d==="["&&u+2===a){ym(t,d===void 0?new Fh(h,s,e):new Oh(h,s,e));break}else{let M=t.map[h];M===void 0&&(M=new zh(h),ym(t,M)),t=M}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),u=e.getUniformLocation(t,o.name);p_(o,u,this)}}setValue(e,t,n,a){let o=this.map[t];o!==void 0&&o.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let o=0,u=t.length;o!==u;++o){let h=t[o],m=n[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,o=e.length;a!==o;++a){let u=e[a];u.id in t&&n.push(u)}return n}};function bm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var m_=37297,g_=0;function x_(s,e){let t=s.split(`
`),n=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let u=a;u<o;u++){let h=u+1;n.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return n.join(`
`)}var Mm=new Tt;function v_(s){Ot._getMatrix(Mm,Ot.workingColorSpace,s);let e=`mat3( ${Mm.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(s)){case Fr:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Sm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let u=/ERROR: 0:(\d+)/.exec(o);if(u){let h=parseInt(u[1]);return t.toUpperCase()+`

`+o+`

`+x_(s.getShaderSource(e),h)}else return o}function __(s,e){let t=v_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y_(s,e){let t;switch(e){case V0:t="Linear";break;case G0:t="Reinhard";break;case H0:t="Cineon";break;case Tl:t="ACESFilmic";break;case q0:t="AgX";break;case X0:t="Neutral";break;case W0:t="Custom";break;default:_t("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fu=new q;function b_(){Ot.getLuminanceCoefficients(fu);let s=fu.x.toFixed(4),e=fu.y.toFixed(4),t=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function S_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let o=s.getActiveAttrib(e,a),u=o.name,h=1;o.type===s.FLOAT_MAT2&&(h=2),o.type===s.FLOAT_MAT3&&(h=3),o.type===s.FLOAT_MAT4&&(h=4),t[u]={type:o.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function _o(s){return s!==""}function Tm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Am(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(A_,E_)}var w_=new Map;function E_(s,e){let t=Et[e];if(t===void 0){let n=w_.get(e);if(n!==void 0)t=Et[n],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(s){return s.replace(C_,R_)}function R_(s,e,t,n){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Em(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function I_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ra:case oa:e="ENVMAP_TYPE_CUBE";break;case uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===oa&&(e="ENVMAP_MODE_REFRACTION"),e}function D_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case B0:e="ENVMAP_BLENDING_MIX";break;case k0:e="ENVMAP_BLENDING_ADD";break}return e}function N_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function U_(s,e,t,n){let a=s.getContext(),o=t.defines,u=t.vertexShader,h=t.fragmentShader,m=I_(t),d=P_(t),y=L_(t),M=D_(t),_=N_(t),g=M_(t),w=S_(o),R=a.createProgram(),x,T,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(_o).join(`
`),x.length>0&&(x+=`
`),T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(_o).join(`
`),T.length>0&&(T+=`
`)):(x=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),T=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+y:"",t.envMap?"#define "+M:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?Et.tonemapping_pars_fragment:"",t.toneMapping!==ss?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),u=Bh(u),u=Tm(u,t),u=Am(u,t),h=Bh(h),h=Tm(h,t),h=Am(h,t),u=wm(u),h=wm(h),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,T=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+T);let N=D+x+u,U=D+T+h,B=bm(a,a.VERTEX_SHADER,N),O=bm(a,a.FRAGMENT_SHADER,U);a.attachShader(R,B),a.attachShader(R,O),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function k(G){if(s.debug.checkShaderErrors){let ee=a.getProgramInfoLog(R)||"",ne=a.getShaderInfoLog(B)||"",ce=a.getShaderInfoLog(O)||"",me=ee.trim(),ue=ne.trim(),Pe=ce.trim(),X=!0,we=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,R,B,O);else{let Ce=Sm(a,B,"vertex"),nt=Sm(a,O,"fragment");Lt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+me+`
`+Ce+`
`+nt)}else me!==""?_t("WebGLProgram: Program Info Log:",me):(ue===""||Pe==="")&&(we=!1);we&&(G.diagnostics={runnable:X,programLog:me,vertexShader:{log:ue,prefix:x},fragmentShader:{log:Pe,prefix:T}})}a.deleteShader(B),a.deleteShader(O),W=new tr(a,R),P=T_(a,R)}let W;this.getUniforms=function(){return W===void 0&&k(this),W};let P;this.getAttributes=function(){return P===void 0&&k(this),P};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(R,m_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=O,this}var F_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),o=this._getShaderStage(n),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(o)===!1&&(u.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function O_(s,e,t,n,a,o,u){let h=new kr,m=new kh,d=new Set,y=[],M=a.logarithmicDepthBuffer,_=a.vertexTextures,g=a.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(P){return d.add(P),P===0?"uv":`uv${P}`}function x(P,I,G,ee,ne){let ce=ee.fog,me=ne.geometry,ue=P.isMeshStandardMaterial?ee.environment:null,Pe=(P.isMeshStandardMaterial?t:e).get(P.envMap||ue),X=Pe&&Pe.mapping===uo?Pe.image.height:null,we=w[P.type];P.precision!==null&&(g=a.getMaxPrecision(P.precision),g!==P.precision&&_t("WebGLProgram.getParameters:",P.precision,"not supported, using",g,"instead."));let Ce=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,nt=Ce!==void 0?Ce.length:0,yt=0;me.morphAttributes.position!==void 0&&(yt=1),me.morphAttributes.normal!==void 0&&(yt=2),me.morphAttributes.color!==void 0&&(yt=3);let $,fe,Te,K;if(we){let j=Dn[we];$=j.vertexShader,fe=j.fragmentShader}else $=P.vertexShader,fe=P.fragmentShader,m.update(P),Te=m.getVertexShaderID(P),K=m.getFragmentShaderID(P);let de=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),ke=ne.isInstancedMesh===!0,Oe=ne.isBatchedMesh===!0,Ke=!!P.map,Ft=!!P.matcap,At=!!Pe,Ht=!!P.aoMap,H=!!P.lightMap,wt=!!P.bumpMap,Ct=!!P.normalMap,Xt=!!P.displacementMap,je=!!P.emissiveMap,ye=!!P.metalnessMap,et=!!P.roughnessMap,bt=P.anisotropy>0,z=P.clearcoat>0,C=P.dispersion>0,ie=P.iridescence>0,ge=P.sheen>0,xe=P.transmission>0,le=bt&&!!P.anisotropyMap,be=z&&!!P.clearcoatMap,Fe=z&&!!P.clearcoatNormalMap,ft=z&&!!P.clearcoatRoughnessMap,tt=ie&&!!P.iridescenceMap,Ae=ie&&!!P.iridescenceThicknessMap,Re=ge&&!!P.sheenColorMap,Xe=ge&&!!P.sheenRoughnessMap,st=!!P.specularMap,ze=!!P.specularColorMap,Je=!!P.specularIntensityMap,V=xe&&!!P.transmissionMap,Ee=xe&&!!P.thicknessMap,Ne=!!P.gradientMap,Ie=!!P.alphaMap,Se=P.alphaTest>0,Me=!!P.alphaHash,Ye=!!P.extensions,ht=ss;P.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ht=s.toneMapping);let Vt={shaderID:we,shaderType:P.type,shaderName:P.name,vertexShader:$,fragmentShader:fe,defines:P.defines,customVertexShaderID:Te,customFragmentShaderID:K,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:g,batching:Oe,batchingColor:Oe&&ne._colorsTexture!==null,instancing:ke,instancingColor:ke&&ne.instanceColor!==null,instancingMorph:ke&&ne.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ia,alphaToCoverage:!!P.alphaToCoverage,map:Ke,matcap:Ft,envMap:At,envMapMode:At&&Pe.mapping,envMapCubeUVHeight:X,aoMap:Ht,lightMap:H,bumpMap:wt,normalMap:Ct,displacementMap:_&&Xt,emissiveMap:je,normalMapObjectSpace:Ct&&P.normalMapType===$0,normalMapTangentSpace:Ct&&P.normalMapType===bh,metalnessMap:ye,roughnessMap:et,anisotropy:bt,anisotropyMap:le,clearcoat:z,clearcoatMap:be,clearcoatNormalMap:Fe,clearcoatRoughnessMap:ft,dispersion:C,iridescence:ie,iridescenceMap:tt,iridescenceThicknessMap:Ae,sheen:ge,sheenColorMap:Re,sheenRoughnessMap:Xe,specularMap:st,specularColorMap:ze,specularIntensityMap:Je,transmission:xe,transmissionMap:V,thicknessMap:Ee,gradientMap:Ne,opaque:P.transparent===!1&&P.blending===jn&&P.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Se,alphaHash:Me,combine:P.combine,mapUv:Ke&&R(P.map.channel),aoMapUv:Ht&&R(P.aoMap.channel),lightMapUv:H&&R(P.lightMap.channel),bumpMapUv:wt&&R(P.bumpMap.channel),normalMapUv:Ct&&R(P.normalMap.channel),displacementMapUv:Xt&&R(P.displacementMap.channel),emissiveMapUv:je&&R(P.emissiveMap.channel),metalnessMapUv:ye&&R(P.metalnessMap.channel),roughnessMapUv:et&&R(P.roughnessMap.channel),anisotropyMapUv:le&&R(P.anisotropyMap.channel),clearcoatMapUv:be&&R(P.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&R(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&R(P.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&R(P.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&R(P.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&R(P.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&R(P.sheenRoughnessMap.channel),specularMapUv:st&&R(P.specularMap.channel),specularColorMapUv:ze&&R(P.specularColorMap.channel),specularIntensityMapUv:Je&&R(P.specularIntensityMap.channel),transmissionMapUv:V&&R(P.transmissionMap.channel),thicknessMapUv:Ee&&R(P.thicknessMap.channel),alphaMapUv:Ie&&R(P.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(Ct||bt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!me.attributes.uv&&(Ke||Ie),fog:!!ce,useFog:P.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:ve,skinning:ne.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:yt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ke&&P.map.isVideoTexture===!0&&Ot.getTransfer(P.map.colorSpace)===qt,decodeVideoTextureEmissive:je&&P.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(P.emissiveMap.colorSpace)===qt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ci,flipSided:P.side===Li,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Ye&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&P.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Vt.vertexUv1s=d.has(1),Vt.vertexUv2s=d.has(2),Vt.vertexUv3s=d.has(3),d.clear(),Vt}function T(P){let I=[];if(P.shaderID?I.push(P.shaderID):(I.push(P.customVertexShaderID),I.push(P.customFragmentShaderID)),P.defines!==void 0)for(let G in P.defines)I.push(G),I.push(P.defines[G]);return P.isRawShaderMaterial===!1&&(D(I,P),N(I,P),I.push(s.outputColorSpace)),I.push(P.customProgramCacheKey),I.join()}function D(P,I){P.push(I.precision),P.push(I.outputColorSpace),P.push(I.envMapMode),P.push(I.envMapCubeUVHeight),P.push(I.mapUv),P.push(I.alphaMapUv),P.push(I.lightMapUv),P.push(I.aoMapUv),P.push(I.bumpMapUv),P.push(I.normalMapUv),P.push(I.displacementMapUv),P.push(I.emissiveMapUv),P.push(I.metalnessMapUv),P.push(I.roughnessMapUv),P.push(I.anisotropyMapUv),P.push(I.clearcoatMapUv),P.push(I.clearcoatNormalMapUv),P.push(I.clearcoatRoughnessMapUv),P.push(I.iridescenceMapUv),P.push(I.iridescenceThicknessMapUv),P.push(I.sheenColorMapUv),P.push(I.sheenRoughnessMapUv),P.push(I.specularMapUv),P.push(I.specularColorMapUv),P.push(I.specularIntensityMapUv),P.push(I.transmissionMapUv),P.push(I.thicknessMapUv),P.push(I.combine),P.push(I.fogExp2),P.push(I.sizeAttenuation),P.push(I.morphTargetsCount),P.push(I.morphAttributeCount),P.push(I.numDirLights),P.push(I.numPointLights),P.push(I.numSpotLights),P.push(I.numSpotLightMaps),P.push(I.numHemiLights),P.push(I.numRectAreaLights),P.push(I.numDirLightShadows),P.push(I.numPointLightShadows),P.push(I.numSpotLightShadows),P.push(I.numSpotLightShadowsWithMaps),P.push(I.numLightProbes),P.push(I.shadowMapType),P.push(I.toneMapping),P.push(I.numClippingPlanes),P.push(I.numClipIntersection),P.push(I.depthPacking)}function N(P,I){h.disableAll(),I.supportsVertexTextures&&h.enable(0),I.instancing&&h.enable(1),I.instancingColor&&h.enable(2),I.instancingMorph&&h.enable(3),I.matcap&&h.enable(4),I.envMap&&h.enable(5),I.normalMapObjectSpace&&h.enable(6),I.normalMapTangentSpace&&h.enable(7),I.clearcoat&&h.enable(8),I.iridescence&&h.enable(9),I.alphaTest&&h.enable(10),I.vertexColors&&h.enable(11),I.vertexAlphas&&h.enable(12),I.vertexUv1s&&h.enable(13),I.vertexUv2s&&h.enable(14),I.vertexUv3s&&h.enable(15),I.vertexTangents&&h.enable(16),I.anisotropy&&h.enable(17),I.alphaHash&&h.enable(18),I.batching&&h.enable(19),I.dispersion&&h.enable(20),I.batchingColor&&h.enable(21),I.gradientMap&&h.enable(22),P.push(h.mask),h.disableAll(),I.fog&&h.enable(0),I.useFog&&h.enable(1),I.flatShading&&h.enable(2),I.logarithmicDepthBuffer&&h.enable(3),I.reversedDepthBuffer&&h.enable(4),I.skinning&&h.enable(5),I.morphTargets&&h.enable(6),I.morphNormals&&h.enable(7),I.morphColors&&h.enable(8),I.premultipliedAlpha&&h.enable(9),I.shadowMapEnabled&&h.enable(10),I.doubleSided&&h.enable(11),I.flipSided&&h.enable(12),I.useDepthPacking&&h.enable(13),I.dithering&&h.enable(14),I.transmission&&h.enable(15),I.sheen&&h.enable(16),I.opaque&&h.enable(17),I.pointsUvs&&h.enable(18),I.decodeVideoTexture&&h.enable(19),I.decodeVideoTextureEmissive&&h.enable(20),I.alphaToCoverage&&h.enable(21),P.push(h.mask)}function U(P){let I=w[P.type],G;if(I){let ee=Dn[I];G=om.clone(ee.uniforms)}else G=P.uniforms;return G}function B(P,I){let G;for(let ee=0,ne=y.length;ee<ne;ee++){let ce=y[ee];if(ce.cacheKey===I){G=ce,++G.usedTimes;break}}return G===void 0&&(G=new U_(s,I,P,o),y.push(G)),G}function O(P){if(--P.usedTimes===0){let I=y.indexOf(P);y[I]=y[y.length-1],y.pop(),P.destroy()}}function k(P){m.remove(P)}function W(){m.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:U,acquireProgram:B,releaseProgram:O,releaseShaderCache:k,programs:y,dispose:W}}function z_(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function n(u){s.delete(u)}function a(u,h,m){s.get(u)[h]=m}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:o}}function B_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Cm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rm(){let s=[],e=0,t=[],n=[],a=[];function o(){e=0,t.length=0,n.length=0,a.length=0}function u(M,_,g,w,R,x){let T=s[e];return T===void 0?(T={id:M.id,object:M,geometry:_,material:g,groupOrder:w,renderOrder:M.renderOrder,z:R,group:x},s[e]=T):(T.id=M.id,T.object=M,T.geometry=_,T.material=g,T.groupOrder=w,T.renderOrder=M.renderOrder,T.z=R,T.group=x),e++,T}function h(M,_,g,w,R,x){let T=u(M,_,g,w,R,x);g.transmission>0?n.push(T):g.transparent===!0?a.push(T):t.push(T)}function m(M,_,g,w,R,x){let T=u(M,_,g,w,R,x);g.transmission>0?n.unshift(T):g.transparent===!0?a.unshift(T):t.unshift(T)}function d(M,_){t.length>1&&t.sort(M||B_),n.length>1&&n.sort(_||Cm),a.length>1&&a.sort(_||Cm)}function y(){for(let M=e,_=s.length;M<_;M++){let g=s[M];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:a,init:o,push:h,unshift:m,finish:y,sort:d}}function k_(){let s=new WeakMap;function e(n,a){let o=s.get(n),u;return o===void 0?(u=new Rm,s.set(n,[u])):a>=o.length?(u=new Rm,o.push(u)):u=o[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function V_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new vt};break;case"SpotLight":t={position:new q,direction:new q,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function G_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var H_=0;function W_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q_(s){let e=new V_,t=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new q);let a=new q,o=new Bt,u=new Bt;function h(d){let y=0,M=0,_=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,w=0,R=0,x=0,T=0,D=0,N=0,U=0,B=0,O=0,k=0;d.sort(W_);for(let P=0,I=d.length;P<I;P++){let G=d[P],ee=G.color,ne=G.intensity,ce=G.distance,me=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)y+=ee.r*ne,M+=ee.g*ne,_+=ee.b*ne;else if(G.isLightProbe){for(let ue=0;ue<9;ue++)n.probe[ue].addScaledVector(G.sh.coefficients[ue],ne);k++}else if(G.isDirectionalLight){let ue=e.get(G);if(ue.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Pe=G.shadow,X=t.get(G);X.shadowIntensity=Pe.intensity,X.shadowBias=Pe.bias,X.shadowNormalBias=Pe.normalBias,X.shadowRadius=Pe.radius,X.shadowMapSize=Pe.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=me,n.directionalShadowMatrix[g]=G.shadow.matrix,D++}n.directional[g]=ue,g++}else if(G.isSpotLight){let ue=e.get(G);ue.position.setFromMatrixPosition(G.matrixWorld),ue.color.copy(ee).multiplyScalar(ne),ue.distance=ce,ue.coneCos=Math.cos(G.angle),ue.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ue.decay=G.decay,n.spot[R]=ue;let Pe=G.shadow;if(G.map&&(n.spotLightMap[B]=G.map,B++,Pe.updateMatrices(G),G.castShadow&&O++),n.spotLightMatrix[R]=Pe.matrix,G.castShadow){let X=t.get(G);X.shadowIntensity=Pe.intensity,X.shadowBias=Pe.bias,X.shadowNormalBias=Pe.normalBias,X.shadowRadius=Pe.radius,X.shadowMapSize=Pe.mapSize,n.spotShadow[R]=X,n.spotShadowMap[R]=me,U++}R++}else if(G.isRectAreaLight){let ue=e.get(G);ue.color.copy(ee).multiplyScalar(ne),ue.halfWidth.set(G.width*.5,0,0),ue.halfHeight.set(0,G.height*.5,0),n.rectArea[x]=ue,x++}else if(G.isPointLight){let ue=e.get(G);if(ue.color.copy(G.color).multiplyScalar(G.intensity),ue.distance=G.distance,ue.decay=G.decay,G.castShadow){let Pe=G.shadow,X=t.get(G);X.shadowIntensity=Pe.intensity,X.shadowBias=Pe.bias,X.shadowNormalBias=Pe.normalBias,X.shadowRadius=Pe.radius,X.shadowMapSize=Pe.mapSize,X.shadowCameraNear=Pe.camera.near,X.shadowCameraFar=Pe.camera.far,n.pointShadow[w]=X,n.pointShadowMap[w]=me,n.pointShadowMatrix[w]=G.shadow.matrix,N++}n.point[w]=ue,w++}else if(G.isHemisphereLight){let ue=e.get(G);ue.skyColor.copy(G.color).multiplyScalar(ne),ue.groundColor.copy(G.groundColor).multiplyScalar(ne),n.hemi[T]=ue,T++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=y,n.ambient[1]=M,n.ambient[2]=_;let W=n.hash;(W.directionalLength!==g||W.pointLength!==w||W.spotLength!==R||W.rectAreaLength!==x||W.hemiLength!==T||W.numDirectionalShadows!==D||W.numPointShadows!==N||W.numSpotShadows!==U||W.numSpotMaps!==B||W.numLightProbes!==k)&&(n.directional.length=g,n.spot.length=R,n.rectArea.length=x,n.point.length=w,n.hemi.length=T,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=U,n.spotShadowMap.length=U,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=U+B-O,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=k,W.directionalLength=g,W.pointLength=w,W.spotLength=R,W.rectAreaLength=x,W.hemiLength=T,W.numDirectionalShadows=D,W.numPointShadows=N,W.numSpotShadows=U,W.numSpotMaps=B,W.numLightProbes=k,n.version=H_++)}function m(d,y){let M=0,_=0,g=0,w=0,R=0,x=y.matrixWorldInverse;for(let T=0,D=d.length;T<D;T++){let N=d[T];if(N.isDirectionalLight){let U=n.directional[M];U.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(x),M++}else if(N.isSpotLight){let U=n.spot[g];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(x),g++}else if(N.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),u.identity(),o.copy(N.matrixWorld),o.premultiply(x),u.extractRotation(o),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),w++}else if(N.isPointLight){let U=n.point[_];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(x),_++}else if(N.isHemisphereLight){let U=n.hemi[R];U.direction.setFromMatrixPosition(N.matrixWorld),U.direction.transformDirection(x),R++}}}return{setup:h,setupView:m,state:n}}function Im(s){let e=new q_(s),t=[],n=[];function a(y){d.camera=y,t.length=0,n.length=0}function o(y){t.push(y)}function u(y){n.push(y)}function h(){e.setup(t)}function m(y){e.setupView(t,y)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:m,pushLight:o,pushShadow:u}}function X_(s){let e=new WeakMap;function t(a,o=0){let u=e.get(a),h;return u===void 0?(h=new Im(s),e.set(a,[h])):o>=u.length?(h=new Im(s),u.push(h)):h=u[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(s,e,t){let n=new Ja,a=new ct,o=new ct,u=new Wt,h=new nl({depthPacking:J0}),m=new sl,d={},y=t.maxTextureSize,M={[Qn]:Li,[Li]:Qn,[Ci]:Ci},_=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),g=_.clone();g.defines.HORIZONTAL_PASS=1;let w=new Zt;w.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new mt(w,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let T=this.type;this.render=function(O,k,W){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;let P=s.getRenderTarget(),I=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(Ln),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let ne=T!==Pn&&this.type===Pn,ce=T===Pn&&this.type!==Pn;for(let me=0,ue=O.length;me<ue;me++){let Pe=O[me],X=Pe.shadow;if(X===void 0){_t("WebGLShadowMap:",Pe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let we=X.getFrameExtents();if(a.multiply(we),o.copy(X.mapSize),(a.x>y||a.y>y)&&(a.x>y&&(o.x=Math.floor(y/we.x),a.x=o.x*we.x,X.mapSize.x=o.x),a.y>y&&(o.y=Math.floor(y/we.y),a.y=o.y*we.y,X.mapSize.y=o.y)),X.map===null||ne===!0||ce===!0){let nt=this.type!==Pn?{minFilter:Ji,magFilter:Ji}:{};X.map!==null&&X.map.dispose(),X.map=new En(a.x,a.y,nt),X.map.texture.name=Pe.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let Ce=X.getViewportCount();for(let nt=0;nt<Ce;nt++){let yt=X.getViewport(nt);u.set(o.x*yt.x,o.y*yt.y,o.x*yt.z,o.y*yt.w),ee.viewport(u),X.updateMatrices(Pe,nt),n=X.getFrustum(),U(k,W,X.camera,Pe,this.type)}X.isPointLightShadow!==!0&&this.type===Pn&&D(X,W),X.needsUpdate=!1}T=this.type,x.needsUpdate=!1,s.setRenderTarget(P,I,G)};function D(O,k){let W=e.update(R);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,g.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new En(a.x,a.y)),_.uniforms.shadow_pass.value=O.map.texture,_.uniforms.resolution.value=O.mapSize,_.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(k,null,W,_,R,null),g.uniforms.shadow_pass.value=O.mapPass.texture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(k,null,W,g,R,null)}function N(O,k,W,P){let I=null,G=W.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(G!==void 0)I=G;else if(I=W.isPointLight===!0?m:h,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let ee=I.uuid,ne=k.uuid,ce=d[ee];ce===void 0&&(ce={},d[ee]=ce);let me=ce[ne];me===void 0&&(me=I.clone(),ce[ne]=me,k.addEventListener("dispose",B)),I=me}if(I.visible=k.visible,I.wireframe=k.wireframe,P===Pn?I.side=k.shadowSide!==null?k.shadowSide:k.side:I.side=k.shadowSide!==null?k.shadowSide:M[k.side],I.alphaMap=k.alphaMap,I.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,I.map=k.map,I.clipShadows=k.clipShadows,I.clippingPlanes=k.clippingPlanes,I.clipIntersection=k.clipIntersection,I.displacementMap=k.displacementMap,I.displacementScale=k.displacementScale,I.displacementBias=k.displacementBias,I.wireframeLinewidth=k.wireframeLinewidth,I.linewidth=k.linewidth,W.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let ee=s.properties.get(I);ee.light=W}return I}function U(O,k,W,P,I){if(O.visible===!1)return;if(O.layers.test(k.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&I===Pn)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,O.matrixWorld);let ne=e.update(O),ce=O.material;if(Array.isArray(ce)){let me=ne.groups;for(let ue=0,Pe=me.length;ue<Pe;ue++){let X=me[ue],we=ce[X.materialIndex];if(we&&we.visible){let Ce=N(O,we,P,I);O.onBeforeShadow(s,O,k,W,ne,Ce,X),s.renderBufferDirect(W,null,ne,Ce,O,X),O.onAfterShadow(s,O,k,W,ne,Ce,X)}}}else if(ce.visible){let me=N(O,ce,P,I);O.onBeforeShadow(s,O,k,W,ne,me,null),s.renderBufferDirect(W,null,ne,me,O,null),O.onAfterShadow(s,O,k,W,ne,me,null)}}let ee=O.children;for(let ne=0,ce=ee.length;ne<ce;ne++)U(ee[ne],k,W,P,I)}function B(O){O.target.removeEventListener("dispose",B);for(let W in d){let P=d[W],I=O.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}var $_={[xl]:vl,[_l]:Ml,[yl]:Sl,[ta]:bl,[vl]:xl,[Ml]:_l,[Sl]:yl,[bl]:ta};function K_(s,e){function t(){let V=!1,Ee=new Wt,Ne=null,Ie=new Wt(0,0,0,0);return{setMask:function(Se){Ne!==Se&&!V&&(s.colorMask(Se,Se,Se,Se),Ne=Se)},setLocked:function(Se){V=Se},setClear:function(Se,Me,Ye,ht,Vt){Vt===!0&&(Se*=ht,Me*=ht,Ye*=ht),Ee.set(Se,Me,Ye,ht),Ie.equals(Ee)===!1&&(s.clearColor(Se,Me,Ye,ht),Ie.copy(Ee))},reset:function(){V=!1,Ne=null,Ie.set(-1,0,0,0)}}}function n(){let V=!1,Ee=!1,Ne=null,Ie=null,Se=null;return{setReversed:function(Me){if(Ee!==Me){let Ye=e.get("EXT_clip_control");Me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ee=Me;let ht=Se;Se=null,this.setClear(ht)}},getReversed:function(){return Ee},setTest:function(Me){Me?de(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(Me){Ne!==Me&&!V&&(s.depthMask(Me),Ne=Me)},setFunc:function(Me){if(Ee&&(Me=$_[Me]),Ie!==Me){switch(Me){case xl:s.depthFunc(s.NEVER);break;case vl:s.depthFunc(s.ALWAYS);break;case _l:s.depthFunc(s.LESS);break;case ta:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case bl:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case Sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=Me}},setLocked:function(Me){V=Me},setClear:function(Me){Se!==Me&&(Ee&&(Me=1-Me),s.clearDepth(Me),Se=Me)},reset:function(){V=!1,Ne=null,Ie=null,Se=null,Ee=!1}}}function a(){let V=!1,Ee=null,Ne=null,Ie=null,Se=null,Me=null,Ye=null,ht=null,Vt=null;return{setTest:function(j){V||(j?de(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(j){Ee!==j&&!V&&(s.stencilMask(j),Ee=j)},setFunc:function(j,bi,Nt){(Ne!==j||Ie!==bi||Se!==Nt)&&(s.stencilFunc(j,bi,Nt),Ne=j,Ie=bi,Se=Nt)},setOp:function(j,bi,Nt){(Me!==j||Ye!==bi||ht!==Nt)&&(s.stencilOp(j,bi,Nt),Me=j,Ye=bi,ht=Nt)},setLocked:function(j){V=j},setClear:function(j){Vt!==j&&(s.clearStencil(j),Vt=j)},reset:function(){V=!1,Ee=null,Ne=null,Ie=null,Se=null,Me=null,Ye=null,ht=null,Vt=null}}}let o=new t,u=new n,h=new a,m=new WeakMap,d=new WeakMap,y={},M={},_=new WeakMap,g=[],w=null,R=!1,x=null,T=null,D=null,N=null,U=null,B=null,O=null,k=new vt(0,0,0),W=0,P=!1,I=null,G=null,ee=null,ne=null,ce=null,me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,Pe=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(X)[1]),ue=Pe>=1):X.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ue=Pe>=2);let we=null,Ce={},nt=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),$=new Wt().fromArray(nt),fe=new Wt().fromArray(yt);function Te(V,Ee,Ne,Ie){let Se=new Uint8Array(4),Me=s.createTexture();s.bindTexture(V,Me),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<Ne;Ye++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Ee,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(Ee+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return Me}let K={};K[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),u.setClear(1),h.setClear(0),de(s.DEPTH_TEST),u.setFunc(ta),wt(!1),Ct(lh),de(s.CULL_FACE),Ht(Ln);function de(V){y[V]!==!0&&(s.enable(V),y[V]=!0)}function ve(V){y[V]!==!1&&(s.disable(V),y[V]=!1)}function ke(V,Ee){return M[V]!==Ee?(s.bindFramebuffer(V,Ee),M[V]=Ee,V===s.DRAW_FRAMEBUFFER&&(M[s.FRAMEBUFFER]=Ee),V===s.FRAMEBUFFER&&(M[s.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Oe(V,Ee){let Ne=g,Ie=!1;if(V){Ne=_.get(Ee),Ne===void 0&&(Ne=[],_.set(Ee,Ne));let Se=V.textures;if(Ne.length!==Se.length||Ne[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,Ye=Se.length;Me<Ye;Me++)Ne[Me]=s.COLOR_ATTACHMENT0+Me;Ne.length=Se.length,Ie=!0}}else Ne[0]!==s.BACK&&(Ne[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(Ne)}function Ke(V){return w!==V?(s.useProgram(V),w=V,!0):!1}let Ft={[ws]:s.FUNC_ADD,[M0]:s.FUNC_SUBTRACT,[S0]:s.FUNC_REVERSE_SUBTRACT};Ft[T0]=s.MIN,Ft[A0]=s.MAX;let At={[w0]:s.ZERO,[E0]:s.ONE,[C0]:s.SRC_COLOR,[Nc]:s.SRC_ALPHA,[N0]:s.SRC_ALPHA_SATURATE,[L0]:s.DST_COLOR,[I0]:s.DST_ALPHA,[R0]:s.ONE_MINUS_SRC_COLOR,[Uc]:s.ONE_MINUS_SRC_ALPHA,[D0]:s.ONE_MINUS_DST_COLOR,[P0]:s.ONE_MINUS_DST_ALPHA,[U0]:s.CONSTANT_COLOR,[F0]:s.ONE_MINUS_CONSTANT_COLOR,[O0]:s.CONSTANT_ALPHA,[z0]:s.ONE_MINUS_CONSTANT_ALPHA};function Ht(V,Ee,Ne,Ie,Se,Me,Ye,ht,Vt,j){if(V===Ln){R===!0&&(ve(s.BLEND),R=!1);return}if(R===!1&&(de(s.BLEND),R=!0),V!==b0){if(V!==x||j!==P){if((T!==ws||U!==ws)&&(s.blendEquation(s.FUNC_ADD),T=ws,U=ws),j)switch(V){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFunc(s.ONE,s.ONE);break;case fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",V);break}else switch(V){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fh:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",V);break}D=null,N=null,B=null,O=null,k.set(0,0,0),W=0,x=V,P=j}return}Se=Se||Ee,Me=Me||Ne,Ye=Ye||Ie,(Ee!==T||Se!==U)&&(s.blendEquationSeparate(Ft[Ee],Ft[Se]),T=Ee,U=Se),(Ne!==D||Ie!==N||Me!==B||Ye!==O)&&(s.blendFuncSeparate(At[Ne],At[Ie],At[Me],At[Ye]),D=Ne,N=Ie,B=Me,O=Ye),(ht.equals(k)===!1||Vt!==W)&&(s.blendColor(ht.r,ht.g,ht.b,Vt),k.copy(ht),W=Vt),x=V,P=!1}function H(V,Ee){V.side===Ci?ve(s.CULL_FACE):de(s.CULL_FACE);let Ne=V.side===Li;Ee&&(Ne=!Ne),wt(Ne),V.blending===jn&&V.transparent===!1?Ht(Ln):Ht(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),u.setFunc(V.depthFunc),u.setTest(V.depthTest),u.setMask(V.depthWrite),o.setMask(V.colorWrite);let Ie=V.stencilWrite;h.setTest(Ie),Ie&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),je(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(V){I!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),I=V)}function Ct(V){V!==_0?(de(s.CULL_FACE),V!==G&&(V===lh?s.cullFace(s.BACK):V===y0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),G=V}function Xt(V){V!==ee&&(ue&&s.lineWidth(V),ee=V)}function je(V,Ee,Ne){V?(de(s.POLYGON_OFFSET_FILL),(ne!==Ee||ce!==Ne)&&(s.polygonOffset(Ee,Ne),ne=Ee,ce=Ne)):ve(s.POLYGON_OFFSET_FILL)}function ye(V){V?de(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function et(V){V===void 0&&(V=s.TEXTURE0+me-1),we!==V&&(s.activeTexture(V),we=V)}function bt(V,Ee,Ne){Ne===void 0&&(we===null?Ne=s.TEXTURE0+me-1:Ne=we);let Ie=Ce[Ne];Ie===void 0&&(Ie={type:void 0,texture:void 0},Ce[Ne]=Ie),(Ie.type!==V||Ie.texture!==Ee)&&(we!==Ne&&(s.activeTexture(Ne),we=Ne),s.bindTexture(V,Ee||K[V]),Ie.type=V,Ie.texture=Ee)}function z(){let V=Ce[we];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function ge(){try{s.texSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function xe(){try{s.texSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Fe(){try{s.texStorage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ft(){try{s.texStorage3D(...arguments)}catch(V){V("WebGLState:",V)}}function tt(){try{s.texImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function Ae(){try{s.texImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Re(V){$.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),$.copy(V))}function Xe(V){fe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),fe.copy(V))}function st(V,Ee){let Ne=d.get(Ee);Ne===void 0&&(Ne=new WeakMap,d.set(Ee,Ne));let Ie=Ne.get(V);Ie===void 0&&(Ie=s.getUniformBlockIndex(Ee,V.name),Ne.set(V,Ie))}function ze(V,Ee){let Ie=d.get(Ee).get(V);m.get(Ee)!==Ie&&(s.uniformBlockBinding(Ee,Ie,V.__bindingPointIndex),m.set(Ee,Ie))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},we=null,Ce={},M={},_=new WeakMap,g=[],w=null,R=!1,x=null,T=null,D=null,N=null,U=null,B=null,O=null,k=new vt(0,0,0),W=0,P=!1,I=null,G=null,ee=null,ne=null,ce=null,$.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),u.reset(),h.reset()}return{buffers:{color:o,depth:u,stencil:h},enable:de,disable:ve,bindFramebuffer:ke,drawBuffers:Oe,useProgram:Ke,setBlending:Ht,setMaterial:H,setFlipSided:wt,setCullFace:Ct,setLineWidth:Xt,setPolygonOffset:je,setScissorTest:ye,activeTexture:et,bindTexture:bt,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:ie,texImage2D:tt,texImage3D:Ae,updateUBOMapping:st,uniformBlockBinding:ze,texStorage2D:Fe,texStorage3D:ft,texSubImage2D:ge,texSubImage3D:xe,compressedTexSubImage2D:le,compressedTexSubImage3D:be,scissor:Re,viewport:Xe,reset:Je}}function Q_(s,e,t,n,a,o,u){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ct,y=new WeakMap,M,_=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function w(z,C){return g?new OffscreenCanvas(z,C):zr("canvas")}function R(z,C,ie){let ge=1,xe=bt(z);if((xe.width>ie||xe.height>ie)&&(ge=ie/Math.max(xe.width,xe.height)),ge<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let le=Math.floor(ge*xe.width),be=Math.floor(ge*xe.height);M===void 0&&(M=w(le,be));let Fe=C?w(le,be):M;return Fe.width=le,Fe.height=be,Fe.getContext("2d").drawImage(z,0,0,le,be),_t("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+le+"x"+be+")."),Fe}else return"data"in z&&_t("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),z;return z}function x(z){return z.generateMipmaps}function T(z){s.generateMipmap(z)}function D(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(z,C,ie,ge,xe=!1){if(z!==null){if(s[z]!==void 0)return s[z];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let le=C;if(C===s.RED&&(ie===s.FLOAT&&(le=s.R32F),ie===s.HALF_FLOAT&&(le=s.R16F),ie===s.UNSIGNED_BYTE&&(le=s.R8)),C===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(le=s.R8UI),ie===s.UNSIGNED_SHORT&&(le=s.R16UI),ie===s.UNSIGNED_INT&&(le=s.R32UI),ie===s.BYTE&&(le=s.R8I),ie===s.SHORT&&(le=s.R16I),ie===s.INT&&(le=s.R32I)),C===s.RG&&(ie===s.FLOAT&&(le=s.RG32F),ie===s.HALF_FLOAT&&(le=s.RG16F),ie===s.UNSIGNED_BYTE&&(le=s.RG8)),C===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(le=s.RG8UI),ie===s.UNSIGNED_SHORT&&(le=s.RG16UI),ie===s.UNSIGNED_INT&&(le=s.RG32UI),ie===s.BYTE&&(le=s.RG8I),ie===s.SHORT&&(le=s.RG16I),ie===s.INT&&(le=s.RG32I)),C===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(le=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(le=s.RGB16UI),ie===s.UNSIGNED_INT&&(le=s.RGB32UI),ie===s.BYTE&&(le=s.RGB8I),ie===s.SHORT&&(le=s.RGB16I),ie===s.INT&&(le=s.RGB32I)),C===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),ie===s.UNSIGNED_INT&&(le=s.RGBA32UI),ie===s.BYTE&&(le=s.RGBA8I),ie===s.SHORT&&(le=s.RGBA16I),ie===s.INT&&(le=s.RGBA32I)),C===s.RGB&&(ie===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),C===s.RGBA){let be=xe?Fr:Ot.getTransfer(ge);ie===s.FLOAT&&(le=s.RGBA32F),ie===s.HALF_FLOAT&&(le=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(le=be===qt?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function U(z,C){let ie;return z?C===null||C===Fs||C===Qa?ie=s.DEPTH24_STENCIL8:C===vn?ie=s.DEPTH32F_STENCIL8:C===Ka&&(ie=s.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Fs||C===Qa?ie=s.DEPTH_COMPONENT24:C===vn?ie=s.DEPTH_COMPONENT32F:C===Ka&&(ie=s.DEPTH_COMPONENT16),ie}function B(z,C){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ji&&z.minFilter!==tn?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function O(z){let C=z.target;C.removeEventListener("dispose",O),W(C),C.isVideoTexture&&y.delete(C)}function k(z){let C=z.target;C.removeEventListener("dispose",k),I(C)}function W(z){let C=n.get(z);if(C.__webglInit===void 0)return;let ie=z.source,ge=_.get(ie);if(ge){let xe=ge[C.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(z),Object.keys(ge).length===0&&_.delete(ie)}n.remove(z)}function P(z){let C=n.get(z);s.deleteTexture(C.__webglTexture);let ie=z.source,ge=_.get(ie);delete ge[C.__cacheKey],u.memory.textures--}function I(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let xe=0;xe<C.__webglFramebuffer[ge].length;xe++)s.deleteFramebuffer(C.__webglFramebuffer[ge][xe]);else s.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)s.deleteFramebuffer(C.__webglFramebuffer[ge]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ie=z.textures;for(let ge=0,xe=ie.length;ge<xe;ge++){let le=n.get(ie[ge]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),u.memory.textures--),n.remove(ie[ge])}n.remove(z)}let G=0;function ee(){G=0}function ne(){let z=G;return z>=a.maxTextures&&_t("WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+a.maxTextures),G+=1,z}function ce(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function me(z,C){let ie=n.get(z);if(z.isVideoTexture&&ye(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ie.__version!==z.version){let ge=z.image;if(ge===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{K(ie,z,C);return}}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+C)}function ue(z,C){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){K(ie,z,C);return}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+C)}function Pe(z,C){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){K(ie,z,C);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+C)}function X(z,C){let ie=n.get(z);if(z.version>0&&ie.__version!==z.version){de(ie,z,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+C)}let we={[Fc]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},Ce={[Ji]:s.NEAREST,[Y0]:s.NEAREST_MIPMAP_NEAREST,[fo]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[El]:s.LINEAR_MIPMAP_NEAREST,[Us]:s.LINEAR_MIPMAP_LINEAR},nt={[K0]:s.NEVER,[nm]:s.ALWAYS,[Q0]:s.LESS,[Mh]:s.LEQUAL,[j0]:s.EQUAL,[im]:s.GEQUAL,[em]:s.GREATER,[tm]:s.NOTEQUAL};function yt(z,C){if(C.type===vn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===tn||C.magFilter===El||C.magFilter===fo||C.magFilter===Us||C.minFilter===tn||C.minFilter===El||C.minFilter===fo||C.minFilter===Us)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,we[C.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,we[C.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,we[C.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,Ce[C.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,Ce[C.minFilter]),C.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,nt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ji||C.minFilter!==fo&&C.minFilter!==Us||C.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,a.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function $(z,C){let ie=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",O));let ge=C.source,xe=_.get(ge);xe===void 0&&(xe={},_.set(ge,xe));let le=ce(C);if(le!==z.__cacheKey){xe[le]===void 0&&(xe[le]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ie=!0),xe[le].usedTimes++;let be=xe[z.__cacheKey];be!==void 0&&(xe[z.__cacheKey].usedTimes--,be.usedTimes===0&&P(C)),z.__cacheKey=le,z.__webglTexture=xe[le].texture}return ie}function fe(z,C,ie){return Math.floor(Math.floor(z/ie)/C)}function Te(z,C,ie,ge){let le=z.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,ie,ge,C.data);else{le.sort((Ae,Re)=>Ae.start-Re.start);let be=0;for(let Ae=1;Ae<le.length;Ae++){let Re=le[be],Xe=le[Ae],st=Re.start+Re.count,ze=fe(Xe.start,C.width,4),Je=fe(Re.start,C.width,4);Xe.start<=st+1&&ze===Je&&fe(Xe.start+Xe.count-1,C.width,4)===ze?Re.count=Math.max(Re.count,Xe.start+Xe.count-Re.start):(++be,le[be]=Xe)}le.length=be+1;let Fe=s.getParameter(s.UNPACK_ROW_LENGTH),ft=s.getParameter(s.UNPACK_SKIP_PIXELS),tt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Ae=0,Re=le.length;Ae<Re;Ae++){let Xe=le[Ae],st=Math.floor(Xe.start/4),ze=Math.ceil(Xe.count/4),Je=st%C.width,V=Math.floor(st/C.width),Ee=ze,Ne=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Je),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,Je,V,Ee,Ne,ie,ge,C.data)}z.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Fe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),s.pixelStorei(s.UNPACK_SKIP_ROWS,tt)}}function K(z,C,ie){let ge=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=s.TEXTURE_3D);let xe=$(z,C),le=C.source;t.bindTexture(ge,z.__webglTexture,s.TEXTURE0+ie);let be=n.get(le);if(le.version!==be.__version||xe===!0){t.activeTexture(s.TEXTURE0+ie);let Fe=Ot.getPrimaries(Ot.workingColorSpace),ft=C.colorSpace===as?null:Ot.getPrimaries(C.colorSpace),tt=C.colorSpace===as||Fe===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Ae=R(C.image,!1,a.maxTextureSize);Ae=et(C,Ae);let Re=o.convert(C.format,C.colorSpace),Xe=o.convert(C.type),st=N(C.internalFormat,Re,Xe,C.colorSpace,C.isVideoTexture);yt(ge,C);let ze,Je=C.mipmaps,V=C.isVideoTexture!==!0,Ee=be.__version===void 0||xe===!0,Ne=le.dataReady,Ie=B(C,Ae);if(C.isDepthTexture)st=U(C.format===ja,C.type),Ee&&(V?t.texStorage2D(s.TEXTURE_2D,1,st,Ae.width,Ae.height):t.texImage2D(s.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Re,Xe,null));else if(C.isDataTexture)if(Je.length>0){V&&Ee&&t.texStorage2D(s.TEXTURE_2D,Ie,st,Je[0].width,Je[0].height);for(let Se=0,Me=Je.length;Se<Me;Se++)ze=Je[Se],V?Ne&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,ze.width,ze.height,Re,Xe,ze.data):t.texImage2D(s.TEXTURE_2D,Se,st,ze.width,ze.height,0,Re,Xe,ze.data);C.generateMipmaps=!1}else V?(Ee&&t.texStorage2D(s.TEXTURE_2D,Ie,st,Ae.width,Ae.height),Ne&&Te(C,Ae,Re,Xe)):t.texImage2D(s.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Re,Xe,Ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,st,Je[0].width,Je[0].height,Ae.depth);for(let Se=0,Me=Je.length;Se<Me;Se++)if(ze=Je[Se],C.format!==un)if(Re!==null)if(V){if(Ne)if(C.layerUpdates.size>0){let Ye=Ih(ze.width,ze.height,C.format,C.type);for(let ht of C.layerUpdates){let Vt=ze.data.subarray(ht*Ye/ze.data.BYTES_PER_ELEMENT,(ht+1)*Ye/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,ht,ze.width,ze.height,1,Re,Vt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,ze.width,ze.height,Ae.depth,Re,ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,st,ze.width,ze.height,Ae.depth,0,ze.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,ze.width,ze.height,Ae.depth,Re,Xe,ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,st,ze.width,ze.height,Ae.depth,0,Re,Xe,ze.data)}else{V&&Ee&&t.texStorage2D(s.TEXTURE_2D,Ie,st,Je[0].width,Je[0].height);for(let Se=0,Me=Je.length;Se<Me;Se++)ze=Je[Se],C.format!==un?Re!==null?V?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,ze.width,ze.height,Re,ze.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,st,ze.width,ze.height,0,ze.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ne&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,ze.width,ze.height,Re,Xe,ze.data):t.texImage2D(s.TEXTURE_2D,Se,st,ze.width,ze.height,0,Re,Xe,ze.data)}else if(C.isDataArrayTexture)if(V){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,st,Ae.width,Ae.height,Ae.depth),Ne)if(C.layerUpdates.size>0){let Se=Ih(Ae.width,Ae.height,C.format,C.type);for(let Me of C.layerUpdates){let Ye=Ae.data.subarray(Me*Se/Ae.data.BYTES_PER_ELEMENT,(Me+1)*Se/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Me,Ae.width,Ae.height,1,Re,Xe,Ye)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Re,Xe,Ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Ae.width,Ae.height,Ae.depth,0,Re,Xe,Ae.data);else if(C.isData3DTexture)V?(Ee&&t.texStorage3D(s.TEXTURE_3D,Ie,st,Ae.width,Ae.height,Ae.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Re,Xe,Ae.data)):t.texImage3D(s.TEXTURE_3D,0,st,Ae.width,Ae.height,Ae.depth,0,Re,Xe,Ae.data);else if(C.isFramebufferTexture){if(Ee)if(V)t.texStorage2D(s.TEXTURE_2D,Ie,st,Ae.width,Ae.height);else{let Se=Ae.width,Me=Ae.height;for(let Ye=0;Ye<Ie;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,st,Se,Me,0,Re,Xe,null),Se>>=1,Me>>=1}}else if(Je.length>0){if(V&&Ee){let Se=bt(Je[0]);t.texStorage2D(s.TEXTURE_2D,Ie,st,Se.width,Se.height)}for(let Se=0,Me=Je.length;Se<Me;Se++)ze=Je[Se],V?Ne&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Re,Xe,ze):t.texImage2D(s.TEXTURE_2D,Se,st,Re,Xe,ze);C.generateMipmaps=!1}else if(V){if(Ee){let Se=bt(Ae);t.texStorage2D(s.TEXTURE_2D,Ie,st,Se.width,Se.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Xe,Ae)}else t.texImage2D(s.TEXTURE_2D,0,st,Re,Xe,Ae);x(C)&&T(ge),be.__version=le.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function de(z,C,ie){if(C.image.length!==6)return;let ge=$(z,C),xe=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+ie);let le=n.get(xe);if(xe.version!==le.__version||ge===!0){t.activeTexture(s.TEXTURE0+ie);let be=Ot.getPrimaries(Ot.workingColorSpace),Fe=C.colorSpace===as?null:Ot.getPrimaries(C.colorSpace),ft=C.colorSpace===as||be===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ae=C.image[0]&&C.image[0].isDataTexture,Re=[];for(let Me=0;Me<6;Me++)!tt&&!Ae?Re[Me]=R(C.image[Me],!0,a.maxCubemapSize):Re[Me]=Ae?C.image[Me].image:C.image[Me],Re[Me]=et(C,Re[Me]);let Xe=Re[0],st=o.convert(C.format,C.colorSpace),ze=o.convert(C.type),Je=N(C.internalFormat,st,ze,C.colorSpace),V=C.isVideoTexture!==!0,Ee=le.__version===void 0||ge===!0,Ne=xe.dataReady,Ie=B(C,Xe);yt(s.TEXTURE_CUBE_MAP,C);let Se;if(tt){V&&Ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,Je,Xe.width,Xe.height);for(let Me=0;Me<6;Me++){Se=Re[Me].mipmaps;for(let Ye=0;Ye<Se.length;Ye++){let ht=Se[Ye];C.format!==un?st!==null?V?Ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,ht.width,ht.height,st,ht.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,Je,ht.width,ht.height,0,ht.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,ht.width,ht.height,st,ze,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,Je,ht.width,ht.height,0,st,ze,ht.data)}}}else{if(Se=C.mipmaps,V&&Ee){Se.length>0&&Ie++;let Me=bt(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,Je,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ae){V?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Re[Me].width,Re[Me].height,st,ze,Re[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Je,Re[Me].width,Re[Me].height,0,st,ze,Re[Me].data);for(let Ye=0;Ye<Se.length;Ye++){let Vt=Se[Ye].image[Me].image;V?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,Vt.width,Vt.height,st,ze,Vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,Je,Vt.width,Vt.height,0,st,ze,Vt.data)}}else{V?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,st,ze,Re[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Je,st,ze,Re[Me]);for(let Ye=0;Ye<Se.length;Ye++){let ht=Se[Ye];V?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,st,ze,ht.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,Je,st,ze,ht.image[Me])}}}x(C)&&T(s.TEXTURE_CUBE_MAP),le.__version=xe.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ve(z,C,ie,ge,xe,le){let be=o.convert(ie.format,ie.colorSpace),Fe=o.convert(ie.type),ft=N(ie.internalFormat,be,Fe,ie.colorSpace),tt=n.get(C),Ae=n.get(ie);if(Ae.__renderTarget=C,!tt.__hasExternalTextures){let Re=Math.max(1,C.width>>le),Xe=Math.max(1,C.height>>le);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,le,ft,Re,Xe,C.depth,0,be,Fe,null):t.texImage2D(xe,le,ft,Re,Xe,0,be,Fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),je(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,xe,Ae.__webglTexture,0,Xt(C)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,xe,Ae.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(z,C,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,z),C.depthBuffer){let ge=C.depthTexture,xe=ge&&ge.isDepthTexture?ge.type:null,le=U(C.stencilBuffer,xe),be=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=Xt(C);je(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,le,C.width,C.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,le,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,le,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,z)}else{let ge=C.textures;for(let xe=0;xe<ge.length;xe++){let le=ge[xe],be=o.convert(le.format,le.colorSpace),Fe=o.convert(le.type),ft=N(le.internalFormat,be,Fe,le.colorSpace),tt=Xt(C);ie&&je(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,ft,C.width,C.height):je(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,ft,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ft,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=n.get(C.depthTexture);ge.__renderTarget=C,(!ge.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),me(C.depthTexture,0);let xe=ge.__webglTexture,le=Xt(C);if(C.depthTexture.format===Va)je(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(C.depthTexture.format===ja)je(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ke(z){let C=n.get(z),ie=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let ge=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ge){let xe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ge.removeEventListener("dispose",xe)};ge.addEventListener("dispose",xe),C.__depthDisposeCallback=xe}C.__boundDepthTexture=ge}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let ge=z.texture.mipmaps;ge&&ge.length>0?Oe(C.__webglFramebuffer[0],z):Oe(C.__webglFramebuffer,z)}else if(ie){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]===void 0)C.__webglDepthbuffer[ge]=s.createRenderbuffer(),ke(C.__webglDepthbuffer[ge],z,!1);else{let xe=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,le)}}else{let ge=z.texture.mipmaps;if(ge&&ge.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ke(C.__webglDepthbuffer,z,!1);else{let xe=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(z,C,ie){let ge=n.get(z);C!==void 0&&ve(ge.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&Ke(z)}function At(z){let C=z.texture,ie=n.get(z),ge=n.get(C);z.addEventListener("dispose",k);let xe=z.textures,le=z.isWebGLCubeRenderTarget===!0,be=xe.length>1;if(be||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=C.version,u.memory.textures++),le){ie.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(C.mipmaps&&C.mipmaps.length>0){ie.__webglFramebuffer[Fe]=[];for(let ft=0;ft<C.mipmaps.length;ft++)ie.__webglFramebuffer[Fe][ft]=s.createFramebuffer()}else ie.__webglFramebuffer[Fe]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Fe=0;Fe<C.mipmaps.length;Fe++)ie.__webglFramebuffer[Fe]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(be)for(let Fe=0,ft=xe.length;Fe<ft;Fe++){let tt=n.get(xe[Fe]);tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture(),u.memory.textures++)}if(z.samples>0&&je(z)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Fe=0;Fe<xe.length;Fe++){let ft=xe[Fe];ie.__webglColorRenderbuffer[Fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[Fe]);let tt=o.convert(ft.format,ft.colorSpace),Ae=o.convert(ft.type),Re=N(ft.internalFormat,tt,Ae,ft.colorSpace,z.isXRRenderTarget===!0),Xe=Xt(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Re,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,ie.__webglColorRenderbuffer[Fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(ie.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),yt(s.TEXTURE_CUBE_MAP,C);for(let Fe=0;Fe<6;Fe++)if(C.mipmaps&&C.mipmaps.length>0)for(let ft=0;ft<C.mipmaps.length;ft++)ve(ie.__webglFramebuffer[Fe][ft],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ft);else ve(ie.__webglFramebuffer[Fe],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);x(C)&&T(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let Fe=0,ft=xe.length;Fe<ft;Fe++){let tt=xe[Fe],Ae=n.get(tt),Re=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Re=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,Ae.__webglTexture),yt(Re,tt),ve(ie.__webglFramebuffer,z,tt,s.COLOR_ATTACHMENT0+Fe,Re,0),x(tt)&&T(Re)}t.unbindTexture()}else{let Fe=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Fe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ge.__webglTexture),yt(Fe,C),C.mipmaps&&C.mipmaps.length>0)for(let ft=0;ft<C.mipmaps.length;ft++)ve(ie.__webglFramebuffer[ft],z,C,s.COLOR_ATTACHMENT0,Fe,ft);else ve(ie.__webglFramebuffer,z,C,s.COLOR_ATTACHMENT0,Fe,0);x(C)&&T(Fe),t.unbindTexture()}z.depthBuffer&&Ke(z)}function Ht(z){let C=z.textures;for(let ie=0,ge=C.length;ie<ge;ie++){let xe=C[ie];if(x(xe)){let le=D(z),be=n.get(xe).__webglTexture;t.bindTexture(le,be),T(le),t.unbindTexture()}}}let H=[],wt=[];function Ct(z){if(z.samples>0){if(je(z)===!1){let C=z.textures,ie=z.width,ge=z.height,xe=s.COLOR_BUFFER_BIT,le=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(z),Fe=C.length>1;if(Fe)for(let tt=0;tt<C.length;tt++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ft=z.texture.mipmaps;ft&&ft.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let tt=0;tt<C.length;tt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[tt]);let Ae=n.get(C[tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,ie,ge,0,0,ie,ge,xe,s.NEAREST),m===!0&&(H.length=0,wt.length=0,H.push(s.COLOR_ATTACHMENT0+tt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(H.push(le),wt.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,wt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Fe)for(let tt=0;tt<C.length;tt++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,be.__webglColorRenderbuffer[tt]);let Ae=n.get(C[tt]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){let C=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Xt(z){return Math.min(a.maxSamples,z.samples)}function je(z){let C=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(z){let C=u.render.frame;y.get(z)!==C&&(y.set(z,C),z.update())}function et(z,C){let ie=z.colorSpace,ge=z.format,xe=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ie!==ia&&ie!==as&&(Ot.getTransfer(ie)===qt?(ge!==un||xe!==xn)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",ie)),C}function bt(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(d.width=z.naturalWidth||z.width,d.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(d.width=z.displayWidth,d.height=z.displayHeight):(d.width=z.width,d.height=z.height),d}this.allocateTextureUnit=ne,this.resetTextureUnits=ee,this.setTexture2D=me,this.setTexture2DArray=ue,this.setTexture3D=Pe,this.setTextureCube=X,this.rebindTextures=Ft,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=je}function j_(s,e){function t(n,a=as){let o,u=Ot.getTransfer(a);if(n===xn)return s.UNSIGNED_BYTE;if(n===Rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return s.BYTE;if(n===gh)return s.SHORT;if(n===Ka)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===Fs)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===ca)return s.HALF_FLOAT;if(n===_h)return s.ALPHA;if(n===yh)return s.RGB;if(n===un)return s.RGBA;if(n===Va)return s.DEPTH_COMPONENT;if(n===ja)return s.DEPTH_STENCIL;if(n===Pl)return s.RED;if(n===Ll)return s.RED_INTEGER;if(n===Dl)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===ho||n===po||n===mo||n===go)if(u===qt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ho)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ho)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===zl||n===Bl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Gl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===kl||n===Vl)return u===qt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Gl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===eu||n===tu||n===iu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Hl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eu)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tu)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return u===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nu||n===su||n===au)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===nu)return u===qt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===su)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===au)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ru||n===ou||n===cu||n===lu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ru)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $i({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends es{constructor(e,t){super();let n=this,a=null,o=1,u=null,h="local-floor",m=1,d=null,y=null,M=null,_=null,g=null,w=null,R=typeof XRWebGLBinding!="undefined",x=new Gh,T={},D=t.getContextAttributes(),N=null,U=null,B=[],O=[],k=new ct,W=null,P=new Pi;P.viewport=new Wt;let I=new Pi;I.viewport=new Wt;let G=[P,I],ee=new ml,ne=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=B[K];return de===void 0&&(de=new Xa,B[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=B[K];return de===void 0&&(de=new Xa,B[K]=de),de.getGripSpace()},this.getHand=function(K){let de=B[K];return de===void 0&&(de=new Xa,B[K]=de),de.getHandSpace()};function me(K){let de=O.indexOf(K.inputSource);if(de===-1)return;let ve=B[de];ve!==void 0&&(ve.update(K.inputSource,K.frame,d||u),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function ue(){a.removeEventListener("select",me),a.removeEventListener("selectstart",me),a.removeEventListener("selectend",me),a.removeEventListener("squeeze",me),a.removeEventListener("squeezestart",me),a.removeEventListener("squeezeend",me),a.removeEventListener("end",ue),a.removeEventListener("inputsourceschange",Pe);for(let K=0;K<B.length;K++){let de=O[K];de!==null&&(O[K]=null,B[K].disconnect(de))}ne=null,ce=null,x.reset();for(let K in T)delete T[K];e.setRenderTarget(N),g=null,_=null,M=null,a=null,U=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,n.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(K){d=K},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return M===null&&R&&(M=new XRWebGLBinding(a,t)),M},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(N=e.getRenderTarget(),a.addEventListener("select",me),a.addEventListener("selectstart",me),a.addEventListener("selectend",me),a.addEventListener("squeeze",me),a.addEventListener("squeezestart",me),a.addEventListener("squeezeend",me),a.addEventListener("end",ue),a.addEventListener("inputsourceschange",Pe),D.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(k),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ke=null,Oe=null;D.depth&&(Oe=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=D.stencil?ja:Va,ke=D.stencil?Qa:Fs);let Ke={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:o};M=this.getBinding(),_=M.createProjectionLayer(Ke),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new En(_.textureWidth,_.textureHeight,{format:un,type:xn,depthTexture:new Qr(_.textureWidth,_.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{let ve={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),U=new En(g.framebufferWidth,g.framebufferHeight,{format:un,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),d=null,u=await a.requestReferenceSpace(h),Te.setContext(a),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Pe(K){for(let de=0;de<K.removed.length;de++){let ve=K.removed[de],ke=O.indexOf(ve);ke>=0&&(O[ke]=null,B[ke].disconnect(ve))}for(let de=0;de<K.added.length;de++){let ve=K.added[de],ke=O.indexOf(ve);if(ke===-1){for(let Ke=0;Ke<B.length;Ke++)if(Ke>=O.length){O.push(ve),ke=Ke;break}else if(O[Ke]===null){O[Ke]=ve,ke=Ke;break}if(ke===-1)break}let Oe=B[ke];Oe&&Oe.connect(ve)}}let X=new q,we=new q;function Ce(K,de,ve){X.setFromMatrixPosition(de.matrixWorld),we.setFromMatrixPosition(ve.matrixWorld);let ke=X.distanceTo(we),Oe=de.projectionMatrix.elements,Ke=ve.projectionMatrix.elements,Ft=Oe[14]/(Oe[10]-1),At=Oe[14]/(Oe[10]+1),Ht=(Oe[9]+1)/Oe[5],H=(Oe[9]-1)/Oe[5],wt=(Oe[8]-1)/Oe[0],Ct=(Ke[8]+1)/Ke[0],Xt=Ft*wt,je=Ft*Ct,ye=ke/(-wt+Ct),et=ye*-wt;if(de.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(et),K.translateZ(ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Oe[10]===-1)K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let bt=Ft+ye,z=At+ye,C=Xt-et,ie=je+(ke-et),ge=Ht*At/z*bt,xe=H*At/z*bt;K.projectionMatrix.makePerspective(C,ie,ge,xe,bt,z),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let de=K.near,ve=K.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),ee.near=I.near=P.near=de,ee.far=I.far=P.far=ve,(ne!==ee.near||ce!==ee.far)&&(a.updateRenderState({depthNear:ee.near,depthFar:ee.far}),ne=ee.near,ce=ee.far),ee.layers.mask=K.layers.mask|6,P.layers.mask=ee.layers.mask&3,I.layers.mask=ee.layers.mask&5;let ke=K.parent,Oe=ee.cameras;nt(ee,ke);for(let Ke=0;Ke<Oe.length;Ke++)nt(Oe[Ke],ke);Oe.length===2?Ce(ee,P,I):ee.projectionMatrix.copy(P.projectionMatrix),yt(K,ee,ke)};function yt(K,de,ve){ve===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(_===null&&g===null))return m},this.setFoveation=function(K){m=K,_!==null&&(_.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ee)},this.getCameraTexture=function(K){return T[K]};let $=null;function fe(K,de){if(y=de.getViewerPose(d||u),w=de,y!==null){let ve=y.views;g!==null&&(e.setRenderTargetFramebuffer(U,g.framebuffer),e.setRenderTarget(U));let ke=!1;ve.length!==ee.cameras.length&&(ee.cameras.length=0,ke=!0);for(let At=0;At<ve.length;At++){let Ht=ve[At],H=null;if(g!==null)H=g.getViewport(Ht);else{let Ct=M.getViewSubImage(_,Ht);H=Ct.viewport,At===0&&(e.setRenderTargetTextures(U,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(U))}let wt=G[At];wt===void 0&&(wt=new Pi,wt.layers.enable(At),wt.viewport=new Wt,G[At]=wt),wt.matrix.fromArray(Ht.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Ht.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(H.x,H.y,H.width,H.height),At===0&&(ee.matrix.copy(wt.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),ke===!0&&ee.cameras.push(wt)}let Oe=a.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){M=n.getBinding();let At=M.getDepthInformation(ve[0]);At&&At.isValid&&At.texture&&x.init(At,a.renderState)}if(Oe&&Oe.includes("camera-access")&&R){e.state.unbindTexture(),M=n.getBinding();for(let At=0;At<ve.length;At++){let Ht=ve[At].camera;if(Ht){let H=T[Ht];H||(H=new jr,T[Ht]=H);let wt=M.getCameraImage(Ht);H.sourceTexture=wt}}}}for(let ve=0;ve<B.length;ve++){let ke=O[ve],Oe=B[ve];ke!==null&&Oe!==void 0&&Oe.update(ke,de,d||u)}$&&$(K,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),w=null}let Te=new Pm;Te.setAnimationLoop(fe),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},fa=new gn,iy=new Bt;function ny(s,e){function t(x,T){x.matrixAutoUpdate===!0&&x.updateMatrix(),T.value.copy(x.matrix)}function n(x,T){T.color.getRGB(x.fogColor.value,wh(s)),T.isFog?(x.fogNear.value=T.near,x.fogFar.value=T.far):T.isFogExp2&&(x.fogDensity.value=T.density)}function a(x,T,D,N,U){T.isMeshBasicMaterial||T.isMeshLambertMaterial?o(x,T):T.isMeshToonMaterial?(o(x,T),M(x,T)):T.isMeshPhongMaterial?(o(x,T),y(x,T)):T.isMeshStandardMaterial?(o(x,T),_(x,T),T.isMeshPhysicalMaterial&&g(x,T,U)):T.isMeshMatcapMaterial?(o(x,T),w(x,T)):T.isMeshDepthMaterial?o(x,T):T.isMeshDistanceMaterial?(o(x,T),R(x,T)):T.isMeshNormalMaterial?o(x,T):T.isLineBasicMaterial?(u(x,T),T.isLineDashedMaterial&&h(x,T)):T.isPointsMaterial?m(x,T,D,N):T.isSpriteMaterial?d(x,T):T.isShadowMaterial?(x.color.value.copy(T.color),x.opacity.value=T.opacity):T.isShaderMaterial&&(T.uniformsNeedUpdate=!1)}function o(x,T){x.opacity.value=T.opacity,T.color&&x.diffuse.value.copy(T.color),T.emissive&&x.emissive.value.copy(T.emissive).multiplyScalar(T.emissiveIntensity),T.map&&(x.map.value=T.map,t(T.map,x.mapTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.bumpMap&&(x.bumpMap.value=T.bumpMap,t(T.bumpMap,x.bumpMapTransform),x.bumpScale.value=T.bumpScale,T.side===Li&&(x.bumpScale.value*=-1)),T.normalMap&&(x.normalMap.value=T.normalMap,t(T.normalMap,x.normalMapTransform),x.normalScale.value.copy(T.normalScale),T.side===Li&&x.normalScale.value.negate()),T.displacementMap&&(x.displacementMap.value=T.displacementMap,t(T.displacementMap,x.displacementMapTransform),x.displacementScale.value=T.displacementScale,x.displacementBias.value=T.displacementBias),T.emissiveMap&&(x.emissiveMap.value=T.emissiveMap,t(T.emissiveMap,x.emissiveMapTransform)),T.specularMap&&(x.specularMap.value=T.specularMap,t(T.specularMap,x.specularMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest);let D=e.get(T),N=D.envMap,U=D.envMapRotation;N&&(x.envMap.value=N,fa.copy(U),fa.x*=-1,fa.y*=-1,fa.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),x.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(fa)),x.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=T.reflectivity,x.ior.value=T.ior,x.refractionRatio.value=T.refractionRatio),T.lightMap&&(x.lightMap.value=T.lightMap,x.lightMapIntensity.value=T.lightMapIntensity,t(T.lightMap,x.lightMapTransform)),T.aoMap&&(x.aoMap.value=T.aoMap,x.aoMapIntensity.value=T.aoMapIntensity,t(T.aoMap,x.aoMapTransform))}function u(x,T){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,T.map&&(x.map.value=T.map,t(T.map,x.mapTransform))}function h(x,T){x.dashSize.value=T.dashSize,x.totalSize.value=T.dashSize+T.gapSize,x.scale.value=T.scale}function m(x,T,D,N){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,x.size.value=T.size*D,x.scale.value=N*.5,T.map&&(x.map.value=T.map,t(T.map,x.uvTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest)}function d(x,T){x.diffuse.value.copy(T.color),x.opacity.value=T.opacity,x.rotation.value=T.rotation,T.map&&(x.map.value=T.map,t(T.map,x.mapTransform)),T.alphaMap&&(x.alphaMap.value=T.alphaMap,t(T.alphaMap,x.alphaMapTransform)),T.alphaTest>0&&(x.alphaTest.value=T.alphaTest)}function y(x,T){x.specular.value.copy(T.specular),x.shininess.value=Math.max(T.shininess,1e-4)}function M(x,T){T.gradientMap&&(x.gradientMap.value=T.gradientMap)}function _(x,T){x.metalness.value=T.metalness,T.metalnessMap&&(x.metalnessMap.value=T.metalnessMap,t(T.metalnessMap,x.metalnessMapTransform)),x.roughness.value=T.roughness,T.roughnessMap&&(x.roughnessMap.value=T.roughnessMap,t(T.roughnessMap,x.roughnessMapTransform)),T.envMap&&(x.envMapIntensity.value=T.envMapIntensity)}function g(x,T,D){x.ior.value=T.ior,T.sheen>0&&(x.sheenColor.value.copy(T.sheenColor).multiplyScalar(T.sheen),x.sheenRoughness.value=T.sheenRoughness,T.sheenColorMap&&(x.sheenColorMap.value=T.sheenColorMap,t(T.sheenColorMap,x.sheenColorMapTransform)),T.sheenRoughnessMap&&(x.sheenRoughnessMap.value=T.sheenRoughnessMap,t(T.sheenRoughnessMap,x.sheenRoughnessMapTransform))),T.clearcoat>0&&(x.clearcoat.value=T.clearcoat,x.clearcoatRoughness.value=T.clearcoatRoughness,T.clearcoatMap&&(x.clearcoatMap.value=T.clearcoatMap,t(T.clearcoatMap,x.clearcoatMapTransform)),T.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=T.clearcoatRoughnessMap,t(T.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),T.clearcoatNormalMap&&(x.clearcoatNormalMap.value=T.clearcoatNormalMap,t(T.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(T.clearcoatNormalScale),T.side===Li&&x.clearcoatNormalScale.value.negate())),T.dispersion>0&&(x.dispersion.value=T.dispersion),T.iridescence>0&&(x.iridescence.value=T.iridescence,x.iridescenceIOR.value=T.iridescenceIOR,x.iridescenceThicknessMinimum.value=T.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=T.iridescenceThicknessRange[1],T.iridescenceMap&&(x.iridescenceMap.value=T.iridescenceMap,t(T.iridescenceMap,x.iridescenceMapTransform)),T.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=T.iridescenceThicknessMap,t(T.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),T.transmission>0&&(x.transmission.value=T.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),T.transmissionMap&&(x.transmissionMap.value=T.transmissionMap,t(T.transmissionMap,x.transmissionMapTransform)),x.thickness.value=T.thickness,T.thicknessMap&&(x.thicknessMap.value=T.thicknessMap,t(T.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=T.attenuationDistance,x.attenuationColor.value.copy(T.attenuationColor)),T.anisotropy>0&&(x.anisotropyVector.value.set(T.anisotropy*Math.cos(T.anisotropyRotation),T.anisotropy*Math.sin(T.anisotropyRotation)),T.anisotropyMap&&(x.anisotropyMap.value=T.anisotropyMap,t(T.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=T.specularIntensity,x.specularColor.value.copy(T.specularColor),T.specularColorMap&&(x.specularColorMap.value=T.specularColorMap,t(T.specularColorMap,x.specularColorMapTransform)),T.specularIntensityMap&&(x.specularIntensityMap.value=T.specularIntensityMap,t(T.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,T){T.matcap&&(x.matcap.value=T.matcap)}function R(x,T){let D=e.get(T).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function sy(s,e,t,n){let a={},o={},u=[],h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(D,N){let U=N.program;n.uniformBlockBinding(D,U)}function d(D,N){let U=a[D.id];U===void 0&&(w(D),U=y(D),a[D.id]=U,D.addEventListener("dispose",x));let B=N.program;n.updateUBOMapping(D,B);let O=e.render.frame;o[D.id]!==O&&(_(D),o[D.id]=O)}function y(D){let N=M();D.__bindingPointIndex=N;let U=s.createBuffer(),B=D.__size,O=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,B,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,U),U}function M(){for(let D=0;D<h;D++)if(u.indexOf(D)===-1)return u.push(D),D;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){let N=a[D.id],U=D.uniforms,B=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let O=0,k=U.length;O<k;O++){let W=Array.isArray(U[O])?U[O]:[U[O]];for(let P=0,I=W.length;P<I;P++){let G=W[P];if(g(G,O,P,B)===!0){let ee=G.__offset,ne=Array.isArray(G.value)?G.value:[G.value],ce=0;for(let me=0;me<ne.length;me++){let ue=ne[me],Pe=R(ue);typeof ue=="number"||typeof ue=="boolean"?(G.__data[0]=ue,s.bufferSubData(s.UNIFORM_BUFFER,ee+ce,G.__data)):ue.isMatrix3?(G.__data[0]=ue.elements[0],G.__data[1]=ue.elements[1],G.__data[2]=ue.elements[2],G.__data[3]=0,G.__data[4]=ue.elements[3],G.__data[5]=ue.elements[4],G.__data[6]=ue.elements[5],G.__data[7]=0,G.__data[8]=ue.elements[6],G.__data[9]=ue.elements[7],G.__data[10]=ue.elements[8],G.__data[11]=0):(ue.toArray(G.__data,ce),ce+=Pe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ee,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(D,N,U,B){let O=D.value,k=N+"_"+U;if(B[k]===void 0)return typeof O=="number"||typeof O=="boolean"?B[k]=O:B[k]=O.clone(),!0;{let W=B[k];if(typeof O=="number"||typeof O=="boolean"){if(W!==O)return B[k]=O,!0}else if(W.equals(O)===!1)return W.copy(O),!0}return!1}function w(D){let N=D.uniforms,U=0,B=16;for(let k=0,W=N.length;k<W;k++){let P=Array.isArray(N[k])?N[k]:[N[k]];for(let I=0,G=P.length;I<G;I++){let ee=P[I],ne=Array.isArray(ee.value)?ee.value:[ee.value];for(let ce=0,me=ne.length;ce<me;ce++){let ue=ne[ce],Pe=R(ue),X=U%B,we=X%Pe.boundary,Ce=X+we;U+=we,Ce!==0&&B-Ce<Pe.storage&&(U+=B-Ce),ee.__data=new Float32Array(Pe.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=U,U+=Pe.storage}}}let O=U%B;return O>0&&(U+=B-O),D.__size=U,D.__cache={},this}function R(D){let N={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(N.boundary=4,N.storage=4):D.isVector2?(N.boundary=8,N.storage=8):D.isVector3||D.isColor?(N.boundary=16,N.storage=12):D.isVector4?(N.boundary=16,N.storage=16):D.isMatrix3?(N.boundary=48,N.storage=48):D.isMatrix4?(N.boundary=64,N.storage=64):D.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):_t("WebGLRenderer: Unsupported uniform value type.",D),N}function x(D){let N=D.target;N.removeEventListener("dispose",x);let U=u.indexOf(N.__bindingPointIndex);u.splice(U,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete o[N.id]}function T(){for(let D in a)s.deleteBuffer(a[D]);u=[],a={},o={}}return{bind:m,update:d,dispose:T}}var ay=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),rs=null;function ry(){return rs===null&&(rs=new Zr(ay,32,32,Dl,ca),rs.minFilter=tn,rs.magFilter=tn,rs.wrapS=An,rs.wrapT=An,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var hu=class{constructor(e={}){let{canvas:t=sm(),context:n=null,depth:a=!0,stencil:o=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:d=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=u;let w=new Set([Ul,Nl,Ll]),R=new Set([xn,Fs,Ka,Qa,Rl,Il]),x=new Uint32Array(4),T=new Int32Array(4),D=null,N=null,U=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1;this._outputColorSpace=xi;let W=0,P=0,I=null,G=-1,ee=null,ne=new Wt,ce=new Wt,me=null,ue=new vt(0),Pe=0,X=t.width,we=t.height,Ce=1,nt=null,yt=null,$=new Wt(0,0,X,we),fe=new Wt(0,0,X,we),Te=!1,K=new Ja,de=!1,ve=!1,ke=new Bt,Oe=new q,Ke=new Wt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ht(){return I===null?Ce:1}let H=n;function wt(L,Q){return t.getContext(L,Q)}try{let L={alpha:!0,depth:a,stencil:o,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:d,powerPreference:y,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),H===null){let Q="webgl2";if(H=wt(Q,L),H===null)throw wt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw L("WebGLRenderer: "+L.message),L}let Ct,Xt,je,ye,et,bt,z,C,ie,ge,xe,le,be,Fe,ft,tt,Ae,Re,Xe,st,ze,Je,V,Ee;function Ne(){Ct=new Mv(H),Ct.init(),Je=new j_(H,Ct),Xt=new dv(H,Ct,e,Je),je=new K_(H,Ct),Xt.reversedDepthBuffer&&_&&je.buffers.depth.setReversed(!0),ye=new Av(H),et=new z_,bt=new Q_(H,Ct,je,et,Xt,Je,ye),z=new mv(O),C=new bv(O),ie=new Rx(H),V=new fv(H,ie),ge=new Sv(H,ie,ye,V),xe=new Ev(H,ge,ie,ye),Xe=new wv(H,Xt,bt),tt=new pv(et),le=new O_(O,z,C,Ct,Xt,V,tt),be=new ny(O,et),Fe=new k_,ft=new X_(Ct),Re=new uv(O,z,C,je,xe,g,m),Ae=new J_(O,xe,Xt),Ee=new sy(H,ye,Xt,je),st=new hv(H,Ct,ye),ze=new Tv(H,Ct,ye),ye.programs=le.programs,O.capabilities=Xt,O.extensions=Ct,O.properties=et,O.renderLists=Fe,O.shadowMap=Ae,O.state=je,O.info=ye}Ne();let Ie=new Hh(O,H);this.xr=Ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=Ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(L){L!==void 0&&(Ce=L,this.setSize(X,we,!1))},this.getSize=function(L){return L.set(X,we)},this.setSize=function(L,Q,ae=!0){if(Ie.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,we=Q,t.width=Math.floor(L*Ce),t.height=Math.floor(Q*Ce),ae===!0&&(t.style.width=L+"px",t.style.height=Q+"px"),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(X*Ce,we*Ce).floor()},this.setDrawingBufferSize=function(L,Q,ae){X=L,we=Q,Ce=ae,t.width=Math.floor(L*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,L,Q)},this.getCurrentViewport=function(L){return L.copy(ne)},this.getViewport=function(L){return L.copy($)},this.setViewport=function(L,Q,ae,re){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,Q,ae,re),je.viewport(ne.copy($).multiplyScalar(Ce).round())},this.getScissor=function(L){return L.copy(fe)},this.setScissor=function(L,Q,ae,re){L.isVector4?fe.set(L.x,L.y,L.z,L.w):fe.set(L,Q,ae,re),je.scissor(ce.copy(fe).multiplyScalar(Ce).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(L){je.setScissorTest(Te=L)},this.setOpaqueSort=function(L){nt=L},this.setTransparentSort=function(L){yt=L},this.getClearColor=function(L){return L.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ae=!0){let re=0;if(L){let te=!1;if(I!==null){let De=I.texture.format;te=w.has(De)}if(te){let De=I.texture.type,Ve=R.has(De),Qe=Re.getClearColor(),He=Re.getClearAlpha(),at=Qe.r,gt=Qe.g,lt=Qe.b;Ve?(x[0]=at,x[1]=gt,x[2]=lt,x[3]=He,H.clearBufferuiv(H.COLOR,0,x)):(T[0]=at,T[1]=gt,T[2]=lt,T[3]=He,H.clearBufferiv(H.COLOR,0,T))}else re|=H.COLOR_BUFFER_BIT}Q&&(re|=H.DEPTH_BUFFER_BIT),ae&&(re|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Re.dispose(),Fe.dispose(),ft.dispose(),et.dispose(),z.dispose(),C.dispose(),xe.dispose(),V.dispose(),Ee.dispose(),le.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",ci),Ie.removeEventListener("sessionend",li),Di.stop()};function Se(L){L.preventDefault(),Ah("WebGLRenderer: Context Lost."),k=!0}function Me(){Ah("WebGLRenderer: Context Restored."),k=!1;let L=ye.autoReset,Q=Ae.enabled,ae=Ae.autoUpdate,re=Ae.needsUpdate,te=Ae.type;Ne(),ye.autoReset=L,Ae.enabled=Q,Ae.autoUpdate=ae,Ae.needsUpdate=re,Ae.type=te}function Ye(L){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ht(L){let Q=L.target;Q.removeEventListener("dispose",ht),Vt(Q)}function Vt(L){j(L),et.remove(L)}function j(L){let Q=et.get(L).programs;Q!==void 0&&(Q.forEach(function(ae){le.releaseProgram(ae)}),L.isShaderMaterial&&le.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ae,re,te,De){Q===null&&(Q=Ft);let Ve=te.isMesh&&te.matrixWorld.determinant()<0,Qe=rr(L,Q,ae,re,te);je.setMaterial(re,Ve);let He=ae.index,at=1;if(re.wireframe===!0){if(He=ge.getWireframeAttribute(ae),He===void 0)return;at=2}let gt=ae.drawRange,lt=ae.attributes.position,rt=gt.start*at,zt=(gt.start+gt.count)*at;De!==null&&(rt=Math.max(rt,De.start*at),zt=Math.min(zt,(De.start+De.count)*at)),He!==null?(rt=Math.max(rt,0),zt=Math.min(zt,He.count)):lt!=null&&(rt=Math.max(rt,0),zt=Math.min(zt,lt.count));let $t=zt-rt;if($t<0||$t===1/0)return;V.setup(te,re,Qe,ae,He);let ii,Gt=st;if(He!==null&&(ii=ie.get(He),Gt=ze,Gt.setIndex(ii)),te.isMesh)re.wireframe===!0?(je.setLineWidth(re.wireframeLinewidth*Ht()),Gt.setMode(H.LINES)):Gt.setMode(H.TRIANGLES);else if(te.isLine){let dt=re.linewidth;dt===void 0&&(dt=1),je.setLineWidth(dt*Ht()),te.isLineSegments?Gt.setMode(H.LINES):te.isLineLoop?Gt.setMode(H.LINE_LOOP):Gt.setMode(H.LINE_STRIP)}else te.isPoints?Gt.setMode(H.POINTS):te.isSprite&&Gt.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Ha("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Gt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))Gt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let dt=te._multiDrawStarts,Kt=te._multiDrawCounts,Ut=te._multiDrawCount,Ri=He?ie.get(He).bytesPerElement:1,ki=et.get(re).currentProgram.getUniforms();for(let pe=0;pe<Ut;pe++)ki.setValue(H,"_gl_DrawID",pe),Gt.render(dt[pe]/Ri,Kt[pe])}else if(te.isInstancedMesh)Gt.renderInstances(rt,$t,te.count);else if(ae.isInstancedBufferGeometry){let dt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Kt=Math.min(ae.instanceCount,dt);Gt.renderInstances(rt,$t,Kt)}else Gt.render(rt,$t)};function bi(L,Q,ae){L.transparent===!0&&L.side===Ci&&L.forceSinglePass===!1?(L.side=Li,L.needsUpdate=!0,Bi(L,Q,ae),L.side=Qn,L.needsUpdate=!0,Bi(L,Q,ae),L.side=Ci):Bi(L,Q,ae)}this.compile=function(L,Q,ae=null){ae===null&&(ae=L),N=ft.get(ae),N.init(Q),B.push(N),ae.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(N.pushLight(te),te.castShadow&&N.pushShadow(te))}),L!==ae&&L.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(N.pushLight(te),te.castShadow&&N.pushShadow(te))}),N.setupLights();let re=new Set;return L.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let De=te.material;if(De)if(Array.isArray(De))for(let Ve=0;Ve<De.length;Ve++){let Qe=De[Ve];bi(Qe,ae,te),re.add(Qe)}else bi(De,ae,te),re.add(De)}),N=B.pop(),re},this.compileAsync=function(L,Q,ae=null){let re=this.compile(L,Q,ae);return new Promise(te=>{function De(){if(re.forEach(function(Ve){et.get(Ve).currentProgram.isReady()&&re.delete(Ve)}),re.size===0){te(L);return}setTimeout(De,10)}Ct.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Nt=null;function oi(L){Nt&&Nt(L)}function ci(){Di.stop()}function li(){Di.start()}let Di=new Pm;Di.setAnimationLoop(oi),typeof self!="undefined"&&Di.setContext(self),this.setAnimationLoop=function(L){Nt=L,Ie.setAnimationLoop(L),L===null?Di.stop():Di.start()},Ie.addEventListener("sessionstart",ci),Ie.addEventListener("sessionend",li),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(Q),Q=Ie.getCamera()),L.isScene===!0&&L.onBeforeRender(O,L,Q,I),N=ft.get(L,B.length),N.init(Q),B.push(N),ke.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K.setFromProjectionMatrix(ke,mn,Q.reversedDepth),ve=this.localClippingEnabled,de=tt.init(this.clippingPlanes,ve),D=Fe.get(L,U.length),D.init(),U.push(D),Ie.enabled===!0&&Ie.isPresenting===!0){let De=O.xr.getDepthSensingMesh();De!==null&&zi(De,Q,-1/0,O.sortObjects)}zi(L,Q,0,O.sortObjects),D.finish(),O.sortObjects===!0&&D.sort(nt,yt),At=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,At&&Re.addToRenderList(D,L),this.info.render.frame++,de===!0&&tt.beginShadows();let ae=N.state.shadowsArray;Ae.render(ae,L,Q),de===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=D.opaque,te=D.transmissive;if(N.setupLights(),Q.isArrayCamera){let De=Q.cameras;if(te.length>0)for(let Ve=0,Qe=De.length;Ve<Qe;Ve++){let He=De[Ve];zs(re,te,L,He)}At&&Re.render(L);for(let Ve=0,Qe=De.length;Ve<Qe;Ve++){let He=De[Ve];da(D,L,He,He.viewport)}}else te.length>0&&zs(re,te,L,Q),At&&Re.render(L),da(D,L,Q);I!==null&&P===0&&(bt.updateMultisampleRenderTarget(I),bt.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(O,L,Q),V.resetDefaultState(),G=-1,ee=null,B.pop(),B.length>0?(N=B[B.length-1],de===!0&&tt.setGlobalState(O.clippingPlanes,N.state.camera)):N=null,U.pop(),U.length>0?D=U[U.length-1]:D=null};function zi(L,Q,ae,re){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)N.pushLight(L),L.castShadow&&N.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||K.intersectsSprite(L)){re&&Ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ke);let Ve=xe.update(L),Qe=L.material;Qe.visible&&D.push(L,Ve,Qe,ae,Ke.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||K.intersectsObject(L))){let Ve=xe.update(L),Qe=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ke.copy(L.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ke.copy(Ve.boundingSphere.center)),Ke.applyMatrix4(L.matrixWorld).applyMatrix4(ke)),Array.isArray(Qe)){let He=Ve.groups;for(let at=0,gt=He.length;at<gt;at++){let lt=He[at],rt=Qe[lt.materialIndex];rt&&rt.visible&&D.push(L,Ve,rt,ae,Ke.z,lt)}}else Qe.visible&&D.push(L,Ve,Qe,ae,Ke.z,null)}}let De=L.children;for(let Ve=0,Qe=De.length;Ve<Qe;Ve++)zi(De[Ve],Q,ae,re)}function da(L,Q,ae,re){let{opaque:te,transmissive:De,transparent:Ve}=L;N.setupLightsView(ae),de===!0&&tt.setGlobalState(O.clippingPlanes,ae),re&&je.viewport(ne.copy(re)),te.length>0&&Bs(te,Q,ae),De.length>0&&Bs(De,Q,ae),Ve.length>0&&Bs(Ve,Q,ae),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function zs(L,Q,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[re.id]===void 0&&(N.state.transmissionRenderTarget[re.id]=new En(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?ca:xn,minFilter:Us,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let De=N.state.transmissionRenderTarget[re.id],Ve=re.viewport||ne;De.setSize(Ve.z*O.transmissionResolutionScale,Ve.w*O.transmissionResolutionScale);let Qe=O.getRenderTarget(),He=O.getActiveCubeFace(),at=O.getActiveMipmapLevel();O.setRenderTarget(De),O.getClearColor(ue),Pe=O.getClearAlpha(),Pe<1&&O.setClearColor(16777215,.5),O.clear(),At&&Re.render(ae);let gt=O.toneMapping;O.toneMapping=ss;let lt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),N.setupLightsView(re),de===!0&&tt.setGlobalState(O.clippingPlanes,re),Bs(L,ae,re),bt.updateMultisampleRenderTarget(De),bt.updateRenderTargetMipmap(De),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let zt=0,$t=Q.length;zt<$t;zt++){let ii=Q[zt],{object:Gt,geometry:dt,material:Kt,group:Ut}=ii;if(Kt.side===Ci&&Gt.layers.test(re.layers)){let Ri=Kt.side;Kt.side=Li,Kt.needsUpdate=!0,Nn(Gt,ae,re,dt,Kt,Ut),Kt.side=Ri,Kt.needsUpdate=!0,rt=!0}}rt===!0&&(bt.updateMultisampleRenderTarget(De),bt.updateRenderTargetMipmap(De))}O.setRenderTarget(Qe,He,at),O.setClearColor(ue,Pe),lt!==void 0&&(re.viewport=lt),O.toneMapping=gt}function Bs(L,Q,ae){let re=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,De=L.length;te<De;te++){let Ve=L[te],{object:Qe,geometry:He,group:at}=Ve,gt=Ve.material;gt.allowOverride===!0&&re!==null&&(gt=re),Qe.layers.test(ae.layers)&&Nn(Qe,Q,ae,He,gt,at)}}function Nn(L,Q,ae,re,te,De){L.onBeforeRender(O,Q,ae,re,te,De),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),te.onBeforeRender(O,Q,ae,re,L,De),te.transparent===!0&&te.side===Ci&&te.forceSinglePass===!1?(te.side=Li,te.needsUpdate=!0,O.renderBufferDirect(ae,Q,re,te,L,De),te.side=Qn,te.needsUpdate=!0,O.renderBufferDirect(ae,Q,re,te,L,De),te.side=Ci):O.renderBufferDirect(ae,Q,re,te,L,De),L.onAfterRender(O,Q,ae,re,te,De)}function Bi(L,Q,ae){Q.isScene!==!0&&(Q=Ft);let re=et.get(L),te=N.state.lights,De=N.state.shadowsArray,Ve=te.state.version,Qe=le.getParameters(L,te.state,De,Q,ae),He=le.getProgramCacheKey(Qe),at=re.programs;re.environment=L.isMeshStandardMaterial?Q.environment:null,re.fog=Q.fog,re.envMap=(L.isMeshStandardMaterial?C:z).get(L.envMap||re.environment),re.envMapRotation=re.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",ht),at=new Map,re.programs=at);let gt=at.get(He);if(gt!==void 0){if(re.currentProgram===gt&&re.lightsStateVersion===Ve)return ar(L,Qe),gt}else Qe.uniforms=le.getUniforms(L),L.onBeforeCompile(Qe,O),gt=le.acquireProgram(Qe,He),at.set(He,gt),re.uniforms=Qe.uniforms;let lt=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(lt.clippingPlanes=tt.uniform),ar(L,Qe),re.needsLights=yo(L),re.lightsStateVersion=Ve,re.needsLights&&(lt.ambientLightColor.value=te.state.ambient,lt.lightProbe.value=te.state.probe,lt.directionalLights.value=te.state.directional,lt.directionalLightShadows.value=te.state.directionalShadow,lt.spotLights.value=te.state.spot,lt.spotLightShadows.value=te.state.spotShadow,lt.rectAreaLights.value=te.state.rectArea,lt.ltc_1.value=te.state.rectAreaLTC1,lt.ltc_2.value=te.state.rectAreaLTC2,lt.pointLights.value=te.state.point,lt.pointLightShadows.value=te.state.pointShadow,lt.hemisphereLights.value=te.state.hemi,lt.directionalShadowMap.value=te.state.directionalShadowMap,lt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,lt.spotShadowMap.value=te.state.spotShadowMap,lt.spotLightMatrix.value=te.state.spotLightMatrix,lt.spotLightMap.value=te.state.spotLightMap,lt.pointShadowMap.value=te.state.pointShadowMap,lt.pointShadowMatrix.value=te.state.pointShadowMatrix),re.currentProgram=gt,re.uniformsList=null,gt}function Un(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=tr.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function ar(L,Q){let ae=et.get(L);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function rr(L,Q,ae,re,te){Q.isScene!==!0&&(Q=Ft),bt.resetTextureUnits();let De=Q.fog,Ve=re.isMeshStandardMaterial?Q.environment:null,Qe=I===null?O.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ia,He=(re.isMeshStandardMaterial?C:z).get(re.envMap||Ve),at=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,gt=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),lt=!!ae.morphAttributes.position,rt=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color,$t=ss;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($t=O.toneMapping);let ii=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Gt=ii!==void 0?ii.length:0,dt=et.get(re),Kt=N.state.lights;if(de===!0&&(ve===!0||L!==ee)){let Ii=L===ee&&re.id===G;tt.setState(re,L,Ii)}let Ut=!1;re.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Kt.state.version||dt.outputColorSpace!==Qe||te.isBatchedMesh&&dt.batching===!1||!te.isBatchedMesh&&dt.batching===!0||te.isBatchedMesh&&dt.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&dt.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&dt.instancing===!1||!te.isInstancedMesh&&dt.instancing===!0||te.isSkinnedMesh&&dt.skinning===!1||!te.isSkinnedMesh&&dt.skinning===!0||te.isInstancedMesh&&dt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&dt.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&dt.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&dt.instancingMorph===!1&&te.morphTexture!==null||dt.envMap!==He||re.fog===!0&&dt.fog!==De||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==tt.numPlanes||dt.numIntersection!==tt.numIntersection)||dt.vertexAlphas!==at||dt.vertexTangents!==gt||dt.morphTargets!==lt||dt.morphNormals!==rt||dt.morphColors!==zt||dt.toneMapping!==$t||dt.morphTargetsCount!==Gt)&&(Ut=!0):(Ut=!0,dt.__version=re.version);let Ri=dt.currentProgram;Ut===!0&&(Ri=Bi(re,Q,te));let ki=!1,pe=!1,Ki=!1,ot=Ri.getUniforms(),St=dt.uniforms;if(je.useProgram(Ri.program)&&(ki=!0,pe=!0,Ki=!0),re.id!==G&&(G=re.id,pe=!0),ki||ee!==L){je.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ot.setValue(H,"projectionMatrix",L.projectionMatrix),ot.setValue(H,"viewMatrix",L.matrixWorldInverse);let mi=ot.map.cameraPosition;mi!==void 0&&mi.setValue(H,Oe.setFromMatrixPosition(L.matrixWorld)),Xt.logarithmicDepthBuffer&&ot.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&ot.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),ee!==L&&(ee=L,pe=!0,Ki=!0)}if(te.isSkinnedMesh){ot.setOptional(H,te,"bindMatrix"),ot.setOptional(H,te,"bindMatrixInverse");let Ii=te.skeleton;Ii&&(Ii.boneTexture===null&&Ii.computeBoneTexture(),ot.setValue(H,"boneTexture",Ii.boneTexture,bt))}te.isBatchedMesh&&(ot.setOptional(H,te,"batchingTexture"),ot.setValue(H,"batchingTexture",te._matricesTexture,bt),ot.setOptional(H,te,"batchingIdTexture"),ot.setValue(H,"batchingIdTexture",te._indirectTexture,bt),ot.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&ot.setValue(H,"batchingColorTexture",te._colorsTexture,bt));let Vi=ae.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Xe.update(te,ae,Ri),(pe||dt.receiveShadow!==te.receiveShadow)&&(dt.receiveShadow=te.receiveShadow,ot.setValue(H,"receiveShadow",te.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(St.envMap.value=He,St.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Q.environment!==null&&(St.envMapIntensity.value=Q.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=ry()),pe&&(ot.setValue(H,"toneMappingExposure",O.toneMappingExposure),dt.needsLights&&gu(St,Ki),De&&re.fog===!0&&be.refreshFogUniforms(St,De),be.refreshMaterialUniforms(St,re,Ce,we,N.state.transmissionRenderTarget[L.id]),tr.upload(H,Un(dt),St,bt)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tr.upload(H,Un(dt),St,bt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&ot.setValue(H,"center",te.center),ot.setValue(H,"modelViewMatrix",te.modelViewMatrix),ot.setValue(H,"normalMatrix",te.normalMatrix),ot.setValue(H,"modelMatrix",te.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Ii=re.uniformsGroups;for(let mi=0,qi=Ii.length;mi<qi;mi++){let Fn=Ii[mi];Ee.update(Fn,Ri),Ee.bind(Fn,Ri)}}return Ri}function gu(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function yo(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,Q,ae){let re=et.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),et.get(L.texture).__webglTexture=Q,et.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ae,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let ae=et.get(L);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0};let he=H.createFramebuffer();this.setRenderTarget=function(L,Q=0,ae=0){I=L,W=Q,P=ae;let re=!0,te=null,De=!1,Ve=!1;if(L){let He=et.get(L);if(He.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(H.FRAMEBUFFER,null),re=!1;else if(He.__webglFramebuffer===void 0)bt.setupRenderTarget(L);else if(He.__hasExternalTextures)bt.rebindTextures(L,et.get(L.texture).__webglTexture,et.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let lt=L.depthTexture;if(He.__boundDepthTexture!==lt){if(lt!==null&&et.has(lt)&&(L.width!==lt.image.width||L.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(L)}}let at=L.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ve=!0);let gt=et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(gt[Q])?te=gt[Q][ae]:te=gt[Q],De=!0):L.samples>0&&bt.useMultisampledRTT(L)===!1?te=et.get(L).__webglMultisampledFramebuffer:Array.isArray(gt)?te=gt[ae]:te=gt,ne.copy(L.viewport),ce.copy(L.scissor),me=L.scissorTest}else ne.copy($).multiplyScalar(Ce).floor(),ce.copy(fe).multiplyScalar(Ce).floor(),me=Te;if(ae!==0&&(te=he),je.bindFramebuffer(H.FRAMEBUFFER,te)&&re&&je.drawBuffers(L,te),je.viewport(ne),je.scissor(ce),je.setScissorTest(me),De){let He=et.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,He.__webglTexture,ae)}else if(Ve){let He=Q;for(let at=0;at<L.textures.length;at++){let gt=et.get(L.textures[at]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+at,gt.__webglTexture,ae,He)}}else if(L!==null&&ae!==0){let He=et.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,He.__webglTexture,ae)}G=-1},this.readRenderTargetPixels=function(L,Q,ae,re,te,De,Ve,Qe=0){if(!(L&&L.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),He){je.bindFramebuffer(H.FRAMEBUFFER,He);try{let at=L.textures[Qe],gt=at.format,lt=at.type;if(!Xt.textureFormatReadable(gt)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(lt)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-re&&ae>=0&&ae<=L.height-te&&(L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Qe),H.readPixels(Q,ae,re,te,Je.convert(gt),Je.convert(lt),De))}finally{let at=I!==null?et.get(I).__webglFramebuffer:null;je.bindFramebuffer(H.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ae,re,te,De,Ve,Qe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),He)if(Q>=0&&Q<=L.width-re&&ae>=0&&ae<=L.height-te){je.bindFramebuffer(H.FRAMEBUFFER,He);let at=L.textures[Qe],gt=at.format,lt=at.type;if(!Xt.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.bufferData(H.PIXEL_PACK_BUFFER,De.byteLength,H.STREAM_READ),L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Qe),H.readPixels(Q,ae,re,te,Je.convert(gt),Je.convert(lt),0);let zt=I!==null?et.get(I).__webglFramebuffer:null;je.bindFramebuffer(H.FRAMEBUFFER,zt);let $t=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await am(H,$t,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,De),H.deleteBuffer(rt),H.deleteSync($t),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ae=0){let re=Math.pow(2,-ae),te=Math.floor(L.image.width*re),De=Math.floor(L.image.height*re),Ve=Q!==null?Q.x:0,Qe=Q!==null?Q.y:0;bt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,ae,0,0,Ve,Qe,te,De),je.unbindTexture()};let os=H.createFramebuffer(),pa=H.createFramebuffer();this.copyTextureToTexture=function(L,Q,ae=null,re=null,te=0,De=null){De===null&&(te!==0?(Ha("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=te,te=0):De=0);let Ve,Qe,He,at,gt,lt,rt,zt,$t,ii=L.isCompressedTexture?L.mipmaps[De]:L.image;if(ae!==null)Ve=ae.max.x-ae.min.x,Qe=ae.max.y-ae.min.y,He=ae.isBox3?ae.max.z-ae.min.z:1,at=ae.min.x,gt=ae.min.y,lt=ae.isBox3?ae.min.z:0;else{let Vi=Math.pow(2,-te);Ve=Math.floor(ii.width*Vi),Qe=Math.floor(ii.height*Vi),L.isDataArrayTexture?He=ii.depth:L.isData3DTexture?He=Math.floor(ii.depth*Vi):He=1,at=0,gt=0,lt=0}re!==null?(rt=re.x,zt=re.y,$t=re.z):(rt=0,zt=0,$t=0);let Gt=Je.convert(Q.format),dt=Je.convert(Q.type),Kt;Q.isData3DTexture?(bt.setTexture3D(Q,0),Kt=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(bt.setTexture2DArray(Q,0),Kt=H.TEXTURE_2D_ARRAY):(bt.setTexture2D(Q,0),Kt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ut=H.getParameter(H.UNPACK_ROW_LENGTH),Ri=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ki=H.getParameter(H.UNPACK_SKIP_PIXELS),pe=H.getParameter(H.UNPACK_SKIP_ROWS),Ki=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ii.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ii.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,at),H.pixelStorei(H.UNPACK_SKIP_ROWS,gt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);let ot=L.isDataArrayTexture||L.isData3DTexture,St=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let Vi=et.get(L),Ii=et.get(Q),mi=et.get(Vi.__renderTarget),qi=et.get(Ii.__renderTarget);je.bindFramebuffer(H.READ_FRAMEBUFFER,mi.__webglFramebuffer),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Fn=0;Fn<He;Fn++)ot&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(L).__webglTexture,te,lt+Fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(Q).__webglTexture,De,$t+Fn)),H.blitFramebuffer(at,gt,Ve,Qe,rt,zt,Ve,Qe,H.DEPTH_BUFFER_BIT,H.NEAREST);je.bindFramebuffer(H.READ_FRAMEBUFFER,null),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||L.isRenderTargetTexture||et.has(L)){let Vi=et.get(L),Ii=et.get(Q);je.bindFramebuffer(H.READ_FRAMEBUFFER,os),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,pa);for(let mi=0;mi<He;mi++)ot?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vi.__webglTexture,te,lt+mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Vi.__webglTexture,te),St?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ii.__webglTexture,De,$t+mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ii.__webglTexture,De),te!==0?H.blitFramebuffer(at,gt,Ve,Qe,rt,zt,Ve,Qe,H.COLOR_BUFFER_BIT,H.NEAREST):St?H.copyTexSubImage3D(Kt,De,rt,zt,$t+mi,at,gt,Ve,Qe):H.copyTexSubImage2D(Kt,De,rt,zt,at,gt,Ve,Qe);je.bindFramebuffer(H.READ_FRAMEBUFFER,null),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else St?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Kt,De,rt,zt,$t,Ve,Qe,He,Gt,dt,ii.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Kt,De,rt,zt,$t,Ve,Qe,He,Gt,ii.data):H.texSubImage3D(Kt,De,rt,zt,$t,Ve,Qe,He,Gt,dt,ii):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,De,rt,zt,Ve,Qe,Gt,dt,ii.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,De,rt,zt,ii.width,ii.height,Gt,ii.data):H.texSubImage2D(H.TEXTURE_2D,De,rt,zt,Ve,Qe,Gt,dt,ii);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ut),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ri),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ki),H.pixelStorei(H.UNPACK_SKIP_ROWS,pe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ki),De===0&&Q.generateMipmaps&&H.generateMipmap(Kt),je.unbindTexture()},this.initRenderTarget=function(L){et.get(L).__webglFramebuffer===void 0&&bt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?bt.setTextureCube(L,0):L.isData3DTexture?bt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?bt.setTexture2DArray(L,0):bt.setTexture2D(L,0),je.unbindTexture()},this.resetState=function(){W=0,P=0,I=null,je.reset(),V.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Fm=typeof document=="undefined"?"/":document.documentElement.getAttribute("data-base")||"/",ut=[{id:"allerta",t:"Allerta meteo",p:[-13,16],y:12,cam:[17,-.25,1.2],i:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona.",si:["Controlla il colore della tua zona quando è previsto maltempo.","Segui gli avvisi del Comune.","Fissa o porta in casa vasi e oggetti che il vento può far cadere."],no:["Non pensare che verde significhi rischio zero: un temporale improvviso è sempre possibile.","Non aspettare l’ultimo momento per organizzarti."],l:["allerte-meteo/","Guarda l’allerta di oggi"],v:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona. Verde, giallo, arancione, rosso. Controlla la tua zona, e segui gli avvisi del Comune."},{id:"casa",t:"Il kit di emergenza",p:[7,21],y:10,cam:[13.5,.12,1.2],on:"Apri lo zaino",off:"Richiudi lo zaino",i:"Prepara uno zaino pronto da prendere e tienilo vicino all’uscita. Accordati prima con la tua famiglia.",si:["Metti nello zaino acqua, cibo a lunga conservazione, torcia, radio a pile e medicine.","Aggiungi le copie dei documenti e i numeri importanti scritti su carta.","Scegli con la famiglia due punti di ritrovo: uno vicino a casa e uno più lontano.","Impara dove si chiudono gas, acqua e luce.","Controlla lo zaino almeno due volte l’anno."],no:["Non riempire troppo lo zaino: devi riuscire a portarlo.","Non dimenticare le necessità di bambini, anziani, persone con disabilità e animali."],l:["rischi-prevenzione/kit-emergenza/","Prepara il tuo kit"],v:"Prepara uno zaino, e tienilo vicino all’uscita. Dentro metti acqua, cibo, torcia, radio, medicine e copie dei documenti. E decidi con la tua famiglia dove ritrovarvi."},{id:"temporale",t:"Temporali e vento",p:[-33,10],y:9,cam:[27,-.6,1.34],on:"Fai arrivare il temporale",off:"Fai tornare il sereno",i:"Se senti un tuono, anche lontano, il temporale è già vicino. Cerca subito un riparo.",si:["Entra in un edificio. Se non ce ne sono, ripara in auto con i finestrini chiusi.","Se sei in acqua, esci e allontanati dalla riva.","Aspetta 30 minuti dopo l’ultimo tuono prima di uscire.","Con vento forte stai lontano da alberi, impalcature e cartelloni."],no:["Non ripararti sotto un albero isolato.","Non restare vicino a recinzioni e strutture metalliche.","In casa non usare apparecchi collegati alla corrente."],l:["rischi-prevenzione/temporali-intensi/","Approfondisci temporali e fulmini"],v:"Se senti un tuono, il temporale è già vicino. Entra in un edificio, oppure in auto con i finestrini chiusi. Mai sotto un albero isolato. E aspetta trenta minuti dall’ultimo tuono."},{id:"alluvione",t:"Alluvione",p:[32,9],y:8,cam:[23,-.12,1.02],range:"Alza il livello dell’acqua",i:"L’acqua sale in fretta. Sottopassi, garage e cantine sono i primi ad allagarsi.",si:["Sali ai piani superiori senza usare l’ascensore.","Chiudi il gas e disattiva l’impianto elettrico, solo se puoi farlo in sicurezza.","All’aperto raggiungi un punto più alto, lontano da pendii e scarpate.","Dopo, aspetta le indicazioni delle autorità prima di rientrare."],no:["Non scendere in cantina o in garage per salvare l’auto o altri beni.","Non entrare in un sottopasso allagato, a piedi o in auto.","Non camminare nell’acqua: anche pochi centimetri possono farti cadere.","Non fermarti su ponti e argini."],l:["rischi-prevenzione/rischio-idrogeologico/","Approfondisci il rischio idrogeologico"],v:"L’acqua sale in fretta. Vai ai piani alti, senza ascensore. Non scendere mai in cantina o in garage, e non entrare in un sottopasso allagato. Bastano pochi centimetri d’acqua per farti cadere."},{id:"frana",t:"Frana",p:[26,-24],y:15,cam:[22,.12,1.05],on:"Fai scendere la frana",off:"Ricomincia",i:"Dopo piogge intense un pendio può cedere. Crepe nel terreno e muri che si inclinano sono segnali da non ignorare.",si:["Allontanati subito, di lato rispetto alla frana, verso un punto più alto e stabile.","Se non riesci a scappare, rannicchiati e proteggi la testa.","Se sei in strada, segnala il pericolo alle altre auto.","Segnala al Comune crepe, muri inclinati e piccole frane."],no:["Non fermarti sotto pali e tralicci.","Non avvicinarti al bordo della frana.","Non tornare nella zona: il terreno può muoversi ancora."],l:["comunicazioni/2026-11-12-frane-video-3d/","Guarda il video in 3D sulle frane"],v:"Dopo piogge intense, un pendio può franare. Allontanati in fretta verso un punto più alto e stabile. E non tornare indietro: il terreno può muoversi ancora."},{id:"terremoto",t:"Terremoto",p:[17,-7],y:14,cam:[19,.12,1.2],on:"Avvia la scossa",off:"Ferma la scossa",i:"Durante la scossa resta dove sei e riparati. Non correre fuori.",si:["Riparati sotto un tavolo resistente, sotto una trave o nel vano di una porta in un muro portante.","All’aperto allontanati da edifici, alberi, lampioni e linee elettriche.","Dopo la scossa metti le scarpe, chiudi gas, acqua e luce ed esci con prudenza.","Raggiungi l’area di attesa più vicina."],no:["Non precipitarti verso le scale e non usare l’ascensore.","Non restare al centro della stanza o vicino a mobili alti.","Non occupare telefono e strade: servono ai soccorsi."],l:["rischi-prevenzione/rischio-sismico/","Approfondisci il rischio sismico"],v:"Durante la scossa, resta dove sei e riparati sotto un tavolo resistente, o vicino a un muro portante. Non usare l’ascensore. Dopo la scossa esci con prudenza e raggiungi l’area di attesa."},{id:"incendio",t:"Incendio di bosco",p:[-34,-15],y:15,cam:[27,-.5,1.16],on:"Cambia la direzione del vento",off:"Cambia ancora il vento",i:"Il fuoco segue il vento e può cambiare direzione in pochi minuti. Quasi sempre lo provoca l’uomo.",si:["Se vedi fumo o fiamme chiama subito il 112 e spiega dove sei.","Cerca una via di fuga sicura, come una strada o un corso d’acqua.","Allontanati dalla direzione in cui il vento spinge il fumo.","Lascia libere le strade per i mezzi di soccorso."],no:["Non gettare mozziconi o fiammiferi accesi.","Non parcheggiare con la marmitta sull’erba secca.","Non accendere fuochi quando c’è vento.","Non fermarti a guardare l’incendio."],l:["rischi-prevenzione/rischio-incendio/","Approfondisci il rischio incendio"],v:"Il fuoco segue il vento, e può cambiare direzione in pochi minuti. Se vedi fumo, chiama subito l’uno uno due. Poi cerca una via di fuga sicura, come una strada o un corso d’acqua."},{id:"neve",t:"Neve e ghiaccio",p:[0,-27],y:16,cam:[21,-.1,1.12],on:"Fai passare lo spazzaneve",off:"Fai nevicare di nuovo",i:"Spostati solo se serve e lascia libera la strada ai mezzi che la puliscono.",si:["Tieni pronti pala, sale e catene o pneumatici invernali.","Se devi guidare, vai piano, usa il freno motore e tieni la distanza.","Togli la neve davanti all’ingresso.","Fai attenzione alle lastre di neve che cadono dai tetti.","In montagna leggi il bollettino valanghe prima di partire e porta con te ARTVA, sonda e pala."],no:["Non buttare in strada la neve che togli.","Non usare moto, bici e monopattini.","Non intralciare i mezzi spazzaneve.","Fuori pista non andare mai da solo."],l:["conoscere/catalogo-dei-rischi/rischio-neve-gelo/","Approfondisci neve e gelo"],v:"Con la neve e con il ghiaccio, spostati solo se serve. In auto vai piano, usa il freno motore e tieni la distanza. E lascia passare i mezzi spazzaneve."},{id:"112",h:"chiamata-112",t:"Chiama il 112",p:[2,40],y:8,cam:[16,.1,.86],tg:[2.2,4.6,41.6],on:"Fai arrivare i soccorsi",off:"Ricomincia",i:"Il 112 è il numero unico per le emergenze. È gratuito e funziona anche senza credito.",si:["Spiega dove sei: comune, via, numero civico o un punto riconoscibile.","Racconta che cosa è successo e quante persone sono coinvolte.","Rispondi con calma alle domande.","Di’ come ti chiami e lascia il tuo numero di telefono."],no:["Non chiudere la chiamata prima che te lo dica l’operatore.","Non chiamare il 112 per chiedere informazioni sul meteo o sulla viabilità.","Non dare per scontato che abbia già chiamato qualcun altro."],l:["/numeri-utili/","Salva i numeri utili"],v:"Per ogni emergenza, chiama l’uno uno due. È gratuito. Spiega dove sei, che cosa è successo e quante persone sono coinvolte. Poi rispondi alle domande, e non chiudere finché non te lo dicono."},{id:"attesa",h:"area-di-attesa",t:"Area di attesa",p:[22,33],y:8,cam:[17,.3,1.1],on:"Raggiungi l’area di attesa",off:"Ricomincia",i:"È un luogo sicuro all’aperto dove ritrovarsi subito dopo un terremoto o un’evacuazione. Qui ricevi le prime informazioni.",si:["Scopri oggi qual è l’area più vicina a casa, alla scuola e al lavoro.","Vai a piedi, se puoi.","Fatti registrare e segui le indicazioni di chi gestisce l’area.","Cerca le aree di attesa nel piano di protezione civile del tuo Comune."],no:["Non usare l’auto se non è necessario: le strade servono ai soccorsi.","Non tornare in casa finché le autorità non lo permettono."],l:["aree-attesa/","Un esempio: le aree di attesa di Genzano di Roma"],v:"L’area di attesa è un luogo sicuro all’aperto, dove ritrovarsi subito dopo un terremoto o un’evacuazione. Scopri oggi qual è la più vicina a casa tua, e raggiungila a piedi."},{id:"coc",t:"Centro operativo comunale",p:[0,0],y:17,cam:[15.5,.05,.56],on:"Apri il tetto del municipio",off:"Richiudi il tetto",i:"Nelle emergenze il Comune apre il Centro operativo comunale (COC). Da qui il sindaco coordina soccorsi e assistenza.",si:["Segui le comunicazioni ufficiali del Comune.","Segnala al Comune chi ha bisogno di assistenza, come persone sole o con disabilità.","Leggi il piano di protezione civile del tuo Comune prima che serva."],no:["Non diffondere notizie che non arrivano da fonti ufficiali.","Non chiamare il 112 per avere informazioni: serve a chi è in pericolo."],l:["piano-emergenza/","Un esempio: il piano di emergenza di Genzano di Roma"],v:"Nelle emergenze, il Comune apre il Centro operativo comunale. Da qui il sindaco coordina soccorsi e assistenza. Segui solo le comunicazioni ufficiali."},{id:"ricovero",h:"area-di-ricovero",t:"Area di ricovero",p:[-18,34],y:8,cam:[25,-.12,.96],tg:[-17.6,4.6,34.6],on:"Monta le tende",off:"Smonta le tende",i:"Qui trova un alloggio temporaneo chi non può tornare a casa. I volontari montano tende e servizi e assistono le persone.",si:["Fatti registrare all’arrivo.","Mostra la scheda con medicine, allergie e altri bisogni a chi ti accoglie.","Porta con te lo zaino di emergenza.","Se vuoi aiutare, diventa volontario: la formazione si fa prima dell’emergenza."],no:["Non andare nelle zone colpite di tua iniziativa: puoi intralciare i soccorsi.","Non confonderla con l’area di attesa, dove si va subito dopo l’evento."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Chi non può tornare a casa, trova qui un alloggio temporaneo. I volontari montano le tende e assistono le persone. Vuoi dare una mano? Diventa volontario."}];ut.push({id:"calore",t:"Ondata di calore",p:[-47,27],y:11,cam:[17,-.45,1.16],tg:[-47,5.9,27],on:"Alza la temperatura",off:"Rinfresca l’aria",i:"Il caldo intenso può mettere in pericolo la salute, soprattutto di anziani, bambini piccoli e persone malate.",si:["Bevi acqua anche se non hai sete.","Stai al fresco o all’ombra dalle 11 alle 18.","Abbassa le tapparelle quando il sole batte sulle finestre.","Chiama o visita i vicini anziani e chi vive da solo.","Controlla il bollettino sul caldo del Ministero della Salute."],no:["Non lasciare mai persone o animali in un’auto parcheggiata al sole.","Non fare sforzi nelle ore più calde.","Non bere alcolici."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#colpo-calore","Guarda che cosa fare per un colpo di calore"],v:"Con il caldo intenso, bevi acqua anche se non hai sete. Stai al fresco dalle undici alle diciotto. E chiama i vicini anziani, o chi vive da solo. Mai lasciare qualcuno in un’auto al sole."},{id:"siccita",t:"Siccità e crisi idrica",p:[-54,-5],y:10,cam:[16,-1.2,1.1],tg:[-54,4.4,-2.6],on:"Abbassa il livello del bacino",off:"Riempi il bacino",i:"Quando manca la pioggia l’acqua può essere razionata. Ogni litro risparmiato conta.",si:["Rispetta le ordinanze del Comune sull’uso dell’acqua.","Fai docce brevi e chiudi il rubinetto mentre ti lavi i denti.","Usa lavatrice e lavastoviglie solo a pieno carico.","Ripara le perdite in casa e segnala al gestore quelle in strada.","Controlla che i vicini fragili abbiano acqua."],no:["Non bere da pozzi, sorgenti o fontanili non controllati.","Non usare acqua potabile per lavare auto e cortili.","Non accumulare scorte eccessive."],l:["rischi-prevenzione/siccita/","Approfondisci siccità e crisi idrica"],v:"Quando manca la pioggia, ogni litro conta. Rispetta le ordinanze del Comune, fai docce brevi e ripara le perdite. E non bere da pozzi o sorgenti non controllati."},{id:"incendio-casa",t:"Incendio in casa",p:[18,51],y:12,cam:[16.5,.14,1.24],tg:[17.6,6.6,50],on:"Chiudi la porta",off:"Riapri la porta",i:"Il fumo è più pericoloso delle fiamme. Una porta chiusa rallenta il fuoco e ti fa guadagnare tempo.",si:["Esci subito e chiudi le porte dietro di te.","Usa le scale e chiama il 112 quando sei al sicuro.","Se c’è fumo abbassati: vicino al pavimento si respira meglio.","Se non puoi uscire, chiudi la porta, metti panni bagnati nelle fessure e fatti vedere dalla finestra."],no:["Non usare l’ascensore.","Non aprire una porta calda: dall’altra parte c’è il fuoco.","Non rientrare per recuperare oggetti.","Non gettare acqua sull’olio che brucia.","Non usare acqua su apparecchi elettrici in tensione."],l:["comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/","Approfondisci gli incendi in casa"],v:"In casa, il fumo è più pericoloso delle fiamme. Esci, chiudi le porte dietro di te e usa le scale. Se non puoi uscire, chiudi la porta e metti panni bagnati nelle fessure."},{id:"gas",h:"fuga-di-gas",t:"Gas e monossido",p:[51,19],y:9,cam:[13.5,.12,1.2],tg:[52,5.1,17.9],on:"Apri porta e finestre",off:"Richiudi tutto",i:"Il gas di casa ha un odore forte. Il monossido di carbonio invece non si vede e non si sente: per questo è più insidioso. Qui il gas è giallo solo per fartelo vedere.",si:["Se senti odore di gas apri porte e finestre. Chiudi il rubinetto solo se lo raggiungi subito.","Esci e chiama il 112 da fuori.","Fai controllare ogni anno caldaia, stufe e canna fumaria da un tecnico.","Se più persone in casa hanno mal di testa, nausea o vertigini, uscite subito tutti e chiamate il 112 da fuori. Aprite le finestre solo senza rischi. Non rientrate."],no:["Non accendere luci, fiamme o apparecchi elettrici e non usare il telefono in casa.","Non usare bracieri, barbecue o generatori al chiuso.","Non tappare le prese d’aria."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#monossido","Guarda che cosa fare con il monossido di carbonio"],v:"Se senti odore di gas, apri porte e finestre, esci e chiama l’uno uno due da fuori. Non accendere luci o fiamme. Attenzione anche al monossido: non ha odore. Fai controllare la caldaia da un tecnico."},{id:"blackout",t:"Blackout",p:[40,41],y:10,cam:[17,-.05,1.16],tg:[40,5.4,40.6],on:"Togli la corrente",off:"Riporta la corrente",i:"Di solito la corrente torna presto. Con una torcia e una radio a pile puoi aspettare in sicurezza.",si:["Usa la torcia, non le candele.","Stacca gli elettrodomestici e lascia accesa una sola lampada, per capire quando torna la corrente.","Tieni chiusi frigorifero e congelatore.","Quando torna la corrente, riaccendi gli apparecchi uno alla volta."],no:["Non usare generatori, barbecue o fornelli da campeggio al chiuso.","Non usare l’ascensore.","Non chiamare il 112 se non c’è un pericolo reale."],l:["rischi-prevenzione/blackout/","Approfondisci il blackout"],v:"Se manca la corrente, usa la torcia e non le candele. Stacca gli elettrodomestici, e tieni chiusi frigorifero e congelatore. Mai accendere un generatore al chiuso."},{id:"scuola",t:"Emergenza a scuola",p:[-2,53],y:12,cam:[20,.1,1.08],tg:[-1.5,5.2,53],on:"Avvia l’evacuazione",off:"Ricomincia",i:"Ogni scuola ha un piano di emergenza e un punto di raccolta. Le prove servono a sapere già cosa fare.",si:["Ascolta l’insegnante e segui il percorso indicato.","Con il terremoto riparati sotto il banco ed esci solo quando te lo dicono.","Raggiungi il punto di raccolta con la tua classe.","Avvisa subito se manca un compagno o se qualcuno sta male."],no:["Non correre e non usare l’ascensore.","Non tornare indietro per zaino o telefono.","Non diffondere voci o messaggi non verificati."],l:["/bambini-e-scuole/","Guarda i giochi e i materiali della Misericordia per le scuole"],v:"A scuola, ascolta l’insegnante e segui il percorso indicato. Non correre, e non tornare indietro per lo zaino. Raggiungi il punto di raccolta con la tua classe."},{id:"sostanze",h:"sostanze-pericolose",t:"Sostanze pericolose",p:[55,-17],y:11,cam:[21,.3,1.08],tg:[54,4.8,-18],on:"Fai uscire la nube",off:"Ferma la perdita",i:"Un incidente a uno stabilimento o a un’autocisterna può liberare sostanze tossiche. La regola è: entra, chiudi, ascolta. Chi lavora vicino alla perdita indossa una tuta che protegge dalle sostanze chimiche.",si:["Entra nell’edificio più vicino.","Chiudi porte e finestre e spegni ventilazione e condizionatori.","Sigilla le fessure con nastro o panni umidi. Se l’edificio ha più piani, sali ai piani alti: di solito le nubi tossiche pesano più dell’aria. Se le autorità dicono altro, segui le loro istruzioni.","Ascolta radio e canali ufficiali e aspetta il cessato allarme. Se le autorità ordinano di evacuare, esci e segui le istruzioni."],no:["Non attraversare la nube, a piedi o in auto.","Non avvicinarti per curiosità o per fare video.","Non andare a prendere i bambini a scuola durante l’allarme: la scuola applica il proprio piano."],l:["rischi-prevenzione/rischio-industriale/","Approfondisci l’incidente chimico-industriale"],v:"Se c’è una nube tossica, ricorda tre parole: entra, chiudi, ascolta. Entra nell’edificio più vicino, chiudi porte e finestre, e ascolta i canali ufficiali. Non attraversare mai la nube."},{id:"animali",t:"Animali in emergenza",p:[-37,42],y:10,cam:[17,-.3,1.12],tg:[-37,5,42],on:"Metti in salvo gli animali",off:"Ricomincia",i:"Anche gli animali fanno parte del piano familiare. Prepara prima tutto quello che serve a loro.",si:["Prepara cibo, acqua, ciotola, medicine, guinzaglio e trasportino.","Tieni con te il libretto sanitario e una foto recente.","Controlla che il microchip sia registrato con i tuoi dati attuali.","Scrivi nel piano familiare il numero del veterinario.","Con il caldo garantisci sempre acqua e ombra."],no:["Non lasciare mai un animale in auto al sole.","Non portare il cane sull’asfalto rovente.","Non metterti in pericolo per recuperarlo: avvisa i soccorritori."],l:["formazione/kit-calamita-animali/","Prepara il kit per gli animali"],v:"Anche gli animali fanno parte del piano familiare. Prepara cibo, acqua, guinzaglio, trasportino e libretto sanitario. E non metterti in pericolo per recuperarli: avvisa i soccorritori."},{id:"it-alert",t:"IT-alert",p:[48,-1],y:12,cam:[16,.05,1.24],tg:[48,6.6,-1],on:"Fai arrivare il messaggio",off:"Ricomincia",i:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza app.",si:["Leggi tutto il messaggio: dice che cosa succede e che cosa fare.","Avvisa familiari e vicini che potrebbero non averlo ricevuto.","Segui radio, televisione e canali ufficiali.","Se il messaggio inizia con TEST, non devi fare nulla."],no:["Non chiamare il 112 per chiedere informazioni sul messaggio.","Non dare dati o denaro a chi scrive a nome di IT-alert: è una truffa.","Non aspettarti un IT-alert per terremoti, incendi o allerte meteo: per questi non è attivo."],l:["comunicazioni/2026-06-11-it-alert-come-funziona-reagire/","Scopri come funziona IT-alert"],v:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza installare nulla. Leggilo tutto, segui le indicazioni e avvisa chi ti sta vicino."},{id:"defibrillatore",t:"Arresto cardiaco",p:[-20,52],y:9,cam:[10.5,.25,1.05],tg:[-19.7,4.4,51.9],on:"Porta il defibrillatore",off:"Ricomincia",i:"Se una persona non risponde e non respira normalmente, il cuore può essersi fermato. I primi minuti sono decisivi e tutti possono aiutare.",si:["Se non risponde, chiama subito il 112 e metti il vivavoce. Intanto controlla se respira.","Se non respira normalmente comincia il massaggio cardiaco: mani al centro del torace, da 100 a 120 compressioni al minuto, profonde 5-6 centimetri in un adulto.","Manda qualcuno a prendere il defibrillatore (DAE), accendilo e segui la voce.","Continua fino all’arrivo dei soccorsi."],no:["Non perdere tempo aspettando l’ambulanza senza fare nulla.","Non toccare la persona quando il defibrillatore analizza il ritmo o dà la scarica."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/","Guarda che cosa fare con i nostri video"],v:"Se una persona non risponde, chiama subito l’uno uno due. Se non respira normalmente, comincia il massaggio cardiaco, forte e veloce al centro del torace. E manda qualcuno a prendere il defibrillatore."},{id:"dispersi",t:"Persona dispersa",p:[-48,-27],y:14,cam:[18,-.35,1.12],tg:[-48,9.4,-27],on:"Fai partire la ricerca",off:"Ricomincia",i:"Perdersi in un bosco può capitare a tutti. Prima si avvisano i soccorsi, prima iniziano le ricerche.",si:["Se ti perdi fermati, mantieni la calma e chiama il 112.","Descrivi che cosa vedi e da dove sei partito.","Torna sui tuoi passi solo se riconosci la strada ed è sicura.","Prima di partire di’ a qualcuno dove vai e quando torni."],no:["Non andare avanti alla cieca.","Non andare nel bosco da solo o senza telefono carico.","Non aspettare ore prima di segnalare una persona scomparsa."],l:["comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/","Leggi come non perdersi nei boschi"],v:"Se ti perdi nel bosco, fermati e mantieni la calma. Chiama l’uno uno due, e descrivi che cosa vedi. Prima di partire, di’ sempre a qualcuno dove vai e quando torni."},{id:"sede",h:"sala-radio",t:"Volontari della Misericordia",p:[-25,-38],y:15,cam:[21,.1,1.05],tg:[-25,8.6,-38],on:"Attiva la squadra",off:"Ricomincia",i:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi e aiutano le famiglie in difficoltà.",si:["In emergenza chiama il 112: è la centrale a mandare i soccorsi.","Per prenotare un trasporto o l’assistenza a un evento chiama la Misericordia di Ariccia: 348 4068657.","Se vuoi aiutare, puoi cominciare dai 16 anni: la formazione si fa insieme."],no:["Non chiamare la sede per chiedere un soccorso urgente.","Non partire da solo verso le zone colpite.","Non intralciare i mezzi di soccorso."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi, e aiutano le famiglie in difficoltà. In emergenza chiama sempre l’uno uno due. Vuoi aiutare? Diventa volontario."},{id:"treno",h:"treno-e-binari",t:"Treno e binari",p:[41,10],y:10,cam:[25,.12,1.02],tg:[42,5.4,10],i:"Un guasto, un’auto o un albero sui binari possono fermare un treno. Scegli una scena e guarda che cosa si fa.",si:["Se il treno si ferma in linea, resta a bordo e segui le indicazioni del personale.","Attraversa i binari solo quando le sbarre sono completamente alzate.","Se resti chiuso fra le sbarre con l’auto, vai avanti e abbatti la sbarra: così escono dai binari le persone e si attivano i segnali che fermano i treni.","Se l’auto non riparte, fai scendere tutti, allontanatevi dai binari e chiama il numero scritto sul cartello del passaggio a livello o il 112.","Se vedi un ostacolo sui binari, stai lontano e chiama il 112."],no:["Non scendere sui binari di tua iniziativa.","Non passare sotto le sbarre e non girarci intorno.","Non provare a togliere un ostacolo dai binari."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Se il treno si ferma in mezzo alla linea, resta a bordo e segui il personale. Al passaggio a livello attraversa solo con le sbarre alzate. E se vedi un ostacolo sui binari, stai lontano e chiama il 112."},{id:"elicottero",h:"elisoccorso-in-montagna",t:"Elisoccorso in montagna",p:[-46,-66],y:22,cam:[27,.5,1.08],tg:[-41,16,-64],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Quando non si può più scendere a piedi, arriva l’elicottero con il Soccorso alpino.",si:["Se sei bloccato, fermati in un punto sicuro, copriti e chiama il 112.","Di’ dove sei, quante persone siete e come state. Tieni il telefono libero.","Quando vedi l’elicottero, uno solo alza le due braccia a forma di Y: vuol dire «Sì, ci serve aiuto».","Un braccio alzato e uno abbassato vuol dire «No, non serve aiuto».","Resta fermo e aspetta il tecnico: ti dice lui che cosa fare."],no:["Non provare a scendere fuori dal sentiero.","Non correre verso l’elicottero e non passare vicino alla coda.","Non lasciare in giro cappelli, teli e zaini aperti: l’aria delle pale li fa volare."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Sei bloccato in montagna? Fermati, copriti e chiama l’uno uno due. Quando arriva l’elicottero, alza le due braccia a forma di ipsilon: vuol dire sì, ci serve aiuto. Poi resta fermo e aspetta il tecnico del Soccorso alpino."},{id:"ospedale",h:"ospedale",t:"Ospedale ed evacuazione",p:[73,-5],y:11.5,cam:[24,.12,1.06],tg:[73.5,6,-5],on:"Evacua l’ospedale",off:"Rivedi l’evacuazione",i:"Le ambulanze arrivano e ripartono ogni giorno. E se il pericolo è dentro l’ospedale? C’è un piano.",si:["Se sei in visita, segui subito il personale del reparto.","Usa l’uscita di emergenza più vicina e raggiungi il punto di raccolta.","Se vedi fumo o fuoco, avvisa subito il personale.","Al punto di raccolta resta con il tuo gruppo: serve per l’appello."],no:["Non usare gli ascensori.","Non spostare da solo un malato: ci pensa il personale.","Non tornare indietro a prendere le tue cose."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Anche un ospedale ha il suo piano di emergenza. Prima ci si sposta nella zona sicura dello stesso piano. Poi, se serve, si esce. Se sei in visita, segui il personale e usa le scale. Mai prendere l’ascensore. Poi raggiungi il punto di raccolta."},{id:"incidente",h:"maxi-incidente",t:"Maxi-incidente stradale",p:[9,75],y:8,cam:[22,.12,1],tg:[8,5,73.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Tanti feriti insieme: ogni ente ha il suo compito e nessuno lavora da solo.",si:["Se non sei ferito, metti il giubbotto ad alta visibilità, esci dal lato sicuro e vai oltre la barriera.","Chiama il 112: di’ la strada, la direzione, il chilometro e quanti feriti vedi.","Se sei in coda, lascia libero il passaggio per i mezzi di soccorso.","Segui le indicazioni della Polizia e dei soccorritori."],no:["Non restare in piedi sulla carreggiata.","Non spostare i feriti, se non c’è un pericolo immediato come il fuoco.","Non fermarti a guardare e non fare foto alle persone."],l:["/numeri-utili/","Vai ai numeri utili"],v:"In un grande incidente arrivano tutti insieme. La Polizia ferma il traffico, i Vigili del fuoco liberano chi è incastrato, i sanitari danno un colore a ogni ferito: rosso, giallo o verde. Tu mettiti al sicuro oltre la barriera e chiama l’uno uno due."},{id:"ordigno",h:"ordigno-bellico",t:"Ordigno bellico",p:[-74,11],y:8,cam:[20,.25,.98],tg:[-72,4.6,11.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Sotto terra ci sono ancora bombe della guerra. Dopo tanti anni possono scoppiare.",si:["Se trovi un oggetto che sembra una bomba, fermati e allontanati.","Chiama il 112 e spiega bene dove si trova.","Avvisa chi è vicino di non avvicinarsi.","Se il Comune ordina di uscire di casa, esci all’ora indicata e porta con te medicine e documenti.","Se hai bisogno di aiuto per uscire, dillo prima al Comune."],no:["Non toccarla, non spostarla e non coprirla.","Non tornare a casa prima del cessato allarme.","Non andare a guardare gli artificieri al lavoro."],l:["/numeri-utili/","Vai ai numeri utili"],v:"Hai trovato un oggetto che sembra una bomba? Fermati, non toccarlo, allontanati e chiama l’uno uno due. A renderlo sicuro ci pensano gli artificieri dell’Esercito. Se il Comune ti chiede di uscire di casa, esci. Potrai tornare soltanto dopo il cessato allarme."},{id:"grotta",h:"soccorso-in-grotta",t:"Soccorso in grotta",p:[60,-52],y:14,cam:[20,-.12,1.18],tg:[57.5,6.6,-52.5],on:"Fai partire i soccorsi",off:"Rivedi la scena",i:"Sotto terra è buio, fa freddo e il telefono non prende. Qui la grotta è tagliata a metà per vedere dentro.",si:["In grotta si va solo con persone esperte, casco e luci di riserva.","Prima di entrare di’ a qualcuno dove vai e a che ora torni.","Se qualcuno si fa male, tienilo al caldo e non lasciarlo solo, se siete abbastanza.","Chi esce chiama il 112 e chiede il Soccorso speleologico."],no:["Non scendere in un pozzo per aiutare: potresti cadere anche tu.","Non entrare in grotte, cave o pozzi abbandonati.","Non muovere chi è caduto, se non c’è un pericolo immediato."],l:["/numeri-utili/","Vai ai numeri utili"],v:"In grotta il telefono non prende. Per questo prima di entrare si dice sempre a qualcuno dove si va e a che ora si torna. Se una persona cade, non scendere anche tu: esci e chiama l’uno uno due. Arriva il Soccorso speleologico."},{id:"caserme",h:"sedi-del-soccorso",t:"Sedi del soccorso",p:[-61,44],y:10,cam:[25,.12,.68],tg:[-61,5,45.4],on:"Suona l’allarme",off:"Rivedi le partenze",i:"Da qui partono i soccorsi. Tanti enti diversi formano il Servizio nazionale della protezione civile.",si:["Per ogni emergenza chiama il 112: la centrale avvisa l’ente giusto.","Rispondi con calma: che cosa succede, dove, quante persone.","Se senti una sirena, lascia passare i mezzi di soccorso.","Vuoi aiutare? Puoi diventare volontario."],no:["Non chiamare il 112 per scherzo.","Non parcheggiare davanti alle uscite dei mezzi di soccorso.","Non seguire i mezzi di soccorso."],l:["conoscere/servizio-nazionale/","Scopri il Servizio nazionale"],v:"Vigili del fuoco, Carabinieri, Polizia, Polizia locale, Guardia di finanza, Esercito, Misericordia, Croce Rossa, Soccorso alpino, tecnici dell’Istituto nazionale di geofisica e vulcanologia. Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: uno uno due."});var cy={allerta:[["Se organizzi un evento all’aperto",["Controlla il bollettino il giorno prima e la mattina stessa.","Segui le ordinanze del Comune: può rinviare o annullare l’evento."]],["Se abiti in un seminterrato",["Con allerta per pioggia non dormire e non restare ai piani interrati."]]],casa:[["Se hai bambini piccoli",["Aggiungi pannolini, latte e un oggetto che li tranquillizzi.","Insegna loro nome, indirizzo e un numero da chiamare."]],["Se prendi medicine o usi apparecchi medici",["Metti nello zaino le medicine per alcuni giorni e la lista delle terapie.","Prepara una batteria di riserva per gli apparecchi."]],["In auto",["Tieni acqua, torcia, coperta termica, giubbotto ad alta visibilità e caricatore."]]],temporale:[["In montagna",["Scendi di quota ed evita creste e vette.","Tieni i piedi uniti, non sdraiarti e stai lontano dalle altre persone."]],["In campeggio",["Ripara in un edificio in muratura o in auto.","In tenda non toccare le pareti e isolati dal terreno."]],["In casa",["Usa il cellulare, non il telefono fisso.","Evita di usare l’acqua e stai lontano da porte e finestre."]],["In auto con vento forte",["Vai piano e fai attenzione all’uscita di gallerie e viadotti."]]],alluvione:[["In auto",["Non entrare in sottopassi e strade allagate.","Se l’acqua ti blocca e puoi uscire senza entrare nella corrente, lascia l’auto e raggiungi un punto più alto.","Se la corrente è forte, resta dentro e chiama il 112. Se l’acqua sale nell’abitacolo, sali sul tetto e aspetta lì i soccorsi."]],["Al piano terra o in un seminterrato",["Sali subito ai piani superiori.","Aiuta anziani e persone con disabilità."]],["Durante l’allerta",["Proteggi i locali al piano strada, solo se non corri pericoli.","Non rischiare per mettere al sicuro l’auto."]],["Quando l’acqua si ritira",["Non bere dal rubinetto finché è vietato.","Butta i cibi toccati dall’acqua.","Non passare sulle strade allagate: possono nascondere buche e tombini aperti."]]],frana:[["In auto",["Fermati prima della frana e avvisa chi arriva.","Resta lontano dai detriti e chiama il 112."]],["Se la frana ha colpito una casa",["Se qualcuno è rimasto intrappolato, chiama il 112 e non entrare nell’area.","Se senti odore di gas non entrare e chiama il 112."]]],terremoto:[["A scuola o al lavoro",["Riparati sotto il banco o la scrivania.","Alla fine della scossa segui il piano di evacuazione."]],["All’aperto",["Allontanati da edifici, alberi, lampioni e linee elettriche."]],["In spiaggia",["Allontanati dalla riva e raggiungi un luogo più alto: può arrivare un maremoto."]],["In sedia a rotelle",["Blocca le ruote, piegati in avanti e copri testa e collo con le braccia o con un cuscino.","Finita la scossa, allontanati dalle finestre e non usare l’ascensore."]]],incendio:[["Se il fuoco è vicino a casa",["Segui subito l’ordine di evacuazione.","Se non puoi uscire, chiudi porte e finestre e sigilla le fessure con panni bagnati."]],["In auto",["Non fermarti lungo la strada.","Lascia passare i mezzi di soccorso."]],["Se sei circondato dal fumo",["Cerca un punto senza vegetazione e stenditi a terra: il fumo sale e così ne respiri meno.","In auto chiudi i finestrini, accendi i fari e rallenta."]]],neve:[["Se devi guidare",["Libera tutta l’auto dalla neve e tieni le luci accese.","Evita frenate e sterzate brusche e non fermarti in salita."]],["A piedi",["Metti scarpe con suola antiscivolo.","Cammina lontano dai cornicioni."]],["Se il tetto è carico di neve",["Fai controllare che regga il peso.","Non salire sul tetto: guardalo da terra e chiama un’impresa."]]],112:[["Se non puoi parlare",["Usa l’app «112 Where Are U»: permette una chiamata muta e invia la tua posizione."]],["Se non parli italiano",["Chiama lo stesso e di’ subito quale lingua parli: possono passarti un interprete."]],["Se è una segnalazione di protezione civile non urgente",["Chiama la Sala operativa della Regione Lazio all’803 555. Se qualcuno è in pericolo chiama sempre il 112."]]],attesa:[["Se non puoi muoverti da solo",["Individua già oggi almeno due persone di fiducia che possano aiutarti a uscire.","Prepara una scheda con medicine, ausili e contatti."]],["Se i tuoi figli sono a scuola",["Non correre a prenderli: la scuola segue il proprio piano.","Chiedi oggi alla scuola dove troverai le comunicazioni per le famiglie."]]],coc:[["Se assisti una persona fragile",["Segnala oggi la sua situazione al Comune o ai servizi sociali. Se ti serve un consiglio, ad Ariccia c’è anche il Centro di Ascolto della Misericordia."]],["Se leggi una notizia allarmante",["Controllala sui canali del Comune prima di condividerla."]]],ricovero:[["Se hai una terapia salvavita",["Porta le medicine per alcuni giorni e la lista delle terapie.","Dillo subito a chi ti accoglie."]],["Se hai animali",["Porta guinzaglio, trasportino e libretto sanitario.","Chiedi prima al Comune come è prevista l’accoglienza degli animali."]]],calore:[["Se qualcuno ha un colpo di calore",["Se è confuso, ha convulsioni o perde i sensi chiama subito il 112.","Portalo all’ombra, togli i vestiti in più, bagnalo e fagli aria.","Dagli da bere solo se è del tutto sveglio."]],["Se lavori all’aperto",["Fai pause all’ombra e bevi spesso.","Evita i lavori pesanti nelle ore più calde."]],["Se prendi medicine",["Tienile lontano dal caldo.","Non cambiare la terapia senza parlare con il medico."]]],siccita:[["Se l’acqua arriva solo in alcune ore",["Riempi contenitori puliti, coprili e tienili al fresco."]],["Quando l’acqua torna",["Falla scorrere qualche minuto prima di berla.","Segui gli avvisi del gestore."]],["In giardino e nell’orto",["Annaffia la sera e copri il terreno per tenerlo umido."]]],"incendio-casa":[["Se prende fuoco una padella",["Spegni il fornello e copri con un coperchio, se puoi farlo senza bruciarti.","Non usare acqua e non spostare la padella."]],["Se le scale sono piene di fumo",["Resta in casa, chiudi la porta e metti panni bagnati sotto.","Vai alla finestra e fatti vedere."]],["Se brucia un apparecchio elettrico",["Stacca la corrente dal quadro generale, se puoi farlo in sicurezza.","Non usare acqua.","Se il fuoco non si ferma subito, esci e chiama il 112."]]],gas:[["Se rientri e senti odore di gas",["Non suonare il campanello e non accendere la luce.","Esci subito e avvisa i vicini a voce."]],["Se usi una bombola di GPL",["Il GPL è più pesante dell’aria e si raccoglie in basso, anche negli scantinati.","Non lasciare le bombole al sole o vicino a fonti di calore."]],["Se qualcuno è svenuto",["Chiama subito il 112: può essere monossido.","Non entrare in una stanza piena di fumi. Porta fuori la persona solo se puoi farlo senza rischi."]]],blackout:[["Se sei bloccato in ascensore",["Premi il pulsante di allarme e aspetta.","Non forzare le porte."]],["Se usi un apparecchio medico",["Attiva la batteria di riserva.","Se l’apparecchio è salvavita e resta senza corrente, chiama il 112."]],["Il cibo nel congelatore",["Se resta chiuso si conserva fino a 24 ore."]]],scuola:[["Se sei un genitore",["Non andare subito a scuola e non intasare le linee.","Segui le comunicazioni della scuola e del Comune."]],["Se sei in bagno o in corridoio",["Esci con il primo adulto che incontri.","Raggiungi la tua classe al punto di raccolta."]],["Se un compagno ha una disabilità",["L’aiuto è già previsto dal piano: segui le indicazioni dell’insegnante."]]],sostanze:[["In auto",["Chiudi i finestrini e spegni la ventilazione.","Segui le indicazioni delle autorità per allontanarti."]],["Se un’autocisterna con pannelli arancioni ha un incidente o una perdita",["Allontanati e chiama il 112. Fallo anche se vedi fumo o senti un odore insolito.","Riferisci i numeri del pannello solo se li leggi da lontano, senza avvicinarti."]],["Dopo l’allarme",["Arieggia bene la casa.","Non mangiare frutta e verdura dell’orto finché le autorità non lo permettono.","Se hai tosse o bruciore agli occhi chiama il 112."]]],animali:[["Se la casa non è agibile",["Scegli prima un parente, un amico o un luogo che possa ospitare l’animale."]],["Se l’animale è rimasto in una zona evacuata",["Non rientrare: segnala ai soccorritori che è lì."]],["Se trovi un animale ferito",["Ai Castelli Romani avvisa il servizio veterinario della ASL Roma 6 o i Carabinieri forestali.","Se c’è un pericolo immediato chiama il 112."]]],"it-alert":[["Se il telefono è spento o senza rete",["Il messaggio non arriva: chiedi a chi ti sta vicino e ascolta la radio."]],["Se il telefono è silenzioso",["Il messaggio arriva, ma il suono può non partire."]],["Se non senti bene",["Tieni attivi la vibrazione e il segnale luminoso del telefono.","In base al modello, il messaggio può arrivare anche allo smartwatch collegato."]]],defibrillatore:[["Se non hai mai fatto un corso",["Fai solo le compressioni: l’operatore del 112 ti guida.","Poi impara dal vivo: la Misericordia di Ariccia organizza corsi di primo soccorso e BLSD."]],["Se siete in due",["Uno fa il massaggio, l’altro chiama il 112 e cerca il defibrillatore."]],["Se la persona respira normalmente",["Resta con lei, chiama il 112 e controlla che continui a respirare."]]],dispersi:[["Se qualcuno non rientra",["Chiama subito il 112.","Racconta come è vestito, dove andava e se ha bisogno di medicine."]],["Prima di un’escursione",["Installa le app «112 Where Are U» e GeoResQ.","Porta acqua, torcia, fischietto e telefono carico."]],["Se arriva il buio",["Copriti, resta fermo e usa la torcia per farti vedere.","Fischia sei volte in un minuto, poi fai una pausa di un minuto e ripeti."]]],elicottero:[["Se siete in due",["Uno solo parla con i soccorritori e fa i segnali. L’altro resta seduto e fermo."]],["Se sta arrivando il buio",["Copritevi e restate vicini.","Tenete una luce accesa: aiuta a trovarvi."]]],ospedale:[["Se sei ricoverato",["Resta nel letto o nella tua stanza e aspetta il personale.","Se riesci a camminare, segui chi ti accompagna."]],["Se il pronto soccorso è pieno",["Il colore dice quanto è urgente, non chi è arrivato prima."]]],incidente:[["Che cosa vogliono dire i colori",["Rosso: cure subito.","Giallo: cure urgenti, ma può aspettare un poco.","Verde: ferite leggere."]],["Se un’auto prende fuoco",["Allontanati e avvisa il 112.","Non aprire il cofano."]]],ordigno:[["Se l’hai trovata in cantina o in soffitta",["Non portarla dai Carabinieri: sono loro che vengono da te.","Esci e chiama il 112."]],["Il giorno dell’evacuazione",["Chiudi il gas e le finestre come scritto nell’ordinanza.","Porta con te anche gli animali."]]],grotta:[["Se cade in un pozzo un animale o un oggetto",["Non sporgerti e non scendere: avvisa un adulto.","Se un animale o una persona è in pericolo, chiama il 112.","Per un oggetto, se non c’è pericolo, non serve il 112: avvisa chi si occupa del pozzo."]]],caserme:[["Se non puoi parlare",["Puoi usare l’app «Where are U» del 112, dove il servizio è attivo."]]],treno:[["Se il treno è fermo al sole",["Chiedi al personale acqua e aiuto per chi sta male.","Se qualcuno perde i sensi chiama il 112."]],["In stazione",["Resta dietro la linea gialla finché il treno non è fermo.","Non attraversare i binari: usa il sottopasso."]],["Se ci sono due binari",["Dopo un treno può arrivarne un altro: aspetta che le sbarre si alzino del tutto."]]],sede:[["Se vuoi diventare volontario",["Passa in sede o chiama il 328 8105399 o lo 06 933 3717: ti raccontiamo che cosa facciamo."]],["Se devi andare a una visita e non puoi muoverti da solo",["La Misericordia di Ariccia ti accompagna in ambulanza, in auto o con il mezzo con la pedana. Prenota al 348 4068657."]],["Se una famiglia è in difficoltà",["Il Centro di Ascolto e il Banco Alimentare della Misericordia di Ariccia possono aiutarla: chiama il 348 4068657."]],["Se incontri una squadra al lavoro",["Resta fuori dall’area e segui le indicazioni."]]]},ly=[["allerta","Per domani è prevista allerta arancione per temporali. Hai una gita nel bosco.","Rimandi la gita e segui gli avvisi del Comune","Vai lo stesso: è arancione, non rossa","Vai e porti l’ombrello","Con l’arancione i fenomeni possono essere diffusi e pericolosi."],["casa","Stai preparando lo zaino di emergenza. Che cosa non può mancare?","Acqua, torcia, radio a pile e medicine","Il computer e la console","Tutti i vestiti dell’armadio","Lo zaino deve contenere l’essenziale ed essere leggero da portare."],["temporale","Sei in un prato e senti un tuono lontano.","Entri subito in un edificio o in auto","Ti ripari sotto l’albero più alto","Aspetti di vedere se piove","Se senti il tuono il temporale è già vicino. Un albero isolato attira i fulmini."],["alluvione","Piove forte e l’acqua entra in garage, dove c’è la tua auto.","Sali ai piani alti e lasci l’auto dov’è","Scendi di corsa a spostarla","Scendi solo a prendere i documenti dall’auto","Garage e cantine si allagano in pochi minuti: si può restare intrappolati."],["frana","Vedi scendere terra e sassi dal pendio sopra la strada.","Ti allontani in fretta verso un punto più alto e stabile","Ti fermi a filmare","Resti vicino a un traliccio per ripararti","Pali e tralicci possono cadere e la frana può muoversi ancora."],["terremoto","Sei al terzo piano e la casa comincia a tremare.","Ti ripari sotto un tavolo resistente","Corri giù per le scale","Prendi l’ascensore, che è più veloce","Scale e ascensore sono pericolosi durante la scossa."],["incendio","Durante una passeggiata vedi del fumo nel bosco.","Chiami il 112 e spieghi dove sei","Vai a vedere che cosa brucia","Pensi che avrà già chiamato qualcun altro","Non dare per scontato che abbia già chiamato un altro. Prima arrivano i soccorsi, prima si ferma il fuoco."],["neve","Nevica forte e arriva lo spazzaneve.","Lasci libera la strada e aspetti che passi","Lo superi per arrivare prima","Butti in strada la neve del cortile, tanto la toglie lui","La neve buttata in strada intralcia i mezzi che la stanno pulendo."],["112","Hai chiamato il 112. Che cosa dici per prima cosa?","Dove ti trovi","La targa della tua auto","Il tuo codice fiscale","È la prima cosa che chiede l’operatore: senza il luogo i soccorsi non possono partire."],["attesa","La scossa è finita e sei uscito di casa. Dove vai?","Nell’area di attesa più vicina, a piedi","In auto, verso un altro paese","Di nuovo in casa a prendere una giacca","Nell’area di attesa ricevi le prime informazioni e lasci libere le strade."],["coc","In una chat leggi: «Tra un’ora un’altra scossa fortissima».","Non la inoltri e controlli i canali ufficiali","La mandi subito a tutti","Chiami il 112 per sapere se è vero","Oggi nessuno può prevedere l’ora di un terremoto."],["ricovero","Arrivi nell’area di ricovero con la tua famiglia.","Vi fate registrare e segnalate le medicine necessarie","Entrate nella prima tenda libera","Ve ne andate senza dire nulla","La registrazione fa sapere chi è al sicuro e chi ha bisogno di qualcosa."],["calore","Un anziano al parco è confuso e ha la pelle bollente.","Chiami il 112, lo porti all’ombra e lo rinfreschi","Gli fai bere una bibita e lo lasci riposare al sole","Lo accompagni a casa a piedi","Confusione e temperatura alta possono indicare un colpo di calore: è un’emergenza."],["siccita","Il Comune ha limitato l’uso dell’acqua.","Rispetti l’ordinanza e fai docce brevi","Lavi l’auto di notte, così non ti vede nessuno","Riempi la piscina prima che manchi l’acqua","L’acqua che risparmi serve a tutti, prima di tutto per bere."],["incendio-casa","Brucia una stanza e la casa si riempie di fumo.","Esci, chiudi le porte dietro di te e usi le scale","Apri tutte le porte per far uscire il fumo","Prendi l’ascensore","Le porte chiuse rallentano fuoco e fumo. Con un incendio l’ascensore non si usa mai."],["gas","Rientri a casa e senti un forte odore di gas.","Apri porte e finestre, esci e chiami da fuori","Accendi la luce per vedere meglio","Accendi un fiammifero per trovare la perdita","Basta una scintilla per causare un’esplosione."],["blackout","Manca la corrente in tutto il quartiere.","Usi la torcia e tieni chiuso il frigorifero","Accendi il generatore in cantina","Chiami il 112 per sapere quando torna","Un generatore al chiuso produce monossido di carbonio, che può uccidere."],["scuola","A scuola suona l’allarme mentre fai un compito in classe.","Lasci tutto e segui la fila con l’insegnante","Metti via libri e astuccio","Corri fuori per primo","Zaini e corse rallentano tutti e fanno inciampare."],["sostanze","Un’autocisterna perde una nube di fumo giallo vicino a casa tua.","Entri, chiudi porte e finestre e ascolti la radio","Scappi in auto attraverso la nube","Esci sul balcone a guardare","Entra, chiudi, ascolta: di solito al chiuso sei più protetto."],["animali","Devi lasciare casa e hai un gatto.","Lo metti nel trasportino e prendi il libretto","Lo porti in braccio, tanto è tranquillo","Lo lasci in auto sotto il sole mentre cerchi aiuto","Un animale spaventato scappa facilmente. Un’auto al sole diventa caldissima in pochi minuti."],["it-alert","Il telefono suona forte e compare un messaggio IT-alert.","Lo leggi tutto e segui le indicazioni","Lo chiudi: sarà pubblicità","Chiami il 112 per chiedere che cosa significa","Il messaggio dice che cosa succede e che cosa fare."],["defibrillatore","Una persona cade, non risponde e non respira normalmente.","Chiami il 112 e cominci il massaggio cardiaco","La metti seduta e le dai da bere","Aspetti l’ambulanza senza toccarla","I primi minuti sono decisivi: l’operatore del 112 ti guida al telefono."],["dispersi","Ti sei perso nel bosco e il telefono prende.","Ti fermi e chiami il 112","Cammini più in fretta per uscirne","Spegni il telefono per risparmiare la batteria","Chi resta fermo si trova prima, e il telefono aiuta a localizzarti."],["elicottero","Sei bloccato in montagna e arriva l’elicottero. Come dici «Sì, ci serve aiuto»?","Alzi le due braccia a forma di Y","Corri verso l’elicottero","Alzi un braccio solo","Le due braccia alzate a Y sono il segnale di richiesta di aiuto. Poi si resta fermi."],["ospedale","Sei in visita in ospedale e suona l’allarme. Che cosa fai?","Seguo il personale e uso le scale","Prendo l’ascensore","Torno in stanza a prendere la borsa","L’ascensore può fermarsi. Il personale conosce la via sicura."],["incidente","C’è stato un tamponamento e tu stai bene. Dove aspetti?","Oltre la barriera, lontano dalle auto","In piedi fra le auto","Seduto in macchina con le porte chiuse","Oltre la barriera sei lontano dai veicoli che arrivano."],["ordigno","In un campo vedi un oggetto che sembra una bomba. Che cosa fai?","Mi allontano e chiamo il 112","La sposto dove non dà fastidio","La copro con la terra","Dopo tanti anni può ancora scoppiare: non si tocca mai."],["grotta","Un amico è caduto in un pozzo naturale. Che cosa fai?","Non scendo, esco e chiamo il 112","Scendo subito ad aiutarlo","Gli lancio una corda e tiro","Chi scende senza attrezzatura rischia di cadere. Servono tecnici con le corde."],["caserme","Serve un’ambulanza e c’è anche un incendio. Quanti numeri chiami?","Uno solo: il 112","Due numeri diversi","Nessuno, aspetto che passi qualcuno","La centrale del 112 avvisa tutti gli enti che servono."],["treno","Sei in auto sul passaggio a livello e le sbarre si chiudono davanti e dietro di te.","Vai avanti e abbatti la sbarra","Resti fermo e suoni il clacson","Scendi e provi ad alzare la sbarra","La sbarra abbattuta libera i binari e attiva i segnali che fermano i treni."],["sede","Una vicina anziana ha una visita in ospedale la prossima settimana e non può muoversi da sola.","Chiami la Misericordia e prenoti un trasporto","Chiami il 112 la mattina della visita","Le consigli di rinunciare alla visita","Il 112 serve per le emergenze. Per una visita il trasporto si prenota prima."]],mu=[["Natura",["allerta","temporale","alluvione","frana","terremoto","incendio","neve","calore","siccita"]],["Casa e città",["casa","incendio-casa","gas","blackout","treno","ordigno","scuola","sostanze","animali","it-alert"]],["Soccorsi",["112","defibrillatore","dispersi","attesa","coc","ricovero","ospedale","incidente","elicottero","grotta","sede","caserme"]]],sr=["Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche","https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/"],uy={allerta:[["Allerte meteo: che cosa significano i colori","allerte-meteo/"],sr],casa:[["Kit di emergenza","rischi-prevenzione/kit-emergenza/"],["Piano familiare","piano-familiare/"]],temporale:[sr,["Temporali intensi","rischi-prevenzione/temporali-intensi/"]],alluvione:[sr,["Rischio idrogeologico","rischi-prevenzione/rischio-idrogeologico/"]],frana:[sr,["Frane: riconoscerle e mettersi al sicuro","comunicazioni/2026-11-12-frane-video-3d/"]],terremoto:[["Rischio sismico, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-sismico/"]],incendio:[["Rischio incendi boschivi, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-incendio/"]],neve:[sr,["Neve e ghiaccio: come prepararsi","comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/"]],112:[["Numeri utili","/numeri-utili/"],["Segnalare un’emergenza al 112","comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/"],["L’app Where Are U","comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/"]],attesa:[["Le aree di attesa di Genzano di Roma","aree-attesa/"],["Piano familiare","piano-familiare/"]],coc:[["Piano di emergenza comunale","piano-emergenza/"],["Il modello di intervento","conoscere/le-quattro-fasi/modello-di-intervento/"]],ricovero:[["Cartografia: le aree di ricovero","cartografia/"],["Piano familiare","piano-familiare/"]],calore:[["Ondate di calore, sulle indicazioni del Ministero della Salute","rischi-prevenzione/ondate-di-calore/"]],siccita:[sr,["Siccità e crisi idrica","rischi-prevenzione/siccita/"]],"incendio-casa":[["Incendi domestici","comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/"],["Cosa fare in caso di emergenza","formazione/cosa-fare-in-caso-di/"]],gas:[["Vigili del Fuoco, «Attenti al monossido» (PDF)","https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf"],["Monossido di carbonio","comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/"],["Idee sbagliate: odore di gas","rischi-prevenzione/idee-sbagliate/"]],blackout:[["Blackout","rischi-prevenzione/blackout/"]],scuola:[["Scuole di Genzano e rischi del territorio","rischi-prevenzione/scuole-genzano-rischi-locali/"],["Kit per il docente supplente","formazione/schede-stampabili/kit-docente-supplente/"]],sostanze:[["Rischio chimico-industriale","rischi-prevenzione/rischio-industriale/"],["Io non rischio: industrie, cosa fare","https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/"],["Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)","https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf"]],animali:[["Kit calamità per gli animali","formazione/kit-calamita-animali/"],["Piano familiare","piano-familiare/"],["Dossier: gli animali nell’emergenza","dossier/animali-nell-emergenza/"]],"it-alert":[["IT-alert, domande frequenti","https://www.it-alert.gov.it/it/faq/"],["IT-alert: come funziona e come reagire","comunicazioni/2026-06-11-it-alert-come-funziona-reagire/"]],defibrillatore:[["Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)","https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf"],["Massaggio cardiaco","formazione/primo-soccorso/massaggio-cardiaco/"]],dispersi:[["Perdersi nei boschi dei Castelli Romani","comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/"],["La ricerca dei dispersi","comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/"]],elicottero:[["Regione autonoma Valle d’Aosta, segnali convenzionali per l’elicottero (PDF)","https://gestionewww.regione.vda.it/allegato.aspx?pk=38053"],["Soccorso alpino e speleologico, come comportarsi quando arriva l’elicottero (Montagna.tv)","https://www.montagna.tv/96326/come-comportarsi-quando-arriva-lelicottero-lo-spiega-il-cnsas/amp/"]],ospedale:[["ASL Cuneo 2, ABC delle emergenze per degenti e visitatori (PDF)","https://www.aslcn2.it/media/2014/06/ABC-delle-emergenze.pdf"],["ASST Mantova, estratto del piano di emergenza e di evacuazione (PDF)","https://www.asst-mantova.it/documents/338413/0/PIANO+D%27+EMERGENZA%2C+DI+INCENDIO+E+DI+EVACUAZIONE+-+ESTRATTO.pdf/0d7f9615-dcfa-bcf5-2cb2-0a7517594e9c"]],incidente:[["Dipartimento della Protezione Civile, criteri per i soccorsi sanitari nelle catastrofi, decreto 13 febbraio 2001 (PDF)","https://www.epicentro.iss.it/focus/terremoti/pdf/decreto_prot-civile.pdf"]],ordigno:[["Ministero della Difesa, che cosa fare se trovi un oggetto sospetto (in inglese)","https://www.difesa.it/eng/primo-piano/defense-culture-ghost-bombs/111294.html"],["Prefettura di Ravenna, ritrovamento di ordigni bellici: che cosa fare (PDF)","https://prefettura.interno.gov.it/sites/default/files/64/2024-03/vademecum_ordigni.pdf"]],grotta:[["Soccorso alpino e speleologico, chiedere soccorso in montagna e in grotta (Montagna.tv)","https://www.montagna.tv/195697/richiesta-di-soccorso-in-montagna-quali-numeri-chiamare-cosa-fare-e-non-fare/amp/"]],caserme:[["Il Servizio Nazionale della Protezione Civile: chi ne fa parte","conoscere/servizio-nazionale/"]],treno:[["Rete Ferroviaria Italiana, passaggi a livello: l’articolo 147 del Codice della strada","https://www.rfi.it/it/Sicurezza-e-tecnologie/sicurezza-first/guida-ai-comportamenti-sicuri/passaggi-a-livello.html"],["Ministero delle Infrastrutture e dei Trasporti, relazione d’indagine su un urto al passaggio a livello: abbattere le barriere (PDF)","https://www.era.europa.eu/system/files/2023-07/IT%2030.06.2015%20RELAZIONE.pdf"],["Polizia di Stato, regole per viaggiare sicuri: soste impreviste lungo la linea (PDF)","https://www.poliziadistato.it/statics/34/consigli-per-evitare-infortuni--1-.pdf"]],sede:[["Diventa volontario della Misericordia di Ariccia","/diventa-volontario/"],["Numeri utili","/numeri-utili/"]]};var ti=(()=>{let s=self.AudioContext||self.webkitAudioContext,e=($,fe)=>$+Math.random()*(fe-$),t=$=>{try{return localStorage.getItem($)!=="0"}catch(fe){return!0}},n=($,fe)=>{try{localStorage.setItem($,fe?"1":"0")}catch(Te){}},a={musica:t("citta-musica"),effetti:t("citta-effetti")},o={musica:.34,effetti:.8},u=null,h,m,d,y,M,_=0,g=0,w=null,R="",x=0,T=0,D=0,N=0,U=()=>{if(!u)return;let $=u.currentTime,fe=_?.3:1;h.gain.setTargetAtTime(a.musica?o.musica*fe:0,$,.35),m.gain.setTargetAtTime(a.effetti?o.effetti*(_?.25:1):0,$,.15)};function B(){if(!s||u||!self.cittaPronta)return;try{u=new s}catch(K){return}d=u.createDynamicsCompressor(),d.threshold.value=-16,d.ratio.value=6,d.connect(u.destination),h=u.createGain(),m=u.createGain(),h.gain.value=m.gain.value=0,h.connect(d),m.connect(d),y=u.createDelay(1),y.delayTime.value=.42;let $=u.createGain(),fe=u.createBiquadFilter();$.gain.value=.38,fe.type="lowpass",fe.frequency.value=1800,y.connect(fe),fe.connect($),$.connect(y),fe.connect(h),M=u.createBuffer(1,u.sampleRate*3,u.sampleRate);let Te=M.getChannelData(0);for(let K=0;K<Te.length;K++)Te[K]=Math.random()*2-1;D=u.currentTime+.3,U(),R&&X(R,1),setInterval(nt,200)}let O=($,fe,Te,K,de)=>{$.gain.setValueAtTime(1e-4,fe),$.gain.linearRampToValueAtTime(Te,fe+K),$.gain.exponentialRampToValueAtTime(1e-4,fe+K+de)};function k($,fe,Te,K,de,ve={}){let ke=u.createOscillator(),Oe=u.createGain();ke.type=ve.tipo||"sine",ke.frequency.setValueAtTime($,fe),ve.a&&ke.frequency.exponentialRampToValueAtTime(ve.a,fe+K+de),O(Oe,fe,Te,K,de),ke.connect(Oe),Oe.connect(ve.in||m),ve.eco&&Oe.connect(y),ke.start(fe),ke.stop(fe+K+de+.05)}function W($,fe,Te,K,de,ve,ke={}){let Oe=u.createBufferSource(),Ke=u.createBiquadFilter(),Ft=u.createGain();Oe.buffer=M,Oe.loop=!0,Ke.type=de,Ke.frequency.setValueAtTime(ve,$),ke.a&&Ke.frequency.exponentialRampToValueAtTime(ke.a,$+Te+K),Ke.Q.value=ke.q||.7,O(Ft,$,fe,Te,K),Oe.connect(Ke),Ke.connect(Ft),Ft.connect(ke.in||m),Oe.start($,e(0,2)),Oe.stop($+Te+K+.05)}function P($,fe,Te,K,de={}){let ve=u.createBufferSource(),ke=u.createBiquadFilter(),Oe=u.createGain();ve.buffer=M,ve.loop=!0,ke.type=Te,ke.frequency.value=K,ke.Q.value=de.q||.7,Oe.gain.value=fe,ve.connect(ke),ke.connect(Oe),Oe.connect($),ve.start(0,e(0,2));let Ke=[ve];if(de.l){let Ft=u.createOscillator(),At=u.createGain();Ft.frequency.value=de.l,At.gain.value=de.lf?de.lf:fe*(de.lv||.5),Ft.connect(At),At.connect(de.lf?ke.frequency:Oe.gain),Ft.start(),Ke.push(Ft)}return{n:Ke,g:Oe,q:ke}}let I=()=>{let $=u.currentTime+.05;W($,.5,.03,.5,"lowpass",420,{a:120}),W($+.15,.55,.25,2.6,"lowpass",170,{a:60}),W($+.8,.3,.2,1.6,"lowpass",130)},G=()=>{let $=u.currentTime+.02,fe=e(2300,3300),Te=2+Math.floor(e(0,3));for(let K=0;K<Te;K++)k(fe*e(.95,1.1),$+K*.13,.045,.015,.07,{a:fe*e(1.1,1.35)})},ee=()=>W(u.currentTime+.01,e(.05,.2),.002,e(.02,.06),"bandpass",e(1200,3800),{q:2}),ne=()=>W(u.currentTime+.01,e(.12,.35),.004,e(.08,.22),"bandpass",e(180,620),{q:3}),ce=($=6)=>{for(let fe=0;fe<$;fe++)W(u.currentTime+.05+fe*.3,.34,.006,.09,"bandpass",fe%2?330:400,{q:1.5})},me=()=>W(u.currentTime+.01,.3,.001,.05,"bandpass",1900,{q:2}),ue=($=.1)=>fe=>P(fe,$,"bandpass",420,{q:.9,l:.13,lf:190}),Pe={casa:[null,0,0,()=>{for(let $=0;$<14;$++)W(u.currentTime+$*.028,.32,.002,.02,"bandpass",1500+$*130,{q:3})}],allerta:[ue(.05),4,G],temporale:[$=>P($,.045,"highpass",1300,{l:.2,lv:.25}),0,0,$=>$?I():G()],alluvione:[$=>{let fe=P($,.12,"bandpass",520,{q:.6,l:.31,lf:160});return P($,.022,"highpass",2200).n.forEach(Te=>fe.n.push(Te)),fe}],frana:[ue(.06),0,0,$=>{if(!$)return;let fe=u.currentTime;W(fe,.7,.5,3,"lowpass",210,{a:90});for(let Te=0;Te<22;Te++)setTimeout(()=>u&&R==="frana"&&!g&&ne(),e(200,2800))}],terremoto:[$=>{let fe=P($,1e-4,"lowpass",95);return fe.v=.95,fe},.16,()=>w.on&&W(u.currentTime+.01,e(.03,.1),.003,.05,"bandpass",e(700,1900),{q:5}),$=>$&&W(u.currentTime,.4,.4,1.2,"lowpass",160)],incendio:[$=>P($,.17,"lowpass",430,{l:.7,lv:.3}),.09,ee,()=>W(u.currentTime,.25,.5,1.4,"bandpass",500,{a:900})],neve:[ue(.14),0,0,()=>W(u.currentTime,.3,.5,2.4,"lowpass",260,{a:150})],112:[null,0,0,$=>{let fe=u.currentTime+.05;if($){for(let Te of[0,1])k(425,fe+Te*.75,.13,.02,.42);for(let Te=0;Te<4;Te++)k(Te%2?590:440,fe+1.7+Te*.42,.07,.05,.36,{tipo:"triangle"})}}],attesa:[ue(.04),3.5,G,()=>ce(8)],coc:[null,0,0,()=>W(u.currentTime,.4,.3,.9,"bandpass",300,{a:700})],ricovero:[ue(.04),4.5,G,()=>{for(let $=0;$<4;$++)W(u.currentTime+$*.4,.22,.03,.2,"lowpass",650),k(900,u.currentTime+.2+$*.4,.03,.002,.05,{tipo:"triangle"})}],calore:[$=>P($,.03,"bandpass",5200,{q:6,l:13,lv:.9}),0,0,()=>W(u.currentTime,.12,.6,1.2,"bandpass",700,{a:420})],siccita:[ue(.07),0,0,$=>W(u.currentTime,.2,.4,1.8,"bandpass",$?900:450,{a:$?350:900})],"incendio-casa":[$=>P($,.12,"lowpass",430,{l:.7,lv:.3}),.13,ee,()=>{W(u.currentTime+.75,.5,.004,.16,"lowpass",260),me()}],gas:[$=>{let fe=P($,.035,"highpass",4200);return fe.v=.004,fe},0,0,()=>{me(),W(u.currentTime+.1,.16,.3,1,"bandpass",500,{a:900})}],blackout:[null,5,()=>W(u.currentTime,.02,.4,.8,"bandpass",420),$=>{me(),k($?190:60,u.currentTime+.04,.12,.03,.8,{a:$?45:190,tipo:"triangle"})}],scuola:[null,0,0,$=>{if($){for(let fe=0;fe<3;fe++)for(let Te=0;Te<9;Te++)k(1250+Te%2*90,u.currentTime+.05+fe*.75+Te*.05,.075,.004,.07,{tipo:"triangle"});setTimeout(()=>u&&ce(12),2100)}}],sostanze:[$=>{let fe=P($,.008,"highpass",3e3);return fe.v=.022,fe},0,0,()=>me()],animali:[ue(.03),2.2,G,()=>ce(8)],"it-alert":[null,0,0,$=>{if(!$)return;let fe=u.currentTime+.35;for(let Te=0;Te<3;Te++)W(fe+Te*.5,.9,.02,.32,"bandpass",210,{q:3}),k(180,fe+Te*.5,.12,.02,.3,{tipo:"square"})}],defibrillatore:[null],dispersi:[$=>P($,.02,"bandpass",4300,{q:12,l:7,lv:.95}),0,0,$=>{if($)for(let fe=0;fe<3;fe++)k(2350,u.currentTime+.1+fe*.7,.03,.03,.4,{a:2500,tipo:"triangle"})}],elicottero:[ue(.09),5,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Te=0;Te<26;Te++)W(fe+Te*.13,.13,.02,.09,"lowpass",210)}],ospedale:[null,7,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Te=0;Te<8;Te++)k(Te%2?660:880,fe+Te*.4,.05,.01,.34,{tipo:"triangle"})}],incidente:[ue(.04),6,G,$=>{if(!$)return;let fe=u.currentTime+.05;W(fe,.3,.01,.4,"lowpass",300)}],ordigno:[ue(.05),5,G,null],grotta:[ue(.05),6,G,null],caserme:[null,6,G,$=>{if(!$)return;let fe=u.currentTime+.05;for(let Te=0;Te<6;Te++)k(Te%2?587:784,fe+Te*.45,.05,.02,.4,{tipo:"triangle"})}],treno:[ue(.05),5,G,$=>{if(!$)return;let fe=u.currentTime+.05;if($===2)for(let Te=0;Te<12;Te++)k(1180,fe+.6+Te*.32,.06,.003,.16,{tipo:"triangle"});else $===3?(W(fe,.3,.3,1.6,"bandpass",420,{a:800}),W(fe+1.7,.6,.01,.35,"lowpass",240)):W(fe,.22,.2,1.8,"bandpass",2300,{q:5,a:1200})}],sede:[null,6,()=>W(u.currentTime,.05,.02,.3,"bandpass",1700,{q:1.2}),()=>{let $=u.currentTime;W($,.24,.01,.35,"bandpass",1700,{q:1.2}),k(1200,$+.4,.05,.005,.12),k(1600,$+.55,.05,.005,.14)}]};function X($,fe){if(R=$||"",!u)return;if(w){let ve=w;ve.b.gain.setTargetAtTime(0,u.currentTime,.25),setTimeout(()=>ve.n.forEach(ke=>{try{ke.stop()}catch(Oe){}}),1400),w=null}let Te=u.createGain();Te.gain.value=0,Te.gain.setTargetAtTime(g?0:1,u.currentTime+(fe?0:.5),.5),Te.connect(m);let K=Pe[R],de=K&&K[0]?K[0](Te):{n:[]};w={b:Te,n:de.n,x:de,v0:de.g?de.g.gain.value:0,on:0,poi:u.currentTime+1}}let we=[[261.6,329.6,392,587.3],[220,329.6,392,523.3],[174.6,261.6,440,659.3],[196,293.7,440,587.3]],Ce=[523.3,587.3,659.3,784,880,1046.5];function nt(){if(!u||u.state!=="running")return;let $=u.currentTime;if(a.musica&&!document.hidden&&D<$+1.5){D<$&&(D=$+.1),we[T++%4].forEach((Te,K)=>{for(let de of[-2,2]){let ve=u.createOscillator(),ke=u.createGain(),Oe=u.createBiquadFilter();ve.type="triangle",ve.frequency.value=Te,ve.detune.value=de*2,Oe.type="lowpass",Oe.frequency.value=950;let Ke=.05-K*.008;ke.gain.setValueAtTime(0,D),ke.gain.linearRampToValueAtTime(Ke,D+2.6),ke.gain.setValueAtTime(Ke,D+6),ke.gain.linearRampToValueAtTime(0,D+10),ve.connect(Oe),Oe.connect(ke),ke.connect(h),ve.start(D),ve.stop(D+10.1)}});for(let Te=0;Te<3;Te++)Math.random()<.75&&k(Ce[Math.floor(Math.random()*6)],D+1.2+Te*2.3+e(0,.8),.045,.02,1.7,{in:h,eco:1});D+=8}if(w&&!g&&a.effetti&&!document.hidden){let fe=Pe[R];fe&&fe[1]&&$>w.poi&&(fe[2](),w.poi=$+fe[1]*e(.6,1.5)),R==="temporale"&&w.on&&Math.random()<.02&&I()}}document.addEventListener("visibilitychange",()=>{u&&(document.hidden?u.suspend():u.resume())});for(let $ of["pointerup","keydown"])document.addEventListener($,()=>{!a.musica&&!a.effetti||(B(),u&&u.state==="suspended"&&u.resume())},{passive:!0});let yt=$=>(...fe)=>{u&&u.state==="running"&&a.effetti&&$(...fe)};return{on:a,ambiente:$=>X($),attiva:($,fe)=>{if(!u||R!==$)return;w.on=fe,w.x.v&&w.x.g.gain.setTargetAtTime(fe?w.x.v:w.v0,u.currentTime,.5);let Te=Pe[$];Te&&Te[3]&&yt(Te[3])(fe)},battito:yt(()=>{w&&w.on&&k(880,u.currentTime,.09,.002,.05,{tipo:"triangle"})}),volo:yt(()=>W(u.currentTime,.07,.35,.8,"bandpass",350,{a:900})),tocco:yt(()=>k(660,u.currentTime,.035,.003,.05,{tipo:"triangle"})),giusto:yt(()=>{let $=u.currentTime;k(659.3,$,.11,.008,.22,{tipo:"triangle"}),k(987.8,$+.13,.11,.008,.4,{tipo:"triangle"})}),sbagliato:yt(()=>{let $=u.currentTime;k(293.7,$,.1,.01,.2,{tipo:"triangle"}),k(246.9,$+.16,.1,.01,.34,{tipo:"triangle"})}),fine:yt(()=>[523.3,659.3,784,1046.5].forEach(($,fe)=>k($,u.currentTime+fe*.13,.1,.01,.5,{tipo:"triangle"}))),tempo:yt(()=>k(740,u.currentTime,.06,.002,.06,{tipo:"triangle"})),voce:$=>{_=$,U()},ferma:$=>{g=$,w&&w.b.gain.setTargetAtTime($?0:1,u.currentTime,.2)},scegli:($,fe)=>{a[$]=fe,n("citta-"+$,fe),fe&&(B(),u&&u.state==="suspended"&&u.resume(),D=u?Math.max(D,u.currentTime+.1):0),U()},prova:()=>({c:u,uscita:d,gM:h,gE:m})}})();{let Ct=function(i,r){let c=i.st.at(-1),l=i.J,f=i.fase||0;H.set(0,0,0).applyMatrix4(c),wt.set(0,1,0).transformDirection(c);let p=c.getMaxScaleOnAxis();l&&(Ht.set(l.p[0],l.p[1],l.p[2]).applyMatrix4(c),K.set(l.a[0],l.a[1],l.a[2]).transformDirection(c));let v=i.p.length;for(let b=0;b<r;b++){let S=v-(r-b)*3,A=h(0,(i.p[S]-H.x)*wt.x+(i.p[S+1]-H.y)*wt.y+(i.p[S+2]-H.z)*wt.z)*(i.rigido?0:1);l?(i.pv.push(Ht.x,Ht.y,Ht.z,A),i.ax.push(K.x*127,K.y*127,K.z*127,0),i.mv.push(l.t,f*255,u(255,l.v*255),u(255,l.m*127.5))):(i.pv.push(0,0,0,A),i.ax.push(0,0,0,0),i.mv.push(0,f*255,0,0))}},be=function(i,r){let c=3.9+N(i*.09,r*.09)*1.1+19*le(i,r,-4,-46,7.5)+10*le(i,r,-17,-43,6)+13*le(i,r,26,-37,7.5)+8*le(i,r,-38,-20,9)+3.4*le(i,r,0,-2,14)+6*le(i,r,-60,-52,8)+7*le(i,r,-34,-78,8)+5*le(i,r,22,-74,10)+4*le(i,r,-78,-28,8);c+=N(i*.3,r*.3)*_((c-8)*.25)*1.6;for(let[p,v,b,S]of bt){let A=m(i-p,r-v);A<S+6&&(c=g(c,b,w(S+6,S,A)))}let l=xe(i,r,ge);l<6&&m(i-31,r-9)>10&&(c=h(c,3.5)),l<3.4&&(c=g(c,.5,w(3.4,1.5,l))),i>26.8&&i<31.2&&(c=g(c,1.55,w(5,2.4,o(r-9))*w(2.2,1.5,o(i-29)))),i>38&&(c=g(c,u(c,3.7),w(4.5,2.2,o(r-9))));{let p=m(i+54.5,r+8);p<5&&(c=g(c,1.85,w(4.6,1.4,p)))}let f=m((i+36)/1.15,r-10);return f<14&&(c=g(c,g(3.1,.8,w(9.5,5,f)),w(14,9.6,f))),c},ft=function(){let i=ce?3584:u(5632,ne.capabilities.maxTextureSize),r=i/et,c=document.createElement("canvas");c.width=c.height=i;let l=c.getContext("2d"),f=860,p=document.createElement("canvas");p.width=p.height=f;let v=p.getContext("2d"),b=v.createImageData(f,f),S=(Z,oe,se)=>Z.map((_e,$e)=>g(_e,oe[$e],se));for(let Z=0;Z<f;Z++)for(let oe=0;oe<f;oe++){let se=(oe/f-.5)*et,_e=(Z/f-.5)*et,$e=[108,140,62];if(m(se,_e)<99){let Jt=be(se,_e),We=m(be(se+.5,_e)-Jt,be(se,_e+.5)-Jt)*2,it=N(se*.14,_e*.14),ni=N(se*.6,_e*.6);$e=S([98,132,56],[150,163,78],_(.45+it)),$e=S($e,[70,104,48],w(14,6,m(se+35,_e+16))*.7),$e=S($e,[128,112,92],w(.9,1.5,We+ni*.35)),$e=S($e,[243,247,252],h(w(9.6,11,Jt+ni*1.4)*w(16,8,o(se+6)),w(9.5,7.5,m(se,_e+27)+ni*2)));let Dt=m((se+36)/1.15,_e-10);$e=S($e,[206,186,132],w(9.9,9,Dt)*w(-1,1,1));let di=xe(se,_e,ge);$e=S($e,[166,150,112],w(3.3,2.4,di)),$e=S($e,[132,92,58],w(5.5,3,o(se-26)+ni*2)*w(-34,-32,_e)*w(-20,-22,_e)*.9)}let It=(Z*f+oe)*4;b.data[It]=$e[0],b.data[It+1]=$e[1],b.data[It+2]=$e[2],b.data[It+3]=255}v.putImageData(b,0,0),l.drawImage(p,0,0,i,i);let A=Z=>(Z+et/2)*r,E=(Z,oe,se,_e)=>{l.fillStyle=_e,l.beginPath(),l.arc(A(Z),A(oe),se*r,0,e),l.fill()};for(let Z=0;Z<36e3;Z++){let oe=x(-65,65),se=x(-65,65);l.fillStyle=x()<.5?`rgba(30,50,10,${x(.05,.16)})`:`rgba(255,250,200,${x(.04,.14)})`;let _e=x(.05,.22)*r;l.fillRect(A(oe),A(se),_e,_e)}let F=(Z,oe,se,_e,$e,It,Jt,We)=>{l.save(),l.translate(A(Z),A(oe)),l.rotate($e),l.fillStyle=It,l.fillRect(-se*r/2,-_e*r/2,se*r,_e*r),l.fillStyle=Jt;for(let it=-se/2+.1;it<se/2-.1;it+=We)l.fillRect(it*r,-_e*r/2,We*r*.45,_e*r);l.restore()};F(17,14,7,6,.3,"#a98a55","#5d7d33",.55),F(-8,27,7,8,-.2,"#b9a45e","#d8c274",.5),F(-3.5,11.8,4,3,.1,"#8f9d4d","#6d8a38",.4),F(-24,-4,6,8,.4,"#b99b5c","#64863a",.55),F(17,24,5,4,.7,"#93a951","#7b953d",.4);let Y=(Z,oe,se)=>{let _e=($e,It,Jt=[])=>{l.strokeStyle=$e,l.lineWidth=It*r,l.setLineDash(Jt.map(We=>We*r)),l.beginPath(),Z.forEach(([We,it],ni)=>{if(!ni)return l.moveTo(A(We),A(it));let Dt=Z[ni+1];Dt?l.quadraticCurveTo(A(We),A(it),A((We+Dt[0])/2),A((it+Dt[1])/2)):l.lineTo(A(We),A(it))}),l.stroke()};if(l.lineCap="round",l.lineJoin="round",se===2){_e("#b59b6c",oe+.4),_e("#d2bd90",oe);return}_e(se?"#cfd8e2":"#c9bfa6",oe+.55),_e(se?"#8d959e":"#5b6067",oe),l.lineCap="butt",_e("#f2f2ee",.09,[.7,.6])};Y([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9),Y([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2),Y([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9),Y([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],2),C.forEach(Z=>Y(Z,1.1,2)),Y([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9),Y([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1),Y(ie[1],1.9),Y(ie[2],1.8),Y(ie[3],1.2,2),Y(ie[4],1.4,2),Y(ie[5],1.2,2),Y(ie[6],2),Y(ie[0],3.6),E(0,1,8.8,"#b7a88f"),l.strokeStyle="#cdbfa6",l.lineWidth=.12*r,l.setLineDash([]);for(let Z=1;Z<9;Z+=1)l.beginPath(),l.arc(A(0),A(4),Z*r,0,e),l.stroke();E(17,-5,6.4,"#aeb0ae"),l.fillStyle="#c5c6c2";for(let Z=0;Z<9;Z++)for(let oe=0;oe<9;oe++)(Z+oe)%2&&l.fillRect(A(12.5+Z),A(-9.5+oe),r,r);Y(z[0],1.9),Y(z[1],1.5),Y(z[2],1.2,2),Y(z[3],1.2,2),l.fillStyle="#6a6f76",l.fillRect(A(16),A(28.5),12*r,9*r),l.fillStyle="#f4f4f0";for(let Z=0;Z<9;Z++)l.fillRect(A(16.6+Z*1.3),A(28.7),.09*r,2.2*r);l.lineWidth=.16*r,l.strokeStyle="#3ddc6a",l.strokeRect(A(16.6),A(31.6),10.8*r,5.4*r),l.fillStyle="#3ddc6a22",l.fillRect(A(16.6),A(31.6),10.8*r,5.4*r);{E(-54.5,-8,4.5,"#b89a6a"),E(-54.5,-8,3.6,"#a98a5c"),l.strokeStyle="#6f5636",l.lineWidth=.07*r;for(let Z=0;Z<70;Z++){let oe=-54.5+x(-3.4,3.4),se=-8+x(-3.4,3.4);if(!(m(oe+54.5,se+8)>3.6)){l.beginPath(),l.moveTo(A(oe),A(se));for(let _e=0;_e<4;_e++)oe+=x(-.55,.55),se+=x(-.55,.55),l.lineTo(A(oe),A(se));l.stroke()}}}l.fillStyle="#b9764a",l.fillRect(A(-7.5),A(52.6),12.5*r,5*r),l.strokeStyle="#fff",l.lineWidth=.1*r,l.strokeRect(A(-.2),A(54.3),3.2*r,2.6*r),l.fillStyle="#5f9a45",l.fillRect(A(-26),A(28),16*r,11.6*r),l.fillStyle="#6aa74e";for(let Z=0;Z<8;Z+=2)l.fillRect(A(-26+Z*2),A(28),2*r,11.6*r);l.strokeStyle="#fff",l.lineWidth=.12*r,l.strokeRect(A(-25.5),A(28.5),15*r,10.6*r),l.beginPath(),l.moveTo(A(-18),A(28.5)),l.lineTo(A(-18),A(39.1)),l.stroke(),l.beginPath(),l.arc(A(-18),A(33.8),1.7*r,0,e),l.stroke(),l.fillStyle="#fff";for(let Z=0;Z<6;Z++)l.fillRect(A(-1.2+Z*.42),A(37.4),.24*r,1.5*r);let J=new is(c);return J.colorSpace=xi,J.anisotropy=8,J},st=function(i,r,c,l,f,p="#3f6b4f"){i.in(r,c,l,f),i.box("#f6efe2",0,-.07,0,.62,.94,.07),i.box("#2d4154",0,0,.02,.44,.78,.08),i.box("#f6efe2",0,0,.045,.05,.78,.07),i.box(p,-.4,0,.03,.26,.8,.07),i.box(p,.4,0,.03,.26,.8,.07),i.box("#d9cdb8",0,-.13,.06,.8,.08,.16),i.out()},ze=function(i,r,c,l,f,p){let v=c*.32;i.a("tet",f,0,l,0,r+.5,v,c+.6),i.box("#8f5a3c",0,l-.1,0,r+.36,.12,c+.46);for(let b=-r/2;b<=r/2;b+=.42)for(let S of[1,-1])i.a("box",f,b,l+v*.5+.05,S*(c+.6)*.25,.07,.07,m(v,(c+.6)/2),S*Math.atan2(v,(c+.6)/2),0,0);i.box(f,0,l+v-.05,0,r+.5,.13,.18),p&&i.a("tet","#f7faff",0,l+.12,0,r+.55,v+.12,c+.5)},Je=function(i,r,c,l,f,p,v,b,S={}){i.in(r,c,l,f);let A=b*1.55,E=S.m||Xe(tt),F=S.p||Xe(["#3f6b4f","#7b4a34","#56738a"]);i.box(E,0,-1.2,0,p,A+1.2,v),i.box("#b9aa92",0,-1.2,0,p+.1,1.65,v+.1);for(let Z=1;Z<b;Z++)i.box("#f5ead6",0,Z*1.55-.04,0,p+.08,.09,v+.08);i.box("#f5ead6",0,A-.16,0,p+.18,.16,v+.18);let Y=h(1,M(p/1.45)),J=h(1,M(v/1.5));for(let Z=0;Z<b;Z++){let oe=Z*1.55+.42;for(let se=0;se<Y;se++){let _e=(se-(Y-1)/2)*p/Y;Z===0&&se===M(Y/2)&&!S.np||st(i,_e,oe,v/2,0,F),st(i,_e,oe,-v/2,d,F)}for(let se=0;se<J;se++){let _e=(se-(J-1)/2)*v/J;st(i,p/2,oe,_e,d/2,F),st(i,-p/2,oe,_e,-d/2,F)}}if(!S.np){let Z=(M(Y/2)-(Y-1)/2)*p/Y;i.box("#d8cbb2",Z,0,v/2,.86,1.3,.12),i.box("#5a3825",Z,0,v/2+.03,.62,1.16,.12),i.box("#cbbca2",Z,0,v/2+.2,1,.1,.4)}if(S.piatto){i.box("#cfc4b0",0,A,0,p+.2,.1,v+.2);for(let Z of[1,-1])i.box(E,0,A,Z*v/2,p+.2,.42,.14),i.box(E,Z*p/2,A,0,.14,.42,v+.2)}else ze(i,p,v,A,S.t||Xe(Ae),S.neve),i.box("#b98d6c",p*.27,A+v*.08,-v*.18,.36,v*.3+.25,.36),i.box("#8a4b33",p*.27,A+v*.38+.2,-v*.18,.46,.1,.46);i.out()},j=function(i,r,c,l,f=0,p={}){if(p.div&&i.stat){K.set(r,c,l).applyMatrix4(i.st.at(-1));let We=Vt(K.x,K.z);if(We){let it=Ye[We]||(Ye[We]=new Ke);it.st=[i.st.at(-1)],i=it}}let v=p.s||1,b=p.pe||Xe(V),S=p.c||Xe(Re),A=p.g||Xe(["#34435e","#4c4a48","#6a5641","#2f4b3e"]),E=p.k;i.in(r,c,l,f,v,p.rx||0);let F=i.vivo(),Y=F.fase=++Ne*.618%1;F.rigido=p.fermo;let J=(We,it,ni,Dt,di)=>{F.J=p.fermo||!di?null:{p:We,a:it,t:ni,v:Dt*(.85+Y*.3),m:di}},Z=E==="giu"||E==="gin",oe=E==="sed"||E==="man",se=Z?.2:oe?.24:.44,_e=se+.38;for(let We of[-1,1]){let it=[We*.085,se+.02,0];E==="cam"||E==="sca"||E==="por"?J(it,[We,0,0],E==="sca"?1:2,.35,E==="sca"?.3:.62):E==="sed"?J([We*.085,se,.24],[1,0,0],1,.07,.12):J(),Z?(Se(F,A,[We*.09,.24,-.04],[We*.1,.15,.2],.075),Se(F,A,[We*.1,.15,.2],[We*.1,.05,E==="gin"?-.12:.05],.065)):oe?(Se(F,A,it,[We*.095,se+.02,.24],.075),Se(F,A,[We*.095,se,.25],[We*.095,.05,.27],.065),F.box("#2b2624",We*.095,0,.31,.12,.08,.22)):(Se(F,A,it,[We*.085,.06,0],.075),F.box("#2b2624",We*.085,0,.04,.12,.08,.22),p.gi&&F.box(p.gi,We*.085,.2,.03,.13,.1,.1),p.fa&&F.box(p.fa,We*.158,.08,0,.015,.36,.05),p.st&&F.a("cyl",p.st,We*.085,.15,0,.08,.035,.08))}J(),F.a("cyl",S,0,se+.22,0,.165,.42,.115),F.a("sph",p.sp||S,0,se+.41,0,.172,.085,.12),p.v?(F.a("cyl",p.v,0,se+.24,0,.178,.34,.128),F.a("cyl","#f4f6f8",0,se+.18,0,.182,.05,.132)):p.st&&F.a("cyl",p.st,0,se+.16,0,.172,.05,.122),p.tri&&["#0a8a43","#fff","#d3202a"].forEach((We,it)=>F.a("box",We,-.05+it*.05,se+.24,.118,.05,.44,.03,0,0,-.62));let $e=Me[E]||[.08,.08,0],It=$e[2];[-1,1].forEach((We,it)=>{let ni=$e[it],Dt=[We*.19,_e,0],di=[We*(.23-It),_e-a(ni)*.33,n(ni)*.33];E==="cam"?J(Dt,[-We,0,0],2,0,.5):E==="por"?J():E==="su"?J(Dt,[0,0,We],1,.62,.34):E==="sal"?J(Dt,[0,0,1],1,.55,it?.36:.05):E==="av"?J(Dt,[-1,0,We*.2],1,.27+it*.06,.17):E==="tel"?J(Dt,[-1,0,0],it?1:3,it?.12:.14,it?.05:.7):E==="giu"?J(Dt,[1,0,0],1,1.3,.05):E==="ind"?it?J(Dt,[0,1,.1],1,.1,.42):J(Dt,[-1,0,0],1,.09,.12):E==="pia"?J(Dt,[1,0,0],1,.85,.07):E==="sed"?J(Dt,[-1,0,0],3,.09+it*.03,.35):E==="man"?it?J(Dt,[-1,0,0],3,.2,1.2):J(Dt,[-1,0,0],1,.1,.05):E==="gin"?J(Dt,[-1,0,0],1,.42,.2):E==="naso"?J(Dt,[0,1,0],1,.16,.12):E==="sca"?J(Dt,[-We,0,0],1,.35,.4):E==="spa"?J(Dt,[-1,0,0],1,.4,.42):it?J(Dt,[-1,0,-.15],3,.075,1.15):J(Dt,[-1,0,0],1,.1,.09),Se(F,p.br||S,Dt,di,.052),F.a("ico",p.gu||b,di[0],di[1],di[2],.057,.057,.057),it&&p.ma&&p.ma(F,...di),!it&&p.ms&&p.ms(F,...di),it&&E==="tel"&&F.box("#111",di[0]-.02,di[1]-.06,di[2],.03,.15,.07)});let Jt=[0,se+.47,0];E==="pia"?J(Jt,[1,0,0],1,.3,.12):E==="giu"?J(Jt,[1,0,0],1,.5,.06):J(Jt,[0,1,0],1,.07,.5),F.a("cyl",b,0,se+.47,0,.055,.1,.055),F.a("sph",b,0,se+.63,.005,.135,.15,.135);for(let We of[-.05,.05])F.box("#1d1d22",We,se+.625,.127,.03,.036,.02);if(p.e)F.a("sph",p.e,0,se+.69,0,.165,.12,.165),F.a("cyl",p.e,0,se+.665,.02,.19,.025,.2);else if(p.b)F.a("cyl",p.b,0,se+.755,-.01,.165,.07,.165),p.bf&&F.a("cyl",p.bf,0,se+.725,-.01,.158,.035,.158),F.box("#111",0,se+.7,.15,.2,.02,.12);else{let We=p.h||Xe(Ee);F.a("sph",We,0,se+.69,-.025,.148,.115,.145),p.lu&&F.a("sph",We,0,se+.58,-.08,.13,.17,.08),p.cu&&F.box("#fff",0,se+.76,-.01,.24,.14,.24)}p.cf&&(F.a("cyl","#222",0,se+.65,0,.155,.03,.05),F.box("#222",.1,se+.56,.12,.03,.03,.1)),J(),p.cas&&F.box(p.cas,0,se+.12,.36,.4,.26,.26),p.z&&F.a("box",p.z,0,se+.24,-.17,.24,.32,.14),F.J=null,F.rigido=0,i.out()},Di=function(i,r,c,l=.2){for(let f of r)for(let p of[-1,1])i.a("cyl","#1b1c1f",f,l,p*c,l,.16,l,d/2),i.a("cyl","#b9bec5",f,l,p*(c+.07),l*.5,.04,l*.5,d/2)},zi=function(i,r,c,l,f,p){i.in(r,c,l,f),i.box(p,0,.16,0,1.75,.36,.84),i.box(p,-.08,.5,0,1,.32,.74),i.box("#27323f",-.08,.53,0,1.03,.25,.66),i.box("#27323f",-.08,.53,0,.84,.25,.76),i.box(p,-.08,.77,0,.94,.05,.72),i.box("#fff6cf",.86,.3,.27,.05,.12,.18),i.box("#fff6cf",.86,.3,-.27,.05,.12,.18),i.box("#c22",-.86,.3,.27,.05,.12,.18),i.box("#c22",-.86,.3,-.27,.05,.12,.18),Di(i,[-.53,.55],.38),i.out()},da=function(i,r,c,l){i.box(r,-.2,.22,0,2.1,1.12,1),i.box(r,1.02,.22,0,.5,.58,.98),i.a("box",r,.92,.98,0,.44,.62,.94,0,0,-.5),i.a("box","#26313e",1.02,.99,0,.36,.44,.84,0,0,-.5),i.box("#26313e",.62,.8,0,.42,.36,1.02),i.box(c,-.2,.52,0,2.12,.2,1.02),l&&(i.box(l,-.5,.82,.51,.36,.12,.03),i.box(l,-.5,.7,.51,.12,.36,.03),i.box(l,-.5,.82,-.51,.36,.12,.03),i.box(l,-.5,.7,-.51,.12,.36,.03)),i.box("#2a6bff",.45,1.34,.24,.2,.13,.3),i.box("#2a6bff",.45,1.34,-.24,.2,.13,.3),i.box("#fff6cf",1.27,.45,.3,.04,.14,.2),i.box("#fff6cf",1.27,.45,-.3,.04,.14,.2),Di(i,[-.75,.85],.46,.24)},zs=function(i,r){i.box("#24272c",0,.3,0,3.3,.16,.9),i.box(r,1.25,.36,0,.9,1.1,1.08),i.box("#26313e",1.55,.88,0,.34,.42,.98),i.box("#26313e",1.3,.88,0,.5,.4,1.1),i.box("#fff6cf",1.71,.5,.34,.04,.14,.2),i.box("#fff6cf",1.71,.5,-.34,.04,.14,.2),i.box("#2a6bff",1.2,1.46,0,.22,.13,.8),Di(i,[-1.05,-.55,1.15],.48,.27)},Nn=function(i){let r=new Ke;return i(r),{g:r.geo(),l:[]}},Qe=function(i,r,c,l=0,f=0){let p=new mt(i,r);return p.rotation.x=-d/2,p.position.set(l,c,f),p.receiveShadow=!0,X.add(p),p},Xm=function(i,r){let c=Ge&&Ge.id==="treno",l=c?Vn.n:0;c?l&&(Vn.q=U?1:_(Vn.q+r/Hm[l-1])):(Vn.n=Vn.q=0,Io=-1);let f=Vn.q,p=J=>(J=_(J),J*J*(3-2*J)),v=c?38:g(22,44,.5+.5*n(i*.12)),b=-1,S=l===1;S&&(v=f<.5?g(54,36,1-(1-_(f/.14))**2):g(36,24.9,p((f-.52)/.2)),b=f<.32?20.6:f<.5?g(20.6,33.05,p((f-.32)/.17)):v-2.95),ur.visible=S&&f>.3||!c,ur.position.set(S?b:20.9,5.05,9),ur.visible=S&&f>.3,sd.visible=S;for(let J of km){let Z=_((f-.76-J.i*.015)/.13);St(J,g(J.a,J.c,Z),5.02,g(9.9,J.z,Z),r,J.i%2?-.4:.5),J.g.visible=S&&f>.76+J.i*.015}let A=l===2;{let J=A?p((f-.2)/.1):0,Z=A&&f>.455&&f<.84;if(us[0].rotation.z=g(-1.4,0,J),us[1].rotation.z=g(1.4,0,J),Z){let $e=_((f-.455)/.04);us[1].rotation.order="YXZ",us[1].rotation.set(0,$e*1.4,$e*.44),us[1].position.set(kn+1.2,5.35-$e*.12,10.62)}else us[1].position.set(kn+1.2,5.35,10.62),us[1].rotation.x=us[1].rotation.y=0;if(td.color.set(A&&f>.17&&(U||n(i*7)>-.3)?"#ff1030":"#5a0008"),ks.visible=A,xa.visible=A&&f<.5,A){let $e=f<.4?g(1.2,9.05,p(f/.15)):g(9.05,13.7,p((f-.42)/.12)),It=_((f-.56)/.08);if(od(ks,$e),It>0){let[it,ni]=Mi([[kn,13.7],[51.3,14.2],[48.6,14.2]],It),Dt=ks.position,di=it-Dt.x,Mr=ni-Dt.z;ks.position.set(it,3.78,ni),ks.rotation.set(0,g(-d/2,-d,w(0,.45,It)),0)}let Jt=f<.3?g(4.6,12.1,p((f+.06)/.13)):12.1,We=_((f-.3)/.1);if(od(xa,Jt),We>0){let[it,ni]=Mi([[kn,12.1],[kn,13.9],[51.3,14.2],[45.5,14.2]],We);xa.position.set(it,We<.25?ls(ni):3.78,ni),xa.rotation.set(0,g(-d/2,-d,w(.15,.45,We)),0)}v=f<.52?g(12,20,_(f/.52)):g(20,41.2,1-(1-_((f-.52)/.18))**2)+11*_((f-.87)/.13)**2,f<.5&&(v=-60)}let oe=_((f-.68)/.06),se=g(48.6,49.6,oe),_e=g(14.7,12.7,oe);St(nd,se,3.78,_e,r,.6),nd.g.visible=A&&f>.68&&oe<1,wo.visible=A&&oe>=1,wo.position.set(49.6,3.78,12.7),wo.rotation.y=.7}for(let J of Ym){let Z=_((f-.71)/.08),[oe,se]=Mi(J.P,Z);St(J.w,oe,se>13.4?3.78:ls(se),se,r,J.r),J.w.g.visible=A&&Z>0&&Z<1,J.l.visible=A&&Z>=1,J.l.position.set(oe,ls(se),se),J.l.rotation.y=J.r}let E=l===3,F=E?p((f-.03)/.08):0,Y=E?p((f-.7)/.07):0;Co.rotation.x=-F*.93+(E&&f<.05||!E?n(i*2.1)*.02:0),Ro.position.set(0,g(2.35,4.3,Y)+n(Y*d)*.5,g(0,-2.7,Y)),Ro.rotation.x=-.66*F+Y*.1,Ro.rotation.z=Y*.5,Co.visible=!0,E&&(v=f<.8?g(17,34.4,1-(1-_((f-.1)/.2))**2):g(34.4,43.5,((f-.8)/.2)**2)),E&&f<.1&&(v=-60);for(let J of ad){let Z=_((f-.34-J.i*.015)/.12),oe=_((f-.77)/.1),se=oe>0?1-oe*(J.i===2?.55:.62):Z,[_e,$e]=Mi(J.P,se),It=$e>12.5?3.76:$e<10.7?5.05:g(5.05,3.76,($e-10.7)/1.8);St(J.w,_e,It,$e,r);let Jt=Z>=1&&oe<=0;J.w.g.visible=E&&Z>0&&!Jt,J.l.visible=E&&Jt,J.l.position.set(_e,It,$e),J.l.rotation.y=J.i===2?-1.9:J.i?d/2+.3:-d/2-.3}if(rd.o.visible=E,E&&rd.step(r,f>.48&&f<.7?1:0),Tu.position.x=v,Tu.visible=v>-30,c&&l){let J=Wm[l-1],Z=J.filter(oe=>f>=oe).length;if(Z!==Io){Io=Z;let oe=s("faseV");if(oe&&(oe.textContent=Gm[l-1][Z]),!rn.size){let se=l===1&&Z===4?{x:25.2,y:5.5,z:10.7,r:9.5,t:1.1,p:.92}:l===1&&Z===3?{x:29,y:5.5,z:10,r:16,t:.1,p:1.02}:qm[l-1][0];Object.assign(qe,se),qe.r=se.r*ps(Ge)}}}},r1=function(i,r){let c=Ge===ut[7],l=Xi.q=c?_(Xi.q+(Xi.go?r*.036:-Xi.q)):0;c||(Xi.go=0),U&&Xi.go&&(Xi.q=1);let f=e1,p=_(l/.2),v=p*p*(3-2*p);Qm.visible=l<=0,md.visible=l>0,Po.visible=l>.13;{let S=w(.13,.2,l);Po.scale.y=1,Po.position.y=-.6*(1-S)}Ru.o.visible=c&&l>0,Ru.o.visible&&Ru.step(r,l<.2?1:0),jm.forEach((S,A)=>{let E=_((l-S.d*.12)/.17),F=E*E*(3-2*E),[Y,J]=Cu(F*.92),Z=w(.7,1,F),oe=g(Y+S.o*2.2*(.5+.5*F),S.f[0],Z),se=g(J-S.d*3*(1-F),S.f[1],Z);ve.position.set(oe,be(oe,se)+.05+o(n(F*14+S.r))*.5*n(F*d),se),ve.rotation.set(F*S.r*3,S.r,F*S.r*2);{let _e=l>0?S.s*w(0,.05,E+.001):1e-4,$e=1+.5*Z;ve.scale.set(_e*$e,_e*g(1.15,.5,Z),_e*$e)}ve.updateMatrix(),Gs.setMatrixAt(A,ve.matrix)}),Gs.instanceMatrix.needsUpdate=!0,Gs.visible=l>0;{let S=i*.12%1,A=_((l-.02)/.09),E=-8.4+n(i*.25)*.9,F=-36.2;St(Uo[0],g(E,-10.2,A),f(g(E,-10.2,A),g(F,-33,A)),g(F,-33,A),r,.4),Uo[0].g.visible=c&&l<.1;let Y=g(E+1.6,-3.9,A),J=g(F-.3,-34.6,A);St(Uo[1],Y,f(Y,J),J,r,-1.3),Uo[1].g.visible=c&&l<.13,Fo.visible=c&&l>=.13,Fo.position.set(-3.9,f(-3.9,-34.6),-34.6),Fo.rotation.y=-1.1}for(let S of s1){let A=l<.22?0:l<.36?1:l<.66?2:l<.88?3:4,E,F,Y=0,J=_((l-.22)/.13),Z=.5-.5*a(_((l-.38)/.27)*d*3),oe=_((l-.66)/.05);l<.36?([E,F]=Mi([S.a,[-9.4,-28],S.b],J),J>=1&&(Y="cerca")):l<.66?(E=g(S.b[0],S.c[0],Z),F=g(S.b[1],S.c[1],Z),Y=(i*.5+S.ry)%2<1.4?"cerca":0):(E=g(S.c[0],S.d[0],oe),F=g(S.c[1],S.d[1],oe),Y=oe<1?0:l<.88?"scava":"fine"),Y==="cerca"&&l>=.36?(E=S.fx===void 0?E:S.fx,F=S.fz===void 0?F:S.fz):(S.fx=E,S.fz=F),St(S.w,E,f(E,F),F,r,Y==="cerca"?d:void 0),S.w.g.visible=c&&A>0&&!Y;for(let se in S.P){let _e=S.P[se];_e.visible=c&&A>0&&Y===se,_e.visible&&(_e.position.set(E,f(E,F),F),_e.rotation.y=se==="cerca"?d:Math.atan2(Lo[0]-E,Lo[1]-F))}}{let S=_((l-.21)/.12),A=_((l-.35)/.29),E=A*d*7,F,Y;if(l<.35)[F,Y]=Mi([[-8.2,-24.2],[-9.2,-28],[-10,-29.6]],S);else{let J=w(.8,1,A);if(F=g(-10.4+n(E)*2.1,Lo[0]+.95,J),Y=g(-29.6-A*3.2+a(E*1.7)*.4,Lo[1]+.25,J),l>.66){let Z=w(.66,.7,l);F=g(F,-12.4,Z),Y=g(Y,-30,Z)}}St(xd,F,f(F,Y)+(l>.6&&l<.66?o(n(i*9))*.12:0),Y,r,l>.6&&l<.68?-2.2:1.9),xd.g.visible=c&&l>.22}{let S=_((l-.68)/.12),[A,E]=Mi([[-8,-24.6],[-9,-28],[-9.6,-29.3]],S);Do.visible=c&&l>.68,Do.position.set(A,f(A,E)+.02,E),Do.rotation.y=.4,No.visible=c&&l>.88,No.position.set(A,f(A,E)+.12,E),No.rotation.y=.4}let b=l<=0?0:l<.2?1:l<.36?2:l<.6?3:l<.86?4:5;if(c&&b!==fr){fr=b;let S=s("faseV");S&&(Xi.go||b)&&(S.textContent=a1[b]),b===3&&!rn.size&&Object.assign(qe,{x:-10.6,y:10,z:-31.2,r:10*ps(ut[7]),t:-.05,p:1})}c||(fr=-1)},g1=function(i,r){let c=!Ge||Ge===ut[11];for(let S of[d1,p1,m1])S.o.visible=Ge===ut[11],S.o.visible&&S.step(r,1);if(!c)return;Ed(Sd,Ad,Gi,i+2,h1);let l=0;if(r){let S=Pd[Du],A=(S[0]-Oo+Ws)%Ws;hr>0?(hr-=r,hr<=0&&(Du=(Du+1)%Pd.length)):A<Ld*r*1.5?hr=S[1]:Oo=(Oo+Ld*r)%Ws}let f=Oo/Ws,p=Lu.getPointAt(f),v=Lu.getTangentAt(f);Id.position.set(p.x,be(p.x,p.z)+.04,p.z),Id.rotation.y=Math.atan2(-v.z,v.x);let b=m(p.x+23.1,p.z-41.4);l=b<2.6&&!(hr>1.2&&b<2.6)?1:0,Pu.rotation.z=g(Pu.rotation.z,l*1.35,r?u(1,r*4):1)},D1=function(i,r,c,l){let f=v=>Ge===ut[v],p=(v,b)=>{v.visible=b};{let v=c(12);v1.parent.scale.y=.45+.55*v;let b=2.2+v*1.1+n(r*1.5)*.06;zo.scale.setScalar(b),zo.visible=!Ge||f(12);for(let S of x1){let A=_((v-.15-S.k)/.6),E=A?0:1,F=r*.7+S.k*50;St(S,g(S.a,S.c,A)+E*n(F)*.8,3.74,g(S.b,S.d,A)+E*a(F)*.5,i,-.5)}}Dd.o.visible=f(13),f(13)&&Dd.step(i,mi.some(v=>v.alt.riempi&&v.alt.riempi.visible)?1:0);{let v=l(c(13));va.position.y=g(3.35,2.02,v),va.scale.setScalar(g(4.05,1.5,v))}{let v=l(c(14));Nd.rotation.y=g(1.45,0,v);let b=!Ge||f(14);p(jd.o,b),p(ep.o,b),p(Fd.o,f(14)),f(14)&&Fd.step(i,1);{let S=.5-.5*a(r*.45),[A,E]=Ud,F=Nu.g;F.position.set(g(A[0],E[0],S*.84),g(A[1],E[1],S*.84)-.02,g(A[2],E[2],S*.84)),F.rotation.y=Math.atan2(E[0]-A[0],E[2]-A[2])}b&&(jd.step(i,1),ep.step(i,1))}{let v=c(15),b=l(_(v/.28));for(let{g:S,q:A}of Od)S.rotation.y=A*b*1.9;zd.rotation.y=b*1.75,Vo.material.color.set(v>.93?"#00c853":n(r*8)>-.2?"#f0001c":"#5a0008");for(let S of y1){let A=_((v-S.k)/.68),[E,F]=Mi(S.P,A);St(S,E,Yi+.02,F,i,A>.5?.1:Math.PI-.3),S.tel&&(S.tel.visible=A>=1,S.g.visible=A<1)}p(Bd.o,f(15)),f(15)&&Bd.step(i,1)}{let v=f(16)?c(16):0,b=f(16);kd.forEach((S,A)=>{S.material.color.setScalar(b?v>.25+A*.2?.06:1:.32)}),M1.forEach((S,A)=>S.material.color.set(b&&v<.3+A*.3?"#ffe9a8":"#6f6a58")),Go.material.opacity=b?.2*_(v*2-1):0}{let v=c(17);for(let b of Vd){let S=_((v-b.k)/.36),A=_(S/.3),E=_((S-.3)/.7);St(b,g(-2,b.f[0],E),3.74,g(g(52,53.6,A),b.f[1],E),i,d*.9),b.g.visible=S>0}}p(Uu.o,f(18)||!Ge),p(Gd.o,f(18)),p(Hd.o,f(18)),f(18)&&(Gd.step(i,1),Hd.step(i,1)),Uu.o.visible&&Uu.step(i,f(18)?c(18)>.3?1:.05:.35);{let v=c(19),b=3.74,S=A=>w(0,1,A);{let A=_(v/.62),[E,F]=Mi([[-40.2,42.6],[-39,41.4],[-37.4,40.8],[-36.9,40.7],[-35.72,40.47],[-34.7,40.26]],A),Y=_((E+37.1)/1.35);St(S1,E,b+.38*Y,F,i,1.77);let J=_(v/.6),[Z,oe]=Mi([[-40.6,43.4],[-39,42.4],[-37.2,41.75],[-36.3,41.65]],J);St(T1,Z,b,oe,i,2.6)}Fu.rotation.set(0,.2,g(.24,-1.42,S((v-.74)/.14)));{let A=_((v-.12)/.4),E=_((v-.52)/.07),[F,Y]=Mi([[-38.4,44.4],[-36.6,46],[-34,46.1],[-33.1,45.6]],A);St(A1,g(F,-33.1,E),b+(E>0?g(0,.36,E)+n(E*d)*.45:0),g(Y,44.05,E),i,E>=1?.6:d);let J=_((v-.1)/.42),[Z,oe]=Mi([[-38.9,45],[-36.8,46.8],[-34.4,46.7]],J);St(w1,Z,b,oe,i,2.5)}{let A=_(v/.16),[E,F]=Mi([[-34.6,45.7],[-35.1,44.95],[-35.75,44.92]],A),Y=_((v-.24)/.05),J=.36*_((v-.3)/.14)+.64*_((v-.61)/.17),Z=_((v-.79)/.06);Wd.rotation.y=g(1.7,0,S((v-.16)/.05));let[oe,se]=Mi([[-35.9,45.5],[-34.6,45.9],[-32.3,45.2]],J);if(qo.visible=v<.29,qo.position.set(-35.55,b,45.55),qo.rotation.y=-2.7,Wo.g.visible=v>=.29,St(Wo,oe,b,se,i,d),v<.29)sn.position.set(-35.9,3.74,44.9),sn.rotation.y=0;else if(Z<=0){let _e=Wo.r;sn.position.set(oe+n(_e)*.38,b+.42,se+a(_e)*.38),sn.rotation.y=_e}else{let _e=Wo.r;sn.position.set(g(oe+n(_e)*.38,-32.35,Z),b+g(.42,.36,Z)+n(Z*d)*.1,g(se+a(_e)*.38,44.1,Z)),sn.rotation.y=d*.5+d*.5*0}v<.24?St(Ho,E,b+(A>.8?.05:0),F,i,-1.6):(Ho.g.position.set(sn.position.x,sn.position.y+.05,sn.position.z),Ho.g.rotation.y=sn.rotation.y+d/2,Ho.u.V.value=0)}}{let v=c(20),b=f(20),S=b?v:0;Xd.scale.setScalar(h(.001,l(_(S*2)))),Xd.visible=S>.01,Xo.rotation.z=U?0:S>.02&&S<.95?n(r*46)*.012:0,E1.forEach((A,E)=>{let F=(r*.45+E/3)%1;A.visible=S>.3,A.scale.setScalar(2+F*4),A.material.opacity=(1-F)*.55})}{let v=c(21);{let A=(r*1.83+.75)%1;A<tp&&f(21)&&i&&ti.battito(),tp=A}Zd.rotation.x=.075+.075*n(r*e*1.83);let b=u(1,v*1.8),S=h(0,(v-.5556)*2.25);St($d,g(g(-17.3,-18.4,b),-20.05,S),3.74,g(51.1,53.1,b),i,v>.5?-1.6:.6),$d.g.visible=v<1,zu.visible=v>=1}{let v=f(22)?c(22):0,b=v>0&&v<1;Kd.forEach((S,A)=>{let E=-44.6+A*.7,F=-19.4-A*1.35,Y=-48.4+(A-2)*.55-o(A-2)*.3,J=-26.9+(A-2)*-1.15,Z=(r*.09+A*.37)%1,oe=Z<.5?Z*2:2-Z*2;St(S,g(E-(b?0:oe*.8),Y,v),8.04,g(F-(b?0:oe*.7),J,v),i,-2.4)});{let S=v<=0?n(r*.5)*.9:0;St(C1,g(-46,-50,v)+S,8.04,g(-22.4,-27.8,v)+(v<=0?a(r*.5)*.5:0),i,-2.4)}Bu.position.set(g(-45,-50,v)+a(r*.5)*(1-v)*2.4,12.4+n(r*1.3)*.15,g(-24,-28.2,v)+n(r*.5)*(1-v)*2)}{let v=c(23),b=ut[23],S=b.d||0,A=_(v/.42),E=l(_((v-.46)/.54));or(R1,-24.6,7.06,-40+E*6.4,-d/2,S,.6,1),or(I1,-20.6+E*1.75,7.02,-39.5+E*4.6,-1.2,S,.6,1);for(let F of P1){let Y=_((A-F.i*.05)/.82);St(F,g(F.x,F.a,Y),7.02,g(F.z,F.c,Y),i,.3),F.g.visible=Y<1}L1.forEach((F,Y)=>{let J=(r*.4+Y/3)%1;F.visible=f(23)||!Ge,F.scale.setScalar(.3+J*2.4),F.material.opacity=(1-J)*.8,F.quaternion.copy(we.quaternion)})}f(14)?(fn.position.set(15.2,6.6,50),fn.color.set("#ff8a33"),fn.intensity=26+8*n(r*11)+5*n(r*17)):f(16)?(fn.position.set(41,4.9,42.6),fn.color.set("#ffe2a0"),fn.intensity=g(26,9,_(c(16)))):f(22)?(fn.position.set(-49,13,-26),fn.color.set("#dfeaff"),fn.intensity=30):fn.intensity=0},sp=function(){let i=Si/Ti;return i<.8?u(510,107/Math.tan(.279)/i*.92):u(365,h(258,258*(1.4/i)))},U1=function(){document.body.classList.toggle("lim",!!Xs&&innerWidth>1e3),s("bLim").setAttribute("aria-pressed",!!Xs)},Yo=function(){Si=innerWidth,Ti=innerHeight,Vu=Si<=1e3||Ti<=520?1:_(u(Si/1440,Ti/800),1,3)*(Xs?1.16:1),document.documentElement.style.setProperty("--z",Vu.toFixed(3)),U1(),Pe=ue(),ne.setPixelRatio(Pe),ne.setSize(Si,Ti,!1),we.aspect=Si/Ti,we.updateProjectionMatrix(),lt.value=Ti*Pe/(2*Math.tan(we.fov*d/360)),Ge||(qe.r=sp()*(ai&&!dr()?1.28:1))},ps=function(i){let r=s("scheda").getBoundingClientRect(),c=dr(),l=c?1:h(.35,1-(Si-r.left)/Si),f=c?h(.3,1-r.height/Ti):1;return u(2.6,h(1,.98/(Si/Ti*l),.8/f)*(i.id==="casa"?1.12:1))},ap=function(i){s("scheda").classList.toggle("compatta",i),s("leggi").setAttribute("aria-expanded",!i),s("leggi").textContent=i?"Cosa fare e cosa evitare":"Torna alla scena"},O1=function(){Hu();let i=1e9,r=null;Sf();for(let c of Bp){if(c.hidden)continue;let l=c.getBoundingClientRect(),f=m(l.left+22-Si/2,l.top+22-Ti/2);f<i&&(i=f,r=c)}r&&(r.classList.add("guida"),r.focus({preventScroll:!0}))},Ni=function(i,r=1){if(i&&(Hu(),Wu()),qu(),ec(),i!==Ge&&ti.volo(),Ge=i,ti.ambiente(i&&i.id),document.body.classList.toggle("aperta",!!i),s("scheda").hidden=!i||!!ai,s("spilli").hidden=!!i,bu.forEach(S=>S.e.hidden=!0),!i){Object.assign(qe,{x:0,y:1,z:0,r:sp()*(ai&&!dr()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,"",location.pathname+location.search)}catch(S){}r&&s("scena").focus({preventScroll:!0});return}let[c,l]=i.p,[f,p,v]=i.cam;for(qe.x=c,qe.z=l,qe.y=be(c,l)+1.7,i.tg&&([qe.x,qe.y,qe.z]=i.tg),i.id==="coc"&&(qe.y=7.9,qe.z=-2.9),i.id==="allerta"&&(qe.y=8),i.id==="terremoto"&&(qe.y=7.8,qe.z=-9),i.id==="temporale"&&(qe.y=7.6),i.id==="incendio"&&(qe.y=10),i.id==="frana"&&(qe.y=7.5),i.id==="casa"&&(qe.x=9.4,qe.z=22,qe.y=6.3),i.id==="alluvione"&&(qe.x=29.5,qe.z=10,qe.y=3.4),qe.t=p,qe.p=v,ap(!0);Rt.t-qe.t>d;)Rt.t-=e;for(;qe.t-Rt.t>d;)Rt.t+=e;s("tit").textContent=i.t,s("intro").textContent=i.i,s("si").innerHTML=W(i.si),s("no").innerHTML=W(i.no),s("casi").innerHTML=i.c.map(S=>`<details><summary>${S[0]}</summary><ul>${W(S[1])}</ul></details>`).join(""),s("link").innerHTML=`<a href="${F1(i.l[0])}">${i.l[1]}</a>`,s("fonti").innerHTML=(uy[i.id]||[]).map(S=>`<li><a href="${/^https/.test(S[1])?S[1]:Fm+S[1]}">${S[0]}</a></li>`).join(""),s("conta").textContent=`${i.k} di ${ut.length}`,s("corpo").scrollTop=0,k1(i);{let S=document.createElement("div");S.id="viag",S.hidden=!0,S.innerHTML='<span role="status"></span><button type="button">Salta il tragitto</button>',s("azione").append(S)}let b=og(i);qe.r=f*ps(i),i.q=0,i.go=0,i.d=0,b&&!Mn[i.id]&&(Ai[i.id].prima?setTimeout(()=>{Ge===i&&Ze.id===i.id&&!Ze.s&&ff(()=>{Ge===i&&!i.toc&&mr(i,1)})},1700):setTimeout(()=>{Ge===i&&Ze.id===i.id&&ff()},i.id==="treno"?6500:4600)),Mn[i.id]?setTimeout(()=>{Ge===i&&!i.toc&&rp(i)},U?0:1300):i.range?(i.go=.75,s("acqua").value=75):b&&Ai[i.id].prima||(i.id==="treno"?setTimeout(()=>{Ge===i&&!i.toc&&!U&&s("azione").querySelector("button").click()},1500):i.on&&i.id!=="incendio"&&setTimeout(()=>{Ge===i&&!i.toc&&mr(i,1)},U?0:1500)),i.toc=0;try{history.replaceState(0,"","#"+i.h)}catch(S){}r&&s("tit").focus({preventScroll:!0})},pr=function(i){let[r,c]=i.p,[l,f,p]=i.cam;Object.assign(qe,{x:r,z:c,y:be(r,c)+1.7,r:l*ps(i),t:f,p}),i.tg&&([qe.x,qe.y,qe.z]=i.tg)},k1=function(i){let r=s("azione");if(i.id==="allerta"){r.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${z1.map((l,f)=>`<button type="button" data-l="${f}" style="background:${["#1fa34a","#ffd21f","#ff9c2b","#c8161f"][f]};color:${f===3?"#fff":"#111"}">${l}</button>`).join("")}</div><p id="esito" role="status"></p>`;let c=l=>{So=l,s("esito").textContent=B1[l],r.querySelectorAll("button").forEach((f,p)=>f.setAttribute("aria-pressed",p===l))};r.onclick=l=>{let f=l.target.closest("button");f&&c(+f.dataset.l)},c(So)}else if(i.range)r.onclick=null,r.innerHTML=`<label for="acqua">${i.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`,s("acqua").oninput=c=>{i.go=c.target.value/100,U&&(i.q=i.go)};else if(i.id==="treno")r.innerHTML=`<div class="tre" role="group" aria-label="Scene">${["Treno fermo","Auto sui binari","Albero sui binari"].map((c,l)=>`<button type="button" data-n="${l+1}">${c}</button>`).join("")}</div><p id="faseV" role="status"></p>`,r.onclick=c=>{let l=c.target.closest("button");l&&(Vn.n=+l.dataset.n,Vn.q=0,Io=-1,i.toc=1,r.querySelectorAll("button").forEach(f=>f.setAttribute("aria-pressed",f===l)),ti.attiva("treno",Vn.n))};else if(i.id==="neve"||i.id==="ricovero"){let c=i.id==="ricovero";r.innerHTML=`<button type="button">${i.on}</button><button type="button" id="due">${c?"Entra nel campo":"Fai scendere la valanga"}</button><p id="faseV" role="status"></p>`;let l=-1;r.onclick=f=>{let p=f.target.closest("button");if(p){if(p.id!=="due"){i.toc=1,mr(i,i.go?0:1),c||(Xi.go=Xi.q=0,fr=0,s("faseV").textContent="",s("due").textContent="Fai scendere la valanga",pr(i));return}if(c){l=(l+1)%(Zo.length+1);let v=Zo[l];v?Object.assign(qe,{x:v[2],y:v[3],z:v[4],r:v[5]*ps(i),t:v[6],p:v[7]}):(l=-1,pr(i)),p.textContent=v?Zo[l+1]?"Avanti: "+Zo[l+1][0]:"Torna a tutto il campo":"Entra nel campo",s("faseV").innerHTML=v?`<b>${v[0]}.</b> ${v[1]}`:""}else{let v=Xi.go?0:1;Xi.go=v,Xi.q=0,fr=-1,p.textContent=v?"Rimetti la neve sulla montagna":"Fai scendere la valanga",v?(Object.assign(qe,{x:-9,y:11.6,z:-33.2,r:16.5*ps(i),t:-.1,p:1.12}),ti.attiva("frana",1)):(s("faseV").textContent="",pr(i))}}}}else Mn[i.id]?(r.innerHTML=`<button type="button">${i.on}</button><p id="faseV" role="status"></p>`,r.onclick=c=>{c.target.closest("#viag")||!c.target.closest("button")||(i.toc=1,rp(i))}):(r.innerHTML=`<button type="button">${i.on}</button>`,r.onclick=c=>{c.target.closest("button")&&(i.toc=1,mr(i,i.go?0:1))})},rp=function(i){let r=Mn[i.id],c=s("azione").querySelector("button");if(Ze.s===1){Ze.dopo=0,tc();return}r.fatto=0,lg(i.id),Ze.id&&(r.viaggio=Ze.s===2?1:0),pr(i),c.textContent="Ricomincia",ti.attiva(i.id,1)},mr=function(i,r){i.go=r,ti.attiva(i.id,r);let c=s("azione").querySelector("button");c&&(c.textContent=r?i.off:i.on),i.id==="incendio"&&(zt=r?-1:1),(U||Hn)&&(i.q=r)},qu=function(){Ys.pause(),ti.voce(0),clearTimeout(xr),s("ascolta").textContent="Ascolta"},cp=function(){let i=Ge;if(!i)return;let r="voci/"+i.h+".mp3";Ys.src.endsWith(r)||(Ys.src=r),Ys.currentTime=0,s("ascolta").textContent="Ferma",ti.voce(1),Ys.play().catch(()=>{ti.voce(0),s("ascolta").textContent="Ascolta",ms&&(xr=setTimeout(Xu,11e3))})},Xu=function(){if(!ms)return;let i=P(),r=i.indexOf(Ge);if(r===i.length-1){an(),Ni(null);return}Ni(i[r+1]),xr=setTimeout(cp,1300)},an=function(){ms=0,clearTimeout(xr),s("bTour").setAttribute("aria-pressed",!1),s("bTour").textContent=op},Ju=function(i,r){s("gTit").textContent=i,s("gPunti").textContent=r||"",s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0})},$u=function(){Hu(),Wu(),ba(),an(),ai={menu:1},Ni(null,0),document.body.classList.add("gioca"),s("gioco").hidden=!1,H1(),Ju("Come vuoi giocare?")},H1=function(){let i=(r,c,l)=>`<div class="scelta" role="group" aria-label="${r}"><b>${r}</b><div>${l.map(([f,p])=>`<button type="button" data-c="${c}" data-v="${f}" aria-pressed="${ya[c]===f}">${p}</button>`).join("")}</div></div>`;s("gCorpo").innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><button type="button" class="largo" id="gApri">Gioca a squadre</button><div id="gOpz" hidden>${i("Squadre","s",[[2,"2"],[3,"3"],[4,"4"]])}${i("Domande per squadra","d",[[3,"3"],[4,"4"],[6,"6"]])}${i("Tempo per rispondere","t",[[0,"Libero"],[30,"30 s"],[60,"60 s"]])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p></div>`,s("gPiede").innerHTML='<button type="button" class="via" id="gSquadre" hidden>Inizia la sfida</button>'},$o=function(){ba(),ai=null,document.body.classList.remove("gioca"),s("gioco").hidden=!0,Ni(null)},Ku=function(){let i=ai;if(!i||!i.sq||i.finita)return $o();i.chiede||(i.chiede=[...s("gPiede").childNodes],i.sosp=1,s("gPiede").innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>',s("gResta").focus({preventScroll:!0}))},W1=function(){let i=ai,r=s("gPiede");r.textContent="",i.chiede.forEach(c=>r.appendChild(c)),i.chiede=null,i.sosp=0},fp=function(){let i=ai,r=i.l[i.i];i.ruba=0,i.fatta=0,i.no=0,i.chi=i.sq?i.i%i.sq.length:0,Ni(null,0),s("gCorpo").innerHTML=`${i.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${Zs(i.chi)}</p>`:""}${i.i?"":'<p class="come">Leggi e tocca la risposta giusta.</p>'}<p class="sit">${r[1]}</p><div class="risp">${up([2,3,4]).map(c=>`<button type="button" data-k="${c}">${r[c]}</button>`).join("")}</div><div id="gEsito" role="status"></div>`,s("gPiede").innerHTML="",i.sq&&Qu(),Ju(`Missione ${i.i+1} di ${i.l.length}`,i.sq?"":`Punti: ${i.p}`),i.t&&hp()},hp=function(){let i=ai;ba();let r=i.ruba?Math.ceil(i.t/2):i.t;s("gPunti").textContent=r+" s",s("gPiede").innerHTML='<button type="button" id="gStop">Ferma il tempo</button>',Zu=setInterval(()=>{ai!==i||i.sosp||document.hidden||(r--,s("gPunti").textContent=r+" s",r>0&&r<=5&&ti.tempo(),r<=0&&(ba(),dp(0)))},1e3)},dp=function(i){let r=ai,c=r.l[r.i],l=i===2,f=ut.find(S=>S.id===c[0]);if(r.fatta||r.sosp)return;ba(),r.sq&&(s("gPunti").textContent="");let p=[...s("gCorpo").querySelectorAll(".risp button")],v=(S,A,E)=>{S.disabled=!0,S.className=A,S.append(E)};if(r.sq&&!l&&!r.ruba){ti.sbagliato(),r.ruba=1,r.no=i;let S=p.find(E=>+E.dataset.k===i);S&&v(S,"ko"," ✗");let A=r.chi;r.chi=(r.chi+1)%r.sq.length,Qu(),s("gTurno").innerHTML=`${i?"Risposta sbagliata":"Tempo scaduto"} per la squadra ${Zs(A)}. La squadra ${Zs(r.chi)} può rubare 1 punto.`,s("gPiede").innerHTML="",r.t&&hp(),s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0});return}r.fatta=1,l?ti.giusto():ti.sbagliato();let b=0;l?r.sq?(b=r.ruba?1:2,r.sq[r.chi]+=b):r.p++:r.e.push(f);for(let S of p){let A=+S.dataset.k;A===2?v(S,"ok"," ✓"):A===i?v(S,"ko"," ✗"):S.disabled=!0}s("gEsito").innerHTML=`<p><b>${l?"Risposta giusta.":i?"Risposta sbagliata.":"Tempo scaduto."}</b> ${c[5]}</p>`,r.sq?(s("gTurno").innerHTML=l?`${b===1?"1 punto rubato dalla":"2 punti alla"} squadra ${Zs(r.chi)}`:"Nessun punto per questa missione",Qu()):s("gPunti").textContent=`Punti: ${r.p}`,s("gPiede").innerHTML=`<button type="button" class="via" id="gAvanti">${r.i<r.l.length-1?r.sq?`Avanti: squadra ${gs[(r.i+1)%r.sq.length][0]}`:"Prossima missione":"Guarda il risultato"}</button>`,Ni(f,0),s("gAvanti").focus({preventScroll:!0}),s("gEsito").scrollIntoView({block:"nearest"})},X1=function(){let i=ai,r=i.l.length;i.finita=1,Ni(null,0),ti.fine();let c;if(i.sq){let l=h(...i.sq),f=i.sq.map((v,b)=>[v,b]).sort((v,b)=>b[0]-v[0]),p=f.filter(v=>v[0]===l);c=`<p class="vince">${l===0?"Nessun punto: ripassate e riprovate":p.length>1?`Parità fra ${p.map(v=>Zs(v[1])).join(" ")}`:`Vince la squadra ${Zs(p[0][1])}`}</p><ol class="clas">${f.map(([v,b])=>`<li>${Zs(b)}<i><u style="width:${l?v/l*100:0}%;background:${gs[b][1]}"></u></i><b>${G1(v)}</b></li>`).join("")}</ol>`}else c=`<p class="tot"><b>${i.p}</b> su ${r}</p><p>${i.p===r?"Tutte giuste. Ora spiega queste regole a chi vive con te: anche questo è aiutare il prossimo.":i.p>=7?"Bene: conosci già molte regole importanti.":"Riguarda le schede e riprova: serve a essere pronti davvero."}</p>`;s("gCorpo").innerHTML=c+q1(i.e),s("gPiede").innerHTML=`<button type="button" class="via" id="gAncora">${i.sq?"Rivincita":"Gioca ancora"}</button><button type="button" id="gFine">Torna al menu</button>`,Ju(i.sq?"Sfida finita":"Partita finita")},gp=function(i,r){let c=Rt.r*.0011;qe.x=_(qe.x-(a(Rt.t)*i+n(Rt.t)*r)*c,-88,88),qe.z=_(qe.z-(-n(Rt.t)*i+a(Rt.t)*r)*c,-88,88)},Y1=function(i){if(ai)return;let r=130,c=null;for(let l of P()){K.set(l.p[0],be(...l.p)+1.5,l.p[1]).project(we);let f=m((K.x+1)*Si/2-i.clientX,(1-K.y)*Ti/2-i.clientY);f<r&&(r=f,c=l)}c&&(an(),Ni(c,0))},ec=function(){Ze.id&&(uf(Ze.id,!0),Ai[Ze.id].m.forEach((r,c)=>{let l=lf[Ze.id+c];l&&(l.g.visible=!1,l.e.forEach(f=>f.g.visible=f.f.visible=!1))})),Ze.id=0,Ze.s=0;let i=s("viag");i&&(i.hidden=!0)},og=function(i){return ec(),!Ai[i.id]||U||ai||ms?!1:(Ze.id=i.id,Ze.s=0,uf(i.id,!1),!0)},ff=function(i){let r=Ze.id;if(!r||Ze.s)return;let c=Ai[r].m.map((f,p)=>{let v=Ap(r,p,f);return v.g.visible=!0,v.e.forEach(b=>b.g.visible=b.f.visible=!1),v});Ze.f=c,Ze.s=1,Ze.t=0,Ze.dopo=i,Ze.v=h(12,h(...c.map(f=>f.L))/8.5),Ze.k=0;let l=s("viag");l&&(l.hidden=!1,l.firstChild.textContent="Partono: "+[...new Set(Ai[r].m.map(f=>ng[f[0]]))].join(", ")+"."),ti.attiva("112",1)},cg=function(i){if(Ze.id){if(!Ge||Ge.id!==Ze.id)return ec();if(Ze.s===1){Ze.t+=i;let r=1;Ze.f.forEach((c,l)=>{let f=_((Ze.t-1.1-l*.55)*Ze.v/c.L),p=Ai[Ze.id].m[l];f<1&&(r=0);let[v,b,S]=Wn(c.g,c.P,f,void 0,i,p[3]);if(l===Ze.k&&!rn.size){let A=c.g.rotation.y,E=Math.atan2(-a(A),n(A)),F=u(1,i*(Ze.t<1.2?5:9));qe.x=v,qe.y=b+.8,qe.z=S,qe.r=20*(dr()?1.2:1),qe.p=.76,qe.t=Ki(qe.t,E,u(1,i*1.6)),Rt.x=g(Rt.x,v,F),Rt.y=g(Rt.y,b+.8,F),Rt.z=g(Rt.z,S,F)}}),r&&tc()}Ze.s===2&&(Ze.a+=i,Ze.f.forEach((r,c)=>{let l=Ai[Ze.id].m[c],f=l[3];r.e.forEach((p,v)=>{let b=_((Ze.a-v*.4)/1.6),S=v?-1.1:.2,A=v?1.5:1.35,E=S*b,F=.6+(A-.6)*b,Y=l[1]+a(f)*E+n(f)*F,J=l[2]-n(f)*E+a(f)*F;St(p,Y,be(Y,J)+.02,J,i,f),p.g.visible=b<1,p.f.visible=b>=1,p.f.position.set(Y,be(Y,J)+.02,J),p.f.rotation.y=f+(v?.5:-.2)})}))}},ug=function(i,r){for(let c in Mn){let l=Mn[c];if(!(!!Ge&&Ge.id===c)){if(l.n=l.q=0,l.k=-1,!l.sporco)continue;l.sporco=0,l.f(0,i,0,0,0);continue}if(l.sporco=1,l.n){let p=Ze.s===1&&Ze.id===c;U?l.q=1:p||(l.q=_(l.q+r/l.dur),!l.viaggio&&l.arr&&l.q>=l.arr&&(l.viaggio=1,Ze.id===c&&!Ze.s&&ff()));let v=l.S.filter(b=>l.q>=b).length;if(v!==l.k){l.k=v;let b=s("faseV");b&&(b.textContent=l.T[v]||"");let S=l.cam&&l.cam[v];S&&!rn.size&&Ze.s!==1&&Object.assign(qe,S,{r:S.r*ps(Ge)})}if(l.q>=1&&!l.fatto){l.fatto=1;let b=s("azione").querySelector("button");b&&(b.textContent=Ge.off)}}l.f(l.q,i,r,1,l.n)}},Bg=function(i,r){{let c=of.attributes.position;for(let l=0;l<c.count;l++){let f=c.getX(l);c.setZ(l,n(f*5-i*4.2)*.085*f)}c.needsUpdate=!0}cg(r),ug(i,r)},cc=function(i){_a+=i;let r=_a;Ft.t.value=r;for(let b of ut){let S=b===Ge?1:0;!S&&b.go>0&&b.id!=="incendio"&&(b.go=0),b.a=g(b.a,S,1-y(-i*2.2)),U&&(b.a=S);let A={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.13,112:.16,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,"incendio-casa":.8,gas:.15,blackout:.5,scuola:.13,sostanze:.5,animali:.085,"it-alert":.5,defibrillatore:.3,dispersi:.2,sede:.15}[b.id]||1;if(Z1[b.id]){let E=b.go>=b.q?0:1,F=b.d||0;if(U)b.d=0;else if(F!==E){let Y=F+i*.75;E&&F<1&&Y>=1?Y=1:Y>=2&&(Y=E?Y-2:0),b.d=Y;continue}b.q+=_(b.go-b.q,-i*A,i*A)}else{let E={attesa:1,scuola:1,animali:1,defibrillatore:1,dispersi:1,calore:1,frana:1,gas:1,temporale:1}[b.id]?1.15:2;b.q+=_(b.go-b.q,-i*A*(b.go<b.q?E:1),i*A)}}qh.color.set(U||n(r*9)>0?"#3f7bff":"#dbe6ff"),Fn(r,i),g1(r,i),r1(r,i),Xm(r,Ze.s===1?0:i),Bg(r,i);let c=b=>ut[b].q,l=b=>ut[b].a,f=b=>b*b*b*(b*(6*b-15)+10);zm.forEach((b,S)=>{let A=S===So;b.material.color.set(Kh[S]).multiplyScalar(A?1:.45),b.scale.x=b.scale.z=A?1.12+.04*n(r*3):.94});{let b=f(c(1));bu.forEach(({g:S,i:A})=>{let E=g(-1.45,1.45,A/6),F=b*1.5;S.position.set(n(E)*F,.5+b*(.35+a(E)*1.45)+n(r*1.4+A)*.04*b,.12*b),S.scale.setScalar(.2+b*.8),S.rotation.y=r*.4*b*0+.15*n(r*.8+A),S.visible=b>.01})}{let b=h(c(2),0),S=.3+.7*b;if(Ft.tp.value=Ge===ut[2]?b:.25,Qh.opacity=_(b*1.2)*.94,Mu.visible=b>.01,ki.material.opacity=b*.55,ki.visible=b>.01,Mu.position.x=-34+(1-b)*-10+n(r*.2),ki.visible&&i){let F=ki.geometry.attributes.position.array;for(let Y=0;Y<Ri;Y++){let J=Y*6,Z=F[J+1]-i*15,oe=F[J]+i*4;Z<2.4&&(Z=14,oe=-47+(oe+47+13*T(Y,3))%26),F[J]=oe,F[J+1]=Z,F[J+3]=oe-.26,F[J+4]=Z+.95}ki.geometry.attributes.position.needsUpdate=!0}let A=r%5.2,E=!U&&!Hn&&b>.7&&A<.5?w(.5,.05,A):0;Su.visible=E>.12||U&&b>.7,nt.intensity=E*420;for(let F of Bm){let Y=_((b-.12-F.k)/.6),J=g(F.a,F.c,Y)+(Y?0:n(r*.35+F.k*60)*.5),Z=g(F.b,F.d,Y)+(Y?0:a(r*.35+F.k*60)*.3);St(F,J,be(J,Z),Z,i,.6)}{let F=f(_(b*1.3)),Y=r*.12,J=g(-37+a(Y)*3,-32.2,F),Z=g(11.5+n(Y)*3,7.3,F),oe=J-Bn.position.x,se=Z-Bn.position.z;i&&m(oe,se)>.002&&m(oe,se)<1&&(Bn.rotation.y=Ki(Bn.rotation.y,Math.atan2(-se,oe),u(1,i*2))),Bn.position.x=J,Bn.position.z=Z}Bn.rotation.z=n(r*(1+b))*(.03+.12*b),Bn.rotation.x=n(r*.9)*(.02+.08*b)}{let b=c(3),S=1.35+b*2.05;at.position.y=S+n(r*1.7)*.02,at.material.color.set("#3d86a3").lerp(nf.set("#a98a5c"),_(b*1.6)),at.material.opacity=.86+.1*b,To.position.y=h(1.62,S-.28+n(r*1.5)*.04);let A=_((S-1.9)*1.5);To.rotation.set(n(r*1.1)*.05*A,A*.5,n(r*1.3)*.07*A),To.position.z=9.6+A*2.2;{let E=S>2.55&&Ge===ut[3],F=r*.022%1,Y=jh.getPointAt(F),J=jh.getTangentAt(F);Ao.visible=E,E&&(Ao.position.set(Y.x,S+.02+n(r*2.3)*.03,Y.z),Ao.rotation.set(n(r*1.9)*.04,Math.atan2(-J.z,J.x),n(r*2.3)*.04))}}{let b=c(4);for(let S of Zm){let A=_((b-.03-S.k)/.5),E=g(S.a,S.c,A),F=g(S.b,S.d,A);St(S,E,be(E,F),F,i,b>.5?S.c>S.a?-1.9:1.9:-2.8*t(S.a-26))}for(let S of cd){let A=f(_((b-S.k*.6)/(1-S.k*.6))),E=g(S.z0,S.z1,A);S.m.position.set(S.x+(S.x-26)*.35*A,be(S.x+(S.x-26)*.35*A,E)+.15+o(n(A*d*4+S.r))*.5*n(A*d),E),S.m.rotation.x=A*S.r}Au.rotation.x=f(_(b*2-.9))*1.15,Au.rotation.z=f(_(b*2-.9))*.4}{let b=U?0:c(5)*(Ge===ut[5]?1:0),S=b*(.6+.4*n(r*.9));wu.forEach((A,E)=>{A.rotation.z=n(r*13+E*1.7)*.016*S,A.rotation.x=n(r*11+E)*.009*S,A.position.x+=[11.6,22.4,23.4,17][E]+n(r*17+E)*.07*S-A.position.x}),Jm.visible=c(5)>.5;for(let{g:A,w:E,x:F,z:Y,i:J}of $m){let Z=c(5)>.12,oe=r*.4+J*2;A.visible=Z,E.g.visible=!Z,St(E,Z?F:F+n(oe)*1.1,5.62,Z?Y:Y+a(oe*.8)*.9,Z?0:i)}sf=b*.05;for(let A of ld)if(b>.5){A.k+=i*.8;let E=h(0,A.k-A.d),F=h(5.68,A.y-9*E*E);A.m.visible=E>0,A.m.position.set(A.x,F,A.z+u(E,.65)*1.8),A.m.rotation.set(u(E,.65)*7,A.x,0),E>4&&(A.k=0)}else A.k=0,A.m.visible=!1}{let b=r*.42;Gn.position.set(-34+a(b)*8,17.5+n(b*2)*.5,-14.5+n(b)*5),Gn.rotation.y=-b-d/2,Gn.rotation.x=0,ud.rotation.y=r*24,fd.rotation.z=n(r*2)*.1;let S=n(b)>.1&&a(b)>-.7;yt.intensity=60+18*n(r*9)+12*n(r*14),Gt.o.visible=!Ge||Ge===ut[6],ii.step(i,1),Gt.step(i,1),Km.step(i,S?1:0),Eu.o.visible=Ge===ut[6],Eu.o.visible&&Eu.step(i,1)}{let b=c(7),S=ut[7],A=S.go!==b&&!(S.d%1);or(fs,g(-8.6,8.6,b),9.05,-25.4,0,S.d||0,.75,-1),fs.updateMatrixWorld(),hd.rotation.y=A?r*14:0,dd.o.visible=Ge===S,Ge===S&&dd.step(i,A?1:0);let E=fs.position.x;Vs.scale.x=h(.001,(9-_(E,-9,9))/18),Vs.position.x=(9+_(E,-9,9))/2,b>=1&&(Vs.scale.x=.001),dt.step(i,b>.9&&Ge===S?.12:1)}{let b=c(8),A=(Y=>1-(1-_(Y))**3)(b/.55),E=ut[8].d||0,F=_((b-.6)/.36);or(vd,g(-30,.1,A),3.75,42.1,0,E,.55,1),or(_d,g(-40,-4.7,A),3.75,43,0,E,.55,-1),vd.visible=b>.02,_d.visible=b>.04,l1.forEach(({w:Y,l:J,a:Z,z:oe,r:se})=>{let _e=F>=1;St(Y,g(Z[0],oe[0],F),3.72,g(Z[1],oe[1],F),i,se),Y.g.visible=F>0&&!_e,J.visible=_e}),yd.o.visible=Ge===ut[8],Ge===ut[8]&&yd.step(i,F>=1?1:0),u1.forEach((Y,J)=>{let Z=(r*.55+J/3)%1;Y.scale.setScalar(.35+Z*2.1),Y.material.opacity=(1-Z)*.9*(1-_(b*2)),Y.quaternion.copy(we.quaternion)}),Ut.step(i,c(8)>.96?.25:1)}{let b=c(9);bd.forEach((S,A)=>{let E=_((b-S.k)/.65),F=_(E/.6),Y=_((E-.6)/.4),J=33.75+A*.56,Z=g(g(11.5,20.5,F),24.5,Y),oe=g(g(36.5-S.k*8,37.6,F),J,Y);St(S,Z,g(be(Z,oe),3.72,w(14,16,Z)),oe,i,d)}),(!Ge||Ge===ut[9])&&Ed(Md,Td,3.72,r,f1)}{let b=f(c(10));Iu.position.y=10.35+b*5.2,Iu.rotation.y=b*.22}if(Cd.forEach((b,S)=>{let A=Ge===ut[11]?f(_(c(11)*2-S*.13)):1;b.scale.set(g(.9,1,A),h(.04,A),g(.9,1,A))}),D1(i,r,c,f),Kt.step(i,Ge===ut[4]||Ge===ut[5]?1:0),ip.forEach((b,S)=>{let[A,E]=b.userData,F=A+r*.012;b.position.x=a(F)*E,b.position.z=n(F)*E}),Ze.id&&Ze.s<2){for(let b of xu[Ze.id]||[])b.visible=!1;Ze.id==="incendio-casa"&&(Nu.g.visible=!1)}else Ze.id==="incendio-casa"&&(Nu.g.visible=!0);let p=ku[Ge?Ge.id:"x"]||ku.x;Ge===ut[0]&&(p=[...N1[So],"#fff0d6",.5]),Ge===ut[2]&&c(2)<.3&&(p=ku.x);let v=U?1:1-y(-h(i,.016)*2);tf.copy(X.background).lerp(nf.set(p[0]),v),X.background.copy(tf),X.fog.color.copy(tf),Ce.intensity=g(Ce.intensity,p[1],v),Ce.color.lerp(nf.set(p[2]),v),X.environmentIntensity=g(X.environmentIntensity,p[3],v)},Fp=function(i){let r=U?1:1-y(-i*(Ge?2.6:3));for(let E in Rt)Rt[E]=g(Rt[E],qe[E],E==="t"||E==="p"?u(1,r*2):r);!Ge&&!Hn&&!rn.size&&!ms&&performance.now()-zp>4e3&&(qe.t+=i*.035);let c=n(Rt.p),l=sf*n(_a*31),f=sf*n(_a*27);we.position.set(Rt.x+Rt.r*c*n(Rt.t)+l,Rt.y+Rt.r*a(Rt.p)+f,Rt.z+Rt.r*c*a(Rt.t)),we.lookAt(Rt.x+l,Rt.y+f,Rt.z);let p=dr(),v=ai?s("gioco"):Ge?s("scheda"):0,b=v&&p?v.offsetHeight/2:0,S=v&&!p?Ti<=520?190:(ai?213:203)*Vu:0;np=g(np,1,r),bf=g(bf,S,r),Mf=g(Mf,b,r),we.setViewOffset(Si,Ti,bf,Mf,Si,Ti);let A=_(Rt.r*.62,17,104);if(Ce.target.position.set(Rt.x,3,Rt.z),Ce.position.set(Rt.x-74,102,Rt.z+71),o(A-Op)>.6){Op=A;let E=Ce.shadow.camera;E.left=E.bottom=-A,E.right=E.top=A,E.near=5,E.far=340,E.updateProjectionMatrix()}we.updateMatrixWorld()},Sf=function(){Ge?Ge===ut[1]&&bu.forEach(({g:i,e:r,i:c})=>{let l=ut[1].q>.8;r.hidden=!l,l&&(i.getWorldPosition(K),K.y+=c===3?1.15:-.22,K.project(we),r.style.transform=`translate(-50%,0) translate(${(K.x+1)*Si/2}px,${(1-K.y)*Ti/2}px)`)}):O.forEach((i,r)=>{K.set(i.p[0],i.y,i.p[1]).project(we),Bp[r].style.transform=`translate(${(K.x+1)*Si/2}px,${(1-K.y)*Ti/2}px)`})},kp=function(){let i=Ge===ut[15]&&!ai;if(qs.hidden=!i,!i)return;let r=ut[15].q,c=r<.2?0:r<.93?1:2;qs.textContent=["Gas in casa: pericolo","Il gas sta uscendo","Aria pulita"][c],qs.style.background=["#b3121d","#9a4300","#0b6b34"][c],K.set(_n,Yi+3.35,yn-.2).project(we),qs.style.transform=`translate(-50%,-100%) translate(${(K.x+1)*Si/2}px,${(1-K.y)*Ti/2}px)`},Vp=function(){ne.render(X,we)},Hp=function(i){requestAnimationFrame(Hp);let r=u(.05,(i-Tf)/1e3||.016),c=i-Tf;Tf=i,cc(Hn?0:r),Fp(r),vp++%(B?3:2)===0&&(ne.shadowMap.needsUpdate=!0),Vp(),Sf(),kp(),vp>8&&c<8e3&&!document.hidden&&(Ko=g(Ko,c>40?1:0,1-y(-u(c,900)/2200)),Ko>.7&&(Ko=0,me>.45?(me*=.78,Yo()):Gp&&(Gp=0,Ce.castShadow=!1)))},s=i=>document.getElementById(i),e=Math.PI*2,{sign:t,sin:n,cos:a,abs:o,min:u,max:h,hypot:m,PI:d,exp:y,floor:M}=Math,_=(i,r=0,c=1)=>u(c,h(r,i)),g=(i,r,c)=>i+(r-i)*c,w=(i,r,c)=>(c=_((c-i)/(r-i)),c*c*(3-2*c)),R=7,x=(i=1,r)=>{R=R*16807%2147483647;let c=R/2147483647;return r===void 0?c*i:i+c*(r-i)},T=(i,r)=>{let c=i*374761393+r*668265263|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},D=(i,r)=>{let c=M(i),l=M(r),f=w(0,1,i-c),p=w(0,1,r-l);return g(g(T(c,l),T(c+1,l),f),g(T(c,l+1),T(c+1,l+1),f),p)*2-1},N=(i,r)=>D(i,r)*.55+D(i*2.1,r*2.1)*.3+D(i*4.3,r*4.3)*.15,U=matchMedia("(prefers-reduced-motion:reduce)").matches,B=u(innerWidth,innerHeight)<600,O=[].concat(...mu.map(i=>i[1])).map(i=>ut.find(r=>r.id===i));mu.forEach((i,r)=>i[1].forEach(c=>ut.find(l=>l.id===c).g=r)),O.forEach((i,r)=>i.k=r+1);let k=u(innerWidth,innerHeight)<600?0:-1;ut.forEach((i,r)=>{i.n=r,i.c=cy[i.id]||[],i.h=i.h||i.id,i.q=0,i.go=0,i.a=0});let W=i=>i.map(r=>`<li>${r}</li>`).join("");s("gruppi").innerHTML=mu.map((i,r)=>`<h3>${i[0]}</h3><ol class="lista">${O.filter(c=>c.g===r).map(c=>`<li><button type="button" data-n="${c.n}">${c.k}. ${c.t}</button></li>`).join("")}</ol>`).join(""),s("spilli").innerHTML=O.map(i=>`<button type="button" data-n="${i.n}" aria-label="${i.k}. ${i.t}"><i class="g${i.g}">${i.k}</i><span>${i.t}</span></button>`).join(""),s("filtri").innerHTML=[["Tutti",0],...mu].map((i,r)=>`<button type="button" data-f="${r-1}">${i[0]}</button>`).join("");let P=()=>k<0?O:O.filter(i=>i.g===k),I=()=>{document.body.classList.toggle("tutti",k<0);for(let i of s("filtri").children)i.setAttribute("aria-pressed",+i.dataset.f===k);for(let i of s("spilli").children)i.hidden=k>=0&&ut[i.dataset.n].g!==k};s("filtri").onclick=i=>{let r=i.target.closest("button");r&&(k=+r.dataset.f,I())},I();let G=s("elenco"),ee=()=>G.showModal?G.showModal():G.setAttribute("open","");s("bElenco").onclick=ee,s("eChiudi").onclick=()=>G.close?G.close():G.removeAttribute("open");let ne;ne=new hu({canvas:s("scena"),antialias:!0,powerPreference:"high-performance"});let ce=B||(navigator.deviceMemory||8)<=4,me=1,ue=()=>me*u(devicePixelRatio||1,B?1.75:2,Math.sqrt((ce?19e5:37e5)/(innerWidth*innerHeight))),Pe=ue();ne.setPixelRatio(Pe),ne.shadowMap.enabled=!0,ne.shadowMap.type=gl,ne.shadowMap.autoUpdate=!1,ne.toneMapping=Tl,ne.toneMappingExposure=1.08;let X=new Ya,we=new Pi(32,1,1,900);X.background=new vt("#8fc4e6"),X.fog=new Yr("#8fc4e6",460,1e3);{let i=new Ya,r=new Rs(10,24,12),c=[],l=r.attributes.position,f=new vt("#3f86c4"),p=new vt("#fff3dc"),v=new vt("#6f7a58");for(let S=0;S<l.count;S++){let A=l.getY(S)/10,E=A>0?p.clone().lerp(f,Math.pow(A,.6)):p.clone().lerp(v,_(-A*3));c.push(E.r,E.g,E.b)}r.setAttribute("color",new Mt(c,3)),i.add(new mt(r,new ei({vertexColors:!0,side:Li})));let b=new ir(ne);X.environment=b.fromScene(i,.03).texture,X.environmentIntensity=.55}let Ce=new lo("#fff0d6",3.1);Ce.castShadow=!0,Ce.shadow.mapSize.setScalar(ce?2048:4096),Ce.shadow.bias=-4e-4,Ce.shadow.normalBias=.04,X.add(Ce,Ce.target);let nt=new Ds("#dfe9ff",0,70,1.2);nt.position.set(-33,18,10),X.add(nt);let yt=new Ds("#ff7a22",0,19,1.4);yt.position.set(-33,12,-14),X.add(yt);let $={box:new Es(1,1,1),cyl:new na(1,1,1,12),con:new Cs(1,1,10),sph:new Rs(1,12,9),ico:new so(1,1),cap:new eo(1,2,3,8)};$.tet=(()=>{let i=new Zt,r=[-.5,0,.5],c=[.5,0,.5],l=[.5,0,-.5],f=[-.5,0,-.5],p=[-.5,1,0],v=[.5,1,0];return i.setAttribute("position",new Mt([r,c,v,r,v,p,l,f,p,l,p,v,f,r,p,c,l,v,r,f,l,r,l,c].flat(),3)),i.computeVertexNormals(),i})();for(let i in $)$[i].index&&($[i]=$[i].toNonIndexed());let fe=new ri({vertexColors:!0,roughness:.78,metalness:0}),Te=new ri({vertexColors:!0,roughness:.35,metalness:.1}),K=new q,de=new Tt,ve=new vi,ke={},Oe=i=>ke[i]||(ke[i]=new vt(i));class Ke{constructor(){this.p=[],this.n=[],this.c=[],this.st=[new Bt]}vivo(){return this.uo||(this.uo=new Ke,this.uo.J=null,this.uo.pv=[],this.uo.ax=[],this.uo.mv=[]),this.uo.st=this.st,this.uo}in(r=0,c=0,l=0,f=0,p=1,v=0,b=0){return ve.position.set(r,c,l),ve.rotation.set(v,f,b),ve.scale.setScalar(p),ve.updateMatrix(),this.st.push(this.st.at(-1).clone().multiply(ve.matrix)),this}out(){return this.st.pop(),this}a(r,c,l,f,p,v,b,S,A=0,E=0,F=0,Y=0){r=$[r]||r,ve.position.set(l,f,p),ve.rotation.set(A,E,F),ve.scale.set(v,b,S),ve.updateMatrix();let J=this.st.at(-1).clone().multiply(ve.matrix);de.getNormalMatrix(J);let Z=r.attributes.position,oe=r.attributes.normal,se=Oe(c);for(let _e=0;_e<Z.count;_e++){if(K.fromBufferAttribute(Z,_e),Y){let $e=1+Y*(T(M(K.x*9+l*31),M(K.y*9+K.z*17+p*13))-.5);K.multiplyScalar($e)}K.applyMatrix4(J),this.p.push(K.x,K.y,K.z),K.fromBufferAttribute(oe,_e).applyMatrix3(de).normalize(),this.n.push(K.x,K.y,K.z),this.c.push(se.r,se.g,se.b)}return this.pv&&Ct(this,Z.count),this}box(r,c,l,f,p,v,b,S=0,A=0,E=0){return this.a("box",r,c,l+v/2,f,p,v,b,A,S,E)}cyl(r,c,l,f,p,v,b){return b===void 0?this.a("cyl",r,c,l+v/2,f,p,v,p):this.a("cyl",r,c,l+v/2,f,p,v,b)}geo(){let r=new Zt;return r.setAttribute("position",new Mt(this.p,3)),r.setAttribute("normal",new Mt(this.n,3)),r.setAttribute("color",new Mt(this.c,3)),r}mesh(r=X,c=fe,l=At){let f=this.p.length?new mt(this.geo(),c):new wn;if(f.castShadow=f.receiveShadow=!0,r.add(f),this.uo){let p=this.uo.geo();p.setAttribute("aP",new Mt(this.uo.pv,4)),p.setAttribute("aA",new Vr(this.uo.ax,4,!0)),p.setAttribute("aF",new Gr(this.uo.mv,4,!0));let v=new mt(p,je(l));v.castShadow=v.receiveShadow=!0,f.add(v)}return f}}let Ft={t:{value:0},tp:{value:0}},At={V:{value:0},F:{value:0}},Ht=new q,H=new q,wt=new q,Xt=i=>r=>{r.uniforms.uT=Ft.t,r.uniforms.uV=i.V,r.uniforms.uF=i.F,r.vertexShader=`attribute vec4 aP;attribute vec4 aA;attribute vec4 aF;uniform float uT,uV,uF;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float ff=aF.y*6.2832,ty=aF.x*255.;if(ty>.5){float w=uT*aF.z*10.+ff,g=ty<1.5?sin(w):ty<2.5?sin(uF+ff)*uV:smoothstep(.05,.85,sin(w))*(.8+.2*sin(w*5.));g*=aF.w*2.;
 vec3 q=transformed-aP.xyz,x=normalize(aA.xyz);float c=cos(g),n=sin(g);transformed=aP.xyz+q*c+cross(x,q)*n+x*dot(x,q)*(1.-c);}
 transformed.x+=aP.w*.028*sin(uT*1.3+ff);transformed.z+=aP.w*.022*sin(uT*1.05+ff*2.);`)},je=i=>{if(i.m)return i.m;let r=fe.clone();return r.onBeforeCompile=Xt(i),i.m=r},ye=(i,r,c,l=X)=>{let f=new wn;return f.position.set(i,r,c),l.add(f),f},et=198,bt=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7],[73,-5,3.7,11],[10,75,3.7,10],[-74,12,3.7,9],[60,-51,3.7,9],[-46,-66,18,1.5],[-29,-62,5.4,4.6],[-60,47,3.7,11.5]],z=[[[26.4,-2.4],[23.4,-1.4],[21.6,1.6],[16.5,3.1],[11.6,2],[11.3,-3],[9.6,-8],[8,-12]],[[-71,43.9],[-60,43.9],[-52,43.8],[-49.8,43.2]],[[22.6,41.8],[22.7,47],[22.2,51.5]],[[-21.9,-34.2],[-19.7,-36],[-19.5,-41],[-21.6,-44.6],[-23.5,-49]]],C=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]],ie=[[[-97,36],[-76,52],[-44,68],[-6,75.4],[26,74.6],[44,82],[50,98]],[[27,40.5],[31,50],[30,62],[24,74.6]],[[82,-16.9],[82,-8],[80,-3.6],[66,-3.6],[64,-8],[64,-18.8]],[[-52.5,18],[-60,19],[-68,17],[-74,15]],[[38,-22],[46,-34],[56,-44]],[[-22,-44],[-26,-54],[-29,-60]],[[-31,37],[-41,34.6],[-49,41],[-52,51],[-66,51],[-71,54.5]]],ge=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41],[79,49],[96,57]],xe=(i,r,c)=>{let l=1e9;for(let f=1;f<c.length;f++){let[p,v]=c[f-1],[b,S]=c[f],A=b-p,E=S-v,F=_(((i-p)*A+(r-v)*E)/(A*A+E*E));l=u(l,m(i-p-A*F,r-v-E*F))}return l},le=(i,r,c,l,f)=>y(-((i-c)**2+(r-l)**2)/(2*f*f)),Fe=i=>92+D(a(i)*4+9,n(i)*4)*2.2+D(a(i)*13,n(i)*13+5)*.8;{let i=ce?150:215,r=ce?330:480,c=[],l=[],f=[];for(let Z=0;Z<=i;Z++)for(let oe=0;oe<=r;oe++){let se=oe/r*e,_e=Fe(se)*Z/i,$e=a(se)*_e,It=n(se)*_e;c.push($e,be($e,It),It),l.push($e/et+.5,.5-It/et)}for(let Z=0;Z<i;Z++)for(let oe=0;oe<r;oe++){let se=Z*(r+1)+oe,_e=se+r+1;f.push(se,se+1,_e,_e,se+1,_e+1)}let p=new Zt;p.setAttribute("position",new Mt(c,3)),p.setAttribute("uv",new Mt(l,2)),p.setIndex(f),p.computeVertexNormals();let v=new mt(p,new ri({map:ft(),roughness:.95}));v.receiveShadow=v.castShadow=!0,X.add(v);let b=[],S=[],A=[],E=46,F=["#5d7a37","#6b4a2c","#8a6238","#a8794a","#7c5a3e","#b08d63","#8d7358","#6d5c4e","#5b5048"].map(Z=>new vt(Z));for(let Z=0;Z<=E;Z++)for(let oe=0;oe<=r;oe++){let se=oe/r*e,_e=Z/E,$e=a(se),It=n(se),Jt=Fe(se),We=be($e*Jt,It*Jt),it=D(se*26,_e*7)*.9+D(se*70,_e*22)*.45+o(D(se*11+3,_e*2))*2.6*_e,ni=Jt*(1-.62*Math.pow(_e,1.7))+(Z?it*(1.1+_e*2):0),Dt=g(We,-24-5*D(se*5,2),Math.pow(_e,1.05));b.push($e*ni,Dt,It*ni);let di=_(_e*1.25)*7.4+D(se*8,_e*3)*.55+.75*(Z>0),Mr=_(M(di),0,8),Sr=F[Z<1?0:Mr].clone().multiplyScalar(.82+.3*T(oe,Z)+.18*it);S.push(Sr.r,Sr.g,Sr.b)}for(let Z=0;Z<E;Z++)for(let oe=0;oe<r;oe++){let se=Z*(r+1)+oe,_e=se+r+1;A.push(se,se+1,_e,_e,se+1,_e+1)}let Y=new Zt;Y.setAttribute("position",new Mt(b,3)),Y.setAttribute("color",new Mt(S,3)),Y.setIndex(A),Y=Y.toNonIndexed(),Y.computeVertexNormals();let J=new mt(Y,new ri({vertexColors:!0,roughness:1}));J.castShadow=J.receiveShadow=!0,X.add(J)}let tt=["#e9c98f","#e2a878","#f0dcb4","#d98f6a","#efd0a0","#e8b9a0","#f3e6cc"],Ae=["#b2543a","#a3492f","#bd6545"],Re=["#c0392b","#2e86ab","#f2b134","#6a4c93","#3b8f5a","#e07a5f","#4a6fa5","#d9d4c7"],Xe=i=>i[M(x(i.length))],V=["#f0c9a4","#d9a07a","#a86f4b","#f3d3b5"],Ee=["#3a2a20","#6b4426","#1f1a18","#b58a4c","#8c8c8c"],Ne=0,Ie=new q,Se=(i,r,c,l,f)=>{Ie.set(l[0]-c[0],l[1]-c[1],l[2]-c[2]);let p=Ie.length();Ie.divideScalar(p),i.a("cap",r,(c[0]+l[0])/2,(c[1]+l[1])/2,(c[2]+l[2])/2,f,p/4+.012,f,Math.atan2(Ie.z,Ie.y),0,-Math.asin(_(Ie.x,-1,1)))},Me={su:[2.6,2.6,0],tel:[.3,2.45,.09],cam:[.05,.05,0],av:[1.2,1.2,.05],giu:[2.7,2.7,.08],ind:[.5,1.12,0],pia:[2.25,2.25,.17],sed:[.95,.95,.06],man:[.95,1.05,.07],gin:[.85,.95,.06],naso:[.8,1.2,.12],sca:[2.5,2.1,.02],spa:[.7,1,.08],sal:[.15,2.8,0],por:[1.25,1.25,.05]},Ye={},ht={},Vt=(i,r)=>{let c=13,l="";for(let f of ut){let p=m(f.p[0]-i,f.p[1]-r);p<c&&(c=p,l=f.id)}return l==="sede"||l==="caserme"?"":l},bi=(i,r,c,l,f,p,v,b)=>{i.in(r,c,l,f,p);let S=i.vivo();S.fase=++Ne*.618%1,S.rigido=1;let A=(J,Z,oe,se,_e)=>S.J={p:J,a:Z,t:oe,v:se,m:_e},E=b==="cav"?1.05:.42,F=b==="cav"?.62:.36,Y=b==="cav"?.26:.15;S.J=null,S.a("cap",v,0,E,0,Y,F*.42,Y,d/2);for(let J of[-1,1])for(let Z of[-1,1])A([J*Y*.6,E*.8,Z*F*.62],[J*Z,0,0],2,0,.5),S.a("cap",v,J*Y*.6,E*.45,Z*F*.62,Y*.26,E*.2,Y*.26),b==="cav"&&S.cyl("#2b2624",J*Y*.6,0,Z*F*.62,.085,.12);A([0,E+Y*.3,F*.6],[1,0,0],1,.12,.2),S.a("cap",v,0,E+F*.5,F*.95,Y*.55,F*.24,Y*.55,.7),S.a("cap",v,0,E+F*.85,F*1.35,Y*.5,F*.16,Y*.45,1.9);for(let J of[-1,1])S.a("con",v,J*Y*.35,E+F*1.12,F*1.15,Y*.2,Y*.7,Y*.2),S.a("sph","#1d1d22",J*Y*.42,E+F*.95,F*1.35,.022,.026,.022);b==="cav"&&S.a("box","#3a2a20",0,E+F*.75,F*.78,.06,.62,.2,.7),A([0,E+.05,-F*.95],[0,1,0],1,b==="cav"?.2:.9,.45),b==="cav"?S.a("cap","#3a2a20",0,E-.12,-F*1.15,.06,.16,.06,.25):S.a("cap",v,0,E+.12,-F*1.05,.04,.08,.04,-.8),S.J=null,S.rigido=0,i.out()},Nt={div:1,c:"#c4242b",sp:"#1c2b52",g:"#b5222a",gi:"#1c2b52",st:"#dfe3e8"},oi=(i,r,c,l,f,p,v)=>j(i,r,c,l,f,Object.assign({k:p,e:x()<.6?"#ffffff":0,s:1.05},Nt,v)),ci={div:1,c:"#2b2f38",g:"#2b2f38",v:"#e8e23a",e:"#d3202a",st:"#e8e23a",gu:"#33302c",h:"#222",pe:"#e0b48c"},li={div:1,c:"#1d9ad6",g:"#1d9ad6",v:"#e3ee3a",gi:"#1b2c4a",st:"#dfe3e8",pe:"#e0b48c",h:"#3a2a20"},Bs=fe.clone();Bs.onBeforeCompile=i=>{i.uniforms.uT=Ft.t,i.uniforms.uTp=Ft.tp,i.vertexShader=`uniform float uT,uTp;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};let Bi={abete:Nn(i=>{i.cyl("#6b4a30",0,0,0,.12,.8);for(let r=0;r<5;r++)i.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][r],0,.95+r*.46,0,.86-r*.15,.85,.86-r*.15,0,r,0,.16)}),neve:Nn(i=>{i.cyl("#5d4433",0,0,0,.12,.8);for(let r=0;r<5;r++)i.a("con","#3a6248",0,.9+r*.46,0,.86-r*.15,.8,.86-r*.15,0,r),i.a("con","#f4f8ff",0,1.06+r*.46,0,.74-r*.13,.66,.74-r*.13,0,r,0,.15)}),foglia:Nn(i=>{i.cyl("#6e4e34",0,0,0,.13,1.3),i.a("cyl","#6e4e34",.2,1.2,0,.06,.7,.06,0,0,-.7),[[0,1.9,0,.8,"#5c8a3a"],[.5,1.6,.2,.55,"#6b9a43"],[-.45,1.65,.25,.56,"#547f35"],[.05,1.55,-.5,.55,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.86,f,0,r*9,0,.3))}),pino:Nn(i=>{i.a("cyl","#8a5f42",.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let r=0;r<5;r++)i.a("cyl","#7c553b",.12+a(r*1.26)*.35,2.75,n(r*1.26)*.35,.04,.8,.04,n(r*1.26)*.8,0,-a(r*1.26)*.8);[[.1,3.15,0,1.05,"#3f7038"],[.75,3.05,.3,.62,"#4a7f41"],[-.6,3.05,.2,.66,"#376533"],[.1,3.05,-.7,.62,"#366331"],[.15,3.4,.1,.6,"#5a9049"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.42,f,0,r*7,0,.28))}),cipresso:Nn(i=>{i.cyl("#5d4433",0,0,0,.09,.5),i.a("ico","#2f5534",0,1.75,0,.36,1.5,.36,0,0,0,.22),i.a("ico","#3b6540",.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),secco:Nn(i=>{i.cyl("#2a211d",0,0,0,.1,2);for(let r=0;r<7;r++)i.a("cyl","#2f2621",a(r*2.1)*.22,.9+r*.2,n(r*2.1)*.22,.03,.7-r*.05,.03,n(r*2.1)*.9,0,-a(r*2.1)*.9)})},Un=(i,r,c,l=1)=>Bi[i].l.push([r,be(r,c)-.06,c,l*x(.8,1.2),x(e)]),ar=ut.filter(i=>!["incendio","coc","temporale"].includes(i.id)).map(i=>{let[r,c,l]=i.cam,f=i.tg?i.tg[0]:i.p[0],p=i.tg?i.tg[2]:i.p[1],v=r*n(l)*1.05;return[[f,p],[f+n(c)*v,p+a(c)*v]]}),rr=[...C,...ie,[[44,-26],[50,-22],[57,-19.5],[76,-18],[98,-13]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]],gu=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]],yo=(i,r,c=1.9)=>m(i,r)<60.5&&xe(i,r,ge)>3.6&&m((i+36)/1.15,r-10)>10.6&&rr.every(l=>xe(i,r,l)>c)&&gu.every(([l,f,p])=>m(i-l,r-f)>p)&&bt.every(([l,f,,p])=>m(i-l,r-f)>p+.6)&&ar.every(l=>xe(i,r,l)>2.7)&&m(i-10,r-26)>5.5&&m(i-27,r-20)>4,he=new Ke;he.stat=1;let os=(i,r)=>be(i,r),pa=[0,-3.2];[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([i,r,c,l,f,p])=>Je(he,i,7,r,c,l,f,p)),he.in(-7.3,7,-2.2,.45),he.box("#efe0c2",0,-1,0,2.8,4,4.2),ze(he,2.8,4.2,3,"#b2543a"),he.box("#e6d3ae",0,-1,2.15,3,4.9,.24),he.a("tet","#e6d3ae",0,3.9,2.15,3.2,1,.3),he.box("#5a3825",0,0,2.26,.8,1.5,.12),he.a("cyl","#33506b",0,2.6,2.28,.42,.1,.42,d/2),he.a("cyl","#f5ead6",0,2.6,2.26,.54,.08,.54,d/2),he.box("#efe0c2",-2,-1,-.9,1.25,7.6,1.25),he.box("#33302c",-2,5.2,-.9,.6,.9,1.3),he.box("#33302c",-2,5.2,-.9,1.3,.9,.6),he.box("#f5ead6",-2,6.5,-.9,1.5,.16,1.5),he.a("con","#b2543a",-2,7.35,-.9,1.05,1.5,1.05,0,.3),he.box("#d8b04a",-2,8.05,-.9,.05,.6,.05),he.box("#d8b04a",-2,8.35,-.9,.3,.05,.05),he.out(),he.cyl("#d9cdb8",0,7,5.4,1.35,.35),he.cyl("#5aa9d6",0,7.3,5.4,1.15,.08),he.cyl("#d9cdb8",0,7,5.4,.2,1.1),he.cyl("#d9cdb8",0,8,5.4,.55,.12),he.a("sph","#d9cdb8",0,8.3,5.4,.17,.22,.17);let L=(i,r)=>{let c=os(i,r);he.cyl("#2d3b45",i,c,r,.05,1.9),he.a("sph","#fff3c4",i,c+2,r,.16,.18,.16),he.a("con","#2d3b45",i,c+2.2,r,.2,.12,.2)};[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(i=>L(...i));for(let[i,r,c]of[[-2.6,5.4,d/2],[2.6,5.4,-d/2],[-1.6,8,d],[1.6,8,d]])he.in(i,7,r,c),he.box("#8a5a36",0,.26,0,1.1,.07,.36),he.box("#8a5a36",0,.42,-.17,1.1,.26,.06),he.box("#333",-.4,0,0,.07,.28,.3),he.box("#333",.4,0,0,.07,.28,.3),he.out();j(he,-1.8,7,4.3,2,{}),j(he,2.2,7,3.4,-1,{lu:1}),j(he,1.7,7,3,1.6,{}),oi(he,-2.6,7,.9,.3),oi(he,2.9,7,.8,-.4),[[-5.2,36.5,.1,3,2.6,2],[-5.4,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([i,r,c,l,f,p])=>Je(he,i,u(os(i+l/2,r),os(i-l/2,r),os(i,r+f/2)),r,c,l,f,p)),[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([i,r,c,l,f,p])=>Je(he,i,9,r,c,l,f,p,{neve:1})),j(he,-2.6,9,-28,.4,{c:"#c0392b",k:"spa",ma:(i,r,c,l)=>{i.a("cyl","#8a5a36",r-.1,c-.1,l+.1,.02,.9,.02,.8),i.a("box","#7d8790",r-.1,c-.42,l+.44,.3,.03,.26,.4)}}),he.a("sph","#fff",5.6,9.35,-27.7,.42,.42,.42),he.a("sph","#fff",5.6,9.95,-27.7,.3,.3,.3),he.a("con","#f08a24",5.6,9.98,-27.33,.05,.26,.05,d/2),he.cyl("#222",5.6,10.2,-27.7,.22,.22),he.cyl("#222",5.6,10.2,-27.7,.32,.03);{for(let r=20;r<=92;r+=1)he.box(r%2?"#c4a77d":"#b99a70",r,4.35,9,1.01,.5,2);he.box("#9a8f80",56,4.85,9,73,.14,1.7);for(let r of[-.4,.4])he.box("#5b5f66",56,5,9+r,73,.08,.09);for(let r=20;r<92;r+=.7)he.box("#6b4c33",r,4.96,9,.18,.06,1.3);for(let r of[-1,1])he.box("#d3bb92",56,4.85,9+r,73,.3,.12);for(let r of[20.2,26,32,34,39.6,44.5,49.8,55,60.4,66,71.6,77.2,82.8,88.4])he.box("#b99a70",r,-1,9,.9,5.5,1.7),he.box("#d3bb92",r,3.9,9,1.3,.45,1.9);he.in(19,4.6,9,0),he.box("#e9c98f",-1.6,-2.5,0,3,4.6,2.6),he.in(-1.6,0,0),ze(he,3,2.6,2.1,"#a3492f"),he.out(),st(he,-2.2,.7,1.3,0),st(he,-1,.7,1.3,0),he.out()}Je(he,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:"#f0dcb4"}),Je(he,24.6,2.5,4.4,-.1,3,2.8,2,{m:"#d98f6a"}),Je(he,33,2.5,2.6,0,2.6,2.4,2,{m:"#e9c98f"}),Je(he,33.6,u(2.5,be(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:"#e8b9a0"}),j(he,24.6,5.62,14,.6,{k:"su",c:"#c0392b"}),j(he,25.5,5.62,13.9,.9,{k:"su",c:"#f2b134",s:.72}),j(he,25.6,5.62,12.8,.8,{c:"#2e86ab",lu:1}),he.in(27.2,2.5,14.2),he.cyl("#888",0,0,0,.05,1.9),he.a("con","#fff",0,2.2,0,.5,.8,.04,0,0,0),he.a("con","#d3202a",0,2.2,-.03,.62,.98,.04),he.out();{let i=os(-24.5,14);Je(he,-24.8,i,13.4,-.9,3,2.6,1,{m:"#f0dcb4"});for(let r=0;r<7;r++)he.box("#9b7350",-28.2-r*.42,2.6,6.2,.36,.1,1);for(let r of[-28.2,-29.5,-30.7])for(let c of[-.42,.42])he.cyl("#6b4c33",r,1,6.2+c,.06,1.8);for(let r=0;r<4;r++){let c=-28-r*1.3,l=17.8+r*.5,f=os(c,l);he.cyl("#ddd",c,f,l,.03,1.2),he.a("con",r%2?"#e4572e":"#2e86ab",c,f+1.3,l,.62,.3,.62)}j(new Ke,0,0,0,0,{c:"#f2b134"}),j(new Ke,0,0,0,0,{c:"#c0392b"})}{he.in(-13,5.4,16),he.cyl("#d5d9dd",0,-.4,0,3,.46),he.cyl("#eef1f4",0,0,0,2.7,.1),he.box("#27333f",0,0,-.5,1.7,.3,1),he.box("#27333f",0,.3,-.5,1.5,5.1,.6),he.in(-2,.1,.5),he.cyl("#e8ecf0",0,0,0,.05,2.4),he.box("#e8ecf0",0,2.35,0,1,.05,.05),he.a("con","#c0392b",.55,2.38,0,.12,.4,.12,0,0,-d/2),he.box("#fff",0,1.1,0,.46,.5,.46);for(let i=0;i<4;i++)he.box("#cfd6dc",0,1.15+i*.12,0,.54,.04,.54);he.out(),he.in(2,.1,.4),he.cyl("#9aa3ab",0,0,0,.2,.7),he.cyl("#dfe5ea",0,.7,0,.24,.16),he.out(),j(he,1,.1,1.4,d-.4,{c:"#2e86ab",k:"av"}),j(he,-.6,.1,1.6,.3,{c:"#c0392b",s:.75}),he.out()}{he.in(27.2,3.7,31.4),he.cyl("#9aa3ab",0,0,0,.07,3),he.box("#fff",0,2.5,.06,2.1,1.5,.08),he.box("#0a8a43",0,2.57,.1,1.96,1.36,.06);for(let[i,r]of[[-.5,.9],[0,1.1],[.5,.9]])he.a("sph","#fff",i,3.52*r+(1-r)*2.7,.15,.12,.12,.04),he.box("#fff",i,2.85,.14,.2,.5*r,.03);for(let[i,r,c]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])he.box("#fff",i,r-.1,.14,.22,.07,.03,0,0,c);he.out(),he.in(24.5,3.7,32.6),he.box("#e8ecf0",0,.55,0,1.8,.07,.7);for(let i of[-.8,.8])he.box("#8b949c",i,0,0,.06,.56,.6);he.box("#fff",-.4,.62,0,.3,.03,.4),he.box("#fff",.2,.62,.1,.3,.03,.4),he.out(),oi(he,24.1,3.7,32,0,"man"),oi(he,25.1,3.7,32,0,"man"),he.in(24.5,3.7,32.3);for(let i of[-1.4,1.4])for(let r of[-1,1.1])he.cyl("#cdd3d8",i,0,r,.04,2.1);he.a("con","#1f5fbf",0,2.5,.05,2.05,.9,1.6,0,d/10),he.out();for(let[i,r]of[[17.3,"#d9d4c7"],[19.9,"#3b6ea5"]])zi(he,i,3.7,29.8,d/2,r);{let i=new Ke;[18.4,19.2,20.6,21.6,23,26,18].forEach(r=>j(i,r,3.7,0,x(-.6,.6),{lu:x()<.5,s:x()<.25?.72:1}))}}zi(he,3.4,3.72,41.9,.5,"#c0392b"),zi(he,5.6,3.72,41.1,2.6,"#e8e6df"),j(he,1.2,3.72,39.6,.25,{k:"tel",c:"#f2b134",s:1.15}),he.box("#111",1.02,4.47,39.9,.07,.17,.03),j(he,4.4,3.72,39.9,-.4,{k:"giu",c:"#2e86ab"}),j(he,4.95,3.72,40,-1,{lu:1,c:"#6a4c93"}),he.a("con","#d3202a",6.9,3.95,42.2,.3,.5,.03);{let i=0;for(let r=0;r<16e3&&i<(ce?520:830);r++){let c=x(-61,61),l=x(-61,61);if(!yo(c,l))continue;let f=be(c,l),p=m(c+36,l+17)<14,v=m(c+36,l-10)<17;if(f>17||m(c-26,l+28)<7.5&&o(c-26)<4.6||!p&&!v&&N(c*.12+3,l*.12)<-.02&&x()<.86)continue;let b=f>9.8&&o(c+4)<16&&l<-22;Un(b?"neve":p?x()<.7?"abete":"pino":l<-20?"abete":Xe(["foglia","foglia","pino","cipresso","foglia"]),c,l,p?1.05:.95),i++}for(let r=0;r<9;r++)Un("cipresso",-6+a(r*.7+2.4)*0-r*0,0,0),Bi.cipresso.l.pop();[[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([r,c])=>Un("foglia",r,c,.75));for(let r=0;r<6;r++)Un("cipresso",-2.2+r%2*2.9-(r>3?1.5:0),14.5+r*1.9,.9);for(let r=0;r<5;r++)Un("pino",-28+r*0+x(-1,1),23+r*1.6,1);for(let[r,c]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])Un("secco",r,c,1.1)}let Q=7,ae=(i=1,r)=>{Q=Q*16807%2147483647;let c=Q/2147483647;return r===void 0?c*i:i+(r-i)*c};{let i=0;for(let r=0;r<14e3&&i<(ce?300:620);r++){let c=ae(e),l=ae(58,Fe(c)-1.6),f=a(c)*l,p=n(c)*l;if(l<60.5||xe(f,p,ge)<=3.6||rr.some(S=>xe(f,p,S)<=(S===ie[0]?5.2:2.3))||bt.some(([S,A,,E])=>m(f-S,p-A)<=E+.8)||ar.some(S=>xe(f,p,S)<=2.9)||o(p-9)<3&&f>38)continue;let v=be(f,p);if(v>12.5||N(f*.1+9,p*.1)<-.03&&ae()<.88)continue;let b=p<-34?ae()<.8?"abete":"pino":["foglia","foglia","pino","cipresso","foglia"][M(ae(5))];Bi[b].l.push([f,v-.06,p,ae(.76,1.16),ae(e)]),i++}}let re=[[-5.6,-43.2],[-7.4,-37.6],[-10.4,-31.4]];for(let i in Bi)Bi[i].l=Bi[i].l.filter(([r,,c])=>xe(r,c,re)>3.6&&xe(r,c,[[-10.4,-31.4],[-9.4,-25.4]])>2.4&&xe(r,c,[[15,-14.5],[36,-15.5]])>2.6&&xe(r,c,[[52.4,3],[52.4,14.4],[44.6,14.4],[44.6,5]])>1.9);let te=new Bt,De=new vt;for(let i in Bi){let r=Bi[i],c=new Za(r.g,Bs,h(1,r.l.length));c.count=r.l.length,r.l.forEach(([l,f,p,v,b],S)=>{ve.position.set(l,f,p),ve.rotation.set(0,b,0),ve.scale.setScalar(v),ve.updateMatrix(),c.setMatrixAt(S,ve.matrix),c.setColorAt(S,De.setHSL(.1+x(.08),.35,x(.72,1)))}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,r.m=c,X.add(c)}for(let i=0;i<520;i++){let r=x(-60,60),c=x(-60,60);!yo(r,c,1.3)||be(r,c)>9||(x()<.6?he.a("ico",Xe(["#6f9a45","#5b8438","#86a852"]),r,be(r,c)+.1,c,x(.2,.4),x(.16,.3),x(.2,.4),0,x(6),0,.3):he.a("ico",Xe(["#9a9184","#857d72"]),r,be(r,c)+.03,c,x(.12,.34),x(.1,.24),x(.12,.3),0,x(6),0,.4))}for(let i=0;i<8;i++)for(let r=0;r<7;r++){let c=14.2+i*.8,l=11.6+r*.8;he.a("ico","#5f8a35",c,be(c,l)+.28,l,.2,.26,.34,0,i+r,0,.3)}he.mesh();let Ve=(i,r=.86)=>new Is({color:i,roughness:.12,metalness:0,transparent:!0,opacity:r,clearcoat:.6,envMapIntensity:1.5}),He=Qe(new ln(25,22,40,36),Ve("#2f7fa8"),2.35,-36,10);{let i=He.geometry.attributes.position,r=He.geometry.index.array,c=[];for(let l=0;l<r.length;l+=3){let f=1;for(let p=0;p<3;p++)(m(i.getX(r[l+p])/1.15,i.getY(r[l+p]))>10.4||m(i.getX(r[l+p])-36,10-i.getY(r[l+p]))>60)&&(f=0);f&&c.push(r[l],r[l+1],r[l+2])}He.geometry.setIndex(c)}let at;{let i=[],r=[],c=new ns(ge.map(([v,b])=>new q(v,0,b))),l=100;for(let v=0;v<=l;v++){let b=c.getPoint(v/l),S=c.getTangent(v/l);for(let A=0;A<=6;A++){let E=(A/6-.5)*6.4*(v<4?v/4:1),F=b.x-S.z*E,Y=b.z+S.x*E,J=m(F,Y),Z=Fe(Math.atan2(Y,F))+.15,oe=J>Z?Z/J:1;i.push(F*oe,0,Y*oe)}}for(let v=0;v<l;v++)for(let b=0;b<6;b++){let S=v*7+b,A=S+7;r.push(S,A,S+1,A,A+1,S+1)}let f=i.length/3;i.push(30.5,0,9);for(let v=0;v<=48;v++){let b=v/48*e;i.push(30.5+a(b)*10.4,0,9+n(b)*11),v&&r.push(f,f+v+1,f+v)}let p=new Zt;p.setAttribute("position",new Mt(i,3)),p.setIndex(r),p.computeVertexNormals(),at=new mt(p,new Is({color:"#3d86a3",roughness:.14,transparent:!0,opacity:.88,clearcoat:.5,side:Ci,envMapIntensity:1.4})),at.receiveShadow=!0,X.add(at)}let gt=i=>{i.onBeforeCompile=r=>{r.uniforms.uT=Ft.t,r.vertexShader=`varying vec3 vMo;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMo=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 vMo;uniform float uT;
`+r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};gt(He.material),gt(at.material);let lt={value:1};class rt{constructor(r,c,l,f){this.n=r,this.v=Array.from({length:r},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0})),this.nasci=l,this.muovi=f;let p=this.g=new Zt;this.P=new Float32Array(r*3),this.C=new Float32Array(r*4),this.D=new Float32Array(r),p.setAttribute("position",new fi(this.P,3)),p.setAttribute("col",new fi(this.C,4)),p.setAttribute("dim",new fi(this.D,1)),this.o=new Kr(p,new $i({uniforms:{uS:lt},transparent:!0,depthWrite:!1,blending:c?Ns:jn,vertexShader:"attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,X.add(this.o)}step(r,c){for(let l=0;l<this.n;l++){let f=this.v[l];f.l-=r,f.l<=0?x()<c?this.nasci(f,l):(f.a=0,f.l=x(.3)):this.muovi(f,r),this.P[l*3]=f.x,this.P[l*3+1]=f.y,this.P[l*3+2]=f.z,this.C.set([f.r,f.g,f.b,f.a],l*4),this.D[l]=f.s}for(let l in this.g.attributes)this.g.attributes[l].needsUpdate=!0}}let zt=1,$t=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]],ii=new rt(B?130:210,1,i=>{let r=Xe($t);i.x=r[0]+x(-1.1,1.1),i.z=r[1]+x(-1.1,1.1),i.y=be(i.x,i.z)+x(0,1.4),i.m=i.l=x(.5,1.1),i.s=x(1,2),i.r=1,i.g=x(.25,.5),i.b=.05,i.a=.8},(i,r)=>{i.y+=r*2.6,i.x+=r*zt*1.3;let c=i.l/i.m;i.s*=1-r*.9,i.a=.6*c,i.g=.12+.42*c}),Gt=new rt(B?110:170,0,i=>{let r=Xe($t);i.x=r[0]+x(-1,1),i.z=r[1]+x(-1,1),i.y=be(i.x,i.z)+2.4,i.m=i.l=x(3,6),i.s=2,i.q=x(.7,1.3);let c=x(.16,.4);i.r=i.g=i.b=c,i.a=0},(i,r)=>{let c=1-i.l/i.m;i.y+=r*2.1*i.q,i.x+=r*zt*(1.2+c*3.2)*i.q,i.z+=r*x(-.4,.4),i.s=2+c*5,i.a=.42*w(0,.12,c)*(1-c)}),dt=new rt(B?380:650,0,i=>{i.x=x(-13,11),i.z=x(-39,-17),i.y=x(11,21),i.l=9,i.s=x(.13,.3),i.r=i.g=i.b=1,i.a=.95,i.f=x(6),i.w=x(1.1,2)},(i,r)=>{i.y-=r*i.w,i.x+=r*n(i.f+=r)*.6,i.y<9&&(i.l=0)}),Kt=new rt(150,0,i=>{(ut[5].go>.05&&Ge===ut[5]?0:1)?(i.x=26+x(-3,3),i.z=g(-32,-20,ut[4].q)+x(-1.5,1.5),i.y=be(i.x,i.z)+.5,i.a=ut[4].q>.02&&ut[4].q<.9?.24:0):(i.x=17+x(-6,6),i.z=-6+x(-3,3),i.y=5.6+x(0,.4),i.a=.17),i.a0=i.a,i.m=i.l=x(1,2.2),i.s=x(1,2.4),i.r=.62,i.g=.5,i.b=.38},(i,r)=>{i.y+=r*.7,i.s+=r*1.2,i.a=i.a0*i.l/i.m}),Ut=new rt(36,0,i=>{i.x=4.15,i.z=41.45,i.y=4.3,i.m=i.l=x(1.5,3),i.s=.5,i.r=i.g=i.b=.75,i.a=.4},(i,r)=>{let c=1-i.l/i.m;i.y+=r*1.1,i.x+=r*.35,i.s=.5+c*1.6,i.a=.4*(1-c)}),Ri=B?420:700,ki=new $r(new Zt,new $a({color:"#d6e8f7",transparent:!0,opacity:0}));{let i=new Float32Array(Ri*6);for(let r=0;r<Ri;r++){let c=x(-47,-21),l=x(-2,24),f=x(2,15);i.set([c,f,l,c+.28,f-.95,l],r*6)}ki.geometry.setAttribute("position",new fi(i,3)),ki.frustumCulled=!1,X.add(ki)}let pe=(i,r,c,l)=>{let f=new Ke;return f.stat=i===X&&!l,r(f),f.mesh(i,c,l)},Ki=(i,r,c)=>{let l=(r-i)%e;return l>d&&(l-=e),l<-d&&(l+=e),i+l*c},ot=(i,r=X)=>{let c={V:{value:0},F:{value:0}},l=ye(0,-60,0,r);return pe(l,i,fe,c),{g:l,u:c,r:0,v:0}},St=(i,r,c,l,f,p)=>{let v=i.g.position,b=r-v.x,S=l-v.z,A=m(b,S),E=f>0&&A>.0015&&A<1.2;v.set(r,c,l),i.v=f>0?g(i.v,E?1:0,u(1,f*9)):0,E?(i.u.F.value+=A*6.2,i.r=Ki(i.r,Math.atan2(b,S),u(1,f*9))):p!==void 0&&(i.r=f>0?Ki(i.r,p,u(1,f*6)):p),i.u.V.value=i.v,i.g.rotation.y=i.r},Vi=(i,r=.95)=>{let c=0;return{L:i.map((f,p)=>{let v=i[(p+1)%i.length],b={a:f,b:v,t0:c,pa:f[2]||0,tm:h(.01,m(v[0]-f[0],v[1]-f[1])/r)};return c+=b.pa+b.tm,b}),T:c}},Ii=(i,r)=>{r%=i.T;for(let c of i.L){let l=r-c.t0;if(l<c.pa)return{x:c.a[0],z:c.a[1],s:c.a};if(l<c.pa+c.tm){let f=(l-c.pa)/c.tm;return{x:g(c.a[0],c.b[0],f),z:g(c.a[1],c.b[1],f)}}}return{x:i.L[0].a[0],z:i.L[0].a[1]}},mi=[],qi=(i,r,c,l,f=0,p,v={})=>{let b=ot(S=>j(S,0,0,0,0,Object.assign({k:"cam"},l)));b.G=Vi(c,p),b.off=f,b.y=r,b.luogo=i,b.div=l.div,b.alt={};for(let S in v){let A=ye(0,-60,0);pe(A,E=>v[S](E,Object.assign({},l))),b.alt[S]=A}return mi.push(b),b},Fn=(i,r)=>{for(let c of mi){if(Ge&&Ge.id!==c.luogo)continue;if(c.div&&Ze.id===c.luogo&&Ze.s<2){c.g.visible=!1;for(let v in c.alt)c.alt[v].visible=!1;continue}let l=Ii(c.G,i+c.off),f=typeof c.y=="function"?c.y(l.x,l.z):c.y,p=l.s&&l.s[4];St(c,l.x,f,l.z,r,l.s&&l.s[3]),c.g.visible=!p;for(let v in c.alt){let b=c.alt[v];b.visible=p===v,b.visible&&(b.position.set(l.x,f,l.z),b.rotation.y=l.s[3]||0)}}},Mi=(i,r)=>{let c=0,l=i.slice(1).map((p,v)=>{let b=m(p[0]-i[v][0],p[1]-i[v][1]);return c+=b,b}),f=_(r)*c;for(let p=0;p<l.length;p++){if(f<=l[p]||p===l.length-1)return[g(i[p][0],i[p+1][0],l[p]?_(f/l[p]):1),g(i[p][1],i[p+1][1],l[p]?_(f/l[p]):1)];f-=l[p]}},or=(i,r,c,l,f,p,v=.7,b=1)=>{let S=p*d,A=v*n(S),E=b*v*(1-a(S));i.position.set(r+a(f)*A-n(f)*E,c,l-n(f)*A-a(f)*E),i.rotation.y=f+b*S},xu={},cr=(i,r,c,l,f=.35,p=.26)=>{let v=new rt(B?l*.65|0:l,0,S=>{S.m=S.l=x(.75,1),S.u=x(-1,1),S.w=x(-1,1),S.h=x(-1,1),S.x=i[0],S.y=i[1],S.z=i[2],S.r=.8,S.g=.93,S.b=1,S.s=p,S.a=.85},S=>{let A=1-S.l/S.m;S.x=g(i[0],r[0],A)+S.u*f*A,S.z=g(i[2],r[2],A)+S.w*f*A,S.y=g(i[1],r[1],A)+c*4*A*(1-A)+S.h*f*.6*A,S.s=p*(1+A*2.6),S.a=.85*(1-A*.75)});v.a=i,v.b=r;let b=Vt(i[0],i[2]);return b&&(xu[b]||(xu[b]=[])).push(v.o),v},bo=(i,r="#e3d6b0",c=.05)=>{let l=new mt(new ao(new ns(i.map(p=>new q(...p))),40,c,6),new ri({color:r,roughness:.8}));l.castShadow=!0,X.add(l);let f=Vt(i[0][0],i[0][2]);return f&&(ht[f]||(ht[f]=[])).push(l),l},lr=(i,r,c,l)=>{i.a("cyl","#33302c",r,c,l+.12,.035,.42,.035,d/2-.2),i.a("cyl","#d3202a",r,c+.05,l+.34,.045,.08,.045,d/2-.2)},vu={},Wh='"Montserrat",Arial,sans-serif',Qi=(i,r,c,l)=>vu[i]||(vu[i]=(()=>{let f=document.createElement("canvas"),p=200;f.width=r*p,f.height=c*p;let v=f.getContext("2d");v.scale(p,p),l(v,r,c);let b=new is(f);b.colorSpace=xi,b.anisotropy=8;let S=new ri({map:b,roughness:.45,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});return S.w=r,S.h=c,S.t=b,S})()),hi=(i,r,c,l,f,p=0)=>{let v=new mt(new ln(r.w,r.h),r);return v.position.set(c,l,f),v.rotation.y=p,v.receiveShadow=!0,i.add(v),v},ui=(i,r,c,l,f,p,v,b="center")=>{i.fillStyle=p,i.textAlign=b,i.textBaseline="middle",i.font=`700 ${f}px ${Wh}`;let S=i.measureText(r).width;v&&S>v&&(i.font=`700 ${f*v/S}px ${Wh}`),i.fillText(r,c,l)},Om=(i,r,c,l,f)=>{i.fillStyle=f;for(let p=0;p<3;p++)i.save(),i.translate(r,c),i.rotate(p*d/3),i.fillRect(-l*.3,-l,l*.6,l*2),i.restore()},qh=new ei({color:"#2a6bff",toneMapped:!1}),cs=(i,r,c,l,f=.2,p=.7)=>{let v=new mt($.box,qh);v.position.set(r,c,l),v.scale.set(f,.13,p),i.add(v)},Xh=i=>Qi("amb"+i,1.6,1.1,(r,c,l)=>{let f=b=>i?c-b:b,p=(b,S,A,E,F)=>{r.fillStyle=b,r.fillRect(u(f(S),f(E)),A,o(E-S),F)},v=(b,S)=>{r.fillStyle=b,r.beginPath(),S.forEach(([A,E],F)=>F?r.lineTo(f(A),E):r.moveTo(f(A),E)),r.fill()};p("#fbfbf6",0,0,c,.55),p("#f5e98e",0,.55,c,.55),p("#1b2733",.42,.2,c,.34),v("#f5e34a",[[.1,.55],[.3,.55],[.52,0],[.32,0]]),v("#35a8dc",[[.02,.55],[.1,.55],[.32,0],[.24,0]]),v("#35a8dc",[[.3,.55],[.38,.55],[.6,0],[.52,0]]),p("#ee5a24",0,.55,c,.13),v("#35a8dc",[[.08,.98],[.15,.98],[.25,.72],[.18,.72]]),v("#35a8dc",[[.24,.98],[.31,.98],[.41,.72],[.34,.72]]),Om(r,f(1.08),.37,.12,"#35a8dc"),ui(r,"UNITÀ MOBILE DI SOCCORSO",f(1.08),.1,.1,"#1b84bd",.98),ui(r,"MISERICORDIA",f(.98),.78,.17,"#1179b5",1.06),ui(r,"ARICCIA",f(.98),.95,.17,"#1179b5",.8),p("#3a3f46",0,1.05,c,.05)}),_u=i=>(pe(i,r=>{da(r,"#f5e98e","#ee5a24"),r.box("#fbfbf6",-.2,.94,0,2.11,.41,1.01),r.box("#fbfbf6",-1.1,1.34,0,.3,.14,.9),r.box("#3a3f46",1.2,.2,0,.2,.2,1.02)}),hi(i,Xh(0),-.46,.8,.532),hi(i,Xh(1),-.46,.8,-.532,d),cs(i,.45,1.42,0,.24,.86),hi(i,Qi("ambd",.96,1,(r,c)=>{r.fillStyle="#f5e98e",r.fillRect(0,0,c,1),r.fillStyle="#1b2733",r.fillRect(.08,.1,.36,.32),r.fillRect(.52,.1,.36,.32),r.fillStyle="#ee5a24",r.fillRect(0,.5,c,.12),ui(r,"MISERICORDIA",.48,.75,.14,"#1179b5",.86),ui(r,"ARICCIA",.48,.9,.12,"#1179b5",.6)}),-1.262,.8,0,-d/2),i),Yh=new Image,Zh=[];Yh.onload=()=>Zh.forEach(([i,r,c,l,f])=>{r.drawImage(Yh,c-f,l-f,f*2,f*2),i.t.needsUpdate=!0});let Mo=(i,r,c,l,f,p,v)=>vu[i]||(()=>{let b,S=Qi(i,r,c,(A,E,F)=>{b=A,l(A,E,F)});return Zh.push([S,b,f,p,v]),S})(),Jh=(i,r)=>{let c=l=>r?2-l:l;return(i==="pc"?Mo:Qi)(i+r,2,1,l=>{let f=(p,v,b,S,A)=>{l.fillStyle=p,l.fillRect(u(c(v),c(S)),b,o(S-v),A)};if(f("#c4242b",0,0,2,1),i==="pc"){f("#c9ced3",1.5,.2,1.92,.62);for(let p=0;p<9;p++)f("#a9b0b7",1.5,.24+p*.066,1.92,.02);f("#a81d24",.06,.3,1.42,.03),f("#a81d24",.06,.5,1.42,.03),ui(l,"PROTEZIONE CIVILE",c(.98),.12,.17,"#fff",1.84),ui(l,"CITTÀ DI GENZANO DI ROMA",c(.9),.68,.12,"#fff",1.02),f("#fff",0,.9,2,.05),f("#ffd21f",0,.95,2,.05)}else f("#e8ecf0",0,.36,2,.26),ui(l,"VIGILI DEL FUOCO",c(1),.5,.23,"#c4242b",1.86),f("#c9ced3",.08,.68,.9,.24),f("#c9ced3",1.05,.68,1.9,.24),f("#ffd21f",0,.95,2,.05)},c(.2),.68,.15)},On=(i,r)=>{if(pe(i,c=>{zs(c,"#c4242b"),c.box("#c4242b",-.5,.46,0,2,1,1.04),c.box("#c9ced3",-.5,1.46,.42,2,.08,.06),c.box("#c9ced3",-.5,1.46,-.42,2,.08,.06),c.box("#e8ecf0",1.72,.33,0,.06,.16,1.04),r==="vf"?c.box("#c9ced3",-.4,1.5,0,2.3,.08,.4):c.a("cyl","#222",-1.2,1.55,0,.16,.4,.16,d/2)}),hi(i,Jh(r,0),-.5,.97,.527),hi(i,Jh(r,1),-.5,.97,-.527,d),cs(i,1.2,1.53,0,.2,.8),r==="pc")for(let c of[1,-1])hi(i,Mo("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*c,c>0?0:d);return i},ma=i=>{pe(i,c=>{let l="#2c4d38";c.box(l,0,.3,0,2.1,.42,.92),c.box(l,-.02,.72,0,1,.36,.88),c.box("#26313e",-.02,.76,0,1.03,.26,.78),c.box("#26313e",-.02,.76,0,.84,.26,.9),c.box("#f0ead8",-.02,1.08,0,1.06,.06,.92),c.box("#1b1c1f",1.07,.26,0,.08,.16,.94),c.box("#5b646b",1.055,.42,0,.03,.24,.5);for(let f of[-1,1])c.box("#fff6cf",1.055,.46,f*.35,.04,.15,.15),c.box("#c22",-1.055,.42,f*.38,.03,.16,.1),c.a("cyl","#22372a",-.55,.95,f*.42,.02,.5,.02),c.a("cyl","#22372a",-1,.95,f*.42,.02,.5,.02),c.box("#22372a",-.78,1.18,f*.42,.5,.04,.04);c.box("#b5222a",-.66,.72,0,.26,.34,.66),c.a("cyl","#1b1c1f",-.92,.9,0,.17,.5,.17,d/2),c.a("cyl","#777",-.92,.9,0,.05,.56,.05,d/2),Di(c,[-.68,.68],.42,.26)});for(let c of[1,-1])hi(i,Qi("def",1.9,.36,(l,f)=>{ui(l,"PROTEZIONE CIVILE",f/2,.13,.2,"#fff",1.3),ui(l,"GENZANO DI ROMA",f/2,.29,.1,"#fff",1)}),0,.55,.466*c,c>0?0:d);return hi(i,Mo("cofano",.46,.46,()=>{},.23,.23,.21),.78,.727,0).rotation.set(-d/2,0,d/2),cs(i,.3,1.18,.28,.12,.12),cs(i,.3,1.18,-.28,.12,.12),i},$h=i=>{pe(i,r=>{zs(r,"#eef1f4"),r.box("#2f9a57",1.22,1.44,0,.86,.07,1.1),r.box("#8b949c",1.72,.32,0,.06,.24,1.04),r.a("cyl","#f4f6f8",-.6,1.05,0,.52,2.2,.52,0,0,d/2);for(let c of[-1.4,.2])r.a("cyl","#2b6fd1",c,1.05,0,.53,.07,.53,0,0,d/2);r.box("#777",-1.75,.5,0,.1,.3,.1)});for(let r of[1,-1])hi(i,Qi("act",1.5,.4,(c,l)=>{ui(c,"PROTEZIONE CIVILE",l/2,.13,.19,"#12407f",1.44),ui(c,"ACQUA POTABILE",l/2,.31,.13,"#1d9ad6",1)}),-.6,1.08,.535*r,r>0?0:d),hi(i,Mo("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*r,r>0?0:d);return cs(i,1.2,1.56,0,.2,.8),i},zn=(i,r,c,l,f,p=1)=>{let v=ye(r,c,l);v.rotation.y=f,v.scale.setScalar(p),v.mezzo=1;let b=Vt(r,l);return b&&(ht[b]||(ht[b]=[])).push(v),i(v)},Kh=["#00b84a","#ffe500","#ff7a00","#f0001c"],So=1,zm=Kh.map((i,r)=>{let c=new mt(new na(.5,.5,.16,28),new ei({color:i,toneMapped:!1,fog:!1}));return c.rotation.x=d/2,c.position.set(-13,10.2-r*1.22,15.86),X.add(c),c}),ga=(i,r,c,l,f,p,v)=>{i.box(p,0,-.12,0,r,.12,c),i.box(f,0,0,-c/2+.06,r,l,.12);for(let b of[-1,1])i.box(f,b*(r/2-.06),0,0,.12,l,c);v(i)};pe(X,i=>{i.in(3.4,4.6,18.6,.12),i.box("#b9aa92",0,-1,0,5,1,3.6),ga(i,5,3.6,1.7,"#f3e2c0","#b98a5b",r=>{r.box("#fff",-1.8,0,-1.4,1,.75,.6),r.box("#c9ced3",-.9,0,-1.4,.7,1.3,.6),r.box("#8a5a36",.6,.62,-.2,1.3,.08,.8);for(let c of[.05,1.15])for(let l of[-.5,.1])r.box("#8a5a36",c,0,l,.07,.62,.07);j(r,.6,0,-.95,0,{c:"#2e86ab",k:"av"}),j(r,1.6,0,.1,-1.3,{c:"#6a4c93",lu:1,k:"av"}),j(r,-.3,0,.3,.9,{c:"#f2b134",s:.7}),r.box("#fff",.5,.7,-.15,.5,.02,.35),r.box("#5a3825",2.38,0,.9,.1,1.3,.7),r.box("#33506b",-1.4,.8,-1.7,.7,.6,.05)}),i.in(0,1.82,0),ga(i,5,3.6,1.6,"#e7c9b0","#a87848",r=>{r.box("#eae6dc",-1.5,0,-.8,1.2,.4,1.9),r.box("#3b6ea5",-1.5,.4,-.5,1.24,.08,1.3),r.box("#fff",-1.5,.4,-1.45,.8,.14,.35),r.box("#8a5a36",1.6,0,-1.45,1,1.35,.5),r.box("#33506b",.3,.6,-1.7,.8,.7,.05),r.box("#c0392b",.7,.01,.3,1.4,.02,1)}),i.in(0,1.6,-.4),ze(i,5,3.6,0,"#b2543a"),i.out(),i.out(),i.out()});let yu=ye(9.9,4.45,22.6);yu.scale.setScalar(1.5),pe(yu,i=>{i.a("cap","#e8590c",0,.55,0,.42,.24,.3),i.box("#e8590c",0,.02,0,.8,.62,.52),i.box("#c44a00",0,.1,.27,.6,.42,.14),i.box("#ffe08a",0,.36,.35,.5,.05,.02);for(let r of[-1,1])i.box("#5b2a0c",r*.22,.1,-.29,.1,.8,.06);i.cyl("#d8d2c0",0,-.06,0,1,.06)});let bu=[["Acqua",i=>{i.cyl("#6fc3ee",0,0,0,.12,.5),i.cyl("#1f6fb2",0,.5,0,.06,.1)}],["Torcia",i=>{i.cyl("#333",0,0,0,.08,.4),i.cyl("#f2b134",0,.4,0,.13,.14)}],["Radio a pile",i=>{i.box("#b5322a",0,0,0,.5,.32,.16),i.a("cyl","#222",-.12,.16,.09,.1,.03,.1,d/2),i.cyl("#ddd",.2,.3,0,.012,.4)}],["Pronto soccorso",i=>{i.box("#fff",0,0,0,.5,.36,.2),i.box("#0a8a43",0,.15,.11,.24,.07,.02),i.box("#0a8a43",0,.065,.11,.07,.24,.02)}],["Medicine",i=>{i.cyl("#f08a24",0,0,0,.12,.3),i.cyl("#fff",0,.3,0,.13,.09)}],["Documenti",i=>{i.box("#1d4f91",0,0,0,.38,.5,.05),i.box("#e9d9a0",0,.18,.03,.2,.14,.01)}],["Cibo",i=>{i.cyl("#c9ced3",0,0,0,.16,.3),i.cyl("#3b8f5a",0,.05,0,.163,.2)}]].map(([i,r],c)=>{let l=ye(0,.5,0,yu);pe(l,r);let f=document.createElement("b");return f.textContent=i,f.hidden=!0,s("targhe").append(f),{g:l,e:f,i:c}});{let i={c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"},r=(c,l)=>h(be(c,l),0);qi("casa",r,[[6.6,20.2,2,-2.6],[8.3,23.3,3,d/2-.2,"gin"],[7.2,22.4]],{...i,k:"por",cas:"#6fc3ee"},0,1,{gin:c=>j(c,0,0,0,0,{...i,k:"gin"})}),qi("casa",r,[[6.9,20.9,1.5,-2.6],[11.6,24.2,3.5,-2.4,"gin"],[9.6,24.6],[7.4,22.8]],{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"por",cas:"#c9ced3"},3,1,{gin:c=>j(c,0,0,0,0,{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"gin"})})}let Mu=ye(-34,14.5,10),Qh=new ri({color:"#5f6b7a",roughness:1,transparent:!0,opacity:0});for(let i=0;i<26;i++){let r=new mt($.sph,Qh);r.position.set(x(-9,9),x(-.8,1.6),x(-7,7)),r.scale.set(x(2,4),x(1.2,2.1),x(2,3.4)),Mu.add(r)}let Su=new mt((()=>{let i=new Ke,r=0,c=0;for(let l=0;l<7;l++){let f=r+x(-1.1,1.1),p=c-1.65,v=m(f-r,p-c);i.a("box","#fff",(r+f)/2,(c+p)/2,0,.16,v+.1,.16,0,0,-Math.atan2(f-r,c-p)*-1),r=f,c=p}return i.geo()})(),new ei({color:"#fdfbe6"}));Su.position.set(-38,14,8),X.add(Su);let Bn=ye(-37,2.35,12.5);pe(Bn,i=>{i.a("sph","#f4f1ea",0,.12,0,1.1,.36,.4),i.box("#a4703f",0,.36,0,1.5,.05,.5),i.cyl("#c9ab7b",0,.3,0,.04,2.4),i.a("tet","#fff",.42,.65,0,.8,1.8,.03)});let Bm=[[-28.6,17,-25.7,14.6,0,{c:"#f2b134",lu:1}],[-29.4,17.6,-26.2,15.1,.05,{c:"#c0392b",s:.75}],[-30.6,18.4,-26.5,14.3,.02,{c:"#2e86ab"}],[-31.8,18.8,-26.9,15.6,.1,{c:"#3b8f5a",lu:1}]].map(([i,r,c,l,f,p])=>({...ot(v=>j(v,0,0,0,0,{k:"cam",...p})),a:i,b:r,c,d:l,k:f})),To=ye(29,1.62,9.6);pe(To,i=>zi(i,0,0,0,d/2-.1,"#2f7ac0"));let Ao=ye(0,-60,0);pe(Ao,i=>{for(let r of[-1,1])i.a("cap","#e8590c",0,.16,r*.42,.16,.52,.16,0,0,d/2);i.a("cap","#e8590c",.85,.2,0,.16,.18,.16,d/2),i.box("#33302c",-.05,.06,0,1.7,.08,.7),i.box("#22272d",-1.05,.1,0,.2,.5,.26),j(i,.45,.14,0,d/2,{...ci,k:"sal",v:"#ff7a1a"}),j(i,-.6,.14,.05,d/2,{...ci,k:"man",v:"#ff7a1a"})});let jh=new ns([[45.5,24],[41,18.5],[36.6,15],[31.5,14.9],[28.4,15.4],[27.6,12.6],[29.8,11.6],[34,12.6],[38.2,15.6],[42.5,20.5]].map(([i,r])=>new q(i,0,r)),!0),ed=[],Tu=ye(44,5.05,9);pe(Tu,i=>{for(let r=0;r<3;r++){i.in(r*3.1,0,0),i.box("#2b2f36",0,.08,0,2.7,.12,.8),i.box("#8b949c",0,.18,0,2.95,.04,1.02);for(let c of[-1,1]){i.box("#e8ecf0",0,.2,c*.5,2.95,.48,.05),i.box("#1c4f9c",0,.3,c*.515,2.97,.22,.05),i.box("#e8ecf0",0,1.12,c*.5,2.95,.18,.05);for(let l=0;l<=4;l++)i.box("#e8ecf0",-1.45+l*.725,.6,c*.5,.07,.6,.05)}for(let c of[-1,1])i.box("#e8ecf0",c*1.46,.2,0,.05,1.05,1);i.box("#c9ced3",0,1.26,0,2.95,.1,1.05);for(let c of[-.95,0,.95])for(let l of[-1,1])i.a("cyl","#1b1c1f",c,.06,l*.36,.13,.06,.13,d/2);for(let c=0;c<4;c++)(r*4+c)%5!==4&&j(i,-1.08+c*.725,.2,.12-c%2*.3,c%2?.4:-.5,{s:.7,k:(r+c)%4===1?"tel":"",lu:c%2,c:Re[(r*3+c)%Re.length],pe:V[(r+c)%4],h:Ee[(r*2+c)%5]});i.out()}for(let r of[-1.5,7.7])for(let c of[-.3,.3])i.box("#fff6cf",r,.4,c,.04,.12,.18);i.box("#26313e",-1.495,.72,0,.03,.4,.8),i.box("#26313e",7.695,.72,0,.03,.4,.8)});let kn=52.4,ls=i=>i<4.6||i>13.4?3.76:i<7.9?g(3.76,5.18,(i-4.6)/3.3):i>10.1?g(5.18,3.76,(i-10.1)/3.3):5.18;pe(X,i=>{i.in(kn,0,0),i.box("#5a5f68",0,5.08,9,2.3,.1,2.24);for(let r of[-.4,.4])i.box("#9aa3ab",0,5.17,9+r,2.3,.03,.09);for(let r of[-1,1]){i.a("box","#5a5f68",0,4.42,9+r*2.75,2.3,.1,3.62,r*.404);for(let c=0;c<7;c++){let l=1.3+c*.47;i.box("#b99a70",0,3,9+r*l,2.2,h(.1,ls(9+r*(l+.24))-3.1),.48)}for(let c of[-1,1])i.a("box","#e8ecf0",c*1.05,4.49,9+r*2.75,.07,.02,3.6,r*.404);i.box("#5a5f68",0,3.68,9+r*5.1,2.3,.07,1.5),i.box("#fff",0,ls(9+r*1.75)+.05,9+r*1.75,2.1,.02,.12)}for(let r of[-1,1]){let c=9+r*1.62;i.cyl("#e8ecf0",r*1.35,4.3,c,.05,2.5);for(let l of[.6,-.6])i.a("box","#fff",r*1.35,6.75,c+r*.06,.1,.62,.03,0,0,l);for(let l of[.6,-.6])i.a("box","#d3202a",r*1.35,6.75,c+r*.075,.1,.2,.02,0,0,l);i.box("#1b1c1f",r*1.35,6.05,c+r*.03,.36,.42,.08),i.box("#f2d21f",r*1.35-0,5.45,c+r*.05,.42,.34,.03),i.box("#1b1c1f",r*1.35,5.53,c+r*.07,.3,.05,.01),i.box("#1b1c1f",r*1.35,5.64,c+r*.07,.3,.05,.01),i.box("#8b949c",r*1.2,4.7,c,.24,.75,.24)}i.out(),i.box("#cfc4b0",25.2,4.35,10.95,5.4,.66,1.75),i.box("#f2d21f",25.2,5.01,10.3,5.4,.02,.12);for(let r of[23,27.4])i.box("#b99a70",r,1.5,11,.6,2.9,1.2);for(let r of[23.4,26.9])i.cyl("#2d3b45",r,5,11.6,.05,1.7);i.box("#1746a2",25.15,6.45,11.6,3.7,.42,.06),i.box("#8a5a36",27.2,5.25,11.35,.9,.06,.35);for(let r of[-.35,.35])i.box("#333",27.2+r,5,11.35,.05,.25,.3);for(let r=0;r<7;r++)i.box("#8b949c",46.7,3.75+r*.18,12.4-r*.3,.9,.05,.28);i.a("cyl","#c9ced3",47.12,4.9,11.5,.025,2.3,.025,-.98)}),ed.push(()=>gi("STAZIONE",3.5,.36,25.15,6.67,11.64,0,"#1746a2"));let td=new ei({color:"#5a0008",toneMapped:!1});for(let i of[-1,1]){let r=new mt($.sph,td);r.position.set(kn+i*1.35,6.27,9+i*1.7),r.scale.setScalar(.12),X.add(r)}let id=i=>{let r=ye(kn+i*1.2,5.35,9+i*1.62);return pe(r,c=>{for(let l=0;l<7;l++)c.box(l%2?"#fff":"#d3202a",-i*(.2+l*.34),-.04,0,.34,.08,.06)}),r},us=[id(-1),id(1)],ks=ye(0,-60,0),xa=ye(0,-60,0);pe(ks,i=>{zi(i,0,0,0,0,"#2f9e57"),j(i,.05,.2,-.18,d/2,{s:.62,k:"sed",c:"#f2b134",pe:V[0],h:Ee[0]})}),pe(xa,i=>zi(i,0,0,0,0,"#e8e6df"));for(let i of[ks,xa])i.rotation.order="YXZ";let nd=ot(i=>j(i,0,0,0,0,{k:"cam",c:"#f2b134",pe:V[0],h:Ee[0]})),wo=ye(0,-60,0);pe(wo,i=>j(i,0,0,0,0,{k:"tel",c:"#f2b134",pe:V[0],h:Ee[0]}));let Eo={c:"#ff7a1a",g:"#ff7a1a",st:"#f4f6f8",e:"#ffffff",pe:"#e0b48c",h:"#222"},ur=ye(0,-60,0);pe(ur,i=>{i.box("#2b2f36",0,.08,0,2.5,.16,.8),i.box("#e8a317",0,.24,0,2.6,.62,.98),i.box("#b5222a",0,.34,0,2.62,.14,1),i.box("#e8a317",-.4,.86,0,1.1,.5,.96),i.box("#26313e",-.4,.92,0,1.13,.3,.8),i.box("#26313e",-.4,.92,0,.85,.3,.99),i.box("#c9ced3",-.4,1.36,0,1.2,.06,1);for(let r of[-.8,0,.8])for(let c of[-1,1])i.a("cyl","#1b1c1f",r,.1,c*.38,.17,.06,.17,d/2);i.box("#444",1.4,.24,0,.3,.1,.14),j(i,-.4,.35,0,d/2,{...Eo,s:.72,k:"man"})});let fy=[ur],km=[[24.1,23.4],[24.4,24.2],[25,25.7],[25.6,26.4],[26.9,25],[27.1,27]].map(([i,r],c)=>({...ot(l=>j(l,0,0,0,0,{k:"cam",lu:c%2,s:c===3?.72:1,c:Re[c%Re.length],pe:V[c%4],h:Ee[(c+1)%5]})),a:i,c:r,z:10.75+c%2*.5,i:c})),sd=ye(0,0,0);pe(sd,i=>{j(i,22.9,5.02,11.3,1.3,{...Nt,k:"man",ma:(r,c,l,f)=>r.cyl("#6fc3ee",c,l-.03,f+.05,.04,.18)}),j(i,26.9,5.02,11.55,-2.2,{...Nt,k:"av",lu:1}),i.box("#c0563b",26.75,5.62,11.25,.4,.08,.3),i.box("#2f7ac0",22.7,5.02,11.65,.5,.35,.3)});let Co=ye(44.6,3.7,11.9),Ro=ye(0,2.35,0,Co);pe(Co,i=>{i.cyl("#6b4a30",0,0,0,.17,2.4)}),pe(Ro,i=>{i.cyl("#6b4a30",0,0,0,.14,1.5),[[0,1.7,0,.95,"#4c7631"],[.55,1.35,.1,.65,"#5c8a3a"],[-.5,1.4,-.1,.65,"#547f35"],[0,2.3,0,.65,"#6b9a43"]].forEach(([r,c,l,f,p])=>i.a("ico",p,r,c,l,f,f*.85,f,0,r*7,0,.3))});let Vm=(i,r,c,l)=>{i.box("#e8590c",r-.1,c-.06,l+.08,.16,.18,.26),i.box("#c9ced3",r-.1,c,l+.42,.03,.09,.5)},ad=[[[47.4,14],[46.7,12.6],[46.7,10.6],[45.5,9.5]],[[48,14.4],[46.7,12.6],[46.7,10.6],[43.6,9.45]],[[48.6,14.2],[46.7,12.6],[46.7,10.5],[46.5,9.3]]].map((i,r)=>{let c=r===2?Eo:ci,l=ot(p=>j(p,0,0,0,0,{...c,k:"cam"})),f=ye(0,-60,0);return pe(f,p=>j(p,0,0,0,0,{...c,k:r===2?"sal":"spa",ma:r<2?Vm:0})),{w:l,l:f,P:i,i:r}}),rd=new rt(40,0,i=>{let r=ad[x()<.5?0:1].l.position;i.x=r.x+(44.6-r.x)*.5,i.y=r.y+.5,i.z=r.z,i.vx=x(-1,1),i.vz=x(-1,1),i.vy=x(.5,1.6),i.m=i.l=x(.4,.8),i.s=.13,i.r=.93,i.g=.8,i.b=.55,i.a=.95},(i,r)=>{i.vy-=r*6,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r}),Vn={n:0,q:0},Gm=[["Il treno si ferma per un guasto.","I passeggeri restano a bordo. Il personale spiega che cosa succede: nessuno scende sui binari.","Arriva un locomotore di soccorso e aggancia il treno.","Il treno viene portato in stazione, piano piano.","In stazione i volontari danno acqua e coperte a chi ha aspettato."],["Un’auto entra sui binari, ma davanti c’è la fila e non riesce a uscire.","Suona la campanella, luce rossa: le sbarre si chiudono davanti e dietro.","Che cosa fare? Avanti, abbattendo la sbarra! Così l’auto esce dai binari.","La sbarra abbattuta attiva i segnali: il treno si ferma prima.","Ora il conducente è al sicuro e avvisa. I tecnici riparano la sbarra. Poi il treno riparte."],["Il temporale fa cadere un albero sui binari.","Il treno viene avvisato e si ferma prima dell’ostacolo.","Arrivano i vigili del fuoco e i tecnici della ferrovia. La linea è ferma, quindi possono lavorare.","Tagliano l’albero con le motoseghe e liberano i binari.","Linea libera: il treno riparte piano."]],Hm=[24,26,24],Wm=[[.14,.32,.5,.74],[.2,.36,.52,.74],[.14,.32,.48,.76]],qm=[[{x:33,y:5.4,z:10,r:21,t:.05,p:1.03}],[{x:49.6,y:5.1,z:10,r:14.5,t:.42,p:.98}],[{x:42.8,y:5.2,z:9.8,r:13.5,t:.72,p:.9}]],Io=-1,od=(i,r,c)=>{let l=ls(r);i.position.set(kn,l+.02,r),i.rotation.set(0,-d/2,Math.atan2(ls(r+.4)-ls(r-.4),.8))},Ym=[[[56.4,12.9],[53.6,12.6],[53.5,11.4]],[[57,13.2],[54.2,13],[54.1,11.5]]].map((i,r)=>{let c=ot(f=>j(f,0,0,0,0,{...Eo,k:"por",cas:r?0:"#d3202a"})),l=ye(0,-60,0);return pe(l,f=>j(f,0,0,0,0,{...Eo,k:"gin",lu:r})),{w:c,l,P:i,r:d+.3}}),cd=[];for(let i=0;i<46;i++){let r=new Ke,c=x(.35,1.05);r.a("ico",Xe(["#7b5637","#8f6a45","#6b4a2f","#94836d"]),0,0,0,c,c*.75,c,x(3),x(3),0,.5);let l=r.mesh();cd.push({m:l,x:26+x(-3,3),z0:x(-34,-28.5),z1:x(-23,-17.6),k:x(0,.35),r:x(3,9)})}let Au=ye(29.8,be(29.8,-22.5),-22.5);pe(Au,i=>{i.cyl("#7a5a3c",0,-.3,0,.09,3.4),i.box("#7a5a3c",0,2.7,0,1.3,.1,.1)}),pe(X,i=>{zi(i,17.6,be(17.6,-18.6)+.05,-18.6,0,"#e8e6df")});let Zm=[[30.4,-18.6,34.9,-18.6,0,{c:"#c0392b"}],[31,-19.3,35.8,-19.4,.05,{c:"#f2b134",s:.75}],[28.6,-16.6,34.2,-17.4,.02,{c:"#33698f",lu:1}],[22.4,-17,16.6,-16.9,0,{c:"#2e86ab"}],[21.6,-16.2,15.6,-16,.06,{c:"#6a4c93",lu:1}]].map(([i,r,c,l,f,p])=>({...ot(v=>j(v,0,0,0,0,{k:"cam",...p})),a:i,b:r,c,d:l,k:f})),wu=[];[[11.6,-11,.25,3,3,3,{m:"#e2a878"}],[22.4,-10.6,-.25,3,3,3,{m:"#e9c98f"}],[23.4,-5.8,-.5,2.6,2.6,2,{m:"#f0dcb4"}]].forEach(([i,r,c,l,f,p,v])=>{let b=ye(i,5.6,r);pe(b,S=>Je(S,0,0,0,c,l,f,p,v)),wu.push(b)});{let i=ye(17,5.6,-11);wu.push(i),pe(i,r=>{r.box("#b9aa92",0,-1,0,5.2,1,3.6);for(let c=0;c<3;c++)r.in(0,c*1.75,0),ga(r,5.2,3.6,1.63,["#f3e2c0","#dcd3e6","#d6e3d2"][c],"#b98a5b",l=>{if(c)if(c==1){l.box("#eae6dc",-1.4,0,-.7,1.4,.4,2),l.box("#c0563b",-1.4,.4,-.4,1.44,.08,1.4),l.box("#7d5433",1.5,0,-1.4,1.3,1.35,.4);for(let f=0;f<5;f++)l.box(Re[f],1.05+f*.22,.75,-1.2,.14,.4,.16)}else l.box("#3b6ea5",0,0,-1.1,2,.45,.8),l.box("#3b6ea5",0,.45,-1.42,2,.45,.2),l.box("#222",1.9,.6,-1.68,1,.6,.06);else{l.box("#8a5a36",0,.78,.4,1.9,.12,1.2);for(let f of[-.85,.85])for(let p of[-.08,.88])l.box("#6d4526",f,0,p,.13,.78,.13);j(l,-.38,0,.5,.2,{k:"giu",c:"#c0392b",s:.86}),j(l,.4,0,.45,-.2,{k:"giu",c:"#2e86ab",s:.72}),l.box("#7d5433",2.1,0,-1.3,.7,1.4,.5),l.box("#fff",-2,0,-1.35,.8,.8,.5)}}),r.out();r.in(0,5.25,-.2),ze(r,5.2,3.6,0,"#a3492f"),r.out()})}let Jm=pe(X,i=>{for(let r=0;r<4;r++){let c=13+r*2.4,l=-6.4+x(2);for(let f=0;f<6;f++){let p=x(-.7,.7)+r,v=x(.5,.9);i.box("#2b2624",c+a(p)*v/2,5.6,l+n(p)*v/2,v,.035,.09,-p),c+=a(p)*v,l+=n(p)*v}}}),$m=[[17.4,-3.4,{c:"#2e86ab"}],[18.3,-3,{c:"#f2b134",s:.72}],[15.6,-2.6,{c:"#6a4c93",lu:1}],[19.8,-2.2,{c:"#3b8f5a"}]].map(([i,r,c],l)=>{let f={pe:V[l%4],h:Ee[l],g:"#34435e",...c},p=ye(i,5.62,r);return pe(p,v=>j(v,0,0,0,l*1.4,{...f,k:"giu"})),{g:p,w:ot(v=>j(v,0,0,0,0,{...f,k:"cam"})),x:i,z:r,i:l}}),ld=[];for(let i=0;i<14;i++){let r=new Ke;r.box("#b2543a",0,0,0,.34,.09,.24);let c=r.mesh();ld.push({m:c,x:x(12.5,21.5),z:x(-8.8,-7.6),y:x(9,11),d:x(1.5),k:0})}let Gn=ye(0,0,0);pe(Gn,i=>{i.a("sph","#f2c230",0,0,0,1,.62,.6),i.a("sph","#26313e",.5,.08,0,.6,.45,.5),i.a("cyl","#d3202a",-1.5,.12,0,.12,2,.12,0,0,d/2),i.box("#d3202a",-2.4,.1,0,.4,.7,.07);for(let r of[-.4,.4])i.box("#444",0,-.85,r,1.6,.05,.05),i.cyl("#444",.3,-.85,r,.03,.5),i.cyl("#444",-.3,-.85,r,.03,.5);i.cyl("#444",0,.55,0,.06,.3)});let ud=ye(0,.88,0,Gn);pe(ud,i=>{i.box("#333",0,0,0,4.8,.03,.16),i.box("#333",0,0,0,.16,.03,4.8)});let fd=ye(0,-3,0,Gn);pe(fd,i=>{i.cyl("#ff7a1a",0,0,0,.4,.6),i.cyl("#333",0,.6,0,.015,2)});let Km=new rt(70,0,i=>{i.x=Gn.position.x+x(-.3,.3),i.y=Gn.position.y-3.1,i.z=Gn.position.z+x(-.3,.3),i.l=1.1,i.s=x(.4,.9),i.r=.75,i.g=.9,i.b=1,i.a=.6},(i,r)=>{i.y-=r*7,i.s+=r,i.a-=r*.4});zn(i=>On(i,"pc"),-22.4,be(-22.8,-9),-9.6,1.2),zn(ma,-20.6,be(-20.6,-5.4)+.05,-5.4,2.2),pe(X,i=>{let r=(c,l,f,p,v)=>oi(i,c,be(c,l),l,f,p,Object.assign({e:"#1b1c1f"},v));r(-25.3,-10.6,-2,"naso",{ma:lr}),r(-24.6,-10,-2,"naso"),r(-23.6,-8,2.2,"av"),r(-25.4,-12.8,-1.9,"spa",{ma:(c,l,f,p)=>{c.a("cyl","#8a5a36",l-.1,f-.12,p+.1,.02,.9,.02,.8),c.box("#33302c",l-.1,f-.5,p+.38,.26,.02,.3)}})});let Eu=cr([-25.75,be(-25.3,-10.6)+.95,-10.85],[-32.4,be(-32.4,-13.8)+1.1,-13.8],1.5,110,.7);bo([[-23.2,be(-23,-9)+.5,-9],[-23.8,be(-23.8,-9.6)+.08,-9.4],[-24.5,be(-24.5,-9.6)+.5,-9.9],[-25.6,be(-25.3,-10.6)+.88,-10.8]]);let fs=ye(-8.5,9.05,-25.4);On(fs,"pc"),pe(fs,i=>{i.a("tet","#ff7a1a",-.75,2.05,0,1.7,-.55,1.1),i.box("#eef4fb",-.75,2,0,1.5,.1,.86),i.box("#ff7a1a",-1.68,.5,0,.24,.9,.4),i.a("box","#ff7a1a",2.15,.42,0,.12,.72,2.1,0,.32,-.15),i.box("#444",1.9,.3,0,.4,.12,.4)});let hd=ye(-1.86,.42,0,fs);pe(hd,i=>{i.cyl("#c9ced3",0,0,0,.3,.05);for(let r=0;r<4;r++)i.box("#8b949c",a(r*d/2)*.15,.05,n(r*d/2)*.15,.26,.06,.03,-r*d/2)});let dd=new rt(B?260:420,0,i=>{K.set(-1.9,.5,0).applyMatrix4(fs.matrixWorld),i.x=K.x,i.y=K.y,i.z=K.z;let r=fs.rotation.y+d+x(-1.15,1.15),c=x(1.6,4.4);i.vx=a(r)*c,i.vz=-n(r)*c,i.vy=x(.6,1.9),i.m=i.l=x(3,5),i.s=x(.13,.22);let l=x(.86,1);i.r=l,i.g=l*.97,i.b=l*.9,i.a=1},(i,r)=>{i.y>9.1&&(i.vy-=r*7,i.x+=i.vx*r,i.z+=i.vz*r,i.y=h(9.1,i.y+i.vy*r)),i.a=u(1,i.l*1.2)*(i.x>-9.6&&i.x<10?1:0)}),Vs=new mt(new ln(18,2.6),new ri({color:"#f6f9ff",roughness:1}));Vs.rotation.x=-d/2,Vs.position.set(0,9.07,-25.4),Vs.receiveShadow=!0,X.add(Vs);let Cu=i=>{let r=i<.45?i/.45:1,c=i<.45?0:(i-.45)/.55;return c?[g(re[1][0],re[2][0],c),g(re[1][1],re[2][1],c)]:[g(re[0][0],re[1][0],r),g(re[0][1],re[1][1],r)]},pd=(i,r,c,l,f)=>{let p=[],v=[];for(let F=0;F<=30;F++){let Y=g(i,r,F/30),[J,Z]=Cu(Y),oe=c*(.55+.45*Y)*(1+.12*D(F*.7,3));for(let se=0;se<=6;se++){let _e=J+(se/6-.5)*2*oe;if(p.push(_e,be(_e,Z)+.07,Z),F<30&&se<6){let $e=F*7+se,It=$e+6+1;v.push($e,It,$e+1,It,It+1,$e+1)}}}let A=new Zt;A.setAttribute("position",new Mt(p,3)),A.setIndex(v),A.computeVertexNormals();let E=new mt(A,new ri({color:l,roughness:1,transparent:!0,opacity:f,side:Ci,polygonOffset:!0,polygonOffsetFactor:-3}));return E.receiveShadow=!0,X.add(E),E},Qm=pd(0,.93,2.7,"#fbfdff",1),md=pd(0,.95,2.5,"#c9d8ea",1);md.visible=!1;let gd=B?70:110,Gs=new Za($.ico,new ri({color:"#f4f8fd",roughness:.95}),gd);Gs.castShadow=Gs.receiveShadow=!0,Gs.frustumCulled=!1,X.add(Gs);let jm=Array.from({length:gd},(i,r)=>({d:x(.34),o:x(-1,1),s:x(.14,.42),f:[-10.4+x(-3,3),-31.8+x(-2.4,1.9)],r:x(6)})),Po=(()=>{let i=[],r=[];for(let v=0;v<=9;v++)for(let b=0;b<=22;b++){let S=b/22*e,A=(3.7+D(a(S)*3,n(S)*3+7)*.6)*v/9,E=-10.5+a(S)*A,F=-31.9+n(S)*A*.85;if(i.push(E,be(E,F)+.1+.35*(1-(v/9)**2)*(.7+.3*D(E*1.3,F*1.3)),F),v<9&&b<22){let Y=v*23+b,J=Y+22+1;r.push(Y,Y+1,J,J,Y+1,J+1)}}let f=new Zt;f.setAttribute("position",new Mt(i,3)),f.setIndex(r),f.computeVertexNormals();let p=new mt(f,new ri({color:"#eef4fb",roughness:1,side:Ci}));return p.receiveShadow=!0,p.visible=!1,X.add(p),p})(),e1=(i,r)=>{let c=m(i+10.5,(r+31.9)/.85)/3.7;return be(i,r)+.08+(c<1?.3*(1-c*c)*Po.scale.y:0)},Ru=new rt(B?90:150,0,i=>{let r=_(Xi.q/.2),[c,l]=Cu(_(r-x(.22)));i.x=c+x(-2.3,2.3),i.z=l+x(-.8,.8),i.y=be(i.x,i.z)+x(.2,1),i.m=i.l=x(1.2,2.8),i.s=x(1,2),i.r=i.g=i.b=1,i.a0=x(.35,.7),i.a=0,i.on=1},(i,r)=>{if(!i.on)return i.a=0;i.l<=r&&(i.on=0);let c=1-i.l/i.m;i.y+=r*.7*(1-c),i.z+=r*1.4*(1-c),i.s+=r*1.5,i.a=i.a0*w(0,.12,c)*(1-c)}),Hs={div:1,c:"#d3202a",sp:"#1b1c1f",g:"#1b1c1f",e:"#ffffff",st:"#ffd21f",pe:"#e0b48c",h:"#222"},t1=(i,r,c,l)=>{i.a("cyl","#f2b134",r-.12,c+.1,l,.016,1.7,.016),i.a("cyl","#c9ced3",r-.12,c+.95,l,.018,.1,.018)},i1=(i,r,c,l)=>{i.a("cyl","#e8590c",r-.1,c-.1,l+.1,.02,.85,.02,.8),i.a("box","#c9ced3",r-.1,c-.42,l+.42,.26,.03,.26,.4)},n1=(i,r,c,l)=>{i.box("#f2d21f",r-.1,c-.03,l+.03,.15,.06,.2),i.box("#0b6b34",r-.1,c+.03,l+.03,.1,.01,.12)},Xi={q:0,go:0},Lo=[-10.9,-31.3],s1=[[[-9.2,-25.2],[-12.6,-30.2],[-11.6,-31],[-11.75,-31.1],1.45,"sond"],[[-8.9,-24.6],[-11.4,-30],[-10.8,-30.6],[-10.9,-30.3],d,"scav"],[[-9.6,-24.4],[-10.2,-29.9],[-9.9,-30.6],[-9.95,-31.1],-1.4,"scav"],[[-10,-25],[-8.9,-32.2],[-9.6,-32],[-10.3,-32.25],-.6,"artv"],[[-8.4,-25],[-11.9,-32.2],[-11.4,-32.3],[-11.6,-32.2],.7,"cond"]].map(([i,r,c,l,f,p])=>{let v=ot(A=>j(A,0,0,0,0,{...Hs,k:"cam",z:"#e8590c",ma:p==="sond"||p==="scav"?(E,F,Y,J)=>E.a("cyl","#f2b134",F,Y,J,.02,.8,.02,1.2):0})),b={},S=(A,E)=>{let F=ye(0,-60,0);pe(F,E),b[A]=F};return S("cerca",A=>j(A,0,0,0,0,{...Hs,...p==="artv"?{k:"man",ma:n1}:p==="cond"?{k:"ind"}:{k:"spa",ma:t1}})),S("scava",A=>j(A,0,0,0,0,{...Hs,...p==="scav"||p==="sond"?{k:"spa",ma:i1}:{k:"gin"}})),S("fine",A=>j(A,0,0,0,0,{...Hs,k:p==="artv"?"tel":"gin"})),{w:v,P:b,a:i,b:r,c,d:l,ry:f,k:p}}),xd=ot(i=>{bi(i,0,0,0,0,1.15,"#6b4426"),i.box("#d3202a",0,.42,-.02,.4,.16,.42)}),Do=ye(0,-60,0);pe(Do,i=>{i.box("#e8590c",0,.06,0,.62,.08,1.6);for(let r of[-1,1])i.box("#e8590c",r*.31,.1,0,.05,.16,1.6);i.box("#e8590c",0,.1,.8,.62,.24,.06)});let No=ye(0,-60,0);pe(No,i=>{i.in(0,.2,-.5,0,1,-.75),j(i,0,0,0,0,{k:"sal",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426"}),i.out(),i.a("box","#f2c94c",0,.36,.05,.56,.2,.95,-.05),i.a("box","#fff3b8",0,.47,-.02,.5,.02,.8,-.05)});let Uo=[ot(i=>j(i,0,0,0,0,{k:"cam",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426",z:"#3b8f5a"})),ot(i=>j(i,0,0,0,0,{k:"cam",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}))],Fo=ye(0,-60,0);pe(Fo,i=>j(i,0,0,0,0,{k:"tel",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}));let a1=["Due escursionisti attraversano un pendio ripido.","La valanga scende di colpo. Chi può, scappa di lato.","L’amica chiama il 112. Arriva il soccorso alpino con il cane.","Il cane fiuta la neve. I soccorritori cercano con l’ARTVA, un apparecchio radio, e con le sonde.","Il cane ha trovato il punto: si scava con le pale.","Salvo! Una coperta termica per scaldarlo e il toboga per portarlo a valle."],fr=-1,vd=_u(ye(-24,3.75,42.2)),_d=On(ye(-24,3.75,42.8),"vf"),o1=(i,r,c,l)=>lr(i,r,c,l),c1=(i,r,c,l)=>{i.box("#d3202a",r,c-.3,l,.16,.24,.34),i.box("#fff",r+.085,c-.2,l,.01,.05,.14)},l1=[[[1.2,41.3],[3.75,40.55],i=>j(i,0,0,0,0,{...li,k:"cam",ma:c1}),i=>{j(i,0,0,0,0,{...li,k:"gin"}),i.box("#d3202a",.4,0,.1,.3,.22,.2)},2.2],[[.9,41],[3.6,39.6],i=>j(i,0,0,0,0,{...li,k:"cam",lu:1}),i=>j(i,0,0,0,0,{...li,k:"gin",lu:1}),1.3],[[-2.9,44],[2.5,43.6],i=>j(i,0,0,0,0,{...ci,k:"cam"}),i=>j(i,0,0,0,0,{...ci,k:"naso",ma:o1}),2.45],[[-3.2,44.2],[6.9,42.9],i=>j(i,0,0,0,0,{...ci,k:"cam",ma:(r,c,l,f)=>r.box("#f2b134",c,l-.16,f,.12,.16,.4)}),i=>{j(i,0,0,0,0,{...ci,k:"spa",ma:(r,c,l,f)=>{r.box("#f2b134",c-.12,l-.06,f+.1,.12,.14,.4),r.box("#c9ced3",c-.12,l-.02,f+.4,.05,.06,.3)}})},-2.5]].map(([i,r,c,l,f])=>{let p=ot(c),v=ye(r[0],3.72,r[1]);return v.rotation.y=f,pe(v,l),{w:p,l:v,a:i,z:r,r:f}}),yd=cr([2.75,4.55,43.35],[4.1,4.3,41.6],.35,60,.35,.2),u1=[0,1,2].map(i=>{let r=new mt(new sa(.5,.035,8,30),new ei({color:"#ffffff",transparent:!0}));return r.position.set(1.05,5,39.9),X.add(r),r}),bd=[];for(let i=0;i<7;i++)bd.push(Object.assign(ot(r=>j(r,0,0,0,0,{k:"cam",lu:i%2,s:i%3===2?.72:1,z:Xe(["#e8590c","#3b6ea5","#3b8f5a"])})),{k:i*.05}));{let r=(c,l,f,p)=>{c.in(l,3.72,f,p),c.box("#e8ecf0",0,.2,.06,.4,.05,.4),c.box("#e8ecf0",0,.25,-.14,.4,.36,.05);for(let v of[-1,1])for(let b of[-.1,.22])c.box("#8b949c",v*.17,0,b,.04,.2,.04);c.out()};pe(X,c=>{j(c,18.6,3.72,35.9,.5,{k:"pia",c:"#6a4c93",lu:1}),oi(c,18.15,3.72,36.05,1.2,"man"),j(c,19,3.72,36.35,-.6,{k:"pia",c:"#f2b134",s:.72}),r(c,20.9,33.7,.3),j(c,20.9,3.72,33.7,.3,{k:"sed",c:"#2e86ab",g:"#4c4a48"}),c.box("#fff",21.1,3.72+.24,33.98,.13,.14,.17,.3),j(c,21.35,3.72,34.45,-2.6,{...li,k:"gin"}),c.box("#d3202a",21.9,3.72,34.3,.36,.26,.24),c.box("#fff",21.9,3.72+.09,34.425,.18,.06,.01),c.box("#fff",21.9,3.72+.03,34.425,.06,.18,.01);for(let[l,f,p,v]of[[18.1,33.3,.5,"#d9d4c7"],[18.95,33.05,.2,"#8fb0c4"]])r(c,l,f,p),j(c,l,3.72,f,p,{k:"sed",c:v,h:"#e2e2e2",lu:v==="#8fb0c4"}),c.box("#c0563b",l+n(p)*.13,3.72+.3,f+a(p)*.13,.42,.05,.4,p);j(c,26.3,3.72,35.9,-.6,{k:"tel",c:"#3b8f5a"}),j(c,22.9,3.72,33.6,d/2,{k:"man",c:"#c0392b"}),j(c,23.32,3.72,33.6,-d/2,{k:"man",c:"#33698f",lu:1}),j(c,23.1,3.72,33.95,d,{k:"man",c:"#f2b134",s:.68}),j(c,19.7,3.72,37.1,.4,{c:"#4c7a5a"}),bi(c,20.25,3.72,37.2,.6,.9,"#b58a4c")}),qi("attesa",3.72,[[25.3,33.2,1.5,d],[25.4,34.6],[22.4,34.9],[19.6,34.6,3,-2.2],[18.7,34.4,2.5,-2.6],[19.7,35.6,2,-1.3],[22.3,35.1]],{...Nt,k:"por",e:"#ffffff",cas:"#6fc3ee"},0,1)}let Md=(()=>{let i=new mt(new Rs(.15,16,12),new ri({color:"#e8590c",roughness:.5}));return i.castShadow=!0,X.add(i),i})(),Sd=Md.clone();X.add(Sd);let Td=[[21.3,36.6],[22.9,37],[22.5,35.6]],Ad=[[-12.6,39.2],[-10.4,39],[-10.9,40.7],[-12.4,40.6]],wd=(i,r)=>i.map(([c,l],f)=>{let p=i.reduce((S,A)=>S+A[0],0)/i.length,v=i.reduce((S,A)=>S+A[1],0)/i.length,b=ye(c,r,l);return b.rotation.y=Math.atan2(p-c,v-l),pe(b,S=>j(S,0,0,0,0,{k:"su",s:.72,lu:f%2,c:["#e8590c","#2e86ab","#3b8f5a","#c0392b"][f]})),b}),f1=wd(Td,3.72),Ed=(i,r,c,l,f)=>{let p=r.length,v=l*.75,b=M(v)%p,S=v%1,A=r[b],E=r[(b+1)%p];i.position.set(g(A[0],E[0],S),c+.75+1.5*S*(1-S)*2,g(A[1],E[1],S)),f.forEach((F,Y)=>F.position.y=c+(Y===(b+1)%p?h(0,n((S-.6)*d*2.5))*.16:o(n(l*4+Y*2))*.03))};pe(X,i=>{i.in(pa[0],7,pa[1]);let r=7.4,c=5;i.box("#cbbca2",0,-1,0,r+.6,1.15,c+.6),i.box("#a88b64",0,.14,0,r,.04,c);let l="#f0c98a";i.box(l,0,.15,-c/2,r,3.2,.2);for(let f of[-1,1])i.box(l,f*r/2,.15,0,.2,3.2,c);i.box(l,0,2.6,c/2,r,.75,.2);for(let f=0;f<=5;f++){let p=(f/5-.5)*(r-.4);i.box("#f7ecd4",p,.15,c/2+.05,.42,2.5,.36),i.box("#e2cfa6",p,2.5,c/2+.05,.6,.14,.5)}i.box("#f7ecd4",0,3.25,c/2,r+.3,.14,.4),i.box("#f7ecd4",0,3.25,-c/2,r+.3,.14,.4);for(let f of[-1,1])i.box("#f7ecd4",f*r/2,3.25,0,.4,.14,c+.3);i.box("#7b5637",0,.75,-.1,3.6,.1,1.7);for(let f of[-1.6,1.6])i.box("#5d4029",f,.15,-.1,.12,.6,1.4);i.box("#8cc06a",0,.86,-.1,2.8,.02,1.2),i.box("#4a9ed0",.5,.875,-.1,.3,.02,1.2),i.box("#d3202a",-.6,.88,.1,.14,.1,.14),i.box("#ff8a00",.9,.88,-.3,.14,.1,.14);for(let f of[-2.4,-.8,.8,2.4])i.box("#20303f",f,1.3,-c/2+.16,1.35,.85,.06),i.box(["#7ec8f0","#8cd19a","#f5cf6b","#f09a8a"][(f+2.4)/1.6|0],f,1.36,-c/2+.2,1.22,.73,.03);{let p={c:"#1a2340",g:"#1a2340",fa:"#d3202a",b:"#1a2340",bf:"#d3202a"},v={c:"#22406e",g:"#22406e",fa:"#e8ecf0",b:"#fff",bf:"#22406e"},b=(S,A,E,F,Y)=>j(i,S,.15,A,E,Object.assign({k:F,pe:V[(o(S*10+A*7)|0)%4],h:Ee[(o(S*13+A*5)|0)%5]},Y));b(0,-1.14,0,"ind",{c:"#27333f",g:"#27333f",tri:1,pe:"#f0c9a4",h:"#6b6b6b",ma:(S,A,E,F)=>{S.a("cyl","#8a5a36",A-.02,E-.02,F+.36,.016,.8,.016,d/2+.05)}}),b(-2.15,-1.3,.35,"",p),b(-1.45,-1.36,.25,"av",{...Nt}),b(-.72,-1.4,.1,"",v),b(.72,-1.4,-.1,"av",{...ci,e:0,b:"#2b2f38",bf:"#d3202a"}),b(1.45,-1.36,-.25,"",{...li,lu:1}),b(2.15,-1.3,-.35,"av",{c:"#d9d4c7",v:"#ff7a1a",e:"#fff"}),b(-2.35,-.5,1.5,"tel",{c:"#3b6ea5",cf:1,lu:1}),b(-2.4,.35,1.55,"",{c:"#5c6b7a",v:"#ff7a1a",e:"#f2d21f"}),b(2.35,-.5,-1.5,"man",{c:"#8fb0c4",lu:1,ms:(S,A,E,F)=>S.box("#fff",A,E,F+.06,.24,.02,.3)}),b(2.4,.35,-1.55,"av",Nt),b(-1.35,1.2,d-.2,"av",{c:"#4c7a5a",lu:1}),b(1.35,1.2,d+.2,"",Nt),b(-.5,1.25,d,"",{...ci,b:"#2b2f38",e:0,bf:"#d3202a"}),b(.5,1.28,d,"av",{c:"#6a4c93",lu:1}),b(-3,-1.75,d,"av",{...Nt,cf:1}),b(3,-1.75,d,"av",{c:"#33698f",cf:1,lu:1});for(let S of[-3,3])i.box("#5d4029",S,.15,-2.1,.9,.62,.4),i.box("#222",S,.77,-2.1,.5,.03,.24)}for(let[f,p]of[[-3,["#0a8a43","#fff","#d3202a"]],[3,["#1746a2","#1746a2","#1746a2"]]])i.a("cyl","#c9ab7b",f,4,c/2+.6,.03,1.5,.03,.6),p.forEach((v,b)=>i.box(v,f+(b-1)*.26,3.7,c/2+1.02,.26,.62,.02));i.out()});let Iu=ye(pa[0],10.35,pa[1]);pe(Iu,i=>{ze(i,7.6,5.2,.05,"#a3492f"),i.box("#f0c98a",0,.2,2.2,1.9,1.7,.6),i.a("tet","#a3492f",0,1.9,2.2,2.2,.6,.9),i.a("cyl","#fff",0,1.15,2.52,.5,.06,.5,d/2),i.box("#222",0,1.15,2.57,.05,.36,.03),i.box("#222",.1,1.12,2.57,.24,.05,.03)}),zn(ma,-4.7,7.02,5.1,-2.2,.95),zn(_u,4.9,7.02,5.6,-1.1,.92),[[[[-3.4,9.6],[0,10.6],[3.2,9.4],[3.6,6.8,2,-2],[2,3.6],[-2,3.4],[-3.4,6.4]],{c:"#c0392b",g:"#34435e",lu:1},0],[[[2.6,1.4,3,d],[3.2,4.6],[1.8,9.4],[0,13],[.2,10],[-2.2,8.8],[-2.6,4]],{c:"#33698f",g:"#4c4a48"},9],[[[-3.4,1.3,2,0],[-2,4],[-2.4,9],[0,9.8],[2.3,8.8],[2.2,2.2]],{c:"#f2b134",g:"#6a5641",s:.74},4],[[[0,14],[-.8,10],[-2.4,6],[-1,1.6,3,d],[1.6,2.4],[2.4,8]],{...Nt,e:0},14]].forEach(([i,r,c])=>qi("coc",(l,f)=>h(7,be(l,f)),i,{pe:"#d9a07a",h:"#3a2a20",...r},c));let Cd=[],Gi=3.72;for(let i=0;i<8;i++){let r=ye(-24.2+i%4*4.1,Gi,26.4+M(i/4)*3.5),c=i===5||i===6;pe(r,l=>{if(!c)l.box("#1f5fbf",0,0,0,2.6,.75,2.1),l.a("tet","#2b6fd1",0,.74,0,2.8,.85,2.4,0,0,0),l.box("#12407f",0,0,1.06,.8,1.05,.03),l.box("#fff",0,1.12,1.12,.5,.2,.02);else{l.box("#6d7f92",0,-.02,0,2.8,.06,2.4);for(let f of[-1,1])l.box("#1f5fbf",f*1.34,0,0,.06,.8,2.2);l.box("#1f5fbf",0,0,-1.1,2.7,.8,.06),l.a("box","#2b6fd1",0,1.16,-.6,2.8,.05,1.4,-.62);for(let f of[-1,1])l.cyl("#dfe3e8",f*1.34,0,1.08,.03,.85);[[-.86,i%2],[0,1],[.86,i%2^1]].forEach(([f,p],v)=>{l.box("#8b949c",f,.1,0,.6,.07,1.6);for(let S of[-.7,.7])l.box("#5b646b",f,0,S,.5,.1,.05);l.box("#f7f9fb",f,.17,0,.58,.08,1.56),l.box("#fff",f,.25,-.62,.46,.09,.28);let b=["#c0563b","#3b6ea5","#4c7a5a"][(i+v)%3];p?(l.in(f,.36,.62,0,.98,-d/2),j(l,0,0,0,0,{c:"#d9d4c7",pe:V[(i+v)%4],h:Ee[(i*2+v)%5],lu:v%2}),l.out(),l.box(b,f,.27,.2,.62,.27,.98)):l.box(b,f,.25,.25,.6,.05,.9)})}for(let f of[-1,1])l.a("cyl","#eee",f*1.6,.4,1.2,.015,1.1,.015,0,0,f*.75),l.a("cyl","#eee",f*1.6,.4,-1.2,.015,1.1,.015,0,0,f*.75)}),Cd.push(r)}let gi=(i,r,c,l,f,p,v=0,b="#0b3a75",S="#fff",A=X,E=0)=>{let F=document.createElement("canvas"),Y=128;F.width=r*Y,F.height=c*Y;let J=F.getContext("2d");J.fillStyle=b,J.fillRect(0,0,F.width,F.height),J.fillStyle=S,J.textAlign="center",J.textBaseline="middle";let Z=[].concat(i),oe=F.height/(Z.length+.35);Z.forEach(($e,It)=>{let Jt=oe*.72;J.font=`700 ${Jt}px "Montserrat",Arial,sans-serif`;let We=J.measureText($e).width;We>F.width*.9&&(Jt*=F.width*.9/We),J.font=`700 ${Jt}px "Montserrat",Arial,sans-serif`,J.fillText($e,F.width/2,(It+.68)*oe)});let se=new is(F);se.colorSpace=xi,se.anisotropy=8;let _e=new mt(new ln(r,c),E?new ei({map:se}):new ri({map:se,roughness:.6}));return _e.position.set(l,f,p),_e.rotation.y=v,A.add(_e),_e};for(let i of ed)i();let Rd=(i,r,c,l,f,p="#0b3a75",v=Gi,b=1.75)=>{pe(X,S=>{for(let A of[-1,1])S.cyl("#cdd3d8",l+A*(r/2-.08),v,f-.04,.03,b+c);S.box(p,l,v+b,f-.03,r+.06,c+.04,.04)}),gi(i,r,c,l,v+b+c/2+.02,f,0,p)},Pu=ye(-24.05,Gi+.75,41.5);{let i=Gi,r=(f,p,v,b,S,A)=>{f.box("#7d8b98",p,i-.02,v,b,.05,S),f.box(A,p,i,v-S/2,b,1.5,.05);for(let E of[-1,1])f.box(A,p+E*b/2,i,v-S*.2,.05,1.5,S*.6),f.cyl("#dfe3e8",p+E*b/2,i,v+S/2,.035,1.5);f.a("box",A,p,i+1.78,v-S*.3,b+.2,.05,S*.75,-.5)},c=(f,p,v,b,S)=>{f.box("#e8ecf0",p,i+.5,v,b,.05,S);for(let A of[-1,1])f.box("#8b949c",p+A*(b/2-.1),i,v,.05,.5,S*.8)},l=(f,p,v,b)=>{f.box("#a5713f",p,i+.2,v,b,.05,.26);for(let S of[-1,1])f.box("#5b646b",p+S*(b/2-.12),i,v,.05,.2,.2)};pe(X,f=>{for(let p=-28;p<=-7.8;p+=1.01){if(p>-24.3&&p<-19.6||p>-9.3&&p<-7)continue;let v=be(p,41.6);f.cyl("#5b646b",p,v,41.6,.03,.8),f.box("#c9ced3",p+.5,v+.2,41.6,1,.03,.02),f.box("#c9ced3",p+.5,v+.45,41.6,1,.03,.02),f.box("#ff7a1a",p+.5,v+.68,41.6,1,.07,.03)}f.box("#8b949c",-24.05,i,41.5,.22,.85,.22),f.box("#f4f6f8",-21.15,i,40.9,1.15,1.7,1),f.box("#26313e",-21.15,i+.75,41.42,.8,.5,.03),f.box("#26313e",-21.74,i+.75,40.9,.03,.5,.6),f.box("#1746a2",-21.15,i+1.7,40.9,1.3,.1,1.15),oi(f,-21.95,i,41.75,-.9,"sal",{e:0});for(let p of[-20.35,-19.35])f.cyl("#0a8a43",p,i,41.6,.05,1.5);f.box("#0a8a43",-19.85,i+1.5,41.6,1.1,.12,.12),oi(f,-20.55,i,40.75,.9,"man",{e:0,lu:1}),r(f,-17.2,38.6,3.4,2,"#1f5fbf"),c(f,-17.2,39.35,2.9,.6);for(let[p,v]of[[-18,{}],[-16.4,{lu:1}]])f.box("#3a4653",p,i+.18,38.75,.36,.05,.36),f.box("#3a4653",p,i+.2,38.58,.36,.4,.05),oi(f,p,i,38.72,0,"sed",{e:0,...v}),f.box("#222",p,i+.56,39.35,.42,.02,.28),f.box("#7ec8f0",p,i+.57,39.5,.42,.28,.02);f.box("#fff",-17.2,i+.56,39.4,.3,.05,.22),f.box("#3b8f5a",-18.6,i,37.95,.4,1.1,.35),j(f,-16.4,i,40.35,d,{c:"#6a4c93",lu:1,ms:(p,v,b,S)=>p.box("#fff",v,b,S+.04,.02,.2,.15)}),j(f,-15.95,i,40.95,d+.3,{c:"#2e86ab",s:.72}),j(f,-16.5,i,41.05,d,{c:"#d9d4c7",h:"#e2e2e2"}),r(f,-19.1,33,3.4,2.1,"#f4f6f8"),f.box("#8b949c",-19.9,i+.2,33,.7,.08,1.6),f.box("#fff",-19.9,i+.28,33,.68,.08,1.56),f.box("#fff",-19.9,i+.36,32.4,.5,.1,.3),f.in(-19.9,i+.46,33.6,0,.98,-d/2),j(f,0,0,0,0,{c:"#c0392b",k:"",pe:V[0],h:Ee[1]}),f.out(),f.box("#9fc3e6",-19.9,i+.38,33.35,.7,.26,.8),j(f,-19.15,i,32.9,-d/2,{...li,k:"man"}),f.cyl("#c9ced3",-20.4,i,32.3,.025,1.4),f.box("#d8f0ff",-20.4,i+1.2,32.3,.16,.26,.06),f.box("#a5713f",-18,i+.2,33.1,.5,.05,.5),j(f,-18,i,33.1,0,{k:"sed",c:"#4c7a5a",lu:1}),j(f,-17.95,i,33.95,d,{...li,k:"gin",lu:1}),f.box("#d3202a",-18.6,i,32.3,.5,.4,.3),f.box("#fff",-18.6,i+.17,32.46,.2,.06,.01),f.box("#fff",-18.6,i+.1,32.46,.06,.2,.01),f.box("#e8ecf0",-25.2,i+.12,32.3,4.6,1.75,.1);for(let p of[-27.5,-26.35,-25.2,-24.05,-22.9])f.box("#e8ecf0",p,i+.12,33,.07,1.75,1.45);f.box("#c9d2da",-25.2,i,33,4.7,.12,1.6);for(let[p,v]of[[-26.92,"#1746a2"],[-25.78,"#0a8a43"]])f.box(v,p,i+.12,33.72,1.05,1.7,.05),f.box("#fff",p+.36,i+.85,33.76,.05,.14,.03);f.box("#f4f6f8",-25.2,i+1.87,32.9,4.75,.09,1.75),f.a("box","#8b98a5",-25.78,i+.04,34.45,1,.06,1.5,.08);for(let p of[-24.63,-23.48])f.box("#5aa9d6",p,i+.42,33.72,.98,.72,.04),f.cyl("#c9ced3",p,i+1.62,32.75,.03,.2),f.a("cyl","#c9ced3",p,i+1.6,32.95,.12,.04,.12),j(f,p,i+.12,33.05,0,{k:"su",c:V[p<-24?0:1],pe:V[p<-24?0:1],g:"#33698f",lu:p>-24});f.box("#d5dbe0",-22.4,i,33.2,.5,.55,1),f.a("cyl","#c9ced3",-22.4,i+.7,33.4,.02,.3,.02),j(f,-21.85,i,33.35,-d/2,{k:"man",c:"#f2b134",s:.72}),f.box("#e8ecf0",-11.6,i,31.6,4.4,1.7,.1),f.box("#c0563b",-11.6,i+1.75,31.9,4.6,.08,1.1);for(let p of[-1,1])f.box("#e8ecf0",-11.6+p*2.2,i,32,.08,1.75,.9);f.box("#c9ced3",-11.6,i,33.5,4.2,.62,.5),f.box("#8b949c",-12.6,i,32.15,1.7,.55,.55);for(let p of[-13.05,-12.2])f.cyl("#b9c0c7",p,i+.55,32.15,.27,.36),f.cyl("#c0563b",p,i+.88,32.15,.24,.03);for(let[p,v,b,S,A]of[[-13.05,32.62,d,"spa",{ma:(E,F,Y,J)=>E.a("cyl","#c9ced3",F-.1,Y,J+.1,.02,.6,.02,.5)}],[-12.2,32.62,d,"man",{lu:1}],[-13.2,33.02,0,"av",{}],[-11.6,33,0,"man",{lu:1}],[-10.3,32.6,-d/2,"av",{}]])j(f,p,i,v,b,{c:"#fff",g:Nt.g,cu:1,k:S,...A});for(let p=0;p<5;p++)f.cyl(["#c0563b","#8cc06a","#f2b134"][p%3],-12.9+p*.62,i+.62,33.5,.18,.08);f.box("#3b8f5a",-9.9,i,32.2,.5,.9,.6),[["#c0392b",0],["#33698f",1],["#4c7a5a",0],["#6a4c93",1]].forEach(([p,v],b)=>j(f,-14.35-b*.66,i,34.2+b*.03,d/2,{c:p,lu:v,s:b===2?.72:1,ma:(S,A,E,F)=>0})),[[-12.9,35.5],[-10,35.5]].forEach(([p,v],b)=>{c(f,p,v,2.2,.7),l(f,p,v-.62,2.1),l(f,p,v+.62,2.1),[[-.7,-1],[0,-1],[.7,-1],[-.7,1],[.6,1]].forEach(([S,A],E)=>{b&&E===4||(j(f,p+S,i,v+A*.68,A>0?d:0,{k:"man",c:Re[(b*3+E)%Re.length],lu:E%2,s:E===2?.76:1,ma:(F,Y,J,Z)=>F.a("cyl","#c9ced3",Y,J+.03,Z+.05,.012,.16,.012,1.1)}),f.cyl("#fff",p+S,i+.55,v+A*.2,.13,.03),f.cyl("#c0563b",p+S,i+.58,v+A*.2,.09,.02))}),f.cyl("#6fc3ee",p,i+.55,v,.06,.24)}),f.cyl("#8cc06a",-11.5,i-.05,39.9,1.95,.08),f.cyl("#f2d21f",-11.5,i-.045,39.9,1.55,.08),f.cyl("#8cc06a",-11.5,i-.04,39.9,1.45,.08),j(f,-13.1,i,38.3,.9,{...Nt,k:"sal",lu:1});for(let p=0;p<6;p++)f.box(["#a5713f","#1f5fbf","#e8ecf0"][p%3],-9.1+p%2*.6,i+M(p/2)*.42,37.6,.52,.4,.5);for(let[p,v]of[[-26.8,29.6],[-9.3,29.8],[-22.5,36.2]])f.cyl("#cdd3d8",p,i,v,.06,4),f.box("#fff6cf",p,i+3.9,v,.8,.32,.18);f.box("#f2b134",-27,i,28.6,.95,.7,.65),f.box("#33302c",-27,i+.7,28.6,.5,.05,.4)}),pe(Pu,f=>{for(let p=0;p<8;p++)f.box(p%2?"#fff":"#d3202a",.16+p*.27,-.04,0,.27,.08,.07)}),Rd("INGRESSO MEZZI",1.7,.34,-23,42,"#1746a2",Gi,2.1),gi("PERSONE",1.05,.26,-19.85,i+1.78,41.68,0,"#0a8a43"),gi("SEGRETERIA",2.2,.4,-17.2,i+2.2,37.75),gi("INFERMERIA",2.2,.4,-19.1,i+2.2,32.1,0,"#fff","#1179b5"),gi("BAGNI",1.4,.3,-26.35,i+2.12,33.82),gi("DOCCE",1.4,.3,-24.05,i+2.12,33.82),gi("CUCINA E MENSA",2.8,.36,-11.6,i+2.02,32.5,0,"#8f3d28"),Rd("AREA GIOCO",1.4,.32,-11.5,37.8,"#3b7a2f",Gi,1.1),gi("GUARDIANIA",1.05,.24,-21.15,i+1.55,41.43,0,"#1746a2")}zn(i=>On(i,"pc"),-14.7,Gi,39.7,d/2,.95);let h1=wd(Ad,Gi);{let i={c:"#e07a5f",g:"#4c4a48",pe:"#f0c9a4",h:"#6b4426",lu:1},r={c:"#33698f",g:"#6a5641",pe:"#d9a07a",h:"#1f1a18"},c=(v,b)=>j(v,0,0,0,0,{...b,k:"man"}),l=(v,b,S,A,E)=>qi("ricovero",Gi,v,b,S,A,E),f=[[-19.85,45,1,d,"h"],[-19.85,41],[-17.9,40.15,6,d],[-19.4,40],[-19.9,36.4],[-22.3,35.6],[-22,31.7],[-24.2,31.1,9,d,"h"],[-22,31.6],[-21.9,35],[-15.8,35.2],[-13.4,34.1,4,d],[-14.6,34.9],[-14.7,37.2],[-19.6,38],[-19.85,41]];l(f,{...i,z:"#e8590c"},4),l(f.map((v,b)=>[v[0]+(b===7?0:.45),v[1]+(b===2?.35:.1),...v.slice(2)]),{c:"#f2b134",g:"#33698f",pe:"#f0c9a4",h:"#b58a4c",s:.7},3.6),l([[-24.2,31.1,6,d,"h"],[-22,31.7],[-22,35],[-24.6,34.7,5,d,"h"],[-22,35.1],[-21.9,31.6]],{...r,k:"por",cas:"#fff"},2),l([[-11.9,31.05,7,d,"h"],[-9,31.2],[-8.8,34.4],[-11.4,34.15,4,d],[-8.5,34.9],[-8.4,36.7],[-9.4,36.18,8,d,"siede"],[-8.4,36.7],[-8.6,31.3]],{c:"#4c7a5a",g:"#34435e",pe:"#a86f4b",h:"#1f1a18"},9,.95,{siede:c}),l([[-14.7,38.2,2,d/2],[-14.8,36.8],[-8.3,36.9],[-8.5,33],[-9.2,32.9,2,-d/2],[-8.4,33.2],[-8.3,36.8]],{...Nt,k:"por",cas:"#a5713f"},0,1.1),l([[-14.7,38.2,2,d/2],[-14.8,36.7],[-8.2,36.8],[-8.4,33],[-9.2,32.9,2,-d/2],[-8.3,33.2],[-8.2,36.7]],{...Nt,k:"por",cas:"#1f5fbf"},11,1.1),l([[-18.5,34.7,3,d],[-18.6,37],[-19.3,39,3,d/2],[-19.2,37]],{...li},2),l([[-22.9,34.9,3,-d/2],[-26.9,34.9,4,d],[-27.8,36.3],[-23.2,36.4]],{...Nt,ma:(v,b,S,A)=>{v.a("cyl","#8a5a36",b,S,A,.02,1,.02),v.box("#7ec8f0",b,S-.55,A,.3,.12,.08)}},0,.8),l([[-16,31.05,5,d,"h"],[-18,31.3],[-22,31.8],[-22,35.2],[-26.9,34.7,5,d,"h"],[-21.9,35.3],[-21.8,31.7],[-18,31.2]],{c:"#8fb0c4",g:"#4c4a48",pe:"#f3d3b5",h:"#e2e2e2",lu:1},14,.8);let p=ot(v=>{j(v,0,.06,0,0,{k:"sed",c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"}),v.box("#22272d",0,.28,0,.38,.05,.38),v.box("#22272d",0,.3,-.18,.38,.42,.05);for(let b of[-1,1])v.a("cyl","#33302c",b*.25,.25,-.03,.25,.04,.25,0,0,d/2),v.a("cyl","#c9ced3",b*.25,.25,-.03,.2,.05,.2,0,0,d/2),v.a("cyl","#33302c",b*.18,.08,.3,.08,.04,.08,0,0,d/2)});mi.push(Object.assign(p,{G:Vi([[-21.4,36.4,3,0],[-25.6,35.8],[-25.78,34.9,5,d],[-25.4,36.2],[-21.6,37]],.8),off:0,y:Gi,luogo:"ricovero",alt:{}}));for(let v=0;v<2;v++)qi("ricovero",Gi,[[-13.2,41.2],[-9.7,41.1],[-9.4,38.4],[-13.3,38.7]],{c:["#c0392b","#2e86ab"][v],g:"#34435e",pe:V[v],h:Ee[v],s:.68,lu:v},v*3.2,1.9)}let Id=ma(ye(0,-60,0)),Lu=new ns([[-23.1,41.2],[-23.1,39],[-22,37.2],[-19,36.75],[-14,36.75],[-10,37],[-8.1,38.6],[-8.1,41.2],[-9.4,43.6],[-13,44.3],[-18,44.3],[-21.6,44],[-22.9,42.9]].map(([i,r])=>new q(i,0,r)),!0),Ws=Lu.getLength(),Pd=[[Ws*.945,4],[Ws*.33,5]].sort((i,r)=>i[0]-r[0]),Ld=1.7,Oo=Ws*.6,hr=0,Du=0,d1=new rt(40,0,i=>{i.x=Xe([-13.05,-12.2])+x(-.15,.15),i.z=32.2,i.y=Gi+1,i.m=i.l=x(1,2),i.s=.3,i.r=i.g=i.b=.95,i.a=.3},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.7,i.s=.3+c*.8,i.a=.35*(1-c)}),p1=new rt(B?60:100,0,i=>{let r=Xe([-24.63,-23.48]);i.x=r+x(-.13,.13),i.z=32.98+x(-.1,.12),i.y=Gi+1.55,i.m=i.l=.45,i.s=.09,i.r=.75,i.g=.9,i.b=1,i.a=.9},(i,r)=>{i.y-=r*3.2}),m1=new rt(24,0,i=>{i.x=Xe([-24.63,-23.48])+x(-.3,.3),i.z=33,i.y=Gi+1,i.m=i.l=x(1.5,2.5),i.s=.4,i.r=i.g=i.b=1,i.a=.2},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.45,i.s=.4+c*.9,i.a=.25*(1-c)}),fn=new Ds("#ffd9a0",0,16,1.3);X.add(fn),pe(X,i=>{i.cyl("#e2d2ad",-47,3.5,27,4.8,.24),i.in(-49.6,3.72,28,0,2.3),i.cyl("#6e4e34",0,0,0,.14,1.5),i.a("cyl","#6e4e34",.3,1.45,.05,.07,.7,.07,0,0,-.7),i.a("cyl","#6e4e34",-.3,1.45,.05,.07,.7,.07,0,0,.7),[[0,2.1,0,.95,"#5c8a3a"],[.75,1.85,.2,.68,"#6b9a43"],[-.7,1.9,.25,.68,"#547f35"],[.05,1.8,-.7,.68,"#4c7631"],[.1,2.65,.05,.62,"#78a84c"],[.5,2.3,-.5,.6,"#639040"],[-.5,2.35,-.4,.6,"#5c8a3a"]].forEach(([c,l,f,p,v])=>i.a("ico",v,c,l,f,p,p*.8,p,0,c*9,0,.3)),i.out(),i.in(-46.6,3.72,24.4,-.35),i.box("#8a5a36",0,.24,0,1.9,.08,.45),i.box("#8a5a36",0,.44,-.22,1.9,.3,.06);for(let c of[-.8,.8])i.box("#333",c,0,0,.08,.24,.4);i.out(),j(i,-47,3.72+.04,24.55,-.35,{k:"sed",c:"#d9d4c7",h:"#e2e2e2",lu:1,g:"#4c4a48"}),j(i,-47.65,3.72,25.2,1.9,{k:"man",c:"#2e86ab",ma:(c,l,f,p)=>c.cyl("#9fdcf5",l,f-.02,p+.05,.045,.16)}),i.cyl("#9aa3ab",-44.6,3.72,29.2,.28,.8),i.cyl("#6fc3ee",-44.6,3.72+.78,29.2,.22,.05),i.a("cyl","#777",-44.6,3.72+1,29,.03,.4,.03,.6),i.cyl("#c0392b",-45.4,3.72,25.6,.16,.08),i.cyl("#6fc3ee",-45.4,3.72+.07,25.6,.13,.03),i.box("#f4f6f8",-43.4,3.72,26,1.1,5,.3),i.cyl("#f4f6f8",-43.4,3.72+.2,26.18,.42,.2),i.a("sph","#d3202a",-43.4,3.72+.75,26.2,.4,.4,.16);for(let c=0;c<7;c++)i.box("#444",-43.12,3.72+1.5+c*.5,26.17,.24,.05,.03);i.box("#dfe5ea",-43.4,3.72+1,26.16,.34,3.7,.03)});let x1=[[-45.6,28.6,-45.8,24.9,0,i=>j(i,0,0,0,0,{k:"cam",c:"#c0392b",h:"#3a2a20"})],[-46.8,29.6,-45.2,24.3,.06,i=>j(i,0,0,0,0,{k:"cam",c:"#f2b134",s:.72})],[-47.8,29.9,-46.6,25.5,.1,i=>j(i,0,0,0,0,{k:"cam",c:"#3b8f5a",lu:1,s:.72})],[-46,30.1,-45.1,25.4,.04,i=>bi(i,0,0,0,0,1,"#b58a4c")]].map(([i,r,c,l,f,p])=>({...ot(p),a:i,b:r,c,d:l,k:f})),v1=pe(ye(-43.4,4.72,26.2),i=>i.box("#d3202a",0,0,0,.24,3.5,.05)),zo=new mt(new Rs(1,24,16),new ei({color:"#ffe680",fog:!1}));zo.position.set(-51,16,14),X.add(zo);let hs=[-53.42,0,-.3],Bo=["#2e86ab","#f2b134","#ffffff","#e07a5f"];[0,1,2,3].forEach(i=>{let r={c:["#6a4c93","#3b8f5a","#c0392b","#33698f"][i],g:"#4c4a48",pe:V[i],h:Ee[i],lu:i%2,s:i===2?.8:1},c=(f,p,v)=>{f.box(Bo[i],p,0,v,.24,.32,.2),f.box(Bo[i],p,.32,v,.1,.05,.08)};qi("siccita",3.72,[...[[-56.2,2.5],[-55.5,1.85],[-54.8,1.2],[-53.95,.15]].map(([f,p],v)=>[f,p,4,v===3?2.3:2.4,v===3?"riempi":0]),[-54.9,-.9],[-57.2,-.6],[-57.6,1.6]],{...r,ma:(f,p,v,b)=>{f.box(Bo[i],p,v-.36,b,.2,.3,.24),f.box(Bo[i],p,v-.07,b,.08,.06,.1)}},i*5,1,{riempi:f=>{j(f,0,0,0,0,{...r,k:"gin"}),c(f,.05,.68)}})});let Dd=new rt(46,0,i=>{i.x=hs[0]+x(-.02,.02),i.z=hs[2]+x(-.02,.02),i.y=4.42,i.m=i.l=x(.2,.3),i.s=.13,i.r=.55,i.g=.82,i.b=1,i.a=.95},(i,r)=>{i.y-=r*1.9,i.y<4.02&&(i.y=4.02,i.a*=.6)}),va=new mt(new to(1,40),new Is({color:"#3f93b8",roughness:.12,clearcoat:.5,envMapIntensity:1.4}));va.rotation.x=-d/2,va.position.set(-54.5,3,-8),X.add(va),gt(va.material),pe(X,i=>{zn($h,-51.5,3.72,-1,.35),oi(i,-53.05,3.72,.35,-2.4,"man"),i.cyl("#c9ced3",hs[0],3.72+.72,hs[2],.05,.12),i.a("cyl","#c9ced3",hs[0]+.18,3.72+.8,hs[2]-.07,.04,.42,.04,0,-.35,d/2),i.box("#d3202a",hs[0],3.72+.86,hs[2],.14,.03,.04),i.box("#8b949c",-50.4,3.72,-10.6,.5,2.2,.5),i.box("#fff",-50.4,3.72+2.1,-10.35,1.2,.8,.06),i.a("cyl","#3f93b8",-50.4,3.72+2.5,-10.3,.2,.03,.2,d/2),i.a("con","#3f93b8",-50.4,3.72+2.72,-10.3,.17,.24,.03)});{let i=ye(17,3.72,49.4);pe(i,r=>{r.box("#b9aa92",0,-1,0,6.2,1,3.8);for(let c=0;c<3;c++)r.in(0,c*1.75,0),ga(r,6.2,3.8,1.63,["#efe2c6","#f0dcc0","#dfe3ea"][c],"#a87848",l=>{if(l.box("#e9dcc2",0,0,-.55,.1,1.63,2.6),!c){l.box("#5a3825",-1.6,0,-1.8,.8,1.3,.08);for(let f=0;f<6;f++)l.box("#9a8f80",1+f*.32,0,-1.2,.32,.22*(f+1),1)}c===1&&(l.box("#e8ecf0",-2.5,0,-1.5,.8,.8,.6),l.box("#33302c",-1.6,0,-1.5,.8,.8,.6),l.box("#222",-1.6,.8,-1.5,.5,.12,.4),l.box("#8a5a36",-1.7,.55,.2,1.1,.07,.7),l.box("#8a5a36",-1.7,0,.2,.12,.56,.12),l.box("#eae6dc",2.1,0,-.8,1.2,.4,1.9),l.box("#3b6ea5",2.1,.4,-.5,1.24,.08,1.3),l.box("#9fdcf5",.17,0,.95,.14,.1,.8),j(l,1,0,.9,.1,{k:"su",c:"#c0392b"})),c===2&&(l.box("#7d5433",-2,0,-1.5,1.4,1.3,.45),l.box("#3b6ea5",1.8,0,-1.2,1.7,.45,.7),j(l,.9,0,1,0,{k:"su",c:"#f2b134",lu:1}))}),r.out();r.in(0,5.25,-.2),ze(r,6.2,3.8,0,"#a3492f"),r.out()})}let Nd=ye(17,5.47,50.2);pe(Nd,i=>i.box("#7b4a34",0,0,.45,.08,1.35,.9)),zn(i=>On(i,"vf"),21.5,3.72,53.6,2.75);let Ud=[[21.6,5.3,53.5],[18.5,8.05,51.55]];pe(X,i=>{let c=(v,b,S,A)=>{i.st.push(new Bt),Ie.set(S[0]-b[0],S[1]-b[1],S[2]-b[2]);let E=Ie.length();Ie.divideScalar(E),i.a("cyl",v,(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,A,E,A,Math.atan2(Ie.z,Ie.y),0,-Math.asin(Ie.x)),i.st.pop()},[l,f]=Ud,p=[.15,0,-.2];for(let v of[-1,1])c("#c9ced3",[l[0]+v*p[0],l[1],l[2]+v*p[2]],[f[0]+v*p[0],f[1],f[2]+v*p[2]],.04);for(let v=0;v<14;v++){let b=v/13,S=[0,1,2].map(A=>g(l[A],f[A],b));c("#8b949c",[S[0]-p[0],S[1],S[2]-p[2]],[S[0]+p[0],S[1],S[2]+p[2]],.028)}i.cyl("#8b949c",l[0],l[1]-.1,l[2],.32,.16),j(i,18.5,3.72,53.6,-2.45,{...ci,k:"naso",ma:lr}),j(i,19.1,3.72,54.1,-2.45,{...ci,k:"naso"}),j(i,20.4,3.72,54.6,-1.4,{...ci,k:"spa"}),j(i,14.6,3.72,53.4,2.4,{k:"tel",c:"#6a4c93",lu:1}),j(i,15.5,3.72,52.5,.4,{k:"pia",c:"#3b8f5a"}),j(i,15.1,3.72,52.8,.4,{c:"#e07a5f",s:.72})});let Fd=cr([18.25,4.65,53.3],[15.3,6.15,49.4],1.1,110,.5),Nu=ot(i=>j(i,0,0,0,0,{...ci,k:"sca"}));bo([[20.6,4.2,54],[20,3.8,54.6],[19.3,4.2,54.3],[18.4,4.6,53.5]]);let _n=50.8,yn=17.4,Yi=3.72,ko=[-1.3,1.05];pe(X,i=>{i.in(_n,Yi,yn);let r="#f3e6cc",c=5.4;i.box("#b9aa92",0,-1,0,c,1,3.8),i.box("#c79a68",0,-.02,0,c,.04,3.8),i.box(r,0,0,-1.84,c,1,.12),i.box(r,0,1.8,-1.84,c,.25,.12);for(let[l,f]of[[-2.7,-1.85],[-.75,.5],[1.6,2.7]])i.box(r,(l+f)/2,1,-1.84,f-l,.8,.12);for(let l of ko){i.box("#fff",l,.95,-1.84,1.24,.07,.2),i.box("#fff",l,1.78,-1.84,1.24,.07,.2);for(let f of[-1,1])i.box("#fff",l+f*.585,1,-1.84,.07,.8,.2)}i.box(r,-2.64,0,0,.12,2.05,3.8),i.box(r,2.64,0,-.8,.12,2.05,2.2),i.box(r,2.64,0,1.62,.12,2.05,.56),i.box(r,2.64,1.6,.82,.12,.45,1.05);for(let l of[.3,1.34])i.box("#7b4a34",2.64,0,l,.18,1.62,.07);i.box("#7b4a34",2.64,1.58,.82,.18,.07,1.1),i.box("#cbbca2",2.95,-.06,.82,.6,.06,1),i.a("box","#b2543a",0,2.42,-1.1,c+.5,.1,2.1,-.42),i.box("#a3492f",0,2.8,-.16,c+.5,.12,.2),i.box("#8f5a3c",0,2.02,-1.95,c+.3,.08,.25),i.box("#e8ecf0",-2.2,0,-1.42,.8,.85,.7),i.box("#33302c",-1.35,0,-1.42,.85,.85,.7),i.box("#5b646b",-1.35,.2,-1.06,.6,.4,.02);for(let l of[-.2,.2])i.cyl("#111",-1.35+l,.85,-1.42,.13,.05);i.cyl("#c9ced3",-1.15,.9,-1.42,.16,.16),i.box("#e8ecf0",-.5,0,-1.42,.8,.85,.7),i.box("#fff",2.15,1,-1.66,.55,.75,.3),i.cyl("#c9ced3",2.15,1.75,-1.66,.08,.3),i.box("#f2d21f",.15,.35,-1.75,.06,.55,.06),i.box("#d3202a",.15,.6,-1.66,.24,.07,.07),i.box("#8a5a36",.9,.62,-.1,1.3,.08,.8);for(let l of[.4,1.4])i.box("#8a5a36",l,0,-.1,.1,.62,.6);i.cyl("#fff",.7,.7,-.1,.14,.03),i.cyl("#fff",1.15,.7,0,.14,.03),i.out(),i.box("#c9ced3",54.3,Yi,15.7,.5,.8,.35),i.box("#f2d21f",54.3,Yi+.3,15.89,.3,.3,.04)});let _1=new Is({color:"#bfe6fb",transparent:!0,opacity:.55,roughness:.08,metalness:0}),Od=[];for(let i of ko)for(let r of[-1,1]){let c=ye(_n+i+r*.55,Yi+1.02,yn-1.86);pe(c,f=>{for(let p of[0,.7])f.box("#fff",-r*.27,p,0,.54,.06,.05);for(let p of[.03,.51])f.box("#fff",-r*p,0,0,.06,.76,.05)});let l=new mt($.box,_1);l.scale.set(.46,.68,.02),l.position.set(-r*.27,.38,0),c.add(l),Od.push({g:c,q:r})}let zd=ye(_n+2.66,Yi,yn+.32);pe(zd,i=>{i.box("#a5673f",0,0,.5,.07,1.56,1),i.box("#8a5232",.04,.15,.5,.02,.5,.7),i.box("#8a5232",.04,.8,.5,.02,.55,.7),i.a("sph","#d8b04a",.07,.78,.88,.05,.05,.05)});let Vo=new mt($.box,new ei({color:"#f0001c",toneMapped:!1}));Vo.position.set(_n-.12,Yi+1.62,yn-1.75),Vo.scale.set(.16,.16,.05),X.add(Vo),pe(X,i=>i.box("#fff",_n-.12,Yi+1.48,yn-1.77,.36,.28,.05));let y1=[[[[49.9,16.75],[50.9,18.6],[52.6,18.25],[54.6,18.3],[54.7,20.2]],.2,{c:"#2e86ab",s:1.05}],[[[51.1,18.3],[52.6,18.25],[54.6,18.3],[55.7,20]],.12,{c:"#e07a5f",lu:1}],[[[52,18.7],[52.7,18.25],[54.7,18.3],[56.5,20.3]],.06,{c:"#f2b134",s:.72}]].map(([i,r,c],l)=>{let f={pe:V[1],h:Ee[0],g:"#34435e",...c},p={...ot(v=>j(v,0,0,0,0,{k:"cam",...f})),P:i,k:r};return l||(p.tel=ye(54.7,Yi,20.2),pe(p.tel,v=>j(v,0,0,0,.1,{...f,k:"tel"}))),p}),b1=[[_n+ko[0],Yi+1.45,yn-2.1],[_n+ko[1],Yi+1.45,yn-2.1],[_n+3,Yi+1,yn+.82]],Bd=new rt(B?130:190,0,i=>{if(ut[15].q>.35){i.l=.2,i.a=0,i.s=0;return}i.x=_n+x(-2.4,2.4),i.z=yn+x(-1.4,1.5),i.y=Yi+x(.25,1.75),i.m=i.l=x(2,4.5),i.s=x(1,1.7),i.r=.86,i.g=.86,i.b=.2,i.a0=x(.24,.4),i.a=0,i.u=-1,i.f=x(6)},(i,r)=>{let c=ut[15].q;if(i.s)if(i.u<0&&c>.25+i.f*.03&&(i.u=M(x(3)),i.m=i.l=9,i.v=0,i.a1=h(i.a,.16)),i.u<0){let l=1-i.l/i.m;i.x+=n(_a*.9+i.f)*r*.25,i.y+=a(_a*.7+i.f*2)*r*.12,i.a=i.a0*w(0,.15,l)*w(1,.85,l)}else{let l=b1[i.u];if(i.v)i.u===2?i.x+=r*1.5:i.z-=r*1.5,i.y+=r*.8,i.s+=r*.9,i.a1-=r*.17,i.a1<=0&&(i.l=0);else{let f=l[0]-i.x,p=l[1]-i.y,v=l[2]-i.z,b=m(f,p,v),S=r*2.3/h(b,.1);i.x+=f*S,i.y+=p*S,i.z+=v*S,i.s=h(.7,i.s-r*.5),b<.35&&(i.v=1)}i.a=h(0,i.a1)}}),qs=document.createElement("b");qs.className="avviso",qs.hidden=!0,s("targhe").append(qs);let kd=[];{let i=(r,c,l,f,p,v,b)=>{let S=ye(r,c,l);S.rotation.y=f;let A=new Ke,E=h(1,M(p/1.45));for(let Y=0;Y<b;Y++)for(let J=0;J<E;J++)(Y||J!==M(E/2))&&A.box("#ffd77a",(J-(E-1)/2)*p/E,Y*1.55+.42,v/2+.05,.44,.78,.05);let F=new mt(A.geo(),new ei({vertexColors:!0}));S.add(F),kd.push(F)};[[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([r,c,l,f,p,v])=>{let b=ye(0,0,0);pe(b,S=>Je(S,r,3.72,c,l,f,p,v)),i(r,3.72,c,l,f,p,v)}),pe(X,r=>{r.in(40.2,3.72,41.4),r.box("#b9aa92",0,-1,0,4.8,1,3.2),ga(r,4.8,3.2,1.8,"#e6d9c2","#9c7450",c=>{c.box("#3b6ea5",-1.4,0,-1,1.6,.45,.7),c.box("#3b6ea5",-1.4,.45,-1.28,1.6,.42,.16),c.box("#e8ecf0",1.9,0,-1.2,.75,1.45,.65),c.box("#8a5a36",.4,.5,-.1,1.1,.07,.7),c.box("#8a5a36",.4,0,-.1,.12,.5,.12),c.box("#b5322a",.65,.57,-.2,.36,.24,.12),j(c,-.5,0,.3,.9,{k:"av",c:"#c0392b"}),j(c,1.2,0,.3,-1.2,{c:"#6a4c93",lu:1}),j(c,-1.5,.2,-.75,.2,{k:"giu",c:"#f2b134",s:.72}),c.a("cyl","#333",-.1,.78,.62,.05,.2,.05,d/2,0,-.8)}),r.in(0,1.8,-.1),ze(r,4.8,3.2,0,"#a3492f"),r.out(),r.out();for(let c of[36.6,43.9])r.cyl("#2d3b45",c,3.7,43.4,.06,2.6)})}let M1=[36.6,43.9].map(i=>{let r=new mt($.sph,new ei({color:"#ffe9a8"}));return r.position.set(i,6.45,43.4),r.scale.setScalar(.26),X.add(r),r}),Go=new mt(new Cs(.55,1.7,20,1,!0),new ei({color:"#fff0b8",transparent:!0,opacity:0,side:Ci,depthWrite:!1,blending:Ns}));Go.position.set(40.85,4.45,42.35),Go.rotation.set(0,0,d/2+.15),X.add(Go),pe(X,i=>{Je(i,-2,3.72,49.8,0,9,4,2,{m:"#f0c98a",p:"#33698f",t:"#a3492f"}),i.box("#f5ead6",-2,3.72,52.1,2.2,2.1,.5),i.box("#3a5a74",-2,3.72,52.3,1.5,1.7,.2),i.in(3.4,3.72,56.2),i.cyl("#9aa3ab",0,0,0,.06,2.4),i.out();for(let c=0;c<5;c++)i.box("#fff",-6.8+c*.5,3.72+.01,54.8,.4,.02,.4);i.box("#d9a441",-7.2,3.72,53.6,.1,1.4,1.4),i.box("#d9a441",-6,3.72+1.35,53.6,2.5,.08,.1),oi(i,4.4,3.72,56,-1.2,"av")}),gi("SCUOLA",3,.62,-2,6.55,51.98,0,"#33698f"),gi(["PUNTO DI","RACCOLTA"],1.7,1,3.4,6,56.27,0,"#0a8a43");let Vd=[];for(let i=0;i<12;i++)Vd.push({...ot(r=>j(r,0,0,0,0,{k:"cam",lu:i%2,s:i?.74:1.02,c:i?void 0:"#33698f"})),k:i*.055,f:i?[.4+(i-1)%4*.72,54.9+M((i-1)/4)*.72]:[2.6,54.4]});let ds={div:1,c:"#c6d62f",g:"#c6d62f",e:"#c6d62f",gu:"#22272d",s:1.08,pe:"#9fb6c8"};pe(X,i=>{i.in(55,3.75+.75,-19.6,.35,1.15,-1.35),zs(i,"#2b6fd1"),i.a("cyl","#d9dfe4",-.6,1.1,0,.6,2.3,.6,0,0,d/2),i.a("sph","#d9dfe4",-1.75,1.1,0,.25,.6,.6),i.box("#ff8a1a",-1,.75,.62,.6,.4,.03),i.box("#111",-1,.94,.64,.6,.03,.03),i.out(),i.cyl("#b9c46a",53.4,3.75-.06,-17.8,1.5,.06),j(i,50.9,3.75,-15.9,2.4,{...ds,k:"naso",ma:lr}),j(i,50.3,3.75,-15.3,2.4,{...ds,k:"naso"}),j(i,54.7,3.75,-15.4,d+.35,{...ds,k:"naso",ma:lr}),j(i,53.1,3.75,-18.35,.9,{...ds,k:"spa",ma:(c,l,f,p)=>{c.a("cyl","#8a5a36",l-.1,f-.12,p+.1,.02,.9,.02,.8),c.box("#33302c",l-.1,f-.5,p+.38,.26,.02,.3)}}),j(i,49.2,3.75,-14.4,.9,{...ci,k:"tel"});for(let c=0;c<6;c++){let l=48.6+c*1.5,f=-13.6-(c===0?1.2:0);i.cyl("#ddd",l,3.75,f,.05,.9)}i.box("#d3202a",52.3,3.75+.75,-13.6,7.6,.1,.03),i.box("#fff",52.3,3.75+.62,-13.6,7.6,.1,.03),zn(c=>On(c,"vf"),47.6,3.75,-15.6,.7),Je(i,59.2,be(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:"#e9c98f"})});let Gd=cr([51.25,4.7,-16.25],[53.6,4.9,-18.6],.5,90,.75,.24),Hd=cr([54.55,4.7,-15.85],[53.9,5,-18.3],.5,70,.7,.24);bo([[48.6,4.3,-15.2],[49.2,3.82,-15],[50,4.1,-15.1],[50.85,4.65,-15.85]]),bo([[48.6,4.3,-15],[50.5,3.82,-14.6],[53,3.82,-14.7],[54.3,4,-14.9],[54.65,4.65,-15.35]]),qi("sostanze",3.75,[[49.4,-16.4,2,d*.7],[51,-17.4],[52.1,-18.2,4,1,"gin"],[51,-17.2]],{...ds,k:"por",cas:"#f2b134"},0,.8,{gin:(i,r)=>{j(i,0,0,0,0,{...ds,k:"gin"}),i.box("#f2b134",-.4,0,.1,.3,.24,.3)}}),qi("sostanze",3.75,[[49.6,-14.7,2,1.2],[55.6,-14.6],[56.4,-16.6,3,d,"gin"],[55.7,-14.5]],{...ds,k:"por",cas:"#e8ecf0"},5,.8,{gin:i=>j(i,0,0,0,0,{...ds,k:"gin"})});let Uu=new rt(B?80:120,0,i=>{i.x=53.4+x(-.8,.8),i.z=-18+x(-.8,.8),i.y=4,i.m=i.l=x(3,6),i.s=1.2,i.q=x(.6,1.3),i.r=.74,i.g=.8,i.b=.34},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.55*i.q*(1-c),i.x+=r*1.5*i.q*c*1.6,i.z-=r*.9*i.q*c,i.s=1.4+c*4.4,i.a=.4*w(0,.1,c)*(1-c)});pe(X,i=>{Je(i,-40.6,3.72,38.6,.5,3.6,2.8,1,{m:"#c0563b",t:"#7b4a34"});for(let c=0;c<9;c++){let l=2.2+c*.42;i.cyl("#8a5a36",-37+a(l)*4.4,3.72,42+n(l)*4.4,.07,.9);let f=l+.21;if(c<8)for(let p of[.35,.7])i.box("#a5713f",-37+a(f)*4.32,3.72+p,42+n(f)*4.32,1.85,.08,.05,-f-d/2)}i.in(-34.4,3.72,40.2,-.2),i.box("#8b949c",0,.3,0,2.7,.08,1.4),i.box("#d8c274",0,.38,0,2.5,.05,1.2),i.box("#f4f6f8",0,.38,-.66,2.7,1.9,.06),i.box("#f4f6f8",1.32,.38,0,.06,1.9,1.36),i.box("#f4f6f8",0,.38,.66,2.7,.62,.06),i.box("#1f5fbf",0,.6,.695,2.7,.2,.02),i.box("#1f5fbf",0,.6,-.695,2.7,.2,.02);for(let c of[-1.32,0,1.32])i.box("#dfe3e8",c,1,.66,.07,1.28,.07);i.box("#f4f6f8",0,2.24,-.2,2.8,.07,1),i.box("#dfe3e8",0,2.24,.66,2.7,.07,.07),Di(i,[-.4,.4],.66,.26),i.box("#666",1.75,.35,0,.9,.1,.12),i.out(),zn(ma,-31.5,3.72,39.65,-.2),i.cyl("#c0392b",-38.6,3.72,44.4,.2,.1),i.box("#d8c274",-39.6,3.72,43.6,.9,.6,.6)});let S1=ot(i=>bi(i,0,0,0,0,.92,"#8a5530","cav")),T1=ot(i=>oi(i,0,0,0,0,"cam",{e:0})),A1=ot(i=>bi(i,0,0,0,0,1.05,"#d9b382")),w1=ot(i=>oi(i,0,0,0,0,"cam",{lu:1,e:0})),Ho=ot(i=>bi(i,0,0,0,0,.72,"#e07f2e")),Fu=ye(-34.4-1.34*a(.2),3.72+.34,40.2-1.34*n(.2));Fu.rotation.order="YXZ",pe(Fu,i=>{i.box("#b98d6c",-.75,0,0,1.5,.06,1.2);for(let r=0;r<6;r++)i.box("#8a5a36",-.2-r*.24,.06,0,.05,.03,1.15)});let Ou=ye(-32.7,3.72,44.1);Ou.rotation.y=.12,pe(Ou,i=>{let r="#f4f6f8";i.box("#8b949c",-.3,.28,0,2.3,.1,1),i.box(r,-.3,.38,-.48,2.3,1,.05),i.box(r,-1.42,.38,0,.05,1,1),i.box(r,-.3,1.36,0,2.35,.07,1.04),i.box(r,.6,.38,.48,.5,1,.05),i.box(r,-1.28,.38,.48,.3,1,.05),i.box(r,.84,.38,0,.05,1,1),i.box("#dfe3e8",-1.55,.42,.56,.6,.92,.05),i.box(r,1.12,.24,0,.62,.62,1.02),i.a("box",r,1,1.03,0,.5,.62,.98,0,0,-.42),i.a("box","#26313e",1.13,1.02,0,.38,.42,.86,0,0,-.42),i.box("#26313e",.72,.86,0,.36,.36,1.04),i.box("#c4242b",-.3,.24,.515,2.3,.09,.02),i.box("#fff6cf",1.44,.42,.32,.03,.14,.18),i.box("#fff6cf",1.44,.42,-.32,.03,.14,.18),Di(i,[-.85,.95],.47,.24),i.box("#8b949c",-.4,.1,.72,1.1,.06,.42)}),hi(Ou,Qi("trasa",1.7,.2,(i,r)=>ui(i,"TRASPORTO ANIMALI",r/2,.1,.17,"#1c2b52",1.6)),-.35,1.395,.53);let sn=ye(-35.9,3.72,44.9);pe(sn,i=>{let r="#9fb6c8";i.box(r,0,0,0,.6,.05,.42),i.box(r,0,.05,-.19,.6,.36,.04),i.box(r,-.28,.05,0,.04,.36,.42),i.box(r,0,.4,0,.62,.05,.44);for(let c=0;c<6;c++)i.box("#5b7183",-.24+c*.1,.05,.19,.025,.36,.025);i.box("#5b7183",0,.45,0,.26,.05,.06)});let Wd=ye(.29,.05,-.19,sn);pe(Wd,i=>{for(let r=0;r<5;r++)i.box("#5b7183",0,0,.02+r*.09,.025,.35,.025);i.box("#5b7183",0,.16,.2,.03,.03,.4)});let qd={c:"#3b8f5a",g:"#34435e",pe:"#f0c9a4",h:"#6b4426",lu:1,s:.85},Wo=ot(i=>j(i,0,0,0,0,{...qd,k:"por"})),qo=ye(0,-60,0);pe(qo,i=>j(i,0,0,0,0,{...qd,k:"gin"}));let Xo=ye(48,3.8,-2.4);pe(Xo,i=>{i.box("#1a1d22",0,.2,0,3.1,6,.34),i.box("#3a3f46",0,.14,0,3.22,.14,.42),i.box("#3a3f46",0,6.12,0,3.22,.14,.42)});let hy=gi("12:00",2.8,5.6,0,3.2,.18,0,"#16324f","#9fc3e6",Xo,1),Xd=(()=>{let i=document.createElement("canvas");i.width=560,i.height=700;let r=i.getContext("2d");r.fillStyle="#fff",r.beginPath(),r.roundRect(0,0,560,700,40),r.fill(),r.fillStyle="#c44a00",r.beginPath(),r.roundRect(0,0,560,130,[40,40,0,0]),r.fill(),r.fillStyle="#fff",r.font='700 66px "Montserrat",Arial',r.textAlign="center",r.fillText("IT-alert",280,88),r.fillStyle="#14253d",r.font='700 52px "Montserrat",Arial',r.fillText("MESSAGGIO",280,225),r.fillText("DI ESEMPIO",280,285),r.font='400 42px "Montserrat",Arial',["Leggi tutto il testo","e segui le indicazioni","delle autorità.","Avvisa chi ti è vicino."].forEach((f,p)=>r.fillText(f,280,380+p*62));let c=new is(i);c.colorSpace=xi,c.anisotropy=8;let l=new mt(new ln(2.6,3.25),new ei({map:c,transparent:!0}));return l.position.set(0,3.1,.21),Xo.add(l),l})();pe(X,i=>{i.cyl("#d5d9dd",48,3.5,-1,4.3,.26),[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([c,l,f,p],v)=>{j(i,c,3.72,l,f,{k:"av",lu:p,s:v===1?.8:1}),i.box("#111",c+n(f)*.36,3.72+.62,l+a(f)*.36,.1,.18,.03,f)}),j(i,48.2,3.72,1.9,.4,{c:"#d9d4c7",h:"#d8d8d8"})});let E1=[0,1,2].map(()=>{let i=new mt(new sa(1,.02,8,48),new ei({color:"#ffffff",transparent:!0}));return i.position.set(48,7,-2.5),X.add(i),i});pe(X,i=>{i.cyl("#c9b79a",-20,3.5,52,4.4,.25),i.in(-19.3,3.72+.17,52.34,d/2).in(0,0,0,0,1,-d/2),j(i,0,0,0,0,{c:"#2e86ab",g:"#34435e",fermo:1}),i.out().out(),i.in(-16.9,3.72,50.2,-.35),i.box("#e8ecf0",0,0,0,.6,2.3,.4),i.box("#0a8a43",0,1.15,.2,.52,.9,.06),i.box("#0a8a43",0,2.3,0,.9,.55,.3),i.out(),i.in(-23,3.72,50,.4),i.box("#8a5a36",0,.28,0,1.5,.08,.42),i.box("#8a5a36",0,.46,-.2,1.5,.28,.06),i.out(),j(i,-21.35,3.72,51.7,1.05,{k:"tel",c:"#6a4c93",lu:1})}),gi("DAE",.8,.42,-16.85,6.28,50.38,-.35,"#0a8a43");let Yd=ye(-20,3.72,51.72);pe(Yd,i=>{let r="#34435e";for(let c of[-.1,.1])Se(i,r,[c,.4,.27],[c,.09,.33],.078),Se(i,r,[c,.09,.33],[c,.08,-.03],.066),i.box("#2b2624",c,.03,-.16,.11,.09,.2)});let Zd=ye(0,.4,.27,Yd);pe(Zd,i=>{let r="#f0c9a4",c="#c0392b",l=[0,.27,.36];i.a("cap",c,0,.13,.17,.165,.19,.125,Math.atan2(l[2],l[1]));for(let f of[-1,1])Se(i,c,[f*.165,l[1]-.01,l[2]-.01],[f*.03,-.02,.355],.052),Se(i,r,[f*.045,.01,.355],[f*.012,-.06,.355],.04);i.a("ico",r,0,-.07,.355,.075,.05,.075),i.a("ico",r,.01,-.04,.36,.065,.045,.065),i.a("cap",r,0,l[1]+.08,l[2]+.05,.055,.05,.055,.6),i.a("sph",r,0,l[1]+.2,l[2]+.13,.135,.15,.135),i.a("sph","#3a2a20",0,l[1]+.265,l[2]+.1,.148,.115,.145);for(let f of[-.05,.05])i.box("#1d1d22",f,l[1]+.16,l[2]+.252,.03,.036,.02)});let Jd=(i,r,c,l,f,p=1)=>{let v=f==="x",b=(S,A,E,F,Y,J,Z,oe)=>v?i.a(S,A,r,c+F*p,l+E*p,oe,J*p,Y*p,Z):i.a(S,A,r+E*p,c,l-F*p,Y*p,oe,J*p,0,Z);b("box","#fff",0,0,.1,.1,d/4,.014);for(let S of[-1,1])b("sph","#fff",S*.035,.035,.05,.05,0,.007);for(let[S,A,E,F,Y]of[[.004,.03,.018,.052,.62],[0,.004,.044,.014,0],[-.002,-.026,.017,.062,.62]])b("box","#0a8a43",S,A,E,F,v?Y:-Y,.02)},$d=ot(i=>{j(i,0,0,0,0,{k:"cam",c:"#f2b134",pe:(x(),V[1]),g:(x(),"#4c4a48"),h:(x(),Ee[0]),ma:(r,c,l,f)=>{r.box("#0a8a43",c,l-.31,f,.16,.26,.34),r.box("#24272c",c,l-.05,f,.04,.05,.14);for(let p of[-1,1])Jd(r,c+p*.081,l-.19,f,"x")}})}),zu=ye(-20.05,3.72,52.98);zu.rotation.y=d,pe(zu,i=>{j(i,0,0,0,0,{k:"gin",c:"#f2b134",pe:V[1],g:(x(),"#4c4a48"),h:Ee[0]}),i.box("#0a8a43",-.45,0,.05,.34,.16,.28),Jd(i,-.45,.162,.05,"y")}),pe(X,i=>{for(let[c,l,f]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){i.in(c,be(c,l)-.05,l,c,1.35*f),i.cyl("#6b4a30",0,0,0,.12,.8);for(let p=0;p<5;p++)i.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][p],0,.95+p*.46,0,.86-p*.15,.85,.86-p*.15,0,p,0,.16);i.out()}j(i,-50.7,8.02,-28.6,.9,{k:"sal",c:"#ff5a1f",h:"#8c8c8c"}),i.a("cyl","#6b4a30",-49.6,8.02+.14,-29.9,.16,1.5,.16,0,.4,d/2),i.cyl("#b98a52",-50,8.02,-28,.18,.16)});let Kd=[];for(let i=0;i<5;i++){let r=ot(f=>oi(f,0,0,0,0,"cam",{e:"#ffffff"})),c=r.g,l=new mt(new Cs(.5,2,16,1,!0),new ei({color:"#fff3c0",transparent:!0,opacity:.13,side:Ci,depthWrite:!1,blending:Ns}));l.position.set(.2,.65,1.35),l.rotation.x=-d/2-.12,c.add(l),Kd.push(r)}let C1=ot(i=>bi(i,0,0,0,0,1.1,"#5a3a24")),Bu=ye(-48,12.4,-27);pe(Bu,i=>{i.box("#2b2f38",0,0,0,.5,.18,.4);for(let r of[-1,1])for(let c of[-1,1])i.box("#444",r*.35,.08,c*.35,.5,.05,.06,r*c*-.78),i.cyl("#c9ced3",r*.52,.16,c*.52,.3,.02);i.a("sph","#ff7a1a",0,-.06,.1,.1,.1,.1)});let Qd=new mt(new Cs(1.6,4.3,24,1,!0),new ei({color:"#dff0ff",transparent:!0,opacity:.09,side:Ci,depthWrite:!1,blending:Ns}));Qd.position.y=-2.2,Bu.add(Qd),pe(X,i=>{i.in(-26.4,7.02,-40.2),i.box("#b9aa92",0,-1.4,0,7.4,1.4,4.2),i.in(-1.9,0,0),ga(i,3.6,4.2,2.3,"#dfe7ee","#8b98a5",c=>{c.box("#5d6a77",0,.7,-1.2,2.8,.1,.9);for(let l of[-1.2,1.2])c.box("#5d6a77",l,0,-1.2,.1,.7,.7);for(let l of[-.9,0,.9])c.box("#1b2733",l,.8,-1.45,.7,.5,.06),c.box(l?"#7ec8f0":"#8cd19a",l,.84,-1.41,.62,.42,.02);c.box("#222",-1.15,.8,-1,.4,.2,.3),c.box("#222",.55,.8,-.95,.4,.2,.3),c.box("#3d7f4d",0,1.45,-2,2.2,.65,.04),oi(c,-.6,0,-.4,d,"av"),oi(c,.6,0,-.4,d,"tel")}),i.out(),i.in(1.8,0,0),i.box("#e9eef3",0,0,-2,3.8,2.3,.12),i.box("#e9eef3",1.84,0,0,.12,2.3,4.2),i.box("#aab4be",0,-.1,0,3.8,.1,4.2),i.box("#e9eef3",0,1.85,2.04,3.8,.45,.12),i.box("#ff7a1a",0,1.72,2.08,3.7,.14,.14),i.out(),i.box("#c9d2da",0,2.3,0,7.8,.22,4.6),i.box("#1746a2",0,2.5,2.1,7.8,.6,.2),i.box("#1746a2",0,2.5,-2.1,7.8,.6,.2);for(let c of[-3.8,3.8])i.box("#1746a2",c,2.5,0,.2,.6,4.4);for(let c=0;c<7;c++)i.cyl("#c0392b",-2.6,2.5+c*1.1,-1,.07-.004*c,.55),i.cyl("#fff",-2.6,3.05+c*1.1,-1,.07-.004*c,.55);for(let c of[7.4,8.6])i.box("#ddd",-2.6,c,-1,1.4,.05,.05),i.box("#ddd",-2.6,c,-1,.05,.05,1.4);i.out(),oi(i,-29.8,7.02,-36.6,.7,"sal"),i.box("#8a5a36",-29,7.02,-35.2,1.1,.5,.5),i.box("#d3202a",-29.2,7.02+.5,-35.2,.4,.2,.3),oi(i,-29,7.02,-35.9,0,"spa")}),gi("MISERICORDIA",5.6,.5,-26.4,9.82,-37.9,0,"#1746a2");let R1=ma(ye(-24.6,7.06,-40)),I1=On(ye(-20.6,7.02,-39.5),"pc"),P1=[[-28.4,-37,-25.3,-38.4,"por","#d3202a"],[-27.4,-36.6,-24,-38.2,"cam"],[-28,-36,-21.6,-38.6,"por","#f2b134"],[-26.6,-35.8,-20,-38.1,"cam"]].map(([i,r,c,l,f,p],v)=>Object.assign(ot(b=>oi(b,0,0,0,0,f,{cas:p,e:"#ffffff"})),{x:i,z:r,a:c,c:l,i:v}));qi("sede",7.02,[[-23.2,-37.2,2,d],[-22.6,-36],[-29,-34.6,2,-.4],[-23.6,-35]],{...Nt,k:"por",cas:"#8b949c",e:0},3,1);let L1=[0,1,2].map(()=>{let i=new mt(new sa(1,.03,8,40),new ei({color:"#ffffff",transparent:!0}));return i.position.set(-29,15.9,-41.2),X.add(i),i}),jd=new rt(46,1,i=>{i.x=15.2+x(-.8,.8),i.z=48.2+x(-.4,.6),i.y=5.6+x(0,.5),i.m=i.l=x(.35,.8),i.s=x(.5,1),i.r=1,i.b=.05,i.a=.6},(i,r)=>{i.y+=r*1.5;let c=i.l/i.m;i.a=.65*c,i.g=.12+.42*c,i.s*=1-r*.8}),ep=new rt(70,0,i=>{let r=ut[14].q>.5;i.u=!r&&x()<.5?1:0,i.x=15.2+x(-.8,.8),i.z=49.4+x(-.6,.9),i.y=6.3,i.m=i.l=x(2,4),i.s=.8;let c=x(.18,.38);i.r=i.g=i.b=c},(i,r)=>{let c=1-i.l/i.m;i.u?(i.x+=r*1.3,i.y=u(7,i.y+r*.25),i.z+=r*.35,i.s=.8+c*1.5):(i.z+=r*1.1,i.y+=r*(c>.35?1.9:.25),i.s=.9+c*2.8),i.a=.42*w(0,.12,c)*(1-c)}),tp=0,ip=[];{let i=new ri({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#9fc3dd",emissiveIntensity:.25});for(let r=0;r<7;r++){let c=ye(0,x(-20,-7),0);for(let l=0;l<6;l++){let f=new mt($.sph,i);f.position.set(x(-5,5),x(-.6,1),x(-2,2)),f.scale.set(x(2,4),x(1.1,2),x(1.6,2.6)),c.add(f)}c.userData=[r/7*e,x(76,92)],ip.push(c)}}let ku={calore:["#f1cd88",3.7,"#ffe09a",.6],siccita:["#ecd09a",3.3,"#ffe6b0",.55],"incendio-casa":["#a7b0ba",1.9,"#f0ece6",.5],blackout:["#22335a",.4,"#9db4e8",.2],sostanze:["#c3cba6",2.3,"#f2f0d2",.5],dispersi:["#40557e",.75,"#a9bfe8",.3],x:["#8fc4e6",3.1,"#fff0d6",.55],allerta:["#8fc4e6",3,"#fff0d6",.55],temporale:["#6d8296",1.1,"#c9d8ea",.4],alluvione:["#9db8c9",2.5,"#eef2f4",.6],frana:["#9db3bd",2.1,"#f0e8da",.5],incendio:["#d9a57c",2.4,"#ffc58a",.45],neve:["#c3d7e8",2.2,"#f3f6ff",.65],ricovero:["#f0c49a",2.8,"#ffd6a0",.5],attesa:["#a9d3ec",3.1,"#fff0d6",.55]},N1=[["#8fc4e6",3.1],["#a9c3cf",2.4],["#9aa9b5",1.7],["#77889a",1.2]],ai=null,Ge=null,Hn=U,_a=0,Si=1,Ti=1,np=0,Rt={x:0,y:2,z:0,r:150,t:.35,p:1.07},qe={x:0,y:1,z:0,r:150,t:.35,p:1.07},Xs=0,Vu=1;try{let i=localStorage.getItem("citta-lim");Xs=i===null?matchMedia("(pointer:coarse)").matches&&innerWidth>=1500?1:0:+i}catch(i){}let dr=()=>Si<=760&&!(Ti<=520&&Si>=600);addEventListener("resize",Yo);let F1=i=>/^(https|\/)/.test(i)?i:Fm+i;s("leggi").onclick=()=>{ap(s("leggi").getAttribute("aria-expanded")==="true"),Ge&&(qe.r=Ge.cam[0]*ps(Ge)),s("corpo").scrollTop=0};let Gu=()=>{Wu(),document.body.classList.add("avvio"),s("avvio").hidden=!1,s("aTit").focus({preventScroll:!0})};s("bMenu").onclick=()=>{let i=ai;if(i&&i.sq&&!i.finita)return Ku();i&&$o(),an(),Ni(null,0),Gu()};let Hu=()=>{s("avvio").hidden=!0,document.body.classList.remove("avvio")},Wu=()=>{let i=document.querySelector(".guida");i&&i.classList.remove("guida")},z1=["Verde","Gialla","Arancione","Rossa"],B1=["Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.","Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.","Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.","Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni."],Zo=[["Ingresso","La guardiania registra chi entra e chi esce. Mezzi e persone hanno passaggi separati.",-21.6,5,41,10,.12,1.12],["Segreteria","Qui ti registri all’arrivo e segnali medicine, allergie e altri bisogni.",-17.2,4.9,39.4,9,.1,1.1],["Infermeria","I soccorritori della Misericordia assistono chi si è fatto male o non sta bene.",-19.1,4.8,33.2,8.5,.1,1.08],["Bagni e docce","Stanno lontani dalla cucina e si puliscono più volte al giorno. Un bagno è accessibile a chi usa la carrozzina.",-25,4.8,33.4,9.5,.1,1.12],["Cucina e mensa","I volontari cucinano e servono i pasti. Si fa la fila e si mangia insieme.",-12.4,4.8,34,10.5,.05,1.06],["Tende","Ogni famiglia ha i suoi letti e le coperte per dormire.",-18,4.8,30,10.5,.05,1.02],["Area gioco","I bambini giocano con un volontario: anche questo aiuta a stare meglio.",-11.6,4.8,39.8,8.5,.1,1.05]];s("azione").addEventListener("click",i=>{let r=i.target.closest("button");if(r){if(r.closest("#viag")){i.stopPropagation(),tc();return}Ze.s===1&&!(Ge&&Mn[Ge.id])?(Ze.dopo=0,tc()):Ze.id&&!Ze.s&&Ai[Ze.id].prima&&ec()}},!0);let gr=i=>Ni(O[((Ge?Ge.k-1:-1)+i+ut.length)%ut.length]),Ys=s("voce"),ms=0,xr=0,op=innerWidth<=760?"Visita":"Visita guidata";s("bTour").textContent=op,Ys.onended=()=>{ti.voce(0),s("ascolta").textContent="Ascolta",ms&&(xr=setTimeout(Xu,2200))},s("ascolta").onclick=()=>{Ys.paused?cp():(an(),qu())},s("bTour").onclick=()=>{if(ms){an(),qu();return}ms=1,s("bTour").setAttribute("aria-pressed",!0),s("bTour").textContent=innerWidth<=760?"Ferma":"Ferma visita",Ge=null,Xu()};let Yu=i=>(...r)=>{an(),i(...r)};s("prec").onclick=Yu(()=>gr(-1)),s("succ").onclick=Yu(()=>gr(1)),s("chiudi").onclick=s("bCasa").onclick=Yu(()=>Ni(null));let lp=()=>{ti.ferma(Hn?1:0),s("bPausa").textContent=Hn?"Riprendi":"Pausa",s("bPausa").setAttribute("aria-pressed",Hn)};s("bPausa").onclick=()=>{Hn=!Hn,lp()},lp();for(let i of["spilli","gruppi"])s(i).onclick=r=>{let c=r.target.closest("button");c&&(s("eChiudi").click(),an(),Ni(ut[c.dataset.n]))};{let i=s("pSuoni"),r=s("bSuoni"),c=()=>{for(let p of i.querySelectorAll("[data-s]"))p.setAttribute("aria-checked",ti.on[p.dataset.s]);let f=ti.on.musica||ti.on.effetti;r.classList.toggle("muto",!f),r.setAttribute("aria-label",f?"Suoni accesi: scegli musica ed effetti":"Suoni spenti: scegli musica ed effetti")},l=f=>{i.hidden=!f,r.setAttribute("aria-expanded",f)};r.onclick=()=>l(i.hidden),i.onclick=f=>{let p=f.target.closest("[data-s]");p&&(ti.scegli(p.dataset.s,!ti.on[p.dataset.s]),c())},document.addEventListener("pointerdown",f=>{!i.hidden&&!s("mossa").contains(f.target)&&l(!1)}),i.onkeydown=r.onkeydown=f=>{f.key==="Escape"&&!i.hidden&&(l(!1),r.focus(),f.stopPropagation())},c()}document.addEventListener("click",i=>{let r=i.target.closest("button");r&&!r.closest(".risp,#azione,#mossa")&&ti.tocco()}),s("bLim").onclick=()=>{Xs=Xs?0:1;try{localStorage.setItem("citta-lim",Xs)}catch(i){}Yo()};let V1=document.documentElement;document.fullscreenEnabled||(s("bPieno").hidden=!0),s("bPieno").onclick=()=>{let i=document.fullscreenElement?document.exitFullscreen():V1.requestFullscreen();i&&i.catch&&i.catch(()=>{s("bPieno").hidden=!0})},document.addEventListener("fullscreenchange",()=>s("bPieno").textContent=document.fullscreenElement?"Esci da schermo intero":"Schermo intero");{let i=0,r={sx:()=>qe.t-=.045,dx:()=>qe.t+=.045,piu:()=>Ma(.975),meno:()=>Ma(1.026)},c=()=>{clearInterval(i),i=0};for(let l of s("mossa").querySelectorAll("[data-m]"))l.onpointerdown=()=>{c(),r[l.dataset.m](),i=setInterval(r[l.dataset.m],30)},l.onpointerup=l.onpointerleave=l.onpointercancel=c,l.oncontextmenu=f=>f.preventDefault(),l.onclick=f=>{if(f.detail===0)for(let p=0;p<5;p++)r[l.dataset.m]()};addEventListener("blur",c)}let up=i=>{i=[...i];for(let r=i.length-1;r>0;r--){let c=M(Math.random()*(r+1));[i[r],i[c]]=[i[c],i[r]]}return i},gs=[["Rossa","#b3221b","#fff"],["Blu","#0b3a75","#fff"],["Verde","#11733a","#fff"],["Gialla","#ffd21f","#14253d"]],ya={s:2,d:3,t:0},Zs=i=>`<span class="sq" style="background:${gs[i][1]};color:${gs[i][2]}">${gs[i][0]}</span>`,G1=i=>i===1?"1 punto":i+" punti",Zu=0,ba=()=>{clearInterval(Zu),Zu=0},Jo=i=>{let r=i?ya.s*ya.d:10;ai={l:up(ly).slice(0,r),i:0,p:0,e:[],sq:i?Array(ya.s).fill(0):null,t:i?ya.t:0},fp()},Qu=()=>{let i=ai;s("gTab").innerHTML=i.sq.map((r,c)=>`<li class="${!i.finita&&c===i.chi?"ora":""}" style="--c:${gs[c][1]};--k:${gs[c][2]}"><span>${gs[c][0]}</span><b>${r}</b></li>`).join("")},q1=i=>i.length?`<h3>Da ripassare</h3><ul class="lista rip">${i.map(r=>`<li><button type="button" data-n="${r.n}">${r.k}. ${r.t}</button></li>`).join("")}</ul>`:"",pp=()=>{s("gOpz").hidden=s("gSquadre").hidden=!1,s("gSolo").hidden=s("gApri").hidden=!0,s("gTit").textContent="Sfida a squadre"};s("bGioca").onclick=$u,s("aSquadre").onclick=()=>{$u(),pp()},s("aGioca").onclick=()=>{$u(),Jo(0)},s("aEsplora").onclick=O1,s("gChiudi").onclick=Ku,s("gioco").onclick=i=>{var f,p;let r=i.target.closest("button"),c=ai;if(!r||!c)return;let l=r.dataset;if(l.k)dp(+l.k);else if(l.c){ya[l.c]=+l.v;for(let v of r.parentNode.children)v.setAttribute("aria-pressed",v===r)}else if(l.n){let v=ut[l.n];$o(),Ni(v)}else(p=(f={gApri:pp,gSolo:()=>Jo(0),gSquadre:()=>Jo(1),gAvanti:()=>{c.i<c.l.length-1?(c.i++,fp()):X1()},gAncora:()=>Jo(c.sq?1:0),gFine:()=>{$o(),Gu()},gResta:W1,gStop:()=>{ba(),s("gPunti").textContent="",r.remove(),s("gTit").focus({preventScroll:!0})}})[r.id])==null||p.call(f)};let xs=s("scena"),rn=new Map,vr=0,ju=0,ef=0;xs.onpointerdown=i=>{xs.setPointerCapture(i.pointerId),rn.set(i.pointerId,[i.clientX,i.clientY]),ef=0,vr=0},xs.onpointermove=i=>{let r=rn.get(i.pointerId);if(!r)return;let c=i.clientX-r[0],l=i.clientY-r[1];if(ef+=o(c)+o(l),r[0]=i.clientX,r[1]=i.clientY,rn.size>1){let[f,p]=[...rn.values()],v=m(f[0]-p[0],f[1]-p[1]);vr&&Ma(vr/v),vr=v,gp(c/2,l/2)}else i.buttons&2||i.shiftKey?gp(c,l):(qe.t-=c*.0055,qe.p=_(qe.p-l*.0045,.25,1.5))};let mp=i=>{rn.delete(i.pointerId),vr=0};xs.onpointerup=i=>{if(mp(i),ef<8&&!rn.size){let r=performance.now();r-ju<340?(Y1(i),ju=0):ju=r}},xs.onpointercancel=mp,xs.oncontextmenu=i=>i.preventDefault(),xs.addEventListener("wheel",i=>{i.preventDefault(),Ma(y(_(i.deltaY,-90,90)*.0016))},{passive:!1});let Ma=i=>qe.r=_(qe.r*i,8,370);addEventListener("keydown",i=>{if(s("elenco").open||i.ctrlKey||i.metaKey||i.altKey||i.target.tagName==="INPUT")return;let r=i.key;if(ai){r==="Escape"?Ku():r==="PageDown"&&s("gAvanti")&&(i.preventDefault(),s("gAvanti").click());return}if(r==="PageDown"||r==="PageUp"){i.preventDefault(),an(),gr(r==="PageDown"?1:-1);return}if(r==="Escape"&&Ge)an(),Ni(null);else if(r==="n"||r==="N")an(),gr(1);else if(r==="p"||r==="P")an(),gr(-1);else if(document.activeElement===xs){if(r==="ArrowLeft")qe.t-=.18;else if(r==="ArrowRight")qe.t+=.18;else if(r==="ArrowUp")qe.p=_(qe.p-.1,.25,1.5);else if(r==="ArrowDown")qe.p=_(qe.p+.1,.25,1.5);else if(r==="+"||r==="=")Ma(.86);else if(r==="-")Ma(1.16);else return;i.preventDefault()}});let xp=()=>{let i=ut.find(r=>"#"+r.h===location.hash);i&&i!==Ge&&Ni(i,0)};addEventListener("hashchange",xp);let tf=new vt,nf=new vt,vp=0,Ko=0,sf=0,Z1={neve:1,112:1,sede:1},J1={c:"#1b2233",g:"#1b2233",st:"#d3202a",b:"#1b2233",bf:"#d3202a",pe:"#e0b48c",h:"#222",div:1},$1={c:"#24406e",g:"#8fa3bd",st:"#dfe3e8",b:"#24406e",bf:"#dfe3e8",pe:"#d9a07a",h:"#222",div:1},K1={c:"#22345c",g:"#22345c",v:"#e8e23a",st:"#f4f6f8",b:"#ffffff",bf:"#22345c",pe:"#e0b48c",h:"#3a2a20",div:1},Q1={c:"#7c858d",g:"#5b646d",st:"#ffd21f",b:"#5b646d",bf:"#ffd21f",pe:"#e0b48c",h:"#222",div:1},j1={c:"#6b7350",g:"#5f6647",e:"#5b6344",pe:"#d9a07a",h:"#222",div:1},af={c:"#d3202a",g:"#d3202a",st:"#f4f6f8",v:"#f4f6f8",pe:"#e0b48c",h:"#3a2a20",div:1},eg={c:"#1f5fbf",g:"#4c4a48",v:"#ff7a1a",pe:"#f0c9a4",h:"#6b4426",div:1},si=(i,r)=>({c:Re[i%Re.length],pe:V[i%4],h:Ee[i%5],lu:i%2,g:["#34435e","#4c4a48","#6a5641"][i%3],...r}),dy=(i,r,c)=>Qi("b"+i,1.5,.3,(l,f,p)=>{c(l,f,p)}),Qo=(i,r,c)=>l=>{pe(l,p=>zi(p,0,0,0,0,r));let f=Qi("m"+i,1.6,.3,c);return hi(l,f,0,.34,.428),hi(l,f,0,.34,-.428,d),cs(l,-.1,.87,0,.18,.62),l},tg=(i,r,c,l=.17)=>(f,p,v)=>{f.fillStyle=i,f.fillRect(0,.03,p,v-.06),ui(f,r,p/2,v/2,l,c,p*.86)},_p=(i,r,c,l,f,p=1)=>v=>{pe(v,S=>da(S,r,c));let b=Qi("f"+i,1.7,.34,(S,A,E)=>ui(S,l,A/2,E/2,.24,f,A*.94));return hi(v,b,-.3,1.02,.512),hi(v,b,-.3,1.02,-.512,d),p&&cs(v,.45,1.42,0,.24,.86),v},ig=(i,r,c,l)=>f=>{pe(f,v=>{v.box(r,0,.3,0,2.1,.46,.94),v.box(r,-.3,.76,0,1.45,.42,.9),v.box("#26313e",-.3,.82,0,1.48,.26,.8),v.box("#26313e",-.3,.82,0,1.25,.26,.92),v.box("#f4f6f8",-.3,1.18,0,1.5,.05,.92),v.box("#1b1c1f",1.07,.26,0,.08,.16,.94);for(let b of[-1,1])v.box("#fff6cf",1.055,.5,b*.33,.04,.15,.18);Di(v,[-.68,.68],.42,.26)});let p=Qi("u"+i,1.9,.26,(v,b,S)=>ui(v,c,b/2,S/2,.19,l,b*.94));return hi(f,p,0,.56,.478),hi(f,p,0,.56,-.478,d),cs(f,.1,1.24,0,.18,.7),f},Sa={pc:i=>On(i,"pc"),jeep:ma,acqua:$h,vvf:i=>On(i,"vf"),mis:_u,cc:Qo("cc","#1a2340",(i,r,c)=>{i.fillStyle="#d3202a",i.fillRect(0,.22,r,.05),ui(i,"CARABINIERI",r/2,.12,.18,"#fff",r*.8)}),ps:Qo("ps","#3f8fd0",(i,r,c)=>{i.fillStyle="#fff",i.fillRect(0,.03,r,.22),ui(i,"POLIZIA",r/2,.145,.2,"#1b4f8a",r*.7)}),pl:Qo("pl","#f4f6f8",tg("#1c3f7a","POLIZIA LOCALE","#fff")),gdf:Qo("gdf","#6b757e",(i,r,c)=>{i.fillStyle="#ffd21f",i.fillRect(0,.23,r,.05),ui(i,"GUARDIA DI FINANZA",r/2,.12,.16,"#fff",r*.9)}),cri:_p("cri","#f7f8fa","#d3202a","CROCE ROSSA","#d3202a"),ingv:_p("ingv","#f4f6f8","#1f5fbf","INGV","#1f5fbf",0),sa:ig("sa","#c8202a","SOCCORSO ALPINO","#fff"),ei:i=>{pe(i,c=>{zs(c,"#5c6645"),c.box("#4c5539",-.5,.46,0,2.1,.5,1.02),c.box("#727b58",-.5,.96,0,2.1,.62,1)});let r=Qi("ei",1.5,.3,(c,l,f)=>ui(c,"ESERCITO",l/2,f/2,.22,"#fff",l*.8));return hi(i,r,-.5,1.28,.512),hi(i,r,-.5,1.28,-.512,d),i}},ng={pc:"Protezione Civile",jeep:"Protezione Civile",acqua:"Protezione Civile",vvf:"Vigili del fuoco",mis:"Misericordia",cc:"Carabinieri",ps:"Polizia di Stato",pl:"Polizia locale",gdf:"Guardia di finanza",cri:"Croce Rossa",ingv:"INGV",sa:"Soccorso alpino",ei:"Esercito"},rf={pc:Nt,jeep:Nt,acqua:Nt,vvf:ci,mis:li,cc:J1,ps:$1,pl:K1,gdf:Q1,cri:af,ingv:eg,sa:Hs,ei:j1},of=new ln(1.15,.76,10,1);of.translate(.575,0,0);let yp=i=>{let r=document.createElement("canvas");r.width=192,r.height=128,i(r.getContext("2d"));let c=new is(r);return c.colorSpace=xi,new ri({map:c,side:Ci,roughness:.8})},sg=yp(i=>["#0a8a43","#ffffff","#d3202a"].forEach((r,c)=>{i.fillStyle=r,i.fillRect(c*64,0,64,128)})),ag=yp(i=>{i.fillStyle="#003399",i.fillRect(0,0,192,128),i.fillStyle="#ffcc00";for(let r=0;r<12;r++){let c=r*d/6,l=96+n(c)*42,f=64-a(c)*42;i.beginPath();for(let p=0;p<10;p++){let v=p%2?3.4:8.6,b=p*d/5;i[p?"lineTo":"moveTo"](l+n(b)*v,f-a(b)*v)}i.fill()}}),_r=(i,r,c,l,f=3.6,p=0)=>[-1,1].forEach((v,b)=>{let S=i+v*l*a(p),A=c-v*l*n(p);pe(X,F=>{F.cyl("#dfe3e8",S,r,A,.045,f),F.a("sph","#d8b04a",S,r+f,A,.08,.08,.08),F.cyl("#b9aa92",S,r-.3,A,.2,.42)});let E=new mt(of,b?ag:sg);E.position.set(S+.04,r+f-.45,A),E.rotation.y=p,E.castShadow=!0,X.add(E)});_r(0,7,1.9,5.1,4.6),_r(-25,7,-34.9,4.4,3.6),_r(3.7,3.72,52.7,.75,4);let bp=[...rr.map(i=>{let r=i[i.length-1];return r[0]===13&&r[1]===-2?[...i.slice(0,-2),[27.6,-1.8],[26.4,-2.4]]:i[0][0]===13&&i[0][1]===-3?i.slice(1):i}),...z],bn=[],Js=[];for(let i of bp){let r=-1,c=(p,v)=>{if(m(p,v)>91)return r=-1;let b=bn.push([p,v])-1;Js.push([]),r>=0&&(Js[r].push(b),Js[b].push(r)),r=b},l=(p,v,b)=>{let S=h(2,Math.ceil((m(v[0]-p[0],v[1]-p[1])+m(b[0]-v[0],b[1]-v[1]))/1.5));for(let A=1;A<=S;A++){let E=A/S,F=1-E;c(F*F*p[0]+2*F*E*v[0]+E*E*b[0],F*F*p[1]+2*F*E*v[1]+E*E*b[1])}},f=i[0];c(f[0],f[1]);for(let p=1;p<i.length;p++){let v=i[p+1],b=v?[(i[p][0]+v[0])/2,(i[p][1]+v[1])/2]:i[p];v?l(f,i[p],b):l(f,[(f[0]+b[0])/2,(f[1]+b[1])/2],b),f=b}}bn.forEach((i,r)=>bn.forEach((c,l)=>{l>r&&m(i[0]-c[0],i[1]-c[1])<2.3&&!Js[r].includes(l)&&(Js[r].push(l),Js[l].push(r))}));let Mp=(i,r)=>{let c=1e9,l=0;return bn.forEach((f,p)=>{let v=m(f[0]-i,f[1]-r);v<c&&(c=v,l=p)}),l},Sp=(i,r)=>{let c=Mp(...i),l=Mp(...r),f=bn.map(()=>1e9),p=[],v=new Set([c]);for(f[c]=0;v.size;){let S=-1;for(let A of v)(S<0||f[A]<f[S])&&(S=A);if(v.delete(S),S===l)break;for(let A of Js[S]){let E=f[S]+m(bn[S][0]-bn[A][0],bn[S][1]-bn[A][1]);E<f[A]&&(f[A]=E,p[A]=S,v.add(A))}}if(f[l]>=1e9)throw Error("strada interrotta verso "+r);let b=[r];for(let S=l;S!==void 0;S=p[S])b.unshift(bn[S]);return b.unshift(i),b},cf=i=>i.slice(1).reduce((r,c,l)=>r+m(c[0]-i[l][0],c[1]-i[l][1]),0),Wn=(i,r,c,l,f,p,v=r.L||(r.L=cf(r)))=>{let[b,S]=Mi(r,c),A=Mi(r,h(0,c-.8/v)),E=Mi(r,u(1,c+.8/v)),F=E[0]-A[0],Y=E[1]-A[1],J=l===void 0?be(b,S)+.04:l,Z=m(F,Y)>.01?Math.atan2(-Y,F):i.rotation.y;return p!==void 0&&c>=1&&(Z=p),i.position.set(b,J,S),i.rotation.y=f>0&&c>0?Ki(i.rotation.y,Z,u(1,f*8)):Z,[b,J,S]},rg=[["cc","CARABINIERI",-69,39.2,"#ead9b4","#1a2340"],["ps","POLIZIA DI STATO",-65,39.2,"#dfe6ef","#24569c"],["pl","POLIZIA LOCALE",-61,39.2,"#f3efe6","#1c3f7a"],["gdf","GUARDIA DI FINANZA",-57,39.2,"#e6e2d4","#4d5861"],["ei","ESERCITO",-53,39.2,"#d8d5bd","#4c5539"],["vvf","VIGILI DEL FUOCO",-69,47,"#e9c1a6","#c4242b"],["mis","MISERICORDIA DI ARICCIA",-65,47,"#f4f6f8","#003f85"],["cri","CROCE ROSSA",-61,47,"#fbfbfb","#d3202a"],["sa","SOCCORSO ALPINO",-57,47,"#eee3cf","#c8202a"],["ingv","INGV",-53,47,"#e4ebf3","#1f5fbf"]],Tp={pc:[-21.6,-36.4,0],jeep:[-21.4,-34.6,0],acqua:[-21.8,-38,0]},jo=[];rg.forEach(([i,r,c,l,f,p],v)=>{pe(X,A=>{if(Je(A,c,3.72,l,0,3.3,2.8,2,{m:f,p:"#5b646d",t:"#a3492f",piatto:v%3===1}),i==="vvf"||i==="mis"||i==="cri"){A.box(i==="vvf"?"#c4242b":"#dfe3e8",c+.62,3.72,l+1.42,1.5,1.4,.1);for(let E=1;E<4;E++)A.box("#8b949c",c+.62,3.72+E*.34,l+1.475,1.5,.03,.02)}}),gi(r,3.1,.34,c,3.72+1.62,l+1.53,0,p),_r(c,3.72+3.1,l+1.32,1.35,1.5),Tp[i]=[c+.3,l+2.5,0];let S=ye(c+.3,3.72,l+2.5);Sa[i](S),jo.push({k:i,g:S,x:c,z:l,w:ot(A=>j(A,0,0,0,0,{...rf[i],div:0,k:"cam"})),w2:ot(A=>j(A,0,0,0,0,{...rf[i],div:0,k:"cam",lu:v%2}))})});let Ai={alluvione:{m:[["vvf",29.5,22.6,d/2],["pl",30.5,26.8,d/2,"av"],["jeep",31,31.2,d/2,"ind"]]},frana:{m:[["vvf",22.6,-17.2,0,"ind"],["cc",30.4,-17.2,d,"av"],["pc",19.4,-17.4,0,"tel"]]},terremoto:{m:[["vvf",8.3,-11.5,-1.9,"spa"],["mis",10.2,-3.6,-.3,"man"],["ingv",22.8,-2.6,2.8,"gin"],["cc",9.6,-7.6,-1.6,"av"]]},incendio:{m:[["pc",-22.4,-9.6,1.2],["jeep",-20.6,-5.4,2.2],["cc",-20.6,-1.8,1.6,"tel"]]},neve:{prima:1,m:[["ps",9.4,-21.4,2.6,"av"]]},112:{prima:1,m:[["pl",8.6,42.6,d,"av"],["cc",-4.6,40.6,.1,"tel"]]},attesa:{m:[["cri",30.2,37.4,d/2,"man"],["jeep",29.8,40.4,2.7,"ind"]]},coc:{da:[0,10.4],m:[["jeep",-4.7,5.1,-2.2],["mis",4.9,5.6,-1.1],["cc",7.2,2.9,-.9,"tel"],["pl",-6.8,2.6,-2.2,"av"]]},ricovero:{prima:1,m:[["pc",-14.7,39.7,d/2],["ei",-25.6,42.2,.4,"por"],["cri",-22.6,44.8,.1,"man"]]},calore:{m:[["mis",-42.2,29.4,d-.2,"man"]]},siccita:{m:[["acqua",-51.5,-1,.35]]},"incendio-casa":{m:[["vvf",21.5,53.6,2.75],["mis",15.6,46.9,0,"man"],["ps",17.6,44.6,.2,"av"]]},gas:{prima:1,m:[["vvf",46.8,14.6,1.6,"tel"]]},scuola:{prima:1,m:[["vvf",2.6,46.9,.3,"ind"],["pl",-2.4,44.9,.1,"av"]]},sostanze:{m:[["vvf",47.6,-15.6,.7],["cc",44.6,-20.6,2.6,"av"],["mis",43.6,-17.6,1.2,"tel"]]},animali:{prima:1,m:[["jeep",-31.5,39.65,-.2]]},defibrillatore:{m:[["mis",-16.4,46.6,-1.9,"man"]]},dispersi:{prima:1,m:[["sa",-41.6,-28.4,d,"ind"],["vvf",-39.4,-30.6,d,"tel"],["cc",-37.4,-29.8,d,"av"]]},elicottero:{m:[["sa",-26.6,-58.6,2.4,"tel"],["mis",-32.4,-59.4,1.2],["gdf",-24.6,-56.2,1.2,"ind"]]},ospedale:{m:[["vvf",66.6,-1.6,0],["cc",63.6,-5.4,1.5,"av"],["pc",70.4,-1.7,0,"ind"]]},incidente:{m:[["vvf",5.6,75.9,0],["mis",2,72.9,0],["ps",18.4,75.8,d,"av"],["cri",-1.2,73,0,"man"],["pc",22.8,74.9,d,"ind"]]},ordigno:{m:[["cc",-68.4,14.2,2.8,"av"],["pl",-66,18.9,0,"ind"],["ei",-77.4,14.2,0],["jeep",-70.8,17.6,0]]},grotta:{m:[["sa",55.2,-45.7,.3],["mis",51.9,-43.2,.3],["cc",48,-39.7,1,"tel"]]},treno:{m:[["vvf",46.1,16.8,d/2],["ps",44.3,14.4,d,"av"]]}};for(let i in Ye){let r=Ye[i].mesh(X);(ht[i]||(ht[i]=[])).push(r)}for(let i in Bi){let r=Bi[i],c=0;r.l.forEach(([l,,f],p)=>{(Object.values(Ai).some(v=>v.m.some(b=>m(b[1]-l,b[2]-f)<2.4))||z.some(v=>xe(l,f,v)<1.9))&&(ve.position.set(0,-90,0),ve.scale.setScalar(.001),ve.updateMatrix(),r.m.setMatrixAt(p,ve.matrix),c=1)}),c&&(r.m.instanceMatrix.needsUpdate=!0)}let py=[];{let i={};for(let r in Ai)Ai[r].m.forEach(c=>{let l=(ht[r]||[]).find(f=>f.mezzo&&m(f.position.x-c[1],f.position.z-c[2])<1.6);c.fisso=l})}let lf={},Ap=(i,r,c)=>lf[i+r]||(lf[i+r]=(()=>{let l=ye(0,-60,0);Sa[c[0]](l);let f=c[4]?[0,1].map(S=>{let A={...rf[c[0]],div:0,pe:V[(r+S)%4],h:Ee[(r*2+S)%5],lu:S&&r%2},E=ot(F=>j(F,0,0,0,0,{...A,k:"cam"}));return E.f=ye(0,-60,0),pe(E.f,F=>j(F,0,0,0,0,{...A,k:S?["tel","ind","av"][r%3]:c[4]})),E}):[],p=Tp[c[0]],v=Ai[i].da,b=v?[...Sp([p[0],p[1]],v),[c[1],c[2]]]:Sp([p[0],p[1]],[c[1],c[2]]);return{g:l,e:f,P:b,L:cf(b)}})()),Ze={id:0,s:0,t:0},uf=(i,r)=>{for(let c of ht[i]||[])c.visible=r},tc=()=>{if(Ze.s!==1)return;Ze.s=2,Ze.t=99;let i=Ge;Ai[Ze.id].m.forEach((c,l)=>{let f=Ze.f[l];Wn(f.g,f.P,1,void 0,0,c[3]),c.fisso&&(f.g.visible=!1)}),uf(Ze.id,!0);let r=s("viag");r&&(r.hidden=!0),i&&!rn.size&&pr(i),Ze.a=0,Ze.dopo&&Ze.dopo()},Yt=(i,r,c)=>{let l=ot(f=>j(f,0,0,0,0,{...i,div:0,k:"cam"}));return l.f=0,r&&(l.f=ye(0,-60,0),pe(l.f,f=>j(f,0,0,0,0,{...i,div:0,k:r,...c}))),l},ic=(i,r)=>{let[c,l]=Mi(i.map(b=>[b[0],b[b.length-1]]),r);if(i[0].length<3)return[c,,l];let f=0,p=i.slice(1).map((b,S)=>{let A=m(b[0]-i[S][0],b[2]-i[S][2]);return f+=A,A}),v=_(r)*f;for(let b=0;b<p.length;b++){if(v<=p[b]||b===p.length-1)return[c,g(i[b][1],i[b+1][1],p[b]?_(v/p[b]):1),l];v-=p[b]}},Hi=(i,r,c,l,f=0,p=3.75,v=1)=>{let b=ic(r,c),S=b[1]===void 0?typeof p=="function"?p(b[0],b[2]):p:b[1],A=i.f&&(c>=1||c<=0&&i.pos0);return St(i,b[0],S,b[2],l,f),i.g.visible=!!v&&!A,i.f&&(i.f.visible=!!v&&!!A,i.f.position.set(b[0],S,b[2]),i.f.rotation.y=f),[b[0],S,b[2]]},Ta=(i,r="#9fc3e6")=>{let c=ye(0,-60,0);return pe(c,l=>{l.box("#c9ced3",0,.42,0,.5,.05,1.35),l.box("#f4f6f8",0,.47,0,.46,.07,1.3);for(let f of[-.2,.2])for(let p of[-.5,.5])l.cyl("#8b949c",f,.06,p,.02,.38),l.a("cyl","#222",f,.05,p,.05,.04,.05,0,0,d/2);l.in(0,.62,.62,0,.92,-d/2),j(l,0,0,0,0,{...i,fermo:1,k:""}),l.out(),l.box(r,0,.55,.18,.5,.2,.86)}),c},vs=(i,r,c,l,f,p,v=.95)=>{let b=c.L3||(c.L3=cf(c.map(se=>[se[0],se[se.length-1]]))),S=ic(c,l),A=ic(c,u(1,l+.7/b)),E=ic(c,h(0,l-.7/b)),F=A[0]-E[0],Y=A[2]-E[2],J=m(F,Y)>.01?Math.atan2(F,Y):i.rotation.y,Z=S[1]===void 0?3.75:S[1];i.position.set(S[0],Z,S[2]),i.rotation.y=f>0?Ki(i.rotation.y,J,u(1,f*7)):J,i.visible=!!p;let oe=i.rotation.y;St(r,S[0]-n(oe)*v,Z,S[2]-a(oe)*v,f,oe),r.g.visible=!!p,r.f&&(r.f.visible=!1)},hf=i=>{let r=ye(0,-60,0);return pe(r,c=>{j(c,0,.06,0,0,{...i,k:"sed"}),c.box("#22272d",0,.28,0,.38,.05,.38),c.box("#22272d",0,.3,-.18,.38,.42,.05);for(let l of[-1,1])c.a("cyl","#33302c",l*.25,.25,-.03,.25,.04,.25,0,0,d/2),c.a("cyl","#c9ced3",l*.25,.25,-.03,.2,.05,.2,0,0,d/2)}),r},Mn={},Aa=(i,r,c,l,f,p={})=>Mn[i]={id:i,n:0,q:0,dur:r,S:c,T:l,f,k:-1,sporco:1,...p},lg=i=>{let r=Mn[i];r.n=1,r.q=0,r.k=-1,r.viaggio=0},wi=i=>(i=_(i),i*i*(3-2*i)),xt=(i,r,c)=>_((i-r)/(c-r)),df=18.02;pe(X,i=>{for(let[r,c,l]of[[-47.6,-67.2,.9],[-44.6,-67.1,.7],[-47.9,-64.6,.8],[-43.4,-65.6,.6]])i.a("ico","#8d8478",r,be(r,c)+.1,c,l,l*.7,l,0,r,0,.5);for(let r=0;r<13;r++){if(r===4||r===5||r===6)continue;let c=.5+r*.16,l=1.7+r*.52,f=-46+n(c)*l,p=-66+a(c)*l;i.box("#cbb389",f,be(f,p)-.08,p,.75,.14,.75,c)}for(let r=0;r<9;r++){let c=1.3+T(r,2)*.3,l=4+T(r,5)*2,f=-46+n(c)*l,p=-66+a(c)*l;i.a("ico","#77695a",f,be(f,p)+.1,p,.3,.24,.3,0,r,0,.5)}i.cyl("#c9ced3",-29,5.36,-62,2.3,.09),i.cyl("#ffffff",-29,5.37,-62,2.05,.09),i.cyl("#5b6067",-29,5.38,-62,1.9,.09);for(let r of[-.55,.55])i.box("#fff",-29+r,5.48,-62,.24,.02,1.6);i.box("#fff",-29,5.48,-62,1,.02,.24)});let wa=ye(-29,6.42,-62);pe(wa,i=>{i.a("sph","#f4f6f8",0,0,0,1.05,.64,.62),i.a("sph","#26313e",.52,.08,0,.62,.46,.52),i.a("cyl","#d3202a",-1.55,.12,0,.13,2.1,.13,0,0,d/2),i.box("#d3202a",-2.5,.1,0,.42,.74,.07),i.box("#26313e",-.15,-.2,.6,.62,.6,.06),i.box("#8b949c",.1,.52,.62,.14,.12,.34);for(let r of[-.4,.4])i.box("#444",0,-.9,r,1.7,.05,.05),i.cyl("#444",.3,-.9,r,.03,.55),i.cyl("#444",-.3,-.9,r,.03,.55);i.cyl("#444",0,.58,0,.06,.3),j(i,.45,-.55,.18,d/2,{c:"#d3202a",e:"#f4f6f8",k:"sed",s:.8})});{let i=Qi("elis",1.5,.24,(r,c,l)=>ui(r,"ELISOCCORSO",c/2,l/2,.2,"#d3202a",c*.92));for(let r of[1,-1])hi(wa,i,-1.45,.13,.137*r,r>0?0:d)}let wp=ye(0,.92,0,wa);pe(wp,i=>{i.box("#333",0,0,0,5,.03,.17),i.box("#333",0,0,0,.17,.03,5)});let nc=new mt($.cyl,new ri({color:"#222"}));X.add(nc);let sc=ye(0,-60,0);pe(sc,i=>j(i,0,0,0,0,{...Hs,k:"man"}));let fg=[si(1,{c:"#2e86ab",z:"#e8590c"}),si(2,{c:"#f2b134",z:"#3b8f5a",lu:1})].map((i,r)=>{let c=l=>{let f=ye(0,-60,0);return pe(f,p=>j(p,0,0,0,0,{...i,k:l})),f};return{y:c(r?"sed":"su"),a:c("por"),g:Yt(i)}}),hg=[Yt(li,"man"),Yt({...li,lu:1},"gin")],ac=ye(0,-60,0);pe(ac,i=>{j(i,0,0,0,0,{...si(1,{c:"#2e86ab"}),k:"sed"}),i.box("#f2c94c",0,.42,-.08,.52,.42,.34),j(i,.8,0,.1,0,{...si(2,{c:"#f2b134",lu:1}),k:"sed"}),i.box("#f2c94c",.8,.42,.02,.52,.42,.34),i.box("#8a5a36",.4,0,-.02,1.6,.22,.4)}),Aa("elicottero",34,[.1,.24,.4,.5,.76],["Due escursionisti sono in cima. Una frana ha portato via il sentiero e non riescono più a scendere.","Hanno chiamato il 112. Restano fermi in un punto sicuro. Uno solo alza le braccia a forma di Y: vuol dire «Sì, ci serve aiuto».","L’elicottero arriva: stanno fermi, lontani dal bordo, con cappelli e zaini tenuti stretti.","Il tecnico del soccorso alpino scende con il verricello e li aggancia all’imbracatura.","Salgono a bordo uno alla volta.","A valle li controllano i soccorritori: coperta, qualcosa di caldo e via, al sicuro."],(i,r,c,l,f)=>{wp.rotation.y=r*(i>.2&&i<.93||Ze.s===1?25:0);let p=[-29,6.42,-62],v=[-38,19,-56],b=[-45.6,25.6,-65.6],S=wi(xt(i,.2,.4)),A=wi(xt(i,.76,.93)),E=S<1?[g(g(p[0],v[0],S),g(v[0],b[0],S),S),g(g(p[1],24,S),g(24,b[1],S),S),g(g(p[2],v[2],S),g(v[2],b[2],S),S)]:b;A>0&&(E=[g(b[0],p[0],A),g(b[1],p[1],A*A),g(b[2],p[2],A)]),f||(E=p);let F=i>.2&&i<.93;wa.position.set(E[0]+(F?n(r*1.3)*.07:0),E[1]+(F?n(r*1.9)*.08:0),E[2]),wa.rotation.y=A>0?Ki(2.9,-.2+e,_(A*3)):g(-.3,2.9-0,S)*1,wa.rotation.z=F?-.06*(S<1?1:A>0?-1:0):0;let Y=[[.42,.48,1,0],[.51,.57,0,1],[.59,.64,1,0],[.67,.73,0,1]],J=0,Z=-1;i>.42&&i<.735&&(J=i<.48?xt(i,.42,.48):i<.51?1:i<.57?1-xt(i,.51,.57):i<.59?0:i<.64?xt(i,.59,.64):i<.67?1:1-xt(i,.67,.73),i>.505&&i<.57&&(Z=0),i>.665&&(Z=1));let oe=g(E[1]-.5,df,wi(J)),se=E[0]+.1,_e=E[2]+.75,$e=i>.42&&i<.735&&l;sc.visible=$e,sc.position.set(se,oe,_e),sc.rotation.y=2.6,nc.visible=$e,nc.position.set(se,(oe+1+E[1]+.5)/2,_e),nc.scale.set(.02,h(.05,E[1]+.5-oe-1),.02);let It=[[-46.5,-65.5],[-45.3,-66.6]];fg.forEach((We,it)=>{let ni=i>[.57,.73][it],Dt=Z===it,di=i>[.48,.64][it]&&!Dt&&!ni,Mr=xt(i,[.48,.64][it],[.505,.665][it]);We.y.visible=!!l&&!ni&&!Dt&&!di||!l,We.y.position.set(It[it][0],df+0,It[it][1]),We.y.rotation.y=it?.6:.4,We.g.g.visible=di&&!!l;let Sr=g(It[it][0],se-.3,Mr),kg=g(It[it][1],_e+.35,Mr);St(We.g,Sr,df,kg,c,1),We.a.visible=Dt,We.a.position.set(se-.05,oe,_e+.32),We.a.rotation.y=d+2.6-d*.1});let Jt=i>.94||f&&i>=1;ac.visible=Jt&&!!l,ac.position.set(-31.3,5.42,-59.6),ac.rotation.y=.5,hg.forEach((We,it)=>Hi(We,it?[[-32,-58.6],[-31.6,-58.6]]:[[-32.6,-59],[-32.2,-59.5]],xt(i,.9,.95),c,it?1.9:1.2,5.42,l&&i>.2))},{arr:.2,cam:{2:{x:-45,y:20.5,z:-65,r:17,t:.45,p:1.2},3:{x:-45,y:21,z:-65,r:15,t:.35,p:1.22},5:{x:-30,y:6.6,z:-61,r:13,t:.35,p:1.04}}});let Le=73,Ue=-9,pt=3.72,kt=1.8;pe(X,i=>{i.box("#b9aa92",Le,pt-1,Ue,11.4,1,3.9);for(let c=0;c<3;c++){let l=pt+c*kt;i.box("#d9dee3",Le,l-.1,Ue,11.2,.1,3.6),i.box(["#f3f6f8","#e6f0ea","#e8edf6"][c],Le,l,Ue-1.74,11.2,kt-.1,.12);for(let f of[-5.55,5.55])i.box("#f4f6f8",Le+f,l,Ue,.12,kt-.1,3.6);i.box("#f4f6f8",Le,l+kt-.24,Ue+1.78,11.2,.16,.08),i.box("#cfd8e0",Le,l,Ue-1.1,.1,kt-.1,1.2),i.box("#cfd8e0",Le,l,Ue+1.25,.1,kt-.1,1.05),i.box("#c4242b",Le,l+1.35,Ue+.1,.12,.12,1.2);for(let f=0;f<7;f++)i.box("#7ec8f0",Le-4.8+f*1.6,l+.7,Ue-1.665,.7,.6,.03)}i.box("#cfd6dc",Le,pt+3*kt-.1,Ue,11.4,.16,3.8);for(let c of[1,-1])i.box("#f4f6f8",Le,pt+3*kt+.05,Ue+c*1.86,11.4,.3,.1);for(let c of[-2.5,3])i.box("#aab3bb",Le+c,pt+3*kt+.05,Ue-.4,1.1,.5,.9);i.box("#d3202a",Le-2.8,pt+1.62,Ue+2.9,4,.12,2.2);for(let c of[-4.6,-1])i.cyl("#c9ced3",Le+c,pt,Ue+3.8,.06,1.62);let r=(c,l,f)=>{i.box("#c9ced3",c,l+.26,f,.62,.06,1.35),i.box("#f4f6f8",c,l+.32,f,.58,.08,1.3),i.box("#c9ced3",c,l,f-.68,.62,.62,.05)};r(Le+4.6,pt+kt,Ue-.8),r(Le-1.3,pt+kt,Ue-.8),i.in(Le-1.3,pt+kt+.5,Ue-.2,0,.92,-d/2),j(i,0,0,0,0,{...si(3),fermo:1,k:""}),i.out(),i.box("#9fc3e6",Le-1.3,pt+kt+.42,Ue-.42,.6,.2,.8),i.box("#8fb0c4",Le+2.6,pt,Ue-.6,2.2,.75,.5),j(i,Le+2.6,pt,Ue-1.1,0,{c:"#f4f6f8",g:"#f4f6f8",pe:V[0],h:Ee[1],lu:1,k:"av"});for(let c=0;c<4;c++)i.box("#3b6ea5",Le+1.1+c*.7,pt+.24,Ue+.9,.5,.06,.45);j(i,Le+1.1,pt,Ue+.9,0,si(4,{k:"sed"})),j(i,Le+2.5,pt,Ue+.9,0,si(6,{k:"sed",h:"#e2e2e2"}));for(let c of[-4.4,-3.2])i.cyl("#c9ced3",Le+c,pt+2*kt,Ue-1.3,.02,1.2);i.box("#8b949c",Le+3.4,pt+2*kt,Ue-1.2,.8,.7,.5),i.box("#7fd6a0",Le+3.4,pt+2*kt+.72,Ue-1.05,.5,.34,.04);for(let c=0;c<2;c++)for(let l=0;l<9;l++){let f=c?1:-1;i.box("#8b949c",Le+(c?6.1+l*.28:8.35-l*.28)+0*f,pt+c*kt+(c?1-l/9:(1-(8-l)/9)*1)*kt-kt/9,Ue+(c?.3:1.15),.32,.06,.8)}for(let c of[5.9,8.7])for(let l of[-.15,1.6])i.cyl("#6b757e",Le+c,pt,Ue+l,.05,3.8);i.box("#8b949c",Le+8.6,pt+kt-.06,Ue+.72,.7,.06,1.7),i.box("#8b949c",Le+5.9,pt+2*kt-.06,Ue+.3,.6,.06,.8),i.cyl("#ffffff",Le+7,pt-.02,Ue+10.6,2.1,.06),i.cyl("#5b6067",Le+7,pt-.01,Ue+10.6,1.9,.06);for(let c of[-.5,.5])i.box("#fff",Le+7+c,pt+.06,Ue+10.6,.24,.02,1.5);i.box("#fff",Le+7,pt+.06,Ue+10.6,.9,.02,.24)}),gi("OSPEDALE",4.6,.62,Le,pt+3*kt+.62,Ue+1.95,0,"#0b6b34"),gi("PRONTO SOCCORSO",3.8,.36,Le-2.8,pt+1.68+.12,Ue+4.02,0,"#d3202a"),_r(Le,pt,Ue+3.2,1.6,3.8),gi(["PUNTO DI","RACCOLTA"],1.5,.95,Le+1.6,pt+1.5,Ue+9.6,0,"#0a8a43"),pe(X,i=>{i.cyl("#9aa3ab",Le+1.6,pt,Ue+9.55,.05,2)});let dg=[0,1,2].map(i=>{let r=ye(Le,pt+i*kt,Ue-.5);return pe(r,c=>{c.box("#c4242b",0,0,.6,.07,1.34,1.16),c.box("#ffe08a",.05,.75,.95,.02,.3,.2)}),r}),Sn=[ye(0,-60,0),ye(0,-60,0)];Sa.mis(Sn[0]),Sa.cri(Sn[1]);let Ep={c:"#4fb3a5",g:"#4fb3a5",pe:V[1],h:Ee[0],cf:0},pf={c:"#f4f6f8",g:"#f4f6f8",pe:V[0],h:Ee[1],lu:1},mf=[Ta(si(5,{c:"#c0392b"})),Ta(si(2),"#9fe0c2"),Ta(si(7),"#c9d6f0")],gf=[Yt(li),Yt(pf),Yt(Ep)],pg=[hf(si(8,{h:"#e2e2e2"})),hf(si(1))],mg=[Yt(pf),Yt(Nt)],gg=Array.from({length:7},(i,r)=>({...Yt(si(r+3)),i:r})),Cp=[Yt(Ep,"ind"),Yt(pf,"tel")],xg=[Yt(ci),Yt(ci)],xf=new rt(B?40:70,0,i=>{i.x=Le-4.6+x(-.5,.5),i.z=Ue+x(-1,1.6),i.y=pt+2*kt+x(.3,1),i.m=i.l=x(1.6,3),i.s=x(.7,1.2),i.r=i.g=i.b=x(.25,.45),i.a0=x(.25,.4),i.a=0},(i,r)=>{let c=1-i.l/i.m;i.y+=r*.8,i.z+=r*.7,i.s+=r*.9,i.a=i.a0*w(0,.12,c)*(1-c)}),rc=new mt($.sph,new ei({color:"#5a0008",toneMapped:!1}));rc.position.set(Le+5.2,pt+3*kt+.2,Ue+1.95),rc.scale.setScalar(.16),X.add(rc);let vg=[[Le-5.2,Ue+5.4],[Le-3.4,Ue+3.3],[Le-3.2,Ue+.6],[Le-1.6,Ue+.4]];Aa("ospedale",36,[.12,.3,.52,.78],["Suona l’allarme: c’è del fumo in un reparto. Il personale chiude le porte tagliafuoco e chiama i soccorsi.","Prima ci si sposta sullo stesso piano, oltre la porta tagliafuoco: i malati a letto vengono spinti nella zona sicura.","Chi cammina esce dalla scala di emergenza. Niente ascensori, niente corse.","Barelle e carrozzine escono con il personale e i volontari verso il punto di raccolta.","Si fa l’appello: ci sono tutti. Le ambulanze portano i malati in altri ospedali."],(i,r,c,l,f)=>{l?(qn.position.set(Le,pt+3.4,Ue+4.6),qn.distance=15,qn.intensity=34):qn.intensity=0,rc.material.color.set(f&&(U||n(r*8)>0)?"#ff1030":"#5a0008");let p=f?wi(xt(i,.02,.09)):0;dg.forEach((A,E)=>A.rotation.y=g(1.5,E===2&&i>.12&&i<.34?1.5:0,p)),xf.o.visible=!!l&&!!f,xf.o.visible&&xf.step(c,i<.8?1:.2);let v=r*.055%1,b=[[82,-16.5],[82,-8],[80.4,-4.2],[Le-1,-3.6],[Le-4.4,-3.6]],S=[[Le-7,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]];if(!f)Wn(Sn[0],b,wi(xt(v,0,.3)),3.76,c),Wn(Sn[1],S,wi(xt(v,.3,.6)),3.76,c),Sn[0].visible=!0,Sn[1].visible=v<.6,vs(mf[0],gf[0],vg,xt(v,.4,.75),c,v>.36&&v<.96);else{let A=xt(i,.8,1);Wn(Sn[0],[[Le-4.4,-3.6],[66,-3.6],[64.2,-8],[64,-17.6]],wi(xt(i,.86,1)),3.76,c),Wn(Sn[1],[[82,-16.5],[82,-8],[80.4,-4.2],[Le+2,-3.6],[Le-1.6,-3.6]],wi(xt(i,.6,.76)),3.76,c),Sn[0].visible=!0,Sn[1].visible=i>.6,vs(mf[0],gf[0],[[Le-1.6,Ue+.4],[Le-3.2,Ue+.6],[Le-3.2,Ue+4],[Le-1.6,Ue+8.2]],xt(i,.54,.74),c,1)}[1,2].forEach(A=>{let E=pt+2*kt,F=[Le-(A===1?1.6:3.2),E,Ue-.5],Y=[F,[Le-.6,E,Ue+.1],[Le+1.2,E,Ue+.1],[Le+(A===1?4:2.2),E,Ue-(A===1?.3:.5)]];vs(mf[A],gf[A],Y,f?xt(i,.12+(A-1)*.05,.27+(A-1)*.05):0,c,1)}),gg.forEach(A=>{let E=A.i,F=E%2?2:1,Y=pt+F*kt,J=[[Le+1.6+E%3*1.1,Y,Ue+.8-E%2*.7],[Le+5.6,Y,Ue+(F===2?.3:.7)]],Z=F===2?[...J,[Le+6,Y,Ue+.3],[Le+8.5,pt+kt,Ue+.3],[Le+8.5,pt+kt,Ue+1.15],[Le+6,pt,Ue+1.15],[Le+5.4,pt,Ue+4],[Le+2.6+E%4*.75,pt,Ue+8.4+M(E/4)*.8]]:[...J,[Le+8.5,pt+kt,Ue+.7],[Le+8.5,pt+kt,Ue+1.15],[Le+6,pt,Ue+1.15],[Le+5.4,pt,Ue+4],[Le+2.6+E%4*.75,pt,Ue+8.4+M(E/4)*.8]],oe=f?xt(i,.3+E*.022,.56+E*.026):0;Hi(A,Z,oe,c,oe>=1?d*.95:.2,pt)}),pg.forEach((A,E)=>vs(A,mg[E],[[Le+(E?3.6:-.8),Ue+1.1],[Le+(E?2:-1.6),Ue+2.8],[Le+(E?1.8:-1.2),Ue+5],[Le+(E?.4:-.6),Ue+8.4+E*.9]],f?xt(i,.5+E*.05,.72+E*.05):0,c,1,.55)),Hi(Cp[0],[[Le+4.4,Ue+4.4],[Le+2.6,Ue+7.2]],f?xt(i,.3,.4):0,c,.4),Hi(Cp[1],[[Le+.6,Ue+4.4],[Le+.5,Ue+7.4]],f?xt(i,.08,.16):0,c,.2,pt),xg.forEach((A,E)=>Hi(A,[[67.2+E*.6,-2.6],[Le-3.6,Ue+4.4],[Le-3.4,Ue+.8+E*.5],[Le-4.4+E*.6,Ue+.2]],xt(i,.2+E*.02,.34+E*.02),c,0,3.75,l&&f&&i>.17&&i<.9))},{arr:.16,cam:{1:{x:Le,y:pt+3.2,z:Ue+2,r:17.5,t:.02,p:1.16},3:{x:Le+1.5,y:pt+1.8,z:Ue+5,r:21,t:.15,p:1}}}),pe(X,i=>{for(let c of[72.75,78])for(let l=-14;l<34;l+=2){if(c<74&&l>21&&l<27)continue;let f=l<-6?(-6-l)*.42:(l>26,0);i.cyl("#9aa3ab",l,be(l,c-f)-.1,c-f,.05,.62),i.box("#c9ced3",l+1,be(l,c-f)+.32,c-f,2.05,.2,.06,l<-6?.4:0)}i.in(9.1,3.74,75.6,.55),zi(i,0,0,0,0,"#c0392b"),i.box("#8a1f18",.86,.2,0,.3,.3,.7,.3),i.out(),i.in(11,3.74,74.6,2.5),zi(i,0,0,0,0,"#3b6ea5"),i.box("#274c74",.86,.2,.1,.3,.28,.6,-.3),i.out(),i.in(13.6,3.74,76,.16),da(i,"#e8e6df","#8b949c"),i.box("#e8e6df",.45,1.33,0,.24,.15,.86),i.out(),zi(i,16.2,3.74,74.2,d,"#d9d4c7");for(let c=0;c<26;c++)i.a("ico","#dfeaf2",8.4+T(c,1)*4.6,3.74+.03,74+T(c,4)*2.6,.07,.04,.07,0,c);i.a("tet","#ff2020",18.9,3.74+.02,73.6,.5,.5,.12);for(let c=0;c<2;c++){let l=3.2+c*3.3;i.box("#f4f6f8",l,3.74,68.3,3,.06,2.8),i.box("#1f5fbf",l,3.74,66.95,3,1.5,.08),i.box("#1f5fbf",l-1.5,3.74,68.3,.08,1.5,2.8),i.a("tet","#2b6fd1",l,3.74+1.5,68.3,3.2,.9,3),i.box("#f4f6f8",l,3.74+.3,67.9,.6,.06,1.4)}}),gi("POSTO MEDICO AVANZATO",4.6,.42,4.85,5.42,69.86,0,"#d3202a");let _g=[[10.3,78.9,"v","sed"],[11.6,79,"v","tel"],[8,73.7,"g","sed"],[12.4,73.6,"r",""]].map(([i,r,c,l],f)=>{let p=ye(i,3.76,r);pe(p,b=>{l?j(b,0,0,0,f<2?2.8:.3,{...si(f+2),k:l}):(b.in(0,.16,.5,0,1,-d/2),j(b,0,0,0,0,{...si(f+2),fermo:1,k:""}),b.out(),b.box("#f2c94c",0,.12,.1,.5,.16,.8))});let v=new mt($.sph,new ei({color:{v:"#1fd05a",g:"#ffd21f",r:"#ff2038"}[c],toneMapped:!1}));return v.position.set(i,l?5.15:4.8,r),v.scale.setScalar(.17),X.add(v),{g:p,m:v,i:f}}),Rp=ye(9.15,4,75.62);pe(Rp,i=>j(i,0,0,0,d/2+.55,{...si(9),k:"sed",s:.7}));let yg=(i,r,c,l)=>{i.box("#e8a317",r-.1,c-.08,l+.12,.14,.14,.42),i.a("con","#c9ced3",r-.1,c,l+.5,.07,.34,.07,d/2)},bg=[[8.2,76.6,2.2],[9.9,76.7,-2.6]].map(([i,r,c],l)=>({...Yt(ci,"spa",{ma:yg}),x:i,z:r,r:c,i:l})),Mg=Yt(li,"gin"),Sg=[Yt({...af},"man"),Yt({...li,lu:1},"man")],Tg=Ta(si(9)),Ag=Yt(li),wg=Ta(si(5),"#f2c94c"),Eg=Yt(af),vf=ye(0,-60,0);Sa.mis(vf);let _f=new rt(B?30:50,1,i=>{i.x=9+x(-.2,.2),i.y=4.45,i.z=76.1,i.vx=x(-1.6,1.6),i.vy=x(.6,2.4),i.vz=x(0,1.8),i.m=i.l=x(.2,.5),i.s=.1,i.r=1,i.g=.75,i.b=.3,i.a=1},(i,r)=>{i.vy-=r*7,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r});Aa("incidente",36,[.1,.24,.42,.6,.8],["Tamponamento fra più mezzi. Chi non è ferito esce dal lato sicuro, passa oltre la barriera e chiama il 112.","Arrivano insieme: la Polizia ferma il traffico, i Vigili del fuoco mettono in sicurezza i mezzi.","I Vigili del fuoco tagliano le lamiere e liberano la persona incastrata.","Triage: un colore per ogni ferito. Rosso è il più urgente, poi giallo, poi verde.","Nel posto medico avanzato medici e soccorritori curano e preparano i feriti per il viaggio.","Le ambulanze portano i feriti in ospedali diversi, per non riempirne uno solo."],(i,r,c,l,f)=>{let p=f&&l,v=i>.44;Rp.visible=!p||i<.42,bg.forEach(b=>Hi(b,[[6.4+b.i*.5,75],[7.4,76.9+b.i*.2],[b.x,b.z]],xt(i,.12+b.i*.02,.2+b.i*.02),c,b.r,3.76,p&&i>.1)),_f.o.visible=p&&i>.24&&i<.41,_f.o.visible&&_f.step(c,n(r*3)>-.2?1:0),_g.forEach(b=>{let S=i>.44+b.i*.035;b.m.visible=p&&S&&!(b.i===3&&i>.62),b.g.visible=!(p&&b.i===3&&i>.62)});{let b=[[2.6,73.8],[9.4,73.4],[9.9,76.6],[11.8,76.7],[8.2,73.2],[11.8,73.3]],S=xt(i,.36,.58);Hi(Mg,b,S,c,.4,3.76,p&&i>.1)}vs(Tg,Ag,[[8.4,76.9],[6.6,74.2],[4.4,71.4],[3.4,69.3]],xt(i,.44,.6),c,p&&i>.42),vs(wg,Eg,[[12.2,73.3],[9.6,72],[7.6,70.6],[6.6,69.3]],xt(i,.62,.74),c,p&&i>.6),Sg.forEach((b,S)=>Hi(b,[[1.4+S,72],[2.8+S*3.3,69]],xt(i,.14,.22),c,.6,3.76,p&&i>.1)),vf.visible=p&&i>.8,Wn(vf,[[2.4,71.8],[-2,72.8],[-14,72.4],[-34,66.5]],wi(xt(i,.82,1)),void 0,c)},{arr:.1,cam:{2:{x:9.8,y:4.6,z:75.6,r:11.5,t:-.25,p:1},3:{x:10,y:4.6,z:75.2,r:14,t:.15,p:.95},4:{x:5,y:4.8,z:70,r:12.5,t:.1,p:1.02},5:{x:2,y:4.8,z:71.5,r:19,t:.1,p:.98}}}),pe(X,i=>{i.cyl("#6b4a2c",-74,3.72-.04,10,2.1,.08),i.cyl("#4f3620",-74,3.72-.02,10,1.5,.08);for(let c=0;c<16;c++){let l=c/16*e;l>1&&l<2.2||i.a("ico","#8a6238",-74+a(l)*2,3.72+.1,10+n(l)*2,.42,.32,.42,0,c,0,.4)}for(let c=0;c<3;c++)for(let l=0;l<9;l++){let f=2.6+l*.28+c*.12;i.box(l%2?"#cbb583":"#bfa873",-74+a(f)*2.9,3.72+c*.2,10+n(f)*2.9,.72,.2,.34,-f+d/2)}Je(i,-66.4,3.72,8.6,-.3,3,2.8,2,{m:"#e9c98f"}),Je(i,-81.4,3.72,5.6,.5,2.8,2.6,1,{m:"#d98f6a"}),Je(i,-68,3.72,3.8,.1,2.8,2.6,2,{m:"#f0dcb4"}),i.in(-78.5,3.72,7.7,-.5),i.box("#22272d",0,0,-.5,1.9,.4,.4),i.box("#22272d",0,0,.5,1.9,.4,.4),i.box("#f2b134",0,.42,0,1.6,.6,1.1),i.box("#f2b134",.25,1,-.2,.8,.75,.6),i.box("#26313e",.3,1.1,-.2,.82,.5,.62),i.a("box","#f2b134",1.4,1.5,.25,1.9,.2,.22,0,0,.55),i.a("box","#f2b134",2.5,1.35,.25,1.5,.18,.18,0,0,-1),i.box("#5b646d",2.85,.42,.25,.5,.4,.6),i.out()});let oc=ye(-74,3.74,10);pe(oc,i=>{i.a("cap","#6f7365",0,.24,0,.24,.42,.24,0,0,d/2),i.a("cyl","#5c6053",-.98,.24,0,.22,.3,.22,0,0,d/2);for(let r=0;r<4;r++)i.box("#5c6053",-1.05,.24-.02,0,.34,.03,.62,0,r*d/4);i.a("cyl","#b08d2a",.78,.24,0,.08,.16,.08,0,0,d/2)});let Ip=ye(0,0,0);pe(Ip,i=>{let r=[[-69.6,12.9],[-70.6,15],[-73.4,15.9],[-76.6,15.2],[-78.6,12.8]];r.forEach(([c,l],f)=>{if(i.cyl("#ddd",c,3.72,l,.05,.95),f){let[p,v]=r[f-1],b=m(c-p,l-v),S=Math.atan2(-(l-v),c-p);for(let A=0;A<6;A++)i.box(A%2?"#fff":"#d3202a",g(p,c,(A+.5)/6),4.45,g(v,l,(A+.5)/6),b/6,.12,.03,S)}})});let Cg=Yt({c:"#ff7a1a",g:"#34435e",v:"#e8e23a",e:"#ffffff",pe:V[1],h:Ee[0]},"tel"),Rg=Array.from({length:6},(i,r)=>({...Yt(si(r,{s:r===3?.72:1})),i:r})),Ig=[Yt({...Nt},"av"),Yt({...Nt,lu:1},"ind")],Pg=hf(si(4,{h:"#e2e2e2"})),Pp=Yt(Nt),Lg=[[-73,11.1,d+.5],[-74.9,8.8,.5]].map(([i,r,c],l)=>({...Yt({c:"#55603f",g:"#55603f",e:"#4a5436",v:"#3f4a30",gu:"#33302c",pe:V[1],h:Ee[0],s:1.1},"gin"),x:i,z:r,r:c,i:l})),Dg=ye(-62.8,3.76,22);pe(Dg,i=>{i.box("#1f5fbf",0,.28,0,4.4,.62,1.2),i.box("#26313e",0,.9,0,4.3,.56,1.18),i.box("#f4f6f8",0,1.46,0,4.4,.14,1.2);for(let r=0;r<6;r++)i.box("#1f5fbf",-2+r*.8,.9,0,.08,.56,1.22);i.box("#fff6cf",2.2,.45,.4,.04,.16,.2),i.box("#fff6cf",2.2,.45,-.4,.04,.16,.2),Di(i,[-1.4,1.4],.54,.28)});let yr=ye(0,-60,0);Sa.ei(yr);let yf=ye(0,-60,0);pe(yf,i=>{i.box("#8a5a36",0,0,0,.6,.36,.42),i.a("cyl","#b08d2a",0,.42,0,.08,.2,.08,0,0,d/2)}),Aa("ordigno",38,[.1,.24,.46,.68,.86],["Durante uno scavo spunta una vecchia bomba. L’operaio si ferma, non la tocca, si allontana e chiama il 112.","Carabinieri e Polizia locale chiudono la zona: nessuno si avvicina.","Il giorno del disinnesco tutti escono di casa, all’ora scritta nell’ordinanza. I volontari aiutano chi ha bisogno.","Nella zona vuota restano solo gli artificieri dell’Esercito: tolgono la spoletta, la parte che può far scoppiare la bomba.","L’ordigno viene caricato con cura e portato in una cava, dove sarà fatto brillare.","Cessato allarme: lo dice il Comune. Adesso si può tornare a casa."],(i,r,c,l,f)=>{let p=f&&l;Hi(Cg,[[-75.6,11.6],[-72.6,13.6],[-70.4,16.8]],p?xt(i,.02,.07):0,c,1.4,3.74,!p||i<.3),Ip.visible=p&&i>.11&&i<.94;let v=wi(xt(i,.68,.72)),b=i>.76;oc.visible=!p||i<.8,oc.position.set(-74,3.74+(p?1.2*wi(xt(i,.7,.74)):0),10+(p?2.4*wi(xt(i,.735,.785)):0)),oc.rotation.z=0,Rg.forEach(S=>{let A=S.i,E=A%2?[-66.2,10.8]:[-67.4,6],F=[E,[-68.6,11.6],[-66.4,17.2],[-64+A%3*.7,20.6+M(A/3)*.4]],Y=xt(i,.25+A*.022,.4+A*.022)-xt(i,.88+A*.008,.97+A*.004);Hi(S,F,p?Y:0,c,i>.88?-2:.6,3.75,1)}),Ig.forEach((S,A)=>Hi(S,[[-70+A,17],[-67.8+A*2.2,13.4+A*3.4]],xt(i,.2,.26),c,A?-2.4:-.6,3.75,p&&i>.12&&(i<.45||i>.86))),vs(Pg,Pp,[[-66,11],[-66.8,14],[-65.6,18.6],[-65,20.4]],p?xt(i,.3,.44)-xt(i,.88,.98):0,c,1,.55),Pp.g.visible=!!p&&i>.24,Lg.forEach(S=>{let A=[[-76.8,13],[-75.2,12.6],[S.x,S.z]],E=xt(i,.46,.52)-xt(i,.76,.82);Hi(S,A,E,c,S.r,3.76,p&&i>.44&&i<.83)}),yf.visible=p&&i>.6&&i<.83,yf.position.set(-72.2,3.76,11.9),yr.visible=p&&i>.68,Wn(yr,i<.79?[[-80.4,14.4],[-77,13.6],[-74.4,13.4]]:[[-74.4,13.4],[-70,16.2],[-62,18.8],[-54,17],[-53,4]],i<.79?wi(xt(i,.68,.73)):wi(xt(i,.8,.95)),void 0,c),yr.visible&&i>.95&&(yr.visible=!1)},{arr:.1,cam:{2:{x:-68,y:4.6,z:13.6,r:17,t:.35,p:.98},3:{x:-74,y:4.4,z:10.6,r:10.5,t:.25,p:.96},4:{x:-73,y:4.6,z:12,r:15,t:.2,p:.98},5:{x:-68,y:4.8,z:12.5,r:18,t:.3,p:.98}}});let Qt=9.6;pe(X,i=>{let r="#9c8f7c",c="#8a7d6b",l=(f,p,v,b,S,A,E)=>i.box(E,(f+p)/2,v,S,p-f,b-v,A);l(55,64.8,3.4,Qt-.3,-56.8,1.4,"#5c5246"),l(55,59.2,6.3,Qt-.3,-54.4,3.6,r),l(61.1,64.8,6.3,Qt-.3,-54.4,3.6,c),l(55,56.9,3.4,6.3,-54.4,3.6,c),l(62.9,64.8,3.4,6.3,-54.4,3.6,r),l(56.9,62.9,3.4,3.95,-54.4,3.6,"#7a6d5c"),l(55,59.2,Qt-.3,Qt,-54.4,3.8,"#7f9a4b"),l(61.1,64.8,Qt-.3,Qt,-54.4,3.8,"#7f9a4b"),l(59.2,61.1,Qt-.3,Qt,-56.5,.9,"#7f9a4b");for(let f=0;f<46;f++){let p=55.2+T(f,1)*9.4,v=3.8+T(f,2)*5.4;p>56.6&&p<63.2&&v<6.6||p>58.8&&p<61.5||i.a("ico",f%2?r:"#ab9d88",p,v,-52.6,.3+T(f,3)*.5,.22+T(f,4)*.3,.16,0,0,f,.4)}for(let f=0;f<7;f++){let p=57.3+f*.85;p>58.9&&p<61.3||i.a("con","#cfc4b0",p,6.05,-54.6+T(f,7),.12,.7,.12,d)}for(let f of[57.2,62.4])i.a("con","#cfc4b0",f,4.2,-54.9,.16,.6,.16);i.box("#3c78a0",62.1,3.96,-54.2,1.2,.02,1.4),i.a("box","#7f9a4b",51,6.35,-55,9.4,.5,4.2,0,0,.62),i.a("box","#8a7d6b",52.4,5,-55,6,2.6,4,0,0,.62),i.a("box","#cbb389",51,6.62,-54.3,9.3,.05,1,0,0,.62);for(let[f,p]of[[56,-55.6],[63.8,-55.4]])i.a("ico","#5b8438",f,Qt+.2,p,.6,.45,.55,0,f,0,.3);for(let f of[.6,2.7,4.7])i.a("cyl","#c9ced3",60.15+a(f)*.62,Qt+.95,-54.3+n(f)*.62,.04,2.1,.04,n(f)*-.58,0,a(f)*.58);i.a("cyl","#e8590c",60.15,Qt+1.82,-54.3,.12,.14,.12)});let qn=new Ds("#ffd9a0",0,9,1.3);qn.position.set(60,5.4,-53),X.add(qn);let Lp={...Hs,c:"#e8590c",g:"#e8590c",sp:"#e8590c"},Dp=ye(61.6,3.98,-54.1);pe(Dp,i=>j(i,0,0,0,-.5,{...si(6,{c:"#f2b134",e:"#d3202a"}),k:"sed"}));let Ng=Yt(si(3,{c:"#3b6ea5",e:"#f2d21f"}),"tel"),Ug=[0,1,2,3].map(i=>({...Yt(i===3?{...li,e:"#fff"}:Lp,["ind","man","man","tel"][i]),i})),Fg=[0,1].map(i=>{let r=c=>{let l=ye(0,-60,0);return pe(l,f=>j(f,0,0,0,0,{...Lp,k:c,lu:i})),l};return{s:r("man"),t:r("gin"),i}}),br=Ta(si(6,{c:"#f2b134",e:"#d3202a"}),"#f2c94c"),Np=Yt(li),Og=[0,1].map(()=>{let i=new mt($.cyl,new ri({color:"#f4f6f8"}));return X.add(i),i});Aa("grotta",36,[.1,.24,.4,.58,.82],["Uno speleologo è caduto in un pozzo. L’amico non scende: gli parla, esce e chiama il 112.","Arriva il Soccorso speleologico, con chi conosce le grotte e sa muoversi con le corde.","Montano il treppiede e scendono in due. Uno resta sempre in contatto con chi è in superficie.","Sotto lo curano, lo tengono al caldo e lo sistemano sulla barella.","Si risale piano, senza scosse: in una grotta vera possono servire molte ore.","Fuori! I soccorritori della Misericordia lo portano all’ambulanza."],(i,r,c,l,f)=>{let p=f&&l;l&&(qn.position.set(60,5.4,-53),qn.distance=9),qn.intensity=l?26:0;let v=[[46.8,3.85,-53.4],[47.6,3.9,-54.2],[55,Qt+.02,-54.2]];Hi(Ng,[[59,Qt,-53.6],[57.4,Qt,-53.3]],p?xt(i,.03,.07):0,c,.3,Qt,1),Ug.forEach(A=>Hi(A,[...v,[[57.6,59.1,61.6,56.6][A.i],Qt,[-55,-53.6,-54.6,-54.2][A.i]]],xt(i,.12+A.i*.018,.26+A.i*.018),c,[1.4,1.3,-1.4,.3][A.i],Qt,p&&i>.1)),Fg.forEach(A=>{let E=wi(xt(i,.28+A.i*.05,.4+A.i*.05)),F=wi(A.i?xt(i,.7,.85):xt(i,.6,.78)),Y=p&&i>.27+A.i*.05,J=g(Qt+.1,3.98,E),Z=E>=1,oe=J,se=60.15+(A.i?-.5:.3),_e=A.i?i>.69:i>.58;Z&&!_e&&(se=g(se,A.i?60.7:61.2,xt(i,.41+A.i*.05,.45+A.i*.05))),Z&&_e&&(oe=g(3.98,Qt-(A.i?0:.3),F)),A.s.visible=Y&&(!Z||_e)&&i<(A.i?.87:.8),A.t.visible=Y&&Z&&!_e,A.s.position.set(se,oe,-54.1),A.t.position.set(se,3.98,-53.7),A.s.rotation.y=.4,A.t.rotation.y=1.3;let $e=Og[A.i],It=Qt+1.75;$e.visible=Y&&i<(A.i?.87:.82),$e.position.set(60.15,(It+oe+.9)/2,-54.25),$e.scale.set(.018,h(.05,It-oe-.9),.018)});let b=wi(xt(i,.6,.78));Dp.visible=!p||i<.5,i>.8?vs(br,Np,[[60.15,Qt+.02,-53],[57,Qt+.02,-53.2],[55,Qt+.02,-54.2],[47.6,3.9,-54.2],[50.6,3.8,-46.6]],xt(i,.82,.98),c,!!p):(br.visible=p&&i>=.5,br.position.set(i<.59?61.4:60.15,g(4,Qt+.1,b),-54.2),br.rotation.y=i<.59?1.2:.2,br.rotation.x=0,Np.g.visible=!1)},{arr:.1,cam:{2:{x:60,y:6.9,z:-53.5,r:13,t:-.12,p:1.3},5:{x:55,y:6.4,z:-51.5,r:17.5,t:-.15,p:1.15}}});let zg=[["mis",.1,.2],["vvf",.26,.36],["cc",.42,.52],["ps",.45,.55],["pl",.58,.68],["gdf",.61,.71],["ei",.74,.82],["cri",.76,.84],["sa",.78,.86],["ingv",.8,.88]],Up={};jo.forEach(i=>{let r=i.z<43?44:51.1;Up[i.k]=[[i.x+.3,i.z+2.5],[i.x+1.6,i.z+3.4],[i.x+3.2,r],...i.z<43?[[-52.4,44],[-49.6,41.6],[-44,36.6],[-40.4,34.8],[-31,37]]:[[-54,51.1],[-52.2,49.4],[-49.4,42],[-44,36.6],[-40.4,34.8],[-31,37]]]}),Aa("caserme",34,[.09,.25,.41,.57,.73,.92],["Al 112 arriva una chiamata. La centrale capisce che cosa serve e avvisa chi deve partire.","Parte l’ambulanza della Misericordia: cura i feriti e li porta in ospedale.","Partono i Vigili del fuoco: spengono gli incendi, liberano chi è bloccato e guidano il soccorso tecnico urgente.","Carabinieri e Polizia di Stato proteggono le persone, chiudono le zone pericolose e fanno le indagini.","La Polizia locale regola il traffico e aiuta il Comune. La Guardia di finanza lavora anche in mare e in montagna.","Nelle grandi emergenze arrivano Esercito, Croce Rossa, Soccorso alpino e i tecnici dell’INGV, che studiano terremoti e vulcani.","Tanti enti, un solo Servizio nazionale della protezione civile. E per te un solo numero: 112."],(i,r,c,l,f)=>{let p=f&&l;jo.forEach((v,b)=>{let[,S,A]=zg.find(F=>F[0]===v.k),E=p?xt(i,S+.03,A+.1):0;Wn(v.g,Up[v.k],wi(E),E>.2?void 0:3.72,E>0?c:0),E<=0&&(v.g.rotation.y=0),v.g.visible=E<1,[v.w,v.w2].forEach((F,Y)=>{let J=p?xt(i,S-.02+Y*.012,S+.035+Y*.008):0,Z=r*.5+b*1.7+Y*2.4,oe=[[v.x-.9+Y*.5,v.z+1.7],[v.x-.5+Y*.9,v.z+2.25+Y*.1]],se=J>0?J:0;Hi(F,oe,se,c,J>0?.4:n(Z)*.8,3.74,J<1||!p)})})}),jo.forEach(i=>Ai.caserme=0),delete Ai.caserme;for(let i in Mn)if(!ut.find(r=>r.id===i))throw Error("scena senza luogo: "+i);let bf=0,Mf=0,Op=0,zp=0;for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>zp=performance.now(),{passive:!0});let Bp=[...s("spilli").children],Tf=0,Gp=1;if(Yo(),Object.assign(Rt,{r:qe.r*(U?1:1.35),t:U?qe.t:qe.t-.7}),U)for(let i=0;i<60;i++)cc(.05);else for(let i=0;i<60;i++)cc(.05);s("attesa").hidden=!0,window.cittaPronta=1,xp(),Ge||Gu(),self.__prova?self.P={Z:ut,C:Rt,D:qe,tragitti:()=>Object.keys(Ai).flatMap(i=>Ai[i].m.map((r,c)=>{let l=Ap(i,c,r).P,f=l.map(([p,v])=>u(...bp.map(b=>xe(p,v,b))));return[i+" "+r[0],l.length,h(...f.slice(2,-2)),f[0],f[f.length-1],u(...l.map(([p,v])=>m(p-ut.find(b=>b.id==="incendio").p[0],v-ut.find(b=>b.id==="incendio").p[1]))),!!r.fisso]})),vai:i=>Ni(i===null?null:ut[i]),avanza:i=>{for(let r=0;r<i*20;r++)cc(.05),Fp(.05);ne.shadowMap.needsUpdate=!0,Vp(),Sf(),kp()},attiva:(i,r)=>mr(ut[i],r),info:()=>ne.info.render,suoni:ti.prova}:requestAnimationFrame(Hp)}})();
