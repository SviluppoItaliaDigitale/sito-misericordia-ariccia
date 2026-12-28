/* La città dell'emergenza, di Alessandro Cuollo, dal sito della Protezione Civile di Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});
if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mh=0,Tl=1,xh=2;var Al=1,so=2,Kn=3,ci=0,rn=1,mn=2,Qn=0,li=1,Ii=2,wl=3,El=4,gh=5,Ai=100,_h=101,vh=102,yh=103,bh=104,Mh=200,Sh=201,Th=202,Ah=203,Ca=204,Ra=205,wh=206,Eh=207,Ch=208,Rh=209,Ih=210,Ph=211,Lh=212,Dh=213,Nh=214,ro=0,ao=1,oo=2,Yi=3,co=4,lo=5,uo=6,ho=7,Cl=0,Uh=1,Fh=2,di=0,Oh=1,Bh=2,zh=3,fo=4,kh=5,Vh=6,Gh=7;var Rl=300,ns=301,is=302,po=303,mo=304,Dr=306,Ia=1e3,qn=1001,Pa=1002,gn=1003,Hh=1004;var Nr=1005;var An=1006,xo=1007;var Pi=1008;var Bn=1009,Il=1010,Pl=1011,ks=1012,go=1013,Li=1014,zn=1015,ss=1016,_o=1017,vo=1018,Vs=1020,Ll=35902,Dl=35899,Nl=1021,Ul=1022,Pn=1023,Ps=1026,Gs=1027,yo=1028,bo=1029,Mo=1030,So=1031;var To=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,Ao=35840,wo=35841,Eo=35842,Co=35843,Ro=36196,Io=37492,Po=37496,Lo=37808,Do=37809,No=37810,Uo=37811,Fo=37812,Oo=37813,Bo=37814,zo=37815,ko=37816,Vo=37817,Go=37818,Ho=37819,Wo=37820,qo=37821,Xo=36492,Yo=36494,$o=36495,Zo=36283,Jo=36284,Ko=36285,Qo=36286;var or=2300,La=2301,Ea=2302,ml=2400,xl=2401,gl=2402;var Wh=3200,qh=3201;var Fl=0,Xh=1,fi="",nn="srgb",$i="srgb-linear",cr="linear",Pt="srgb";var Xi=7680;var _l=519,Yh=512,$h=513,Zh=514,Ol=515,Jh=516,Kh=517,Qh=518,jh=519,vl=35044;var Bl="300 es",Fn=2e3,lr=2001;function zl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=ur("canvas");return i.style.display="block",i}var Vu={},Ls=null;function kl(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function it(...i){let e="THREE."+i.shift();Ls?Ls("warn",e,...i):console.warn(e,...i)}function xt(...i){let e="THREE."+i.shift();Ls?Ls("error",e,...i):console.error(e,...i)}function Ds(...i){let e=i.join(" ");e in Vu||(Vu[e]=!0,it(...i))}function td(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,Da=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ht=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,c){let u=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],p=a[o+0],g=a[o+1],b=a[o+2],_=a[o+3];if(c<=0){e[t+0]=u,e[t+1]=h,e[t+2]=d,e[t+3]=f;return}if(c>=1){e[t+0]=p,e[t+1]=g,e[t+2]=b,e[t+3]=_;return}if(f!==_||u!==p||h!==g||d!==b){let v=u*p+h*g+d*b+f*_;v<0&&(p=-p,g=-g,b=-b,_=-_,v=-v);let x=1-c;if(v<.9995){let w=Math.acos(v),E=Math.sin(w);x=Math.sin(x*w)/E,c=Math.sin(c*w)/E,u=u*x+p*c,h=h*x+g*c,d=d*x+b*c,f=f*x+_*c}else{u=u*x+p*c,h=h*x+g*c,d=d*x+b*c,f=f*x+_*c;let w=1/Math.sqrt(u*u+h*h+d*d+f*f);u*=w,h*=w,d*=w,f*=w}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,o){let c=n[s],u=n[s+1],h=n[s+2],d=n[s+3],f=a[o],p=a[o+1],g=a[o+2],b=a[o+3];return e[t]=c*b+d*f+u*g-h*p,e[t+1]=u*b+d*p+h*f-c*g,e[t+2]=h*b+d*g+c*p-u*f,e[t+3]=d*b-c*f-u*p-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,o=e._order,c=Math.cos,u=Math.sin,h=c(n/2),d=c(s/2),f=c(a/2),p=u(n/2),g=u(s/2),b=u(a/2);switch(o){case"XYZ":this._x=p*d*f+h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f-p*g*b;break;case"YXZ":this._x=p*d*f+h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f+p*g*b;break;case"ZXY":this._x=p*d*f-h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f-p*g*b;break;case"ZYX":this._x=p*d*f-h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f+p*g*b;break;case"YZX":this._x=p*d*f+h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f-p*g*b;break;case"XZY":this._x=p*d*f-h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f+p*g*b;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],c=t[5],u=t[9],h=t[2],d=t[6],f=t[10],p=n+c+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-u)*g,this._y=(a-h)*g,this._z=(o-s)*g}else if(n>c&&n>f){let g=2*Math.sqrt(1+n-c-f);this._w=(d-u)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(a+h)/g}else if(c>f){let g=2*Math.sqrt(1+c-n-f);this._w=(a-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+f-n-c);this._w=(o-s)/g,this._x=(a+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,o=e._w,c=t._x,u=t._y,h=t._z,d=t._w;return this._x=n*d+o*c+s*h-a*u,this._y=s*d+o*u+a*c-n*h,this._z=a*d+o*h+n*u-s*c,this._w=o*d-n*c-s*u-a*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,a=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,a=-a,o=-o,c=-c);let u=1-t;if(c<.9995){let h=Math.acos(c),d=Math.sin(h);u=Math.sin(u*h)/d,t=Math.sin(t*h)/d,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+o*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,c=e.z,u=e.w,h=2*(o*s-c*n),d=2*(c*t-a*s),f=2*(a*n-o*t);return this.x=t+u*h+o*f-c*d,this.y=n+u*d+c*h-a*f,this.z=s+u*f+a*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,o=t.x,c=t.y,u=t.z;return this.x=s*u-a*c,this.y=a*o-n*u,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new H,Gu=new hi,at=class i{constructor(e,t,n,s,a,o,c,u,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,c,u,h)}set(e,t,n,s,a,o,c,u,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=c,d[3]=t,d[4]=a,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,o=n[0],c=n[3],u=n[6],h=n[1],d=n[4],f=n[7],p=n[2],g=n[5],b=n[8],_=s[0],v=s[3],x=s[6],w=s[1],E=s[4],P=s[7],D=s[2],R=s[5],U=s[8];return a[0]=o*_+c*w+u*D,a[3]=o*v+c*E+u*R,a[6]=o*x+c*P+u*U,a[1]=h*_+d*w+f*D,a[4]=h*v+d*E+f*R,a[7]=h*x+d*P+f*U,a[2]=p*_+g*w+b*D,a[5]=p*v+g*E+b*R,a[8]=p*x+g*P+b*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8];return t*o*d-t*c*h-n*a*d+n*c*u+s*a*h-s*o*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],f=d*o-c*h,p=c*u-d*a,g=h*a-o*u,b=t*f+n*p+s*g;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/b;return e[0]=f*_,e[1]=(s*h-d*n)*_,e[2]=(c*n-s*o)*_,e[3]=p*_,e[4]=(d*t-s*u)*_,e[5]=(s*a-c*t)*_,e[6]=g*_,e[7]=(n*u-h*t)*_,e[8]=(o*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,c){let u=Math.cos(a),h=Math.sin(a);return this.set(n*u,n*h,-n*(u*o+h*c)+o+e,-s*h,s*u,-s*(-h*o+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new at,Hu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Pt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var yt=ef();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=ur("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=oi(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tf=0,Ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?a.push(Wc(s[o].image)):a.push(Wc(s[o]))}else a=Wc(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var nf=0,qc=new H,pn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,a=An,o=Pi,c=Pn,u=Bn,h=i.DEFAULT_ANISOTROPY,d=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=zr(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Rl;pn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,u=e.elements,h=u[0],d=u[4],f=u[8],p=u[1],g=u[5],b=u[9],_=u[2],v=u[6],x=u[10];if(Math.abs(d-p)<.01&&Math.abs(f-_)<.01&&Math.abs(b-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+_)<.1&&Math.abs(b+v)<.1&&Math.abs(h+g+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,P=(g+1)/2,D=(x+1)/2,R=(d+p)/4,U=(f+_)/4,V=(b+v)/4;return E>P&&E>D?E<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(E),s=R/n,a=U/n):P>D?P<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(P),n=R/s,a=V/s):D<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(D),n=U/a,s=V/a),this.set(n,s,a,t),this}let w=Math.sqrt((v-b)*(v-b)+(f-_)*(f-_)+(p-d)*(p-d));return Math.abs(w)<.001&&(w=1),this.x=(v-b)/w,this.y=(f-_)/w,this.z=(p-d)/w,this.w=Math.acos((h+g+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:n.depth},a=new pn(s);this.textures=[];let o=n.count;for(let c=0;c<o;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(a,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),sa.subVectors(this.max,js),_s.subVectors(e.a,js),vs.subVectors(e.b,js),ys.subVectors(e.c,js),_i.subVectors(vs,_s),vi.subVectors(ys,vs),Gi.subVectors(_s,ys);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Gi.z,Gi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Gi.z,0,-Gi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Gi.y,Gi.x,0];return!Xc(t,_s,vs,ys,sa)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,_s,vs,ys,sa))?!1:(ra.crossVectors(_i,vi),t=[ra.x,ra.y,ra.z],Xc(t,_s,vs,ys,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,ia=new Yn,_s=new H,vs=new H,ys=new H,_i=new H,vi=new H,Gi=new H,js=new H,sa=new H,ra=new H,Hi=new H;function Xc(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Hi.fromArray(i,a);let c=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),u=e.dot(Hi),h=t.dot(Hi),d=n.dot(Hi);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>c)return!1}return!0}var sf=new Yn,er=new H,Yc=new H,$n=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Yc)),this.expandByPoint(er.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new H,$c=new H,aa=new H,yi=new H,Zc=new H,oa=new H,Jc=new H,Us=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$c.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),yi.copy(this.origin).sub($c);let a=e.distanceTo(t)*.5,o=-this.direction.dot(aa),c=yi.dot(this.direction),u=-yi.dot(aa),h=yi.lengthSq(),d=Math.abs(1-o*o),f,p,g,b;if(d>0)if(f=o*u-c,p=o*c-u,b=a*d,f>=0)if(p>=-b)if(p<=b){let _=1/d;f*=_,p*=_,g=f*(f+o*p+2*c)+p*(o*f+p+2*u)+h}else p=a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;else p=-a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;else p<=-b?(f=Math.max(0,-(-o*a+c)),p=f>0?-a:Math.min(Math.max(-a,-u),a),g=-f*f+p*(p+2*u)+h):p<=b?(f=0,p=Math.min(Math.max(-a,-u),a),g=p*(p+2*u)+h):(f=Math.max(0,-(o*a+c)),p=f>0?a:Math.min(Math.max(-a,-u),a),g=-f*f+p*(p+2*u)+h);else p=o>0?-a:a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($c).addScaledVector(aa,p),g}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,a=e.radius*e.radius;if(s>a)return null;let o=Math.sqrt(a-s),c=n-o,u=n+o;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,c,u,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),d>=0?(a=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(a=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-p.z)*f,u=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,u=(e.min.z-p.z)*f),n>u||c>s)||((c>n||n!==n)&&(n=c),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,a){Zc.subVectors(t,e),oa.subVectors(n,e),Jc.crossVectors(Zc,oa);let o=this.direction.dot(Jc),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;yi.subVectors(this.origin,e);let u=c*this.direction.dot(oa.crossVectors(yi,oa));if(u<0)return null;let h=c*this.direction.dot(Zc.cross(yi));if(h<0||u+h>o)return null;let d=-c*yi.dot(Jc);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v)}set(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=a,x[5]=o,x[9]=c,x[13]=u,x[2]=h,x[6]=d,x[10]=f,x[14]=p,x[3]=g,x[7]=b,x[11]=_,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),a=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let p=o*d,g=o*f,b=c*d,_=c*f;t[0]=u*d,t[4]=-u*f,t[8]=h,t[1]=g+b*h,t[5]=p-_*h,t[9]=-c*u,t[2]=_-p*h,t[6]=b+g*h,t[10]=o*u}else if(e.order==="YXZ"){let p=u*d,g=u*f,b=h*d,_=h*f;t[0]=p+_*c,t[4]=b*c-g,t[8]=o*h,t[1]=o*f,t[5]=o*d,t[9]=-c,t[2]=g*c-b,t[6]=_+p*c,t[10]=o*u}else if(e.order==="ZXY"){let p=u*d,g=u*f,b=h*d,_=h*f;t[0]=p-_*c,t[4]=-o*f,t[8]=b+g*c,t[1]=g+b*c,t[5]=o*d,t[9]=_-p*c,t[2]=-o*h,t[6]=c,t[10]=o*u}else if(e.order==="ZYX"){let p=o*d,g=o*f,b=c*d,_=c*f;t[0]=u*d,t[4]=b*h-g,t[8]=p*h+_,t[1]=u*f,t[5]=_*h+p,t[9]=g*h-b,t[2]=-h,t[6]=c*u,t[10]=o*u}else if(e.order==="YZX"){let p=o*u,g=o*h,b=c*u,_=c*h;t[0]=u*d,t[4]=_-p*f,t[8]=b*f+g,t[1]=f,t[5]=o*d,t[9]=-c*d,t[2]=-h*d,t[6]=g*f+b,t[10]=p-_*f}else if(e.order==="XZY"){let p=o*u,g=o*h,b=c*u,_=c*h;t[0]=u*d,t[4]=-f,t[8]=h*d,t[1]=p*f+_,t[5]=o*d,t[9]=g*f-b,t[2]=b*f-g,t[6]=c*d,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rf,e,af)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bi.crossVectors(n,Sn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bi.crossVectors(n,Sn)),bi.normalize(),ca.crossVectors(Sn,bi),s[0]=bi.x,s[4]=ca.x,s[8]=Sn.x,s[1]=bi.y,s[5]=ca.y,s[9]=Sn.y,s[2]=bi.z,s[6]=ca.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,o=n[0],c=n[4],u=n[8],h=n[12],d=n[1],f=n[5],p=n[9],g=n[13],b=n[2],_=n[6],v=n[10],x=n[14],w=n[3],E=n[7],P=n[11],D=n[15],R=s[0],U=s[4],V=s[8],T=s[12],S=s[1],z=s[5],W=s[9],J=s[13],ie=s[2],oe=s[6],re=s[10],ne=s[14],te=s[3],me=s[7],Se=s[11],Ve=s[15];return a[0]=o*R+c*S+u*ie+h*te,a[4]=o*U+c*z+u*oe+h*me,a[8]=o*V+c*W+u*re+h*Se,a[12]=o*T+c*J+u*ne+h*Ve,a[1]=d*R+f*S+p*ie+g*te,a[5]=d*U+f*z+p*oe+g*me,a[9]=d*V+f*W+p*re+g*Se,a[13]=d*T+f*J+p*ne+g*Ve,a[2]=b*R+_*S+v*ie+x*te,a[6]=b*U+_*z+v*oe+x*me,a[10]=b*V+_*W+v*re+x*Se,a[14]=b*T+_*J+v*ne+x*Ve,a[3]=w*R+E*S+P*ie+D*te,a[7]=w*U+E*z+P*oe+D*me,a[11]=w*V+E*W+P*re+D*Se,a[15]=w*T+E*J+P*ne+D*Ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],c=e[5],u=e[9],h=e[13],d=e[2],f=e[6],p=e[10],g=e[14],b=e[3],_=e[7],v=e[11],x=e[15];return b*(+a*u*f-s*h*f-a*c*p+n*h*p+s*c*g-n*u*g)+_*(+t*u*g-t*h*p+a*o*p-s*o*g+s*h*d-a*u*d)+v*(+t*h*f-t*c*g-a*o*f+n*o*g+a*c*d-n*h*d)+x*(-s*c*d-t*u*f+t*c*p+s*o*f-n*o*p+n*u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],f=e[9],p=e[10],g=e[11],b=e[12],_=e[13],v=e[14],x=e[15],w=f*v*h-_*p*h+_*u*g-c*v*g-f*u*x+c*p*x,E=b*p*h-d*v*h-b*u*g+o*v*g+d*u*x-o*p*x,P=d*_*h-b*f*h+b*c*g-o*_*g-d*c*x+o*f*x,D=b*f*u-d*_*u-b*c*p+o*_*p+d*c*v-o*f*v,R=t*w+n*E+s*P+a*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=w*U,e[1]=(_*p*a-f*v*a-_*s*g+n*v*g+f*s*x-n*p*x)*U,e[2]=(c*v*a-_*u*a+_*s*h-n*v*h-c*s*x+n*u*x)*U,e[3]=(f*u*a-c*p*a-f*s*h+n*p*h+c*s*g-n*u*g)*U,e[4]=E*U,e[5]=(d*v*a-b*p*a+b*s*g-t*v*g-d*s*x+t*p*x)*U,e[6]=(b*u*a-o*v*a-b*s*h+t*v*h+o*s*x-t*u*x)*U,e[7]=(o*p*a-d*u*a+d*s*h-t*p*h-o*s*g+t*u*g)*U,e[8]=P*U,e[9]=(b*f*a-d*_*a-b*n*g+t*_*g+d*n*x-t*f*x)*U,e[10]=(o*_*a-b*c*a+b*n*h-t*_*h-o*n*x+t*c*x)*U,e[11]=(d*c*a-o*f*a-d*n*h+t*f*h+o*n*g-t*c*g)*U,e[12]=D*U,e[13]=(d*_*s-b*f*s+b*n*p-t*_*p-d*n*v+t*f*v)*U,e[14]=(b*c*s-o*_*s-b*n*u+t*_*u+o*n*v-t*c*v)*U,e[15]=(o*f*s-d*c*s+d*n*u-t*f*u-o*n*p+t*c*p)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,c=e.y,u=e.z,h=a*o,d=a*c;return this.set(h*o+n,h*c-s*u,h*u+s*c,0,h*c+s*u,d*c+n,d*u-s*o,0,h*u-s*c,d*u+s*o,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,o=t._y,c=t._z,u=t._w,h=a+a,d=o+o,f=c+c,p=a*h,g=a*d,b=a*f,_=o*d,v=o*f,x=c*f,w=u*h,E=u*d,P=u*f,D=n.x,R=n.y,U=n.z;return s[0]=(1-(_+x))*D,s[1]=(g+P)*D,s[2]=(b-E)*D,s[3]=0,s[4]=(g-P)*R,s[5]=(1-(p+x))*R,s[6]=(v+w)*R,s[7]=0,s[8]=(b+E)*U,s[9]=(v-w)*U,s[10]=(1-(p+_))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),c=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let h=1/a,d=1/o,f=1/c;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,a,o,c=Fn,u=!1){let h=this.elements,d=2*a/(t-e),f=2*a/(n-s),p=(t+e)/(t-e),g=(n+s)/(n-s),b,_;if(u)b=a/(o-a),_=o*a/(o-a);else if(c===Fn)b=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(c===lr)b=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,o,c=Fn,u=!1){let h=this.elements,d=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),g=-(n+s)/(n-s),b,_;if(u)b=1/(o-a),_=o/(o-a);else if(c===Fn)b=-2/(o-a),_=-(o+a)/(o-a);else if(c===lr)b=-1/(o-a),_=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=f,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=b,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new H,Nn=new St,rf=new H(0,0,0),af=new H(1,1,1),bi=new H,ca=new H,Sn=new H,qu=new St,Xu=new hi,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],o=s[4],c=s[8],u=s[1],h=s[5],d=s[9],f=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-d,g),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},of=0,Yu=new H,Ms=new hi,ii=new St,la=new H,tr=new H,cf=new H,lf=new hi,$u=new H(1,0,0),Zu=new H(0,1,0),Ju=new H(0,0,1),Ku={type:"added"},uf={type:"removed"},Ss={type:"childadded",child:null},Kc={type:"childremoved",child:null},Xt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new On,n=new hi,s=new H(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new at}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(tr,la,this.up):ii.lookAt(la,tr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ii),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let f=u[h];a(e.shapes,f)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(a(e.materials,this.material[u]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];s.animations.push(a(e.animations,u))}}if(t){let c=o(e.geometries),u=o(e.materials),h=o(e.textures),d=o(e.images),f=o(e.shapes),p=o(e.skeletons),g=o(e.animations),b=o(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),b.length>0&&(n.nodes=b)}return n.object=s,n;function o(c){let u=[];for(let h in c){let d=c[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new H(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new H,si=new H,Qc=new H,ri=new H,Ts=new H,As=new H,Qu=new H,jc=new H,el=new H,tl=new H,nl=new It,il=new It,sl=new It,Ti=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Un.subVectors(s,t),si.subVectors(n,t),Qc.subVectors(e,t);let o=Un.dot(Un),c=Un.dot(si),u=Un.dot(Qc),h=si.dot(si),d=si.dot(Qc),f=o*h-c*c;if(f===0)return a.set(0,0,0),null;let p=1/f,g=(h*u-c*d)*p,b=(o*d-c*u)*p;return a.set(1-g-b,b,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,a,o,c,u){return this.getBarycoord(e,t,n,s,ri)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,ri.x),u.addScaledVector(o,ri.y),u.addScaledVector(c,ri.z),u)}static getInterpolatedAttribute(e,t,n,s,a,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nl,a.x),o.addScaledVector(il,a.y),o.addScaledVector(sl,a.z),o}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),si.subVectors(e,t),Un.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,o,c;Ts.subVectors(s,n),As.subVectors(a,n),jc.subVectors(e,n);let u=Ts.dot(jc),h=As.dot(jc);if(u<=0&&h<=0)return t.copy(n);el.subVectors(e,s);let d=Ts.dot(el),f=As.dot(el);if(d>=0&&f<=d)return t.copy(s);let p=u*f-d*h;if(p<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(Ts,o);tl.subVectors(e,a);let g=Ts.dot(tl),b=As.dot(tl);if(b>=0&&g<=b)return t.copy(a);let _=g*h-u*b;if(_<=0&&h>=0&&b<=0)return c=h/(h-b),t.copy(n).addScaledVector(As,c);let v=d*b-g*f;if(v<=0&&f-d>=0&&g-b>=0)return Qu.subVectors(a,s),c=(f-d)/(f-d+(g-b)),t.copy(s).addScaledVector(Qu,c);let x=1/(v+_+p);return o=_*x,c=p*x,t.copy(n).addScaledVector(Ts,o).addScaledVector(As,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=jd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=rl(o,a,e+1/3),this.g=rl(o,a,e),this.b=rl(o,a,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(a){a!==void 0&&parseFloat(a)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return yt.workingToColorSpace(un.copy(this),e),Math.round(pt(un.r*255,0,255))*65536+Math.round(pt(un.g*255,0,255))*256+Math.round(pt(un.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,a=un.b,o=Math.max(n,s,a),c=Math.min(n,s,a),u,h,d=(c+o)/2;if(c===o)u=0,h=0;else{let f=o-c;switch(h=d<=.5?f/(o+c):f/(2-o-c),o){case n:u=(s-a)/f+(s<a?6:0);break;case s:u=(a-n)/f+2;break;case a:u=(n-s)/f+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=nn){yt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(ua);let n=Vc(Mi.h,ua.h,t),s=Vc(Mi.s,ua.s,t),a=Vc(Mi.l,ua.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new tt;tt.NAMES=nd;var hf=0,Zn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=li,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ra,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let o=[];for(let c in a){let u=a[c];delete u.metadata,o.push(u)}return o}if(t){let a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new H,ha=new ht,df=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array),a=xn(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var fr=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ff=0,In=new St,al=new Xt,ws=new H,Tn=new Yn,nr=new Yn,Jt=new H,Bt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zl(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new at().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let c=t[a];nr.setFromBufferAttribute(c),this.morphTargetsRelative?(Jt.addVectors(Tn.min,nr.min),Tn.expandByPoint(Jt),Jt.addVectors(Tn.max,nr.max),Tn.expandByPoint(Jt)):(Tn.expandByPoint(nr.min),Tn.expandByPoint(nr.max))}Tn.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)Jt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let a=0,o=t.length;a<o;a++){let c=t[a],u=this.morphTargetsRelative;for(let h=0,d=c.count;h<d;h++)Jt.fromBufferAttribute(c,h),u&&(ws.fromBufferAttribute(e,h),Jt.add(ws)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],u=[];for(let V=0;V<n.count;V++)c[V]=new H,u[V]=new H;let h=new H,d=new H,f=new H,p=new ht,g=new ht,b=new ht,_=new H,v=new H;function x(V,T,S){h.fromBufferAttribute(n,V),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),p.fromBufferAttribute(a,V),g.fromBufferAttribute(a,T),b.fromBufferAttribute(a,S),d.sub(h),f.sub(h),g.sub(p),b.sub(p);let z=1/(g.x*b.y-b.x*g.y);isFinite(z)&&(_.copy(d).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(z),v.copy(f).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(z),c[V].add(_),c[T].add(_),c[S].add(_),u[V].add(v),u[T].add(v),u[S].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let V=0,T=w.length;V<T;++V){let S=w[V],z=S.start,W=S.count;for(let J=z,ie=z+W;J<ie;J+=3)x(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let E=new H,P=new H,D=new H,R=new H;function U(V){D.fromBufferAttribute(s,V),R.copy(D);let T=c[V];E.copy(T),E.sub(D.multiplyScalar(D.dot(T))).normalize(),P.crossVectors(R,T);let z=P.dot(u[V])<0?-1:1;o.setXYZW(V,E.x,E.y,E.z,z)}for(let V=0,T=w.length;V<T;++V){let S=w[V],z=S.start,W=S.count;for(let J=z,ie=z+W;J<ie;J+=3)U(e.getX(J+0)),U(e.getX(J+1)),U(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new H,a=new H,o=new H,c=new H,u=new H,h=new H,d=new H,f=new H;if(e)for(let p=0,g=e.count;p<g;p+=3){let b=e.getX(p+0),_=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),c.add(d),u.add(d),h.add(d),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(c,u){let h=c.array,d=c.itemSize,f=c.normalized,p=new h.constructor(u.length*d),g=0,b=0;for(let _=0,v=u.length;_<v;_++){c.isInterleavedBufferAttribute?g=u[_]*c.data.stride+c.offset:g=u[_]*d;for(let x=0;x<d;x++)p[b++]=h[g++]}return new qt(p,d,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let u=s[c],h=e(u,n);t.setAttribute(c,h)}let a=this.morphAttributes;for(let c in a){let u=[],h=a[c];for(let d=0,f=h.length;d<f;d++){let p=h[d],g=e(p,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},a=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let f=0,p=h.length;f<p;f++){let g=h[f];d.push(g.toJSON(e.data))}d.length>0&&(s[u]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],f=a[h];for(let p=0,g=f.length;p<g;p++)d.push(f[p].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new St,Wi=new Us,da=new $n,eh=new H,fa=new H,pa=new H,ma=new H,ol=new H,xa=new H,th=new H,ga=new H,gt=class extends Xt{constructor(e=new Bt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){xa.set(0,0,0);for(let u=0,h=a.length;u<h;u++){let d=c[u],f=a[u];d!==0&&(ol.fromBufferAttribute(f,e),o?xa.addScaledVector(ol,d):xa.addScaledVector(ol.sub(t),d))}t.add(xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),Wi.copy(e.ray).recast(e.near),!(da.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(da,eh)===null||Wi.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(ju.copy(a).invert(),Wi.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,a=this.geometry,o=this.material,c=a.index,u=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,p=a.groups,g=a.drawRange;if(c!==null)if(Array.isArray(o))for(let b=0,_=p.length;b<_;b++){let v=p[b],x=o[v.materialIndex],w=Math.max(v.start,g.start),E=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let P=w,D=E;P<D;P+=3){let R=c.getX(P),U=c.getX(P+1),V=c.getX(P+2);s=_a(this,x,e,n,h,d,f,R,U,V),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let b=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let v=b,x=_;v<x;v+=3){let w=c.getX(v),E=c.getX(v+1),P=c.getX(v+2);s=_a(this,o,e,n,h,d,f,w,E,P),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let b=0,_=p.length;b<_;b++){let v=p[b],x=o[v.materialIndex],w=Math.max(v.start,g.start),E=Math.min(u.count,Math.min(v.start+v.count,g.start+g.count));for(let P=w,D=E;P<D;P+=3){let R=P,U=P+1,V=P+2;s=_a(this,x,e,n,h,d,f,R,U,V),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let b=Math.max(0,g.start),_=Math.min(u.count,g.start+g.count);for(let v=b,x=_;v<x;v+=3){let w=v,E=v+1,P=v+2;s=_a(this,o,e,n,h,d,f,w,E,P),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function pf(i,e,t,n,s,a,o,c){let u;if(e.side===rn?u=n.intersectTriangle(o,a,s,!0,c):u=n.intersectTriangle(s,a,o,e.side===ci,c),u===null)return null;ga.copy(c),ga.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ga);return h<t.near||h>t.far?null:{distance:h,point:ga.clone(),object:i}}function _a(i,e,t,n,s,a,o,c,u,h){i.getVertexPosition(c,fa),i.getVertexPosition(u,pa),i.getVertexPosition(h,ma);let d=pf(i,e,t,n,fa,pa,ma,th);if(d){let f=new H;Ti.getBarycoord(th,fa,pa,ma,f),s&&(d.uv=Ti.getInterpolatedAttribute(s,c,u,h,f,new ht)),a&&(d.uv1=Ti.getInterpolatedAttribute(a,c,u,h,f,new ht)),o&&(d.normal=Ti.getInterpolatedAttribute(o,c,u,h,f,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:c,b:u,c:h,normal:new H,materialIndex:0};Ti.getNormal(fa,pa,ma,p.normal),d.face=p,d.barycoord=f}return d}var wi=class i extends Bt{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};let c=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);let u=[],h=[],d=[],f=[],p=0,g=0;b("z","y","x",-1,-1,n,t,e,o,a,0),b("z","y","x",1,-1,n,t,-e,o,a,1),b("x","z","y",1,1,e,n,t,s,o,2),b("x","z","y",1,-1,e,n,-t,s,o,3),b("x","y","z",1,-1,e,t,n,s,a,4),b("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function b(_,v,x,w,E,P,D,R,U,V,T){let S=P/U,z=D/V,W=P/2,J=D/2,ie=R/2,oe=U+1,re=V+1,ne=0,te=0,me=new H;for(let Se=0;Se<re;Se++){let Ve=Se*z-J;for(let $e=0;$e<oe;$e++){let Z=$e*S-W;me[_]=Z*w,me[v]=Ve*E,me[x]=ie,h.push(me.x,me.y,me.z),me[_]=0,me[v]=0,me[x]=R>0?1:-1,d.push(me.x,me.y,me.z),f.push($e/U),f.push(1-Se/V),ne+=1}}for(let Se=0;Se<V;Se++)for(let Ve=0;Ve<U;Ve++){let $e=p+Ve+oe*Se,Z=p+Ve+oe*(Se+1),le=p+(Ve+1)+oe*(Se+1),de=p+(Ve+1)+oe*Se;u.push($e,Z,de),u.push(Z,le,de),te+=6}c.addGroup(g,te,T),g+=te,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var id={clone:rs,merge:hn},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mr=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new H,nh=new ht,ih=new ht,sn=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;a+=o.offsetX*s/u,t-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Cs=1,Oa=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Es,Cs,e,t);s.layers=this.layers,this.add(s);let a=new sn(Es,Cs,e,t);a.layers=this.layers,this.add(a);let o=new sn(Es,Cs,e,t);o.layers=this.layers,this.add(o);let c=new sn(Es,Cs,e,t);c.layers=this.layers,this.add(c);let u=new sn(Es,Cs,e,t);u.layers=this.layers,this.add(u);let h=new sn(Es,Cs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,c,u]=t;for(let h of t)this.remove(h);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,c,u,h,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,c),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(f,p,g),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},xr=class extends pn{constructor(e=[],t=ns,n,s,a,o,c,u,h,d){super(e,t,n,s,a,o,c,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),a=new _n({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Qn});a.uniforms.tEquirect.value=t;let o=new gt(s,a),c=t.minFilter;return t.minFilter===Pi&&(t.minFilter=An),new Oa(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}},ai=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null,c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,n),x=this._getHandJoint(h,_);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=d.position.distanceTo(f.position),g=.02,b=.005;h.inputState.pinching&&p>g+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=g-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var gr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var _r=class extends pn{constructor(e=null,t=1,n=1,s,a,o,c,u,h=gn,d=gn,f,p){super(null,o,c,u,h,d,s,a,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new St,sh=new St,va=[],rh=new Yn,vf=new St,ir=new gt,sr=new $n,yr=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),rh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),sr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Rs),sh.multiplyMatrices(n,Rs),ir.matrixWorld=sh,ir.raycast(e,va);for(let o=0,c=va.length;o<c;o++){let u=va[o];u.instanceId=a,u.object=this,t.push(u)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,yo,zn));let a=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let c=this.geometry.morphTargetsRelative?1:1-o,u=s*e;a[u]=c,a.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cl=new H,yf=new H,bf=new at,Wn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cl.subVectors(n,t).cross(yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bf.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new $n,Mf=new ht(.5,.5),ya=new H,Bs=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,a=new Wn,o=new Wn){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(a),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,a=e.elements,o=a[0],c=a[1],u=a[2],h=a[3],d=a[4],f=a[5],p=a[6],g=a[7],b=a[8],_=a[9],v=a[10],x=a[11],w=a[12],E=a[13],P=a[14],D=a[15];if(s[0].setComponents(h-o,g-d,x-b,D-w).normalize(),s[1].setComponents(h+o,g+d,x+b,D+w).normalize(),s[2].setComponents(h+c,g+f,x+_,D+E).normalize(),s[3].setComponents(h-c,g-f,x-_,D-E).normalize(),n)s[4].setComponents(u,p,v,P).normalize(),s[5].setComponents(h-u,g-p,x-v,D-P).normalize();else if(s[4].setComponents(h-u,g-p,x-v,D-P).normalize(),t===Fn)s[5].setComponents(h+u,g+p,x+v,D+P).normalize();else if(t===lr)s[5].setComponents(u,p,v,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Mf.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new H,ka=new H,ah=new St,rr=new Us,ba=new $n,ll=new H,oh=new H,Va=class extends Xt{constructor(e=new Bt,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)za.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(ka);e.setAttribute("lineDistance",new lt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=a,e.ray.intersectsSphere(ba)===!1)return;ah.copy(s).invert(),rr.copy(e.ray).applyMatrix4(ah);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),b=Math.min(d.count,o.start+o.count);for(let _=g,v=b-1;_<v;_+=h){let x=d.getX(_),w=d.getX(_+1),E=Ma(this,e,rr,u,x,w,_);E&&t.push(E)}if(this.isLineLoop){let _=d.getX(b-1),v=d.getX(g),x=Ma(this,e,rr,u,_,v,b-1);x&&t.push(x)}}else{let g=Math.max(0,o.start),b=Math.min(p.count,o.start+o.count);for(let _=g,v=b-1;_<v;_+=h){let x=Ma(this,e,rr,u,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Ma(this,e,rr,u,b-1,g,b-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Ma(i,e,t,n,s,a,o){let c=i.geometry.attributes.position;if(za.fromBufferAttribute(c,s),ka.fromBufferAttribute(c,a),t.distanceSqToSegment(za,ka,ll,oh)>n)return;ll.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ll);if(!(h<e.near||h>e.far))return{distance:h,point:oh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ch=new H,lh=new H,br=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)ch.fromBufferAttribute(t,s),lh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ch.distanceTo(lh);e.setAttribute("lineDistance",new lt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uh=new St,yl=new Us,Sa=new $n,Ta=new H,Mr=class extends Xt{constructor(e=new Bt,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=a,e.ray.intersectsSphere(Sa)===!1)return;uh.copy(s).invert(),yl.copy(e.ray).applyMatrix4(uh);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=p,_=g;b<_;b++){let v=h.getX(b);Ta.fromBufferAttribute(f,v),hh(Ta,v,u,s,e,t,this)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=p,_=g;b<_;b++)Ta.fromBufferAttribute(f,b),hh(Ta,b,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function hh(i,e,t,n,s,a,o){let c=yl.distanceSqToPoint(i);if(c<t){let u=new H;yl.closestPointToPoint(i,u),u.applyMatrix4(n);let h=s.ray.origin.distanceTo(u);if(h<s.near||h>s.far)return;a.push({distance:h,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zi=class extends pn{constructor(e,t,n,s,a,o,c,u,h){super(e,t,n,s,a,o,c,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends pn{constructor(e,t,n=Li,s,a,o,c=gn,u=gn,h,d=Ps,f=1){if(d!==Ps&&d!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,a,o,c,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ar=class i extends Bt{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let o=[],c=[],u=[],h=[],d=t/2,f=Math.PI/2*e,p=t,g=2*f+p,b=n*2+a,_=s+1,v=new H,x=new H;for(let w=0;w<=b;w++){let E=0,P=0,D=0,R=0;if(w<=n){let T=w/n,S=T*Math.PI/2;P=-d-e*Math.cos(S),D=e*Math.sin(S),R=-e*Math.cos(S),E=T*f}else if(w<=n+a){let T=(w-n)/a;P=-d+T*t,D=e,R=0,E=f+T*p}else{let T=(w-n-a)/n,S=T*Math.PI/2;P=d+e*Math.sin(S),D=e*Math.cos(S),R=e*Math.sin(S),E=f+p+T*f}let U=Math.max(0,Math.min(1,E/g)),V=0;w===0?V=.5/s:w===b&&(V=-.5/s);for(let T=0;T<=s;T++){let S=T/s,z=S*Math.PI*2,W=Math.sin(z),J=Math.cos(z);x.x=-D*J,x.y=P,x.z=D*W,c.push(x.x,x.y,x.z),v.set(-D*J,R,D*W),v.normalize(),u.push(v.x,v.y,v.z),h.push(S+V,U)}if(w>0){let T=(w-1)*_;for(let S=0;S<s;S++){let z=T+S,W=T+S+1,J=w*_+S,ie=w*_+S+1;o.push(z,W,J),o.push(W,ie,J)}}}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wr=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],o=[],c=[],u=[],h=new H,d=new ht;o.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let g=n+f/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,u.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ji=class i extends Bt{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:u};let h=this;s=Math.floor(s),a=Math.floor(a);let d=[],f=[],p=[],g=[],b=0,_=[],v=n/2,x=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(p,3)),this.setAttribute("uv",new lt(g,2));function w(){let P=new H,D=new H,R=0,U=(t-e)/n;for(let V=0;V<=a;V++){let T=[],S=V/a,z=S*(t-e)+e;for(let W=0;W<=s;W++){let J=W/s,ie=J*u+c,oe=Math.sin(ie),re=Math.cos(ie);D.x=z*oe,D.y=-S*n+v,D.z=z*re,f.push(D.x,D.y,D.z),P.set(oe,U,re).normalize(),p.push(P.x,P.y,P.z),g.push(J,1-S),T.push(b++)}_.push(T)}for(let V=0;V<s;V++)for(let T=0;T<a;T++){let S=_[T][V],z=_[T+1][V],W=_[T+1][V+1],J=_[T][V+1];(e>0||T!==0)&&(d.push(S,z,J),R+=3),(t>0||T!==a-1)&&(d.push(z,W,J),R+=3)}h.addGroup(x,R,0),x+=R}function E(P){let D=b,R=new ht,U=new H,V=0,T=P===!0?e:t,S=P===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,v*S,0),p.push(0,S,0),g.push(.5,.5),b++;let z=b;for(let W=0;W<=s;W++){let ie=W/s*u+c,oe=Math.cos(ie),re=Math.sin(ie);U.x=T*re,U.y=v*S,U.z=T*oe,f.push(U.x,U.y,U.z),p.push(0,S,0),R.x=oe*.5+.5,R.y=re*.5*S+.5,g.push(R.x,R.y),b++}for(let W=0;W<s;W++){let J=D+W,ie=z+W;P===!0?d.push(ie,ie+1,J):d.push(ie+1,ie,J),V+=3}h.addGroup(x,V,P===!0?1:2),x+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class i extends Ji{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(0,e,t,n,s,a,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let a=[],o=[];c(s),h(n),d(),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(a.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(w){let E=new H,P=new H,D=new H;for(let R=0;R<t.length;R+=3)g(t[R+0],E),g(t[R+1],P),g(t[R+2],D),u(E,P,D,w)}function u(w,E,P,D){let R=D+1,U=[];for(let V=0;V<=R;V++){U[V]=[];let T=w.clone().lerp(P,V/R),S=E.clone().lerp(P,V/R),z=R-V;for(let W=0;W<=z;W++)W===0&&V===R?U[V][W]=T:U[V][W]=T.clone().lerp(S,W/z)}for(let V=0;V<R;V++)for(let T=0;T<2*(R-V)-1;T++){let S=Math.floor(T/2);T%2===0?(p(U[V][S+1]),p(U[V+1][S]),p(U[V][S])):(p(U[V][S+1]),p(U[V+1][S+1]),p(U[V+1][S]))}}function h(w){let E=new H;for(let P=0;P<a.length;P+=3)E.x=a[P+0],E.y=a[P+1],E.z=a[P+2],E.normalize().multiplyScalar(w),a[P+0]=E.x,a[P+1]=E.y,a[P+2]=E.z}function d(){let w=new H;for(let E=0;E<a.length;E+=3){w.x=a[E+0],w.y=a[E+1],w.z=a[E+2];let P=v(w)/2/Math.PI+.5,D=x(w)/Math.PI+.5;o.push(P,1-D)}b(),f()}function f(){for(let w=0;w<o.length;w+=6){let E=o[w+0],P=o[w+2],D=o[w+4],R=Math.max(E,P,D),U=Math.min(E,P,D);R>.9&&U<.1&&(E<.2&&(o[w+0]+=1),P<.2&&(o[w+2]+=1),D<.2&&(o[w+4]+=1))}}function p(w){a.push(w.x,w.y,w.z)}function g(w,E){let P=w*3;E.x=e[P+0],E.y=e[P+1],E.z=e[P+2]}function b(){let w=new H,E=new H,P=new H,D=new H,R=new ht,U=new ht,V=new ht;for(let T=0,S=0;T<a.length;T+=9,S+=6){w.set(a[T+0],a[T+1],a[T+2]),E.set(a[T+3],a[T+4],a[T+5]),P.set(a[T+6],a[T+7],a[T+8]),R.set(o[S+0],o[S+1]),U.set(o[S+2],o[S+3]),V.set(o[S+4],o[S+5]),D.copy(w).add(E).add(P).divideScalar(3);let z=v(D);_(R,S+0,w,z),_(U,S+2,E,z),_(V,S+4,P,z)}}function _(w,E,P,D){D<0&&w.x===1&&(o[E]=w.x-1),P.x===0&&P.z===0&&(o[E]=D/2/Math.PI+.5)}function v(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Wa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,o;t?o=t:o=e*n[a-1];let c=0,u=a-1,h;for(;c<=u;)if(s=Math.floor(c+(u-c)/2),h=n[s]-o,h<0)c=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(a-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let o=this.getPoint(s),c=this.getPoint(a),u=t||(o.isVector2?new ht:new H);return u.copy(c).sub(o).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],a=[],o=[],c=new H,u=new St;for(let g=0;g<=e;g++){let b=g/e;s[g]=this.getTangentAt(b,new H)}a[0]=new H,o[0]=new H;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],c),o[0].crossVectors(s[0],a[0]);for(let g=1;g<=e;g++){if(a[g]=a[g-1].clone(),o[g]=o[g-1].clone(),c.crossVectors(s[g-1],s[g]),c.length()>Number.EPSILON){c.normalize();let b=Math.acos(pt(s[g-1].dot(s[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(c,b))}o[g].crossVectors(s[g],a[g])}if(t===!0){let g=Math.acos(pt(a[0].dot(a[e]),-1,1));g/=e,s[0].dot(c.crossVectors(a[0],a[e]))>0&&(g=-g);for(let b=1;b<=e;b++)a[b].applyMatrix4(u.makeRotationAxis(s[b],g*b)),o[b].crossVectors(s[b],a[b])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Gl(){let i=0,e=0,t=0,n=0;function s(a,o,c,u){i=a,e=c,t=-3*a+3*o-2*c-u,n=2*a-2*o+c+u}return{initCatmullRom:function(a,o,c,u,h){s(o,c,h*(c-a),h*(u-o))},initNonuniformCatmullRom:function(a,o,c,u,h,d,f){let p=(o-a)/h-(c-a)/(h+d)+(c-o)/d,g=(c-o)/d-(u-o)/(d+f)+(u-c)/f;p*=d,g*=d,s(o,c,p,g)},calc:function(a){let o=a*a,c=o*a;return i+e*a+t*o+n*c}}}var Aa=new H,ul=new Gl,hl=new Gl,dl=new Gl,Er=class extends Wa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,a=s.length,o=(a-(this.closed?0:1))*e,c=Math.floor(o),u=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let h,d;this.closed||c>0?h=s[(c-1)%a]:(Aa.subVectors(s[0],s[1]).add(s[0]),h=Aa);let f=s[c%a],p=s[(c+1)%a];if(this.closed||c+2<a?d=s[(c+2)%a]:(Aa.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,b=Math.pow(h.distanceToSquared(f),g),_=Math.pow(f.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(d),g);_<1e-4&&(_=1),b<1e-4&&(b=_),v<1e-4&&(v=_),ul.initNonuniformCatmullRom(h.x,f.x,p.x,d.x,b,_,v),hl.initNonuniformCatmullRom(h.y,f.y,p.y,d.y,b,_,v),dl.initNonuniformCatmullRom(h.z,f.z,p.z,d.z,b,_,v)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(h.x,f.x,p.x,d.x,this.tension),hl.initCatmullRom(h.y,f.y,p.y,d.y,this.tension),dl.initCatmullRom(h.z,f.z,p.z,d.z,this.tension));return n.set(ul.calc(u),hl.calc(u),dl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Cr=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,o=t/2,c=Math.floor(n),u=Math.floor(s),h=c+1,d=u+1,f=e/c,p=t/u,g=[],b=[],_=[],v=[];for(let x=0;x<d;x++){let w=x*p-o;for(let E=0;E<h;E++){let P=E*f-a;b.push(P,-w,0),_.push(0,0,1),v.push(E/c),v.push(1-x/u)}}for(let x=0;x<u;x++)for(let w=0;w<c;w++){let E=w+h*x,P=w+h*(x+1),D=w+1+h*(x+1),R=w+1+h*x;g.push(E,P,R),g.push(P,D,R)}this.setIndex(g),this.setAttribute("position",new lt(b,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class i extends Bt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+c,Math.PI),h=0,d=[],f=new H,p=new H,g=[],b=[],_=[],v=[];for(let x=0;x<=n;x++){let w=[],E=x/n,P=0;x===0&&o===0?P=.5/t:x===n&&u===Math.PI&&(P=-.5/t);for(let D=0;D<=t;D++){let R=D/t;f.x=-e*Math.cos(s+R*a)*Math.sin(o+E*c),f.y=e*Math.cos(o+E*c),f.z=e*Math.sin(s+R*a)*Math.sin(o+E*c),b.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),v.push(R+P,1-E),w.push(h++)}d.push(w)}for(let x=0;x<n;x++)for(let w=0;w<t;w++){let E=d[x][w+1],P=d[x][w],D=d[x+1][w],R=d[x+1][w+1];(x!==0||o>0)&&g.push(E,P,R),(x!==n-1||u<Math.PI)&&g.push(P,D,R)}this.setIndex(g),this.setAttribute("position",new lt(b,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],h=[],d=new H,f=new H,p=new H;for(let g=0;g<=n;g++)for(let b=0;b<=s;b++){let _=b/s*a,v=g/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(b/s),h.push(g/n)}for(let g=1;g<=n;g++)for(let b=1;b<=s;b++){let _=(s+1)*g+b-1,v=(s+1)*(g-1)+b-1,x=(s+1)*(g-1)+b,w=(s+1)*g+b;o.push(_,v,w),o.push(v,x,w)}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wn=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ji=class extends wn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qa=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=a)){let c=t[1];e<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let o=0;o!==s;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,o=e+1,c=s[a],u=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case xl:a=e,c=2*t-n;break;case gl:a=s.length-2,c=t+s[a]-s[a+1];break;default:a=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case xl:o=e,u=2*n-t;break;case gl:o=1,u=n+s[1]-s[0];break;default:o=e-1,u=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,b=(n-t)/(s-t),_=b*b,v=_*b,x=-p*v+2*p*_-p*b,w=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*b+1,E=(-1-g)*v+(1.5+g)*_+.5*b,P=g*v-g*_;for(let D=0;D!==c;++D)a[D]=x*o[d+D]+w*o[h+D]+E*o[u+D]+P*o[f+D];return a}},$a=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=(n-t)/(s-t),f=1-d;for(let p=0;p!==c;++p)a[p]=o[h+p]*f+o[u+p]*d;return a}},Za=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,a=0,o=s-1;for(;a!==s&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let c=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){xt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(o!==null&&o>u){xt("KeyframeTrack: Out of order keys.",this,c,u,o),e=!1;break}o=u}if(s!==void 0&&Sf(s))for(let c=0,u=s.length;c!==u;++c){let h=s[c];if(isNaN(h)){xt("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,a=e.length-1,o=1;for(let c=1;c<a;++c){let u=!1,h=e[c],d=e[c+1];if(h!==d&&(c!==1||h!==e[0]))if(s)u=!0;else{let f=c*n,p=f-n,g=f+n;for(let b=0;b!==n;++b){let _=t[f+b];if(_!==t[p+b]||_!==t[g+b]){u=!0;break}}}if(u){if(c!==o){e[o]=e[c];let f=c*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[f+g]}++o}}if(a>0){e[o]=e[a];for(let c=a*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=La;var Ci=class extends En{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=or;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=(n-t)/(s-t),h=e*c;for(let d=h+c;h!==d;h+=4)hi.slerpFlat(a,0,o,h-c,o,h,u);return a}},Rr=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends En{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=or;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,n){let s=this,a=!1,o=0,c=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){c++,a===!1&&s.onStart!==void 0&&s.onStart(d,o,c),a=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,c),o===c&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=h.length;f<p;f+=2){let g=h[f],b=h[f+1];if(g.global&&(g.lastIndex=0),g.test(d))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new eo,to=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var fl=new St,dh=new H,fh=new H,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ph=new St,ar=new H,pl=new H,bl=class extends no{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ar.setFromMatrixPosition(e.matrixWorld),n.position.copy(ar),pl.copy(n.position),pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pl),n.updateMatrixWorld(),s.makeTranslation(-ar.x,-ar.y,-ar.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}},ts=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pr=class extends mr{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,o=n+e,c=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,c-=d*this.view.offsetY,u=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ml=class extends no{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var io=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Hl="\\[\\]\\.:\\/",Tf=new RegExp("["+Hl+"]","g"),Wl="[^"+Hl+"]",Af="[^"+Hl.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Wl),Ef=/(WCOD+)?/.source.replace("WCOD",Af),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),If=new RegExp("^"+wf+Ef+Cf+Rf+"$"),Pf=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Pf.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Sl;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new Float32Array(1);function ql(i,e,t,n){let s=Lf(n);switch(t){case Nl:return i*e;case yo:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case So:return i*e*2/s.components*s.byteLength;case Ul:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case Bn:case Il:return{byteLength:1,components:1};case ks:case Pl:case ss:return{byteLength:2,components:1};case _o:case vo:return{byteLength:2,components:4};case Li:case go:case zn:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window!="undefined"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ed(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Nf(i){let e=new WeakMap;function t(c,u){let h=c.array,d=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,h){let d=u.array,f=u.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,d);else{f.sort((g,b)=>g.start-b.start);let p=0;for(let g=1;g<f.length;g++){let b=f[p],_=f[g];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++p,f[p]=_)}f.length=p+1;for(let g=0,b=f.length;g<b;g++){let _=f[g];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:s,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,am=`#define TOON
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
}`,om=`#define TOON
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
}`,cm=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:qf,beginnormal_vertex:Xf,bsdfs:Yf,iridescence_fragment:$f,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,cube_uv_reflection_fragment:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:cp,emissivemap_fragment:lp,emissivemap_pars_fragment:up,colorspace_fragment:hp,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Ep,envmap_vertex:gp,fog_vertex:_p,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:bp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:wp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Pp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:Yp,morphcolor_vertex:$p,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Kp,normal_fragment_begin:Qp,normal_fragment_maps:jp,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:u0,project_vertex:h0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:g0,shadowmap_vertex:_0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:w0,tonemapping_pars_fragment:E0,transmission_fragment:C0,transmission_pars_fragment:R0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:k0,depth_frag:V0,distanceRGBA_vert:G0,distanceRGBA_frag:H0,equirect_vert:W0,equirect_frag:q0,linedashed_vert:X0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:em,meshnormal_frag:tm,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:rm,meshtoon_vert:am,meshtoon_frag:om,points_vert:cm,points_frag:lm,shadow_vert:um,shadow_frag:hm,sprite_vert:dm,sprite_frag:fm},Ie={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},jn={basic:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:hn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:hn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:hn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:hn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:hn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:hn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:hn([Ie.common,Ie.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:hn([Ie.lights,Ie.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};jn.physical={uniforms:hn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var jo={r:0,b:0,g:0},as=new On,pm=new St;function mm(i,e,t,n,s,a,o){let c=new tt(0),u=a===!0?0:1,h,d,f=null,p=0,g=null;function b(E){let P=E.isScene===!0?E.background:null;return P&&P.isTexture&&(P=(E.backgroundBlurriness>0?t:e).get(P)),P}function _(E){let P=!1,D=b(E);D===null?x(c,u):D&&D.isColor&&(x(D,1),P=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,P){let D=b(P);D&&(D.isCubeTexture||D.mapping===Dr)?(d===void 0&&(d=new gt(new wi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:rs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,U,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),as.copy(P.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),d.material.uniforms.envMap.value=D,d.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(as)),d.material.toneMapped=yt.getTransfer(D.colorSpace)!==Pt,(f!==D||p!==D.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,f=D,p=D.version,g=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new gt(new Jn(2,2),new _n({name:"BackgroundMaterial",uniforms:rs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=yt.getTransfer(D.colorSpace)!==Pt,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||p!==D.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,p=D.version,g=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function x(E,P){E.getRGB(jo,Vl(i)),n.buffers.color.setClear(jo.r,jo.g,jo.b,P,o)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(E,P=1){c.set(E),u=P,x(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,x(c,u)},render:_,addToRenderList:v,dispose:w}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),a=s,o=!1;function c(S,z,W,J,ie){let oe=!1,re=f(J,W,z);a!==re&&(a=re,h(a.object)),oe=g(S,J,W,ie),oe&&b(S,J,W,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,P(S,z,W,J),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function u(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function f(S,z,W){let J=W.wireframe===!0,ie=n[S.id];ie===void 0&&(ie={},n[S.id]=ie);let oe=ie[z.id];oe===void 0&&(oe={},ie[z.id]=oe);let re=oe[J];return re===void 0&&(re=p(u()),oe[J]=re),re}function p(S){let z=[],W=[],J=[];for(let ie=0;ie<t;ie++)z[ie]=0,W[ie]=0,J[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:J,object:S,attributes:{},index:null}}function g(S,z,W,J){let ie=a.attributes,oe=z.attributes,re=0,ne=W.getAttributes();for(let te in ne)if(ne[te].location>=0){let Se=ie[te],Ve=oe[te];if(Ve===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(Ve=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(Ve=S.instanceColor)),Se===void 0||Se.attribute!==Ve||Ve&&Se.data!==Ve.data)return!0;re++}return a.attributesNum!==re||a.index!==J}function b(S,z,W,J){let ie={},oe=z.attributes,re=0,ne=W.getAttributes();for(let te in ne)if(ne[te].location>=0){let Se=oe[te];Se===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor));let Ve={};Ve.attribute=Se,Se&&Se.data&&(Ve.data=Se.data),ie[te]=Ve,re++}a.attributes=ie,a.attributesNum=re,a.index=J}function _(){let S=a.newAttributes;for(let z=0,W=S.length;z<W;z++)S[z]=0}function v(S){x(S,0)}function x(S,z){let W=a.newAttributes,J=a.enabledAttributes,ie=a.attributeDivisors;W[S]=1,J[S]===0&&(i.enableVertexAttribArray(S),J[S]=1),ie[S]!==z&&(i.vertexAttribDivisor(S,z),ie[S]=z)}function w(){let S=a.newAttributes,z=a.enabledAttributes;for(let W=0,J=z.length;W<J;W++)z[W]!==S[W]&&(i.disableVertexAttribArray(W),z[W]=0)}function E(S,z,W,J,ie,oe,re){re===!0?i.vertexAttribIPointer(S,z,W,ie,oe):i.vertexAttribPointer(S,z,W,J,ie,oe)}function P(S,z,W,J){_();let ie=J.attributes,oe=W.getAttributes(),re=z.defaultAttributeValues;for(let ne in oe){let te=oe[ne];if(te.location>=0){let me=ie[ne];if(me===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){let Se=me.normalized,Ve=me.itemSize,$e=e.get(me);if($e===void 0)continue;let Z=$e.buffer,le=$e.type,de=$e.bytesPerElement,Q=le===i.INT||le===i.UNSIGNED_INT||me.gpuType===go;if(me.isInterleavedBufferAttribute){let ee=me.data,_e=ee.stride,Le=me.offset;if(ee.isInstancedInterleavedBuffer){for(let Me=0;Me<te.locationSize;Me++)x(te.location+Me,ee.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<te.locationSize;Me++)v(te.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Me=0;Me<te.locationSize;Me++)E(te.location+Me,Ve/te.locationSize,le,Se,_e*de,(Le+Ve/te.locationSize*Me)*de,Q)}else{if(me.isInstancedBufferAttribute){for(let ee=0;ee<te.locationSize;ee++)x(te.location+ee,me.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ee=0;ee<te.locationSize;ee++)v(te.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ee=0;ee<te.locationSize;ee++)E(te.location+ee,Ve/te.locationSize,le,Se,Ve*de,Ve/te.locationSize*ee*de,Q)}}else if(re!==void 0){let Se=re[ne];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(te.location,Se);break;case 3:i.vertexAttrib3fv(te.location,Se);break;case 4:i.vertexAttrib4fv(te.location,Se);break;default:i.vertexAttrib1fv(te.location,Se)}}}}w()}function D(){V();for(let S in n){let z=n[S];for(let W in z){let J=z[W];for(let ie in J)d(J[ie].object),delete J[ie];delete z[W]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let z=n[S.id];for(let W in z){let J=z[W];for(let ie in J)d(J[ie].object),delete J[ie];delete z[W]}delete n[S.id]}function U(S){for(let z in n){let W=n[z];if(W[S.id]===void 0)continue;let J=W[S.id];for(let ie in J)d(J[ie].object),delete J[ie];delete W[S.id]}}function V(){T(),o=!0,a!==s&&(a=s,h(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:V,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function gm(i,e,t){let n;function s(h){n=h}function a(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=d[b];t.update(g,n,1)}function u(h,d,f,p){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let b=0;b<h.length;b++)o(h[b],d[b],p[b]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,d,0,p,0,f);let b=0;for(let _=0;_<f;_++)b+=d[_]*p[_];t.update(b,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function _m(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Pn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(U){let V=U===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Bn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==zn&&!V)}function u(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=u(h);d!==h&&(it("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=b>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:P,vertexTextures:D,maxSamples:R}}function vm(i){let e=this,t=null,n=0,s=!1,a=!1,o=new Wn,c=new at,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||n!==0||s;return s=p,n=f.length,g},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,g){let b=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,x=i.get(f);if(!s||b===null||b.length===0||a&&!v)a?d(null):h();else{let w=a?0:n,E=w*4,P=x.clippingState||null;u.value=P,P=d(b,p,E,g);for(let D=0;D!==E;++D)P[D]=t[D];x.clippingState=P,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,p,g,b){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=u.value,b!==!0||v===null){let x=g+_*4,w=p.matrixWorldInverse;c.getNormalMatrix(w),(v===null||v.length<x)&&(v=new Float32Array(x));for(let E=0,P=g;E!==_;++E,P+=4)o.copy(f[E]).applyMatrix4(w,c),o.normal.toArray(v,P),v[P+3]=o.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function ym(i){let e=new WeakMap;function t(o,c){return c===po?o.mapping=ns:c===mo&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let c=o.mapping;if(c===po||c===mo)if(e.has(o)){let u=e.get(o).texture;return t(u,o.mapping)}else{let u=o.image;if(u&&u.height>0){let h=new Ba(u.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Di=4,rd=[.125,.215,.35,.446,.526,.582],cs=20,bm=256,kr=new Pr,ad=new tt,Xl=null,Yl=0,$l=0,Zl=!1,Mm=new H,qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:o=256,position:c=Mm}=a;Xl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,c),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,Yl,$l),this._renderer.xr.enabled=Zl,e.scissorTest=!1,Hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ss,format:Pn,colorSpace:$i,depthBuffer:!1},s=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Sm(a)),this._blurMaterial=Am(a,e,t),this._ggxMaterial=Tm(a,e,t)}return s}_compileMaterial(e){let t=new gt(new Bt,e);this._renderer.compile(t,kr)}_sceneToCubeUV(e,t,n,s,a){let u=new sn(90,1,t,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,g=f.toneMapping;f.getClearColor(ad),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gt(new wi,new Wt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,v=_.material,x=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,x=!0):(v.color.copy(ad),x=!0);for(let E=0;E<6;E++){let P=E%3;P===0?(u.up.set(0,h[E],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x+d[E],a.y,a.z)):P===1?(u.up.set(0,0,h[E]),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y+d[E],a.z)):(u.up.set(0,h[E],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y,a.z+d[E]));let D=this._cubeSize;Hs(s,P*D,E>2?D:0,D,D),f.setRenderTarget(s),x&&f.render(_,u),f.render(e,u)}f.toneMapping=g,f.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ns||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;let c=a.uniforms;c.envMap.value=e;let u=this._cubeSize;Hs(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,kr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[n];c.material=o;let u=o.uniforms,h=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(h*h-d*d),p=.05+h*.95,g=f*p,{_lodMax:b}=this,_=this._sizeLods[n],v=3*_*(n>b-Di?n-b+Di:0),x=4*(this._cubeSize-_);u.envMap.value=e.texture,u.roughness.value=g,u.mipInt.value=b-t,Hs(a,v,x,3*_,2*_),s.setRenderTarget(a),s.render(c,kr),u.envMap.value=a.texture,u.roughness.value=0,u.mipInt.value=b-n,Hs(e,v,x,3*_,2*_),s.setRenderTarget(e),s.render(c,kr)}_blur(e,t,n,s,a){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,c){let u=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&xt("blur direction must be either latitudinal or longitudinal!");let d=3,f=this._lodMeshes[s];f.material=h;let p=h.uniforms,g=this._sizeLods[n]-1,b=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*cs-1),_=a/b,v=isFinite(a)?1+Math.floor(d*_):cs;v>cs&&it(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${cs}`);let x=[],w=0;for(let U=0;U<cs;++U){let V=U/_,T=Math.exp(-V*V/2);x.push(T),U===0?w+=T:U<v&&(w+=2*T)}for(let U=0;U<x.length;U++)x[U]=x[U]/w;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=x,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);let{_lodMax:E}=this;p.dTheta.value=b,p.mipInt.value=E-n;let P=this._sizeLods[s],D=3*P*(s>E-Di?s-E+Di:0),R=4*(this._cubeSize-P);Hs(t,D,R,3*P,2*P),u.setRenderTarget(t),u.render(f,kr)}};function Sm(i){let e=[],t=[],n=[],s=i,a=i-Di+1+rd.length;for(let o=0;o<a;o++){let c=Math.pow(2,s);e.push(c);let u=1/c;o>i-Di?u=rd[o-i+Di-1]:o===0&&(u=0),t.push(u);let h=1/(c-2),d=-h,f=1+h,p=[d,d,f,d,f,f,d,d,f,f,d,f],g=6,b=6,_=3,v=2,x=1,w=new Float32Array(_*b*g),E=new Float32Array(v*b*g),P=new Float32Array(x*b*g);for(let R=0;R<g;R++){let U=R%3*2/3-1,V=R>2?0:-1,T=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];w.set(T,_*b*R),E.set(p,v*b*R);let S=[R,R,R,R,R,R];P.set(S,x*b*R)}let D=new Bt;D.setAttribute("position",new qt(w,_)),D.setAttribute("uv",new qt(E,v)),D.setAttribute("faceIndex",new qt(P,x)),n.push(new gt(D,null)),s>Di&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function od(i,e,t){let n=new Xn(i,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tm(i,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Am(i,e,t){let n=new Float32Array(cs),s=new H(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function cd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ld(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function wm(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){let u=c.mapping,h=u===po||u===mo,d=u===ns||u===is;if(h||d){let f=e.get(c),p=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return t===null&&(t=new qs(i)),f=h?t.fromEquirectangular(c,f):t.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let g=c.image;return h&&g&&g.height>0||d&&g&&s(g)?(t===null&&(t=new qs(i)),f=h?t.fromEquirectangular(c):t.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c}function s(c){let u=0,h=6;for(let d=0;d<h;d++)c[d]!==void 0&&u++;return u===h}function a(c){let u=c.target;u.removeEventListener("dispose",a);let h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,e,t,n){let s={},a=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",o),delete s[p.id];let g=a.get(p);g&&(e.remove(g),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function u(f){let p=f.attributes;for(let g in p)e.update(p[g],i.ARRAY_BUFFER)}function h(f){let p=[],g=f.index,b=f.attributes.position,_=0;if(g!==null){let w=g.array;_=g.version;for(let E=0,P=w.length;E<P;E+=3){let D=w[E+0],R=w[E+1],U=w[E+2];p.push(D,R,R,U,U,D)}}else if(b!==void 0){let w=b.array;_=b.version;for(let E=0,P=w.length/3-1;E<P;E+=3){let D=E+0,R=E+1,U=E+2;p.push(D,R,R,U,U,D)}}else return;let v=new(zl(p)?pr:fr)(p,1);v.version=_;let x=a.get(f);x&&e.remove(x),a.set(f,v)}function d(f){let p=a.get(f);if(p){let g=f.index;g!==null&&p.version<g.version&&h(f)}else h(f);return a.get(f)}return{get:c,update:u,getWireframeAttribute:d}}function Rm(i,e,t){let n;function s(p){n=p}let a,o;function c(p){a=p.type,o=p.bytesPerElement}function u(p,g){i.drawElements(n,g,a,p*o),t.update(g,n,1)}function h(p,g,b){b!==0&&(i.drawElementsInstanced(n,g,a,p*o,b),t.update(g,n,b))}function d(p,g,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,p,0,b);let v=0;for(let x=0;x<b;x++)v+=g[x];t.update(v,n,1)}function f(p,g,b,_){if(b===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<p.length;x++)h(p[x]/o,g[x],_[x]);else{v.multiDrawElementsInstancedWEBGL(n,g,0,a,p,0,_,0,b);let x=0;for(let w=0;w<b;w++)x+=g[w]*_[w];t.update(x,n,1)}}this.setMode=s,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function Im(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(a/3);break;case i.LINES:t.lines+=c*(a/2);break;case i.LINE_STRIP:t.lines+=c*(a-1);break;case i.LINE_LOOP:t.lines+=c*a;break;case i.POINTS:t.points+=c*a;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,e,t){let n=new WeakMap,s=new It;function a(o,c,u){let h=o.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(c);if(p===void 0||p.count!==f){let T=function(){U.dispose(),n.delete(c),c.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let g=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],E=0;g===!0&&(E=1),b===!0&&(E=2),_===!0&&(E=3);let P=c.attributes.position.count*E,D=1;P>e.maxTextureSize&&(D=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let R=new Float32Array(P*D*4*f),U=new hr(R,P,D,f);U.type=zn,U.needsUpdate=!0;let V=E*4;for(let S=0;S<f;S++){let z=v[S],W=x[S],J=w[S],ie=P*D*4*S;for(let oe=0;oe<z.count;oe++){let re=oe*V;g===!0&&(s.fromBufferAttribute(z,oe),R[ie+re+0]=s.x,R[ie+re+1]=s.y,R[ie+re+2]=s.z,R[ie+re+3]=0),b===!0&&(s.fromBufferAttribute(W,oe),R[ie+re+4]=s.x,R[ie+re+5]=s.y,R[ie+re+6]=s.z,R[ie+re+7]=0),_===!0&&(s.fromBufferAttribute(J,oe),R[ie+re+8]=s.x,R[ie+re+9]=s.y,R[ie+re+10]=s.z,R[ie+re+11]=J.itemSize===4?s.w:1)}}p={count:f,texture:U,size:new ht(P,D)},n.set(c,p),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let b=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Lm(i,e,t,n){let s=new WeakMap;function a(u){let h=n.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Cd=new pn,ud=new Sr(1,1),Rd=new hr,Id=new Fa,Pd=new xr,hd=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=hd[s];if(a===void 0&&(a=new Float32Array(s),hd[s]=a),e!==0){n.toArray(a,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(a,c)}return a}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),$t(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),$t(t,n)}}function zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),$t(t,n)}}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=Ol,a=ud):a=Cd,t.setTexture2D(e||a,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Id,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pd,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rd,s)}function Qm(i){switch(i){case 5126:return Dm;case 35664:return Nm;case 35665:return Um;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return qm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function jm(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ax(i,e){i.uniform1iv(this.addr,e)}function ox(i,e){i.uniform2iv(this.addr,e)}function cx(i,e){i.uniform3iv(this.addr,e)}function lx(i,e){i.uniform4iv(this.addr,e)}function ux(i,e){i.uniform1uiv(this.addr,e)}function hx(i,e){i.uniform2uiv(this.addr,e)}function dx(i,e){i.uniform3uiv(this.addr,e)}function fx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,s=e.length,a=ic(t,s);Yt(n,a)||(i.uniform1iv(this.addr,a),$t(n,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cd,a[o])}function mx(i,e,t){let n=this.cache,s=e.length,a=ic(t,s);Yt(n,a)||(i.uniform1iv(this.addr,a),$t(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Id,a[o])}function xx(i,e,t){let n=this.cache,s=e.length,a=ic(t,s);Yt(n,a)||(i.uniform1iv(this.addr,a),$t(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pd,a[o])}function gx(i,e,t){let n=this.cache,s=e.length,a=ic(t,s);Yt(n,a)||(i.uniform1iv(this.addr,a),$t(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rd,a[o])}function _x(i){switch(i){case 5126:return jm;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return ux;case 36294:return hx;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return gx}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qm(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,o=s.length;a!==o;++a){let c=s[a];c.setValue(e,t[c.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let a=Jl.exec(n),o=Jl.lastIndex,c=a[1],u=a[2]==="]",h=a[3];if(u&&(c=c|0),h===void 0||h==="["&&o+2===s){xd(t,h===void 0?new Kl(c,i,e):new Ql(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new jl(c),xd(t,f)),t=f}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);vx(a,o,this)}}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){let c=t[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yx=37297,bx=0;function Mx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var _d=new at;function Sx(i){yt._getMatrix(_d,yt.workingColorSpace,i);let e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Mx(i.getShaderSource(e),c)}else return a}function Tx(i,e){let t=Sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ax(i,e){let t;switch(e){case Oh:t="Linear";break;case Bh:t="Reinhard";break;case zh:t="Cineon";break;case fo:t="ACESFilmic";break;case Vh:t="AgX";break;case Gh:t="Neutral";break;case kh:t="Custom";break;default:it("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new H;function wx(){yt.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),o=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Vr(i){return i!==""}function yd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Ix,Lx)}var Px=new Map;function Lx(i,e){let t=dt[e];if(t===void 0){let n=Px.get(e);if(n!==void 0)t=dt[n],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(Dx,Nx)}function Nx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ux(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===so?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ox(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function Bx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cl:e="ENVMAP_BLENDING_MULTIPLY";break;case Uh:e="ENVMAP_BLENDING_MIX";break;case Fh:e="ENVMAP_BLENDING_ADD";break}return e}function zx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kx(i,e,t,n){let s=i.getContext(),a=t.defines,o=t.vertexShader,c=t.fragmentShader,u=Ux(t),h=Fx(t),d=Ox(t),f=Bx(t),p=zx(t),g=Ex(t),b=Cx(a),_=s.createProgram(),v,x,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Vr).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Vr).join(`
`),x.length>0&&(x+=`
`)):(v=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),x=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?dt.tonemapping_pars_fragment:"",t.toneMapping!==di?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),o=eu(o),o=yd(o,t),o=bd(o,t),c=eu(c),c=yd(c,t),c=bd(c,t),o=Md(o),c=Md(c),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=w+v+o,P=w+x+c,D=gd(s,s.VERTEX_SHADER,E),R=gd(s,s.FRAGMENT_SHADER,P);s.attachShader(_,D),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(z){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(D)||"",ie=s.getShaderInfoLog(R)||"",oe=W.trim(),re=J.trim(),ne=ie.trim(),te=!0,me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,R);else{let Se=vd(s,D,"vertex"),Ve=vd(s,R,"fragment");xt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+oe+`
`+Se+`
`+Ve)}else oe!==""?it("WebGLProgram: Program Info Log:",oe):(re===""||ne==="")&&(me=!1);me&&(z.diagnostics={runnable:te,programLog:oe,vertexShader:{log:re,prefix:v},fragmentShader:{log:ne,prefix:x}})}s.deleteShader(D),s.deleteShader(R),V=new Ws(s,_),T=Rx(s,_)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,yx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}var Vx=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Gx(i,e,t,n,s,a,o){let c=new dr,u=new tu,h=new Set,d=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return h.add(T),T===0?"uv":`uv${T}`}function v(T,S,z,W,J){let ie=W.fog,oe=J.geometry,re=T.isMeshStandardMaterial?W.environment:null,ne=(T.isMeshStandardMaterial?t:e).get(T.envMap||re),te=ne&&ne.mapping===Dr?ne.image.height:null,me=b[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&it("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));let Se=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Ve=Se!==void 0?Se.length:0,$e=0;oe.morphAttributes.position!==void 0&&($e=1),oe.morphAttributes.normal!==void 0&&($e=2),oe.morphAttributes.color!==void 0&&($e=3);let Z,le,de,Q;if(me){let Rt=jn[me];Z=Rt.vertexShader,le=Rt.fragmentShader}else Z=T.vertexShader,le=T.fragmentShader,u.update(T),de=u.getVertexShaderID(T),Q=u.getFragmentShaderID(T);let ee=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Le=J.isInstancedMesh===!0,Me=J.isBatchedMesh===!0,ye=!!T.map,Et=!!T.matcap,rt=!!ne,Ct=!!T.aoMap,O=!!T.lightMap,ot=!!T.bumpMap,Oe=!!T.normalMap,Tt=!!T.displacementMap,ke=!!T.emissiveMap,Dt=!!T.metalnessMap,qe=!!T.roughnessMap,st=T.anisotropy>0,I=T.clearcoat>0,M=T.dispersion>0,$=T.iridescence>0,ae=T.sheen>0,fe=T.transmission>0,se=st&&!!T.anisotropyMap,ue=I&&!!T.clearcoatMap,xe=I&&!!T.clearcoatNormalMap,He=I&&!!T.clearcoatRoughnessMap,Be=$&&!!T.iridescenceMap,pe=$&&!!T.iridescenceThicknessMap,ve=ae&&!!T.sheenColorMap,Xe=ae&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,Re=!!T.specularColorMap,Ke=!!T.specularIntensityMap,B=fe&&!!T.transmissionMap,Ce=fe&&!!T.thicknessMap,Te=!!T.gradientMap,Ae=!!T.alphaMap,ge=T.alphaTest>0,L=!!T.alphaHash,De=!!T.extensions,nt=di;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Lt={shaderID:me,shaderType:T.type,shaderName:T.name,vertexShader:Z,fragmentShader:le,defines:T.defines,customVertexShaderID:de,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Me,batchingColor:Me&&J._colorsTexture!==null,instancing:Le,instancingColor:Le&&J.instanceColor!==null,instancingMorph:Le&&J.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:$i,alphaToCoverage:!!T.alphaToCoverage,map:ye,matcap:Et,envMap:rt,envMapMode:rt&&ne.mapping,envMapCubeUVHeight:te,aoMap:Ct,lightMap:O,bumpMap:ot,normalMap:Oe,displacementMap:p&&Tt,emissiveMap:ke,normalMapObjectSpace:Oe&&T.normalMapType===Xh,normalMapTangentSpace:Oe&&T.normalMapType===Fl,metalnessMap:Dt,roughnessMap:qe,anisotropy:st,anisotropyMap:se,clearcoat:I,clearcoatMap:ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:He,dispersion:M,iridescence:$,iridescenceMap:Be,iridescenceThicknessMap:pe,sheen:ae,sheenColorMap:ve,sheenRoughnessMap:Xe,specularMap:Ze,specularColorMap:Re,specularIntensityMap:Ke,transmission:fe,transmissionMap:B,thicknessMap:Ce,gradientMap:Te,opaque:T.transparent===!1&&T.blending===li&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ge,alphaHash:L,combine:T.combine,mapUv:ye&&_(T.map.channel),aoMapUv:Ct&&_(T.aoMap.channel),lightMapUv:O&&_(T.lightMap.channel),bumpMapUv:ot&&_(T.bumpMap.channel),normalMapUv:Oe&&_(T.normalMap.channel),displacementMapUv:Tt&&_(T.displacementMap.channel),emissiveMapUv:ke&&_(T.emissiveMap.channel),metalnessMapUv:Dt&&_(T.metalnessMap.channel),roughnessMapUv:qe&&_(T.roughnessMap.channel),anisotropyMapUv:se&&_(T.anisotropyMap.channel),clearcoatMapUv:ue&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(T.sheenRoughnessMap.channel),specularMapUv:Ze&&_(T.specularMap.channel),specularColorMapUv:Re&&_(T.specularColorMap.channel),specularIntensityMapUv:Ke&&_(T.specularIntensityMap.channel),transmissionMapUv:B&&_(T.transmissionMap.channel),thicknessMapUv:Ce&&_(T.thicknessMap.channel),alphaMapUv:Ae&&_(T.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(Oe||st),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!oe.attributes.uv&&(ye||Ae),fog:!!ie,useFog:T.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:J.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:$e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:ye&&T.map.isVideoTexture===!0&&yt.getTransfer(T.map.colorSpace)===Pt,decodeVideoTextureEmissive:ke&&T.emissiveMap.isVideoTexture===!0&&yt.getTransfer(T.emissiveMap.colorSpace)===Pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mn,flipSided:T.side===rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Lt.vertexUv1s=h.has(1),Lt.vertexUv2s=h.has(2),Lt.vertexUv3s=h.has(3),h.clear(),Lt}function x(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let z in T.defines)S.push(z),S.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(w(S,T),E(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function w(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function E(T,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),S.gradientMap&&c.enable(22),T.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reversedDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),T.push(c.mask)}function P(T){let S=b[T.type],z;if(S){let W=jn[S];z=id.clone(W.uniforms)}else z=T.uniforms;return z}function D(T,S){let z;for(let W=0,J=d.length;W<J;W++){let ie=d[W];if(ie.cacheKey===S){z=ie,++z.usedTimes;break}}return z===void 0&&(z=new kx(i,S,T,a),d.push(z)),z}function R(T){if(--T.usedTimes===0){let S=d.indexOf(T);d[S]=d[d.length-1],d.pop(),T.destroy()}}function U(T){u.remove(T)}function V(){u.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:P,acquireProgram:D,releaseProgram:R,releaseShaderCache:U,programs:d,dispose:V}}function Hx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,u){i.get(o)[c]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,g,b,_,v){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:g,groupOrder:b,renderOrder:f.renderOrder,z:_,group:v},i[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=g,x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=_,x.group=v),e++,x}function c(f,p,g,b,_,v){let x=o(f,p,g,b,_,v);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function u(f,p,g,b,_,v){let x=o(f,p,g,b,_,v);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,p){t.length>1&&t.sort(f||Wx),n.length>1&&n.sort(p||Td),s.length>1&&s.sort(p||Td)}function d(){for(let f=e,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:u,finish:d,sort:h}}function qx(){let i=new WeakMap;function e(n,s){let a=i.get(n),o;return a===void 0?(o=new Ad,i.set(n,[o])):s>=a.length?(o=new Ad,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new tt};break;case"SpotLight":t={position:new H,direction:new H,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function Zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jx(i){let e=new Xx,t=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,a=new St,o=new St;function c(h){let d=0,f=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let g=0,b=0,_=0,v=0,x=0,w=0,E=0,P=0,D=0,R=0,U=0;h.sort(Zx);for(let T=0,S=h.length;T<S;T++){let z=h[T],W=z.color,J=z.intensity,ie=z.distance,oe=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=W.r*J,f+=W.g*J,p+=W.b*J;else if(z.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(z.sh.coefficients[re],J);U++}else if(z.isDirectionalLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,te=t.get(z);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=oe,n.directionalShadowMatrix[g]=z.shadow.matrix,w++}n.directional[g]=re,g++}else if(z.isSpotLight){let re=e.get(z);re.position.setFromMatrixPosition(z.matrixWorld),re.color.copy(W).multiplyScalar(J),re.distance=ie,re.coneCos=Math.cos(z.angle),re.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),re.decay=z.decay,n.spot[_]=re;let ne=z.shadow;if(z.map&&(n.spotLightMap[D]=z.map,D++,ne.updateMatrices(z),z.castShadow&&R++),n.spotLightMatrix[_]=ne.matrix,z.castShadow){let te=t.get(z);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=oe,P++}_++}else if(z.isRectAreaLight){let re=e.get(z);re.color.copy(W).multiplyScalar(J),re.halfWidth.set(z.width*.5,0,0),re.halfHeight.set(0,z.height*.5,0),n.rectArea[v]=re,v++}else if(z.isPointLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),re.distance=z.distance,re.decay=z.decay,z.castShadow){let ne=z.shadow,te=t.get(z);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,te.shadowCameraNear=ne.camera.near,te.shadowCameraFar=ne.camera.far,n.pointShadow[b]=te,n.pointShadowMap[b]=oe,n.pointShadowMatrix[b]=z.shadow.matrix,E++}n.point[b]=re,b++}else if(z.isHemisphereLight){let re=e.get(z);re.skyColor.copy(z.color).multiplyScalar(J),re.groundColor.copy(z.groundColor).multiplyScalar(J),n.hemi[x]=re,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let V=n.hash;(V.directionalLength!==g||V.pointLength!==b||V.spotLength!==_||V.rectAreaLength!==v||V.hemiLength!==x||V.numDirectionalShadows!==w||V.numPointShadows!==E||V.numSpotShadows!==P||V.numSpotMaps!==D||V.numLightProbes!==U)&&(n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=b,n.hemi.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=P+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=U,V.directionalLength=g,V.pointLength=b,V.spotLength=_,V.rectAreaLength=v,V.hemiLength=x,V.numDirectionalShadows=w,V.numPointShadows=E,V.numSpotShadows=P,V.numSpotMaps=D,V.numLightProbes=U,n.version=$x++)}function u(h,d){let f=0,p=0,g=0,b=0,_=0,v=d.matrixWorldInverse;for(let x=0,w=h.length;x<w;x++){let E=h[x];if(E.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),f++}else if(E.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),g++}else if(E.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),o.identity(),a.copy(E.matrixWorld),a.premultiply(v),o.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(E.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),p++}else if(E.isHemisphereLight){let P=n.hemi[_];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(v),_++}}}return{setup:c,setupView:u,state:n}}function wd(i){let e=new Jx(i),t=[],n=[];function s(d){h.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function Kx(i){let e=new WeakMap;function t(s,a=0){let o=e.get(s),c;return o===void 0?(c=new wd(i),e.set(s,[c])):a>=o.length?(c=new wd(i),o.push(c)):c=o[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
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
}`;function eg(i,e,t){let n=new Bs,s=new ht,a=new ht,o=new It,c=new qa({depthPacking:qh}),u=new Xa,h={},d=t.maxTextureSize,f={[ci]:rn,[rn]:ci,[mn]:mn},p=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Qx,fragmentShader:jx}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let b=new Bt;b.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gt(b,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let x=this.type;this.render=function(R,U,V){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Qn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let J=x!==Kn&&this.type===Kn,ie=x===Kn&&this.type!==Kn;for(let oe=0,re=R.length;oe<re;oe++){let ne=R[oe],te=ne.shadow;if(te===void 0){it("WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let me=te.getFrameExtents();if(s.multiply(me),a.copy(te.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/me.x),s.x=a.x*me.x,te.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/me.y),s.y=a.y*me.y,te.mapSize.y=a.y)),te.map===null||J===!0||ie===!0){let Ve=this.type!==Kn?{minFilter:gn,magFilter:gn}:{};te.map!==null&&te.map.dispose(),te.map=new Xn(s.x,s.y,Ve),te.map.texture.name=ne.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let Se=te.getViewportCount();for(let Ve=0;Ve<Se;Ve++){let $e=te.getViewport(Ve);o.set(a.x*$e.x,a.y*$e.y,a.x*$e.z,a.y*$e.w),W.viewport(o),te.updateMatrices(ne,Ve),n=te.getFrustum(),P(U,V,te.camera,ne,this.type)}te.isPointLightShadow!==!0&&this.type===Kn&&w(te,V),te.needsUpdate=!1}x=this.type,v.needsUpdate=!1,i.setRenderTarget(T,S,z)};function w(R,U){let V=e.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Xn(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,V,p,_,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,V,g,_,null)}function E(R,U,V,T){let S=null,z=V.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)S=z;else if(S=V.isPointLight===!0?u:c,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let W=S.uuid,J=U.uuid,ie=h[W];ie===void 0&&(ie={},h[W]=ie);let oe=ie[J];oe===void 0&&(oe=S.clone(),ie[J]=oe,U.addEventListener("dispose",D)),S=oe}if(S.visible=U.visible,S.wireframe=U.wireframe,T===Kn?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:f[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,V.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=V}return S}function P(R,U,V,T,S){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld);let J=e.update(R),ie=R.material;if(Array.isArray(ie)){let oe=J.groups;for(let re=0,ne=oe.length;re<ne;re++){let te=oe[re],me=ie[te.materialIndex];if(me&&me.visible){let Se=E(R,me,T,S);R.onBeforeShadow(i,R,U,V,J,Se,te),i.renderBufferDirect(V,null,J,Se,R,te),R.onAfterShadow(i,R,U,V,J,Se,te)}}}else if(ie.visible){let oe=E(R,ie,T,S);R.onBeforeShadow(i,R,U,V,J,oe,null),i.renderBufferDirect(V,null,J,oe,R,null),R.onAfterShadow(i,R,U,V,J,oe,null)}}let W=R.children;for(let J=0,ie=W.length;J<ie;J++)P(W[J],U,V,T,S)}function D(R){R.target.removeEventListener("dispose",D);for(let V in h){let T=h[V],S=R.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var tg={[ro]:ao,[oo]:uo,[co]:ho,[Yi]:lo,[ao]:ro,[uo]:oo,[ho]:co,[lo]:Yi};function ng(i,e){function t(){let B=!1,Ce=new It,Te=null,Ae=new It(0,0,0,0);return{setMask:function(ge){Te!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){B=ge},setClear:function(ge,L,De,nt,Lt){Lt===!0&&(ge*=nt,L*=nt,De*=nt),Ce.set(ge,L,De,nt),Ae.equals(Ce)===!1&&(i.clearColor(ge,L,De,nt),Ae.copy(Ce))},reset:function(){B=!1,Te=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,Ce=!1,Te=null,Ae=null,ge=null;return{setReversed:function(L){if(Ce!==L){let De=e.get("EXT_clip_control");L?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Ce=L;let nt=ge;ge=null,this.setClear(nt)}},getReversed:function(){return Ce},setTest:function(L){L?ee(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(L){Te!==L&&!B&&(i.depthMask(L),Te=L)},setFunc:function(L){if(Ce&&(L=tg[L]),Ae!==L){switch(L){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=L}},setLocked:function(L){B=L},setClear:function(L){ge!==L&&(Ce&&(L=1-L),i.clearDepth(L),ge=L)},reset:function(){B=!1,Te=null,Ae=null,ge=null,Ce=!1}}}function s(){let B=!1,Ce=null,Te=null,Ae=null,ge=null,L=null,De=null,nt=null,Lt=null;return{setTest:function(Rt){B||(Rt?ee(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Rt){Ce!==Rt&&!B&&(i.stencilMask(Rt),Ce=Rt)},setFunc:function(Rt,Cn,vn){(Te!==Rt||Ae!==Cn||ge!==vn)&&(i.stencilFunc(Rt,Cn,vn),Te=Rt,Ae=Cn,ge=vn)},setOp:function(Rt,Cn,vn){(L!==Rt||De!==Cn||nt!==vn)&&(i.stencilOp(Rt,Cn,vn),L=Rt,De=Cn,nt=vn)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Lt!==Rt&&(i.clearStencil(Rt),Lt=Rt)},reset:function(){B=!1,Ce=null,Te=null,Ae=null,ge=null,L=null,De=null,nt=null,Lt=null}}}let a=new t,o=new n,c=new s,u=new WeakMap,h=new WeakMap,d={},f={},p=new WeakMap,g=[],b=null,_=!1,v=null,x=null,w=null,E=null,P=null,D=null,R=null,U=new tt(0,0,0),V=0,T=!1,S=null,z=null,W=null,J=null,ie=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ne=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(te)[1]),re=ne>=1):te.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),re=ne>=2);let me=null,Se={},Ve=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),Z=new It().fromArray(Ve),le=new It().fromArray($e);function de(B,Ce,Te,Ae){let ge=new Uint8Array(4),L=i.createTexture();i.bindTexture(B,L),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Te;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Ce+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return L}let Q={};Q[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Yi),ot(!1),Oe(Tl),ee(i.CULL_FACE),Ct(Qn);function ee(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function _e(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Le(B,Ce){return f[B]!==Ce?(i.bindFramebuffer(B,Ce),f[B]=Ce,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ce),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Me(B,Ce){let Te=g,Ae=!1;if(B){Te=p.get(Ce),Te===void 0&&(Te=[],p.set(Ce,Te));let ge=B.textures;if(Te.length!==ge.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let L=0,De=ge.length;L<De;L++)Te[L]=i.COLOR_ATTACHMENT0+L;Te.length=ge.length,Ae=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(Te)}function ye(B){return b!==B?(i.useProgram(B),b=B,!0):!1}let Et={[Ai]:i.FUNC_ADD,[_h]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};Et[yh]=i.MIN,Et[bh]=i.MAX;let rt={[Mh]:i.ZERO,[Sh]:i.ONE,[Th]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[wh]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Dh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(B,Ce,Te,Ae,ge,L,De,nt,Lt,Rt){if(B===Qn){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),B!==gh){if(B!==v||Rt!==T){if((x!==Ai||P!==Ai)&&(i.blendEquation(i.FUNC_ADD),x=Ai,P=Ai),Rt)switch(B){case li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",B);break}else switch(B){case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",B);break}w=null,E=null,D=null,R=null,U.set(0,0,0),V=0,v=B,T=Rt}return}ge=ge||Ce,L=L||Te,De=De||Ae,(Ce!==x||ge!==P)&&(i.blendEquationSeparate(Et[Ce],Et[ge]),x=Ce,P=ge),(Te!==w||Ae!==E||L!==D||De!==R)&&(i.blendFuncSeparate(rt[Te],rt[Ae],rt[L],rt[De]),w=Te,E=Ae,D=L,R=De),(nt.equals(U)===!1||Lt!==V)&&(i.blendColor(nt.r,nt.g,nt.b,Lt),U.copy(nt),V=Lt),v=B,T=!1}function O(B,Ce){B.side===mn?_e(i.CULL_FACE):ee(i.CULL_FACE);let Te=B.side===rn;Ce&&(Te=!Te),ot(Te),B.blending===li&&B.transparent===!1?Ct(Qn):Ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),a.setMask(B.colorWrite);let Ae=B.stencilWrite;c.setTest(Ae),Ae&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ke(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function Oe(B){B!==mh?(ee(i.CULL_FACE),B!==z&&(B===Tl?i.cullFace(i.BACK):B===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),z=B}function Tt(B){B!==W&&(re&&i.lineWidth(B),W=B)}function ke(B,Ce,Te){B?(ee(i.POLYGON_OFFSET_FILL),(J!==Ce||ie!==Te)&&(i.polygonOffset(Ce,Te),J=Ce,ie=Te)):_e(i.POLYGON_OFFSET_FILL)}function Dt(B){B?ee(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function qe(B){B===void 0&&(B=i.TEXTURE0+oe-1),me!==B&&(i.activeTexture(B),me=B)}function st(B,Ce,Te){Te===void 0&&(me===null?Te=i.TEXTURE0+oe-1:Te=me);let Ae=Se[Te];Ae===void 0&&(Ae={type:void 0,texture:void 0},Se[Te]=Ae),(Ae.type!==B||Ae.texture!==Ce)&&(me!==Te&&(i.activeTexture(Te),me=Te),i.bindTexture(B,Ce||Q[B]),Ae.type=B,Ae.texture=Ce)}function I(){let B=Se[me];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ae(){try{i.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function fe(){try{i.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function xe(){try{i.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function He(){try{i.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Be(){try{i.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function pe(){try{i.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ve(B){Z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function Xe(B){le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),le.copy(B))}function Ze(B,Ce){let Te=h.get(Ce);Te===void 0&&(Te=new WeakMap,h.set(Ce,Te));let Ae=Te.get(B);Ae===void 0&&(Ae=i.getUniformBlockIndex(Ce,B.name),Te.set(B,Ae))}function Re(B,Ce){let Ae=h.get(Ce).get(B);u.get(Ce)!==Ae&&(i.uniformBlockBinding(Ce,Ae,B.__bindingPointIndex),u.set(Ce,Ae))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},me=null,Se={},f={},p=new WeakMap,g=[],b=null,_=!1,v=null,x=null,w=null,E=null,P=null,D=null,R=null,U=new tt(0,0,0),V=0,T=!1,S=null,z=null,W=null,J=null,ie=null,Z.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:ee,disable:_e,bindFramebuffer:Le,drawBuffers:Me,useProgram:ye,setBlending:Ct,setMaterial:O,setFlipSided:ot,setCullFace:Oe,setLineWidth:Tt,setPolygonOffset:ke,setScissorTest:Dt,activeTexture:qe,bindTexture:st,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:$,texImage2D:Be,texImage3D:pe,updateUBOMapping:Ze,uniformBlockBinding:Re,texStorage2D:xe,texStorage3D:He,texSubImage2D:ae,texSubImage3D:fe,compressedTexSubImage2D:se,compressedTexSubImage3D:ue,scissor:ve,viewport:Xe,reset:Ke}}function ig(i,e,t,n,s,a,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,d=new WeakMap,f,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function b(I,M){return g?new OffscreenCanvas(I,M):ur("canvas")}function _(I,M,$){let ae=1,fe=st(I);if((fe.width>$||fe.height>$)&&(ae=$/Math.max(fe.width,fe.height)),ae<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let se=Math.floor(ae*fe.width),ue=Math.floor(ae*fe.height);f===void 0&&(f=b(se,ue));let xe=M?b(se,ue):f;return xe.width=se,xe.height=ue,xe.getContext("2d").drawImage(I,0,0,se,ue),it("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+se+"x"+ue+")."),xe}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function v(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,M,$,ae,fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se=M;if(M===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),M===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),M===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),M===i.RGBA){let ue=fe?cr:yt.getTransfer(ae);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=ue===Pt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function P(I,M){let $;return I?M===null||M===Li||M===Vs?$=i.DEPTH24_STENCIL8:M===zn?$=i.DEPTH32F_STENCIL8:M===ks&&($=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===Vs?$=i.DEPTH_COMPONENT24:M===zn?$=i.DEPTH_COMPONENT32F:M===ks&&($=i.DEPTH_COMPONENT16),$}function D(I,M){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function R(I){let M=I.target;M.removeEventListener("dispose",R),V(M),M.isVideoTexture&&d.delete(M)}function U(I){let M=I.target;M.removeEventListener("dispose",U),S(M)}function V(I){let M=n.get(I);if(M.__webglInit===void 0)return;let $=I.source,ae=p.get($);if(ae){let fe=ae[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&T(I),Object.keys(ae).length===0&&p.delete($)}n.remove(I)}function T(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let $=I.source,ae=p.get($);delete ae[M.__cacheKey],o.memory.textures--}function S(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let fe=0;fe<M.__webglFramebuffer[ae].length;fe++)i.deleteFramebuffer(M.__webglFramebuffer[ae][fe]);else i.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ae]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=I.textures;for(let ae=0,fe=$.length;ae<fe;ae++){let se=n.get($[ae]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove($[ae])}n.remove(I)}let z=0;function W(){z=0}function J(){let I=z;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function ie(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function oe(I,M){let $=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let ae=I.image;if(ae===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,I,M);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function re(I,M){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){Q($,I,M);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function ne(I,M){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){Q($,I,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function te(I,M){let $=n.get(I);if(I.version>0&&$.__version!==I.version){ee($,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}let me={[Ia]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Se={[gn]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Ve={[Yh]:i.NEVER,[jh]:i.ALWAYS,[$h]:i.LESS,[Ol]:i.LEQUAL,[Zh]:i.EQUAL,[Qh]:i.GEQUAL,[Jh]:i.GREATER,[Kh]:i.NOTEQUAL};function $e(I,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===xo||M.magFilter===Nr||M.magFilter===Pi||M.minFilter===An||M.minFilter===xo||M.minFilter===Nr||M.minFilter===Pi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,me[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,me[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,me[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Se[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Se[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==Nr&&M.minFilter!==Pi||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Z(I,M){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",R));let ae=M.source,fe=p.get(ae);fe===void 0&&(fe={},p.set(ae,fe));let se=ie(M);if(se!==I.__cacheKey){fe[se]===void 0&&(fe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),fe[se].usedTimes++;let ue=fe[I.__cacheKey];ue!==void 0&&(fe[I.__cacheKey].usedTimes--,ue.usedTimes===0&&T(M)),I.__cacheKey=se,I.__webglTexture=fe[se].texture}return $}function le(I,M,$){return Math.floor(Math.floor(I/$)/M)}function de(I,M,$,ae){let se=I.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,$,ae,M.data);else{se.sort((pe,ve)=>pe.start-ve.start);let ue=0;for(let pe=1;pe<se.length;pe++){let ve=se[ue],Xe=se[pe],Ze=ve.start+ve.count,Re=le(Xe.start,M.width,4),Ke=le(ve.start,M.width,4);Xe.start<=Ze+1&&Re===Ke&&le(Xe.start+Xe.count-1,M.width,4)===Re?ve.count=Math.max(ve.count,Xe.start+Xe.count-ve.start):(++ue,se[ue]=Xe)}se.length=ue+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),He=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let pe=0,ve=se.length;pe<ve;pe++){let Xe=se[pe],Ze=Math.floor(Xe.start/4),Re=Math.ceil(Xe.count/4),Ke=Ze%M.width,B=Math.floor(Ze/M.width),Ce=Re,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ke,B,Ce,Te,$,ae,M.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Q(I,M,$){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);let fe=Z(I,M),se=M.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+$);let ue=n.get(se);if(se.version!==ue.__version||fe===!0){t.activeTexture(i.TEXTURE0+$);let xe=yt.getPrimaries(yt.workingColorSpace),He=M.colorSpace===fi?null:yt.getPrimaries(M.colorSpace),Be=M.colorSpace===fi||xe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let pe=_(M.image,!1,s.maxTextureSize);pe=qe(M,pe);let ve=a.convert(M.format,M.colorSpace),Xe=a.convert(M.type),Ze=E(M.internalFormat,ve,Xe,M.colorSpace,M.isVideoTexture);$e(ae,M);let Re,Ke=M.mipmaps,B=M.isVideoTexture!==!0,Ce=ue.__version===void 0||fe===!0,Te=se.dataReady,Ae=D(M,pe);if(M.isDepthTexture)Ze=P(M.format===Gs,M.type),Ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ze,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ze,pe.width,pe.height,0,ve,Xe,null));else if(M.isDataTexture)if(Ke.length>0){B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ae,Ze,Ke[0].width,Ke[0].height);for(let ge=0,L=Ke.length;ge<L;ge++)Re=Ke[ge],B?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,ve,Xe,Re.data):t.texImage2D(i.TEXTURE_2D,ge,Ze,Re.width,Re.height,0,ve,Xe,Re.data);M.generateMipmaps=!1}else B?(Ce&&t.texStorage2D(i.TEXTURE_2D,Ae,Ze,pe.width,pe.height),Te&&de(M,pe,ve,Xe)):t.texImage2D(i.TEXTURE_2D,0,Ze,pe.width,pe.height,0,ve,Xe,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ze,Ke[0].width,Ke[0].height,pe.depth);for(let ge=0,L=Ke.length;ge<L;ge++)if(Re=Ke[ge],M.format!==Pn)if(ve!==null)if(B){if(Te)if(M.layerUpdates.size>0){let De=ql(Re.width,Re.height,M.format,M.type);for(let nt of M.layerUpdates){let Lt=Re.data.subarray(nt*De/Re.data.BYTES_PER_ELEMENT,(nt+1)*De/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,nt,Re.width,Re.height,1,ve,Lt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,pe.depth,ve,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ze,Re.width,Re.height,pe.depth,0,Re.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,pe.depth,ve,Xe,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ze,Re.width,Re.height,pe.depth,0,ve,Xe,Re.data)}else{B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ae,Ze,Ke[0].width,Ke[0].height);for(let ge=0,L=Ke.length;ge<L;ge++)Re=Ke[ge],M.format!==Pn?ve!==null?B?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,ve,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ze,Re.width,Re.height,0,Re.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,ve,Xe,Re.data):t.texImage2D(i.TEXTURE_2D,ge,Ze,Re.width,Re.height,0,ve,Xe,Re.data)}else if(M.isDataArrayTexture)if(B){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ze,pe.width,pe.height,pe.depth),Te)if(M.layerUpdates.size>0){let ge=ql(pe.width,pe.height,M.format,M.type);for(let L of M.layerUpdates){let De=pe.data.subarray(L*ge/pe.data.BYTES_PER_ELEMENT,(L+1)*ge/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,L,pe.width,pe.height,1,ve,Xe,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,Xe,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,pe.width,pe.height,pe.depth,0,ve,Xe,pe.data);else if(M.isData3DTexture)B?(Ce&&t.texStorage3D(i.TEXTURE_3D,Ae,Ze,pe.width,pe.height,pe.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,Xe,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,pe.width,pe.height,pe.depth,0,ve,Xe,pe.data);else if(M.isFramebufferTexture){if(Ce)if(B)t.texStorage2D(i.TEXTURE_2D,Ae,Ze,pe.width,pe.height);else{let ge=pe.width,L=pe.height;for(let De=0;De<Ae;De++)t.texImage2D(i.TEXTURE_2D,De,Ze,ge,L,0,ve,Xe,null),ge>>=1,L>>=1}}else if(Ke.length>0){if(B&&Ce){let ge=st(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ze,ge.width,ge.height)}for(let ge=0,L=Ke.length;ge<L;ge++)Re=Ke[ge],B?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ve,Xe,Re):t.texImage2D(i.TEXTURE_2D,ge,Ze,ve,Xe,Re);M.generateMipmaps=!1}else if(B){if(Ce){let ge=st(pe);t.texStorage2D(i.TEXTURE_2D,Ae,Ze,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Xe,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ze,ve,Xe,pe);v(M)&&x(ae),ue.__version=se.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ee(I,M,$){if(M.image.length!==6)return;let ae=Z(I,M),fe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let se=n.get(fe);if(fe.version!==se.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);let ue=yt.getPrimaries(yt.workingColorSpace),xe=M.colorSpace===fi?null:yt.getPrimaries(M.colorSpace),He=M.colorSpace===fi||ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Be=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let L=0;L<6;L++)!Be&&!pe?ve[L]=_(M.image[L],!0,s.maxCubemapSize):ve[L]=pe?M.image[L].image:M.image[L],ve[L]=qe(M,ve[L]);let Xe=ve[0],Ze=a.convert(M.format,M.colorSpace),Re=a.convert(M.type),Ke=E(M.internalFormat,Ze,Re,M.colorSpace),B=M.isVideoTexture!==!0,Ce=se.__version===void 0||ae===!0,Te=fe.dataReady,Ae=D(M,Xe);$e(i.TEXTURE_CUBE_MAP,M);let ge;if(Be){B&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ke,Xe.width,Xe.height);for(let L=0;L<6;L++){ge=ve[L].mipmaps;for(let De=0;De<ge.length;De++){let nt=ge[De];M.format!==Pn?Ze!==null?B?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De,0,0,nt.width,nt.height,Ze,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De,Ke,nt.width,nt.height,0,nt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De,0,0,nt.width,nt.height,Ze,Re,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De,Ke,nt.width,nt.height,0,Ze,Re,nt.data)}}}else{if(ge=M.mipmaps,B&&Ce){ge.length>0&&Ae++;let L=st(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ke,L.width,L.height)}for(let L=0;L<6;L++)if(pe){B?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,ve[L].width,ve[L].height,Ze,Re,ve[L].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ke,ve[L].width,ve[L].height,0,Ze,Re,ve[L].data);for(let De=0;De<ge.length;De++){let Lt=ge[De].image[L].image;B?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De+1,0,0,Lt.width,Lt.height,Ze,Re,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De+1,Ke,Lt.width,Lt.height,0,Ze,Re,Lt.data)}}else{B?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Ze,Re,ve[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ke,Ze,Re,ve[L]);for(let De=0;De<ge.length;De++){let nt=ge[De];B?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De+1,0,0,Ze,Re,nt.image[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,De+1,Ke,Ze,Re,nt.image[L])}}}v(M)&&x(i.TEXTURE_CUBE_MAP),se.__version=fe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function _e(I,M,$,ae,fe,se){let ue=a.convert($.format,$.colorSpace),xe=a.convert($.type),He=E($.internalFormat,ue,xe,$.colorSpace),Be=n.get(M),pe=n.get($);if(pe.__renderTarget=M,!Be.__hasExternalTextures){let ve=Math.max(1,M.width>>se),Xe=Math.max(1,M.height>>se);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,se,He,ve,Xe,M.depth,0,ue,xe,null):t.texImage2D(fe,se,He,ve,Xe,0,ue,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ke(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,fe,pe.__webglTexture,0,Tt(M)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,fe,pe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(I,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ae=M.depthTexture,fe=ae&&ae.isDepthTexture?ae.type:null,se=P(M.stencilBuffer,fe),ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Tt(M);ke(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,se,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,I)}else{let ae=M.textures;for(let fe=0;fe<ae.length;fe++){let se=ae[fe],ue=a.convert(se.format,se.colorSpace),xe=a.convert(se.type),He=E(se.internalFormat,ue,xe,se.colorSpace),Be=Tt(M);$&&ke(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,He,M.width,M.height):ke(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,He,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,He,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(M.depthTexture);ae.__renderTarget=M,(!ae.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),oe(M.depthTexture,0);let fe=ae.__webglTexture,se=Tt(M);if(M.depthTexture.format===Ps)ke(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(M.depthTexture.format===Gs)ke(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ye(I){let M=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",fe)};ae.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=ae}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ae=I.texture.mipmaps;ae&&ae.length>0?Me(M.__webglFramebuffer[0],I):Me(M.__webglFramebuffer,I)}else if($){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),Le(M.__webglDepthbuffer[ae],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,se)}}else{let ae=I.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Le(M.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,M,$){let ae=n.get(I);M!==void 0&&_e(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ye(I)}function rt(I){let M=I.texture,$=n.get(I),ae=n.get(M);I.addEventListener("dispose",U);let fe=I.textures,se=I.isWebGLCubeRenderTarget===!0,ue=fe.length>1;if(ue||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let He=0;He<M.mipmaps.length;He++)$.__webglFramebuffer[xe][He]=i.createFramebuffer()}else $.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)$.__webglFramebuffer[xe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ue)for(let xe=0,He=fe.length;xe<He;xe++){let Be=n.get(fe[xe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ke(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){let He=fe[xe];$.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Be=a.convert(He.format,He.colorSpace),pe=a.convert(He.type),ve=E(He.internalFormat,Be,pe,He.colorSpace,I.isXRRenderTarget===!0),Xe=Tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,ve,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Le($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),$e(i.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let He=0;He<M.mipmaps.length;He++)_e($.__webglFramebuffer[xe][He],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He);else _e($.__webglFramebuffer[xe],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);v(M)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let xe=0,He=fe.length;xe<He;xe++){let Be=fe[xe],pe=n.get(Be),ve=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,pe.__webglTexture),$e(ve,Be),_e($.__webglFramebuffer,I,Be,i.COLOR_ATTACHMENT0+xe,ve,0),v(Be)&&x(ve)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ae.__webglTexture),$e(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let He=0;He<M.mipmaps.length;He++)_e($.__webglFramebuffer[He],I,M,i.COLOR_ATTACHMENT0,xe,He);else _e($.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,xe,0);v(M)&&x(xe),t.unbindTexture()}I.depthBuffer&&ye(I)}function Ct(I){let M=I.textures;for(let $=0,ae=M.length;$<ae;$++){let fe=M[$];if(v(fe)){let se=w(I),ue=n.get(fe).__webglTexture;t.bindTexture(se,ue),x(se),t.unbindTexture()}}}let O=[],ot=[];function Oe(I){if(I.samples>0){if(ke(I)===!1){let M=I.textures,$=I.width,ae=I.height,fe=i.COLOR_BUFFER_BIT,se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(I),xe=M.length>1;if(xe)for(let Be=0;Be<M.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let He=I.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Be=0;Be<M.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Be]);let pe=n.get(M[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,$,ae,0,0,$,ae,fe,i.NEAREST),u===!0&&(O.length=0,ot.length=0,O.push(i.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(O.push(se),ot.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Be=0;Be<M.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Be]);let pe=n.get(M[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&u){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Tt(I){return Math.min(s.maxSamples,I.samples)}function ke(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(I){let M=o.render.frame;d.get(I)!==M&&(d.set(I,M),I.update())}function qe(I,M){let $=I.colorSpace,ae=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==$i&&$!==fi&&(yt.getTransfer($)===Pt?(ae!==Pn||fe!==Bn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",$)),M}function st(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.setTexture2D=oe,this.setTexture2DArray=re,this.setTexture3D=ne,this.setTextureCube=te,this.rebindTextures=Et,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ke}function sg(i,e){function t(n,s=fi){let a,o=yt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===Pn)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Mo)return i.RG;if(n===So)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(o===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ur)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ur)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===wo||n===Eo||n===Co)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ao)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Io||n===Po)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ro||n===Io)return o===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Po)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===qo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Lo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===$o)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Xo)return o===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===Ko||n===Qo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends ui{constructor(e,t){super();let n=this,s=null,a=1,o=null,c="local-floor",u=1,h=null,d=null,f=null,p=null,g=null,b=null,_=typeof XRWebGLBinding!="undefined",v=new iu,x={},w=t.getContextAttributes(),E=null,P=null,D=[],R=[],U=new ht,V=null,T=new sn;T.viewport=new It;let S=new sn;S.viewport=new It;let z=[T,S],W=new io,J=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=D[Q];return ee===void 0&&(ee=new Fs,D[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=D[Q];return ee===void 0&&(ee=new Fs,D[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=D[Q];return ee===void 0&&(ee=new Fs,D[Q]=ee),ee.getHandSpace()};function oe(Q){let ee=R.indexOf(Q.inputSource);if(ee===-1)return;let _e=D[ee];_e!==void 0&&(_e.update(Q.inputSource,Q.frame,h||o),_e.dispatchEvent({type:Q.type,data:Q.inputSource}))}function re(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",ne);for(let Q=0;Q<D.length;Q++){let ee=R[Q];ee!==null&&(R[Q]=null,D[Q].disconnect(ee))}J=null,ie=null,v.reset();for(let Q in x)delete x[Q];e.setRenderTarget(E),g=null,p=null,f=null,s=null,P=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",re),s.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(U),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,Me=null;w.depth&&(Me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=w.stencil?Gs:Ps,Le=w.stencil?Vs:Li);let ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),P=new Xn(p.textureWidth,p.textureHeight,{format:Pn,type:Bn,depthTexture:new Sr(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let _e={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new Xn(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(c),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ne(Q){for(let ee=0;ee<Q.removed.length;ee++){let _e=Q.removed[ee],Le=R.indexOf(_e);Le>=0&&(R[Le]=null,D[Le].disconnect(_e))}for(let ee=0;ee<Q.added.length;ee++){let _e=Q.added[ee],Le=R.indexOf(_e);if(Le===-1){for(let ye=0;ye<D.length;ye++)if(ye>=R.length){R.push(_e),Le=ye;break}else if(R[ye]===null){R[ye]=_e,Le=ye;break}if(Le===-1)break}let Me=D[Le];Me&&Me.connect(_e)}}let te=new H,me=new H;function Se(Q,ee,_e){te.setFromMatrixPosition(ee.matrixWorld),me.setFromMatrixPosition(_e.matrixWorld);let Le=te.distanceTo(me),Me=ee.projectionMatrix.elements,ye=_e.projectionMatrix.elements,Et=Me[14]/(Me[10]-1),rt=Me[14]/(Me[10]+1),Ct=(Me[9]+1)/Me[5],O=(Me[9]-1)/Me[5],ot=(Me[8]-1)/Me[0],Oe=(ye[8]+1)/ye[0],Tt=Et*ot,ke=Et*Oe,Dt=Le/(-ot+Oe),qe=Dt*-ot;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qe),Q.translateZ(Dt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Me[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let st=Et+Dt,I=rt+Dt,M=Tt-qe,$=ke+(Le-qe),ae=Ct*rt/I*st,fe=O*rt/I*st;Q.projectionMatrix.makePerspective(M,$,ae,fe,st,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ve(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ee=Q.near,_e=Q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),W.near=S.near=T.near=ee,W.far=S.far=T.far=_e,(J!==W.near||ie!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),J=W.near,ie=W.far),W.layers.mask=Q.layers.mask|6,T.layers.mask=W.layers.mask&3,S.layers.mask=W.layers.mask&5;let Le=Q.parent,Me=W.cameras;Ve(W,Le);for(let ye=0;ye<Me.length;ye++)Ve(Me[ye],Le);Me.length===2?Se(W,T,S):W.projectionMatrix.copy(T.projectionMatrix),$e(Q,W,Le)};function $e(Q,ee,_e){_e===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(_e.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Da*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(p===null&&g===null))return u},this.setFoveation=function(Q){u=Q,p!==null&&(p.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(Q){return x[Q]};let Z=null;function le(Q,ee){if(d=ee.getViewerPose(h||o),b=ee,d!==null){let _e=d.views;g!==null&&(e.setRenderTargetFramebuffer(P,g.framebuffer),e.setRenderTarget(P));let Le=!1;_e.length!==W.cameras.length&&(W.cameras.length=0,Le=!0);for(let rt=0;rt<_e.length;rt++){let Ct=_e[rt],O=null;if(g!==null)O=g.getViewport(Ct);else{let Oe=f.getViewSubImage(p,Ct);O=Oe.viewport,rt===0&&(e.setRenderTargetTextures(P,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(P))}let ot=z[rt];ot===void 0&&(ot=new sn,ot.layers.enable(rt),ot.viewport=new It,z[rt]=ot),ot.matrix.fromArray(Ct.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ct.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(O.x,O.y,O.width,O.height),rt===0&&(W.matrix.copy(ot.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Le===!0&&W.cameras.push(ot)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let rt=f.getDepthInformation(_e[0]);rt&&rt.isValid&&rt.texture&&v.init(rt,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let rt=0;rt<_e.length;rt++){let Ct=_e[rt].camera;if(Ct){let O=x[Ct];O||(O=new Tr,x[Ct]=O);let ot=f.getCameraImage(Ct);O.sourceTexture=ot}}}}for(let _e=0;_e<D.length;_e++){let Le=R[_e],Me=D[_e];Le!==null&&Me!==void 0&&Me.update(Le,ee,h||o)}Z&&Z(Q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),b=null}let de=new Ed;de.setAnimationLoop(le),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}},os=new On,og=new St;function cg(i,e){function t(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function n(v,x){x.color.getRGB(v.fogColor.value,Vl(i)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,w,E,P){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(v,x):x.isMeshToonMaterial?(a(v,x),f(v,x)):x.isMeshPhongMaterial?(a(v,x),d(v,x)):x.isMeshStandardMaterial?(a(v,x),p(v,x),x.isMeshPhysicalMaterial&&g(v,x,P)):x.isMeshMatcapMaterial?(a(v,x),b(v,x)):x.isMeshDepthMaterial?a(v,x):x.isMeshDistanceMaterial?(a(v,x),_(v,x)):x.isMeshNormalMaterial?a(v,x):x.isLineBasicMaterial?(o(v,x),x.isLineDashedMaterial&&c(v,x)):x.isPointsMaterial?u(v,x,w,E):x.isSpriteMaterial?h(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,t(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===rn&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,t(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===rn&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,t(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,t(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let w=e.get(x),E=w.envMap,P=w.envMapRotation;E&&(v.envMap.value=E,os.copy(P),os.x*=-1,os.y*=-1,os.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),v.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(os)),v.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,v.aoMapTransform))}function o(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform))}function c(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function u(v,x,w,E){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*w,v.scale.value=E*.5,x.map&&(v.map.value=x.map,t(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function h(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function d(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function f(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function p(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function g(v,x,w){v.ior.value=x.ior,x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,v.specularIntensityMapTransform))}function b(v,x){x.matcap&&(v.matcap.value=x.matcap)}function _(v,x){let w=e.get(x).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,e,t,n){let s={},a={},o=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(w,E){let P=E.program;n.uniformBlockBinding(w,P)}function h(w,E){let P=s[w.id];P===void 0&&(b(w),P=d(w),s[w.id]=P,w.addEventListener("dispose",v));let D=E.program;n.updateUBOMapping(w,D);let R=e.render.frame;a[w.id]!==R&&(p(w),a[w.id]=R)}function d(w){let E=f();w.__bindingPointIndex=E;let P=i.createBuffer(),D=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,P),P}function f(){for(let w=0;w<c;w++)if(o.indexOf(w)===-1)return o.push(w),w;return xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let E=s[w.id],P=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,U=P.length;R<U;R++){let V=Array.isArray(P[R])?P[R]:[P[R]];for(let T=0,S=V.length;T<S;T++){let z=V[T];if(g(z,R,T,D)===!0){let W=z.__offset,J=Array.isArray(z.value)?z.value:[z.value],ie=0;for(let oe=0;oe<J.length;oe++){let re=J[oe],ne=_(re);typeof re=="number"||typeof re=="boolean"?(z.__data[0]=re,i.bufferSubData(i.UNIFORM_BUFFER,W+ie,z.__data)):re.isMatrix3?(z.__data[0]=re.elements[0],z.__data[1]=re.elements[1],z.__data[2]=re.elements[2],z.__data[3]=0,z.__data[4]=re.elements[3],z.__data[5]=re.elements[4],z.__data[6]=re.elements[5],z.__data[7]=0,z.__data[8]=re.elements[6],z.__data[9]=re.elements[7],z.__data[10]=re.elements[8],z.__data[11]=0):(re.toArray(z.__data,ie),ie+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(w,E,P,D){let R=w.value,U=E+"_"+P;if(D[U]===void 0)return typeof R=="number"||typeof R=="boolean"?D[U]=R:D[U]=R.clone(),!0;{let V=D[U];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return D[U]=R,!0}else if(V.equals(R)===!1)return V.copy(R),!0}return!1}function b(w){let E=w.uniforms,P=0,D=16;for(let U=0,V=E.length;U<V;U++){let T=Array.isArray(E[U])?E[U]:[E[U]];for(let S=0,z=T.length;S<z;S++){let W=T[S],J=Array.isArray(W.value)?W.value:[W.value];for(let ie=0,oe=J.length;ie<oe;ie++){let re=J[ie],ne=_(re),te=P%D,me=te%ne.boundary,Se=te+me;P+=me,Se!==0&&D-Se<ne.storage&&(P+=D-Se),W.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=P,P+=ne.storage}}}let R=P%D;return R>0&&(P+=D-R),w.__size=P,w.__cache={},this}function _(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):it("WebGLRenderer: Unsupported uniform value type.",w),E}function v(w){let E=w.target;E.removeEventListener("dispose",v);let P=o.indexOf(E.__bindingPointIndex);o.splice(P,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},a={}}return{bind:u,update:h,dispose:x}}var ug=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),pi=null;function hg(){return pi===null&&(pi=new _r(ug,32,32,Mo,ss),pi.minFilter=An,pi.magFilter=An,pi.wrapS=qn,pi.wrapT=qn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var tc=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=new Set([To,So,bo]),_=new Set([Bn,Li,ks,Vs,_o,vo]),v=new Uint32Array(4),x=new Int32Array(4),w=null,E=null,P=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1;this._outputColorSpace=nn;let V=0,T=0,S=null,z=-1,W=null,J=new It,ie=new It,oe=null,re=new tt(0),ne=0,te=t.width,me=t.height,Se=1,Ve=null,$e=null,Z=new It(0,0,te,me),le=new It(0,0,te,me),de=!1,Q=new Bs,ee=!1,_e=!1,Le=new St,Me=new H,ye=new It,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Ct(){return S===null?Se:1}let O=n;function ot(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",De,!1),O===null){let q="webgl2";if(O=ot(q,A),O===null)throw ot(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let Oe,Tt,ke,Dt,qe,st,I,M,$,ae,fe,se,ue,xe,He,Be,pe,ve,Xe,Ze,Re,Ke,B,Ce;function Te(){Oe=new Em(O),Oe.init(),Ke=new sg(O,Oe),Tt=new _m(O,Oe,e,Ke),ke=new ng(O,Oe),Tt.reversedDepthBuffer&&p&&ke.buffers.depth.setReversed(!0),Dt=new Im(O),qe=new Hx,st=new ig(O,Oe,ke,qe,Tt,Ke,Dt),I=new ym(R),M=new wm(R),$=new Nf(O),B=new xm(O,$),ae=new Cm(O,$,Dt,B),fe=new Lm(O,ae,$,Dt),Xe=new Pm(O,Tt,st),Be=new vm(qe),se=new Gx(R,I,M,Oe,Tt,B,Be),ue=new cg(R,qe),xe=new qx,He=new Kx(Oe),ve=new mm(R,I,M,ke,fe,g,u),pe=new eg(R,fe,Tt),Ce=new lg(O,Dt,Tt,ke),Ze=new gm(O,Oe,Dt),Re=new Rm(O,Oe,Dt),Dt.programs=se.programs,R.capabilities=Tt,R.extensions=Oe,R.properties=qe,R.renderLists=xe,R.shadowMap=pe,R.state=ke,R.info=Dt}Te();let Ae=new su(R,O);this.xr=Ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(te,me,!1))},this.getSize=function(A){return A.set(te,me)},this.setSize=function(A,q,K=!0){if(Ae.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}te=A,me=q,t.width=Math.floor(A*Se),t.height=Math.floor(q*Se),K===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(te*Se,me*Se).floor()},this.setDrawingBufferSize=function(A,q,K){te=A,me=q,Se=K,t.width=Math.floor(A*K),t.height=Math.floor(q*K),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,q,K,j){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,q,K,j),ke.viewport(J.copy(Z).multiplyScalar(Se).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,q,K,j){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,q,K,j),ke.scissor(ie.copy(le).multiplyScalar(Se).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){ke.setScissorTest(de=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,K=!0){let j=0;if(A){let X=!1;if(S!==null){let be=S.texture.format;X=b.has(be)}if(X){let be=S.texture.type,Pe=_.has(be),ze=ve.getClearColor(),Ne=ve.getClearAlpha(),Qe=ze.r,et=ze.g,Ge=ze.b;Pe?(v[0]=Qe,v[1]=et,v[2]=Ge,v[3]=Ne,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=Qe,x[1]=et,x[2]=Ge,x[3]=Ne,O.clearBufferiv(O.COLOR,0,x))}else j|=O.COLOR_BUFFER_BIT}q&&(j|=O.DEPTH_BUFFER_BIT),K&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ve.dispose(),xe.dispose(),He.dispose(),qe.dispose(),I.dispose(),M.dispose(),fe.dispose(),B.dispose(),Ce.dispose(),se.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ni),Ae.removeEventListener("sessionend",kn),Ln.stop()};function ge(A){A.preventDefault(),kl("WebGLRenderer: Context Lost."),U=!0}function L(){kl("WebGLRenderer: Context Restored."),U=!1;let A=Dt.autoReset,q=pe.enabled,K=pe.autoUpdate,j=pe.needsUpdate,X=pe.type;Te(),Dt.autoReset=A,pe.enabled=q,pe.autoUpdate=K,pe.needsUpdate=j,pe.type=X}function De(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let q=A.target;q.removeEventListener("dispose",nt),Lt(q)}function Lt(A){Rt(A),qe.remove(A)}function Rt(A){let q=qe.get(A).programs;q!==void 0&&(q.forEach(function(K){se.releaseProgram(K)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,K,j,X,be){q===null&&(q=Et);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,ze=ac(A,q,K,j,X);ke.setMaterial(j,Pe);let Ne=K.index,Qe=1;if(j.wireframe===!0){if(Ne=ae.getWireframeAttribute(K),Ne===void 0)return;Qe=2}let et=K.drawRange,Ge=K.attributes.position,ut=et.start*Qe,At=(et.start+et.count)*Qe;be!==null&&(ut=Math.max(ut,be.start*Qe),At=Math.min(At,(be.start+be.count)*Qe)),Ne!==null?(ut=Math.max(ut,0),At=Math.min(At,Ne.count)):Ge!=null&&(ut=Math.max(ut,0),At=Math.min(At,Ge.count));let Nt=At-ut;if(Nt<0||Nt===1/0)return;B.setup(X,j,ze,K,Ne);let bt,wt=Ze;if(Ne!==null&&(bt=$.get(Ne),wt=Re,wt.setIndex(bt)),X.isMesh)j.wireframe===!0?(ke.setLineWidth(j.wireframeLinewidth*Ct()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(X.isLine){let Ye=j.linewidth;Ye===void 0&&(Ye=1),ke.setLineWidth(Ye*Ct()),X.isLineSegments?wt.setMode(O.LINES):X.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else X.isPoints?wt.setMode(O.POINTS):X.isSprite&&wt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ds("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,Ut=X._multiDrawCounts,_t=X._multiDrawCount,kt=Ne?$.get(Ne).bytesPerElement:1,Gn=qe.get(j).currentProgram.getUniforms();for(let Kt=0;Kt<_t;Kt++)Gn.setValue(O,"_gl_DrawID",Kt),wt.render(Ye[Kt]/kt,Ut[Kt])}else if(X.isInstancedMesh)wt.renderInstances(ut,Nt,X.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ut=Math.min(K.instanceCount,Ye);wt.renderInstances(ut,Nt,Ut)}else wt.render(ut,Nt)};function Cn(A,q,K){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,hs(A,q,K),A.side=ci,A.needsUpdate=!0,hs(A,q,K),A.side=mn):hs(A,q,K)}this.compile=function(A,q,K=null){K===null&&(K=A),E=He.get(K),E.init(q),D.push(E),K.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();let j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let ze=be[Pe];Cn(ze,K,X),j.add(ze)}else Cn(be,K,X),j.add(be)}),E=D.pop(),j},this.compileAsync=function(A,q,K=null){let j=this.compile(A,q,K);return new Promise(X=>{function be(){if(j.forEach(function(Pe){qe.get(Pe).currentProgram.isReady()&&j.delete(Pe)}),j.size===0){X(A);return}setTimeout(be,10)}Oe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let vn=null;function rc(A){vn&&vn(A)}function Ni(){Ln.stop()}function kn(){Ln.start()}let Ln=new Ed;Ln.setAnimationLoop(rc),typeof self!="undefined"&&Ln.setContext(self),this.setAnimationLoop=function(A){vn=A,Ae.setAnimationLoop(A),A===null?Ln.stop():Ln.start()},Ae.addEventListener("sessionstart",Ni),Ae.addEventListener("sessionend",kn),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(q),q=Ae.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,q,S),E=He.get(A,D.length),E.init(q),D.push(E),Le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(Le,Fn,q.reversedDepth),_e=this.localClippingEnabled,ee=Be.init(this.clippingPlanes,_e),w=xe.get(A,P.length),w.init(),P.push(w),Ae.enabled===!0&&Ae.isPresenting===!0){let be=R.xr.getDepthSensingMesh();be!==null&&ls(be,q,-1/0,R.sortObjects)}ls(A,q,0,R.sortObjects),w.finish(),R.sortObjects===!0&&w.sort(Ve,$e),rt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,rt&&ve.addToRenderList(w,A),this.info.render.frame++,ee===!0&&Be.beginShadows();let K=E.state.shadowsArray;pe.render(K,A,q),ee===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=w.opaque,X=w.transmissive;if(E.setupLights(),q.isArrayCamera){let be=q.cameras;if(X.length>0)for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Ne=be[Pe];us(j,X,A,Ne)}rt&&ve.render(A);for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Ne=be[Pe];yn(w,A,Ne,Ne.viewport)}}else X.length>0&&us(j,X,A,q),rt&&ve.render(A),yn(w,A,q);S!==null&&T===0&&(st.updateMultisampleRenderTarget(S),st.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(R,A,q),B.resetDefaultState(),z=-1,W=null,D.pop(),D.length>0?(E=D[D.length-1],ee===!0&&Be.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,P.pop(),P.length>0?w=P[P.length-1]:w=null};function ls(A,q,K,j){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){j&&ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);let Pe=fe.update(A),ze=A.material;ze.visible&&w.push(A,Pe,ze,K,ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Q.intersectsObject(A))){let Pe=fe.update(A),ze=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ye.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ye.copy(Pe.boundingSphere.center)),ye.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(ze)){let Ne=Pe.groups;for(let Qe=0,et=Ne.length;Qe<et;Qe++){let Ge=Ne[Qe],ut=ze[Ge.materialIndex];ut&&ut.visible&&w.push(A,Pe,ut,K,ye.z,Ge)}}else ze.visible&&w.push(A,Pe,ze,K,ye.z,null)}}let be=A.children;for(let Pe=0,ze=be.length;Pe<ze;Pe++)ls(be[Pe],q,K,j)}function yn(A,q,K,j){let{opaque:X,transmissive:be,transparent:Pe}=A;E.setupLightsView(K),ee===!0&&Be.setGlobalState(R.clippingPlanes,K),j&&ke.viewport(J.copy(j)),X.length>0&&Ui(X,q,K),be.length>0&&Ui(be,q,K),Pe.length>0&&Ui(Pe,q,K),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function us(A,q,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;E.state.transmissionRenderTarget[j.id]===void 0&&(E.state.transmissionRenderTarget[j.id]=new Xn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?ss:Bn,minFilter:Pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let be=E.state.transmissionRenderTarget[j.id],Pe=j.viewport||J;be.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let ze=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(re),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),rt&&ve.render(K);let et=R.toneMapping;R.toneMapping=di;let Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),ee===!0&&Be.setGlobalState(R.clippingPlanes,j),Ui(A,K,j),st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let At=0,Nt=q.length;At<Nt;At++){let bt=q[At],{object:wt,geometry:Ye,material:Ut,group:_t}=bt;if(Ut.side===mn&&wt.layers.test(j.layers)){let kt=Ut.side;Ut.side=rn,Ut.needsUpdate=!0,Gr(wt,K,j,Ye,Ut,_t),Ut.side=kt,Ut.needsUpdate=!0,ut=!0}}ut===!0&&(st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be))}R.setRenderTarget(ze,Ne,Qe),R.setClearColor(re,ne),Ge!==void 0&&(j.viewport=Ge),R.toneMapping=et}function Ui(A,q,K){let j=q.isScene===!0?q.overrideMaterial:null;for(let X=0,be=A.length;X<be;X++){let Pe=A[X],{object:ze,geometry:Ne,group:Qe}=Pe,et=Pe.material;et.allowOverride===!0&&j!==null&&(et=j),ze.layers.test(K.layers)&&Gr(ze,q,K,Ne,et,Qe)}}function Gr(A,q,K,j,X,be){A.onBeforeRender(R,q,K,j,X,be),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,q,K,j,A,be),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=rn,X.needsUpdate=!0,R.renderBufferDirect(K,q,j,X,A,be),X.side=ci,X.needsUpdate=!0,R.renderBufferDirect(K,q,j,X,A,be),X.side=mn):R.renderBufferDirect(K,q,j,X,A,be),A.onAfterRender(R,q,K,j,X,be)}function hs(A,q,K){q.isScene!==!0&&(q=Et);let j=qe.get(A),X=E.state.lights,be=E.state.shadowsArray,Pe=X.state.version,ze=se.getParameters(A,X.state,be,q,K),Ne=se.getProgramCacheKey(ze),Qe=j.programs;j.environment=A.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(A.isMeshStandardMaterial?M:I).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",nt),Qe=new Map,j.programs=Qe);let et=Qe.get(Ne);if(et!==void 0){if(j.currentProgram===et&&j.lightsStateVersion===Pe)return Wr(A,ze),et}else ze.uniforms=se.getUniforms(A),A.onBeforeCompile(ze,R),et=se.acquireProgram(ze,Ne),Qe.set(Ne,et),j.uniforms=ze.uniforms;let Ge=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=Be.uniform),Wr(A,ze),j.needsLights=Vn(A),j.lightsStateVersion=Pe,j.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=et,j.uniformsList=null,et}function Hr(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Wr(A,q){let K=qe.get(A);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}function ac(A,q,K,j,X){q.isScene!==!0&&(q=Et),st.resetTextureUnits();let be=q.fog,Pe=j.isMeshStandardMaterial?q.environment:null,ze=S===null?R.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:$i,Ne=(j.isMeshStandardMaterial?M:I).get(j.envMap||Pe),Qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,At=!!K.morphAttributes.color,Nt=di;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=bt!==void 0?bt.length:0,Ye=qe.get(j),Ut=E.state.lights;if(ee===!0&&(_e===!0||A!==W)){let Zt=A===W&&j.id===z;Be.setState(j,A,Zt)}let _t=!1;j.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ut.state.version||Ye.outputColorSpace!==ze||X.isBatchedMesh&&Ye.batching===!1||!X.isBatchedMesh&&Ye.batching===!0||X.isBatchedMesh&&Ye.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ye.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ye.instancing===!1||!X.isInstancedMesh&&Ye.instancing===!0||X.isSkinnedMesh&&Ye.skinning===!1||!X.isSkinnedMesh&&Ye.skinning===!0||X.isInstancedMesh&&Ye.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ye.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ye.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ye.instancingMorph===!1&&X.morphTexture!==null||Ye.envMap!==Ne||j.fog===!0&&Ye.fog!==be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Be.numPlanes||Ye.numIntersection!==Be.numIntersection)||Ye.vertexAlphas!==Qe||Ye.vertexTangents!==et||Ye.morphTargets!==Ge||Ye.morphNormals!==ut||Ye.morphColors!==At||Ye.toneMapping!==Nt||Ye.morphTargetsCount!==wt)&&(_t=!0):(_t=!0,Ye.__version=j.version);let kt=Ye.currentProgram;_t===!0&&(kt=hs(j,q,X));let Gn=!1,Kt=!1,mi=!1,Ft=kt.getUniforms(),Qt=Ye.uniforms;if(ke.useProgram(kt.program)&&(Gn=!0,Kt=!0,mi=!0),j.id!==z&&(z=j.id,Kt=!0),Gn||W!==A){ke.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ft.setValue(O,"projectionMatrix",A.projectionMatrix),Ft.setValue(O,"viewMatrix",A.matrixWorldInverse);let Vt=Ft.map.cameraPosition;Vt!==void 0&&Vt.setValue(O,Me.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&Ft.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Kt=!0,mi=!0)}if(X.isSkinnedMesh){Ft.setOptional(O,X,"bindMatrix"),Ft.setOptional(O,X,"bindMatrixInverse");let Zt=X.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ft.setValue(O,"boneTexture",Zt.boneTexture,st))}X.isBatchedMesh&&(Ft.setOptional(O,X,"batchingTexture"),Ft.setValue(O,"batchingTexture",X._matricesTexture,st),Ft.setOptional(O,X,"batchingIdTexture"),Ft.setValue(O,"batchingIdTexture",X._indirectTexture,st),Ft.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ft.setValue(O,"batchingColorTexture",X._colorsTexture,st));let an=K.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Xe.update(X,K,kt),(Kt||Ye.receiveShadow!==X.receiveShadow)&&(Ye.receiveShadow=X.receiveShadow,Ft.setValue(O,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Qt.envMap.value=Ne,Qt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Qt.envMapIntensity.value=q.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=hg()),Kt&&(Ft.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&$s(Qt,mi),be&&j.fog===!0&&ue.refreshFogUniforms(Qt,be),ue.refreshMaterialUniforms(Qt,j,Se,me,E.state.transmissionRenderTarget[A.id]),Ws.upload(O,Hr(Ye),Qt,st)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ws.upload(O,Hr(Ye),Qt,st),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(O,"center",X.center),Ft.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ft.setValue(O,"normalMatrix",X.normalMatrix),Ft.setValue(O,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Zt=j.uniformsGroups;for(let Vt=0,dn=Zt.length;Vt<dn;Vt++){let bn=Zt[Vt];Ce.update(bn,kt),Ce.bind(bn,kt)}}return kt}function $s(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Vn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,q,K){let j=qe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=q,qe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let K=qe.get(A);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0};let We=O.createFramebuffer();this.setRenderTarget=function(A,q=0,K=0){S=A,V=q,T=K;let j=!0,X=null,be=!1,Pe=!1;if(A){let Ne=qe.get(A);if(Ne.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Ne.__webglFramebuffer===void 0)st.setupRenderTarget(A);else if(Ne.__hasExternalTextures)st.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(Ne.__boundDepthTexture!==Ge){if(Ge!==null&&qe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(A)}}let Qe=A.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Pe=!0);let et=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[q])?X=et[q][K]:X=et[q],be=!0):A.samples>0&&st.useMultisampledRTT(A)===!1?X=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?X=et[K]:X=et,J.copy(A.viewport),ie.copy(A.scissor),oe=A.scissorTest}else J.copy(Z).multiplyScalar(Se).floor(),ie.copy(le).multiplyScalar(Se).floor(),oe=de;if(K!==0&&(X=We),ke.bindFramebuffer(O.FRAMEBUFFER,X)&&j&&ke.drawBuffers(A,X),ke.viewport(J),ke.scissor(ie),ke.setScissorTest(oe),be){let Ne=qe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,K)}else if(Pe){let Ne=q;for(let Qe=0;Qe<A.textures.length;Qe++){let et=qe.get(A.textures[Qe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Qe,et.__webglTexture,K,Ne)}}else if(A!==null&&K!==0){let Ne=qe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,K)}z=-1},this.readRenderTargetPixels=function(A,q,K,j,X,be,Pe,ze=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne){ke.bindFramebuffer(O.FRAMEBUFFER,Ne);try{let Qe=A.textures[ze],et=Qe.format,Ge=Qe.type;if(!Tt.textureFormatReadable(et)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ge)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-j&&K>=0&&K<=A.height-X&&(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(q,K,j,X,Ke.convert(et),Ke.convert(Ge),be))}finally{let Qe=S!==null?qe.get(S).__webglFramebuffer:null;ke.bindFramebuffer(O.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,q,K,j,X,be,Pe,ze=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne)if(q>=0&&q<=A.width-j&&K>=0&&K<=A.height-X){ke.bindFramebuffer(O.FRAMEBUFFER,Ne);let Qe=A.textures[ze],et=Qe.format,Ge=Qe.type;if(!Tt.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(q,K,j,X,Ke.convert(et),Ke.convert(Ge),0);let At=S!==null?qe.get(S).__webglFramebuffer:null;ke.bindFramebuffer(O.FRAMEBUFFER,At);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await td(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.deleteBuffer(ut),O.deleteSync(Nt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,K=0){let j=Math.pow(2,-K),X=Math.floor(A.image.width*j),be=Math.floor(A.image.height*j),Pe=q!==null?q.x:0,ze=q!==null?q.y:0;st.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Pe,ze,X,be),ke.unbindTexture()};let qr=O.createFramebuffer(),ds=O.createFramebuffer();this.copyTextureToTexture=function(A,q,K=null,j=null,X=0,be=null){be===null&&(X!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=X,X=0):be=0);let Pe,ze,Ne,Qe,et,Ge,ut,At,Nt,bt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(K!==null)Pe=K.max.x-K.min.x,ze=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,Qe=K.min.x,et=K.min.y,Ge=K.isBox3?K.min.z:0;else{let an=Math.pow(2,-X);Pe=Math.floor(bt.width*an),ze=Math.floor(bt.height*an),A.isDataArrayTexture?Ne=bt.depth:A.isData3DTexture?Ne=Math.floor(bt.depth*an):Ne=1,Qe=0,et=0,Ge=0}j!==null?(ut=j.x,At=j.y,Nt=j.z):(ut=0,At=0,Nt=0);let wt=Ke.convert(q.format),Ye=Ke.convert(q.type),Ut;q.isData3DTexture?(st.setTexture3D(q,0),Ut=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(st.setTexture2DArray(q,0),Ut=O.TEXTURE_2D_ARRAY):(st.setTexture2D(q,0),Ut=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let _t=O.getParameter(O.UNPACK_ROW_LENGTH),kt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=O.getParameter(O.UNPACK_SKIP_PIXELS),Kt=O.getParameter(O.UNPACK_SKIP_ROWS),mi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qe),O.pixelStorei(O.UNPACK_SKIP_ROWS,et),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ge);let Ft=A.isDataArrayTexture||A.isData3DTexture,Qt=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let an=qe.get(A),Zt=qe.get(q),Vt=qe.get(an.__renderTarget),dn=qe.get(Zt.__renderTarget);ke.bindFramebuffer(O.READ_FRAMEBUFFER,Vt.__webglFramebuffer),ke.bindFramebuffer(O.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let bn=0;bn<Ne;bn++)Ft&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,X,Ge+bn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(q).__webglTexture,be,Nt+bn)),O.blitFramebuffer(Qe,et,Pe,ze,ut,At,Pe,ze,O.DEPTH_BUFFER_BIT,O.NEAREST);ke.bindFramebuffer(O.READ_FRAMEBUFFER,null),ke.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||qe.has(A)){let an=qe.get(A),Zt=qe.get(q);ke.bindFramebuffer(O.READ_FRAMEBUFFER,qr),ke.bindFramebuffer(O.DRAW_FRAMEBUFFER,ds);for(let Vt=0;Vt<Ne;Vt++)Ft?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,X,Ge+Vt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,X),Qt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,be,Nt+Vt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,be),X!==0?O.blitFramebuffer(Qe,et,Pe,ze,ut,At,Pe,ze,O.COLOR_BUFFER_BIT,O.NEAREST):Qt?O.copyTexSubImage3D(Ut,be,ut,At,Nt+Vt,Qe,et,Pe,ze):O.copyTexSubImage2D(Ut,be,ut,At,Qe,et,Pe,ze);ke.bindFramebuffer(O.READ_FRAMEBUFFER,null),ke.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qt?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ut,be,ut,At,Nt,Pe,ze,Ne,wt,Ye,bt.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,be,ut,At,Nt,Pe,ze,Ne,wt,bt.data):O.texSubImage3D(Ut,be,ut,At,Nt,Pe,ze,Ne,wt,Ye,bt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,ut,At,Pe,ze,wt,Ye,bt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,ut,At,bt.width,bt.height,wt,bt.data):O.texSubImage2D(O.TEXTURE_2D,be,ut,At,Pe,ze,wt,Ye,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,_t),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,mi),be===0&&q.generateMipmaps&&O.generateMipmap(Ut),ke.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&st.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?st.setTextureCube(A,0):A.isData3DTexture?st.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?st.setTexture2DArray(A,0):st.setTexture2D(A,0),ke.unbindTexture()},this.resetState=function(){V=0,T=0,S=null,ke.reset(),B.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Ld=typeof document=="undefined"?"/":document.documentElement.getAttribute("data-base")||"/",mt=[{id:"allerta",t:"Allerta meteo",p:[-13,16],y:12,cam:[17,-.25,1.2],i:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona.",si:["Controlla il colore della tua zona quando è previsto maltempo.","Segui gli avvisi del Comune.","Fissa o porta in casa vasi e oggetti che il vento può far cadere."],no:["Non pensare che verde significhi rischio zero: un temporale improvviso è sempre possibile.","Non aspettare l’ultimo momento per organizzarti."],l:["allerte-meteo/","Guarda l’allerta di oggi"],v:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona. Verde, giallo, arancione, rosso. Controlla la tua zona, e segui gli avvisi del Comune."},{id:"casa",t:"Il kit di emergenza",p:[7,21],y:10,cam:[13.5,.12,1.2],on:"Apri lo zaino",off:"Richiudi lo zaino",i:"Prepara uno zaino pronto da prendere e tienilo vicino all’uscita. Accordati prima con la tua famiglia.",si:["Metti nello zaino acqua, cibo a lunga conservazione, torcia, radio a pile e medicine.","Aggiungi le copie dei documenti e i numeri importanti scritti su carta.","Scegli con la famiglia due punti di ritrovo: uno vicino a casa e uno più lontano.","Impara dove si chiudono gas, acqua e luce.","Controlla lo zaino almeno due volte l’anno."],no:["Non riempire troppo lo zaino: devi riuscire a portarlo.","Non dimenticare le necessità di bambini, anziani, persone con disabilità e animali."],l:["rischi-prevenzione/kit-emergenza/","Prepara il tuo kit"],v:"Prepara uno zaino, e tienilo vicino all’uscita. Dentro metti acqua, cibo, torcia, radio, medicine e copie dei documenti. E decidi con la tua famiglia dove ritrovarvi."},{id:"temporale",t:"Temporali e vento",p:[-33,10],y:9,cam:[27,-.6,1.34],on:"Fai arrivare il temporale",off:"Fai tornare il sereno",i:"Se senti un tuono, anche lontano, il temporale è già vicino. Cerca subito un riparo.",si:["Entra in un edificio. Se non ce ne sono, ripara in auto con i finestrini chiusi.","Se sei in acqua, esci e allontanati dalla riva.","Aspetta 30 minuti dopo l’ultimo tuono prima di uscire.","Con vento forte stai lontano da alberi, impalcature e cartelloni."],no:["Non ripararti sotto un albero isolato.","Non restare vicino a recinzioni e strutture metalliche.","In casa non usare apparecchi collegati alla corrente."],l:["rischi-prevenzione/temporali-intensi/","Approfondisci temporali e fulmini"],v:"Se senti un tuono, il temporale è già vicino. Entra in un edificio, oppure in auto con i finestrini chiusi. Mai sotto un albero isolato. E aspetta trenta minuti dall’ultimo tuono."},{id:"alluvione",t:"Alluvione",p:[32,9],y:8,cam:[23,-.12,1.02],range:"Alza il livello dell’acqua",i:"L’acqua sale in fretta. Sottopassi, garage e cantine sono i primi ad allagarsi.",si:["Sali ai piani superiori senza usare l’ascensore.","Chiudi il gas e disattiva l’impianto elettrico, solo se puoi farlo in sicurezza.","All’aperto raggiungi un punto più alto, lontano da pendii e scarpate.","Dopo, aspetta le indicazioni delle autorità prima di rientrare."],no:["Non scendere in cantina o in garage per salvare l’auto o altri beni.","Non entrare in un sottopasso allagato, a piedi o in auto.","Non camminare nell’acqua: anche pochi centimetri possono farti cadere.","Non fermarti su ponti e argini."],l:["rischi-prevenzione/rischio-idrogeologico/","Approfondisci il rischio idrogeologico"],v:"L’acqua sale in fretta. Vai ai piani alti, senza ascensore. Non scendere mai in cantina o in garage, e non entrare in un sottopasso allagato. Bastano pochi centimetri d’acqua per farti cadere."},{id:"frana",t:"Frana",p:[26,-24],y:15,cam:[27,.15,1.12],on:"Fai scendere la frana",off:"Ricomincia",i:"Dopo piogge intense un pendio può cedere. Crepe nel terreno e muri che si inclinano sono segnali da non ignorare.",si:["Allontanati subito, di lato rispetto alla frana, verso un punto più alto e stabile.","Se non riesci a scappare, rannicchiati e proteggi la testa.","Se sei in strada, segnala il pericolo alle altre auto.","Segnala al Comune crepe, muri inclinati e piccole frane."],no:["Non fermarti sotto pali e tralicci.","Non avvicinarti al bordo della frana.","Non tornare nella zona: il terreno può muoversi ancora."],l:["comunicazioni/2026-11-12-frane-video-3d/","Guarda il video in 3D sulle frane"],v:"Dopo piogge intense, un pendio può franare. Allontanati in fretta verso un punto più alto e stabile. E non tornare indietro: il terreno può muoversi ancora."},{id:"terremoto",t:"Terremoto",p:[17,-7],y:14,cam:[19,.12,1.2],on:"Avvia la scossa",off:"Ferma la scossa",i:"Durante la scossa resta dove sei e riparati. Non correre fuori.",si:["Riparati sotto un tavolo resistente, sotto una trave o nel vano di una porta in un muro portante.","All’aperto allontanati da edifici, alberi, lampioni e linee elettriche.","Dopo la scossa metti le scarpe, chiudi gas, acqua e luce ed esci con prudenza.","Raggiungi l’area di attesa più vicina."],no:["Non precipitarti verso le scale e non usare l’ascensore.","Non restare al centro della stanza o vicino a mobili alti.","Non occupare telefono e strade: servono ai soccorsi."],l:["rischi-prevenzione/rischio-sismico/","Approfondisci il rischio sismico"],v:"Durante la scossa, resta dove sei e riparati sotto un tavolo resistente, o vicino a un muro portante. Non usare l’ascensore. Dopo la scossa esci con prudenza e raggiungi l’area di attesa."},{id:"incendio",t:"Incendio di bosco",p:[-34,-15],y:15,cam:[27,-.5,1.16],on:"Cambia la direzione del vento",off:"Cambia ancora il vento",i:"Il fuoco segue il vento e può cambiare direzione in pochi minuti. Quasi sempre lo provoca l’uomo.",si:["Se vedi fumo o fiamme chiama subito il 112 e spiega dove sei.","Cerca una via di fuga sicura, come una strada o un corso d’acqua.","Allontanati dalla direzione in cui il vento spinge il fumo.","Lascia libere le strade per i mezzi di soccorso."],no:["Non gettare mozziconi o fiammiferi accesi.","Non parcheggiare con la marmitta sull’erba secca.","Non accendere fuochi quando c’è vento.","Non fermarti a guardare l’incendio."],l:["rischi-prevenzione/rischio-incendio/","Approfondisci il rischio incendio"],v:"Il fuoco segue il vento, e può cambiare direzione in pochi minuti. Se vedi fumo, chiama subito l’uno uno due. Poi cerca una via di fuga sicura, come una strada o un corso d’acqua."},{id:"neve",t:"Neve e ghiaccio",p:[0,-27],y:16,cam:[21,-.1,1.12],on:"Fai passare lo spazzaneve",off:"Fai nevicare di nuovo",i:"Spostati solo se serve e lascia libera la strada ai mezzi che la puliscono.",si:["Tieni pronti pala, sale e catene o pneumatici invernali.","Se devi guidare, vai piano, usa il freno motore e tieni la distanza.","Togli la neve davanti all’ingresso.","Fai attenzione alle lastre di neve che cadono dai tetti."],no:["Non buttare in strada la neve che togli.","Non usare moto, bici e monopattini.","Non intralciare i mezzi spazzaneve."],l:["conoscere/catalogo-dei-rischi/rischio-neve-gelo/","Approfondisci neve e gelo"],v:"Con la neve e con il ghiaccio, spostati solo se serve. In auto vai piano, usa il freno motore e tieni la distanza. E lascia passare i mezzi spazzaneve."},{id:"112",h:"chiamata-112",t:"Chiama il 112",p:[2,40],y:8,cam:[19,.1,1.14],on:"Fai arrivare i soccorsi",off:"Ricomincia",i:"Il 112 è il numero unico per le emergenze. È gratuito e funziona anche senza credito.",si:["Spiega dove sei: comune, via, numero civico o un punto riconoscibile.","Racconta che cosa è successo e quante persone sono coinvolte.","Rispondi con calma alle domande.","Di’ come ti chiami e lascia il tuo numero di telefono."],no:["Non chiudere la chiamata prima che te lo dica l’operatore.","Non chiamare il 112 per chiedere informazioni sul meteo o sulla viabilità.","Non dare per scontato che abbia già chiamato qualcun altro."],l:["/numeri-utili/","Salva i numeri utili"],v:"Per ogni emergenza, chiama l’uno uno due. È gratuito. Spiega dove sei, che cosa è successo e quante persone sono coinvolte. Poi rispondi alle domande, e non chiudere finché non te lo dicono."},{id:"attesa",h:"area-di-attesa",t:"Area di attesa",p:[22,33],y:8,cam:[17,.3,1.1],on:"Raggiungi l’area di attesa",off:"Ricomincia",i:"È un luogo sicuro all’aperto dove ritrovarsi subito dopo un terremoto o un’evacuazione. Qui ricevi le prime informazioni.",si:["Scopri oggi qual è l’area più vicina a casa, alla scuola e al lavoro.","Vai a piedi, se puoi.","Fatti registrare e segui le indicazioni di chi gestisce l’area.","Cerca le aree di attesa nel piano di protezione civile del tuo Comune."],no:["Non usare l’auto se non è necessario: le strade servono ai soccorsi.","Non tornare in casa finché le autorità non lo permettono."],l:["aree-attesa/","Un esempio: le aree di attesa di Genzano di Roma"],v:"L’area di attesa è un luogo sicuro all’aperto, dove ritrovarsi subito dopo un terremoto o un’evacuazione. Scopri oggi qual è la più vicina a casa tua, e raggiungila a piedi."},{id:"coc",t:"Centro operativo comunale",p:[0,0],y:17,cam:[20,.05,.8],on:"Apri il tetto del municipio",off:"Richiudi il tetto",i:"Nelle emergenze il Comune apre il Centro operativo comunale (COC). Da qui il sindaco coordina soccorsi e assistenza.",si:["Segui le comunicazioni ufficiali del Comune.","Segnala al Comune chi ha bisogno di assistenza, come persone sole o con disabilità.","Leggi il piano di protezione civile del tuo Comune prima che serva."],no:["Non diffondere notizie che non arrivano da fonti ufficiali.","Non chiamare il 112 per avere informazioni: serve a chi è in pericolo."],l:["piano-emergenza/","Un esempio: il piano di emergenza di Genzano di Roma"],v:"Nelle emergenze, il Comune apre il Centro operativo comunale. Da qui il sindaco coordina soccorsi e assistenza. Segui solo le comunicazioni ufficiali."},{id:"ricovero",h:"area-di-ricovero",t:"Area di ricovero",p:[-18,34],y:8,cam:[21,-.2,1.02],on:"Monta le tende",off:"Smonta le tende",i:"Qui trova un alloggio temporaneo chi non può tornare a casa. I volontari montano tende e servizi e assistono le persone.",si:["Fatti registrare all’arrivo.","Mostra la scheda con medicine, allergie e altri bisogni a chi ti accoglie.","Porta con te lo zaino di emergenza.","Se vuoi aiutare, diventa volontario: la formazione si fa prima dell’emergenza."],no:["Non andare nelle zone colpite di tua iniziativa: puoi intralciare i soccorsi.","Non confonderla con l’area di attesa, dove si va subito dopo l’evento."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Chi non può tornare a casa, trova qui un alloggio temporaneo. I volontari montano le tende e assistono le persone. Vuoi dare una mano? Diventa volontario."}];mt.push({id:"calore",t:"Ondata di calore",p:[-47,27],y:11,cam:[17,-.45,1.16],tg:[-47,5.9,27],on:"Alza la temperatura",off:"Rinfresca l’aria",i:"Il caldo intenso può mettere in pericolo la salute, soprattutto di anziani, bambini piccoli e persone malate.",si:["Bevi acqua anche se non hai sete.","Stai al fresco o all’ombra dalle 11 alle 18.","Abbassa le tapparelle quando il sole batte sulle finestre.","Chiama o visita i vicini anziani e chi vive da solo.","Controlla il bollettino sul caldo del Ministero della Salute."],no:["Non lasciare mai persone o animali in un’auto parcheggiata al sole.","Non fare sforzi nelle ore più calde.","Non bere alcolici."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#colpo-calore","Guarda che cosa fare per un colpo di calore"],v:"Con il caldo intenso, bevi acqua anche se non hai sete. Stai al fresco dalle undici alle diciotto. E chiama i vicini anziani, o chi vive da solo. Mai lasciare qualcuno in un’auto al sole."},{id:"siccita",t:"Siccità e crisi idrica",p:[-54,-5],y:10,cam:[20,-.75,1.05],tg:[-53,4.2,-5],on:"Abbassa il livello del bacino",off:"Riempi il bacino",i:"Quando manca la pioggia l’acqua può essere razionata. Ogni litro risparmiato conta.",si:["Rispetta le ordinanze del Comune sull’uso dell’acqua.","Fai docce brevi e chiudi il rubinetto mentre ti lavi i denti.","Usa lavatrice e lavastoviglie solo a pieno carico.","Ripara le perdite in casa e segnala al gestore quelle in strada.","Controlla che i vicini fragili abbiano acqua."],no:["Non bere da pozzi, sorgenti o fontanili non controllati.","Non usare acqua potabile per lavare auto e cortili.","Non accumulare scorte eccessive."],l:["rischi-prevenzione/siccita/","Approfondisci siccità e crisi idrica"],v:"Quando manca la pioggia, ogni litro conta. Rispetta le ordinanze del Comune, fai docce brevi e ripara le perdite. E non bere da pozzi o sorgenti non controllati."},{id:"incendio-casa",t:"Incendio in casa",p:[18,51],y:12,cam:[16.5,.14,1.24],tg:[17.6,6.6,50],on:"Chiudi la porta",off:"Riapri la porta",i:"Il fumo è più pericoloso delle fiamme. Una porta chiusa rallenta il fuoco e ti fa guadagnare tempo.",si:["Esci subito e chiudi le porte dietro di te.","Usa le scale e chiama il 112 quando sei al sicuro.","Se c’è fumo abbassati: vicino al pavimento si respira meglio.","Se non puoi uscire, chiudi la porta, metti panni bagnati nelle fessure e fatti vedere dalla finestra."],no:["Non usare l’ascensore.","Non aprire una porta calda: dall’altra parte c’è il fuoco.","Non rientrare per recuperare oggetti.","Non gettare acqua sull’olio che brucia.","Non usare acqua su apparecchi elettrici in tensione."],l:["comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/","Approfondisci gli incendi in casa"],v:"In casa, il fumo è più pericoloso delle fiamme. Esci, chiudi le porte dietro di te e usa le scale. Se non puoi uscire, chiudi la porta e metti panni bagnati nelle fessure."},{id:"gas",h:"fuga-di-gas",t:"Gas e monossido",p:[51,19],y:9,cam:[11.5,.05,1.4],tg:[50.8,5,18],on:"Apri porta e finestra",off:"Richiudi tutto",i:"Il gas di casa ha un odore forte. Il monossido di carbonio invece non si vede e non si sente: per questo è più insidioso.",si:["Se senti odore di gas apri porte e finestre. Chiudi il rubinetto solo se lo raggiungi subito.","Esci e chiama il 112 da fuori.","Fai controllare ogni anno caldaia, stufe e canna fumaria da un tecnico.","Se più persone in casa hanno mal di testa, nausea o vertigini, aprite le finestre, uscite tutti e chiamate il 112 da fuori."],no:["Non accendere luci, fiamme o apparecchi elettrici e non usare il telefono in casa.","Non usare bracieri, barbecue o generatori al chiuso.","Non tappare le prese d’aria."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/#monossido","Guarda che cosa fare con il monossido di carbonio"],v:"Se senti odore di gas, apri porte e finestre, esci e chiama l’uno uno due da fuori. Non accendere luci o fiamme. Attenzione anche al monossido: non ha odore. Fai controllare la caldaia da un tecnico."},{id:"blackout",t:"Blackout",p:[40,41],y:10,cam:[17,-.05,1.16],tg:[40,5.4,40.6],on:"Togli la corrente",off:"Riporta la corrente",i:"Di solito la corrente torna presto. Con una torcia e una radio a pile puoi aspettare in sicurezza.",si:["Usa la torcia, non le candele.","Stacca gli elettrodomestici e lascia accesa una sola lampada, per capire quando torna la corrente.","Tieni chiusi frigorifero e congelatore.","Quando torna la corrente, riaccendi gli apparecchi uno alla volta."],no:["Non usare generatori, barbecue o fornelli da campeggio al chiuso.","Non usare l’ascensore.","Non chiamare il 112 se non c’è un pericolo reale."],l:["rischi-prevenzione/blackout/","Approfondisci il blackout"],v:"Se manca la corrente, usa la torcia e non le candele. Stacca gli elettrodomestici, e tieni chiusi frigorifero e congelatore. Mai accendere un generatore al chiuso."},{id:"scuola",t:"Emergenza a scuola",p:[-2,53],y:12,cam:[20,.1,1.08],tg:[-1.5,5.2,53],on:"Avvia l’evacuazione",off:"Ricomincia",i:"Ogni scuola ha un piano di emergenza e un punto di raccolta. Le prove servono a sapere già cosa fare.",si:["Ascolta l’insegnante e segui il percorso indicato.","Con il terremoto riparati sotto il banco ed esci solo quando te lo dicono.","Raggiungi il punto di raccolta con la tua classe.","Avvisa subito se manca un compagno o se qualcuno sta male."],no:["Non correre e non usare l’ascensore.","Non tornare indietro per zaino o telefono.","Non diffondere voci o messaggi non verificati."],l:["/bambini-e-scuole/","Guarda i giochi e i materiali della Misericordia per le scuole"],v:"A scuola, ascolta l’insegnante e segui il percorso indicato. Non correre, e non tornare indietro per lo zaino. Raggiungi il punto di raccolta con la tua classe."},{id:"sostanze",h:"sostanze-pericolose",t:"Sostanze pericolose",p:[55,-17],y:11,cam:[21,.3,1.08],tg:[54,4.8,-18],on:"Fai uscire la nube",off:"Ferma la perdita",i:"Un incidente a uno stabilimento o a un’autocisterna può liberare sostanze tossiche. La regola è: entra, chiudi, ascolta.",si:["Entra nell’edificio più vicino.","Chiudi porte e finestre e spegni ventilazione e condizionatori.","Sigilla le fessure con nastro o panni umidi. Se l’edificio ha più piani, sali ai piani alti: di solito le nubi tossiche pesano più dell’aria. Se le autorità dicono altro, segui le loro istruzioni.","Ascolta radio e canali ufficiali e aspetta il cessato allarme. Se le autorità ordinano di evacuare, esci e segui le istruzioni."],no:["Non attraversare la nube, a piedi o in auto.","Non avvicinarti per curiosità o per fare video.","Non andare a prendere i bambini a scuola durante l’allarme: la scuola applica il proprio piano."],l:["rischi-prevenzione/rischio-industriale/","Approfondisci l’incidente chimico-industriale"],v:"Se c’è una nube tossica, ricorda tre parole: entra, chiudi, ascolta. Entra nell’edificio più vicino, chiudi porte e finestre, e ascolta i canali ufficiali. Non attraversare mai la nube."},{id:"animali",t:"Animali in emergenza",p:[-37,42],y:10,cam:[17,-.3,1.12],tg:[-37,5,42],on:"Metti in salvo gli animali",off:"Ricomincia",i:"Anche gli animali fanno parte del piano familiare. Prepara prima tutto quello che serve a loro.",si:["Prepara cibo, acqua, ciotola, medicine, guinzaglio e trasportino.","Tieni con te il libretto sanitario e una foto recente.","Controlla che il microchip sia registrato con i tuoi dati attuali.","Scrivi nel piano familiare il numero del veterinario.","Con il caldo garantisci sempre acqua e ombra."],no:["Non lasciare mai un animale in auto al sole.","Non portare il cane sull’asfalto rovente.","Non metterti in pericolo per recuperarlo: avvisa i soccorritori."],l:["formazione/kit-calamita-animali/","Prepara il kit per gli animali"],v:"Anche gli animali fanno parte del piano familiare. Prepara cibo, acqua, guinzaglio, trasportino e libretto sanitario. E non metterti in pericolo per recuperarli: avvisa i soccorritori."},{id:"it-alert",t:"IT-alert",p:[48,-1],y:12,cam:[16,.05,1.24],tg:[48,6.6,-1],on:"Fai arrivare il messaggio",off:"Ricomincia",i:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza app.",si:["Leggi tutto il messaggio: dice che cosa succede e che cosa fare.","Avvisa familiari e vicini che potrebbero non averlo ricevuto.","Segui radio, televisione e canali ufficiali.","Se il messaggio inizia con TEST, non devi fare nulla."],no:["Non chiamare il 112 per chiedere informazioni sul messaggio.","Non dare dati o denaro a chi scrive a nome di IT-alert: è una truffa.","Non aspettarti un IT-alert per terremoti, incendi o allerte meteo: per questi non è attivo."],l:["comunicazioni/2026-06-11-it-alert-come-funziona-reagire/","Scopri come funziona IT-alert"],v:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza installare nulla. Leggilo tutto, segui le indicazioni e avvisa chi ti sta vicino."},{id:"defibrillatore",t:"Arresto cardiaco",p:[-20,52],y:9,cam:[10.5,.25,1.05],tg:[-19.7,4.4,51.9],on:"Porta il defibrillatore",off:"Ricomincia",i:"Se una persona non risponde e non respira normalmente, il cuore può essersi fermato. I primi minuti sono decisivi e tutti possono aiutare.",si:["Se non risponde, chiama subito il 112 e metti il vivavoce. Intanto controlla se respira.","Se non respira normalmente comincia il massaggio cardiaco: mani al centro del torace, da 100 a 120 compressioni al minuto, profonde 5-6 centimetri in un adulto.","Manda qualcuno a prendere il defibrillatore (DAE), accendilo e segui la voce.","Continua fino all’arrivo dei soccorsi."],no:["Non perdere tempo aspettando l’ambulanza senza fare nulla.","Non toccare la persona quando il defibrillatore analizza il ritmo o dà la scarica."],l:["https://www.misericordia-ariccia.it/dossier/primo-soccorso/","Guarda che cosa fare con i nostri video"],v:"Se una persona non risponde, chiama subito l’uno uno due. Se non respira normalmente, comincia il massaggio cardiaco, forte e veloce al centro del torace. E manda qualcuno a prendere il defibrillatore."},{id:"dispersi",t:"Persona dispersa",p:[-48,-27],y:14,cam:[18,-.35,1.12],tg:[-48,9.4,-27],on:"Fai partire la ricerca",off:"Ricomincia",i:"Perdersi in un bosco può capitare a tutti. Prima si avvisano i soccorsi, prima iniziano le ricerche.",si:["Se ti perdi fermati, mantieni la calma e chiama il 112.","Descrivi che cosa vedi e da dove sei partito.","Torna sui tuoi passi solo se riconosci la strada ed è sicura.","Prima di partire di’ a qualcuno dove vai e quando torni."],no:["Non andare avanti alla cieca.","Non andare nel bosco da solo o senza telefono carico.","Non aspettare ore prima di segnalare una persona scomparsa."],l:["comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/","Leggi come non perdersi nei boschi"],v:"Se ti perdi nel bosco, fermati e mantieni la calma. Chiama l’uno uno due, e descrivi che cosa vedi. Prima di partire, di’ sempre a qualcuno dove vai e quando torni."},{id:"sede",h:"sala-radio",t:"Volontari della Misericordia",p:[-25,-38],y:15,cam:[21,.1,1.05],tg:[-25,8.6,-38],on:"Attiva la squadra",off:"Ricomincia",i:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi e aiutano le famiglie in difficoltà.",si:["In emergenza chiama il 112: è la centrale a mandare i soccorsi.","Per prenotare un trasporto o l’assistenza a un evento chiama la Misericordia di Ariccia: 348 4068657.","Se vuoi aiutare, puoi cominciare dai 16 anni: la formazione si fa insieme."],no:["Non chiamare la sede per chiedere un soccorso urgente.","Non partire da solo verso le zone colpite.","Non intralciare i mezzi di soccorso."],l:["/diventa-volontario/","Diventa volontario della Misericordia di Ariccia"],v:"Dalla sede partono i mezzi per chi deve curarsi. I volontari assistono anche agli eventi, e aiutano le famiglie in difficoltà. In emergenza chiama sempre l’uno uno due. Vuoi aiutare? Diventa volontario."});var fg={allerta:[["Se organizzi un evento all’aperto",["Controlla il bollettino il giorno prima e la mattina stessa.","Segui le ordinanze del Comune: può rinviare o annullare l’evento."]],["Se abiti in un seminterrato",["Con allerta per pioggia non dormire e non restare ai piani interrati."]]],casa:[["Se hai bambini piccoli",["Aggiungi pannolini, latte e un oggetto che li tranquillizzi.","Insegna loro nome, indirizzo e un numero da chiamare."]],["Se prendi medicine o usi apparecchi medici",["Metti nello zaino le medicine per alcuni giorni e la lista delle terapie.","Prepara una batteria di riserva per gli apparecchi."]],["In auto",["Tieni acqua, torcia, coperta termica, giubbotto ad alta visibilità e caricatore."]]],temporale:[["In montagna",["Scendi di quota ed evita creste e vette.","Tieni i piedi uniti, non sdraiarti e stai lontano dalle altre persone."]],["In campeggio",["Ripara in un edificio in muratura o in auto.","In tenda non toccare le pareti e isolati dal terreno."]],["In casa",["Usa il cellulare, non il telefono fisso.","Evita di usare l’acqua e stai lontano da porte e finestre."]],["In auto con vento forte",["Vai piano e fai attenzione all’uscita di gallerie e viadotti."]]],alluvione:[["In auto",["Non entrare in sottopassi e strade allagate.","Se l’acqua ti blocca e puoi uscire senza entrare nella corrente, lascia l’auto e raggiungi un punto più alto.","Se la corrente è forte, resta dentro e chiama il 112."]],["Al piano terra o in un seminterrato",["Sali subito ai piani superiori.","Aiuta anziani e persone con disabilità."]],["Durante l’allerta",["Proteggi i locali al piano strada, solo se non corri pericoli.","Non rischiare per mettere al sicuro l’auto."]],["Quando l’acqua si ritira",["Non bere dal rubinetto finché è vietato.","Butta i cibi toccati dall’acqua.","Non passare sulle strade allagate: possono nascondere buche e tombini aperti."]]],frana:[["In auto",["Fermati prima della frana e avvisa chi arriva.","Resta lontano dai detriti e chiama il 112."]],["Se la frana ha colpito una casa",["Se qualcuno è rimasto intrappolato, chiama il 112 e non entrare nell’area.","Se senti odore di gas non entrare e chiama il 112."]]],terremoto:[["A scuola o al lavoro",["Riparati sotto il banco o la scrivania.","Alla fine della scossa segui il piano di evacuazione."]],["All’aperto",["Allontanati da edifici, alberi, lampioni e linee elettriche."]],["In spiaggia",["Allontanati dalla riva e raggiungi un luogo più alto: può arrivare un maremoto."]],["In sedia a rotelle",["Blocca le ruote, piegati in avanti e copri testa e collo con le braccia o con un cuscino.","Finita la scossa, allontanati dalle finestre e non usare l’ascensore."]]],incendio:[["Se il fuoco è vicino a casa",["Segui subito l’ordine di evacuazione.","Se non puoi uscire, chiudi porte e finestre e sigilla le fessure con panni bagnati."]],["In auto",["Non fermarti lungo la strada.","Lascia passare i mezzi di soccorso."]],["Se sei circondato dal fumo",["Cerca un punto senza vegetazione e stenditi a terra: il fumo sale e così ne respiri meno.","In auto chiudi i finestrini, accendi i fari e rallenta."]]],neve:[["Se devi guidare",["Libera tutta l’auto dalla neve e tieni le luci accese.","Evita frenate e sterzate brusche e non fermarti in salita."]],["A piedi",["Metti scarpe con suola antiscivolo.","Cammina lontano dai cornicioni."]],["Se il tetto è carico di neve",["Fai controllare che regga il peso.","Non salire sul tetto: guardalo da terra e chiama un’impresa."]]],112:[["Se non puoi parlare",["Usa l’app «112 Where Are U»: permette una chiamata muta e invia la tua posizione."]],["Se non parli italiano",["Chiama lo stesso e di’ subito quale lingua parli: possono passarti un interprete."]],["Se è una segnalazione di protezione civile non urgente",["Chiama la Sala operativa della Regione Lazio all’803 555. Se qualcuno è in pericolo chiama sempre il 112."]]],attesa:[["Se non puoi muoverti da solo",["Individua già oggi almeno due persone di fiducia che possano aiutarti a uscire.","Prepara una scheda con medicine, ausili e contatti."]],["Se i tuoi figli sono a scuola",["Non correre a prenderli: la scuola segue il proprio piano.","Chiedi oggi alla scuola dove troverai le comunicazioni per le famiglie."]]],coc:[["Se assisti una persona fragile",["Segnala oggi la sua situazione al Comune o ai servizi sociali. Se ti serve un consiglio, ad Ariccia c’è anche il Centro di Ascolto della Misericordia."]],["Se leggi una notizia allarmante",["Controllala sui canali del Comune prima di condividerla."]]],ricovero:[["Se hai una terapia salvavita",["Porta le medicine per alcuni giorni e la lista delle terapie.","Dillo subito a chi ti accoglie."]],["Se hai animali",["Porta guinzaglio, trasportino e libretto sanitario.","Chiedi prima al Comune come è prevista l’accoglienza degli animali."]]],calore:[["Se qualcuno ha un colpo di calore",["Se è confuso, ha convulsioni o perde i sensi chiama subito il 112.","Portalo all’ombra, togli i vestiti in più, bagnalo e fagli aria.","Dagli da bere solo se è del tutto sveglio."]],["Se lavori all’aperto",["Fai pause all’ombra e bevi spesso.","Evita i lavori pesanti nelle ore più calde."]],["Se prendi medicine",["Tienile lontano dal caldo.","Non cambiare la terapia senza parlare con il medico."]]],siccita:[["Se l’acqua arriva solo in alcune ore",["Riempi contenitori puliti, coprili e tienili al fresco."]],["Quando l’acqua torna",["Falla scorrere qualche minuto prima di berla.","Segui gli avvisi del gestore."]],["In giardino e nell’orto",["Annaffia la sera e copri il terreno per tenerlo umido."]]],"incendio-casa":[["Se prende fuoco una padella",["Spegni il fornello e copri con un coperchio, se puoi farlo senza bruciarti.","Non usare acqua e non spostare la padella."]],["Se le scale sono piene di fumo",["Resta in casa, chiudi la porta e metti panni bagnati sotto.","Vai alla finestra e fatti vedere."]],["Se brucia un apparecchio elettrico",["Stacca la corrente dal quadro generale, se puoi farlo in sicurezza.","Non usare acqua.","Se il fuoco non si ferma subito, esci e chiama il 112."]]],gas:[["Se rientri e senti odore di gas",["Non suonare il campanello e non accendere la luce.","Esci subito e avvisa i vicini a voce."]],["Se usi una bombola di GPL",["Il GPL è più pesante dell’aria e si raccoglie in basso, anche negli scantinati.","Non lasciare le bombole al sole o vicino a fonti di calore."]],["Se qualcuno è svenuto",["Chiama subito il 112: può essere monossido.","Non entrare in una stanza piena di fumi. Porta fuori la persona solo se puoi farlo senza rischi."]]],blackout:[["Se sei bloccato in ascensore",["Premi il pulsante di allarme e aspetta.","Non forzare le porte."]],["Se usi un apparecchio medico",["Attiva la batteria di riserva.","Se l’apparecchio è salvavita e resta senza corrente, chiama il 112."]],["Il cibo nel congelatore",["Se resta chiuso si conserva fino a 24 ore."]]],scuola:[["Se sei un genitore",["Non andare subito a scuola e non intasare le linee.","Segui le comunicazioni della scuola e del Comune."]],["Se sei in bagno o in corridoio",["Esci con il primo adulto che incontri.","Raggiungi la tua classe al punto di raccolta."]],["Se un compagno ha una disabilità",["L’aiuto è già previsto dal piano: segui le indicazioni dell’insegnante."]]],sostanze:[["In auto",["Chiudi i finestrini e spegni la ventilazione.","Segui le indicazioni delle autorità per allontanarti."]],["Se un’autocisterna con pannelli arancioni ha un incidente o una perdita",["Allontanati e chiama il 112. Fallo anche se vedi fumo o senti un odore insolito.","Riferisci i numeri del pannello solo se li leggi da lontano, senza avvicinarti."]],["Dopo l’allarme",["Arieggia bene la casa.","Non mangiare frutta e verdura dell’orto finché le autorità non lo permettono.","Se hai tosse o bruciore agli occhi chiama il 112."]]],animali:[["Se la casa non è agibile",["Scegli prima un parente, un amico o un luogo che possa ospitare l’animale."]],["Se l’animale è rimasto in una zona evacuata",["Non rientrare: segnala ai soccorritori che è lì."]],["Se trovi un animale ferito",["Ai Castelli Romani avvisa il servizio veterinario della ASL Roma 6 o i Carabinieri forestali.","Se c’è un pericolo immediato chiama il 112."]]],"it-alert":[["Se il telefono è spento o senza rete",["Il messaggio non arriva: chiedi a chi ti sta vicino e ascolta la radio."]],["Se il telefono è silenzioso",["Il messaggio arriva, ma il suono può non partire."]],["Se non senti bene",["Tieni attivi la vibrazione e il segnale luminoso del telefono.","In base al modello, il messaggio può arrivare anche allo smartwatch collegato."]]],defibrillatore:[["Se non hai mai fatto un corso",["Fai solo le compressioni: l’operatore del 112 ti guida.","Poi impara dal vivo: la Misericordia di Ariccia organizza corsi di primo soccorso e BLSD."]],["Se siete in due",["Uno fa il massaggio, l’altro chiama il 112 e cerca il defibrillatore."]],["Se la persona respira normalmente",["Resta con lei, chiama il 112 e controlla che continui a respirare."]]],dispersi:[["Se qualcuno non rientra",["Chiama subito il 112.","Racconta come è vestito, dove andava e se ha bisogno di medicine."]],["Prima di un’escursione",["Installa le app «112 Where Are U» e GeoResQ.","Porta acqua, torcia, fischietto e telefono carico."]],["Se arriva il buio",["Copriti, resta fermo e usa la torcia per farti vedere.","Fischia sei volte in un minuto, poi fai una pausa di un minuto e ripeti."]]],sede:[["Se vuoi diventare volontario",["Passa in sede o chiama il 328 8105399 o lo 06 933 3717: ti raccontiamo che cosa facciamo."]],["Se devi andare a una visita e non puoi muoverti da solo",["La Misericordia di Ariccia ti accompagna in ambulanza, in auto o con il mezzo con la pedana. Prenota al 348 4068657."]],["Se una famiglia è in difficoltà",["Il Centro di Ascolto e il Banco Alimentare della Misericordia di Ariccia possono aiutarla: chiama il 348 4068657."]],["Se incontri una squadra al lavoro",["Resta fuori dall’area e segui le indicazioni."]]]},pg=[["allerta","Per domani è prevista allerta arancione per temporali. Hai una gita nel bosco.","Rimandi la gita e segui gli avvisi del Comune","Vai lo stesso: è arancione, non rossa","Vai e porti l’ombrello","Con l’arancione i fenomeni possono essere diffusi e pericolosi."],["casa","Stai preparando lo zaino di emergenza. Che cosa non può mancare?","Acqua, torcia, radio a pile e medicine","Il computer e la console","Tutti i vestiti dell’armadio","Lo zaino deve contenere l’essenziale ed essere leggero da portare."],["temporale","Sei in un prato e senti un tuono lontano.","Entri subito in un edificio o in auto","Ti ripari sotto l’albero più alto","Aspetti di vedere se piove","Se senti il tuono il temporale è già vicino. Un albero isolato attira i fulmini."],["alluvione","Piove forte e l’acqua entra in garage, dove c’è la tua auto.","Sali ai piani alti e lasci l’auto dov’è","Scendi di corsa a spostarla","Scendi solo a prendere i documenti dall’auto","Garage e cantine si allagano in pochi minuti: si può restare intrappolati."],["frana","Vedi scendere terra e sassi dal pendio sopra la strada.","Ti allontani in fretta verso un punto più alto e stabile","Ti fermi a filmare","Resti vicino a un traliccio per ripararti","Pali e tralicci possono cadere e la frana può muoversi ancora."],["terremoto","Sei al terzo piano e la casa comincia a tremare.","Ti ripari sotto un tavolo resistente","Corri giù per le scale","Prendi l’ascensore, che è più veloce","Scale e ascensore sono pericolosi durante la scossa."],["incendio","Durante una passeggiata vedi del fumo nel bosco.","Chiami il 112 e spieghi dove sei","Vai a vedere che cosa brucia","Pensi che avrà già chiamato qualcun altro","Non dare per scontato che abbia già chiamato un altro. Prima arrivano i soccorsi, prima si ferma il fuoco."],["neve","Nevica forte e arriva lo spazzaneve.","Lasci libera la strada e aspetti che passi","Lo superi per arrivare prima","Butti in strada la neve del cortile, tanto la toglie lui","La neve buttata in strada intralcia i mezzi che la stanno pulendo."],["112","Hai chiamato il 112. Che cosa dici per prima cosa?","Dove ti trovi","La targa della tua auto","Il tuo codice fiscale","È la prima cosa che chiede l’operatore: senza il luogo i soccorsi non possono partire."],["attesa","La scossa è finita e sei uscito di casa. Dove vai?","Nell’area di attesa più vicina, a piedi","In auto, verso un altro paese","Di nuovo in casa a prendere una giacca","Nell’area di attesa ricevi le prime informazioni e lasci libere le strade."],["coc","In una chat leggi: «Tra un’ora un’altra scossa fortissima».","Non la inoltri e controlli i canali ufficiali","La mandi subito a tutti","Chiami il 112 per sapere se è vero","Oggi nessuno può prevedere l’ora di un terremoto."],["ricovero","Arrivi nell’area di ricovero con la tua famiglia.","Vi fate registrare e segnalate le medicine necessarie","Entrate nella prima tenda libera","Ve ne andate senza dire nulla","La registrazione fa sapere chi è al sicuro e chi ha bisogno di qualcosa."],["calore","Un anziano al parco è confuso e ha la pelle bollente.","Chiami il 112, lo porti all’ombra e lo rinfreschi","Gli fai bere una bibita e lo lasci riposare al sole","Lo accompagni a casa a piedi","Confusione e temperatura alta possono indicare un colpo di calore: è un’emergenza."],["siccita","Il Comune ha limitato l’uso dell’acqua.","Rispetti l’ordinanza e fai docce brevi","Lavi l’auto di notte, così non ti vede nessuno","Riempi la piscina prima che manchi l’acqua","L’acqua che risparmi serve a tutti, prima di tutto per bere."],["incendio-casa","Brucia una stanza e la casa si riempie di fumo.","Esci, chiudi le porte dietro di te e usi le scale","Apri tutte le porte per far uscire il fumo","Prendi l’ascensore","Le porte chiuse rallentano fuoco e fumo. Con un incendio l’ascensore non si usa mai."],["gas","Rientri a casa e senti un forte odore di gas.","Apri porte e finestre, esci e chiami da fuori","Accendi la luce per vedere meglio","Accendi un fiammifero per trovare la perdita","Basta una scintilla per causare un’esplosione."],["blackout","Manca la corrente in tutto il quartiere.","Usi la torcia e tieni chiuso il frigorifero","Accendi il generatore in cantina","Chiami il 112 per sapere quando torna","Un generatore al chiuso produce monossido di carbonio, che può uccidere."],["scuola","A scuola suona l’allarme mentre fai un compito in classe.","Lasci tutto e segui la fila con l’insegnante","Metti via libri e astuccio","Corri fuori per primo","Zaini e corse rallentano tutti e fanno inciampare."],["sostanze","Un’autocisterna perde una nube di fumo giallo vicino a casa tua.","Entri, chiudi porte e finestre e ascolti la radio","Scappi in auto attraverso la nube","Esci sul balcone a guardare","Entra, chiudi, ascolta: di solito al chiuso sei più protetto."],["animali","Devi lasciare casa e hai un gatto.","Lo metti nel trasportino e prendi il libretto","Lo porti in braccio, tanto è tranquillo","Lo lasci in auto sotto il sole mentre cerchi aiuto","Un animale spaventato scappa facilmente. Un’auto al sole diventa caldissima in pochi minuti."],["it-alert","Il telefono suona forte e compare un messaggio IT-alert.","Lo leggi tutto e segui le indicazioni","Lo chiudi: sarà pubblicità","Chiami il 112 per chiedere che cosa significa","Il messaggio dice che cosa succede e che cosa fare."],["defibrillatore","Una persona cade, non risponde e non respira normalmente.","Chiami il 112 e cominci il massaggio cardiaco","La metti seduta e le dai da bere","Aspetti l’ambulanza senza toccarla","I primi minuti sono decisivi: l’operatore del 112 ti guida al telefono."],["dispersi","Ti sei perso nel bosco e il telefono prende.","Ti fermi e chiami il 112","Cammini più in fretta per uscirne","Spegni il telefono per risparmiare la batteria","Chi resta fermo si trova prima, e il telefono aiuta a localizzarti."],["sede","Una vicina anziana ha una visita in ospedale la prossima settimana e non può muoversi da sola.","Chiami la Misericordia e prenoti un trasporto","Chiami il 112 la mattina della visita","Le consigli di rinunciare alla visita","Il 112 serve per le emergenze. Per una visita il trasporto si prenota prima."]],sc=[["Natura",["allerta","temporale","alluvione","frana","terremoto","incendio","neve","calore","siccita"]],["Casa e città",["casa","incendio-casa","gas","blackout","scuola","sostanze","animali","it-alert"]],["Soccorsi",["112","defibrillatore","dispersi","attesa","coc","ricovero","sede"]]],Ys=["Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche","https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/"],mg={allerta:[["Allerte meteo: che cosa significano i colori","allerte-meteo/"],Ys],casa:[["Kit di emergenza","rischi-prevenzione/kit-emergenza/"],["Piano familiare","piano-familiare/"]],temporale:[Ys,["Temporali intensi","rischi-prevenzione/temporali-intensi/"]],alluvione:[Ys,["Rischio idrogeologico","rischi-prevenzione/rischio-idrogeologico/"]],frana:[Ys,["Frane: riconoscerle e mettersi al sicuro","comunicazioni/2026-11-12-frane-video-3d/"]],terremoto:[["Rischio sismico, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-sismico/"]],incendio:[["Rischio incendi boschivi, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-incendio/"]],neve:[Ys,["Neve e ghiaccio: come prepararsi","comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/"]],112:[["Numeri utili","/numeri-utili/"],["Segnalare un’emergenza al 112","comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/"],["L’app Where Are U","comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/"]],attesa:[["Le aree di attesa di Genzano di Roma","aree-attesa/"],["Piano familiare","piano-familiare/"]],coc:[["Piano di emergenza comunale","piano-emergenza/"],["Il modello di intervento","conoscere/le-quattro-fasi/modello-di-intervento/"]],ricovero:[["Cartografia: le aree di ricovero","cartografia/"],["Piano familiare","piano-familiare/"]],calore:[["Ondate di calore, sulle indicazioni del Ministero della Salute","rischi-prevenzione/ondate-di-calore/"]],siccita:[Ys,["Siccità e crisi idrica","rischi-prevenzione/siccita/"]],"incendio-casa":[["Incendi domestici","comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/"],["Cosa fare in caso di emergenza","formazione/cosa-fare-in-caso-di/"]],gas:[["Vigili del Fuoco, «Attenti al monossido» (PDF)","https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf"],["Monossido di carbonio","comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/"],["Idee sbagliate: odore di gas","rischi-prevenzione/idee-sbagliate/"]],blackout:[["Blackout","rischi-prevenzione/blackout/"]],scuola:[["Scuole di Genzano e rischi del territorio","rischi-prevenzione/scuole-genzano-rischi-locali/"],["Kit per il docente supplente","formazione/schede-stampabili/kit-docente-supplente/"]],sostanze:[["Rischio chimico-industriale","rischi-prevenzione/rischio-industriale/"],["Io non rischio: industrie, cosa fare","https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/"],["Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)","https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf"]],animali:[["Kit calamità per gli animali","formazione/kit-calamita-animali/"],["Piano familiare","piano-familiare/"],["Dossier: gli animali nell’emergenza","dossier/animali-nell-emergenza/"]],"it-alert":[["IT-alert, domande frequenti","https://www.it-alert.gov.it/it/faq/"],["IT-alert: come funziona e come reagire","comunicazioni/2026-06-11-it-alert-come-funziona-reagire/"]],defibrillatore:[["Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)","https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf"],["Massaggio cardiaco","formazione/primo-soccorso/massaggio-cardiaco/"]],dispersi:[["Perdersi nei boschi dei Castelli Romani","comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/"],["La ricerca dei dispersi","comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/"]],sede:[["Diventa volontario della Misericordia di Ariccia","/diventa-volontario/"],["Numeri utili","/numeri-utili/"]]},zt=(()=>{let i=self.AudioContext||self.webkitAudioContext,e=(Z,le)=>Z+Math.random()*(le-Z),t=Z=>{try{return localStorage.getItem(Z)!=="0"}catch(le){return!0}},n=(Z,le)=>{try{localStorage.setItem(Z,le?"1":"0")}catch(de){}},s={musica:t("citta-musica"),effetti:t("citta-effetti")},a={musica:.34,effetti:.8},o=null,c,u,h,d,f,p=0,g=0,b=null,_="",v=0,x=0,w=0,E=0,P=()=>{if(!o)return;let Z=o.currentTime,le=p?.3:1;c.gain.setTargetAtTime(s.musica?a.musica*le:0,Z,.35),u.gain.setTargetAtTime(s.effetti?a.effetti*(p?.25:1):0,Z,.15)};function D(){if(!i||o||!self.cittaPronta)return;try{o=new i}catch(Q){return}h=o.createDynamicsCompressor(),h.threshold.value=-16,h.ratio.value=6,h.connect(o.destination),c=o.createGain(),u=o.createGain(),c.gain.value=u.gain.value=0,c.connect(h),u.connect(h),d=o.createDelay(1),d.delayTime.value=.42;let Z=o.createGain(),le=o.createBiquadFilter();Z.gain.value=.38,le.type="lowpass",le.frequency.value=1800,d.connect(le),le.connect(Z),Z.connect(d),le.connect(c),f=o.createBuffer(1,o.sampleRate*3,o.sampleRate);let de=f.getChannelData(0);for(let Q=0;Q<de.length;Q++)de[Q]=Math.random()*2-1;w=o.currentTime+.3,P(),_&&te(_,1),setInterval(Ve,200)}let R=(Z,le,de,Q,ee)=>{Z.gain.setValueAtTime(1e-4,le),Z.gain.linearRampToValueAtTime(de,le+Q),Z.gain.exponentialRampToValueAtTime(1e-4,le+Q+ee)};function U(Z,le,de,Q,ee,_e={}){let Le=o.createOscillator(),Me=o.createGain();Le.type=_e.tipo||"sine",Le.frequency.setValueAtTime(Z,le),_e.a&&Le.frequency.exponentialRampToValueAtTime(_e.a,le+Q+ee),R(Me,le,de,Q,ee),Le.connect(Me),Me.connect(_e.in||u),_e.eco&&Me.connect(d),Le.start(le),Le.stop(le+Q+ee+.05)}function V(Z,le,de,Q,ee,_e,Le={}){let Me=o.createBufferSource(),ye=o.createBiquadFilter(),Et=o.createGain();Me.buffer=f,Me.loop=!0,ye.type=ee,ye.frequency.setValueAtTime(_e,Z),Le.a&&ye.frequency.exponentialRampToValueAtTime(Le.a,Z+de+Q),ye.Q.value=Le.q||.7,R(Et,Z,le,de,Q),Me.connect(ye),ye.connect(Et),Et.connect(Le.in||u),Me.start(Z,e(0,2)),Me.stop(Z+de+Q+.05)}function T(Z,le,de,Q,ee={}){let _e=o.createBufferSource(),Le=o.createBiquadFilter(),Me=o.createGain();_e.buffer=f,_e.loop=!0,Le.type=de,Le.frequency.value=Q,Le.Q.value=ee.q||.7,Me.gain.value=le,_e.connect(Le),Le.connect(Me),Me.connect(Z),_e.start(0,e(0,2));let ye=[_e];if(ee.l){let Et=o.createOscillator(),rt=o.createGain();Et.frequency.value=ee.l,rt.gain.value=ee.lf?ee.lf:le*(ee.lv||.5),Et.connect(rt),rt.connect(ee.lf?Le.frequency:Me.gain),Et.start(),ye.push(Et)}return{n:ye,g:Me,q:Le}}let S=()=>{let Z=o.currentTime+.05;V(Z,.5,.03,.5,"lowpass",420,{a:120}),V(Z+.15,.55,.25,2.6,"lowpass",170,{a:60}),V(Z+.8,.3,.2,1.6,"lowpass",130)},z=()=>{let Z=o.currentTime+.02,le=e(2300,3300),de=2+Math.floor(e(0,3));for(let Q=0;Q<de;Q++)U(le*e(.95,1.1),Z+Q*.13,.045,.015,.07,{a:le*e(1.1,1.35)})},W=()=>V(o.currentTime+.01,e(.05,.2),.002,e(.02,.06),"bandpass",e(1200,3800),{q:2}),J=()=>V(o.currentTime+.01,e(.12,.35),.004,e(.08,.22),"bandpass",e(180,620),{q:3}),ie=(Z=6)=>{for(let le=0;le<Z;le++)V(o.currentTime+.05+le*.3,.34,.006,.09,"bandpass",le%2?330:400,{q:1.5})},oe=()=>V(o.currentTime+.01,.3,.001,.05,"bandpass",1900,{q:2}),re=(Z=.1)=>le=>T(le,Z,"bandpass",420,{q:.9,l:.13,lf:190}),ne={casa:[null,0,0,()=>{for(let Z=0;Z<14;Z++)V(o.currentTime+Z*.028,.32,.002,.02,"bandpass",1500+Z*130,{q:3})}],allerta:[re(.05),4,z],temporale:[Z=>T(Z,.045,"highpass",1300,{l:.2,lv:.25}),0,0,Z=>Z?S():z()],alluvione:[Z=>{let le=T(Z,.12,"bandpass",520,{q:.6,l:.31,lf:160});return T(Z,.022,"highpass",2200).n.forEach(de=>le.n.push(de)),le}],frana:[re(.06),0,0,Z=>{if(!Z)return;let le=o.currentTime;V(le,.7,.5,3,"lowpass",210,{a:90});for(let de=0;de<22;de++)setTimeout(()=>o&&_==="frana"&&!g&&J(),e(200,2800))}],terremoto:[Z=>{let le=T(Z,1e-4,"lowpass",95);return le.v=.95,le},.16,()=>b.on&&V(o.currentTime+.01,e(.03,.1),.003,.05,"bandpass",e(700,1900),{q:5}),Z=>Z&&V(o.currentTime,.4,.4,1.2,"lowpass",160)],incendio:[Z=>T(Z,.17,"lowpass",430,{l:.7,lv:.3}),.09,W,()=>V(o.currentTime,.25,.5,1.4,"bandpass",500,{a:900})],neve:[re(.14),0,0,()=>V(o.currentTime,.3,.5,2.4,"lowpass",260,{a:150})],112:[null,0,0,Z=>{let le=o.currentTime+.05;if(Z){for(let de of[0,1])U(425,le+de*.75,.13,.02,.42);for(let de=0;de<4;de++)U(de%2?590:440,le+1.7+de*.42,.07,.05,.36,{tipo:"triangle"})}}],attesa:[re(.04),3.5,z,()=>ie(8)],coc:[null,0,0,()=>V(o.currentTime,.4,.3,.9,"bandpass",300,{a:700})],ricovero:[re(.04),4.5,z,()=>{for(let Z=0;Z<4;Z++)V(o.currentTime+Z*.4,.22,.03,.2,"lowpass",650),U(900,o.currentTime+.2+Z*.4,.03,.002,.05,{tipo:"triangle"})}],calore:[Z=>T(Z,.03,"bandpass",5200,{q:6,l:13,lv:.9}),0,0,()=>V(o.currentTime,.12,.6,1.2,"bandpass",700,{a:420})],siccita:[re(.07),0,0,Z=>V(o.currentTime,.2,.4,1.8,"bandpass",Z?900:450,{a:Z?350:900})],"incendio-casa":[Z=>T(Z,.12,"lowpass",430,{l:.7,lv:.3}),.13,W,()=>{V(o.currentTime+.75,.5,.004,.16,"lowpass",260),oe()}],gas:[Z=>{let le=T(Z,.035,"highpass",4200);return le.v=.004,le},0,0,()=>{oe(),V(o.currentTime+.1,.16,.3,1,"bandpass",500,{a:900})}],blackout:[null,5,()=>V(o.currentTime,.02,.4,.8,"bandpass",420),Z=>{oe(),U(Z?190:60,o.currentTime+.04,.12,.03,.8,{a:Z?45:190,tipo:"triangle"})}],scuola:[null,0,0,Z=>{if(Z){for(let le=0;le<3;le++)for(let de=0;de<9;de++)U(1250+de%2*90,o.currentTime+.05+le*.75+de*.05,.075,.004,.07,{tipo:"triangle"});setTimeout(()=>o&&ie(12),2100)}}],sostanze:[Z=>{let le=T(Z,.008,"highpass",3e3);return le.v=.022,le},0,0,()=>oe()],animali:[re(.03),2.2,z,()=>ie(8)],"it-alert":[null,0,0,Z=>{if(!Z)return;let le=o.currentTime+.35;for(let de=0;de<3;de++)V(le+de*.5,.9,.02,.32,"bandpass",210,{q:3}),U(180,le+de*.5,.12,.02,.3,{tipo:"square"})}],defibrillatore:[null],dispersi:[Z=>T(Z,.02,"bandpass",4300,{q:12,l:7,lv:.95}),0,0,Z=>{if(Z)for(let le=0;le<3;le++)U(2350,o.currentTime+.1+le*.7,.03,.03,.4,{a:2500,tipo:"triangle"})}],sede:[null,6,()=>V(o.currentTime,.05,.02,.3,"bandpass",1700,{q:1.2}),()=>{let Z=o.currentTime;V(Z,.24,.01,.35,"bandpass",1700,{q:1.2}),U(1200,Z+.4,.05,.005,.12),U(1600,Z+.55,.05,.005,.14)}]};function te(Z,le){if(_=Z||"",!o)return;if(b){let _e=b;_e.b.gain.setTargetAtTime(0,o.currentTime,.25),setTimeout(()=>_e.n.forEach(Le=>{try{Le.stop()}catch(Me){}}),1400),b=null}let de=o.createGain();de.gain.value=0,de.gain.setTargetAtTime(g?0:1,o.currentTime+(le?0:.5),.5),de.connect(u);let Q=ne[_],ee=Q&&Q[0]?Q[0](de):{n:[]};b={b:de,n:ee.n,x:ee,v0:ee.g?ee.g.gain.value:0,on:0,poi:o.currentTime+1}}let me=[[261.6,329.6,392,587.3],[220,329.6,392,523.3],[174.6,261.6,440,659.3],[196,293.7,440,587.3]],Se=[523.3,587.3,659.3,784,880,1046.5];function Ve(){if(!o||o.state!=="running")return;let Z=o.currentTime;if(s.musica&&!document.hidden&&w<Z+1.5){w<Z&&(w=Z+.1),me[x++%4].forEach((de,Q)=>{for(let ee of[-2,2]){let _e=o.createOscillator(),Le=o.createGain(),Me=o.createBiquadFilter();_e.type="triangle",_e.frequency.value=de,_e.detune.value=ee*2,Me.type="lowpass",Me.frequency.value=950;let ye=.05-Q*.008;Le.gain.setValueAtTime(0,w),Le.gain.linearRampToValueAtTime(ye,w+2.6),Le.gain.setValueAtTime(ye,w+6),Le.gain.linearRampToValueAtTime(0,w+10),_e.connect(Me),Me.connect(Le),Le.connect(c),_e.start(w),_e.stop(w+10.1)}});for(let de=0;de<3;de++)Math.random()<.75&&U(Se[Math.floor(Math.random()*6)],w+1.2+de*2.3+e(0,.8),.045,.02,1.7,{in:c,eco:1});w+=8}if(b&&!g&&s.effetti&&!document.hidden){let le=ne[_];le&&le[1]&&Z>b.poi&&(le[2](),b.poi=Z+le[1]*e(.6,1.5)),_==="temporale"&&b.on&&Math.random()<.02&&S()}}document.addEventListener("visibilitychange",()=>{o&&(document.hidden?o.suspend():o.resume())});for(let Z of["pointerup","keydown"])document.addEventListener(Z,()=>{!s.musica&&!s.effetti||(D(),o&&o.state==="suspended"&&o.resume())},{passive:!0});let $e=Z=>(...le)=>{o&&o.state==="running"&&s.effetti&&Z(...le)};return{on:s,ambiente:Z=>te(Z),attiva:(Z,le)=>{if(!o||_!==Z)return;b.on=le,b.x.v&&b.x.g.gain.setTargetAtTime(le?b.x.v:b.v0,o.currentTime,.5);let de=ne[Z];de&&de[3]&&$e(de[3])(le)},battito:$e(()=>{b&&b.on&&U(880,o.currentTime,.09,.002,.05,{tipo:"triangle"})}),volo:$e(()=>V(o.currentTime,.07,.35,.8,"bandpass",350,{a:900})),tocco:$e(()=>U(660,o.currentTime,.035,.003,.05,{tipo:"triangle"})),giusto:$e(()=>{let Z=o.currentTime;U(659.3,Z,.11,.008,.22,{tipo:"triangle"}),U(987.8,Z+.13,.11,.008,.4,{tipo:"triangle"})}),sbagliato:$e(()=>{let Z=o.currentTime;U(293.7,Z,.1,.01,.2,{tipo:"triangle"}),U(246.9,Z+.16,.1,.01,.34,{tipo:"triangle"})}),fine:$e(()=>[523.3,659.3,784,1046.5].forEach((Z,le)=>U(Z,o.currentTime+le*.13,.1,.01,.5,{tipo:"triangle"}))),tempo:$e(()=>U(740,o.currentTime,.06,.002,.06,{tipo:"triangle"})),voce:Z=>{p=Z,P()},ferma:Z=>{g=Z,b&&b.b.gain.setTargetAtTime(Z?0:1,o.currentTime,.2)},scegli:(Z,le)=>{s[Z]=le,n("citta-"+Z,le),le&&(D(),o&&o.state==="suspended"&&o.resume(),w=o?Math.max(w,o.currentTime+.1):0),P()},prova:()=>({c:o,uscita:h,gM:c,gE:u})}})();{let Oe=function(r,l){let m=3.9+w(r*.09,l*.09)*1.1+19*ot(r,l,-4,-46,7.5)+10*ot(r,l,-17,-43,6)+13*ot(r,l,26,-37,7.5)+8*ot(r,l,-38,-20,9)+3.4*ot(r,l,0,-2,14);m+=w(r*.3,l*.3)*f((m-8)*.25)*1.6;for(let[N,k,F,Y]of Et){let G=c(r-N,l-k);G<Y+6&&(m=p(m,F,g(Y+6,Y,G)))}let y=O(r,l,Ct);y<6&&c(r-31,l-9)>10&&(m=o(m,3.5)),y<3.4&&(m=p(m,.5,g(3.4,1.5,y))),r>26.8&&r<31.2&&(m=p(m,1.55,g(5,2.4,s(l-9))*g(2.2,1.5,s(r-29)))),r>38&&(m=p(m,a(m,3.7),g(4.5,2.2,s(l-9))));{let N=c(r+54.5,l+8);N<5&&(m=p(m,1.85,g(4.6,1.4,N)))}let C=c((r+36)/1.15,l-10);return C<14&&(m=p(m,p(3.1,.8,g(9.5,5,C)),g(14,9.6,C))),m},ke=function(){let r=J?3072:4096,l=r/136,m=document.createElement("canvas");m.width=m.height=r;let y=m.getContext("2d"),C=620,N=document.createElement("canvas");N.width=N.height=C;let k=N.getContext("2d"),F=k.createImageData(C,C),Y=(ce,Ue,Ee)=>ce.map((Fe,vt)=>p(Fe,Ue[vt],Ee));for(let ce=0;ce<C;ce++)for(let Ue=0;Ue<C;Ue++){let Ee=(Ue/C-.5)*136,Fe=(ce/C-.5)*136,vt=[108,140,62];if(c(Ee,Fe)<70){let fn=Oe(Ee,Fe),cn=c(Oe(Ee+.5,Fe)-fn,Oe(Ee,Fe+.5)-fn)*2,Mn=w(Ee*.14,Fe*.14),Hn=w(Ee*.6,Fe*.6);vt=Y([98,132,56],[150,163,78],f(.45+Mn)),vt=Y(vt,[70,104,48],g(14,6,c(Ee+35,Fe+16))*.7),vt=Y(vt,[128,112,92],g(.9,1.5,cn+Hn*.35)),vt=Y(vt,[243,247,252],o(g(9.6,11,fn+Hn*1.4)*g(16,8,s(Ee+6)),g(9.5,7.5,c(Ee,Fe+27)+Hn*2)));let Vi=c((Ee+36)/1.15,Fe-10);vt=Y(vt,[206,186,132],g(9.9,9,Vi)*g(-1,1,1));let Bc=O(Ee,Fe,Ct);vt=Y(vt,[166,150,112],g(3.3,2.4,Bc)),vt=Y(vt,[132,92,58],g(5.5,3,s(Ee-26)+Hn*2)*g(-34,-32,Fe)*g(-20,-22,Fe)*.9)}let tn=(ce*C+Ue)*4;F.data[tn]=vt[0],F.data[tn+1]=vt[1],F.data[tn+2]=vt[2],F.data[tn+3]=255}k.putImageData(F,0,0),y.drawImage(N,0,0,r,r);let G=ce=>(ce+68)*l,he=(ce,Ue,Ee,Fe)=>{y.fillStyle=Fe,y.beginPath(),y.arc(G(ce),G(Ue),Ee*l,0,e),y.fill()};for(let ce=0;ce<36e3;ce++){let Ue=_(-65,65),Ee=_(-65,65);y.fillStyle=_()<.5?`rgba(30,50,10,${_(.05,.16)})`:`rgba(255,250,200,${_(.04,.14)})`;let Fe=_(.05,.22)*l;y.fillRect(G(Ue),G(Ee),Fe,Fe)}let we=(ce,Ue,Ee,Fe,vt,tn,fn,cn)=>{y.save(),y.translate(G(ce),G(Ue)),y.rotate(vt),y.fillStyle=tn,y.fillRect(-Ee*l/2,-Fe*l/2,Ee*l,Fe*l),y.fillStyle=fn;for(let Mn=-Ee/2+.1;Mn<Ee/2-.1;Mn+=cn)y.fillRect(Mn*l,-Fe*l/2,cn*l*.45,Fe*l);y.restore()};we(17,14,7,6,.3,"#a98a55","#5d7d33",.55),we(-8,27,7,8,-.2,"#b9a45e","#d8c274",.5),we(-3.5,11.8,4,3,.1,"#8f9d4d","#6d8a38",.4),we(-24,-4,6,8,.4,"#b99b5c","#64863a",.55),we(17,24,5,4,.7,"#93a951","#7b953d",.4);let Je=(ce,Ue,Ee)=>{let Fe=(vt,tn,fn=[])=>{y.strokeStyle=vt,y.lineWidth=tn*l,y.setLineDash(fn.map(cn=>cn*l)),y.beginPath(),ce.forEach(([cn,Mn],Hn)=>{if(!Hn)return y.moveTo(G(cn),G(Mn));let Vi=ce[Hn+1];Vi?y.quadraticCurveTo(G(cn),G(Mn),G((cn+Vi[0])/2),G((Mn+Vi[1])/2)):y.lineTo(G(cn),G(Mn))}),y.stroke()};if(y.lineCap="round",y.lineJoin="round",Ee===2){Fe("#b59b6c",Ue+.4),Fe("#d2bd90",Ue);return}Fe(Ee?"#cfd8e2":"#c9bfa6",Ue+.55),Fe(Ee?"#8d959e":"#5b6067",Ue),y.lineCap="butt",Fe("#f2f2ee",.09,[.7,.6])};Je([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9),Je([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2),Je([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9),Je([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[70,-18]],2),rt.forEach(ce=>Je(ce,1.1,2)),Je([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9),Je([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1),he(0,1,8.8,"#b7a88f"),y.strokeStyle="#cdbfa6",y.lineWidth=.12*l,y.setLineDash([]);for(let ce=1;ce<9;ce+=1)y.beginPath(),y.arc(G(0),G(4),ce*l,0,e),y.stroke();he(17,-5,6.4,"#aeb0ae"),y.fillStyle="#c5c6c2";for(let ce=0;ce<9;ce++)for(let Ue=0;Ue<9;Ue++)(ce+Ue)%2&&y.fillRect(G(12.5+ce),G(-9.5+Ue),l,l);y.fillStyle="#6a6f76",y.fillRect(G(16),G(28.5),12*l,9*l),y.fillStyle="#f4f4f0";for(let ce=0;ce<9;ce++)y.fillRect(G(16.6+ce*1.3),G(28.7),.09*l,2.2*l);y.lineWidth=.16*l,y.strokeStyle="#3ddc6a",y.strokeRect(G(16.6),G(31.6),10.8*l,5.4*l),y.fillStyle="#3ddc6a22",y.fillRect(G(16.6),G(31.6),10.8*l,5.4*l);{he(-54.5,-8,4.5,"#b89a6a"),he(-54.5,-8,3.6,"#a98a5c"),y.strokeStyle="#6f5636",y.lineWidth=.07*l;for(let ce=0;ce<70;ce++){let Ue=-54.5+_(-3.4,3.4),Ee=-8+_(-3.4,3.4);if(!(c(Ue+54.5,Ee+8)>3.6)){y.beginPath(),y.moveTo(G(Ue),G(Ee));for(let Fe=0;Fe<4;Fe++)Ue+=_(-.55,.55),Ee+=_(-.55,.55),y.lineTo(G(Ue),G(Ee));y.stroke()}}}y.fillStyle="#b9764a",y.fillRect(G(-7.5),G(52.6),12.5*l,5*l),y.strokeStyle="#fff",y.lineWidth=.1*l,y.strokeRect(G(-.2),G(54.3),3.2*l,2.6*l),y.fillStyle="#5f9a45",y.fillRect(G(-26),G(28),16*l,11.6*l),y.fillStyle="#6aa74e";for(let ce=0;ce<8;ce+=2)y.fillRect(G(-26+ce*2),G(28),2*l,11.6*l);y.strokeStyle="#fff",y.lineWidth=.12*l,y.strokeRect(G(-25.5),G(28.5),15*l,10.6*l),y.beginPath(),y.moveTo(G(-18),G(28.5)),y.lineTo(G(-18),G(39.1)),y.stroke(),y.beginPath(),y.arc(G(-18),G(33.8),1.7*l,0,e),y.stroke(),y.fillStyle="#fff";for(let ce=0;ce<6;ce++)y.fillRect(G(-1.2+ce*.42),G(37.4),.24*l,1.5*l);let ct=new Zi(m);return ct.colorSpace=nn,ct.anisotropy=8,ct},M=function(r,l,m,y,C,N="#3f6b4f"){r.in(l,m,y,C),r.box("#f6efe2",0,-.07,0,.62,.94,.07),r.box("#2d4154",0,0,.02,.44,.78,.08),r.box("#f6efe2",0,0,.045,.05,.78,.07),r.box(N,-.4,0,.03,.26,.8,.07),r.box(N,.4,0,.03,.26,.8,.07),r.box("#d9cdb8",0,-.13,.06,.8,.08,.16),r.out()},$=function(r,l,m,y,C,N){let k=m*.32;r.a("tet",C,0,y,0,l+.5,k,m+.6),r.box("#8f5a3c",0,y-.1,0,l+.36,.12,m+.46);for(let F=-l/2;F<=l/2;F+=.42)for(let Y of[1,-1])r.a("box",C,F,y+k*.5+.05,Y*(m+.6)*.25,.07,.07,c(k,(m+.6)/2),Y*Math.atan2(k,(m+.6)/2),0,0);r.box(C,0,y+k-.05,0,l+.5,.13,.18),N&&r.a("tet","#f7faff",0,y+.12,0,l+.55,k+.12,m+.5)},ae=function(r,l,m,y,C,N,k,F,Y={}){r.in(l,m,y,C);let G=F*1.55,he=Y.m||I(Dt),we=Y.p||I(["#3f6b4f","#7b4a34","#56738a"]);r.box(he,0,-1.2,0,N,G+1.2,k),r.box("#b9aa92",0,-1.2,0,N+.1,1.65,k+.1);for(let ce=1;ce<F;ce++)r.box("#f5ead6",0,ce*1.55-.04,0,N+.08,.09,k+.08);r.box("#f5ead6",0,G-.16,0,N+.18,.16,k+.18);let Je=o(1,d(N/1.45)),ct=o(1,d(k/1.5));for(let ce=0;ce<F;ce++){let Ue=ce*1.55+.42;for(let Ee=0;Ee<Je;Ee++){let Fe=(Ee-(Je-1)/2)*N/Je;ce===0&&Ee===d(Je/2)&&!Y.np||M(r,Fe,Ue,k/2,0,we),M(r,Fe,Ue,-k/2,u,we)}for(let Ee=0;Ee<ct;Ee++){let Fe=(Ee-(ct-1)/2)*k/ct;M(r,N/2,Ue,Fe,u/2,we),M(r,-N/2,Ue,Fe,-u/2,we)}}if(!Y.np){let ce=(d(Je/2)-(Je-1)/2)*N/Je;r.box("#d8cbb2",ce,0,k/2,.86,1.3,.12),r.box("#5a3825",ce,0,k/2+.03,.62,1.16,.12),r.box("#cbbca2",ce,0,k/2+.2,1,.1,.4)}if(Y.piatto){r.box("#cfc4b0",0,G,0,N+.2,.1,k+.2);for(let ce of[1,-1])r.box(he,0,G,ce*k/2,N+.2,.42,.14),r.box(he,ce*N/2,G,0,.14,.42,k+.2)}else $(r,N,k,G,Y.t||I(qe),Y.neve),r.box("#b98d6c",N*.27,G+k*.08,-k*.18,.36,k*.3+.25,.36),r.box("#8a4b33",N*.27,G+k*.38+.2,-k*.18,.46,.1,.46);r.out()},ue=function(r,l,m,y,C=0,N={}){let k=N.s||1,F=N.pe||I(fe),Y=N.c||I(st),G=N.g||I(["#34435e","#4c4a48","#6a5641","#2f4b3e"]);r.in(l,m,y,C,k,N.rx||0);let he=N.k==="giu",we=he?.2:.44;if(he)for(let ce of[-.09,.09])r.a("cap",G,ce,.16,.12,.075,.1,.075,1.35),r.a("cap",G,ce,.13,.02,.07,.07,.07);else{let ce=N.k==="cam"?.45:0;for(let Ue of[-1,1])r.a("cap",G,Ue*.085,.24,Ue*ce*.18,.075,.1,.075,-Ue*ce),r.box("#2b2624",Ue*.085,0,Ue*ce*.34+.04,.12,.08,.22)}r.a("cyl",Y,0,we+.22,0,.165,.42,.115),r.a("sph",Y,0,we+.41,0,.165,.08,.115),N.v&&(r.a("cyl",N.v,0,we+.24,0,.178,.34,.128),r.a("cyl","#f4f6f8",0,we+.18,0,.182,.05,.132));let Je={su:[2.6,2.6],tel:[2.35,.1],cam:[.6,-.6],av:[1.25,1.25],giu:[2.7,2.7]}[N.k]||[.12,-.12],ct=we+.38;Je.forEach((ce,Ue)=>{let Ee=Ue?1:-1;r.a("cap",Y,Ee*.2,ct-n(ce)*.15,t(ce)*.15,.052,.085,.052,-ce,0,Ee*.13),r.a("sph",F,Ee*.23,ct-n(ce)*.33,t(ce)*.33,.055,.055,.055)}),r.a("cyl",F,0,we+.47,0,.055,.1,.055),r.a("sph",F,0,we+.63,.005,.135,.15,.135);for(let ce of[-.05,.05])r.a("sph","#1d1d22",ce,we+.645,.127,.017,.02,.012);if(N.e)r.a("sph",N.e,0,we+.69,0,.165,.12,.165),r.a("cyl",N.e,0,we+.665,.02,.19,.025,.2);else{let ce=N.h||I(se);r.a("sph",ce,0,we+.69,-.025,.148,.115,.145),N.lu&&r.a("sph",ce,0,we+.58,-.08,.13,.17,.08)}N.z&&r.a("box",N.z,0,we+.24,-.17,.24,.32,.14),r.out()},He=function(r,l,m,y=.2){for(let C of l)for(let N of[-1,1])r.a("cyl","#1b1c1f",C,y,N*m,y,.16,y,u/2),r.a("cyl","#b9bec5",C,y,N*(m+.07),y*.5,.04,y*.5,u/2)},Be=function(r,l,m,y,C,N){r.in(l,m,y,C),r.box(N,0,.16,0,1.75,.36,.84),r.box(N,-.08,.5,0,1,.32,.74),r.box("#27323f",-.08,.53,0,1.03,.25,.66),r.box("#27323f",-.08,.53,0,.84,.25,.76),r.box(N,-.08,.77,0,.94,.05,.72),r.box("#fff6cf",.86,.3,.27,.05,.12,.18),r.box("#fff6cf",.86,.3,-.27,.05,.12,.18),r.box("#c22",-.86,.3,.27,.05,.12,.18),r.box("#c22",-.86,.3,-.27,.05,.12,.18),He(r,[-.53,.55],.38),r.out()},pe=function(r,l,m,y){r.box(l,-.2,.22,0,2.1,1.12,1),r.box(l,1.02,.22,0,.5,.58,.98),r.a("box",l,.92,.98,0,.44,.62,.94,0,0,-.5),r.a("box","#26313e",1.02,.99,0,.36,.44,.84,0,0,-.5),r.box("#26313e",.62,.8,0,.42,.36,1.02),r.box(m,-.2,.52,0,2.12,.2,1.02),y&&(r.box(y,-.5,.82,.51,.36,.12,.03),r.box(y,-.5,.7,.51,.12,.36,.03),r.box(y,-.5,.82,-.51,.36,.12,.03),r.box(y,-.5,.7,-.51,.12,.36,.03)),r.box("#2a6bff",.45,1.34,.24,.2,.13,.3),r.box("#2a6bff",.45,1.34,-.24,.2,.13,.3),r.box("#fff6cf",1.27,.45,.3,.04,.14,.2),r.box("#fff6cf",1.27,.45,-.3,.04,.14,.2),He(r,[-.75,.85],.46,.24)},ve=function(r,l){r.box("#24272c",0,.3,0,3.3,.16,.9),r.box(l,1.25,.36,0,.9,1.1,1.08),r.box("#26313e",1.55,.88,0,.34,.42,.98),r.box("#26313e",1.3,.88,0,.5,.4,1.1),r.box("#fff6cf",1.71,.5,.34,.04,.14,.2),r.box("#fff6cf",1.71,.5,-.34,.04,.14,.2),r.box("#2a6bff",1.2,1.46,0,.22,.13,.8),He(r,[-1.05,-.55,1.15],.48,.27)},Re=function(r){let l=new Me;return r(l),{g:l.geo(),l:[]}},rc=function(r,l,m,y=0,C=0){let N=new gt(r,l);return N.rotation.x=-u/2,N.position.set(y,m,C),N.receiveShadow=!0,ne.add(N),N},Od=function(r,l,m,y){let C=k=>ft===mt[k],N=(k,F)=>{k.visible=F};{let k=m(12);Dd.parent.scale.y=.45+.55*k;let F=2.2+k*1.1+t(l*1.5)*.06;Xr.scale.setScalar(F),Xr.visible=!ft||C(12);let Y=y(f(k*1.2));oc.position.set(p(-43.6,-47.6,Y),3.74,p(28.6,26.6,Y)),oc.rotation.y=-2}{let k=y(m(13));fs.position.y=p(3.35,2.02,k),fs.scale.setScalar(p(4.05,1.5,k))}{let k=y(m(14));ru.rotation.y=p(1.45,0,k);let F=!ft||C(14);N(pu.o,F),N(mu.o,F),F&&(pu.step(r,1),mu.step(r,1))}{let k=y(m(15));Yr[0].rotation.y=-k*1.7,Yr[1].rotation.y=k*1.7,Yr[0].position.x=49.6-.5,Yr[1].position.x=49.6+.5,N(au.o,C(15)),C(15)&&au.step(r,k>.98?.25:1)}{let k=C(16)?m(16):0,F=C(16);ou.forEach((Y,G)=>{Y.material.color.setScalar(F?k>.25+G*.2?.06:1:.32)}),Nd.forEach((Y,G)=>Y.material.color.set(F&&k<.3+G*.3?"#ffe9a8":"#6f6a58")),$r.material.opacity=F?.5*f(k*2-1):0}{let k=m(17);for(let F of cu){let Y=f((k-F.k)/.36),G=f(Y/.3),he=f((Y-.3)/.7);F.g.visible=Y>0,F.g.position.set(p(-2,F.f[0],he),3.74+(Y>0&&Y<1?s(t(l*8+F.k*50))*.06:0),p(p(52,53.6,G),F.f[1],he)),F.g.rotation.y=he>0?he<1?1.2:u*.9:0}}N(cc.o,C(18)||!ft),cc.o.visible&&cc.step(r,C(18)?m(18)>.3?1:.05:.35);{let k=y(m(19)),F=y(f(m(19)*1.4-.4));lc.position.set(p(-39.2,-36.4,k),3.74+(k>0&&k<1?s(t(l*6))*.05:0),p(41.6,40.5,k)),lc.rotation.y=u/2+.15,uc.position.set(p(-38.4,-36.2,F),3.74,p(43.6,42.2,F)),uc.rotation.y=u/2+.5*0}{let k=m(20),F=C(20),Y=F?k:0;lu.scale.setScalar(o(.001,y(f(Y*2)))),lu.visible=Y>.01,Zr.rotation.z=E?0:Y>.02&&Y<.95?t(l*46)*.012:0,Ud.forEach((G,he)=>{let we=(l*.45+he/3)%1;G.visible=Y>.3,G.scale.setScalar(2+we*4),G.material.opacity=(1-we)*.55})}{let k=m(21);{let Y=(l*1.83+.75)%1;Y<xu&&C(21)&&r&&zt.battito(),xu=Y}hu.rotation.x=.12+.12*t(l*e*1.83);let F=y(f(k));hc.position.set(p(-17.3,-19.1,F),3.74,p(51.1,52.9,F)),hc.rotation.y=F<1?-.75:-1.6}{let k=C(22)?y(m(22)):0;du.forEach((F,Y)=>{let G=-44.4+Y*.55,he=-20.8-Y*1.05+1.2,we=-48.9+(Y-2)*.35,Je=-26.9+s(Y-2)*-.5+(Y-2)*-.75;F.position.set(p(G,we,k),8.04+(k>0&&k<1?s(t(l*7+Y))*.05:0),p(he,Je,k)),F.rotation.y=-2.5+(1-k)*t(l*.8+Y)*.35}),dc.position.set(p(-46,-50,k),8.04,p(-22.4,-27.8,k)),dc.rotation.y=-2.4,fc.position.set(p(-45,-50,k)+n(l*.5)*(1-k)*2.4,12.4+t(l*1.3)*.15,p(-24,-28.2,k)+t(l*.5)*(1-k)*2)}{let k=y(m(23));pc.position.set(p(-24.6,-22.9,k),7.06,p(-40,-34.2,k)),pc.rotation.y=k*.25,Fd.forEach((F,Y)=>{let G=(l*.4+Y/3)%1;F.visible=C(23)||!ft,F.scale.setScalar(.3+G*2.4),F.material.opacity=(1-G)*.8,F.quaternion.copy(te.quaternion)})}C(14)?(dn.position.set(15.2,6.6,50),dn.color.set("#ff8a33"),dn.intensity=26+8*t(l*11)+5*t(l*17)):C(16)?(dn.position.set(41,4.9,42.6),dn.color.set("#ffe2a0"),dn.intensity=p(26,9,f(m(16)))):C(22)?(dn.position.set(-49,13,-26),dn.color.set("#dfeaff"),dn.intensity=30):dn.intensity=0},vu=function(){let r=jt/en;return r<.8?a(350,74/Math.tan(.279)/r*.92):a(250,o(178,178*(1.4/r)))},zd=function(){document.body.classList.toggle("lim",!!Fi&&innerWidth>1e3),i("bLim").setAttribute("aria-pressed",!!Fi)},Qr=function(){jt=innerWidth,en=innerHeight,xc=jt<=1e3||en<=520?1:f(a(jt/1440,en/800),1,3)*(Fi?1.16:1),document.documentElement.style.setProperty("--z",xc.toFixed(3)),zd(),re=oe(),W.setPixelRatio(re),W.setSize(jt,en,!1),te.aspect=jt/en,te.updateProjectionMatrix(),ls.value=en*re/(2*Math.tan(te.fov*u/360)),ft||(je.r=vu()*(Gt&&!Kr()?1.28:1))},yu=function(r){let l=i("scheda").getBoundingClientRect(),m=Kr(),y=m?1:o(.35,1-(jt-l.left)/jt),C=m?o(.3,1-l.height/en):1;return a(2.6,o(1,.98/(jt/en*y),.8/C)*(r.id==="casa"?1.12:1))},bu=function(r){i("scheda").classList.toggle("compatta",r),i("leggi").setAttribute("aria-expanded",!r),i("leggi").textContent=r?"Cosa fare e cosa evitare":"Torna alla scena"},Vd=function(){_c();let r=1e9,l=null;Fc();for(let m of Ou){if(m.hidden)continue;let y=m.getBoundingClientRect(),C=c(y.left+22-jt/2,y.top+22-en/2);C<r&&(r=C,l=m)}l&&(l.classList.add("guida"),l.focus({preventScroll:!0}))},on=function(r,l=1){if(r&&(_c(),vc()),bc(),r!==ft&&zt.volo(),ft=r,zt.ambiente(r&&r.id),document.body.classList.toggle("aperta",!!r),i("scheda").hidden=!r||!!Gt,i("spilli").hidden=!!r,j.forEach(F=>F.e.hidden=!0),!r){Object.assign(je,{x:0,y:1,z:0,r:vu()*(Gt&&!Kr()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,"",location.pathname+location.search)}catch(F){}l&&i("scena").focus({preventScroll:!0});return}let[m,y]=r.p,[C,N,k]=r.cam;for(je.x=m,je.z=y,je.y=Oe(m,y)+1.7,r.tg&&([je.x,je.y,je.z]=r.tg),r.id==="coc"&&(je.y=8.2,je.z=-2.4),r.id==="allerta"&&(je.y=8),r.id==="terremoto"&&(je.y=7.8,je.z=-9),r.id==="temporale"&&(je.y=7.6),r.id==="incendio"&&(je.y=10),r.id==="frana"&&(je.y=7.5),r.id==="casa"&&(je.x=9.4,je.z=22,je.y=6.3),r.id==="alluvione"&&(je.x=29.5,je.z=10,je.y=3.4),je.t=N,je.p=k,bu(!0);Mt.t-je.t>u;)Mt.t-=e;for(;je.t-Mt.t>u;)Mt.t+=e;i("tit").textContent=r.t,i("intro").textContent=r.i,i("si").innerHTML=U(r.si),i("no").innerHTML=U(r.no),i("casi").innerHTML=r.c.map(F=>`<details><summary>${F[0]}</summary><ul>${U(F[1])}</ul></details>`).join(""),i("link").innerHTML=`<a href="${kd(r.l[0])}">${r.l[1]}</a>`,i("fonti").innerHTML=(mg[r.id]||[]).map(F=>`<li><a href="${/^https/.test(F[1])?F[1]:Ld+F[1]}">${F[0]}</a></li>`).join(""),i("conta").textContent=`${r.k} di ${mt.length}`,i("corpo").scrollTop=0,Wd(r),je.r=C*yu(r),r.q=0,r.go=0,r.range?(r.go=.75,i("acqua").value=75):r.on&&r.id!=="incendio"&&setTimeout(()=>{ft===r&&!r.toc&&yc(r,1)},E?0:1500),r.toc=0;try{history.replaceState(0,"","#"+r.h)}catch(F){}l&&i("tit").focus({preventScroll:!0})},Wd=function(r){let l=i("azione");if(r.id==="allerta"){l.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${Gd.map((y,C)=>`<button type="button" data-l="${C}" style="background:${["#1fa34a","#ffd21f","#ff9c2b","#c8161f"][C]};color:${C===3?"#fff":"#111"}">${y}</button>`).join("")}</div><p id="esito" role="status"></p>`;let m=y=>{ds=y,i("esito").textContent=Hd[y],l.querySelectorAll("button").forEach((C,N)=>C.setAttribute("aria-pressed",N===y))};l.onclick=y=>{let C=y.target.closest("button");C&&m(+C.dataset.l)},m(ds)}else r.range?(l.onclick=null,l.innerHTML=`<label for="acqua">${r.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`,i("acqua").oninput=m=>{r.go=m.target.value/100,E&&(r.q=r.go)}):(l.innerHTML=`<button type="button">${r.on}</button>`,l.onclick=m=>{m.target.closest("button")&&(r.toc=1,yc(r,r.go?0:1))})},yc=function(r,l){r.go=l,zt.attiva(r.id,l);let m=i("azione").querySelector("button");m&&(m.textContent=l?r.off:r.on),r.id==="incendio"&&(us=l?-1:1),(E||ei)&&(r.q=l)},bc=function(){Oi.pause(),zt.voce(0),clearTimeout(Js),i("ascolta").textContent="Ascolta"},Su=function(){let r=ft;if(!r)return;let l="voci/"+r.h+".mp3";Oi.src.endsWith(l)||(Oi.src=l),Oi.currentTime=0,i("ascolta").textContent="Ferma",zt.voce(1),Oi.play().catch(()=>{zt.voce(0),i("ascolta").textContent="Ascolta",Bi&&(Js=setTimeout(Mc,11e3))})},Mc=function(){if(!Bi)return;let r=V(),l=r.indexOf(ft);if(l===r.length-1){Rn(),on(null);return}on(r[l+1]),Js=setTimeout(Su,1300)},Rn=function(){Bi=0,clearTimeout(Js),i("bTour").setAttribute("aria-pressed",!1),i("bTour").textContent=Mu},Ac=function(r,l){i("gTit").textContent=r,i("gPunti").textContent=l||"",i("gCorpo").scrollTop=0,i("gTit").focus({preventScroll:!0})},wc=function(){_c(),vc(),ms(),Rn(),Gt={menu:1},on(null,0),document.body.classList.add("gioca"),i("gioco").hidden=!1,Yd(),Ac("Come vuoi giocare?")},Yd=function(){let r=(l,m,y)=>`<div class="scelta" role="group" aria-label="${l}"><b>${l}</b><div>${y.map(([C,N])=>`<button type="button" data-c="${m}" data-v="${C}" aria-pressed="${ps[m]===C}">${N}</button>`).join("")}</div></div>`;i("gCorpo").innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><button type="button" class="largo" id="gApri">Gioca a squadre</button><div id="gOpz" hidden>${r("Squadre","s",[[2,"2"],[3,"3"],[4,"4"]])}${r("Domande per squadra","d",[[3,"3"],[4,"4"],[6,"6"]])}${r("Tempo per rispondere","t",[[0,"Libero"],[30,"30 s"],[60,"60 s"]])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p></div>`,i("gPiede").innerHTML='<button type="button" class="via" id="gSquadre" hidden>Inizia la sfida</button>'},ea=function(){ms(),Gt=null,document.body.classList.remove("gioca"),i("gioco").hidden=!0,on(null)},Ec=function(){let r=Gt;if(!r||!r.sq||r.finita)return ea();r.chiede||(r.chiede=[...i("gPiede").childNodes],r.sosp=1,i("gPiede").innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>',i("gResta").focus({preventScroll:!0}))},$d=function(){let r=Gt,l=i("gPiede");l.textContent="",r.chiede.forEach(m=>l.appendChild(m)),r.chiede=null,r.sosp=0},wu=function(){let r=Gt,l=r.l[r.i];r.ruba=0,r.fatta=0,r.no=0,r.chi=r.sq?r.i%r.sq.length:0,on(null,0),i("gCorpo").innerHTML=`${r.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${zi(r.chi)}</p>`:""}${r.i?"":'<p class="come">Leggi e tocca la risposta giusta.</p>'}<p class="sit">${l[1]}</p><div class="risp">${Au([2,3,4]).map(m=>`<button type="button" data-k="${m}">${l[m]}</button>`).join("")}</div><div id="gEsito" role="status"></div>`,i("gPiede").innerHTML="",r.sq&&Cc(),Ac(`Missione ${r.i+1} di ${r.l.length}`,r.sq?"":`Punti: ${r.p}`),r.t&&Eu()},Eu=function(){let r=Gt;ms();let l=r.ruba?Math.ceil(r.t/2):r.t;i("gPunti").textContent=l+" s",i("gPiede").innerHTML='<button type="button" id="gStop">Ferma il tempo</button>',Tc=setInterval(()=>{Gt!==r||r.sosp||document.hidden||(l--,i("gPunti").textContent=l+" s",l>0&&l<=5&&zt.tempo(),l<=0&&(ms(),Cu(0)))},1e3)},Cu=function(r){let l=Gt,m=l.l[l.i],y=r===2,C=mt.find(Y=>Y.id===m[0]);if(l.fatta||l.sosp)return;ms(),l.sq&&(i("gPunti").textContent="");let N=[...i("gCorpo").querySelectorAll(".risp button")],k=(Y,G,he)=>{Y.disabled=!0,Y.className=G,Y.append(he)};if(l.sq&&!y&&!l.ruba){zt.sbagliato(),l.ruba=1,l.no=r;let Y=N.find(he=>+he.dataset.k===r);Y&&k(Y,"ko"," ✗");let G=l.chi;l.chi=(l.chi+1)%l.sq.length,Cc(),i("gTurno").innerHTML=`${r?"Risposta sbagliata":"Tempo scaduto"} per la squadra ${zi(G)}. La squadra ${zi(l.chi)} può rubare 1 punto.`,i("gPiede").innerHTML="",l.t&&Eu(),i("gCorpo").scrollTop=0,i("gTit").focus({preventScroll:!0});return}l.fatta=1,y?zt.giusto():zt.sbagliato();let F=0;y?l.sq?(F=l.ruba?1:2,l.sq[l.chi]+=F):l.p++:l.e.push(C);for(let Y of N){let G=+Y.dataset.k;G===2?k(Y,"ok"," ✓"):G===r?k(Y,"ko"," ✗"):Y.disabled=!0}i("gEsito").innerHTML=`<p><b>${y?"Risposta giusta.":r?"Risposta sbagliata.":"Tempo scaduto."}</b> ${m[5]}</p>`,l.sq?(i("gTurno").innerHTML=y?`${F===1?"1 punto rubato dalla":"2 punti alla"} squadra ${zi(l.chi)}`:"Nessun punto per questa missione",Cc()):i("gPunti").textContent=`Punti: ${l.p}`,i("gPiede").innerHTML=`<button type="button" class="via" id="gAvanti">${l.i<l.l.length-1?l.sq?`Avanti: squadra ${xi[(l.i+1)%l.sq.length][0]}`:"Prossima missione":"Guarda il risultato"}</button>`,on(C,0),i("gAvanti").focus({preventScroll:!0}),i("gEsito").scrollIntoView({block:"nearest"})},Jd=function(){let r=Gt,l=r.l.length;r.finita=1,on(null,0),zt.fine();let m;if(r.sq){let y=o(...r.sq),C=r.sq.map((k,F)=>[k,F]).sort((k,F)=>F[0]-k[0]),N=C.filter(k=>k[0]===y);m=`<p class="vince">${y===0?"Nessun punto: ripassate e riprovate":N.length>1?`Parità fra ${N.map(k=>zi(k[1])).join(" ")}`:`Vince la squadra ${zi(N[0][1])}`}</p><ol class="clas">${C.map(([k,F])=>`<li>${zi(F)}<i><u style="width:${y?k/y*100:0}%;background:${xi[F][1]}"></u></i><b>${Xd(k)}</b></li>`).join("")}</ol>`}else m=`<p class="tot"><b>${r.p}</b> su ${l}</p><p>${r.p===l?"Tutte giuste. Ora spiega queste regole a chi vive con te: anche questo è aiutare il prossimo.":r.p>=7?"Bene: conosci già molte regole importanti.":"Riguarda le schede e riprova: serve a essere pronti davvero."}</p>`;i("gCorpo").innerHTML=m+Zd(r.e),i("gPiede").innerHTML=`<button type="button" class="via" id="gAncora">${r.sq?"Rivincita":"Gioca ancora"}</button><button type="button" id="gFine">Torna al menu</button>`,Ac(r.sq?"Sfida finita":"Partita finita")},Pu=function(r,l){let m=Mt.r*.0011;je.x=f(je.x-(n(Mt.t)*r+t(Mt.t)*l)*m,-60,60),je.z=f(je.z-(-t(Mt.t)*r+n(Mt.t)*l)*m,-60,60)},Kd=function(r){if(Gt)return;let l=130,m=null;for(let y of V()){de.set(y.p[0],Oe(...y.p)+1.5,y.p[1]).project(te);let C=c((de.x+1)*jt/2-r.clientX,(1-de.y)*en/2-r.clientY);C<l&&(l=C,m=y)}m&&(Rn(),on(m,0))},na=function(r){Jr+=r;let l=Jr;Xe.t.value=l;for(let F of mt){let Y=F===ft?1:0;F.a=p(F.a,Y,1-h(-r*2.2)),E&&(F.a=Y);let G={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.17,112:.3,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,"incendio-casa":.8,gas:.6,blackout:.5,scuola:.13,sostanze:.5,animali:.25,"it-alert":.5,defibrillatore:.3,dispersi:.2,sede:.3}[F.id]||1;F.q+=f(F.go-F.q,-r*G*(F.go<F.q?2:1),r*G)}let m=F=>mt[F].q,y=F=>mt[F].a,C=F=>F*F*F*(F*(6*F-15)+10);A.forEach((F,Y)=>{let G=Y===ds;F.material.color.set(qr[Y]).multiplyScalar(G?1:.45),F.scale.x=F.scale.z=G?1.12+.04*t(l*3):.94});{let F=C(m(1));j.forEach(({g:Y,i:G})=>{let he=p(-1.45,1.45,G/6),we=F*1.5;Y.position.set(t(he)*we,.5+F*(.35+n(he)*1.45)+t(l*1.4+G)*.04*F,.12*F),Y.scale.setScalar(.2+F*.8),Y.rotation.y=l*.4*F*0+.15*t(l*.8+G),Y.visible=F>.01})}{let F=o(m(2),0),Y=.3+.7*F;if(Xe.tp.value=ft===mt[2]?F:.25,be.opacity=f(F*1.2)*.94,X.visible=F>.01,Vn.material.opacity=F*.55,Vn.visible=F>.01,X.position.x=-34+(1-F)*-10+t(l*.2),Vn.visible&&r){let we=Vn.geometry.attributes.position.array;for(let Je=0;Je<$s;Je++){let ct=Je*6,ce=we[ct+1]-r*15,Ue=we[ct]+r*4;ce<2.4&&(ce=14,Ue=-47+(Ue+47+13*v(Je,3))%26),we[ct]=Ue,we[ct+1]=ce,we[ct+3]=Ue-.26,we[ct+4]=ce+.95}Vn.geometry.attributes.position.needsUpdate=!0}let G=l%5.2,he=!E&&!ei&&F>.7&&G<.5?g(.5,.05,G):0;Pe.visible=he>.12||E&&F>.7,Se.intensity=he*420,ze.rotation.z=t(l*(1+F))*(.03+.12*F),ze.rotation.x=t(l*.9)*(.02+.08*F)}{let F=m(3),Y=1.35+F*2.05;kn.position.y=Y+t(l*1.7)*.02,kn.material.color.set("#3d86a3").lerp(Lc.set("#a98a5c"),f(F*1.6)),kn.material.opacity=.86+.1*F,Ne.position.y=o(1.62,Y-.28+t(l*1.5)*.04);let G=f((Y-1.9)*1.5);Ne.rotation.set(t(l*1.1)*.05*G,G*.5,t(l*1.3)*.07*G),Ne.position.z=9.6+G*2.2,Qe.position.x=ft===mt[3]?44:p(22,54,.5+.5*t(l*.12))}{let F=m(4);for(let Y of et){let G=C(f((F-Y.k*.6)/(1-Y.k*.6))),he=p(Y.z0,Y.z1,G);Y.m.position.set(Y.x+(Y.x-26)*.35*G,Oe(Y.x+(Y.x-26)*.35*G,he)+.15+s(t(G*u*4+Y.r))*.5*t(G*u),he),Y.m.rotation.x=G*Y.r}Ge.rotation.x=C(f(F*2-.9))*1.15,Ge.rotation.z=C(f(F*2-.9))*.4}{let F=E?0:m(5)*(ft===mt[5]?1:0),Y=F*(.6+.4*t(l*.9));ut.forEach((G,he)=>{G.rotation.z=t(l*13+he*1.7)*.016*Y,G.rotation.x=t(l*11+he)*.009*Y,G.position.x+=[11.6,22.4,23.4,17][he]+t(l*17+he)*.07*Y-G.position.x}),At.visible=m(5)>.5,Dc=F*.05;for(let G of Nt)if(F>.5){G.k+=r*.8;let he=o(0,G.k-G.d),we=o(5.68,G.y-9*he*he);G.m.visible=he>0,G.m.position.set(G.x,we,G.z+a(he,.65)*1.8),G.m.rotation.set(a(he,.65)*7,G.x,0),he>4&&(G.k=0)}else G.k=0,G.m.visible=!1}{let F=l*.42;bt.position.set(-34+n(F)*8,17.5+t(F*2)*.5,-14.5+t(F)*5),bt.rotation.y=-F-u/2,bt.rotation.x=0,wt.rotation.y=l*24,Ye.rotation.z=t(l*2)*.1;let Y=t(F)>.1&&n(F)>-.7;Ve.intensity=60+18*t(l*9)+12*t(l*14),Gr.step(r,1),hs.step(r,1),Ut.step(r,Y?1:0)}{let F=m(7);_t.position.x=p(-11.5,11.5,F),_t.visible=F>.001&&F<.999;let Y=18*(1-F);kt.scale.x=o(.001,1-F),kt.position.x=9-Y/2,Hr.step(r,F>.9&&ft===mt[7]?.12:1)}{let F=m(8),Y=G=>1-(1-f(G))**3;Gn.position.set(p(-30,.1,Y(F*1.25)),p(3.75,3.75,F),42.1),Kt.position.set(p(-42,-4.6,Y(F)),3.75,43),Gn.visible=F>.02,Kt.visible=F>.05,mi.visible=F>.9,Ft.forEach((G,he)=>{let we=(l*.55+he/3)%1;G.scale.setScalar(.35+we*2.1),G.material.opacity=(1-we)*.9*(1-f(F*2)),G.quaternion.copy(te.quaternion)}),ac.step(r,1)}{let F=m(9);for(let Y of Qt){let G=C(f((F-Y.k)/.65)),he=f((F-Y.k)/.65),we=p(11.5,Y.f[0],he),Je=p(36.5-Y.k*8,Y.f[1],he);Y.g.position.set(we,p(Oe(we,Je),3.72,g(14,16,we))+(he>0&&he<1?s(t(l*7+Y.k*40))*.07:0),Je),Y.g.rotation.y=he<1?u/2+.3:Y.k*9-1}}{let F=C(m(10));an.position.y=10.35+F*5.2,an.rotation.y=F*.22}Zt.forEach((F,Y)=>{let G=ft===mt[11]?C(f(m(11)*2-Y*.13)):1;F.scale.set(p(.9,1,G),o(.04,G),p(.9,1,G))}),Od(r,l,m,C),Wr.step(r,ft===mt[4]||ft===mt[5]?1:0),gu.forEach((F,Y)=>{let[G,he]=F.userData,we=G+l*.012;F.position.x=n(we)*he,F.position.z=t(we)*he});let N=mc[ft?ft.id:"x"]||mc.x;ft===mt[0]&&(N=[...Bd[ds],"#fff0d6",.5]),ft===mt[2]&&m(2)<.3&&(N=mc.x);let k=E?1:1-h(-o(r,.016)*2);Pc.copy(ne.background).lerp(Lc.set(N[0]),k),ne.background.copy(Pc),ne.fog.color.copy(Pc),me.intensity=p(me.intensity,N[1],k),me.color.lerp(Lc.set(N[2]),k),ne.environmentIntensity=p(ne.environmentIntensity,N[3],k)},Nu=function(r){let l=E?1:1-h(-r*(ft?2.6:3));for(let he in Mt)Mt[he]=p(Mt[he],je[he],he==="t"||he==="p"?a(1,l*2):l);!ft&&!ei&&!ki.size&&!Bi&&performance.now()-Fu>4e3&&(je.t+=r*.035);let m=t(Mt.p),y=Dc*t(Jr*31),C=Dc*t(Jr*27);te.position.set(Mt.x+Mt.r*m*t(Mt.t)+y,Mt.y+Mt.r*n(Mt.p)+C,Mt.z+Mt.r*m*n(Mt.t)),te.lookAt(Mt.x+y,Mt.y+C,Mt.z);let N=Kr(),k=Gt?i("gioco"):ft?i("scheda"):0,F=k&&N?k.offsetHeight/2:0,Y=k&&!N?en<=520?190:(Gt?213:203)*xc:0;_u=p(_u,1,l),Nc=p(Nc,Y,l),Uc=p(Uc,F,l),te.setViewOffset(jt,en,Nc,Uc,jt,en);let G=f(Mt.r*.62,17,72);if(me.target.position.set(Mt.x,3,Mt.z),me.position.set(Mt.x-46,62,Mt.z+44),s(G-Uu)>.6){Uu=G;let he=me.shadow.camera;he.left=he.bottom=-G,he.right=he.top=G,he.near=5,he.far=230,he.updateProjectionMatrix()}te.updateMatrixWorld()},Fc=function(){ft?ft===mt[1]&&j.forEach(({g:r,e:l,i:m})=>{let y=mt[1].q>.8;l.hidden=!y,y&&(r.getWorldPosition(de),de.y+=m===3?1.15:-.22,de.project(te),l.style.transform=`translate(-50%,0) translate(${(de.x+1)*jt/2}px,${(1-de.y)*en/2}px)`)}):D.forEach((r,l)=>{de.set(r.p[0],r.y,r.p[1]).project(te),Ou[l].style.transform=`translate(${(de.x+1)*jt/2}px,${(1-de.y)*en/2}px)`})},Bu=function(){W.render(ne,te)},ku=function(r){requestAnimationFrame(ku);let l=a(.05,(r-Oc)/1e3||.016),m=r-Oc;Oc=r,na(ei?0:l),Nu(l),Du++%(P?3:2)===0&&(W.shadowMap.needsUpdate=!0),Bu(),Fc(),Du>8&&m<8e3&&!document.hidden&&(ta=p(ta,m>40?1:0,1-h(-a(m,900)/2200)),ta>.7&&(ta=0,ie>.45?(ie*=.78,Qr()):zu&&(zu=0,me.castShadow=!1)))},i=r=>document.getElementById(r),e=Math.PI*2,{sin:t,cos:n,abs:s,min:a,max:o,hypot:c,PI:u,exp:h,floor:d}=Math,f=(r,l=0,m=1)=>a(m,o(l,r)),p=(r,l,m)=>r+(l-r)*m,g=(r,l,m)=>(m=f((m-r)/(l-r)),m*m*(3-2*m)),b=7,_=(r=1,l)=>{b=b*16807%2147483647;let m=b/2147483647;return l===void 0?m*r:r+m*(l-r)},v=(r,l)=>{let m=r*374761393+l*668265263|0;return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},x=(r,l)=>{let m=d(r),y=d(l),C=g(0,1,r-m),N=g(0,1,l-y);return p(p(v(m,y),v(m+1,y),C),p(v(m,y+1),v(m+1,y+1),C),N)*2-1},w=(r,l)=>x(r,l)*.55+x(r*2.1,l*2.1)*.3+x(r*4.3,l*4.3)*.15,E=matchMedia("(prefers-reduced-motion:reduce)").matches,P=a(innerWidth,innerHeight)<600,D=[].concat(...sc.map(r=>r[1])).map(r=>mt.find(l=>l.id===r));sc.forEach((r,l)=>r[1].forEach(m=>mt.find(y=>y.id===m).g=l)),D.forEach((r,l)=>r.k=l+1);let R=a(innerWidth,innerHeight)<600?0:-1;mt.forEach((r,l)=>{r.n=l,r.c=fg[r.id]||[],r.h=r.h||r.id,r.q=0,r.go=0,r.a=0});let U=r=>r.map(l=>`<li>${l}</li>`).join("");i("gruppi").innerHTML=sc.map((r,l)=>`<h3>${r[0]}</h3><ol class="lista">${D.filter(m=>m.g===l).map(m=>`<li><button type="button" data-n="${m.n}">${m.k}. ${m.t}</button></li>`).join("")}</ol>`).join(""),i("spilli").innerHTML=D.map(r=>`<button type="button" data-n="${r.n}" aria-label="${r.k}. ${r.t}"><i class="g${r.g}">${r.k}</i><span>${r.t}</span></button>`).join(""),i("filtri").innerHTML=[["Tutti",0],...sc].map((r,l)=>`<button type="button" data-f="${l-1}">${r[0]}</button>`).join("");let V=()=>R<0?D:D.filter(r=>r.g===R),T=()=>{document.body.classList.toggle("tutti",R<0);for(let r of i("filtri").children)r.setAttribute("aria-pressed",+r.dataset.f===R);for(let r of i("spilli").children)r.hidden=R>=0&&mt[r.dataset.n].g!==R};i("filtri").onclick=r=>{let l=r.target.closest("button");l&&(R=+l.dataset.f,T())},T();let S=i("elenco"),z=()=>S.showModal?S.showModal():S.setAttribute("open","");i("bElenco").onclick=z,i("eChiudi").onclick=()=>S.close?S.close():S.removeAttribute("open");let W;W=new tc({canvas:i("scena"),antialias:!0,powerPreference:"high-performance"});let J=P||(navigator.deviceMemory||8)<=4,ie=1,oe=()=>ie*a(devicePixelRatio||1,P?1.75:2,Math.sqrt((J?19e5:37e5)/(innerWidth*innerHeight))),re=oe();W.setPixelRatio(re),W.shadowMap.enabled=!0,W.shadowMap.type=so,W.shadowMap.autoUpdate=!1,W.toneMapping=fo,W.toneMappingExposure=1.08;let ne=new Os,te=new sn(32,1,1,600);ne.background=new tt("#8fc4e6"),ne.fog=new gr("#8fc4e6",320,760);{let r=new Os,l=new Ki(10,24,12),m=[],y=l.attributes.position,C=new tt("#3f86c4"),N=new tt("#fff3dc"),k=new tt("#6f7a58");for(let Y=0;Y<y.count;Y++){let G=y.getY(Y)/10,he=G>0?N.clone().lerp(C,Math.pow(G,.6)):N.clone().lerp(k,f(-G*3));m.push(he.r,he.g,he.b)}l.setAttribute("color",new lt(m,3)),r.add(new gt(l,new Wt({vertexColors:!0,side:rn})));let F=new qs(W);ne.environment=F.fromScene(r,.03).texture,ne.environmentIntensity=.55}let me=new Lr("#fff0d6",3.1);me.castShadow=!0,me.shadow.mapSize.setScalar(J?2048:4096),me.shadow.bias=-4e-4,me.shadow.normalBias=.04,ne.add(me,me.target);let Se=new ts("#dfe9ff",0,70,1.2);Se.position.set(-33,18,10),ne.add(Se);let Ve=new ts("#ff7a22",0,19,1.4);Ve.position.set(-33,12,-14),ne.add(Ve);let $e={box:new wi(1,1,1),cyl:new Ji(1,1,1,12),con:new Ei(1,1,10),sph:new Ki(1,12,9),ico:new Cr(1,1),cap:new Ar(1,2,3,8)};$e.tet=(()=>{let r=new Bt,l=[-.5,0,.5],m=[.5,0,.5],y=[.5,0,-.5],C=[-.5,0,-.5],N=[-.5,1,0],k=[.5,1,0];return r.setAttribute("position",new lt([l,m,k,l,k,N,y,C,N,y,N,k,C,l,N,m,y,k,l,C,y,l,y,m].flat(),3)),r.computeVertexNormals(),r})();for(let r in $e)$e[r].index&&($e[r]=$e[r].toNonIndexed());let Z=new wn({vertexColors:!0,roughness:.78,metalness:0}),le=new wn({vertexColors:!0,roughness:.35,metalness:.1}),de=new H,Q=new at,ee=new Xt,_e={},Le=r=>_e[r]||(_e[r]=new tt(r));class Me{constructor(){this.p=[],this.n=[],this.c=[],this.st=[new St]}in(l=0,m=0,y=0,C=0,N=1,k=0,F=0){return ee.position.set(l,m,y),ee.rotation.set(k,C,F),ee.scale.setScalar(N),ee.updateMatrix(),this.st.push(this.st.at(-1).clone().multiply(ee.matrix)),this}out(){return this.st.pop(),this}a(l,m,y,C,N,k,F,Y,G=0,he=0,we=0,Je=0){l=$e[l]||l,ee.position.set(y,C,N),ee.rotation.set(G,he,we),ee.scale.set(k,F,Y),ee.updateMatrix();let ct=this.st.at(-1).clone().multiply(ee.matrix);Q.getNormalMatrix(ct);let ce=l.attributes.position,Ue=l.attributes.normal,Ee=Le(m);for(let Fe=0;Fe<ce.count;Fe++){if(de.fromBufferAttribute(ce,Fe),Je){let vt=1+Je*(v(d(de.x*9+y*31),d(de.y*9+de.z*17+N*13))-.5);de.multiplyScalar(vt)}de.applyMatrix4(ct),this.p.push(de.x,de.y,de.z),de.fromBufferAttribute(Ue,Fe).applyMatrix3(Q).normalize(),this.n.push(de.x,de.y,de.z),this.c.push(Ee.r,Ee.g,Ee.b)}return this}box(l,m,y,C,N,k,F,Y=0,G=0,he=0){return this.a("box",l,m,y+k/2,C,N,k,F,G,Y,he)}cyl(l,m,y,C,N,k,F){return F===void 0?this.a("cyl",l,m,y+k/2,C,N,k,N):this.a("cyl",l,m,y+k/2,C,N,k,F)}geo(){let l=new Bt;return l.setAttribute("position",new lt(this.p,3)),l.setAttribute("normal",new lt(this.n,3)),l.setAttribute("color",new lt(this.c,3)),l}mesh(l=ne,m=Z){let y=new gt(this.geo(),m);return y.castShadow=y.receiveShadow=!0,l.add(y),y}}let ye=(r,l,m,y=ne)=>{let C=new ai;return C.position.set(r,l,m),y.add(C),C},Et=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7]],rt=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]],Ct=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41]],O=(r,l,m)=>{let y=1e9;for(let C=1;C<m.length;C++){let[N,k]=m[C-1],[F,Y]=m[C],G=F-N,he=Y-k,we=f(((r-N)*G+(l-k)*he)/(G*G+he*he));y=a(y,c(r-N-G*we,l-k-he*we))}return y},ot=(r,l,m,y,C)=>h(-((r-m)**2+(l-y)**2)/(2*C*C)),Tt=r=>63+x(n(r)*4+9,t(r)*4)*2.2+x(n(r)*13,t(r)*13+5)*.8;{let r=J?110:150,l=J?260:360,m=[],y=[],C=[];for(let ce=0;ce<=r;ce++)for(let Ue=0;Ue<=l;Ue++){let Ee=Ue/l*e,Fe=Tt(Ee)*ce/r,vt=n(Ee)*Fe,tn=t(Ee)*Fe;m.push(vt,Oe(vt,tn),tn),y.push(vt/136+.5,.5-tn/136)}for(let ce=0;ce<r;ce++)for(let Ue=0;Ue<l;Ue++){let Ee=ce*(l+1)+Ue,Fe=Ee+l+1;C.push(Ee,Ee+1,Fe,Fe,Ee+1,Fe+1)}let N=new Bt;N.setAttribute("position",new lt(m,3)),N.setAttribute("uv",new lt(y,2)),N.setIndex(C),N.computeVertexNormals();let k=new gt(N,new wn({map:ke(),roughness:.95}));k.receiveShadow=k.castShadow=!0,ne.add(k);let F=[],Y=[],G=[],he=46,we=["#5d7a37","#6b4a2c","#8a6238","#a8794a","#7c5a3e","#b08d63","#8d7358","#6d5c4e","#5b5048"].map(ce=>new tt(ce));for(let ce=0;ce<=he;ce++)for(let Ue=0;Ue<=l;Ue++){let Ee=Ue/l*e,Fe=ce/he,vt=n(Ee),tn=t(Ee),fn=Tt(Ee),cn=Oe(vt*fn,tn*fn),Mn=x(Ee*26,Fe*7)*.9+x(Ee*70,Fe*22)*.45+s(x(Ee*11+3,Fe*2))*2.6*Fe,Hn=fn*(1-.62*Math.pow(Fe,1.7))+(ce?Mn*(1.1+Fe*2):0),Vi=p(cn,-24-5*x(Ee*5,2),Math.pow(Fe,1.05));F.push(vt*Hn,Vi,tn*Hn);let Bc=f(Fe*1.25)*7.4+x(Ee*8,Fe*3)*.55+.75*(ce>0),Qd=f(d(Bc),0,8),zc=we[ce<1?0:Qd].clone().multiplyScalar(.82+.3*v(Ue,ce)+.18*Mn);Y.push(zc.r,zc.g,zc.b)}for(let ce=0;ce<he;ce++)for(let Ue=0;Ue<l;Ue++){let Ee=ce*(l+1)+Ue,Fe=Ee+l+1;G.push(Ee,Ee+1,Fe,Fe,Ee+1,Fe+1)}let Je=new Bt;Je.setAttribute("position",new lt(F,3)),Je.setAttribute("color",new lt(Y,3)),Je.setIndex(G),Je=Je.toNonIndexed(),Je.computeVertexNormals();let ct=new gt(Je,new wn({vertexColors:!0,roughness:1}));ct.castShadow=ct.receiveShadow=!0,ne.add(ct)}let Dt=["#e9c98f","#e2a878","#f0dcb4","#d98f6a","#efd0a0","#e8b9a0","#f3e6cc"],qe=["#b2543a","#a3492f","#bd6545"],st=["#c0392b","#2e86ab","#f2b134","#6a4c93","#3b8f5a","#e07a5f","#4a6fa5","#d9d4c7"],I=r=>r[d(_(r.length))],fe=["#f0c9a4","#d9a07a","#a86f4b","#f3d3b5"],se=["#3a2a20","#6b4426","#1f1a18","#b58a4c","#8c8c8c"],xe=(r,l,m,y,C,N)=>ue(r,l,m,y,C,{k:N,c:"#16479a",g:"#16479a",v:"#ff7a1a",e:_()<.6?"#ffffff":0,s:1.05}),Xe={t:{value:0},tp:{value:0}},Ze=Z.clone();Ze.onBeforeCompile=r=>{r.uniforms.uT=Xe.t,r.uniforms.uTp=Xe.tp,r.vertexShader=`uniform float uT,uTp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};let Ke={abete:Re(r=>{r.cyl("#6b4a30",0,0,0,.12,.8);for(let l=0;l<5;l++)r.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][l],0,.95+l*.46,0,.86-l*.15,.85,.86-l*.15,0,l,0,.16)}),neve:Re(r=>{r.cyl("#5d4433",0,0,0,.12,.8);for(let l=0;l<5;l++)r.a("con","#3a6248",0,.9+l*.46,0,.86-l*.15,.8,.86-l*.15,0,l),r.a("con","#f4f8ff",0,1.06+l*.46,0,.74-l*.13,.66,.74-l*.13,0,l,0,.15)}),foglia:Re(r=>{r.cyl("#6e4e34",0,0,0,.13,1.3),r.a("cyl","#6e4e34",.2,1.2,0,.06,.7,.06,0,0,-.7),[[0,1.9,0,.8,"#5c8a3a"],[.5,1.6,.2,.55,"#6b9a43"],[-.45,1.65,.25,.56,"#547f35"],[.05,1.55,-.5,.55,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([l,m,y,C,N])=>r.a("ico",N,l,m,y,C,C*.86,C,0,l*9,0,.3))}),pino:Re(r=>{r.a("cyl","#8a5f42",.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let l=0;l<5;l++)r.a("cyl","#7c553b",.12+n(l*1.26)*.35,2.75,t(l*1.26)*.35,.04,.8,.04,t(l*1.26)*.8,0,-n(l*1.26)*.8);[[.1,3.15,0,1.05,"#3f7038"],[.75,3.05,.3,.62,"#4a7f41"],[-.6,3.05,.2,.66,"#376533"],[.1,3.05,-.7,.62,"#366331"],[.15,3.4,.1,.6,"#5a9049"]].forEach(([l,m,y,C,N])=>r.a("ico",N,l,m,y,C,C*.42,C,0,l*7,0,.28))}),cipresso:Re(r=>{r.cyl("#5d4433",0,0,0,.09,.5),r.a("ico","#2f5534",0,1.75,0,.36,1.5,.36,0,0,0,.22),r.a("ico","#3b6540",.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),secco:Re(r=>{r.cyl("#2a211d",0,0,0,.1,2);for(let l=0;l<7;l++)r.a("cyl","#2f2621",n(l*2.1)*.22,.9+l*.2,t(l*2.1)*.22,.03,.7-l*.05,.03,t(l*2.1)*.9,0,-n(l*2.1)*.9)})},B=(r,l,m,y=1)=>Ke[r].l.push([l,Oe(l,m)-.06,m,y*_(.8,1.2),_(e)]),Ce=mt.filter(r=>!["incendio","coc","temporale"].includes(r.id)).map(r=>{let[l,m,y]=r.cam,C=r.tg?r.tg[0]:r.p[0],N=r.tg?r.tg[2]:r.p[1],k=l*t(y)*1.05;return[[C,N],[C+t(m)*k,N+n(m)*k]]}),Te=[...rt,[[44,-26],[50,-22],[57,-19.5],[70,-18]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]],Ae=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]],ge=(r,l,m=1.9)=>c(r,l)<60.5&&O(r,l,Ct)>3.6&&c((r+36)/1.15,l-10)>10.6&&Te.every(y=>O(r,l,y)>m)&&Ae.every(([y,C,N])=>c(r-y,l-C)>N)&&Et.every(([y,C,,N])=>c(r-y,l-C)>N+.6)&&Ce.every(y=>O(r,l,y)>2.7)&&c(r-10,l-26)>5.5&&c(r-27,l-20)>4,L=new Me,De=(r,l)=>Oe(r,l),nt=[0,-3.2];[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([r,l,m,y,C,N])=>ae(L,r,7,l,m,y,C,N)),L.in(-7.3,7,-2.2,.45),L.box("#efe0c2",0,-1,0,2.8,4,4.2),$(L,2.8,4.2,3,"#b2543a"),L.box("#e6d3ae",0,-1,2.15,3,4.9,.24),L.a("tet","#e6d3ae",0,3.9,2.15,3.2,1,.3),L.box("#5a3825",0,0,2.26,.8,1.5,.12),L.a("cyl","#33506b",0,2.6,2.28,.42,.1,.42,u/2),L.a("cyl","#f5ead6",0,2.6,2.26,.54,.08,.54,u/2),L.box("#efe0c2",-2,-1,-.9,1.25,7.6,1.25),L.box("#33302c",-2,5.2,-.9,.6,.9,1.3),L.box("#33302c",-2,5.2,-.9,1.3,.9,.6),L.box("#f5ead6",-2,6.5,-.9,1.5,.16,1.5),L.a("con","#b2543a",-2,7.35,-.9,1.05,1.5,1.05,0,.3),L.box("#d8b04a",-2,8.05,-.9,.05,.6,.05),L.box("#d8b04a",-2,8.35,-.9,.3,.05,.05),L.out(),L.cyl("#d9cdb8",0,7,5.4,1.35,.35),L.cyl("#5aa9d6",0,7.3,5.4,1.15,.08),L.cyl("#d9cdb8",0,7,5.4,.2,1.1),L.cyl("#d9cdb8",0,8,5.4,.55,.12),L.a("sph","#d9cdb8",0,8.3,5.4,.17,.22,.17);let Lt=(r,l)=>{let m=De(r,l);L.cyl("#2d3b45",r,m,l,.05,1.9),L.a("sph","#fff3c4",r,m+2,l,.16,.18,.16),L.a("con","#2d3b45",r,m+2.2,l,.2,.12,.2)};[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(r=>Lt(...r));for(let[r,l,m]of[[-2.6,5.4,u/2],[2.6,5.4,-u/2],[-1.6,8,u],[1.6,8,u]])L.in(r,7,l,m),L.box("#8a5a36",0,.26,0,1.1,.07,.36),L.box("#8a5a36",0,.42,-.17,1.1,.26,.06),L.box("#333",-.4,0,0,.07,.28,.3),L.box("#333",.4,0,0,.07,.28,.3),L.out();ue(L,-1.8,7,4.3,2,{}),ue(L,2.2,7,3.4,-1,{lu:1}),ue(L,1.7,7,3,1.6,{}),xe(L,-2.6,7,.9,.3),xe(L,2.9,7,.8,-.4),[[-7,36.5,.1,3,2.6,2],[-7.3,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([r,l,m,y,C,N])=>ae(L,r,a(De(r+y/2,l),De(r-y/2,l),De(r,l+C/2)),l,m,y,C,N)),[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([r,l,m,y,C,N])=>ae(L,r,9,l,m,y,C,N,{neve:1})),ue(L,-2.6,9,-28,.4,{c:"#c0392b",k:"av"}),L.a("cyl","#8a5a36",-2.45,9.5,-27.6,.03,1,.03,.7),L.a("box","#7d8790",-2.3,9.12,-27.2,.34,.05,.3,.4),L.a("sph","#fff",5.6,9.35,-27.7,.42,.42,.42),L.a("sph","#fff",5.6,9.95,-27.7,.3,.3,.3),L.a("con","#f08a24",5.6,9.98,-27.33,.05,.26,.05,u/2),L.cyl("#222",5.6,10.2,-27.7,.22,.22),L.cyl("#222",5.6,10.2,-27.7,.32,.03);{for(let l=20;l<=63;l+=1)L.box(l%2?"#c4a77d":"#b99a70",l,4.35,9,1.01,.5,2);L.box("#9a8f80",41.5,4.85,9,44,.14,1.7);for(let l of[-.4,.4])L.box("#5b5f66",41.5,5,9+l,44,.08,.09);for(let l=20;l<63;l+=.7)L.box("#6b4c33",l,4.96,9,.18,.06,1.3);for(let l of[-1,1])L.box("#d3bb92",41.5,4.85,9+l,44,.3,.12);for(let l of[20.2,26,32,34,39.6,44.5,49.8,55,60.4])L.box("#b99a70",l,-1,9,.9,5.5,1.7),L.box("#d3bb92",l,3.9,9,1.3,.45,1.9);L.in(19,4.6,9,0),L.box("#e9c98f",-1.6,-2.5,0,3,4.6,2.6),L.in(-1.6,0,0),$(L,3,2.6,2.1,"#a3492f"),L.out(),M(L,-2.2,.7,1.3,0),M(L,-1,.7,1.3,0),L.out()}ae(L,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:"#f0dcb4"}),ae(L,24.6,2.5,4.4,-.1,3,2.8,2,{m:"#d98f6a"}),ae(L,33,2.5,2.6,0,2.6,2.4,2,{m:"#e9c98f"}),ae(L,33.6,a(2.5,Oe(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:"#e8b9a0"}),ue(L,24.6,5.62,14,.6,{k:"su",c:"#c0392b"}),ue(L,25.5,5.62,13.9,.9,{k:"su",c:"#f2b134",s:.72}),ue(L,25.6,5.62,12.8,.8,{c:"#2e86ab",lu:1}),L.in(27.2,2.5,14.2),L.cyl("#888",0,0,0,.05,1.9),L.a("con","#fff",0,2.2,0,.5,.8,.04,0,0,0),L.a("con","#d3202a",0,2.2,-.03,.62,.98,.04),L.out();{let r=De(-24.5,14);ae(L,-24.8,r,13.4,-.9,3,2.6,1,{m:"#f0dcb4"});for(let l=0;l<7;l++)L.box("#9b7350",-28.2-l*.42,2.6,6.2,.36,.1,1);for(let l of[-28.2,-29.5,-30.7])for(let m of[-.42,.42])L.cyl("#6b4c33",l,1,6.2+m,.06,1.8);for(let l=0;l<4;l++){let m=-28-l*1.3,y=17.8+l*.5,C=De(m,y);L.cyl("#ddd",m,C,y,.03,1.2),L.a("con",l%2?"#e4572e":"#2e86ab",m,C+1.3,y,.62,.3,.62)}ue(L,-26.6,De(-26.6,15.2),15.2,1.1,{k:"cam",c:"#f2b134"}),ue(L,-27.5,De(-27.5,14.6),14.6,1.2,{k:"cam",c:"#c0392b",s:.75})}{L.in(-13,5.4,16),L.cyl("#d5d9dd",0,-.4,0,3,.46),L.cyl("#eef1f4",0,0,0,2.7,.1),L.box("#27333f",0,0,-.5,1.7,.3,1),L.box("#27333f",0,.3,-.5,1.5,5.1,.6),L.in(-2,.1,.5),L.cyl("#e8ecf0",0,0,0,.05,2.4),L.box("#e8ecf0",0,2.35,0,1,.05,.05),L.a("con","#c0392b",.55,2.38,0,.12,.4,.12,0,0,-u/2),L.box("#fff",0,1.1,0,.46,.5,.46);for(let r=0;r<4;r++)L.box("#cfd6dc",0,1.15+r*.12,0,.54,.04,.54);L.out(),L.in(2,.1,.4),L.cyl("#9aa3ab",0,0,0,.2,.7),L.cyl("#dfe5ea",0,.7,0,.24,.16),L.out(),ue(L,1,.1,1.4,-.5,{c:"#2e86ab",k:"av"}),ue(L,-.6,.1,1.6,.3,{c:"#c0392b",s:.75}),L.out()}{L.in(27.2,3.7,31.4),L.cyl("#9aa3ab",0,0,0,.07,3),L.box("#fff",0,2.5,.06,2.1,1.5,.08),L.box("#0a8a43",0,2.57,.1,1.96,1.36,.06);for(let[r,l]of[[-.5,.9],[0,1.1],[.5,.9]])L.a("sph","#fff",r,3.52*l+(1-l)*2.7,.15,.12,.12,.04),L.box("#fff",r,2.85,.14,.2,.5*l,.03);for(let[r,l,m]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])L.box("#fff",r,l-.1,.14,.22,.07,.03,0,0,m);L.out(),L.in(24.5,3.7,32.6),L.box("#e8ecf0",0,.55,0,1.8,.07,.7);for(let r of[-.8,.8])L.box("#8b949c",r,0,0,.06,.56,.6);L.box("#fff",-.4,.62,0,.3,.03,.4),L.box("#fff",.2,.62,.1,.3,.03,.4),L.out(),xe(L,24.1,3.7,32,0),xe(L,25.1,3.7,32,0),L.in(24.5,3.7,32.3);for(let r of[-1.4,1.4])for(let l of[-1,1.1])L.cyl("#cdd3d8",r,0,l,.04,2.1);L.a("con","#1f5fbf",0,2.5,.05,2.05,.9,1.6,0,u/10),L.out();for(let[r,l]of[[17.3,"#d9d4c7"],[19.9,"#3b6ea5"]])Be(L,r,3.7,29.8,u/2,l);[[18.4,33.6],[19.2,35.4],[20.6,34.2],[21.6,36],[23,35.2],[26,35.6],[18,36.2]].forEach(([r,l])=>ue(L,r,3.7,l,_(-.6,.6),{lu:_()<.5,s:_()<.25?.72:1}))}Be(L,3.4,3.72,41.9,.5,"#c0392b"),Be(L,5.6,3.72,41.1,2.6,"#e8e6df"),ue(L,1.2,3.72,39.6,.25,{k:"tel",c:"#f2b134",s:1.15}),L.box("#111",1.02,4.47,39.9,.07,.17,.03),ue(L,4.4,3.72,39.9,-.4,{k:"giu",c:"#2e86ab"}),ue(L,4.95,3.72,40,-1,{lu:1,c:"#6a4c93"}),L.a("con","#d3202a",6.9,3.95,42.2,.3,.5,.03);{let r=0;for(let l=0;l<16e3&&r<(J?520:830);l++){let m=_(-61,61),y=_(-61,61);if(!ge(m,y))continue;let C=Oe(m,y),N=c(m+36,y+17)<14,k=c(m+36,y-10)<17;if(C>17||c(m-26,y+28)<7.5&&s(m-26)<4.6||!N&&!k&&w(m*.12+3,y*.12)<-.02&&_()<.86)continue;let F=C>9.8&&s(m+4)<16&&y<-22;B(F?"neve":N?_()<.7?"abete":"pino":y<-20?"abete":I(["foglia","foglia","pino","cipresso","foglia"]),m,y,N?1.05:.95),r++}for(let l=0;l<9;l++)B("cipresso",-6+n(l*.7+2.4)*0-l*0,0,0),Ke.cipresso.l.pop();[[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([l,m])=>B("foglia",l,m,.75));for(let l=0;l<6;l++)B("cipresso",-2.2+l%2*2.9-(l>3?1.5:0),14.5+l*1.9,.9);for(let l=0;l<5;l++)B("pino",-28+l*0+_(-1,1),23+l*1.6,1);for(let[l,m]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])B("secco",l,m,1.1)}let Rt=new St,Cn=new tt;for(let r in Ke){let l=Ke[r],m=new yr(l.g,Ze,o(1,l.l.length));m.count=l.l.length,l.l.forEach(([y,C,N,k,F],Y)=>{ee.position.set(y,C,N),ee.rotation.set(0,F,0),ee.scale.setScalar(k),ee.updateMatrix(),m.setMatrixAt(Y,ee.matrix),m.setColorAt(Y,Cn.setHSL(.1+_(.08),.35,_(.72,1)))}),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,ne.add(m)}for(let r=0;r<520;r++){let l=_(-60,60),m=_(-60,60);!ge(l,m,1.3)||Oe(l,m)>9||(_()<.6?L.a("ico",I(["#6f9a45","#5b8438","#86a852"]),l,Oe(l,m)+.1,m,_(.2,.4),_(.16,.3),_(.2,.4),0,_(6),0,.3):L.a("ico",I(["#9a9184","#857d72"]),l,Oe(l,m)+.03,m,_(.12,.34),_(.1,.24),_(.12,.3),0,_(6),0,.4))}for(let r=0;r<8;r++)for(let l=0;l<7;l++){let m=14.2+r*.8,y=11.6+l*.8;L.a("ico","#5f8a35",m,Oe(m,y)+.28,y,.2,.26,.34,0,r+l,0,.3)}L.mesh();let vn=(r,l=.86)=>new ji({color:r,roughness:.12,metalness:0,transparent:!0,opacity:l,clearcoat:.6,envMapIntensity:1.5}),Ni=rc(new Jn(25,22,40,36),vn("#2f7fa8"),2.35,-36,10);{let r=Ni.geometry.attributes.position,l=Ni.geometry.index.array,m=[];for(let y=0;y<l.length;y+=3){let C=1;for(let N=0;N<3;N++)(c(r.getX(l[y+N])/1.15,r.getY(l[y+N]))>10.4||c(r.getX(l[y+N])-36,10-r.getY(l[y+N]))>60)&&(C=0);C&&m.push(l[y],l[y+1],l[y+2])}Ni.geometry.setIndex(m)}let kn;{let r=[],l=[],m=new Er(Ct.map(([k,F])=>new H(k,0,F))),y=70;for(let k=0;k<=y;k++){let F=m.getPoint(k/y),Y=m.getTangent(k/y);for(let G=0;G<=6;G++){let he=(G/6-.5)*6.4*(k<4?k/4:1),we=F.x-Y.z*he,Je=F.z+Y.x*he,ct=c(we,Je),ce=Tt(Math.atan2(Je,we))+.15,Ue=ct>ce?ce/ct:1;r.push(we*Ue,0,Je*Ue)}}for(let k=0;k<y;k++)for(let F=0;F<6;F++){let Y=k*7+F,G=Y+7;l.push(Y,G,Y+1,G,G+1,Y+1)}let C=r.length/3;r.push(30.5,0,9);for(let k=0;k<=48;k++){let F=k/48*e;r.push(30.5+n(F)*10.4,0,9+t(F)*11),k&&l.push(C,C+k+1,C+k)}let N=new Bt;N.setAttribute("position",new lt(r,3)),N.setIndex(l),N.computeVertexNormals(),kn=new gt(N,new ji({color:"#3d86a3",roughness:.14,transparent:!0,opacity:.88,clearcoat:.5,side:mn,envMapIntensity:1.4})),kn.receiveShadow=!0,ne.add(kn)}let Ln=r=>{r.onBeforeCompile=l=>{l.uniforms.uT=Xe.t,l.vertexShader=`varying vec3 vMo;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMo=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 vMo;uniform float uT;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};Ln(Ni.material),Ln(kn.material);let ls={value:1};class yn{constructor(l,m,y,C){this.n=l,this.v=Array.from({length:l},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0})),this.nasci=y,this.muovi=C;let N=this.g=new Bt;this.P=new Float32Array(l*3),this.C=new Float32Array(l*4),this.D=new Float32Array(l),N.setAttribute("position",new qt(this.P,3)),N.setAttribute("col",new qt(this.C,4)),N.setAttribute("dim",new qt(this.D,1)),this.o=new Mr(N,new _n({uniforms:{uS:ls},transparent:!0,depthWrite:!1,blending:m?Ii:li,vertexShader:"attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,ne.add(this.o)}step(l,m){for(let y=0;y<this.n;y++){let C=this.v[y];C.l-=l,C.l<=0?_()<m?this.nasci(C,y):(C.a=0,C.l=_(.3)):this.muovi(C,l),this.P[y*3]=C.x,this.P[y*3+1]=C.y,this.P[y*3+2]=C.z,this.C.set([C.r,C.g,C.b,C.a],y*4),this.D[y]=C.s}for(let y in this.g.attributes)this.g.attributes[y].needsUpdate=!0}}let us=1,Ui=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]],Gr=new yn(P?130:210,1,r=>{let l=I(Ui);r.x=l[0]+_(-1.1,1.1),r.z=l[1]+_(-1.1,1.1),r.y=Oe(r.x,r.z)+_(0,1.4),r.m=r.l=_(.5,1.1),r.s=_(1,2),r.r=1,r.g=_(.25,.5),r.b=.05,r.a=.8},(r,l)=>{r.y+=l*2.6,r.x+=l*us*1.3;let m=r.l/r.m;r.s*=1-l*.9,r.a=.6*m,r.g=.12+.42*m}),hs=new yn(P?110:170,0,r=>{let l=I(Ui);r.x=l[0]+_(-1,1),r.z=l[1]+_(-1,1),r.y=Oe(r.x,r.z)+2.4,r.m=r.l=_(3,6),r.s=2,r.q=_(.7,1.3);let m=_(.16,.4);r.r=r.g=r.b=m,r.a=0},(r,l)=>{let m=1-r.l/r.m;r.y+=l*2.1*r.q,r.x+=l*us*(1.2+m*3.2)*r.q,r.z+=l*_(-.4,.4),r.s=2+m*5,r.a=.42*g(0,.12,m)*(1-m)}),Hr=new yn(P?380:650,0,r=>{r.x=_(-13,11),r.z=_(-39,-17),r.y=_(11,21),r.l=9,r.s=_(.13,.3),r.r=r.g=r.b=1,r.a=.95,r.f=_(6),r.w=_(1.1,2)},(r,l)=>{r.y-=l*r.w,r.x+=l*t(r.f+=l)*.6,r.y<9&&(r.l=0)}),Wr=new yn(150,0,r=>{(mt[5].go>.05&&ft===mt[5]?0:1)?(r.x=26+_(-3,3),r.z=p(-32,-20,mt[4].q)+_(-1.5,1.5),r.y=Oe(r.x,r.z)+.5,r.a=mt[4].q>.02&&mt[4].q<.9?.24:0):(r.x=17+_(-6,6),r.z=-6+_(-3,3),r.y=5.6+_(0,.4),r.a=.17),r.a0=r.a,r.m=r.l=_(1,2.2),r.s=_(1,2.4),r.r=.62,r.g=.5,r.b=.38},(r,l)=>{r.y+=l*.7,r.s+=l*1.2,r.a=r.a0*r.l/r.m}),ac=new yn(36,0,r=>{r.x=4.15,r.z=41.45,r.y=4.3,r.m=r.l=_(1.5,3),r.s=.5,r.r=r.g=r.b=.75,r.a=.4},(r,l)=>{let m=1-r.l/r.m;r.y+=l*1.1,r.x+=l*.35,r.s=.5+m*1.6,r.a=.4*(1-m)}),$s=P?420:700,Vn=new br(new Bt,new zs({color:"#d6e8f7",transparent:!0,opacity:0}));{let r=new Float32Array($s*6);for(let l=0;l<$s;l++){let m=_(-47,-21),y=_(-2,24),C=_(2,15);r.set([m,C,y,m+.28,C-.95,y],l*6)}Vn.geometry.setAttribute("position",new qt(r,3)),Vn.frustumCulled=!1,ne.add(Vn)}let We=(r,l,m)=>{let y=new Me;return l(y),y.mesh(r,m)},qr=["#00b84a","#ffe500","#ff7a00","#f0001c"],ds=1,A=qr.map((r,l)=>{let m=new gt(new Ji(.5,.5,.16,28),new Wt({color:r,toneMapped:!1,fog:!1}));return m.rotation.x=u/2,m.position.set(-13,10.2-l*1.22,15.86),ne.add(m),m}),q=(r,l,m,y,C,N,k)=>{r.box(N,0,-.12,0,l,.12,m),r.box(C,0,0,-m/2+.06,l,y,.12);for(let F of[-1,1])r.box(C,F*(l/2-.06),0,0,.12,y,m);k(r)};We(ne,r=>{r.in(3.4,4.6,18.6,.12),r.box("#b9aa92",0,-1,0,5,1,3.6),q(r,5,3.6,1.7,"#f3e2c0","#b98a5b",l=>{l.box("#fff",-1.8,0,-1.4,1,.75,.6),l.box("#c9ced3",-.9,0,-1.4,.7,1.3,.6),l.box("#8a5a36",.6,.62,-.2,1.3,.08,.8);for(let m of[.05,1.15])for(let y of[-.5,.1])l.box("#8a5a36",m,0,y,.07,.62,.07);ue(l,.6,0,-.95,0,{c:"#2e86ab",k:"av"}),ue(l,1.6,0,.1,-1.3,{c:"#6a4c93",lu:1,k:"av"}),ue(l,-.3,0,.3,.9,{c:"#f2b134",s:.7}),l.box("#fff",.5,.7,-.15,.5,.02,.35),l.box("#5a3825",2.38,0,.9,.1,1.3,.7),l.box("#33506b",-1.4,.8,-1.7,.7,.6,.05)}),r.in(0,1.82,0),q(r,5,3.6,1.6,"#e7c9b0","#a87848",l=>{l.box("#eae6dc",-1.5,0,-.8,1.2,.4,1.9),l.box("#3b6ea5",-1.5,.4,-.5,1.24,.08,1.3),l.box("#fff",-1.5,.4,-1.45,.8,.14,.35),l.box("#8a5a36",1.6,0,-1.45,1,1.35,.5),l.box("#33506b",.3,.6,-1.7,.8,.7,.05),l.box("#c0392b",.7,.01,.3,1.4,.02,1)}),r.in(0,1.6,-.4),$(r,5,3.6,0,"#b2543a"),r.out(),r.out(),r.out()});let K=ye(9.9,4.45,22.6);K.scale.setScalar(1.5),We(K,r=>{r.a("cap","#e8590c",0,.55,0,.42,.24,.3),r.box("#e8590c",0,.02,0,.8,.62,.52),r.box("#c44a00",0,.1,.27,.6,.42,.14),r.box("#ffe08a",0,.36,.35,.5,.05,.02);for(let l of[-1,1])r.box("#5b2a0c",l*.22,.1,-.29,.1,.8,.06);r.cyl("#d8d2c0",0,-.06,0,1,.06)});let j=[["Acqua",r=>{r.cyl("#6fc3ee",0,0,0,.12,.5),r.cyl("#1f6fb2",0,.5,0,.06,.1)}],["Torcia",r=>{r.cyl("#333",0,0,0,.08,.4),r.cyl("#f2b134",0,.4,0,.13,.14)}],["Radio a pile",r=>{r.box("#b5322a",0,0,0,.5,.32,.16),r.a("cyl","#222",-.12,.16,.09,.1,.03,.1,u/2),r.cyl("#ddd",.2,.3,0,.012,.4)}],["Pronto soccorso",r=>{r.box("#fff",0,0,0,.5,.36,.2),r.box("#0a8a43",0,.15,.11,.24,.07,.02),r.box("#0a8a43",0,.065,.11,.07,.24,.02)}],["Medicine",r=>{r.cyl("#f08a24",0,0,0,.12,.3),r.cyl("#fff",0,.3,0,.13,.09)}],["Documenti",r=>{r.box("#1d4f91",0,0,0,.38,.5,.05),r.box("#e9d9a0",0,.18,.03,.2,.14,.01)}],["Cibo",r=>{r.cyl("#c9ced3",0,0,0,.16,.3),r.cyl("#3b8f5a",0,.05,0,.163,.2)}]].map(([r,l],m)=>{let y=ye(0,.5,0,K);We(y,l);let C=document.createElement("b");return C.textContent=r,C.hidden=!0,i("targhe").append(C),{g:y,e:C,i:m}}),X=ye(-34,14.5,10),be=new wn({color:"#5f6b7a",roughness:1,transparent:!0,opacity:0});for(let r=0;r<26;r++){let l=new gt($e.sph,be);l.position.set(_(-9,9),_(-.8,1.6),_(-7,7)),l.scale.set(_(2,4),_(1.2,2.1),_(2,3.4)),X.add(l)}let Pe=new gt((()=>{let r=new Me,l=0,m=0;for(let y=0;y<7;y++){let C=l+_(-1.1,1.1),N=m-1.65,k=c(C-l,N-m);r.a("box","#fff",(l+C)/2,(m+N)/2,0,.16,k+.1,.16,0,0,-Math.atan2(C-l,m-N)*-1),l=C,m=N}return r.geo()})(),new Wt({color:"#fdfbe6"}));Pe.position.set(-38,14,8),ne.add(Pe);let ze=ye(-37,2.35,12.5);We(ze,r=>{r.a("sph","#f4f1ea",0,.12,0,1.1,.36,.4),r.box("#a4703f",0,.36,0,1.5,.05,.5),r.cyl("#c9ab7b",0,.3,0,.04,2.4),r.a("tet","#fff",.42,.65,0,.8,1.8,.03)});let Ne=ye(29,1.62,9.6);We(Ne,r=>Be(r,0,0,0,u/2-.1,"#2f7ac0"));let Qe=ye(44,5.05,9);We(Qe,r=>{for(let l=0;l<3;l++)r.in(l*3.1,0,0),r.box("#e8ecf0",0,.18,0,2.95,1.1,1.05),r.box("#1c4f9c",0,.3,0,2.97,.22,1.08),r.box("#26313e",0,.72,0,2.6,.36,1.08),r.box("#c9ced3",0,1.28,0,2.8,.1,.9),r.out()});let et=[];for(let r=0;r<46;r++){let l=new Me,m=_(.35,1.05);l.a("ico",I(["#7b5637","#8f6a45","#6b4a2f","#94836d"]),0,0,0,m,m*.75,m,_(3),_(3),0,.5);let y=l.mesh();et.push({m:y,x:26+_(-3,3),z0:_(-34,-28.5),z1:_(-23,-17.6),k:_(0,.35),r:_(3,9)})}let Ge=ye(29.8,Oe(29.8,-22.5),-22.5);We(Ge,r=>{r.cyl("#7a5a3c",0,-.3,0,.09,3.4),r.box("#7a5a3c",0,2.7,0,1.3,.1,.1)}),We(ne,r=>{let l=(m,y,C,N)=>ue(r,m,Oe(m,y),y,C,N);l(33,-20.6,1.4,{k:"cam",c:"#c0392b"}),l(34,-21.2,1.4,{k:"cam",c:"#f2b134",s:.75}),l(20.2,-17,-1.2,{k:"su",c:"#2e86ab"}),Be(r,17.6,Oe(17.6,-18.6)+.05,-18.6,0,"#e8e6df")});let ut=[];[[11.6,-11,.25,3,3,3,{m:"#e2a878"}],[22.4,-10.6,-.25,3,3,3,{m:"#e9c98f"}],[23.4,-5.8,-.5,2.6,2.6,2,{m:"#f0dcb4"}]].forEach(([r,l,m,y,C,N,k])=>{let F=ye(r,5.6,l);We(F,Y=>ae(Y,0,0,0,m,y,C,N,k)),ut.push(F)});{let r=ye(17,5.6,-11);ut.push(r),We(r,l=>{l.box("#b9aa92",0,-1,0,5.2,1,3.6);for(let m=0;m<3;m++)l.in(0,m*1.75,0),q(l,5.2,3.6,1.63,["#f3e2c0","#dcd3e6","#d6e3d2"][m],"#b98a5b",y=>{if(m)if(m==1){y.box("#eae6dc",-1.4,0,-.7,1.4,.4,2),y.box("#c0563b",-1.4,.4,-.4,1.44,.08,1.4),y.box("#7d5433",1.5,0,-1.4,1.3,1.35,.4);for(let C=0;C<5;C++)y.box(st[C],1.05+C*.22,.75,-1.2,.14,.4,.16)}else y.box("#3b6ea5",0,0,-1.1,2,.45,.8),y.box("#3b6ea5",0,.45,-1.42,2,.45,.2),y.box("#222",1.9,.6,-1.68,1,.6,.06);else{y.box("#8a5a36",0,.78,.4,1.9,.12,1.2);for(let C of[-.85,.85])for(let N of[-.08,.88])y.box("#6d4526",C,0,N,.13,.78,.13);ue(y,-.38,0,.5,.2,{k:"giu",c:"#c0392b",s:.86}),ue(y,.4,0,.45,-.2,{k:"giu",c:"#2e86ab",s:.72}),y.box("#7d5433",2.1,0,-1.3,.7,1.4,.5),y.box("#fff",-2,0,-1.35,.8,.8,.5)}}),l.out();l.in(0,5.25,-.2),$(l,5.2,3.6,0,"#a3492f"),l.out()})}let At=We(ne,r=>{for(let l=0;l<4;l++){let m=13+l*2.4,y=-6.4+_(2);for(let C=0;C<6;C++){let N=_(-.7,.7)+l,k=_(.5,.9);r.box("#2b2624",m+n(N)*k/2,5.6,y+t(N)*k/2,k,.035,.09,-N),m+=n(N)*k,y+=t(N)*k}}}),Nt=[];for(let r=0;r<14;r++){let l=new Me;l.box("#b2543a",0,0,0,.34,.09,.24);let m=l.mesh();Nt.push({m,x:_(12.5,21.5),z:_(-8.8,-7.6),y:_(9,11),d:_(1.5),k:0})}let bt=ye(0,0,0);We(bt,r=>{r.a("sph","#f2c230",0,0,0,1,.62,.6),r.a("sph","#26313e",.5,.08,0,.6,.45,.5),r.a("cyl","#d3202a",-1.5,.12,0,.12,2,.12,0,0,u/2),r.box("#d3202a",-2.4,.1,0,.4,.7,.07);for(let l of[-.4,.4])r.box("#444",0,-.85,l,1.6,.05,.05),r.cyl("#444",.3,-.85,l,.03,.5),r.cyl("#444",-.3,-.85,l,.03,.5);r.cyl("#444",0,.55,0,.06,.3)});let wt=ye(0,.88,0,bt);We(wt,r=>{r.box("#333",0,0,0,4.8,.03,.16),r.box("#333",0,0,0,.16,.03,4.8)});let Ye=ye(0,-3,0,bt);We(Ye,r=>{r.cyl("#ff7a1a",0,0,0,.4,.6),r.cyl("#333",0,.6,0,.015,2)});let Ut=new yn(70,0,r=>{r.x=bt.position.x+_(-.3,.3),r.y=bt.position.y-3.1,r.z=bt.position.z+_(-.3,.3),r.l=1.1,r.s=_(.4,.9),r.r=.75,r.g=.9,r.b=1,r.a=.6},(r,l)=>{r.y-=l*7,r.s+=l,r.a-=l*.4});We(ne,r=>{let l=Oe(-22.8,-9);r.in(-22.4,l,-9.6,1.2),ve(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.9,0,2.02,.12,1.06),r.box("#c9ced3",-.5,1.48,.2,2.2,.07,.1),r.box("#c9ced3",-.5,1.48,-.2,2.2,.07,.1),r.out(),xe(r,-25,Oe(-25,-10.4),-10.4,-1.4,"av"),xe(r,-25.3,Oe(-25.3,-9),-9,-1.5,"av")});let _t=ye(-10,9.05,-25.4);We(_t,r=>{ve(r,"#c8202a"),r.a("tet","#ff7a1a",-.75,1.75,0,1.7,-1.1,1.1),r.box("#ff7a1a",-.75,1.68,0,1.75,.12,1.14),r.box("#ff7a1a",-1.75,.45,0,.3,.6,.5),r.a("box","#ff7a1a",2.15,.42,0,.12,.72,2.1,0,.32,-.15),r.box("#444",1.9,.3,0,.4,.12,.4)});let kt=new gt(new Jn(18,2.6),new wn({color:"#f6f9ff",roughness:1}));kt.rotation.x=-u/2,kt.position.set(0,9.07,-25.4),kt.receiveShadow=!0,ne.add(kt);let Gn=ye(-24,3.75,42.2),Kt=ye(-24,3.75,42.8);We(Gn,r=>pe(r,"#fbfbf8","#ff7a1a","#1f5fbf")),We(Kt,r=>{ve(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.72,0,2.02,.12,1.06),r.box("#c9ced3",-.4,1.5,0,2.5,.1,.5)});let mi=ye(0,0,0);We(mi,r=>{ue(r,3.4,3.72,40.1,1.1,{c:"#ff7a1a",g:"#ff7a1a",v:"#e8e23a",k:"av"}),ue(r,2.7,3.72,40.7,1,{c:"#ff7a1a",g:"#ff7a1a",v:"#e8e23a",k:"cam"}),r.box("#d3202a",2.9,3.72,39.9,.3,.22,.2)});let Ft=[0,1,2].map(r=>{let l=new gt(new Qi(.5,.035,8,30),new Wt({color:"#ffffff",transparent:!0}));return l.position.set(1.05,5,39.9),ne.add(l),l}),Qt=[];for(let r=0;r<7;r++){let l=ye(0,3.72,0);We(l,m=>ue(m,0,0,0,0,{k:"cam",lu:r%2,s:r%3===2?.72:1,z:I(["#e8590c","#3b6ea5","#3b8f5a"])})),Qt.push({g:l,k:r*.05,f:[19.4+r%4*1.25,33+d(r/4)*1.5]})}We(ne,r=>{r.in(nt[0],7,nt[1]);let l=7.4,m=5;r.box("#cbbca2",0,-1,0,l+.6,1.15,m+.6),r.box("#a88b64",0,.14,0,l,.04,m);let y="#f0c98a";r.box(y,0,.15,-m/2,l,3.2,.2);for(let C of[-1,1])r.box(y,C*l/2,.15,0,.2,3.2,m);r.box(y,0,2.6,m/2,l,.75,.2);for(let C=0;C<=5;C++){let N=(C/5-.5)*(l-.4);r.box("#f7ecd4",N,.15,m/2+.05,.42,2.5,.36),r.box("#e2cfa6",N,2.5,m/2+.05,.6,.14,.5)}r.box("#f7ecd4",0,3.25,m/2,l+.3,.14,.4),r.box("#f7ecd4",0,3.25,-m/2,l+.3,.14,.4);for(let C of[-1,1])r.box("#f7ecd4",C*l/2,3.25,0,.4,.14,m+.3);r.box("#7b5637",0,.75,-.1,3.6,.1,1.7);for(let C of[-1.6,1.6])r.box("#5d4029",C,.15,-.1,.12,.6,1.4);r.box("#8cc06a",0,.86,-.1,2.8,.02,1.2),r.box("#4a9ed0",.5,.875,-.1,.3,.02,1.2),r.box("#d3202a",-.6,.88,.1,.14,.1,.14),r.box("#ff8a00",.9,.88,-.3,.14,.1,.14);for(let C of[-2.4,-.8,.8,2.4])r.box("#20303f",C,1.3,-m/2+.16,1.35,.85,.06),r.box(["#7ec8f0","#8cd19a","#f5cf6b","#f09a8a"][(C+2.4)/1.6|0],C,1.36,-m/2+.2,1.22,.73,.03);xe(r,-1.4,.15,-1.35,0,"av"),ue(r,0,.15,-1.4,0,{c:"#27333f",k:"av",v:0}),r.a("box","#0a8a43",-.09,.85,-1.24,.05,.4,.03,0,0,-.5),r.a("box","#fff",-.04,.85,-1.24,.05,.4,.03,0,0,-.5),r.a("box","#d3202a",.01,.85,-1.24,.05,.4,.03,0,0,-.5),xe(r,1.4,.15,-1.35,0,"av"),ue(r,-2.3,.15,.1,1.5,{c:"#2e86ab",k:"tel",lu:1}),ue(r,2.35,.15,0,-1.5,{c:"#d9d4c7"}),xe(r,-.7,.15,1.15,u,"av"),ue(r,.8,.15,1.15,u,{c:"#b5322a",g:"#33302c",k:"av"});for(let[C,N]of[[-3,["#0a8a43","#fff","#d3202a"]],[3,["#1746a2","#1746a2","#1746a2"]]])r.a("cyl","#c9ab7b",C,4,m/2+.6,.03,1.5,.03,.6),N.forEach((k,F)=>r.box(k,C+(F-1)*.26,3.7,m/2+1.02,.26,.62,.02));r.out()});let an=ye(nt[0],10.35,nt[1]);We(an,r=>{$(r,7.6,5.2,.05,"#a3492f"),r.box("#f0c98a",0,.2,2.2,1.9,1.7,.6),r.a("tet","#a3492f",0,1.9,2.2,2.2,.6,.9),r.a("cyl","#fff",0,1.15,2.52,.5,.06,.5,u/2),r.box("#222",0,1.15,2.57,.05,.36,.03),r.box("#222",.1,1.12,2.57,.24,.05,.03)});let Zt=[];for(let r=0;r<8;r++){let l=ye(-24.2+r%4*4.1,3.72,30.4+d(r/4)*4);We(l,m=>{m.box("#1f5fbf",0,0,0,2.6,.75,2.1),m.a("tet","#2b6fd1",0,.74,0,2.8,.85,2.4,0,0,0),m.box("#12407f",0,0,1.06,.8,1.05,.03),m.box("#fff",0,1.12,1.12,.5,.2,.02);for(let y of[-1,1])m.a("cyl","#eee",y*1.6,.4,1.2,.015,1.1,.015,0,0,y*.75),m.a("cyl","#eee",y*1.6,.4,-1.2,.015,1.1,.015,0,0,y*.75)}),Zt.push(l)}We(ne,r=>{[[-22,32.7,.4],[-14.8,32.6,-.6],[-18.4,36.9,.1],[-11.2,36.8,-1]].forEach(([l,m,y],C)=>xe(r,l,3.72,m,y,C%2?"av":"su")),[[-20.4,32.5],[-16.4,36.8],[-13,32.8]].forEach(([l,m])=>ue(r,l,3.72,m,_(6),{lu:_()<.5})),ue(r,-19.8,3.72,32.6,1,{s:.7});for(let l of[-26.6,-9.3])r.cyl("#cdd3d8",l,3.7,29,.08,4.6),r.box("#fff6cf",l,8.2,29,.9,.4,.2),r.box("#f2b134",l,3.7,29,.9,.6,.6);r.in(-14,3.72,39.9,0),pe(r,"#f4f6f8","#1f5fbf"),r.out(),r.in(-19,3.72,40.1,0),ve(r,"#1f5fbf"),r.box("#3a6b4a",-.55,.46,0,2.1,1.1,1.06),r.out()});let Vt=(r,l,m,y,C,N,k=0,F="#0b3a75",Y="#fff",G=ne,he=0)=>{let we=document.createElement("canvas"),Je=128;we.width=l*Je,we.height=m*Je;let ct=we.getContext("2d");ct.fillStyle=F,ct.fillRect(0,0,we.width,we.height),ct.fillStyle=Y,ct.textAlign="center",ct.textBaseline="middle";let ce=[].concat(r),Ue=we.height/(ce.length+.35);ce.forEach((vt,tn)=>{let fn=Ue*.72;ct.font=`700 ${fn}px "Montserrat",Arial,sans-serif`;let cn=ct.measureText(vt).width;cn>we.width*.9&&(fn*=we.width*.9/cn),ct.font=`700 ${fn}px "Montserrat",Arial,sans-serif`,ct.fillText(vt,we.width/2,(tn+.68)*Ue)});let Ee=new Zi(we);Ee.colorSpace=nn,Ee.anisotropy=8;let Fe=new gt(new Jn(l,m),he?new Wt({map:Ee}):new wn({map:Ee,roughness:.6}));return Fe.position.set(y,C,N),Fe.rotation.y=k,G.add(Fe),Fe},dn=new ts("#ffd9a0",0,16,1.3);ne.add(dn);let bn=(r,l,m,y,C,N,k,F)=>{r.in(l,m,y,C,N);let Y=F==="cav"?1.05:.42,G=F==="cav"?.62:.36,he=F==="cav"?.26:.15;r.a("cap",k,0,Y,0,he,G*.42,he,u/2);for(let we of[-1,1])for(let Je of[-1,1])r.a("cap",k,we*he*.6,Y*.45,Je*G*.62,he*.26,Y*.2,he*.26),F==="cav"&&r.cyl("#2b2624",we*he*.6,0,Je*G*.62,.085,.12);r.a("cap",k,0,Y+G*.5,G*.95,he*.55,G*.24,he*.55,.7),r.a("cap",k,0,Y+G*.85,G*1.35,he*.5,G*.16,he*.45,1.9);for(let we of[-1,1])r.a("con",k,we*he*.35,Y+G*1.12,G*1.15,he*.2,he*.7,he*.2),r.a("sph","#1d1d22",we*he*.42,Y+G*.95,G*1.35,.022,.026,.022);F==="cav"?(r.a("box","#3a2a20",0,Y+G*.75,G*.78,.06,.62,.2,.7),r.a("cap","#3a2a20",0,Y-.12,-G*1.15,.06,.16,.06,.25)):r.a("cap",k,0,Y+.12,-G*1.05,.04,.08,.04,-.8),r.out()};We(ne,r=>{r.cyl("#e2d2ad",-47,3.5,27,4.6,.24),r.in(-49,3.72,26,0,1.9),Ke.foglia.g,r.cyl("#6e4e34",0,0,0,.13,1.3),[[0,1.9,0,.85,"#5c8a3a"],[.55,1.65,.2,.6,"#6b9a43"],[-.5,1.7,.25,.6,"#547f35"],[.05,1.6,-.5,.6,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([m,y,C,N,k])=>r.a("ico",k,m,y,C,N,N*.86,N,0,m*9,0,.3)),r.out(),r.in(-49,3.72,27.5,0),r.box("#8a5a36",0,.3,0,1.7,.08,.45),r.box("#8a5a36",0,.5,-.22,1.7,.3,.06);for(let m of[-.7,.7])r.box("#333",m,0,0,.08,.3,.4);r.out(),ue(r,-49.4,3.72+.17,27.6,0,{k:"giu",c:"#d9d4c7",h:"#d8d8d8",lu:1}),ue(r,-48.4,3.72,28.2,-2.4,{k:"av",c:"#2e86ab"}),r.cyl("#9fdcf5",-48.65,3.72+.72,27.95,.05,.2),r.cyl("#9aa3ab",-45.1,3.72,29.2,.28,.8),r.cyl("#6fc3ee",-45.1,3.72+.78,29.2,.22,.05),r.a("cyl","#777",-45.1,3.72+1,29,.03,.4,.03,.6),ue(r,-45.7,3.72,29.7,2.2,{k:"av",c:"#f2b134",s:.72}),bn(r,-46.9,3.72,29.6,1.2,1,"#b58a4c"),r.cyl("#c0392b",-46.2,3.72,29.9,.16,.08),r.box("#f4f6f8",-45,3.72,25.6,1.1,5,.3),r.cyl("#f4f6f8",-45,3.72+.2,25.78,.42,.2),r.a("sph","#d3202a",-45,3.72+.75,25.8,.4,.4,.16);for(let m=0;m<7;m++)r.box("#444",-44.72,3.72+1.5+m*.5,25.77,.24,.05,.03);r.box("#dfe5ea",-45,3.72+1,25.76,.34,3.7,.03)});let Dd=We(ye(-45,4.72,25.8),r=>r.box("#d3202a",0,0,0,.24,3.5,.05)),Xr=new gt(new Ki(1,24,16),new Wt({color:"#ffe680",fog:!1}));Xr.position.set(-51,16,14),ne.add(Xr);let oc=ye(-44,3.74,27.6);We(oc,r=>ue(r,0,0,0,0,{k:"cam",c:"#c0392b",h:"#3a2a20"}));let fs=new gt(new wr(1,40),new ji({color:"#3f93b8",roughness:.12,clearcoat:.5,envMapIntensity:1.4}));fs.rotation.x=-u/2,fs.position.set(-54.5,3,-8),ne.add(fs),Ln(fs.material),We(ne,r=>{r.in(-51.5,3.72,-1,.35),ve(r,"#1f5fbf"),r.a("cyl","#c9d3da",-.6,1.05,0,.52,2.2,.52,0,0,u/2),r.a("cyl","#1f5fbf",-.6,1.05,0,.53,.2,.53,0,0,u/2),r.box("#777",-1.75,.5,0,.1,.3,.1),r.out(),xe(r,-53.7,3.72,-.2,1.2,"av"),[[-54.4,.8,0],[-55.1,1.3,1],[-55.7,.6,2]].forEach(([m,y,C])=>{ue(r,m,3.72,y,1.4,{lu:C%2,s:C===2?.75:1}),r.box(["#2e86ab","#f2b134","#fff"][C],m+.38,3.72,y+.1,.2,.32,.24)}),r.box("#8b949c",-50.4,3.72,-10.6,.5,2.2,.5),r.box("#fff",-50.4,3.72+2.1,-10.35,1.2,.8,.06),r.a("cyl","#3f93b8",-50.4,3.72+2.5,-10.3,.2,.03,.2,u/2),r.a("con","#3f93b8",-50.4,3.72+2.72,-10.3,.17,.24,.03)});{let r=ye(17,3.72,49.4);We(r,l=>{l.box("#b9aa92",0,-1,0,6.2,1,3.8);for(let m=0;m<3;m++)l.in(0,m*1.75,0),q(l,6.2,3.8,1.63,["#efe2c6","#f0dcc0","#dfe3ea"][m],"#a87848",y=>{if(y.box("#e9dcc2",0,0,-.55,.1,1.63,2.6),!m){y.box("#5a3825",-1.6,0,-1.8,.8,1.3,.08);for(let C=0;C<6;C++)y.box("#9a8f80",1+C*.32,0,-1.2,.32,.22*(C+1),1)}m===1&&(y.box("#e8ecf0",-2.5,0,-1.5,.8,.8,.6),y.box("#33302c",-1.6,0,-1.5,.8,.8,.6),y.box("#222",-1.6,.8,-1.5,.5,.12,.4),y.box("#8a5a36",-1.7,.55,.2,1.1,.07,.7),y.box("#8a5a36",-1.7,0,.2,.12,.56,.12),y.box("#eae6dc",2.1,0,-.8,1.2,.4,1.9),y.box("#3b6ea5",2.1,.4,-.5,1.24,.08,1.3),y.box("#9fdcf5",.17,0,.95,.14,.1,.8),ue(y,1,0,.9,.1,{k:"su",c:"#c0392b"})),m===2&&(y.box("#7d5433",-2,0,-1.5,1.4,1.3,.45),y.box("#3b6ea5",1.8,0,-1.2,1.7,.45,.7),ue(y,.9,0,1,0,{k:"su",c:"#f2b134",lu:1}))}),l.out();l.in(0,5.25,-.2),$(l,6.2,3.8,0,"#a3492f"),l.out()})}let ru=ye(17,5.47,50.2);We(ru,r=>r.box("#7b4a34",0,0,.45,.08,1.35,.9)),We(ne,r=>{r.in(21.5,3.72,53.4,2.75),ve(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.8,0,2.02,.12,1.06),r.a("box","#c9ced3",-.9,2.4,0,3.4,.1,.5,0,0,-.5);for(let m=0;m<8;m++)r.a("box","#8b949c",-2.2+m*.38,3.1-m*.2,0,.06,.12,.52,0,0,-.5);r.out();for(let[m,y,C]of[[18.8,53.4,3],[17.7,53.8,2.8]])ue(r,m,3.72,y,C,{c:"#2b2f38",g:"#2b2f38",v:"#e8e23a",e:"#d3202a",k:"av"});ue(r,14.6,3.72,53.4,2.4,{k:"tel",c:"#6a4c93",lu:1}),ue(r,15.5,3.72,52.5,.4,{k:"cam",c:"#3b8f5a"}),ue(r,15.1,3.72,52.8,.4,{k:"cam",c:"#e07a5f",s:.72})});{let r=ye(50.8,3.72,17.4);We(r,l=>{l.box("#b9aa92",0,-1,0,5.4,1,3.8),q(l,5.4,3.8,2,"#f3e6cc","#b98a5b",m=>{m.box("#e8ecf0",-2.1,0,-1.45,.9,.85,.7),m.box("#33302c",-1.2,0,-1.45,.85,.85,.7);for(let y of[-.2,.2])m.cyl("#111",-1.2+y,.85,-1.45,.13,.05);m.box("#e8ecf0",-.35,0,-1.45,.8,.85,.7),m.box("#fff",1.2,.95,-1.7,.62,.85,.3),m.cyl("#c9ced3",1.2,1.75,-1.7,.09,.6),m.box("#f2d21f",.72,.6,-1.72,.06,.4,.06),m.box("#d3202a",.72,.8,-1.62,.22,.06,.06),m.box("#8a5a36",.9,.62,.3,1.4,.08,.8);for(let y of[.35,1.45])m.box("#8a5a36",y,0,.3,.1,.62,.6);m.box("#bfe0f0",-1.2,1,-1.83,1,.75,.02)}),l.in(0,2,-.1),$(l,5.4,3.8,0,"#b2543a"),l.out()})}let Yr=[-1,1].map(r=>{let l=ye(49.599999999999994+r*.5,4.72,15.64);return We(l,m=>m.box("#f6efe2",-r*.25,0,0,.5,.75,.05)),l});We(ne,r=>{ue(r,48.6,3.72,21.2,.3,{k:"tel",c:"#2e86ab",s:1.05}),ue(r,49.6,3.72,21.4,-.3,{c:"#e07a5f",lu:1}),ue(r,50.3,3.72,21.3,-.5,{c:"#f2b134",s:.72}),r.box("#c9ced3",54.2,3.72,18.4,.5,.8,.35),r.box("#f2d21f",54.2,3.72+.3,18.6,.3,.3,.04)});let au=new yn(80,0,r=>{let l=mt[15].q;r.x=50.8+_(-1.8,2.3),r.z=17.4+_(-1.3,1.2),r.y=3.9+_(0,1),r.m=r.l=_(1.5,3),r.s=_(.8,1.5),r.r=.82,r.g=.85,r.b=.3,r.a0=.3,r.a=0,r.u=l>.6?1:0},(r,l)=>{let m=1-r.l/r.m;r.u?(r.x+=(49.6-r.x)*l*1.4,r.z-=l*(1.5+m*3),r.y+=(5.1-r.y)*l*2):(r.x+=l*_(-.5,.5),r.y=a(5.4,r.y+l*.3)),r.a=r.a0*g(0,.2,m)*(1-m)}),ou=[];{let r=(l,m,y,C,N,k,F)=>{let Y=ye(l,m,y);Y.rotation.y=C;let G=new Me,he=o(1,d(N/1.45));for(let Je=0;Je<F;Je++)for(let ct=0;ct<he;ct++)(Je||ct!==d(he/2))&&G.box("#ffd77a",(ct-(he-1)/2)*N/he,Je*1.55+.42,k/2+.05,.44,.78,.05);let we=new gt(G.geo(),new Wt({vertexColors:!0}));Y.add(we),ou.push(we)};[[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([l,m,y,C,N,k])=>{let F=ye(0,0,0);We(F,Y=>ae(Y,l,3.72,m,y,C,N,k)),r(l,3.72,m,y,C,N,k)}),We(ne,l=>{l.in(40.2,3.72,41.4),l.box("#b9aa92",0,-1,0,4.8,1,3.2),q(l,4.8,3.2,1.8,"#e6d9c2","#9c7450",m=>{m.box("#3b6ea5",-1.4,0,-1,1.6,.45,.7),m.box("#3b6ea5",-1.4,.45,-1.28,1.6,.42,.16),m.box("#e8ecf0",1.9,0,-1.2,.75,1.45,.65),m.box("#8a5a36",.4,.5,-.1,1.1,.07,.7),m.box("#8a5a36",.4,0,-.1,.12,.5,.12),m.box("#b5322a",.65,.57,-.2,.36,.24,.12),ue(m,-.5,0,.3,.9,{k:"av",c:"#c0392b"}),ue(m,1.2,0,.3,-1.2,{c:"#6a4c93",lu:1}),ue(m,-1.5,.2,-.75,.2,{k:"giu",c:"#f2b134",s:.72}),m.a("cyl","#333",-.1,.78,.62,.05,.2,.05,u/2,0,-.8)}),l.in(0,1.8,-.1),$(l,4.8,3.2,0,"#a3492f"),l.out(),l.out();for(let m of[36.6,43.9])l.cyl("#2d3b45",m,3.7,43.4,.06,2.6)})}let Nd=[36.6,43.9].map(r=>{let l=new gt($e.sph,new Wt({color:"#ffe9a8"}));return l.position.set(r,6.45,43.4),l.scale.setScalar(.26),ne.add(l),l}),$r=new gt(new Ei(.55,1.7,20,1,!0),new Wt({color:"#fff0b8",transparent:!0,opacity:0,side:mn,depthWrite:!1,blending:Ii}));$r.position.set(40.85,4.45,42.35),$r.rotation.set(0,0,u/2+.15),ne.add($r),We(ne,r=>{ae(r,-2,3.72,49.8,0,9,4,2,{m:"#f0c98a",p:"#33698f",t:"#a3492f"}),r.box("#f5ead6",-2,3.72,52.1,2.2,2.1,.5),r.box("#3a5a74",-2,3.72,52.3,1.5,1.7,.2),r.cyl("#cdd3d8",3.6,3.72,52.6,.05,4),["#0a8a43","#fff","#d3202a"].forEach((m,y)=>r.box(m,3.85+y*.32,3.72+3.2,52.6,.32,.7,.03)),r.in(3.4,3.72,56.2),r.cyl("#9aa3ab",0,0,0,.06,2.4),r.out();for(let m=0;m<5;m++)r.box("#fff",-6.8+m*.5,3.72+.01,54.8,.4,.02,.4);r.box("#d9a441",-7.2,3.72,53.6,.1,1.4,1.4),r.box("#d9a441",-6,3.72+1.35,53.6,2.5,.08,.1),xe(r,4.4,3.72,56,-1.2,"av")}),Vt("SCUOLA",3,.62,-2,6.55,51.98,0,"#33698f"),Vt(["PUNTO DI","RACCOLTA"],1.7,1,3.4,6,56.27,0,"#0a8a43");let cu=[];for(let r=0;r<12;r++){let l=ye(0,3.74,0);We(l,m=>ue(m,0,0,0,0,{k:"cam",lu:r%2,s:r?.74:1.02,c:r?void 0:"#33698f"})),cu.push({g:l,k:r*.055,f:r?[.4+(r-1)%4*.72,54.9+d((r-1)/4)*.72]:[2.6,54.4]})}We(ne,r=>{r.in(55,3.75+.75,-19.6,.35,1.15,-1.35),ve(r,"#2b6fd1"),r.a("cyl","#d9dfe4",-.6,1.1,0,.6,2.3,.6,0,0,u/2),r.a("sph","#d9dfe4",-1.75,1.1,0,.25,.6,.6),r.box("#ff8a1a",-1,.75,.62,.6,.4,.03),r.box("#111",-1,.94,.64,.6,.03,.03),r.out(),r.cyl("#b9c46a",53.4,3.75-.06,-17.8,1.5,.06);for(let[m,y,C]of[[50.4,-15.8,.8],[51.4,-14.9,.9],[52.7,-14.4,1.2]])ue(r,m,3.75,y,u-C*.3,{c:"#c6d62f",g:"#c6d62f",e:"#c6d62f",k:"av",s:1.08});for(let m=0;m<6;m++){let y=48.6+m*1.5,C=-13.6-(m===0?1.2:0);r.cyl("#ddd",y,3.75,C,.05,.9)}r.box("#d3202a",52.3,3.75+.75,-13.6,7.6,.1,.03),r.box("#fff",52.3,3.75+.62,-13.6,7.6,.1,.03),r.in(47.6,3.75,-15.6,.7),ve(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.8,0,2.02,.12,1.06),r.out(),ae(r,59.2,Oe(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:"#e9c98f"})});let cc=new yn(P?80:120,0,r=>{r.x=53.4+_(-.8,.8),r.z=-18+_(-.8,.8),r.y=4,r.m=r.l=_(3,6),r.s=1.2,r.q=_(.6,1.3),r.r=.74,r.g=.8,r.b=.34},(r,l)=>{let m=1-r.l/r.m;r.y+=l*.55*r.q*(1-m),r.x+=l*1.5*r.q*m*1.6,r.z-=l*.9*r.q*m,r.s=1.4+m*4.4,r.a=.4*g(0,.1,m)*(1-m)});We(ne,r=>{ae(r,-40.6,3.72,38.6,.5,3.6,2.8,1,{m:"#c0563b",t:"#7b4a34"});for(let m=0;m<9;m++){let y=2.2+m*.42;r.cyl("#8a5a36",-37+n(y)*4.4,3.72,42+t(y)*4.4,.07,.9);let C=y+.21;if(m<8)for(let N of[.35,.7])r.box("#a5713f",-37+n(C)*4.32,3.72+N,42+t(C)*4.32,1.85,.08,.05,-C-u/2)}r.in(-34.4,3.72,40.2,-.2),r.box("#f4f6f8",0,.35,0,2.6,1.5,1.3),r.box("#1f5fbf",0,.6,0,2.62,.22,1.32),r.box("#26313e",.5,1.2,0,.8,.35,1.32),r.a("box","#b98d6c",-1.75,.2,0,1.1,.07,1.1,0,0,.35),He(r,[-.4,.4],.62,.26),r.box("#666",1.7,.35,0,.9,.1,.12),r.out(),Be(r,-31.6,3.72,39.65,-.2,"#1f5fbf"),r.box("#9fb6c8",-36,3.72,44.6,.75,.5,.5),r.box("#33414e",-35.62,3.72+.08,44.6,.02,.34,.36),bn(r,-34.9,3.72,44.7,-.4,.75,"#e07f2e"),r.cyl("#c0392b",-38.6,3.72,44.4,.2,.1),r.box("#d8c274",-39.6,3.72,43.6,.9,.6,.6),ue(r,-35.4,3.72,43.6,-.2,{c:"#3b8f5a",lu:1,s:.8,k:"av"})});let lc=ye(-39,3.74,42),uc=ye(-38,3.74,43.4);We(lc,r=>{bn(r,0,0,0,0,1,"#8a5530","cav"),xe(r,-.55,0,.9,0,"av")}),We(uc,r=>{bn(r,0,0,0,0,1.05,"#d9b382"),xe(r,.45,0,.1,0,"cam")});let Zr=ye(48,3.8,-2.4);We(Zr,r=>{r.box("#1a1d22",0,.2,0,3.1,6,.34),r.box("#3a3f46",0,.14,0,3.22,.14,.42),r.box("#3a3f46",0,6.12,0,3.22,.14,.42)});let xg=Vt("12:00",2.8,5.6,0,3.2,.18,0,"#16324f","#9fc3e6",Zr,1),lu=(()=>{let r=document.createElement("canvas");r.width=560,r.height=700;let l=r.getContext("2d");l.fillStyle="#fff",l.beginPath(),l.roundRect(0,0,560,700,40),l.fill(),l.fillStyle="#c44a00",l.beginPath(),l.roundRect(0,0,560,130,[40,40,0,0]),l.fill(),l.fillStyle="#fff",l.font='700 66px "Montserrat",Arial',l.textAlign="center",l.fillText("IT-alert",280,88),l.fillStyle="#14253d",l.font='700 52px "Montserrat",Arial',l.fillText("MESSAGGIO",280,225),l.fillText("DI ESEMPIO",280,285),l.font='400 42px "Montserrat",Arial',["Leggi tutto il testo","e segui le indicazioni","delle autorità.","Avvisa chi ti è vicino."].forEach((C,N)=>l.fillText(C,280,380+N*62));let m=new Zi(r);m.colorSpace=nn,m.anisotropy=8;let y=new gt(new Jn(2.6,3.25),new Wt({map:m,transparent:!0}));return y.position.set(0,3.1,.21),Zr.add(y),y})();We(ne,r=>{r.cyl("#d5d9dd",48,3.5,-1,4.3,.26),[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([m,y,C,N],k)=>{ue(r,m,3.72,y,C,{k:"av",lu:N,s:k===1?.8:1}),r.box("#111",m+t(C)*.36,3.72+.62,y+n(C)*.36,.1,.18,.03,C)}),ue(r,48.2,3.72,1.9,.4,{c:"#d9d4c7",h:"#d8d8d8"})});let Ud=[0,1,2].map(()=>{let r=new gt(new Qi(1,.02,8,48),new Wt({color:"#ffffff",transparent:!0}));return r.position.set(48,7,-2.5),ne.add(r),r});We(ne,r=>{r.cyl("#c9b79a",-20,3.5,52,4.4,.25),r.in(-19.3,3.72+.17,52.34,u/2).in(0,0,0,0,1,-u/2),ue(r,0,0,0,0,{c:"#2e86ab",g:"#34435e"}),r.out().out(),r.in(-16.9,3.72,50.2,-.35),r.box("#e8ecf0",0,0,0,.6,2.3,.4),r.box("#0a8a43",0,1.15,.2,.52,.9,.06),r.box("#0a8a43",0,2.3,0,.9,.55,.3),r.out(),r.in(-23,3.72,50,.4),r.box("#8a5a36",0,.28,0,1.5,.08,.42),r.box("#8a5a36",0,.46,-.2,1.5,.28,.06),r.out(),ue(r,-21.9,3.72,51.1,.9,{k:"tel",c:"#6a4c93",lu:1}),r.box("#6fc3ee",-22.4,3.72,52.9,.16,.16,.3)}),Vt("DAE",.8,.42,-16.85,6.28,50.38,-.35,"#0a8a43");let uu=ye(-20,3.72,51.72);We(uu,r=>{let l="#c0392b",m="#f0c9a4";r.a("cap","#34435e",-.11,.12,-.1,.08,.12,.08,u/2),r.a("cap","#34435e",.11,.12,-.1,.08,.12,.08,u/2)});let hu=ye(0,.2,0,uu);We(hu,r=>{let l="#f0c9a4",m="#c0392b";r.a("cyl",m,0,.24,.09,.17,.5,.12,.35);for(let y of[-1,1])r.a("cap",m,y*.11,.32,.42,.05,.1,.05,1.15,y*-.35);r.a("sph",l,0,.17,.62,.08,.07,.08),r.a("sph",l,0,.62,.24,.135,.15,.135),r.a("sph","#3a2a20",0,.68,.2,.148,.115,.145)});let hc=ye(-17.4,3.74,51);We(hc,r=>{ue(r,0,0,0,0,{k:"cam",c:"#f2b134"}),r.box("#0a8a43",.3,.38,.12,.34,.28,.16),r.box("#fff",.3,.49,.21,.16,.05,.01),r.box("#fff",.3,.435,.21,.05,.16,.01)}),We(ne,r=>{for(let[m,y,C]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){r.in(m,Oe(m,y)-.05,y,m,1.35*C),r.cyl("#6b4a30",0,0,0,.12,.8);for(let N=0;N<5;N++)r.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][N],0,.95+N*.46,0,.86-N*.15,.85,.86-N*.15,0,N,0,.16);r.out()}ue(r,-50.7,8.02,-28.6,.9,{k:"giu",c:"#ff5a1f",h:"#8c8c8c"}),r.a("cyl","#6b4a30",-49.6,8.02+.14,-29.9,.16,1.5,.16,0,.4,u/2),r.cyl("#b98a52",-50,8.02,-28,.18,.16)});let du=[];for(let r=0;r<5;r++){let l=ye(-44+r*.1,8.04,-22+r*0);We(l,y=>xe(y,0,0,0,0,"cam"));let m=new gt(new Ei(.5,2,16,1,!0),new Wt({color:"#fff3c0",transparent:!0,opacity:.28,side:mn,depthWrite:!1,blending:Ii}));m.position.set(.2,.65,1.35),m.rotation.x=-u/2-.12,l.add(m),du.push(l)}let dc=ye(0,8.04,0);We(dc,r=>bn(r,0,0,0,0,1.1,"#5a3a24"));let fc=ye(-48,12.4,-27);We(fc,r=>{r.box("#2b2f38",0,0,0,.5,.18,.4);for(let l of[-1,1])for(let m of[-1,1])r.box("#444",l*.35,.08,m*.35,.5,.05,.06,l*m*-.78),r.cyl("#c9ced3",l*.52,.16,m*.52,.3,.02);r.a("sph","#ff7a1a",0,-.06,.1,.1,.1,.1)});let fu=new gt(new Ei(1.6,4.3,24,1,!0),new Wt({color:"#dff0ff",transparent:!0,opacity:.09,side:mn,depthWrite:!1,blending:Ii}));fu.position.y=-2.2,fc.add(fu),We(ne,r=>{r.in(-26.4,7.02,-40.2),r.box("#b9aa92",0,-1.4,0,7.4,1.4,4.2),r.in(-1.9,0,0),q(r,3.6,4.2,2.3,"#dfe7ee","#8b98a5",m=>{m.box("#5d6a77",0,.7,-1.2,2.8,.1,.9);for(let y of[-1.2,1.2])m.box("#5d6a77",y,0,-1.2,.1,.7,.7);for(let y of[-.9,0,.9])m.box("#1b2733",y,.8,-1.45,.7,.5,.06),m.box(y?"#7ec8f0":"#8cd19a",y,.84,-1.41,.62,.42,.02);m.box("#222",-1.15,.8,-1,.4,.2,.3),m.box("#222",.55,.8,-.95,.4,.2,.3),m.box("#3d7f4d",0,1.45,-2,2.2,.65,.04),xe(m,-.6,0,-.4,u,"av"),xe(m,.6,0,-.4,u,"tel")}),r.out(),r.in(1.8,0,0),r.box("#e9eef3",0,0,-2,3.8,2.3,.12),r.box("#e9eef3",1.84,0,0,.12,2.3,4.2),r.box("#aab4be",0,-.1,0,3.8,.1,4.2),r.box("#e9eef3",0,1.85,2.04,3.8,.45,.12),r.box("#ff7a1a",0,1.72,2.08,3.7,.14,.14),r.out(),r.box("#c9d2da",0,2.3,0,7.8,.22,4.6),r.box("#1746a2",0,2.5,2.1,7.8,.6,.2),r.box("#1746a2",0,2.5,-2.1,7.8,.6,.2);for(let m of[-3.8,3.8])r.box("#1746a2",m,2.5,0,.2,.6,4.4);for(let m=0;m<7;m++)r.cyl("#c0392b",-2.6,2.5+m*1.1,-1,.07-.004*m,.55),r.cyl("#fff",-2.6,3.05+m*1.1,-1,.07-.004*m,.55);for(let m of[7.4,8.6])r.box("#ddd",-2.6,m,-1,1.4,.05,.05),r.box("#ddd",-2.6,m,-1,.05,.05,1.4);r.out(),r.in(-20.6,7.02,-39.5,-1.2),pe(r,"#f4f6f8","#1746a2"),r.out(),xe(r,-22.6,7.02,-36.6,.4),xe(r,-28.6,7.02,-35.4,.2,"su"),xe(r,-29.6,7.02,-35.9,.5)}),Vt("MISERICORDIA",5.6,.5,-26.4,9.82,-37.9,0,"#1746a2");let pc=ye(-24.6,7.06,-40);We(pc,r=>{r.in(0,0,0,-u/2),Be(r,0,0,0,0,"#1746a2"),r.box("#ff7a1a",0,.36,0,1.78,.08,.86),r.box("#2a6bff",-.1,.84,0,.2,.1,.6),r.out()});let Fd=[0,1,2].map(()=>{let r=new gt(new Qi(1,.03,8,40),new Wt({color:"#ffffff",transparent:!0}));return r.position.set(-29,15.9,-41.2),ne.add(r),r}),pu=new yn(46,1,r=>{r.x=15.2+_(-.8,.8),r.z=48.2+_(-.4,.6),r.y=5.6+_(0,.5),r.m=r.l=_(.35,.8),r.s=_(.5,1),r.r=1,r.b=.05,r.a=.6},(r,l)=>{r.y+=l*1.5;let m=r.l/r.m;r.a=.65*m,r.g=.12+.42*m,r.s*=1-l*.8}),mu=new yn(70,0,r=>{let l=mt[14].q>.5;r.u=!l&&_()<.5?1:0,r.x=15.2+_(-.8,.8),r.z=49.4+_(-.6,.9),r.y=6.3,r.m=r.l=_(2,4),r.s=.8;let m=_(.18,.38);r.r=r.g=r.b=m},(r,l)=>{let m=1-r.l/r.m;r.u?(r.x+=l*1.3,r.y=a(7,r.y+l*.25),r.z+=l*.35,r.s=.8+m*1.5):(r.z+=l*1.1,r.y+=l*(m>.35?1.9:.25),r.s=.9+m*2.8),r.a=.42*g(0,.12,m)*(1-m)}),xu=0,gu=[];{let r=new wn({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#9fc3dd",emissiveIntensity:.25});for(let l=0;l<7;l++){let m=ye(0,_(-20,-7),0);for(let y=0;y<6;y++){let C=new gt($e.sph,r);C.position.set(_(-5,5),_(-.6,1),_(-2,2)),C.scale.set(_(2,4),_(1.1,2),_(1.6,2.6)),m.add(C)}m.userData=[l/7*e,_(76,92)],gu.push(m)}}let mc={calore:["#f1cd88",3.7,"#ffe09a",.6],siccita:["#ecd09a",3.3,"#ffe6b0",.55],"incendio-casa":["#a7b0ba",1.9,"#f0ece6",.5],blackout:["#22335a",.4,"#9db4e8",.2],sostanze:["#c3cba6",2.3,"#f2f0d2",.5],dispersi:["#40557e",.75,"#a9bfe8",.3],x:["#8fc4e6",3.1,"#fff0d6",.55],allerta:["#8fc4e6",3,"#fff0d6",.55],temporale:["#6d8296",1.1,"#c9d8ea",.4],alluvione:["#9db8c9",2.5,"#eef2f4",.6],frana:["#9db3bd",2.1,"#f0e8da",.5],incendio:["#d9a57c",2.4,"#ffc58a",.45],neve:["#c3d7e8",2.2,"#f3f6ff",.65],ricovero:["#f0c49a",2.8,"#ffd6a0",.5],attesa:["#a9d3ec",3.1,"#fff0d6",.55]},Bd=[["#8fc4e6",3.1],["#a9c3cf",2.4],["#9aa9b5",1.7],["#77889a",1.2]],Gt=null,ft=null,ei=E,Jr=0,jt=1,en=1,_u=0,Mt={x:0,y:2,z:0,r:150,t:.35,p:1.07},je={x:0,y:1,z:0,r:150,t:.35,p:1.07},Fi=0,xc=1;try{let r=localStorage.getItem("citta-lim");Fi=r===null?matchMedia("(pointer:coarse)").matches&&innerWidth>=1500?1:0:+r}catch(r){}let Kr=()=>jt<=760&&!(en<=520&&jt>=600);addEventListener("resize",Qr);let kd=r=>/^(https|\/)/.test(r)?r:Ld+r;i("leggi").onclick=()=>{bu(i("leggi").getAttribute("aria-expanded")==="true"),ft&&(je.r=ft.cam[0]*yu(ft)),i("corpo").scrollTop=0};let gc=()=>{vc(),document.body.classList.add("avvio"),i("avvio").hidden=!1,i("aTit").focus({preventScroll:!0})};i("bMenu").onclick=()=>{let r=Gt;if(r&&r.sq&&!r.finita)return Ec();r&&ea(),Rn(),on(null,0),gc()};let _c=()=>{i("avvio").hidden=!0,document.body.classList.remove("avvio")},vc=()=>{let r=document.querySelector(".guida");r&&r.classList.remove("guida")},Gd=["Verde","Gialla","Arancione","Rossa"],Hd=["Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.","Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.","Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.","Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni."],Zs=r=>on(D[((ft?ft.k-1:-1)+r+mt.length)%mt.length]),Oi=i("voce"),Bi=0,Js=0,Mu=innerWidth<=760?"Visita":"Visita guidata";i("bTour").textContent=Mu,Oi.onended=()=>{zt.voce(0),i("ascolta").textContent="Ascolta",Bi&&(Js=setTimeout(Mc,2200))},i("ascolta").onclick=()=>{Oi.paused?Su():(Rn(),bc())},i("bTour").onclick=()=>{if(Bi){Rn(),bc();return}Bi=1,i("bTour").setAttribute("aria-pressed",!0),i("bTour").textContent=innerWidth<=760?"Ferma":"Ferma visita",ft=null,Mc()};let Sc=r=>(...l)=>{Rn(),r(...l)};i("prec").onclick=Sc(()=>Zs(-1)),i("succ").onclick=Sc(()=>Zs(1)),i("chiudi").onclick=i("bCasa").onclick=Sc(()=>on(null));let Tu=()=>{zt.ferma(ei?1:0),i("bPausa").textContent=ei?"Riprendi":"Pausa",i("bPausa").setAttribute("aria-pressed",ei)};i("bPausa").onclick=()=>{ei=!ei,Tu()},Tu();for(let r of["spilli","gruppi"])i(r).onclick=l=>{let m=l.target.closest("button");m&&(i("eChiudi").click(),Rn(),on(mt[m.dataset.n]))};{let r=i("pSuoni"),l=i("bSuoni"),m=()=>{for(let N of r.querySelectorAll("[data-s]"))N.setAttribute("aria-checked",zt.on[N.dataset.s]);let C=zt.on.musica||zt.on.effetti;l.classList.toggle("muto",!C),l.setAttribute("aria-label",C?"Suoni accesi: scegli musica ed effetti":"Suoni spenti: scegli musica ed effetti")},y=C=>{r.hidden=!C,l.setAttribute("aria-expanded",C)};l.onclick=()=>y(r.hidden),r.onclick=C=>{let N=C.target.closest("[data-s]");N&&(zt.scegli(N.dataset.s,!zt.on[N.dataset.s]),m())},document.addEventListener("pointerdown",C=>{!r.hidden&&!i("mossa").contains(C.target)&&y(!1)}),r.onkeydown=l.onkeydown=C=>{C.key==="Escape"&&!r.hidden&&(y(!1),l.focus(),C.stopPropagation())},m()}document.addEventListener("click",r=>{let l=r.target.closest("button");l&&!l.closest(".risp,#azione,#mossa")&&zt.tocco()}),i("bLim").onclick=()=>{Fi=Fi?0:1;try{localStorage.setItem("citta-lim",Fi)}catch(r){}Qr()};let qd=document.documentElement;document.fullscreenEnabled||(i("bPieno").hidden=!0),i("bPieno").onclick=()=>{let r=document.fullscreenElement?document.exitFullscreen():qd.requestFullscreen();r&&r.catch&&r.catch(()=>{i("bPieno").hidden=!0})},document.addEventListener("fullscreenchange",()=>i("bPieno").textContent=document.fullscreenElement?"Esci da schermo intero":"Schermo intero");{let r=0,l={sx:()=>je.t-=.045,dx:()=>je.t+=.045,piu:()=>xs(.975),meno:()=>xs(1.026)},m=()=>{clearInterval(r),r=0};for(let y of i("mossa").querySelectorAll("[data-m]"))y.onpointerdown=()=>{m(),l[y.dataset.m](),r=setInterval(l[y.dataset.m],30)},y.onpointerup=y.onpointerleave=y.onpointercancel=m,y.oncontextmenu=C=>C.preventDefault(),y.onclick=C=>{if(C.detail===0)for(let N=0;N<5;N++)l[y.dataset.m]()};addEventListener("blur",m)}let Au=r=>{r=[...r];for(let l=r.length-1;l>0;l--){let m=d(Math.random()*(l+1));[r[l],r[m]]=[r[m],r[l]]}return r},xi=[["Rossa","#b3221b","#fff"],["Blu","#0b3a75","#fff"],["Verde","#11733a","#fff"],["Gialla","#ffd21f","#14253d"]],ps={s:2,d:3,t:0},zi=r=>`<span class="sq" style="background:${xi[r][1]};color:${xi[r][2]}">${xi[r][0]}</span>`,Xd=r=>r===1?"1 punto":r+" punti",Tc=0,ms=()=>{clearInterval(Tc),Tc=0},jr=r=>{let l=r?ps.s*ps.d:10;Gt={l:Au(pg).slice(0,l),i:0,p:0,e:[],sq:r?Array(ps.s).fill(0):null,t:r?ps.t:0},wu()},Cc=()=>{let r=Gt;i("gTab").innerHTML=r.sq.map((l,m)=>`<li class="${!r.finita&&m===r.chi?"ora":""}" style="--c:${xi[m][1]};--k:${xi[m][2]}"><span>${xi[m][0]}</span><b>${l}</b></li>`).join("")},Zd=r=>r.length?`<h3>Da ripassare</h3><ul class="lista rip">${r.map(l=>`<li><button type="button" data-n="${l.n}">${l.k}. ${l.t}</button></li>`).join("")}</ul>`:"",Ru=()=>{i("gOpz").hidden=i("gSquadre").hidden=!1,i("gSolo").hidden=i("gApri").hidden=!0,i("gTit").textContent="Sfida a squadre"};i("bGioca").onclick=wc,i("aSquadre").onclick=()=>{wc(),Ru()},i("aGioca").onclick=()=>{wc(),jr(0)},i("aEsplora").onclick=Vd,i("gChiudi").onclick=Ec,i("gioco").onclick=r=>{var C,N;let l=r.target.closest("button"),m=Gt;if(!l||!m)return;let y=l.dataset;if(y.k)Cu(+y.k);else if(y.c){ps[y.c]=+y.v;for(let k of l.parentNode.children)k.setAttribute("aria-pressed",k===l)}else if(y.n){let k=mt[y.n];ea(),on(k)}else(N=(C={gApri:Ru,gSolo:()=>jr(0),gSquadre:()=>jr(1),gAvanti:()=>{m.i<m.l.length-1?(m.i++,wu()):Jd()},gAncora:()=>jr(m.sq?1:0),gFine:()=>{ea(),gc()},gResta:$d,gStop:()=>{ms(),i("gPunti").textContent="",l.remove(),i("gTit").focus({preventScroll:!0})}})[l.id])==null||N.call(C)};let gi=i("scena"),ki=new Map,Ks=0,Rc=0,Ic=0;gi.onpointerdown=r=>{gi.setPointerCapture(r.pointerId),ki.set(r.pointerId,[r.clientX,r.clientY]),Ic=0,Ks=0},gi.onpointermove=r=>{let l=ki.get(r.pointerId);if(!l)return;let m=r.clientX-l[0],y=r.clientY-l[1];if(Ic+=s(m)+s(y),l[0]=r.clientX,l[1]=r.clientY,ki.size>1){let[C,N]=[...ki.values()],k=c(C[0]-N[0],C[1]-N[1]);Ks&&xs(Ks/k),Ks=k,Pu(m/2,y/2)}else r.buttons&2||r.shiftKey?Pu(m,y):(je.t-=m*.0055,je.p=f(je.p-y*.0045,.25,1.5))};let Iu=r=>{ki.delete(r.pointerId),Ks=0};gi.onpointerup=r=>{if(Iu(r),Ic<8&&!ki.size){let l=performance.now();l-Rc<340?(Kd(r),Rc=0):Rc=l}},gi.onpointercancel=Iu,gi.oncontextmenu=r=>r.preventDefault(),gi.addEventListener("wheel",r=>{r.preventDefault(),xs(h(f(r.deltaY,-90,90)*.0016))},{passive:!1});let xs=r=>je.r=f(je.r*r,8,370);addEventListener("keydown",r=>{if(i("elenco").open||r.ctrlKey||r.metaKey||r.altKey||r.target.tagName==="INPUT")return;let l=r.key;if(Gt){l==="Escape"?Ec():l==="PageDown"&&i("gAvanti")&&(r.preventDefault(),i("gAvanti").click());return}if(l==="PageDown"||l==="PageUp"){r.preventDefault(),Rn(),Zs(l==="PageDown"?1:-1);return}if(l==="Escape"&&ft)Rn(),on(null);else if(l==="n"||l==="N")Rn(),Zs(1);else if(l==="p"||l==="P")Rn(),Zs(-1);else if(document.activeElement===gi){if(l==="ArrowLeft")je.t-=.18;else if(l==="ArrowRight")je.t+=.18;else if(l==="ArrowUp")je.p=f(je.p-.1,.25,1.5);else if(l==="ArrowDown")je.p=f(je.p+.1,.25,1.5);else if(l==="+"||l==="=")xs(.86);else if(l==="-")xs(1.16);else return;r.preventDefault()}});let Lu=()=>{let r=mt.find(l=>"#"+l.h===location.hash);r&&r!==ft&&on(r,0)};addEventListener("hashchange",Lu);let Pc=new tt,Lc=new tt,Du=0,ta=0,Dc=0,Nc=0,Uc=0,Uu=0,Fu=0;for(let r of["pointerdown","wheel","keydown"])addEventListener(r,()=>Fu=performance.now(),{passive:!0});let Ou=[...i("spilli").children],Oc=0,zu=1;if(Qr(),Object.assign(Mt,{r:je.r*(E?1:1.35),t:E?je.t:je.t-.7}),E)for(let r=0;r<60;r++)na(.05);else for(let r=0;r<60;r++)na(.05);i("attesa").hidden=!0,window.cittaPronta=1,Lu(),ft||gc(),self.__prova?self.P={Z:mt,C:Mt,D:je,vai:r=>on(r===null?null:mt[r]),avanza:r=>{for(let l=0;l<r*20;l++)na(.05),Nu(.05);W.shadowMap.needsUpdate=!0,Bu(),Fc()},attiva:(r,l)=>yc(mt[r],l),info:()=>W.info.render,suoni:zt.prova}:requestAnimationFrame(ku)}})();
