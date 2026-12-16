/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Me="srgb",ts="srgb-linear",Ar="linear",oe="srgb";const Sa="300 es";class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zr=Math.PI/180,zo=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Kc(i,t){return(i%t+t)%t}function Kr(i,t,e){return(1-e)*i+e*t}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const p=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==p||c!==f||h!==g){let m=1-a;const d=l*p+c*f+h*g+u*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,d*x);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const v=a*x;if(l=l*m+p*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ya.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ya.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new U,ya=new Fs;class Xt{constructor(t,e,n,s,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],d=s[6],x=s[1],M=s[4],v=s[7],E=s[2],w=s[5],R=s[8];return r[0]=o*_+a*x+l*E,r[3]=o*m+a*M+l*w,r[6]=o*d+a*v+l*R,r[1]=c*_+h*x+u*E,r[4]=c*m+h*M+u*w,r[7]=c*d+h*v+u*R,r[2]=p*_+f*x+g*E,r[5]=p*m+f*M+g*w,r[8]=p*d+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new Xt;function tc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){const i=Rr("canvas");return i.style.display="block",i}const ba={};function Ls(i){i in ba||(ba[i]=!0,console.warn(i))}function Jc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ea=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ta=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qc(){const i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}const ee=Qc();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class th{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=Rr("canvas")),Ai.width=t.width,Ai.height=t.height;const s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eh=0;class Ko{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qr(s[o].image)):r.push(Qr(s[o]))}else r=Qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nh=0;const to=new U;class Fe extends is{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=Fe.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=ii(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=300;Fe.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,E=(d+1)/2,w=(h+p)/4,R=(u+_)/4,C=(g+m)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=R/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(p-h)/x,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ih extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Fe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ko(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ec extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Vs.subVectors(this.max,cs),Ri.subVectors(t.a,cs),Ci.subVectors(t.b,cs),Pi.subVectors(t.c,cs),Wn.subVectors(Ci,Ri),Xn.subVectors(Pi,Ci),ai.subVectors(Ri,Pi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!eo(e,Ri,Ci,Pi,Vs)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,Ri,Ci,Pi,Vs))?!1:(Hs.crossVectors(Wn,Xn),e=[Hs.x,Hs.y,Hs.z],eo(e,Ri,Ci,Pi,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Nn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,Gs=new bi,Ri=new U,Ci=new U,Pi=new U,Wn=new U,Xn=new U,ai=new U,cs=new U,Vs=new U,Hs=new U,li=new U;function eo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const rh=new bi,hs=new U,no=new U;class Ei{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(no)),this.expandByPoint(hs.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bn=new U,io=new U,Ws=new U,qn=new U,so=new U,Xs=new U,ro=new U;class $o{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){io.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(io);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ws),a=qn.dot(this.direction),l=-qn.dot(Ws),c=qn.lengthSq(),h=Math.abs(1-o*o);let u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const _=1/h;u*=_,p*=_,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(io).addScaledVector(Ws,p),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){so.subVectors(e,t),Xs.subVectors(n,t),ro.crossVectors(so,Xs);let o=this.direction.dot(ro),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);const l=a*this.direction.dot(Xs.crossVectors(qn,Xs));if(l<0)return null;const c=a*this.direction.dot(so.cross(qn));if(c<0||l+c>o)return null;const h=-a*qn.dot(ro);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,g,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,p,f,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-_*u}else if(t.order==="XZY"){const p=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oh,t,ah)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Yn.crossVectors(n,Je),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Yn.crossVectors(n,Je)),Yn.normalize(),qs.crossVectors(Je,Yn),s[0]=Yn.x,s[4]=qs.x,s[8]=Je.x,s[1]=Yn.y,s[5]=qs.y,s[9]=Je.y,s[2]=Yn.z,s[6]=qs.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],d=n[14],x=n[3],M=n[7],v=n[11],E=n[15],w=s[0],R=s[4],C=s[8],y=s[12],b=s[1],D=s[5],L=s[9],N=s[13],F=s[2],V=s[6],G=s[10],K=s[14],k=s[3],tt=s[7],$=s[11],j=s[15];return r[0]=o*w+a*b+l*F+c*k,r[4]=o*R+a*D+l*V+c*tt,r[8]=o*C+a*L+l*G+c*$,r[12]=o*y+a*N+l*K+c*j,r[1]=h*w+u*b+p*F+f*k,r[5]=h*R+u*D+p*V+f*tt,r[9]=h*C+u*L+p*G+f*$,r[13]=h*y+u*N+p*K+f*j,r[2]=g*w+_*b+m*F+d*k,r[6]=g*R+_*D+m*V+d*tt,r[10]=g*C+_*L+m*G+d*$,r[14]=g*y+_*N+m*K+d*j,r[3]=x*w+M*b+v*F+E*k,r[7]=x*R+M*D+v*V+E*tt,r[11]=x*C+M*L+v*G+E*$,r[15]=x*y+M*N+v*K+E*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*f-n*l*f)+_*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-n*o*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],_=t[13],m=t[14],d=t[15],x=u*m*c-_*p*c+_*l*f-a*m*f-u*l*d+a*p*d,M=g*p*c-h*m*c-g*l*f+o*m*f+h*l*d-o*p*d,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*d+o*u*d,E=g*u*l-h*_*l-g*a*p+o*_*p+h*a*m-o*u*m,w=e*x+n*M+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=x*R,t[1]=(_*p*r-u*m*r-_*s*f+n*m*f+u*s*d-n*p*d)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*R,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*f-n*l*f)*R,t[4]=M*R,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*d+e*p*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*d-e*u*d)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=E*R,t[13]=(h*_*s-g*u*s+g*n*p-e*_*p-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,_=o*h,m=o*u,d=a*u,x=l*c,M=l*h,v=l*u,E=n.x,w=n.y,R=n.z;return s[0]=(1-(_+d))*E,s[1]=(f+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(p+d))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*R,s[9]=(m-x)*R,s[10]=(1-(p+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/r,h=1/o,u=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=2e3,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===2e3)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===2001)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=2e3,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===2e3)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===2001)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new U,vn=new se,oh=new U(0,0,0),ah=new U(1,1,1),Yn=new U,qs=new U,Je=new U,wa=new se,Aa=new Fs;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class nc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lh=0;const Ra=new U,Li=new Fs,On=new se,Ys=new U,us=new U,ch=new U,hh=new Fs,Ca=new U(1,0,0),Pa=new U(0,1,0),Da=new U(0,0,1),La={type:"added"},uh={type:"removed"},Ii={type:"childadded",child:null},oo={type:"childremoved",child:null};class be extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new U,e=new En,n=new Fs,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Xt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(Pa,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(Pa,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(us,Ys,this.up):On.lookAt(Ys,us,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(On),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(La),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uh),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(La),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,hh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new U,zn=new U,ao=new U,kn=new U,Ui=new U,Fi=new U,Ia=new U,lo=new U,co=new U,ho=new U,uo=new Se,fo=new Se,po=new Se;class dn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),zn.subVectors(n,e),ao.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(zn),l=xn.dot(ao),c=zn.dot(zn),h=zn.dot(ao),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,e),fo.fromBufferAttribute(t,n),po.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uo,r.x),o.addScaledVector(fo,r.y),o.addScaledVector(po,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),zn.subVectors(t,e),xn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Fi.subVectors(r,n),lo.subVectors(t,n);const l=Ui.dot(lo),c=Fi.dot(lo);if(l<=0&&c<=0)return e.copy(n);co.subVectors(t,s);const h=Ui.dot(co),u=Fi.dot(co);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);ho.subVectors(t,r);const f=Ui.dot(ho),g=Fi.dot(ho);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ia.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ia,a);const d=1/(m+_+p);return o=_*d,a=p*d,e.copy(n).addScaledVector(Ui,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},js={h:0,s:0,l:0};function mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Kc(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mo(o,r,t+1/3),this.g=mo(o,r,t),this.b=mo(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ee.workingToColorSpace(Oe.copy(this),t),Math.round($t(Oe.r*255,0,255))*65536+Math.round($t(Oe.g*255,0,255))*256+Math.round($t(Oe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Me){ee.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(js);const n=Kr(jn.h,js.h,e),s=Kr(jn.s,js.s,e),r=Kr(jn.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ot;Ot.NAMES=ic;let fh=0;class Hn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tn extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new U,Zs=new Lt;let dh=0;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class sc extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rc extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class zt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ph=0;const hn=new se,go=new be,Ni=new U,Qe=new bi,fs=new bi,Pe=new U;class ie extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tc(t)?rc:sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Qe.min,fs.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,fs.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(fs.min),Qe.expandByPoint(fs.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),Pe.add(Ni)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;const c=new U,h=new U,u=new U,p=new Lt,f=new Lt,g=new Lt,_=new U,m=new U;function d(C,y,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(p),g.sub(p);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(_),a[y].add(_),a[b].add(_),l[C].add(m),l[y].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,y=x.length;C<y;++C){const b=x[C],D=b.start,L=b.count;for(let N=D,F=D+L;N<F;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new U,v=new U,E=new U,w=new U;function R(C){E.fromBufferAttribute(s,C),w.copy(E);const y=a[C];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(w,y);const D=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,y=x.length;C<y;++C){const b=x[C],D=b.start,L=b.count;for(let N=D,F=D+L;N<F;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Ae(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ua=new se,ci=new $o,Ks=new Ei,Fa=new U,$s=new U,Js=new U,Qs=new U,_o=new U,tr=new U,Na=new U,er=new U;class Qt extends be{constructor(t=new ie,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(_o.fromBufferAttribute(u,t),o?tr.addScaledVector(_o,h):tr.addScaledVector(_o.sub(e),h))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(Ks.containsPoint(ci.origin)===!1&&(ci.intersectSphere(Ks,Fa)===null||ci.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Ua.copy(r).invert(),ci.copy(t.ray).applyMatrix4(Ua),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],d=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,E=M;v<E;v+=3){const w=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=nr(this,d,t,n,c,h,u,w,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=nr(this,o,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],d=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,E=M;v<E;v+=3){const w=v,R=v+1,C=v+2;s=nr(this,d,t,n,c,h,u,w,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){const x=m,M=m+1,v=m+2;s=nr(this,o,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mh(i,t,e,n,s,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===0,a),l===null)return null;er.copy(a),er.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,Js),i.getVertexPosition(c,Qs);const h=mh(i,t,e,n,$s,Js,Qs,Na);if(h){const u=new U;dn.getBarycoord(Na,$s,Js,Qs,u),s&&(h.uv=dn.getInterpolatedAttribute(s,a,l,c,u,new Lt)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,l,c,u,new Lt)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new U,materialIndex:0};dn.getNormal($s,Js,Qs,p.normal),h.face=p,h.barycoord=u}return h}class Ze extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(_,m,d,x,M,v,E,w,R,C,y){const b=v/R,D=E/C,L=v/2,N=E/2,F=w/2,V=R+1,G=C+1;let K=0,k=0;const tt=new U;for(let $=0;$<G;$++){const j=$*D-N;for(let rt=0;rt<V;rt++){const J=rt*b-L;tt[_]=J*x,tt[m]=j*M,tt[d]=F,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[m]=0,tt[d]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(rt/R),u.push(1-$/C),K+=1}}for(let $=0;$<C;$++)for(let j=0;j<R;j++){const rt=p+j+V*$,J=p+j+V*($+1),lt=p+(j+1)+V*($+1),vt=p+(j+1)+V*$;l.push(rt,J,vt),l.push(J,lt,vt),k+=6}a.addGroup(f,k,y),f+=k,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function gh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const _h={clone:es,merge:We};var vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vh,this.fragmentShader=xh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ac extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new U,Ba=new Lt,Oa=new Lt;class tn extends ac{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Ba,Oa),e.subVectors(Oa,Ba)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Oi=1;class lc extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Bi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new tn(Bi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new tn(Bi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new tn(Bi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new tn(Bi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new tn(Bi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cc extends Fe{constructor(t=[],e=301,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hc extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new lc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ze extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mh={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Jo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class uc extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new U;class Cr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Cr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fc extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const ds=new U,ki=new U,Gi=new U,Vi=new Lt,ps=new Lt,dc=new se,ir=new U,ms=new U,sr=new U,za=new Lt,xo=new Lt,ka=new Lt;class yh extends be{constructor(t=new fc){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sh(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Cr(n,3,0,!1)),zi.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),dc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;rr(ir.set(-.5,-.5,0),Gi,o,ki,s,r),rr(ms.set(.5,-.5,0),Gi,o,ki,s,r),rr(sr.set(.5,.5,0),Gi,o,ki,s,r),za.set(0,0),xo.set(1,0),ka.set(1,1);let a=t.ray.intersectTriangle(ir,ms,sr,!1,ds);if(a===null&&(rr(ms.set(-.5,.5,0),Gi,o,ki,s,r),xo.set(0,1),a=t.ray.intersectTriangle(ir,sr,ms,!1,ds),a===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:dn.getInterpolation(ds,ir,ms,sr,za,xo,ka,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function rr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ps.x=r*Vi.x-s*Vi.y,ps.y=s*Vi.x+r*Vi.y):ps.copy(Vi),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4(dc)}class Qo extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=1003,h=1003,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pr extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new se,Ga=new se,or=[],Va=new bi,bh=new se,gs=new Qt,_s=new Ei;class Dr extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Va.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Va)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),_s.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Ga.multiplyMatrices(n,Hi),gs.matrixWorld=Ga,gs.raycast(t,or);for(let o=0,a=or.length;o<a;o++){const l=or[o];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mo=new U,Eh=new U,Th=new Xt;class pi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mo.subVectors(n,e).cross(Eh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Th.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new Ei,wh=new Lt(.5,.5),ar=new U;class ta{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],_=r[9],m=r[10],d=r[11],x=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,d-g,E-x).normalize(),s[1].setComponents(c+o,f+h,d+g,E+x).normalize(),s[2].setComponents(c+a,f+u,d+_,E+M).normalize(),s[3].setComponents(c-a,f-u,d-_,E-M).normalize(),n)s[4].setComponents(l,p,m,v).normalize(),s[5].setComponents(c-l,f-p,d-m,E-v).normalize();else if(s[4].setComponents(c-l,f-p,d-m,E-v).normalize(),e===2e3)s[5].setComponents(c+l,f+p,d+m,E+v).normalize();else if(e===2001)s[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);const e=wh.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ar.x=s.normal.x>0?t.max.x:t.min.x,ar.y=s.normal.y>0?t.max.y:t.min.y,ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ea extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new U,Ir=new U,Ha=new se,vs=new $o,lr=new Ei,So=new U,Wa=new U;class Ah extends be{constructor(t=new ie,e=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lr.fromBufferAttribute(e,s-1),Ir.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lr.distanceTo(Ir);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),lr.radius+=r,t.ray.intersectsSphere(lr)===!1)return;Ha.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Ha);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const d=h.getX(_),x=h.getX(_+1),M=cr(this,t,vs,l,d,x,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),d=cr(this,t,vs,l,_,m,g-1);d&&e.push(d)}}else{const f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const d=cr(this,t,vs,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=cr(this,t,vs,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Lr.fromBufferAttribute(a,s),Ir.fromBufferAttribute(a,r),e.distanceSqToSegment(Lr,Ir,So,Wa)>n)return;So.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(So);if(!(c<t.near||c>t.far))return{distance:c,point:Wa.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xa=new U,qa=new U;class na extends Ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xa.fromBufferAttribute(e,s),qa.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xa.distanceTo(qa);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rh extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ya=new se,ko=new $o,hr=new Ei,ur=new U;class Ch extends be{constructor(t=new ie,e=new Rh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;Ya.copy(s).invert(),ko.copy(t.ray).applyMatrix4(Ya);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,_=f;g<_;g++){const m=c.getX(g);ur.fromBufferAttribute(u,m),ja(ur,m,l,s,t,e,this)}}else{const p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,_=f;g<_;g++)ur.fromBufferAttribute(u,g),ja(ur,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ja(i,t,e,n,s,r,o){const a=ko.distanceSqToPoint(i);if(a<e){const l=new U;ko.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Un extends Fe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ia extends Fe{constructor(t,e,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pc extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sa extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xe extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],f=[];let g=0;const _=[],m=n/2;let d=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(f,2));function x(){const v=new U,E=new U;let w=0;const R=(e-t)/n;for(let C=0;C<=r;C++){const y=[],b=C/r,D=b*(e-t)+t;for(let L=0;L<=s;L++){const N=L/s,F=N*l+a,V=Math.sin(F),G=Math.cos(F);E.x=D*V,E.y=-b*n+m,E.z=D*G,u.push(E.x,E.y,E.z),v.set(V,R,G).normalize(),p.push(v.x,v.y,v.z),f.push(N,1-b),y.push(g++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){const b=_[y][C],D=_[y+1][C],L=_[y+1][C+1],N=_[y][C+1];(t>0||y!==0)&&(h.push(b,D,N),w+=3),(e>0||y!==r-1)&&(h.push(D,L,N),w+=3)}c.addGroup(d,w,0),d+=w}function M(v){const E=g,w=new Lt,R=new U;let C=0;const y=v===!0?t:e,b=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*b,0),p.push(0,b,0),f.push(.5,.5),g++;const D=g;for(let L=0;L<=s;L++){const F=L/s*l+a,V=Math.cos(F),G=Math.sin(F);R.x=y*G,R.y=m*b,R.z=y*V,u.push(R.x,R.y,R.z),p.push(0,b,0),w.x=V*.5+.5,w.y=G*.5*b+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){const N=E+L,F=D+L;v===!0?h.push(F,F+1,N):h.push(F+1,F,N),C+=3}c.addGroup(d,C,v===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new U,v=new U,E=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],E),l(M,v,E,x)}function l(x,M,v,E){const w=E+1,R=[];for(let C=0;C<=w;C++){R[C]=[];const y=x.clone().lerp(v,C/w),b=M.clone().lerp(v,C/w),D=w-C;for(let L=0;L<=D;L++)L===0&&C===w?R[C][L]=y:R[C][L]=y.clone().lerp(b,L/D)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){const b=Math.floor(y/2);y%2===0?(p(R[C][b+1]),p(R[C+1][b]),p(R[C][b])):(p(R[C][b+1]),p(R[C+1][b+1]),p(R[C+1][b]))}}function c(x){const M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,E=d(x)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],E=o[x+4],w=Math.max(M,v,E),R=Math.min(M,v,E);w>.9&&R<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new U,M=new U,v=new U,E=new U,w=new Lt,R=new Lt,C=new Lt;for(let y=0,b=0;y<r.length;y+=9,b+=6){x.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),E.copy(x).add(M).add(v).divideScalar(3);const D=m(E);_(w,b+0,x,D),_(R,b+2,M,D),_(C,b+4,v,D)}}function _(x,M,v,E){E<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}class Hr extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class qe extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const x=d*p-o;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const M=x+c*d,v=x+c*(d+1),E=x+1+c*(d+1),w=x+1+c*d;f.push(M,v,w),f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wr extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,p=new U,f=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const x=[],M=d/n;let v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(w+v,1-M),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){const M=h[d][x+1],v=h[d][x],E=h[d+1][x],w=h[d+1][x+1];(d!==0||o>0)&&f.push(M,v,w),(d!==n-1||l<Math.PI)&&f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ns extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,p=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ss extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ph extends ss{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gn extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dh extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lh extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mc extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ih extends mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new se,Za=new U,Ka=new U;class Uh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Za.setFromMatrixPosition(t.matrixWorld),e.position.copy(Za),Ka.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ka),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class oa extends ac{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fh extends Uh{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gc extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nh extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Bh extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function $a(i,t,e,n){const s=Oh(n);switch(e){case 1021:return i*t;case 1028:return i*t/s.components*s.byteLength;case 1029:return i*t/s.components*s.byteLength;case 1030:return i*t*2/s.components*s.byteLength;case 1031:return i*t*2/s.components*s.byteLength;case 1022:return i*t*3/s.components*s.byteLength;case 1023:return i*t*4/s.components*s.byteLength;case 1033:return i*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Oh(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _c(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zh(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){const g=u[p],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
#endif`,Zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$h=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,tu=`#ifdef USE_BUMPMAP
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
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cu=`#define PI 3.141592653589793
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
} // validated`,hu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uu=`vec3 transformedNormal = objectNormal;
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
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",_u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Au=`#ifdef USE_GRADIENTMAP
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
}`,Ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Du=`uniform bool receiveShadow;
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
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bu=`PhysicalMaterial material;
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
#endif`,Ou=`struct PhysicalMaterial {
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
}`,zu=`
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
#endif`,ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zu=`#if defined( USE_POINTS_UV )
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
#endif`,Ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$u=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tf=`float getShadowMask() {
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
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,If=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,jf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#define LAMBERT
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
}`,id=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,rd=`#define MATCAP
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
}`,od=`#define NORMAL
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
}`,ad=`#define NORMAL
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
}`,ld=`#define PHONG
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
}`,cd=`#define PHONG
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
}`,hd=`#define STANDARD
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
}`,ud=`#define STANDARD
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
}`,fd=`#define TOON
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
}`,dd=`#define TOON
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
}`,pd=`uniform float size;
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#include <common>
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
}`,_d=`uniform vec3 color;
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
}`,vd=`uniform float rotation;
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
}`,xd=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:kh,alphahash_pars_fragment:Gh,alphamap_fragment:Vh,alphamap_pars_fragment:Hh,alphatest_fragment:Wh,alphatest_pars_fragment:Xh,aomap_fragment:qh,aomap_pars_fragment:Yh,batching_pars_vertex:jh,batching_vertex:Zh,begin_vertex:Kh,beginnormal_vertex:$h,bsdfs:Jh,iridescence_fragment:Qh,bumpmap_pars_fragment:tu,clipping_planes_fragment:eu,clipping_planes_pars_fragment:nu,clipping_planes_pars_vertex:iu,clipping_planes_vertex:su,color_fragment:ru,color_pars_fragment:ou,color_pars_vertex:au,color_vertex:lu,common:cu,cube_uv_reflection_fragment:hu,defaultnormal_vertex:uu,displacementmap_pars_vertex:fu,displacementmap_vertex:du,emissivemap_fragment:pu,emissivemap_pars_fragment:mu,colorspace_fragment:gu,colorspace_pars_fragment:_u,envmap_fragment:vu,envmap_common_pars_fragment:xu,envmap_pars_fragment:Mu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Lu,envmap_vertex:yu,fog_vertex:bu,fog_pars_vertex:Eu,fog_fragment:Tu,fog_pars_fragment:wu,gradientmap_pars_fragment:Au,lightmap_pars_fragment:Ru,lights_lambert_fragment:Cu,lights_lambert_pars_fragment:Pu,lights_pars_begin:Du,lights_toon_fragment:Iu,lights_toon_pars_fragment:Uu,lights_phong_fragment:Fu,lights_phong_pars_fragment:Nu,lights_physical_fragment:Bu,lights_physical_pars_fragment:Ou,lights_fragment_begin:zu,lights_fragment_maps:ku,lights_fragment_end:Gu,logdepthbuf_fragment:Vu,logdepthbuf_pars_fragment:Hu,logdepthbuf_pars_vertex:Wu,logdepthbuf_vertex:Xu,map_fragment:qu,map_pars_fragment:Yu,map_particle_fragment:ju,map_particle_pars_fragment:Zu,metalnessmap_fragment:Ku,metalnessmap_pars_fragment:$u,morphinstance_vertex:Ju,morphcolor_vertex:Qu,morphnormal_vertex:tf,morphtarget_pars_vertex:ef,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:of,normal_pars_vertex:af,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:df,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:_f,dithering_fragment:vf,dithering_pars_fragment:xf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:bf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Tf,skinbase_vertex:wf,skinning_pars_vertex:Af,skinning_vertex:Rf,skinnormal_vertex:Cf,specularmap_fragment:Pf,specularmap_pars_fragment:Df,tonemapping_fragment:Lf,tonemapping_pars_fragment:If,transmission_fragment:Uf,transmission_pars_fragment:Ff,uv_pars_fragment:Nf,uv_pars_vertex:Bf,uv_vertex:Of,worldpos_vertex:zf,background_vert:kf,background_frag:Gf,backgroundCube_vert:Vf,backgroundCube_frag:Hf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distanceRGBA_vert:jf,distanceRGBA_frag:Zf,equirect_vert:Kf,equirect_frag:$f,linedashed_vert:Jf,linedashed_frag:Qf,meshbasic_vert:td,meshbasic_frag:ed,meshlambert_vert:nd,meshlambert_frag:id,meshmatcap_vert:sd,meshmatcap_frag:rd,meshnormal_vert:od,meshnormal_frag:ad,meshphong_vert:ld,meshphong_frag:cd,meshphysical_vert:hd,meshphysical_frag:ud,meshtoon_vert:fd,meshtoon_frag:dd,points_vert:pd,points_frag:md,shadow_vert:gd,shadow_frag:_d,sprite_vert:vd,sprite_frag:xd},ft={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Cn={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:We([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const fr={r:0,b:0,g:0},ui=new En,Md=new se;function Sd(i,t,e,n,s,r,o){const a=new Ot(0);let l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const E=g(M);E===null?d(a,l):E&&E.isColor&&(d(E,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===306)?(h===void 0&&(h=new Qt(new Ze(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:es(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ui.copy(v.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Md.makeRotationFromEuler(ui)),h.material.toneMapped=ee.getTransfer(E.colorSpace)!==oe,(u!==E||p!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,p=E.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Qt(new qe(2,2),new on({name:"BackgroundMaterial",uniforms:es(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(E.colorSpace)!==oe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||p!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,p=E.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(fr,oc(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:_,addToRenderList:m,dispose:x}}function yd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(b,D,L,N,F){let V=!1;const G=u(N,L,D);r!==G&&(r=G,c(r.object)),V=f(b,N,L,F),V&&g(b,N,L,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(b,D,L,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,L){const N=L.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let V=F[D.id];V===void 0&&(V={},F[D.id]=V);let G=V[N];return G===void 0&&(G=p(l()),V[N]=G),G}function p(b){const D=[],L=[],N=[];for(let F=0;F<e;F++)D[F]=0,L[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,D,L,N){const F=r.attributes,V=D.attributes;let G=0;const K=L.getAttributes();for(const k in K)if(K[k].location>=0){const $=F[k];let j=V[k];if(j===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),$===void 0||$.attribute!==j||j&&$.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(b,D,L,N){const F={},V=D.attributes;let G=0;const K=L.getAttributes();for(const k in K)if(K[k].location>=0){let $=V[k];$===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const j={};j.attribute=$,$&&$.data&&(j.data=$.data),F[k]=j,G++}r.attributes=F,r.attributesNum=G,r.index=N}function _(){const b=r.newAttributes;for(let D=0,L=b.length;D<L;D++)b[D]=0}function m(b){d(b,0)}function d(b,D){const L=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;L[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),F[b]!==D&&(i.vertexAttribDivisor(b,D),F[b]=D)}function x(){const b=r.newAttributes,D=r.enabledAttributes;for(let L=0,N=D.length;L<N;L++)D[L]!==b[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function M(b,D,L,N,F,V,G){G===!0?i.vertexAttribIPointer(b,D,L,F,V):i.vertexAttribPointer(b,D,L,N,F,V)}function v(b,D,L,N){_();const F=N.attributes,V=L.getAttributes(),G=D.defaultAttributeValues;for(const K in V){const k=V[K];if(k.location>=0){let tt=F[K];if(tt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){const $=tt.normalized,j=tt.itemSize,rt=t.get(tt);if(rt===void 0)continue;const J=rt.buffer,lt=rt.type,vt=rt.bytesPerElement,X=lt===i.INT||lt===i.UNSIGNED_INT||tt.gpuType===1013;if(tt.isInterleavedBufferAttribute){const Z=tt.data,ht=Z.stride,Ct=tt.offset;if(Z.isInstancedInterleavedBuffer){for(let Mt=0;Mt<k.locationSize;Mt++)d(k.location+Mt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)m(k.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Mt=0;Mt<k.locationSize;Mt++)M(k.location+Mt,j/k.locationSize,lt,$,ht*vt,(Ct+j/k.locationSize*Mt)*vt,X)}else{if(tt.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)d(k.location+Z,tt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Z=0;Z<k.locationSize;Z++)M(k.location+Z,j/k.locationSize,lt,$,j*vt,j/k.locationSize*Z*vt,X)}}else if(G!==void 0){const $=G[K];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}x()}function E(){C();for(const b in n){const D=n[b];for(const L in D){const N=D[L];for(const F in N)h(N[F].object),delete N[F];delete D[L]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const L in D){const N=D[L];for(const F in N)h(N[F].object),delete N[F];delete D[L]}delete n[b.id]}function R(b){for(const D in n){const L=n[D];if(L[b.id]===void 0)continue;const N=L[b.id];for(const F in N)h(N[F].object),delete N[F];delete L[b.id]}}function C(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function bd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ed(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==1023&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==1009&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==1015&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function Td(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new pi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,M=x*4;let v=d.clippingState||null;l.value=v,v=h(g,p,M,f);for(let E=0;E!==M;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=f+_*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function wd(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ki=4,Ja=[.125,.215,.35,.446,.526,.582],gi=20,bo=new oa,Qa=new Ot;let Eo=null,To=0,wo=0,Ao=!1;const mi=(1+Math.sqrt(5))/2,Wi=1/mi,tl=[new U(-mi,Wi,0),new U(mi,Wi,0),new U(-Wi,0,mi),new U(Wi,0,mi),new U(0,mi,-Wi),new U(0,mi,Wi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ad=new U;class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Ad}=r;Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,To,wo),this._renderer.xr.enabled=Ao,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ts,depthBuffer:!1},s=nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rd(r)),this._blurMaterial=Cd(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,bo)}_sceneToCubeUV(t,e,n,s,r){const l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Qa),u.toneMapping=0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Tn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Qt(new Ze,_);let d=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,d=!0):(_.color.copy(Qa),d=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const E=this._cubeSize;dr(s,v*E,M>2?E:0,E,E),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===301||t.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tl[(s-r-1)%tl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const d=[];let x=0;for(let R=0;R<gi;++R){const C=R/_,y=Math.exp(-C*C/2);d.push(y),R===0?x+=y:R<m&&(x+=2*y)}for(let R=0;R<d.length;R++)d[R]=d[R]/x;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const v=this._sizeLods[s],E=3*v*(s>M-Ki?s-M+Ki:0),w=4*(this._cubeSize-v);dr(e,E,w,3*v,2*v),l.setRenderTarget(e),l.render(u,bo)}}function Rd(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+Ja.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=Ja[o-i+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(d*g*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,C=w>2?0:-1,y=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];x.set(y,_*g*w),M.set(p,m*g*w);const b=[w,w,w,w,w,w];v.set(b,d*g*w)}const E=new ie;E.setAttribute("position",new Ae(x,_)),E.setAttribute("uv",new Ae(M,m)),E.setAttribute("faceIndex",new Ae(v,d)),t.push(E),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nl(i,t,e){const n=new Vn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cd(i,t,e){const n=new Float32Array(gi),s=new U(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:aa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function il(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:aa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sl(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function aa(){return`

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
	`}function Pd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new el(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new el(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ld(i,t,e,n){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(u){const p=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const E=x[M+0],w=x[M+1],R=x[M+2];p.push(E,w,w,R,R,E)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const E=M+0,w=M+1,R=M+2;p.push(E,w,w,R,R,E)}}else return;const m=new(tc(p)?rc:sc)(p,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const p=r.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Id(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function u(p,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=f[x]*_[x];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ud(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fd(i,t,e){const n=new WeakMap,s=new Se;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*E*4*u),R=new ec(w,v,E,u);R.type=1015,R.needsUpdate=!0;const C=M*4;for(let b=0;b<u;b++){const D=m[b],L=d[b],N=x[b],F=v*E*4*b;for(let V=0;V<D.count;V++){const G=V*C;f===!0&&(s.fromBufferAttribute(D,V),w[F+G+0]=s.x,w[F+G+1]=s.y,w[F+G+2]=s.z,w[F+G+3]=0),g===!0&&(s.fromBufferAttribute(L,V),w[F+G+4]=s.x,w[F+G+5]=s.y,w[F+G+6]=s.z,w[F+G+7]=0),_===!0&&(s.fromBufferAttribute(N,V),w[F+G+8]=s.x,w[F+G+9]=s.y,w[F+G+10]=s.z,w[F+G+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new Lt(v,E)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Nd(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const vc=new Fe,rl=new ia(1,1),xc=new ec,Mc=new sh,Sc=new cc,ol=[],al=[],ll=new Float32Array(16),cl=new Float32Array(9),hl=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ol[s];if(r===void 0&&(r=new Float32Array(s),ol[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=al[t];e===void 0&&(e=new Int32Array(t),al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Od(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function zd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function kd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Gd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;hl.set(n),i.uniformMatrix2fv(this.addr,!1,hl),Ce(e,n)}}function Vd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Ce(e,n)}}function Hd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;ll.set(n),i.uniformMatrix4fv(this.addr,!1,ll),Ce(e,n)}}function Wd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function qd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Yd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function jd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Kd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function $d(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Jd(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rl.compareFunction=515,r=rl):r=vc,e.setTexture2D(t||r,s)}function Qd(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mc,s)}function tp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sc,s)}function ep(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xc,s)}function np(i){switch(i){case 5126:return Bd;case 35664:return Od;case 35665:return zd;case 35666:return kd;case 35674:return Gd;case 35675:return Vd;case 35676:return Hd;case 5124:case 35670:return Wd;case 35667:case 35671:return Xd;case 35668:case 35672:return qd;case 35669:case 35673:return Yd;case 5125:return jd;case 36294:return Zd;case 36295:return Kd;case 36296:return $d;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return Qd;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return ep}}function ip(i,t){i.uniform1fv(this.addr,t)}function sp(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function rp(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function op(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function ap(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lp(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cp(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hp(i,t){i.uniform1iv(this.addr,t)}function up(i,t){i.uniform2iv(this.addr,t)}function fp(i,t){i.uniform3iv(this.addr,t)}function dp(i,t){i.uniform4iv(this.addr,t)}function pp(i,t){i.uniform1uiv(this.addr,t)}function mp(i,t){i.uniform2uiv(this.addr,t)}function gp(i,t){i.uniform3uiv(this.addr,t)}function _p(i,t){i.uniform4uiv(this.addr,t)}function vp(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vc,r[o])}function xp(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mc,r[o])}function Mp(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sc,r[o])}function Sp(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xc,r[o])}function yp(i){switch(i){case 5126:return ip;case 35664:return sp;case 35665:return rp;case 35666:return op;case 35674:return ap;case 35675:return lp;case 35676:return cp;case 5124:case 35670:return hp;case 35667:case 35671:return up;case 35668:case 35672:return fp;case 35669:case 35673:return dp;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return Sp}}class bp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=np(e.type)}}class Ep{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}}class Tp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function ul(i,t){i.seq.push(t),i.map[t.id]=t}function wp(i,t,e){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const r=Ro.exec(n),o=Ro.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ul(e,c===void 0?new bp(a,i,t):new Ep(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Tp(a),ul(e,u)),e=u}}}class Er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wp(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function fl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ap=37297;let Rp=0;function Cp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dl=new Xt;function Pp(i){ee._getMatrix(dl,ee.workingColorSpace,i);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cp(i.getShaderSource(t),a)}else return r}function Dp(i,t){const e=Pp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lp(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pr=new U;function Ip(){ee.getLuminanceCoefficients(pr);const i=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Up(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Fp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Np(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function ml(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(Bp,zp)}const Op=new Map;function zp(i,t){let e=Yt[t];if(e===void 0){const n=Op.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}const kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _l(i){return i.replace(kp,Gp)}function Gp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Xp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function qp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yp(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Vp(e),c=Hp(e),h=Wp(e),u=Xp(e),p=qp(e),f=Up(e),g=Fp(r),_=s.createProgram();let m,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(m=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Yt.tonemapping_pars_fragment:"",e.toneMapping!==0?Lp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Dp("linearToOutputTexel",e.outputColorSpace),Ip(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=Go(o),o=ml(o,e),o=gl(o,e),a=Go(a),a=ml(a,e),a=gl(a,e),o=_l(o),a=_l(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=x+m+o,v=x+d+a,E=fl(s,s.VERTEX_SHADER,M),w=fl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(w)||"",V=L.trim(),G=N.trim(),K=F.trim();let k=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const $=pl(s,E,"vertex"),j=pl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+$+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||K==="")&&(tt=!1);tt&&(D.diagnostics={runnable:k,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:d}})}s.deleteShader(E),s.deleteShader(w),C=new Er(s,_),y=Np(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ap)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let jp=0;class Zp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Kp(t),e.set(t,n)),n}}class Kp{constructor(t){this.id=jp++,this.code=t,this.usedTimes=0}}function $p(i,t,e,n,s,r,o){const a=new nc,l=new Zp,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,D,L,N){const F=L.fog,V=N.geometry,G=y.isMeshStandardMaterial?L.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),k=K&&K.mapping===306?K.image.height:null,tt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=$!==void 0?$.length:0;let rt=0;V.morphAttributes.position!==void 0&&(rt=1),V.morphAttributes.normal!==void 0&&(rt=2),V.morphAttributes.color!==void 0&&(rt=3);let J,lt,vt,X;if(tt){const ne=Cn[tt];J=ne.vertexShader,lt=ne.fragmentShader}else J=y.vertexShader,lt=y.fragmentShader,l.update(y),vt=l.getVertexShaderID(y),X=l.getFragmentShaderID(y);const Z=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Ct=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,qt=!!y.map,ve=!!y.matcap,P=!!K,Ht=!!y.aoMap,kt=!!y.lightMap,Pt=!!y.bumpMap,gt=!!y.normalMap,ue=!!y.displacementMap,St=!!y.emissiveMap,Vt=!!y.metalnessMap,Te=!!y.roughnessMap,Rt=y.anisotropy>0,A=y.clearcoat>0,S=y.dispersion>0,O=y.iridescence>0,Y=y.sheen>0,et=y.transmission>0,q=Rt&&!!y.anisotropyMap,At=A&&!!y.clearcoatMap,at=A&&!!y.clearcoatNormalMap,yt=A&&!!y.clearcoatRoughnessMap,Tt=O&&!!y.iridescenceMap,nt=O&&!!y.iridescenceThicknessMap,dt=Y&&!!y.sheenColorMap,It=Y&&!!y.sheenRoughnessMap,bt=!!y.specularMap,ut=!!y.specularColorMap,Gt=!!y.specularIntensityMap,I=et&&!!y.transmissionMap,ot=et&&!!y.thicknessMap,ct=!!y.gradientMap,xt=!!y.alphaMap,it=y.alphaTest>0,Q=!!y.alphaHash,wt=!!y.extensions;let Wt=0;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Wt=i.toneMapping);const fe={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:lt,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&N.instanceColor!==null,instancingMorph:Ct&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ts,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:ve,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:k,aoMap:Ht,lightMap:kt,bumpMap:Pt,normalMap:gt,displacementMap:p&&ue,emissiveMap:St,normalMapObjectSpace:gt&&y.normalMapType===1,normalMapTangentSpace:gt&&y.normalMapType===0,metalnessMap:Vt,roughnessMap:Te,anisotropy:Rt,anisotropyMap:q,clearcoat:A,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:yt,dispersion:S,iridescence:O,iridescenceMap:Tt,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:It,specularMap:bt,specularColorMap:ut,specularIntensityMap:Gt,transmission:et,transmissionMap:I,thicknessMap:ot,gradientMap:ct,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:it,alphaHash:Q,combine:y.combine,mapUv:qt&&_(y.map.channel),aoMapUv:Ht&&_(y.aoMap.channel),lightMapUv:kt&&_(y.lightMap.channel),bumpMapUv:Pt&&_(y.bumpMap.channel),normalMapUv:gt&&_(y.normalMap.channel),displacementMapUv:ue&&_(y.displacementMap.channel),emissiveMapUv:St&&_(y.emissiveMap.channel),metalnessMapUv:Vt&&_(y.metalnessMap.channel),roughnessMapUv:Te&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:At&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(y.sheenRoughnessMap.channel),specularMapUv:bt&&_(y.specularMap.channel),specularColorMapUv:ut&&_(y.specularColorMap.channel),specularIntensityMapUv:Gt&&_(y.specularIntensityMap.channel),transmissionMapUv:I&&_(y.transmissionMap.channel),thicknessMapUv:ot&&_(y.thicknessMap.channel),alphaMapUv:xt&&_(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(gt||Rt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(qt||xt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:wt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&y.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function d(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(x(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const b=g[y.type];let D;if(b){const L=Cn[b];D=_h.clone(L.uniforms)}else D=y.uniforms;return D}function E(y,b){let D;for(let L=0,N=h.length;L<N;L++){const F=h[L];if(F.cacheKey===b){D=F,++D.usedTimes;break}}return D===void 0&&(D=new Yp(i,b,y,r),h.push(D)),D}function w(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:C}}function Jp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ml(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,f,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,p,f,g,_,m){const d=o(u,p,f,g,_,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,g,_,m){const d=o(u,p,f,g,_,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||Qp),n.length>1&&n.sort(p||xl),s.length>1&&s.sort(p||xl)}function h(){for(let u=t,p=i.length;u<p;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function tm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ml,i.set(n,[o])):s>=r.length?(o=new Ml,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function em(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function nm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let im=0;function sm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rm(i){const t=new em,e=nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new se,o=new se;function a(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,d=0,x=0,M=0,v=0,E=0,w=0,R=0;c.sort(sm);for(let y=0,b=c.length;y<b;y++){const D=c[y],L=D.color,N=D.intensity,F=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=L.r*N,u+=L.g*N,p+=L.b*N;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],N);R++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,k=e.get(D);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=D.shadow.matrix,x++}n.directional[f]=G,f++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(L).multiplyScalar(N),G.distance=F,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[_]=G;const K=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,K.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=K.matrix,D.castShadow){const k=e.get(D);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=V,v++}_++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(L).multiplyScalar(N),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=G,m++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const K=D.shadow,k=e.get(D);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=G,g++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(N),G.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=R,n.version=im++)}function l(c,h){let u=0,p=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const M=c[d];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Sl(i){const t=new rm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function om(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Sl(i),t.set(s,[a])):r>=o.length?(a=new Sl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lm=`uniform sampler2D shadow_pass;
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
}`;function cm(i,t,e){let n=new ta;const s=new Lt,r=new Lt,o=new Se,a=new Dh({depthPacking:3201}),l=new Lh,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:am,fragmentShader:lm}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new ie;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let d=this.type;this.render=function(w,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=d!==3&&this.type===3,F=d===3&&this.type!==3;for(let V=0,G=w.length;V<G;V++){const K=w[V],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||N===!0||F===!0){const j=this.type!==3?{minFilter:1003,magFilter:1003}:{};k.map!==null&&k.map.dispose(),k.map=new Vn(s.x,s.y,j),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const $=k.getViewportCount();for(let j=0;j<$;j++){const rt=k.getViewport(j);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),L.viewport(o),k.updateMatrices(K,j),n=k.getFrustum(),v(R,C,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===3&&x(k,C),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,D)};function x(w,R){const C=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,C,p,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,C,f,_,null)}function M(w,R,C,y){let b=null;const D=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=b.uuid,N=R.uuid;let F=c[L];F===void 0&&(F={},c[L]=F);let V=F[N];V===void 0&&(V=b.clone(),F[N]=V,R.addEventListener("dispose",E)),b=V}if(b.visible=R.visible,b.wireframe=R.wireframe,y===3?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=C}return b}function v(w,R,C,y,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const N=t.update(w),F=w.material;if(Array.isArray(F)){const V=N.groups;for(let G=0,K=V.length;G<K;G++){const k=V[G],tt=F[k.materialIndex];if(tt&&tt.visible){const $=M(w,tt,y,b);w.onBeforeShadow(i,w,R,C,N,$,k),i.renderBufferDirect(C,null,N,$,w,k),w.onAfterShadow(i,w,R,C,N,$,k)}}}else if(F.visible){const V=M(w,F,y,b);w.onBeforeShadow(i,w,R,C,N,V,null),i.renderBufferDirect(C,null,N,V,w,null),w.onAfterShadow(i,w,R,C,N,V,null)}}const L=w.children;for(let N=0,F=L.length;N<F;N++)v(L[N],R,C,y,b)}function E(w){w.target.removeEventListener("dispose",E);for(const C in c){const y=c[C],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const hm={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function um(i,t){function e(){let I=!1;const ot=new Se;let ct=null;const xt=new Se(0,0,0,0);return{setMask:function(it){ct!==it&&!I&&(i.colorMask(it,it,it,it),ct=it)},setLocked:function(it){I=it},setClear:function(it,Q,wt,Wt,fe){fe===!0&&(it*=Wt,Q*=Wt,wt*=Wt),ot.set(it,Q,wt,Wt),xt.equals(ot)===!1&&(i.clearColor(it,Q,wt,Wt),xt.copy(ot))},reset:function(){I=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,ct=null,xt=null,it=null;return{setReversed:function(Q){if(ot!==Q){const wt=t.get("EXT_clip_control");Q?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;const Wt=it;it=null,this.setClear(Wt)}},getReversed:function(){return ot},setTest:function(Q){Q?Z(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!I&&(i.depthMask(Q),ct=Q)},setFunc:function(Q){if(ot&&(Q=hm[Q]),xt!==Q){switch(Q){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Q}},setLocked:function(Q){I=Q},setClear:function(Q){it!==Q&&(ot&&(Q=1-Q),i.clearDepth(Q),it=Q)},reset:function(){I=!1,ct=null,xt=null,it=null,ot=!1}}}function s(){let I=!1,ot=null,ct=null,xt=null,it=null,Q=null,wt=null,Wt=null,fe=null;return{setTest:function(ne){I||(ne?Z(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!I&&(i.stencilMask(ne),ot=ne)},setFunc:function(ne,Fn,An){(ct!==ne||xt!==Fn||it!==An)&&(i.stencilFunc(ne,Fn,An),ct=ne,xt=Fn,it=An)},setOp:function(ne,Fn,An){(Q!==ne||wt!==Fn||Wt!==An)&&(i.stencilOp(ne,Fn,An),Q=ne,wt=Fn,Wt=An)},setLocked:function(ne){I=ne},setClear:function(ne){fe!==ne&&(i.clearStencil(ne),fe=ne)},reset:function(){I=!1,ot=null,ct=null,xt=null,it=null,Q=null,wt=null,Wt=null,fe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,E=null,w=null,R=new Ot(0,0,0),C=0,y=!1,b=null,D=null,L=null,N=null,F=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=K>=2);let tt=null,$={};const j=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),J=new Se().fromArray(j),lt=new Se().fromArray(rt);function vt(I,ot,ct,xt){const it=new Uint8Array(4),Q=i.createTexture();i.bindTexture(I,Q),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ct;wt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ot+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return Q}const X={};X[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(3),Pt(!1),gt(1),Z(i.CULL_FACE),Ht(0);function Z(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ht(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ct(I,ot){return u[I]!==ot?(i.bindFramebuffer(I,ot),u[I]=ot,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Mt(I,ot){let ct=f,xt=!1;if(I){ct=p.get(ot),ct===void 0&&(ct=[],p.set(ot,ct));const it=I.textures;if(ct.length!==it.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,wt=it.length;Q<wt;Q++)ct[Q]=i.COLOR_ATTACHMENT0+Q;ct.length=it.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function qt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const ve={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ve[103]=i.MIN,ve[104]=i.MAX;const P={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(I,ot,ct,xt,it,Q,wt,Wt,fe,ne){if(I===0){_===!0&&(ht(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),I!==5){if(I!==m||ne!==y){if((d!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),d=100,v=100),ne)switch(I){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,M=null,E=null,w=null,R.set(0,0,0),C=0,m=I,y=ne}return}it=it||ot,Q=Q||ct,wt=wt||xt,(ot!==d||it!==v)&&(i.blendEquationSeparate(ve[ot],ve[it]),d=ot,v=it),(ct!==x||xt!==M||Q!==E||wt!==w)&&(i.blendFuncSeparate(P[ct],P[xt],P[Q],P[wt]),x=ct,M=xt,E=Q,w=wt),(Wt.equals(R)===!1||fe!==C)&&(i.blendColor(Wt.r,Wt.g,Wt.b,fe),R.copy(Wt),C=fe),m=I,y=!1}function kt(I,ot){I.side===2?ht(i.CULL_FACE):Z(i.CULL_FACE);let ct=I.side===1;ot&&(ct=!ct),Pt(ct),I.blending===1&&I.transparent===!1?Ht(0):Ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const xt=I.stencilWrite;a.setTest(xt),xt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),St(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function gt(I){I!==0?(Z(i.CULL_FACE),I!==D&&(I===1?i.cullFace(i.BACK):I===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),D=I}function ue(I){I!==L&&(G&&i.lineWidth(I),L=I)}function St(I,ot,ct){I?(Z(i.POLYGON_OFFSET_FILL),(N!==ot||F!==ct)&&(i.polygonOffset(ot,ct),N=ot,F=ct)):ht(i.POLYGON_OFFSET_FILL)}function Vt(I){I?Z(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Te(I){I===void 0&&(I=i.TEXTURE0+V-1),tt!==I&&(i.activeTexture(I),tt=I)}function Rt(I,ot,ct){ct===void 0&&(tt===null?ct=i.TEXTURE0+V-1:ct=tt);let xt=$[ct];xt===void 0&&(xt={type:void 0,texture:void 0},$[ct]=xt),(xt.type!==I||xt.texture!==ot)&&(tt!==ct&&(i.activeTexture(ct),tt=ct),i.bindTexture(I,ot||X[I]),xt.type=I,xt.texture=ot)}function A(){const I=$[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function It(I){lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function bt(I,ot){let ct=c.get(ot);ct===void 0&&(ct=new WeakMap,c.set(ot,ct));let xt=ct.get(I);xt===void 0&&(xt=i.getUniformBlockIndex(ot,I.name),ct.set(I,xt))}function ut(I,ot){const xt=c.get(ot).get(I);l.get(ot)!==xt&&(i.uniformBlockBinding(ot,xt,I.__bindingPointIndex),l.set(ot,xt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,$={},u={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,E=null,w=null,R=new Ot(0,0,0),C=0,y=!1,b=null,D=null,L=null,N=null,F=null,J.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ht,bindFramebuffer:Ct,drawBuffers:Mt,useProgram:qt,setBlending:Ht,setMaterial:kt,setFlipSided:Pt,setCullFace:gt,setLineWidth:ue,setPolygonOffset:St,setScissorTest:Vt,activeTexture:Te,bindTexture:Rt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:Tt,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:ut,texStorage2D:at,texStorage3D:yt,texSubImage2D:Y,texSubImage3D:et,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:dt,viewport:It,reset:Gt}}function fm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Rr("canvas")}function _(A,S,O){let Y=1;const et=Rt(A);if((et.width>O||et.height>O)&&(Y=O/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(Y*et.width),At=Math.floor(Y*et.height);u===void 0&&(u=g(q,At));const at=S?g(q,At):u;return at.width=q,at.height=At,at.getContext("2d").drawImage(A,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+q+"x"+At+")."),at}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,O,Y,et=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=S;if(S===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),S===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){const At=et?Ar:ee.getTransfer(Y);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=At===oe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(A,S){let O;return A?S===null||S===1014||S===1020?O=i.DEPTH24_STENCIL8:S===1015?O=i.DEPTH32F_STENCIL8:S===1012&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?O=i.DEPTH_COMPONENT24:S===1015?O=i.DEPTH_COMPONENT32F:S===1012&&(O=i.DEPTH_COMPONENT16),O}function E(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){const S=A.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function R(A){const S=A.target;S.removeEventListener("dispose",R),b(S)}function C(A){const S=n.get(A);if(S.__webglInit===void 0)return;const O=A.source,Y=p.get(O);if(Y){const et=Y[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(A),Object.keys(Y).length===0&&p.delete(O)}n.remove(A)}function y(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const O=A.source,Y=p.get(O);delete Y[S.__cacheKey],o.memory.textures--}function b(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let et=0;et<S.__webglFramebuffer[Y].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[Y][et]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=A.textures;for(let Y=0,et=O.length;Y<et;Y++){const q=n.get(O[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(A)}let D=0;function L(){D=0}function N(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function F(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function V(A,S){const O=n.get(A);if(A.isVideoTexture&&Vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,A,S);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function G(A,S){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){X(O,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function K(A,S){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){X(O,A,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function k(A,S){const O=n.get(A);if(A.version>0&&O.__version!==A.version){Z(O,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const tt={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},$={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},j={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function rt(A,S){if(S.type===1015&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,tt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,$[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function J(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));const Y=S.source;let et=p.get(Y);et===void 0&&(et={},p.set(Y,et));const q=F(S);if(q!==A.__cacheKey){et[q]===void 0&&(et[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[q].usedTimes++;const At=et[A.__cacheKey];At!==void 0&&(et[A.__cacheKey].usedTimes--,At.usedTimes===0&&y(S)),A.__cacheKey=q,A.__webglTexture=et[q].texture}return O}function lt(A,S,O){return Math.floor(Math.floor(A/O)/S)}function vt(A,S,O,Y){const q=A.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,Y,S.data);else{q.sort((nt,dt)=>nt.start-dt.start);let At=0;for(let nt=1;nt<q.length;nt++){const dt=q[At],It=q[nt],bt=dt.start+dt.count,ut=lt(It.start,S.width,4),Gt=lt(dt.start,S.width,4);It.start<=bt+1&&ut===Gt&&lt(It.start+It.count-1,S.width,4)===ut?dt.count=Math.max(dt.count,It.start+It.count-dt.start):(++At,q[At]=It)}q.length=At+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,dt=q.length;nt<dt;nt++){const It=q[nt],bt=Math.floor(It.start/4),ut=Math.ceil(It.count/4),Gt=bt%S.width,I=Math.floor(bt/S.width),ot=ut,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Gt,I,ot,ct,O,Y,S.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function X(A,S,O){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);const et=J(A,S),q=S.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+O);const At=n.get(q);if(q.version!==At.__version||et===!0){e.activeTexture(i.TEXTURE0+O);const at=ee.getPrimaries(ee.workingColorSpace),yt=S.colorSpace===""?null:ee.getPrimaries(S.colorSpace),Tt=S.colorSpace===""||at===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let nt=_(S.image,!1,s.maxTextureSize);nt=Te(S,nt);const dt=r.convert(S.format,S.colorSpace),It=r.convert(S.type);let bt=M(S.internalFormat,dt,It,S.colorSpace,S.isVideoTexture);rt(Y,S);let ut;const Gt=S.mipmaps,I=S.isVideoTexture!==!0,ot=At.__version===void 0||et===!0,ct=q.dataReady,xt=E(S,nt);if(S.isDepthTexture)bt=v(S.format===1027,S.type),ot&&(I?e.texStorage2D(i.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,dt,It,null));else if(S.isDataTexture)if(Gt.length>0){I&&ot&&e.texStorage2D(i.TEXTURE_2D,xt,bt,Gt[0].width,Gt[0].height);for(let it=0,Q=Gt.length;it<Q;it++)ut=Gt[it],I?ct&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,It,ut.data):e.texImage2D(i.TEXTURE_2D,it,bt,ut.width,ut.height,0,dt,It,ut.data);S.generateMipmaps=!1}else I?(ot&&e.texStorage2D(i.TEXTURE_2D,xt,bt,nt.width,nt.height),ct&&vt(S,nt,dt,It)):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,dt,It,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){I&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,bt,Gt[0].width,Gt[0].height,nt.depth);for(let it=0,Q=Gt.length;it<Q;it++)if(ut=Gt[it],S.format!==1023)if(dt!==null)if(I){if(ct)if(S.layerUpdates.size>0){const wt=$a(ut.width,ut.height,S.format,S.type);for(const Wt of S.layerUpdates){const fe=ut.data.subarray(Wt*wt/ut.data.BYTES_PER_ELEMENT,(Wt+1)*wt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Wt,ut.width,ut.height,1,dt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,nt.depth,dt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,bt,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,nt.depth,dt,It,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,bt,ut.width,ut.height,nt.depth,0,dt,It,ut.data)}else{I&&ot&&e.texStorage2D(i.TEXTURE_2D,xt,bt,Gt[0].width,Gt[0].height);for(let it=0,Q=Gt.length;it<Q;it++)ut=Gt[it],S.format!==1023?dt!==null?I?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,it,bt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ct&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,It,ut.data):e.texImage2D(i.TEXTURE_2D,it,bt,ut.width,ut.height,0,dt,It,ut.data)}else if(S.isDataArrayTexture)if(I){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,bt,nt.width,nt.height,nt.depth),ct)if(S.layerUpdates.size>0){const it=$a(nt.width,nt.height,S.format,S.type);for(const Q of S.layerUpdates){const wt=nt.data.subarray(Q*it/nt.data.BYTES_PER_ELEMENT,(Q+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,dt,It,wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,It,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,dt,It,nt.data);else if(S.isData3DTexture)I?(ot&&e.texStorage3D(i.TEXTURE_3D,xt,bt,nt.width,nt.height,nt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,It,nt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,dt,It,nt.data);else if(S.isFramebufferTexture){if(ot)if(I)e.texStorage2D(i.TEXTURE_2D,xt,bt,nt.width,nt.height);else{let it=nt.width,Q=nt.height;for(let wt=0;wt<xt;wt++)e.texImage2D(i.TEXTURE_2D,wt,bt,it,Q,0,dt,It,null),it>>=1,Q>>=1}}else if(Gt.length>0){if(I&&ot){const it=Rt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,xt,bt,it.width,it.height)}for(let it=0,Q=Gt.length;it<Q;it++)ut=Gt[it],I?ct&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt,It,ut):e.texImage2D(i.TEXTURE_2D,it,bt,dt,It,ut);S.generateMipmaps=!1}else if(I){if(ot){const it=Rt(nt);e.texStorage2D(i.TEXTURE_2D,xt,bt,it.width,it.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,It,nt)}else e.texImage2D(i.TEXTURE_2D,0,bt,dt,It,nt);m(S)&&d(Y),At.__version=q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Z(A,S,O){if(S.image.length!==6)return;const Y=J(A,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const q=n.get(et);if(et.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+O);const At=ee.getPrimaries(ee.workingColorSpace),at=S.colorSpace===""?null:ee.getPrimaries(S.colorSpace),yt=S.colorSpace===""||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!nt?dt[Q]=_(S.image[Q],!0,s.maxCubemapSize):dt[Q]=nt?S.image[Q].image:S.image[Q],dt[Q]=Te(S,dt[Q]);const It=dt[0],bt=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),Gt=M(S.internalFormat,bt,ut,S.colorSpace),I=S.isVideoTexture!==!0,ot=q.__version===void 0||Y===!0,ct=et.dataReady;let xt=E(S,It);rt(i.TEXTURE_CUBE_MAP,S);let it;if(Tt){I&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Gt,It.width,It.height);for(let Q=0;Q<6;Q++){it=dt[Q].mipmaps;for(let wt=0;wt<it.length;wt++){const Wt=it[wt];S.format!==1023?bt!==null?I?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,Wt.width,Wt.height,bt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,Gt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,Wt.width,Wt.height,bt,ut,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,Gt,Wt.width,Wt.height,0,bt,ut,Wt.data)}}}else{if(it=S.mipmaps,I&&ot){it.length>0&&xt++;const Q=Rt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Gt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){I?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,bt,ut,dt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Gt,dt[Q].width,dt[Q].height,0,bt,ut,dt[Q].data);for(let wt=0;wt<it.length;wt++){const fe=it[wt].image[Q].image;I?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,fe.width,fe.height,bt,ut,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,Gt,fe.width,fe.height,0,bt,ut,fe.data)}}else{I?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt,ut,dt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Gt,bt,ut,dt[Q]);for(let wt=0;wt<it.length;wt++){const Wt=it[wt];I?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,bt,ut,Wt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,Gt,bt,ut,Wt.image[Q])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),q.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ht(A,S,O,Y,et,q){const At=r.convert(O.format,O.colorSpace),at=r.convert(O.type),yt=M(O.internalFormat,At,at,O.colorSpace),Tt=n.get(S),nt=n.get(O);if(nt.__renderTarget=S,!Tt.__hasExternalTextures){const dt=Math.max(1,S.width>>q),It=Math.max(1,S.height>>q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,q,yt,dt,It,S.depth,0,At,at,null):e.texImage2D(et,q,yt,dt,It,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,et,nt.__webglTexture,0,ue(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,et,nt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const Y=S.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,q=v(S.stencilBuffer,et),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ue(S);St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,A)}else{const Y=S.textures;for(let et=0;et<Y.length;et++){const q=Y[et],At=r.convert(q.format,q.colorSpace),at=r.convert(q.type),yt=M(q.internalFormat,At,at,q.colorSpace),Tt=ue(S);O&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,yt,S.width,S.height):St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const et=Y.__webglTexture,q=ue(S);if(S.depthTexture.format===1026)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===1027)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function qt(A){const S=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=Y}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Y=A.texture.mipmaps;Y&&Y.length>0?Mt(S.__webglFramebuffer[0],A):Mt(S.__webglFramebuffer,A)}else if(O){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ct(S.__webglDepthbuffer[Y],A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,q)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ct(S.__webglDepthbuffer,A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(A,S,O){const Y=n.get(A);S!==void 0&&ht(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&qt(A)}function P(A){const S=A.texture,O=n.get(A),Y=n.get(S);A.addEventListener("dispose",R);const et=A.textures,q=A.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let yt=0;yt<S.mipmaps.length;yt++)O.__webglFramebuffer[at][yt]=i.createFramebuffer()}else O.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)O.__webglFramebuffer[at]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,yt=et.length;at<yt;at++){const Tt=n.get(et[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&St(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){const yt=et[at];O.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const Tt=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),dt=M(yt.internalFormat,Tt,nt,yt.colorSpace,A.isXRRenderTarget===!0),It=ue(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,O.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)ht(O.__webglFramebuffer[at][yt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt);else ht(O.__webglFramebuffer[at],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,yt=et.length;at<yt;at++){const Tt=et[at],nt=n.get(Tt);let dt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,nt.__webglTexture),rt(dt,Tt),ht(O.__webglFramebuffer,A,Tt,i.COLOR_ATTACHMENT0+at,dt,0),m(Tt)&&d(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),rt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)ht(O.__webglFramebuffer[yt],A,S,i.COLOR_ATTACHMENT0,at,yt);else ht(O.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,at,0);m(S)&&d(at),e.unbindTexture()}A.depthBuffer&&qt(A)}function Ht(A){const S=A.textures;for(let O=0,Y=S.length;O<Y;O++){const et=S[O];if(m(et)){const q=x(A),At=n.get(et).__webglTexture;e.bindTexture(q,At),d(q),e.unbindTexture()}}}const kt=[],Pt=[];function gt(A){if(A.samples>0){if(St(A)===!1){const S=A.textures,O=A.width,Y=A.height;let et=i.COLOR_BUFFER_BIT;const q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(A),at=S.length>1;if(at)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const yt=A.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const nt=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,et,i.NEAREST),l===!0&&(kt.length=0,Pt.length=0,kt.push(i.COLOR_ATTACHMENT0+Tt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(kt.push(q),Pt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const nt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ue(A){return Math.min(s.maxSamples,A.samples)}function St(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Te(A,S){const O=A.colorSpace,Y=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==ts&&O!==""&&(ee.getTransfer(O)===oe?(Y!==1023||et!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function dm(i,t){function e(n,s=""){let r;const o=ee.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`;class gm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new pc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _m extends is{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new gm,d={},x=e.getContextAttributes();let M=null,v=null;const E=[],w=[],R=new Lt;let C=null;const y=new tn;y.viewport=new Se;const b=new tn;b.viewport=new Se;const D=[y,b],L=new Bh;let N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=E[X];return Z===void 0&&(Z=new vo,E[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=E[X];return Z===void 0&&(Z=new vo,E[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=E[X];return Z===void 0&&(Z=new vo,E[X]=Z),Z.getHandSpace()};function V(X){const Z=w.indexOf(X.inputSource);if(Z===-1)return;const ht=E[Z];ht!==void 0&&(ht.update(X.inputSource,X.frame,c||o),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let X=0;X<E.length;X++){const Z=w[X];Z!==null&&(w[X]=null,E[X].disconnect(Z))}N=null,F=null,m.reset();for(const X in d)delete d[X];t.setRenderTarget(M),f=null,p=null,u=null,s=null,v=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ct=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?1027:1026,Ct=x.stencil?1020:1014);const qt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(qt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Vn(p.textureWidth,p.textureHeight,{format:1023,type:1009,depthTexture:new ia(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Vn(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(X){for(let Z=0;Z<X.removed.length;Z++){const ht=X.removed[Z],Ct=w.indexOf(ht);Ct>=0&&(w[Ct]=null,E[Ct].disconnect(ht))}for(let Z=0;Z<X.added.length;Z++){const ht=X.added[Z];let Ct=w.indexOf(ht);if(Ct===-1){for(let qt=0;qt<E.length;qt++)if(qt>=w.length){w.push(ht),Ct=qt;break}else if(w[qt]===null){w[qt]=ht,Ct=qt;break}if(Ct===-1)break}const Mt=E[Ct];Mt&&Mt.connect(ht)}}const k=new U,tt=new U;function $(X,Z,ht){k.setFromMatrixPosition(Z.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);const Ct=k.distanceTo(tt),Mt=Z.projectionMatrix.elements,qt=ht.projectionMatrix.elements,ve=Mt[14]/(Mt[10]-1),P=Mt[14]/(Mt[10]+1),Ht=(Mt[9]+1)/Mt[5],kt=(Mt[9]-1)/Mt[5],Pt=(Mt[8]-1)/Mt[0],gt=(qt[8]+1)/qt[0],ue=ve*Pt,St=ve*gt,Vt=Ct/(-Pt+gt),Te=Vt*-Pt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Te),X.translateZ(Vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Rt=ve+Vt,A=P+Vt,S=ue-Te,O=St+(Ct-Te),Y=Ht*P/A*Rt,et=kt*P/A*Rt;X.projectionMatrix.makePerspective(S,O,Y,et,Rt,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,ht=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),L.near=b.near=y.near=Z,L.far=b.far=y.far=ht,(N!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,F=L.far),L.layers.mask=X.layers.mask|6,y.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;const Ct=X.parent,Mt=L.cameras;j(L,Ct);for(let qt=0;qt<Mt.length;qt++)j(Mt[qt],Ct);Mt.length===2?$(L,y,b):L.projectionMatrix.copy(y.projectionMatrix),rt(X,L,Ct)};function rt(X,Z,ht){ht===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return d[X]};let J=null;function lt(X,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ct=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let P=0;P<ht.length;P++){const Ht=ht[P];let kt=null;if(f!==null)kt=f.getViewport(Ht);else{const gt=u.getViewSubImage(p,Ht);kt=gt.viewport,P===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let Pt=D[P];Pt===void 0&&(Pt=new tn,Pt.layers.enable(P),Pt.viewport=new Se,D[P]=Pt),Pt.matrix.fromArray(Ht.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ht.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),P===0&&(L.matrix.copy(Pt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(Pt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const P=u.getDepthInformation(ht[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ht.length;P++){const Ht=ht[P].camera;if(Ht){let kt=d[Ht];kt||(kt=new pc,d[Ht]=kt);const Pt=u.getCameraImage(Ht);kt.sourceTexture=Pt}}}}for(let ht=0;ht<E.length;ht++){const Ct=w[ht],Mt=E[ht];Ct!==null&&Mt!==void 0&&Mt.update(Ct,Z,c||o)}J&&J(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const vt=new _c;vt.setAnimationLoop(lt),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}const fi=new En,vm=new se;function xm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,oc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===1&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===1&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(vm.makeRotationFromEuler(fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===1&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(x,E);const w=t.render.frame;r[x.id]!==w&&(p(x),r[x.id]=w)}function h(x){const M=u();x.__bindingPointIndex=M;const v=i.createBuffer(),E=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const M=s[x.id],v=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,R=v.length;w<R;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,b=C.length;y<b;y++){const D=C[y];if(f(D,w,y,E)===!0){const L=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let V=0;V<N.length;V++){const G=N[V],K=_(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+F,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,E){const w=x.value,R=M+"_"+v;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{const C=E[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(x){const M=x.uniforms;let v=0;const E=16;for(let R=0,C=M.length;R<C;R++){const y=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,D=y.length;b<D;b++){const L=y[b],N=Array.isArray(L.value)?L.value:[L.value];for(let F=0,V=N.length;F<V;F++){const G=N[F],K=_(G),k=v%E,tt=k%K.boundary,$=k+tt;v+=tt,$!==0&&E-$<K.storage&&(v+=E-$),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=K.storage}}}const w=v%E;return w>0&&(v+=E-w),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Sm{constructor(t={}){const{canvas:e=$c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Me;let w=0,R=0,C=null,y=-1,b=null;const D=new Se,L=new Se;let N=null;const F=new Ot(0);let V=0,G=e.width,K=e.height,k=1,tt=null,$=null;const j=new Se(0,0,G,K),rt=new Se(0,0,G,K);let J=!1;const lt=new ta;let vt=!1,X=!1;const Z=new se,ht=new U,Ct=new Se,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function ve(){return C===null?k:1}let P=n;function Ht(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",it,!1),P===null){const B="webgl2";if(P=Ht(B,T),P===null)throw Ht(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let kt,Pt,gt,ue,St,Vt,Te,Rt,A,S,O,Y,et,q,At,at,yt,Tt,nt,dt,It,bt,ut,Gt;function I(){kt=new Dd(P),kt.init(),bt=new dm(P,kt),Pt=new Ed(P,kt,t,bt),gt=new um(P,kt),Pt.reversedDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),ue=new Ud(P),St=new Jp,Vt=new fm(P,kt,gt,St,Pt,bt,ue),Te=new wd(v),Rt=new Pd(v),A=new zh(P),ut=new yd(P,A),S=new Ld(P,A,ue,ut),O=new Nd(P,S,A,ue),nt=new Fd(P,Pt,Vt),at=new Td(St),Y=new $p(v,Te,Rt,kt,Pt,ut,at),et=new xm(v,St),q=new tm,At=new om(kt),Tt=new Sd(v,Te,Rt,gt,O,f,l),yt=new cm(v,O,Pt),Gt=new Mm(P,ue,Pt,gt),dt=new bd(P,kt,ue),It=new Id(P,kt,ue),ue.programs=Y.programs,v.capabilities=Pt,v.extensions=kt,v.properties=St,v.renderLists=q,v.shadowMap=yt,v.state=gt,v.info=ue}I();const ot=new _m(v,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(G,K,!1))},this.getSize=function(T){return T.set(G,K)},this.setSize=function(T,B,H=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,K=B,e.width=Math.floor(T*k),e.height=Math.floor(B*k),H===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(G*k,K*k).floor()},this.setDrawingBufferSize=function(T,B,H){G=T,K=B,k=H,e.width=Math.floor(T*H),e.height=Math.floor(B*H),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,B,H,W){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,B,H,W),gt.viewport(D.copy(j).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,B,H,W){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,B,H,W),gt.scissor(L.copy(rt).multiplyScalar(k).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(T){gt.setScissorTest(J=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,H=!0){let W=0;if(T){let z=!1;if(C!==null){const st=C.texture.format;z=st===1033||st===1031||st===1029}if(z){const st=C.texture.type,pt=st===1009||st===1014||st===1012||st===1020||st===1017||st===1018,Et=Tt.getClearColor(),_t=Tt.getClearAlpha(),Nt=Et.r,Bt=Et.g,Dt=Et.b;pt?(g[0]=Nt,g[1]=Bt,g[2]=Dt,g[3]=_t,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Nt,_[1]=Bt,_[2]=Dt,_[3]=_t,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}B&&(W|=P.DEPTH_BUFFER_BIT),H&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Tt.dispose(),q.dispose(),At.dispose(),St.dispose(),Te.dispose(),Rt.dispose(),O.dispose(),ut.dispose(),Gt.dispose(),Y.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",An),ot.removeEventListener("sessionend",ma),ri.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=ue.autoReset,B=yt.enabled,H=yt.autoUpdate,W=yt.needsUpdate,z=yt.type;I(),ue.autoReset=T,yt.enabled=B,yt.autoUpdate=H,yt.needsUpdate=W,yt.type=z}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){const B=T.target;B.removeEventListener("dispose",Q),wt(B)}function wt(T){Wt(T),St.remove(T)}function Wt(T){const B=St.get(T).programs;B!==void 0&&(B.forEach(function(H){Y.releaseProgram(H)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,H,W,z,st){B===null&&(B=Mt);const pt=z.isMesh&&z.matrixWorld.determinant()<0,Et=Wc(T,B,H,W,z);gt.setMaterial(W,pt);let _t=H.index,Nt=1;if(W.wireframe===!0){if(_t=S.getWireframeAttribute(H),_t===void 0)return;Nt=2}const Bt=H.drawRange,Dt=H.attributes.position;let Kt=Bt.start*Nt,re=(Bt.start+Bt.count)*Nt;st!==null&&(Kt=Math.max(Kt,st.start*Nt),re=Math.min(re,(st.start+st.count)*Nt)),_t!==null?(Kt=Math.max(Kt,0),re=Math.min(re,_t.count)):Dt!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,Dt.count));const xe=re-Kt;if(xe<0||xe===1/0)return;ut.setup(z,W,Et,H,_t);let me,le=dt;if(_t!==null&&(me=A.get(_t),le=It,le.setIndex(me)),z.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*ve()),le.setMode(P.LINES)):le.setMode(P.TRIANGLES);else if(z.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),gt.setLineWidth(Ut*ve()),z.isLineSegments?le.setMode(P.LINES):z.isLineLoop?le.setMode(P.LINE_LOOP):le.setMode(P.LINE_STRIP)}else z.isPoints?le.setMode(P.POINTS):z.isSprite&&le.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,ge=z._multiDrawCounts,te=z._multiDrawCount,Ke=_t?A.get(_t).bytesPerElement:1,wi=St.get(W).currentProgram.getUniforms();for(let $e=0;$e<te;$e++)wi.setValue(P,"_gl_DrawID",$e),le.render(Ut[$e]/Ke,ge[$e])}else if(z.isInstancedMesh)le.renderInstances(Kt,xe,z.count);else if(H.isInstancedBufferGeometry){const Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ge=Math.min(H.instanceCount,Ut);le.renderInstances(Kt,xe,ge)}else le.render(Kt,xe)};function fe(T,B,H){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,ks(T,B,H),T.side=0,T.needsUpdate=!0,ks(T,B,H),T.side=2):ks(T,B,H)}this.compile=function(T,B,H=null){H===null&&(H=T),d=At.get(H),d.init(B),M.push(d),H.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==H&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const W=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){const Et=st[pt];fe(Et,H,z),W.add(Et)}else fe(st,H,z),W.add(st)}),d=M.pop(),W},this.compileAsync=function(T,B,H=null){const W=this.compile(T,B,H);return new Promise(z=>{function st(){if(W.forEach(function(pt){St.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){z(T);return}setTimeout(st,10)}kt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ne=null;function Fn(T){ne&&ne(T)}function An(){ri.stop()}function ma(){ri.start()}const ri=new _c;ri.setAnimationLoop(Fn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(T){ne=T,ot.setAnimationLoop(T),T===null?ri.stop():ri.start()},ot.addEventListener("sessionstart",An),ot.addEventListener("sessionend",ma),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,C),d=At.get(T,M.length),d.init(B),M.push(d),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),lt.setFromProjectionMatrix(Z,2e3,B.reversedDepth),X=this.localClippingEnabled,vt=at.init(this.clippingPlanes,X),m=q.get(T,x.length),m.init(),x.push(m),ot.enabled===!0&&ot.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Yr(st,B,-1/0,v.sortObjects)}Yr(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,$),qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,qt&&Tt.addToRenderList(m,T),this.info.render.frame++,vt===!0&&at.beginShadows();const H=d.state.shadowsArray;yt.render(H,T,B),vt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(d.setupLights(),B.isArrayCamera){const st=B.cameras;if(z.length>0)for(let pt=0,Et=st.length;pt<Et;pt++){const _t=st[pt];_a(W,z,T,_t)}qt&&Tt.render(T);for(let pt=0,Et=st.length;pt<Et;pt++){const _t=st[pt];ga(m,T,_t,_t.viewport)}}else z.length>0&&_a(W,z,T,B),qt&&Tt.render(T),ga(m,T,B);C!==null&&R===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,B),ut.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(d=M[M.length-1],vt===!0&&at.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Yr(T,B,H,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||lt.intersectsSprite(T)){W&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const pt=O.update(T),Et=T.material;Et.visible&&m.push(T,pt,Et,H,Ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||lt.intersectsObject(T))){const pt=O.update(T),Et=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ct.copy(pt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(Et)){const _t=pt.groups;for(let Nt=0,Bt=_t.length;Nt<Bt;Nt++){const Dt=_t[Nt],Kt=Et[Dt.materialIndex];Kt&&Kt.visible&&m.push(T,pt,Kt,H,Ct.z,Dt)}}else Et.visible&&m.push(T,pt,Et,H,Ct.z,null)}}const st=T.children;for(let pt=0,Et=st.length;pt<Et;pt++)Yr(st[pt],B,H,W)}function ga(T,B,H,W){const z=T.opaque,st=T.transmissive,pt=T.transparent;d.setupLightsView(H),vt===!0&&at.setGlobalState(v.clippingPlanes,H),W&&gt.viewport(D.copy(W)),z.length>0&&zs(z,B,H),st.length>0&&zs(st,B,H),pt.length>0&&zs(pt,B,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function _a(T,B,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Vn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const st=d.state.transmissionRenderTarget[W.id],pt=W.viewport||D;st.setSize(pt.z*v.transmissionResolutionScale,pt.w*v.transmissionResolutionScale);const Et=v.getRenderTarget(),_t=v.getActiveCubeFace(),Nt=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(F),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Tt.render(H);const Bt=v.toneMapping;v.toneMapping=0;const Dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),vt===!0&&at.setGlobalState(v.clippingPlanes,W),zs(T,H,W),Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let re=0,xe=B.length;re<xe;re++){const me=B[re],le=me.object,Ut=me.geometry,ge=me.material,te=me.group;if(ge.side===2&&le.layers.test(W.layers)){const Ke=ge.side;ge.side=1,ge.needsUpdate=!0,va(le,H,W,Ut,ge,te),ge.side=Ke,ge.needsUpdate=!0,Kt=!0}}Kt===!0&&(Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st))}v.setRenderTarget(Et,_t,Nt),v.setClearColor(F,V),Dt!==void 0&&(W.viewport=Dt),v.toneMapping=Bt}function zs(T,B,H){const W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,st=T.length;z<st;z++){const pt=T[z],Et=pt.object,_t=pt.geometry,Nt=pt.group;let Bt=pt.material;Bt.allowOverride===!0&&W!==null&&(Bt=W),Et.layers.test(H.layers)&&va(Et,B,H,_t,Bt,Nt)}}function va(T,B,H,W,z,st){T.onBeforeRender(v,B,H,W,z,st),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,B,H,W,T,st),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,v.renderBufferDirect(H,B,W,z,T,st),z.side=0,z.needsUpdate=!0,v.renderBufferDirect(H,B,W,z,T,st),z.side=2):v.renderBufferDirect(H,B,W,z,T,st),T.onAfterRender(v,B,H,W,z,st)}function ks(T,B,H){B.isScene!==!0&&(B=Mt);const W=St.get(T),z=d.state.lights,st=d.state.shadowsArray,pt=z.state.version,Et=Y.getParameters(T,z.state,st,B,H),_t=Y.getProgramCacheKey(Et);let Nt=W.programs;W.environment=T.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(T.isMeshStandardMaterial?Rt:Te).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Q),Nt=new Map,W.programs=Nt);let Bt=Nt.get(_t);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===pt)return Ma(T,Et),Bt}else Et.uniforms=Y.getUniforms(T),T.onBeforeCompile(Et,v),Bt=Y.acquireProgram(Et,_t),Nt.set(_t,Bt),W.uniforms=Et.uniforms;const Dt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Ma(T,Et),W.needsLights=qc(T),W.lightsStateVersion=pt,W.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function xa(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Er.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ma(T,B){const H=St.get(T);H.outputColorSpace=B.outputColorSpace,H.batching=B.batching,H.batchingColor=B.batchingColor,H.instancing=B.instancing,H.instancingColor=B.instancingColor,H.instancingMorph=B.instancingMorph,H.skinning=B.skinning,H.morphTargets=B.morphTargets,H.morphNormals=B.morphNormals,H.morphColors=B.morphColors,H.morphTargetsCount=B.morphTargetsCount,H.numClippingPlanes=B.numClippingPlanes,H.numIntersection=B.numClipIntersection,H.vertexAlphas=B.vertexAlphas,H.vertexTangents=B.vertexTangents,H.toneMapping=B.toneMapping}function Wc(T,B,H,W,z){B.isScene!==!0&&(B=Mt),Vt.resetTextureUnits();const st=B.fog,pt=W.isMeshStandardMaterial?B.environment:null,Et=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ts,_t=(W.isMeshStandardMaterial?Rt:Te).get(W.envMap||pt),Nt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,re=!!H.morphAttributes.color;let xe=0;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=v.toneMapping);const me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,le=me!==void 0?me.length:0,Ut=St.get(W),ge=d.state.lights;if(vt===!0&&(X===!0||T!==b)){const Ve=T===b&&W.id===y;at.setState(W,T,Ve)}let te=!1;W.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ge.state.version||Ut.outputColorSpace!==Et||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==_t||W.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==Bt||Ut.morphTargets!==Dt||Ut.morphNormals!==Kt||Ut.morphColors!==re||Ut.toneMapping!==xe||Ut.morphTargetsCount!==le)&&(te=!0):(te=!0,Ut.__version=W.version);let Ke=Ut.currentProgram;te===!0&&(Ke=ks(W,B,z));let wi=!1,$e=!1,ls=!1;const _e=Ke.getUniforms(),ln=Ut.uniforms;if(gt.useProgram(Ke.program)&&(wi=!0,$e=!0,ls=!0),W.id!==y&&(y=W.id,$e=!0),wi||b!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(P,"projectionMatrix",T.projectionMatrix),_e.setValue(P,"viewMatrix",T.matrixWorldInverse);const Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,ht.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&_e.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,$e=!0,ls=!0)}if(z.isSkinnedMesh){_e.setOptional(P,z,"bindMatrix"),_e.setOptional(P,z,"bindMatrixInverse");const Ve=z.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),_e.setValue(P,"boneTexture",Ve.boneTexture,Vt))}z.isBatchedMesh&&(_e.setOptional(P,z,"batchingTexture"),_e.setValue(P,"batchingTexture",z._matricesTexture,Vt),_e.setOptional(P,z,"batchingIdTexture"),_e.setValue(P,"batchingIdTexture",z._indirectTexture,Vt),_e.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(P,"batchingColorTexture",z._colorsTexture,Vt));const cn=H.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&nt.update(z,H,Ke),($e||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,_e.setValue(P,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ln.envMap.value=_t,ln.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),$e&&(_e.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Xc(ln,ls),st&&W.fog===!0&&et.refreshFogUniforms(ln,st),et.refreshMaterialUniforms(ln,W,k,K,d.state.transmissionRenderTarget[T.id]),Er.upload(P,xa(Ut),ln,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(P,xa(Ut),ln,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(P,"center",z.center),_e.setValue(P,"modelViewMatrix",z.modelViewMatrix),_e.setValue(P,"normalMatrix",z.normalMatrix),_e.setValue(P,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ve=W.uniformsGroups;for(let Ye=0,jr=Ve.length;Ye<jr;Ye++){const oi=Ve[Ye];Gt.update(oi,Ke),Gt.bind(oi,Ke)}}return Ke}function Xc(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function qc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,H){const W=St.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),St.get(T.texture).__webglTexture=B,St.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const H=St.get(T);H.__webglFramebuffer=B,H.__useDefaultFramebuffer=B===void 0};const Yc=P.createFramebuffer();this.setRenderTarget=function(T,B=0,H=0){C=T,w=B,R=H;let W=!0,z=null,st=!1,pt=!1;if(T){const _t=St.get(T);if(_t.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Vt.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Dt=T.depthTexture;if(_t.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);const Bt=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?z=Bt[B][H]:z=Bt[B],st=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?z=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[H]:z=Bt,D.copy(T.viewport),L.copy(T.scissor),N=T.scissorTest}else D.copy(j).multiplyScalar(k).floor(),L.copy(rt).multiplyScalar(k).floor(),N=J;if(H!==0&&(z=Yc),gt.bindFramebuffer(P.FRAMEBUFFER,z)&&W&&gt.drawBuffers(T,z),gt.viewport(D),gt.scissor(L),gt.setScissorTest(N),st){const _t=St.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,H)}else if(pt){const _t=B;for(let Nt=0;Nt<T.textures.length;Nt++){const Bt=St.get(T.textures[Nt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,H,_t)}}else if(T!==null&&H!==0){const _t=St.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(T,B,H,W,z,st,pt,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t){gt.bindFramebuffer(P.FRAMEBUFFER,_t);try{const Nt=T.textures[Et],Bt=Nt.format,Dt=Nt.type;if(!Pt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&H>=0&&H<=T.height-z&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(B,H,W,z,bt.convert(Bt),bt.convert(Dt),st))}finally{const Nt=C!==null?St.get(C).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,B,H,W,z,st,pt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t)if(B>=0&&B<=T.width-W&&H>=0&&H<=T.height-z){gt.bindFramebuffer(P.FRAMEBUFFER,_t);const Nt=T.textures[Et],Bt=Nt.format,Dt=Nt.type;if(!Pt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(B,H,W,z,bt.convert(Bt),bt.convert(Dt),0);const re=C!==null?St.get(C).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,re);const xe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Jc(P,xe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(Kt),P.deleteSync(xe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,H=0){const W=Math.pow(2,-H),z=Math.floor(T.image.width*W),st=Math.floor(T.image.height*W),pt=B!==null?B.x:0,Et=B!==null?B.y:0;Vt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,pt,Et,z,st),gt.unbindTexture()};const jc=P.createFramebuffer(),Zc=P.createFramebuffer();this.copyTextureToTexture=function(T,B,H=null,W=null,z=0,st=null){st===null&&(z!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let pt,Et,_t,Nt,Bt,Dt,Kt,re,xe;const me=T.isCompressedTexture?T.mipmaps[st]:T.image;if(H!==null)pt=H.max.x-H.min.x,Et=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,Bt=H.min.y,Dt=H.isBox3?H.min.z:0;else{const cn=Math.pow(2,-z);pt=Math.floor(me.width*cn),Et=Math.floor(me.height*cn),T.isDataArrayTexture?_t=me.depth:T.isData3DTexture?_t=Math.floor(me.depth*cn):_t=1,Nt=0,Bt=0,Dt=0}W!==null?(Kt=W.x,re=W.y,xe=W.z):(Kt=0,re=0,xe=0);const le=bt.convert(B.format),Ut=bt.convert(B.type);let ge;B.isData3DTexture?(Vt.setTexture3D(B,0),ge=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),ge=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const te=P.getParameter(P.UNPACK_ROW_LENGTH),Ke=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wi=P.getParameter(P.UNPACK_SKIP_PIXELS),$e=P.getParameter(P.UNPACK_SKIP_ROWS),ls=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dt);const _e=T.isDataArrayTexture||T.isData3DTexture,ln=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const cn=St.get(T),Ve=St.get(B),Ye=St.get(cn.__renderTarget),jr=St.get(Ve.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let oi=0;oi<_t;oi++)_e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(T).__webglTexture,z,Dt+oi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(B).__webglTexture,st,xe+oi)),P.blitFramebuffer(Nt,Bt,pt,Et,Kt,re,pt,Et,P.DEPTH_BUFFER_BIT,P.NEAREST);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||St.has(T)){const cn=St.get(T),Ve=St.get(B);gt.bindFramebuffer(P.READ_FRAMEBUFFER,jc),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zc);for(let Ye=0;Ye<_t;Ye++)_e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,z,Dt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,z),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,st,xe+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,st),z!==0?P.blitFramebuffer(Nt,Bt,pt,Et,Kt,re,pt,Et,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(ge,st,Kt,re,xe+Ye,Nt,Bt,pt,Et):P.copyTexSubImage2D(ge,st,Kt,re,Nt,Bt,pt,Et);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(ge,st,Kt,re,xe,pt,Et,_t,le,Ut,me.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,st,Kt,re,xe,pt,Et,_t,le,me.data):P.texSubImage3D(ge,st,Kt,re,xe,pt,Et,_t,le,Ut,me):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,Kt,re,pt,Et,le,Ut,me.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,Kt,re,me.width,me.height,le,me.data):P.texSubImage2D(P.TEXTURE_2D,st,Kt,re,pt,Et,le,Ut,me);P.pixelStorei(P.UNPACK_ROW_LENGTH,te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ke),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wi),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ls),st===0&&B.generateMipmaps&&P.generateMipmap(ge),gt.unbindTexture()},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){w=0,R=0,C=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const ym={agility:"Styrrespons",stability:"Stabilitet",grip:"Sidogrepp",slip:"Sladd",brakes:"Bromskraft",weather:"Väglagets påverkan"},bm=Object.keys(ym);function Em(i){return Object.fromEntries(bm.map(t=>[t,100]))}const Tm=new Map;function wm(){Tm.clear()}function Am(i,t){const e=Ft(Math.floor(i.x),Math.floor(i.z),810);return t==="desert"||t==="canyon"?e<.4?"ochre":"cream":t==="snow"?e<.55?"home":e<.8?"sage":"ochre":e<.38?"home":e<.62?"ochre":e<.8?"sage":"cream"}const Rm=260512,Jt=320,{sin:pe,cos:Ur,hypot:pn,abs:ye,round:rn,min:si,max:Is,floor:wn}=Math,jt=(i,t=0,e=1)=>Is(t,si(e,i)),ce=(i,t,e)=>i+(t-i)*e;function Zt(i,t,e){const n=jt((e-i)/(t-i));return n*n*(3-2*n)}function Ft(i,t,e=0){let n=Math.imul(i,1597334677)^Math.imul(t,3812015801)^Math.imul(e+Rm,1013904223);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function Le(i,t){const e=wn(i),n=wn(t),s=Zt(0,1,i-e),r=Zt(0,1,t-n);return ce(ce(Ft(e,n),Ft(e+1,n),s),ce(Ft(e,n+1),Ft(e+1,n+1),s),r)}function yc(i,t,e){const n=rn(i/640)*640,s=rn((t-620)/960)*960+620;if(n%1280===0||ye(t-s)>148||ye(i-n)>148)return{u:i,v:t};const r=i-n,o=t-s,a=pn(r,o);if(a>=148||Ln(n,s)!=="pass")return{u:i,v:t};const l=e*2.35*(1-Zt(12,148,a));return{u:n+Ur(l)*r-pe(l)*o,v:s+pe(l)*r+Ur(l)*o}}function bc(i){const{a:t,b:e,t:n}=Ti(0,i),s=([r])=>r==="pass"?39:r==="fjord"?29:0;return ce(s(t),s(e),n)*pe(i/58)+73*pe(i/203)+21*pe(i/71)+7*pe(i/35)+210*pe(i/1209)}function Ec(i){return 42*pe(i/131)+13*pe(i/51)+175*pe(i/953)}function he(i,t){const e=yc(i,t,1),n=e.u+bc(e.v);return{x:n,z:e.v+Ec(n)}}function Ee(i,t){const e=t-Ec(i);return yc(i-bc(e),e,-1)}function Fr(i){return wn(i/Jt+.5)}const Nr=[["country","Landsbygd",.18,.27,.078,0],["woods","Barrskog",.09,.17,.052,36],["pass","Bergspass",.31,.29,.24,184],["fjord","Fjordar",.16,.22,.14,18],["coast","Klippkust",.32,.32,.26,22],["isles","Skärgård",.25,.32,.18,0],["marsh","Myrmark",.27,.25,.085,0],["snow","Vinter",.96,.98,1,65],["tundra","Tundra",.42,.37,.26,130],["canyon","Röd canyon",.63,.19,.075,90],["desert","Öken",.88,.59,.26,28]];let nn=Nr;function Cm(i){const t=Nr.filter(e=>Array.isArray(i)&&i.includes(e[0]));return t.length?t:Nr}function yl(i){nn=Cm(i),Vo=NaN,wm(),ji.clear(),Ts.clear(),ws.clear(),As.clear()}const ns=4800;let Vo=NaN,bl=NaN,El;function Ti(i,t){if(i===Vo&&t===bl)return El;Vo=i,bl=t;const e=pn(i,t)+240*pe(i/870)*pe(t/1100),n=wn(e/ns+.5),s=n%nn.length,r=e-n*ns,o=nn[s],a=nn[(s+(r<0?-1:1)+nn.length)%nn.length],l=.5*Zt(1500,2400,ye(r));return El={a:o,b:a,t:l,offset:r}}function Tl(i,t,e){const{a:n,b:s,t:r}=Ti(t,e);return ce(+(n[0]===i),+(s[0]===i),r)}function Ln(i,t){return Ti(i,t).a[0]}function Tc(i){const t=nn.findIndex(r=>r[0]===i);if(t<=0&&nn[0][0]==="country")return Nm();const e=-Math.max(0,t)*ns+245,n=he(1.78,e),s=he(1.78,e-2);return{...n,heading:Math.atan2(s.x-n.x,n.z-s.z)}}const wc={country:[0,.3,24],woods:[90,.7,41],pass:[184,.9,76],fjord:[158,.8,48],coast:[126,.65,32],isles:[5,.15,9],marsh:[5,.1,5],snow:[82,.35,18],tundra:[175,.75,44],canyon:[140,.8,48],desert:[55,.55,30]};function Pm(i,t,e){return Ft(t,e,751)<wc[i][1]}let wl=NaN,Al=NaN,Rl="";const Kn=[0,0,0,0];function Ho(i,t){const e=pn(i,t),n=rn(e/ns),s=ye(e-n*ns),r=nn[n%nn.length][0],[o,,a]=wc[r],l=(1+Ur(Math.PI*s/2400))*.5,c=wn(i/960),h=wn(t/960);if(c!==wl||h!==Al||r!==Rl){wl=c,Al=h,Rl=r;const _=(m,d)=>Pm(r,m,d)?.65+.35*Ft(m,d,753):0;Kn[0]=_(c,h),Kn[1]=_(c+1,h),Kn[2]=_(c,h+1),Kn[3]=_(c+1,h+1)}const u=Zt(0,1,i/960-c),p=Zt(0,1,t/960-h),f=ce(ce(Kn[0],Kn[1],u),ce(Kn[2],Kn[3],u),p),g=r==="pass"?1-Zt(0,1200,s):1-Zt(1520,2400,s);return o*l+a*f*g*Zt(360,760,e)}const Dm=(i,t)=>Zt(3850,5e3,i+350*pe(t/650)+480*pe(t/1400));function Yi(i,t){const e=Le(i/680+45,t/680+8),s=6+(10+24*Le(i/1850+2,t/1850+76))*(e-.33)+5*(Le(i/210,t/210)-.5)+1.2*pe(t/93+i/140),r=1-Zt(.58,1.15,pn((i+243)/255,(t+5)/410)),{a:o,b:a,t:l}=Ti(i,t),c=Le(i/560+7,t/470+3),h=1-Zt(285,1150,ye(i-5400+380*pe(t/760))),u=Zt(.52,.88,c+.44*h)*Dm(i,t),p=1-Zt(.07,.26,Le(i/430+34,t/540+57)),f=ce(s,-6,p*Zt(450,900,pn(i,t)));function g([_]){switch(_){case"country":return ce(f,-6,Is(r,u*.25,Zt(900,1300,ye(t))*(1-Zt(12,45,ye(i-356-58*pe(t/220))))));case"isles":return ce(s,-6,Zt(.26,.64,c));case"coast":return ce(7+5*e,-6,Zt(0,40,470*pe(i/610)-12+9*pe(t/170)));case"fjord":return ce(-8,7+2*e,Zt(208,239,ye(i+268+18*pe(t/170))));case"snow":return ce(-4,6+7*e,Zt(74,120,pn(i-202,(t-rn(t/4800)*4800-180)*.42)));case"marsh":return 6*(c-.47);case"desert":return 7+3*pe(t/35+pe(i/90))+5*e;case"canyon":return 6+9*e;case"pass":case"tundra":return 6+10*e;default:return f}}return l?ce(g(o),g(a),l):g(o)}function Ge(i,t,e=De(i,t).d){const n=Yi(i,t),{a:s,b:r,t:o}=Ti(i,t),a=Le(i/350,t/320),l=Zt(10,125,e);function c([u]){switch(u){case"pass":return 235*a*a*l;case"fjord":return Zt(268,560,ye(i+268+18*pe(t/170)))*(135+170*a)*l;case"canyon":return(115*Zt(.42,.54,a)+45*Zt(.63,.67,a))*Zt(10,65,e);case"coast":return 90*a*l;case"tundra":return 90*l*a;case"snow":return 45*l*a;case"desert":return 14*l*(1+pe(i/28+pe(t/62)));default:return 0}}const h=ye(t-rn((t-650)/960)*960-650);return s[0]==="canyon"&&h<95?ce(-3,n+Ho(i,t)+c(s),Zt(40,95,h)):n+(Ho(i,t)+ce(c(s),c(r),o))*Zt(0,5,n)}function la(i,t){const{a:e}=Ti(i,t),n=Le(i/510+17,t/720-6);return e[0]==="woods"&&n>.68?"Bokskogen":e[0]==="woods"&&n<.29?"Höstskogen":e[0]==="pass"&&n>.71?"Alpdalen":e[0]==="tundra"&&n>.64?"Ljunghöjden":e[0]!=="country"?e[1]:pn(i+243,t)<480?"Björksjön":Lm(i,t)>.59?"Storskogen":ye(i-356-58*pe(t/220))<94&&ye(t)>900?"Ådalen":["Lövåsen","Grönadal","Solängen","Kvarnvik","Ängsmark","Tallheden"][wn(Ft(Fr(i/5),Fr(t/5),49)*6)]}function Lm(i,t){const{a:e,b:n,t:s}=Ti(i,t),r=Le(i/335+12,t/310+72)*.65+Le(i/127+20,t/155)*.35;function o([a]){switch(a){case"woods":return .79+.21*r;case"snow":return .54+.46*r;case"desert":case"canyon":case"tundra":return 0;case"pass":case"marsh":return r*.65;default:return r}}return s?ce(o(e),o(n),s):o(e)}function De(i,t){const e=rn(i/(Jt*2))*Jt*2,n=rn(t/(Jt*3))*Jt*3,s=ye(i-e),r=ye(t-n),o=s<=r,a=o?e:n,l=o?e%(4*Jt)!==0:n%(6*Jt)!==0,c={vertical:o,line:a,t:o?t:i,gravel:l,width:l?2.75:4.45,d:si(s,r)},h=rn((t-320)/960)*960+320,u=Ft(e,h,52)>.45?1:-1,p=e+u*188,f=pn(t-h,i-jt(i,si(e,p),Is(e,p)));return f<c.d?{vertical:!1,line:h,t:jt(i,si(e,p),Is(e,p)),gravel:!0,d:f,width:2.55,end:p}:c}const ji=new Map,Ts=new Map;function mr(i,t,e){const n=i+","+t+","+Number(e),s=Ts.get(n);if(s!==void 0)return s;const r=f=>e?f%960===0||(f-320)%960===0:f%640===0,o=e?t:i,a=r(o)?12:0,l=r(o+160)?148:160;let c=1/0;const h=f=>e?he(i,t+f):he(i+f,t);let u=h(a);for(let f=a+4;f<=l;f+=4){const g=h(f);c=si(c,pn(g.x-u.x,g.z-u.z)/4),u=g}const p=.174*c*(l-a-12);return Ts.size>16384&&Ts.clear(),Ts.set(n,p),p}function _i(i,t,e=10){const n=i+","+t+","+e,s=ji.get(n);if(s!==void 0)return s;if(e>0){let u=_i(i,t,e-1);return i%640===0&&(u=si(u,_i(i,t-160,e-1)+mr(i,t-160,!0),_i(i,t+160,e-1)+mr(i,t,!0))),(t%960===0||(t-320)%960===0)&&(u=si(u,_i(i-160,t,e-1)+mr(i-160,t,!1),_i(i+160,t,e-1)+mr(i,t,!1))),ji.set(n,u),u}const r=Yi(i,t)*.32+(Yi(i-74,t)+Yi(i+74,t)+Yi(i,t-74)+Yi(i,t+74))*.17,o=pn(i,t),a=rn(o/ns),l=nn[a%nn.length][5],c=Ho(i,t),h=ce(jt(r*.8+1.25,1.95,16),7,Zt(0,40,l))+c;return ji.size>65536&&ji.clear(),ji.set(n,h),h}function ke(i,t,e=De(i,t),n){if(e.d>39)return n??Ge(i,t,e.d);const s=a=>e.vertical?_i(e.line,a):_i(a,e.line),r=rn(e.t/160)*160;let o=s(r);if(Math.abs(e.t-r)>.001){const a=Br(e,e.t),l=Br(e,e.t+1),c=he(i,t),h=l.x-a.x,u=l.z-a.z,p=jt(((c.x-a.x)*h+(c.z-a.z)*u)/(h*h+u*u),-9,9),f=e.t-r+p*Zt(0,12,Math.abs(e.t-r)),g=r+Math.sign(f)*160,_=e.vertical?r%960===0||(r-320)%960===0:r%640===0,m=e.vertical?g%960===0||(g-320)%960===0:g%640===0,d=_?12:0,x=160-d-(m?12:0),M=12,v=jt(ye(f)-d,0,x),E=v<M?v*v/(2*M):v>x-M?x-M-(x-v)**2/(2*M):v-M/2;o=ce(o,s(g),E/(x-M))}return e.d<=e.width+3?o:ce(o,n??Ge(i,t,e.d),Zt(e.width+3,39,e.d))}function ca(i,t,e){const n=Ge(i,t,e.d);return e.d>39||n<.85&&e.d<36?n:ke(i,t,e,n)}const ws=new Map;function gr(i,t){const e=i+","+t;let n=ws.get(e);return n||(n={...he(i,t),y:ca(i,t,De(i,t))},ws.size>=16384&&ws.clear(),ws.set(e,n)),n}function $i(i,t,e,n,s){const r=n.x-e.x,o=n.z-e.z,a=s.x-e.x,l=s.z-e.z,c=r*l-o*a;if(ye(c)<1e-8)return;const h=((i-e.x)*l-(t-e.z)*a)/c,u=((t-e.z)*r-(i-e.x)*o)/c;if(h<-1e-5||u<-1e-5||h+u>1.00001)return;const p=n.y-e.y,f=s.y-e.y;return{h:e.y+h*p+u*f,grade:pn(p*l-f*o,r*f-a*p)/ye(c),low:si(e.y,n.y,s.y)}}function Bs(i,t,{u:e,v:n}=Ee(i,t)){const s=Jt/en,r=wn(e/s)*s,o=wn(n/s)*s;function a(c,h){const u=gr(c+s,h),p=gr(c,h+s);return $i(i,t,gr(c,h),u,p)??$i(i,t,gr(c+s,h+s),u,p)}const l=a(r,o);if(l)return l;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)if(c||h){const u=a(r+c*s,o+h*s);if(u)return u}}function ha(i,t,e,n,s){const r=i/Jt+e*31+(n?0:97),o=Le(t/12,r);return(s?.29:.38)+.34*o+.145*Le(t/2.6,r+9)}function Ac(i,t){return i?.109:t?.074:.082}const As=new Map;function _r(i,t,e,n,s,r){const{vertical:o,line:a,width:l,gravel:c}=e,h=[+o,a,n,l,s,+r].join(",");let u=As.get(h);if(!u){u=[];const m=Ac(o,e.end!==void 0);for(const d of[n,n+2]){const x=r?[l,l+ha(a,d,s,o,c)]:[0,l];for(const M of x){const v=o?a+s*M:d,E=o?d:a+s*M;u.push({...he(v,E),y:ke(v,E)+(M>l?-.035:m+(M===0?.025:0))})}}As.size>2048&&As.clear(),As.set(h,u)}const[p,f,g,_]=u;return s<0&&!r?($i(i,t,f,p,_)??$i(i,t,g,p,_))?.h:($i(i,t,p,f,g)??$i(i,t,_,f,g))?.h}function Im(i,t,e=!1){const n=Ee(i,t),{u:s,v:r}=n,o=De(s,r),a=()=>Bs(i,t,n)?.h??ca(s,r,o);if(o.d>o.width+1)return a();const l=wn(o.t/2)*2,c=(o.vertical?s:r)-o.line,h=c<0?-1:1;let u=_r(i,t,o,l,h,!1);if(u===void 0&&ye(c)<.3&&(u=_r(i,t,o,l,-h,!1)),u===void 0&&o.d<=o.width+.1){const p=l+(o.t<l+1?-2:2);(o.end===void 0||ye(p+1-o.end)<188)&&(u=_r(i,t,o,p,h,!1))}if(u!==void 0)return u;if(!e&&o.d>o.width-.25){const p=o.vertical?960:640;if(ye(l+1-rn((l+1)/p)*p)>=(o.vertical?5:6)&&!ua(o.vertical,o.line,l,o.width)){const f=_r(i,t,o,l,h,!0);if(f!==void 0)return Is(f,a())}}return a()}function Um(i){const t=Ee(i.x,i.z),e=De(t.u,t.v);if(e.d<=e.width)return!1;const n=Bs(i.x,i.z,t);return!n||n.low<=.55||n.grade>.85||n.h<.7?!1:(i.y=n.h,!0)}function ei(i,t){const e=Ee(i,t),{u:n,v:s}=e,r=De(n,s);if(r.d<=r.width)return{h:ke(n,s,r),kind:r.gravel?"gravel":"road",u:n,v:s};const o=Bs(i,t,e)?.h??ca(n,s,r);return{h:o,kind:o<.2?"water":"grass",u:n,v:s}}function ua(i,t,e,n){const s=r=>i?Ge(t,r):Ge(r,t);if(s(e)<1.07||s(e+2)<1.07)return!0;if(s(e-6)>=1.07&&s(e+8)>=1.07)return!1;for(const r of[-1,1]){const o=t+r*n,a=i?o:e+1,l=i?e+1:o,{x:c,z:h}=he(a,l),u=Bs(c,h,{u:a,v:l});if(u&&u.low<.85&&ke(a,l)-u.h>.65)return!0}return!1}function Rc(i,t){const e=De(i,t);if(e.d<=e.width||e.d>e.width+9)return!1;const n=wn(e.t/2)*2;for(const s of[0,-2,2,-4,4,-6,6])if(ua(e.vertical,e.line,n+s,e.width))return!0;return!1}function vi(i,t){const e=rn((t-144)/960)*960+144;return i%1280===0&&ye(t-e)<56&&Ln(i,e)==="pass"}function Br(i,t,e=0){return i.vertical?he(i.line+e,t):he(t,i.line+e)}function Co(i,t,e){const{u:n,v:s}=Ee(i,t),r=De(n,s),o=r.end!==void 0&&ye(r.t-r.end)<8?r.end-Math.sign(r.end-rn(r.end/640)*640)*10:r.t,a=Br(r,o),l=Br(r,o-1);let c=Math.atan2(l.x-a.x,a.z-l.z);return Ur(c-e)<0&&(c+=Math.PI),{...a,heading:c}}function Fm(){return Tc(nn[0][0])}function Nm(){const i=he(1.78,197),t=he(1.78,195);return{...i,heading:Math.atan2(t.x-i.x,i.z-t.z)}}function Bm(i,t,e){const n=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){const o=pn(s,r);o<=e+.2&&n.push([i+s+","+(t+r),o])}return new Map(n.sort((s,r)=>s[1]-r[1]))}const en=64,Rn=.869,Sn=1.36,xi=.351,{abs:xs,atan:vr,cos:Po,sin:Cl,min:Pl,max:$n}=Math,Dl=9.81,Om=[[-.88,2.34],[.88,2.34],[-.88,-2.34],[.88,-2.34],[-.91,0],[.91,0],[0,0]];class zm{y=0;pitch=0;roll=0;wheels=[xi,xi,xi,xi];airborne=!1;verticalSpeed=0;naturalJumps=!0;natural=!0;horizontal=1;get flightScale(){return this.airborne?this.horizontal:1}freeY=0;lastSpeed=0;compression=0;rebound=0;lean=0;squat=0;cooldown=0;legacy=!1;settle(t,e,n,s,r,o,a,l,c,h,u=!1){let p;const f=(J,lt)=>{const vt=Im(t+J*s+lt*n,e+J*n-lt*s,this.legacy);if(vt<.32)return r;if(xs(vt-r)>1.2){if(p===void 0){const{u:X,v:Z}=Ee(t,e),ht=De(X,Z);p=Rc(X,Z)||ht.d<=ht.width}if(p)return r}return vt},g=f(-Rn,Sn),_=f(Rn,Sn),m=f(-Rn,-Sn),d=f(Rn,-Sn),x=(g+_-m-d)/(4*Sn),M=vr(x),v=vr((_+d-g-m)*Po(M)/(4*Rn)),E=(g+_+m+d)*.25;h&&(this.freeY=E,this.airborne=!1,this.verticalSpeed=this.compression=this.rebound=this.cooldown=this.lean=this.squat=0);const w=1-Math.exp(-c*12);this.squat+=(jt(a*.006,-.036,.025)-this.squat)*w,this.lean+=(jt(l*.007,-.064,.064)-this.lean)*w;const R=this.airborne,C=!R&&this.natural!==this.naturalJumps;R||(this.natural=this.naturalJumps);const y=this.natural?o*x*this.flightScale:Pl(o*x,6.5),b=h||C||xs(o-this.lastSpeed)>1;this.lastSpeed=o,this.freeY+=this.verticalSpeed*c-.5*Dl*c*c,this.verticalSpeed-=Dl*c,this.cooldown=$n(0,this.cooldown-c);const L=this.natural&&!b&&!this.cooldown&&o>=10&&this.freeY>E?$n(M,vr(this.verticalSpeed/o)):M;if(R){const J=vr(this.verticalSpeed/(o*this.flightScale||1)),lt=jt(1-(this.freeY-E)/1.4)*jt((y-this.verticalSpeed)/2);this.pitch+=jt(J+(M-J)*lt-this.pitch,-c*1.6,c*1.6),this.roll+=jt(v*lt-this.roll,-c*1.6,c*1.6)}else{const J=this.cooldown>0?c*2:1/0;this.pitch+=jt(L+this.squat-this.pitch,-J,J),this.roll+=jt(v+this.lean-this.roll,-J,J)}const N=Cl(this.pitch),F=Po(this.pitch),V=Cl(this.roll),G=Po(this.roll),K=F*G,k=(J,lt,vt)=>{const X=V*J+G*vt;return f(G*J-V*vt,F*lt-N*X)-N*lt-F*X};let tt=r-.19;for(const[J,lt]of Om)tt=$n(tt,k(J,lt,.2));let $=-1/0,j=0;for(let J=0;J<4;J++){const lt=k(J%2?Rn:-Rn,J<2?Sn:-Sn,0);this.wheels[J]=lt,$=$n($,lt),j+=lt}const rt=$n(j*.25,$-.079/K,tt);if(R?!u&&this.freeY<=$n($+(this.natural?.075:.06)/K,tt)&&(this.airborne=!1,this.rebound=-Pl(1.9,$n(0,y-this.verticalSpeed)*.36),this.compression=jt(this.freeY-rt,0,.085),this.cooldown=.24,this.freeY=rt,this.verticalSpeed=y):b||this.cooldown||xs(o)<10||this.freeY<=E||this.verticalSpeed<y-.35?(this.freeY=E,this.verticalSpeed=y):this.natural?(L-M>.08||M<0&&this.freeY-E>.3)&&this.freeY>$+.085/K&&this.freeY>tt+.1&&this.verticalSpeed>y+.8&&(this.horizontal=xs(o)/Math.hypot(o,this.verticalSpeed),this.verticalSpeed*=this.horizontal,this.airborne=!0):this.freeY>$+.105/K&&this.freeY>tt+.12&&this.verticalSpeed>y+.6&&(this.horizontal=1,this.airborne=!0),this.airborne)this.y=this.freeY;else{this.rebound+=(-400*this.compression-32*this.rebound)*c,this.compression=jt(this.compression+this.rebound*c,-.073,.085);const J=this.cooldown||xs(o)<10?0:jt(this.freeY-E,0,.085);this.y=$n(tt,$-.079/K,rt+this.compression+J)}for(let J=0;J<4;J++)this.wheels[J]=xi+jt((this.wheels[J]-this.y)*K,-.085,.079);return M}}const km=[20,40,70,100,130,250],Gm=[8,10,12,14,16,18],fn=1/120,{sin:Zi,cos:Rs,abs:xr,min:Ms,max:Xi,atan:Vm,tan:Ll,exp:Hm}=Math;function Wm(i,t,e,n){const s=t%2?Rn:-Rn,r=t<2?Sn:-Sn;return ei(i.x+s*n+r*e,i.z+s*e-r*n)}function Il(i,t=ei(i.x,i.z)){if(t.h>=.32||!Rc(t.u,t.v))return!1;const e=Zi(i.heading),n=Rs(i.heading);let s=0;for(let r=0;r<4;r++)Wm(i,r,e,n).h<=0&&s++;return s>=2}const di=(i,t,e)=>i+(t-i)*(1-Hm(-fn*e));class Xm extends zm{x=0;z=0;heading=0;speed=0;steering=0;yaw=0;rpm=800;gear=1;profile=1;reverse=!1;limit=250;travel=0;load=0;slip=0;accel=0;shift=0;kind="road";braking=!1;pedalLock=!1;waterStop=!1;tuning=Em();traction=1;response="normal";throttle=0;slope=0;turnStrength=100;brakeReverse=!0;brakeReady=!1;backing=!1;stopping=!1;launch;constructor(t=Fm()){super(),this.place(t)}get steer(){return this.steering*(this.turnStrength/100)}get wheelAngle(){const t=this.turnStrength/100;return t===1?this.steering:Vm(Ll(this.steering)*t)}get maxSpeed(){return Ms((this.reverse?Gm:km)[this.profile-1],this.limit)}get pose(){return{x:this.x,z:this.z,heading:this.heading}}place(t){this.x=t.x,this.z=t.z,this.heading=t.heading,this.launch=void 0,this.speed=this.yaw=this.slip=this.accel=this.pitch=this.roll=this.steering=0,this.rpm=800,this.gear=1,this.shift=0,this.load=0,this.reverse=!1,this.waterStop=!1;const e=ei(t.x,t.z);this.kind=e.kind,this.slope=this.suspension(Zi(t.heading),Rs(t.heading),e,!0),this.lockPedals()}lockPedals(){this.throttle=0,this.pedalLock=!0,this.brakeReady=!1,this.backing&&(this.speed===0?this.reverse=this.backing=!1:this.stopping=!0)}reset(){this.place(Co(this.x,this.z,this.heading))}choose(t){!Number.isInteger(t)||t<1||t>6||(this.profile!==t&&(this.gear=1,this.shift=.32),this.profile=t,this.reverse&&xr(this.speed)<.28&&this.setReverse(!1))}setReverse(t){return this.reverse===t||xr(this.speed)>.28?!1:(this.speed=0,this.gear=1,this.reverse=t,this.backing=!1,this.lockPedals(),!0)}pedals(t){const e=jt(t.brake),n=e<.045;t.gas<.045&&(this.pedalLock=!1);const s=this.brakeReady&&e>=.09;if(n?this.brakeReady=!0:(e>=.09||this.speed!==0||t.brakeOnly)&&(this.brakeReady=!1),this.backing){if(!this.stopping&&this.brakeReverse&&!t.brakeOnly&&!n&&t.gas<.045&&!this.pedalLock)return{gas:e,brake:0};if(this.stopping=!0,this.speed!==0)return{gas:0,brake:t.brakeOnly?1:Math.max(.34,t.gas)};this.backing=this.reverse=!1}else if(this.brakeReverse&&s&&!this.reverse&&this.speed===0&&!t.brakeOnly&&t.gas<.045)return this.stopping=!1,this.reverse=this.backing=!0,this.gear=1,this.shift=0,{gas:e,brake:0};return{gas:this.pedalLock?0:jt(t.gas)*(1-e),brake:e}}suspension(t,e,n=ei(this.x,this.z),s=!1){return this.settle(this.x,this.z,t,e,n.h,this.speed,this.accel,this.yaw*this.speed,fn,s,n.h<.32)}get savePose(){return this.launch??this.pose}step(t,e){const n=ei(this.x,this.z),s=this.slope;this.kind=n.kind;const r=this.kind==="grass",o=this.kind==="gravel",a=Ln(n.u,n.v),l=this.tuning,c=(r?.53:o?.76:1)*(a==="snow"?.86:1)*this.traction,h=Xi(.18,1-(1-c)*l.weather/100),{gas:u,brake:p}=this.pedals(t),f=this.response==="soft",g=this.reverse||this.response==="normal"?u:p>0?0:u**(f?1.5:.75),_=this.throttle=this.reverse||this.response==="normal"||g<=this.throttle?g:di(this.throttle,g,f?4:25),m=xr(this.speed),d=this.reverse?-1:1,x=this.maxSpeed/3.6,M=m/x;this.load=di(this.load,_,8);const v=Ms(6,Math.ceil(this.maxSpeed/26));this.shift=Xi(0,this.shift-fn),this.shift||(this.gear<v&&M>(this.gear+.12)/v?(this.gear++,this.shift=.26):this.gear>1&&M<(this.gear-1.24)/v&&(this.gear--,this.shift=.2));const E=jt(M*v/this.gear,0,1.22);this.rpm=di(this.rpm,780+E*1280+this.load*(370+740*jt(1-M))+Ms(240,this.shift*680),5);const w=this.reverse?1.85:[1.42,2.25,2.85,3.55,4.35,5.25][this.profile-1],R=.14+.01*m+39e-5*m*m+(r?a==="desert"?.51:.32:o?.095:0),C=9.81*Zi(s)*d,y=this.shift>0?.78:1;let b=w*_*y*(1-.38*jt(M))*Math.sqrt(h);if(!this.reverse&&this.profile===6&&m>146/3.6){const Z=m*3.6,ht=Z<180?ce(.68,.46,jt((Z-150)/30)):Z<210?ce(.46,.31,(Z-180)/30):Z<230?ce(.31,.225,(Z-210)/20):ce(.225,.135,jt((Z-230)/20)),Ct=(.14+.01*m+39e-5*m*m+ht)*_*Math.sqrt(h)*(this.shift>0?.96:1);b=ce(b,Ct,jt((Z-146)/4))}const D=Ms(b+_*jt(C,0,this.profile===1?3.5:2.9),R+C+(x-m)*1.6),L=(1-_)*(.26+.013*m);let N=D-C-R-L;m>x&&(N=Xi(N,-1.7)),N-=p**(l.brakes<100?1.3:1)*8.6*h*l.brakes/100,_<.02&&m<.35&&(N=Ms(-.75,N));const F=this.airborne?m:Xi(0,m+N*fn);this.accel=di(this.accel,(F-m)*d/fn,12),this.speed=F===0?0:d*F,this.braking=p>.03,this.backing&&this.stopping&&F===0&&(this.reverse=this.backing=!1);const V=(1+Xi(0,this.turnStrength-200)/200)*l.agility/100;this.steering=di(this.steering,jt(t.steer,-1,1)*.59/(1+.002*m*m*l.stability/100),12*V);const G=this.speed*Ll(this.wheelAngle)/2.72,K=h*(l.grip/100)*8.3/Xi(m,.1)*(this.turnStrength/100);this.yaw=this.airborne?0:di(this.yaw,jt(G,-K,K),11*h*V*(l.stability/100)),this.airborne||(this.slip=di(this.slip,jt((G-this.yaw)*.06,-.12,.12)*(l.slip/100),6*h*(l.stability/100)));const k=this.pose;this.heading+=this.yaw*fn;const tt=this.speed*this.flightScale*fn,$=this.heading-this.slip*d,j=this.x+Zi($)*tt,rt=this.z-Rs($)*tt,J={x:j,z:rt,heading:this.heading},lt=e?.(k,J,this.y)??J,vt=ei(lt.x,lt.z);if(this.waterStop=vt.h<.32&&(!this.airborne||this.y+this.verticalSpeed*fn<=.32),this.waterStop){if(this.airborne&&this.launch){const Z=this.launch;return this.place(Il(lt,vt)?Co(lt.x,lt.z,k.heading):Z),!0}if(Il(lt,vt))return this.place(Co(lt.x,lt.z,k.heading)),!0;this.heading=k.heading,this.speed=0,this.yaw=0;return}if(lt!==J){const Z=(lt.x-k.x)*Zi($)-(lt.z-k.z)*Rs($);this.speed*=Math.sqrt(jt(tt?Z/tt:0)),xr(this.speed)<.025&&(this.speed=0),this.yaw*=.6}this.heading=lt.heading,this.x=lt.x,this.z=lt.z,this.travel+=this.speed*this.flightScale*fn,this.kind=vt.kind;const X=this.airborne;this.slope=this.suspension(Zi(this.heading),Rs(this.heading),vt),this.airborne&&!X&&(this.launch=k),this.airborne||(this.launch=void 0)}}function Cc(i){return i==="church"?[10,17,7]:i==="barn"?[11,16,5]:[8,12,4.3]}function qm(i){const{x:t,z:e,y:n,k:s,s:r}=i,o=Math.cos(i.angle),a=-Math.sin(i.angle);if(s==="mill")return[{x:t,z:e,c:o,s:a,w:2.2*r,l:2.2*r,low:n-1,high:n+47*r}];if(!["home","church","barn"].includes(s))return[];const[l,c,h]=Cc(s),u=[{x:t,z:e,c:o,s:a,w:(l/2+.1)*r,l:(c/2+.1)*r,low:n-1.6*r,high:n+(h+l*.32)*r}];return s==="church"&&u.push({x:t+8*a*r,z:e-8*o*r,c:o,s:a,w:2.5*r,l:2.5*r,low:n-1,high:n+24*r}),u}function Pc(i,t,e,n,s=1){const r=t[0]-i[0],o=t[2]-i[2],a=Math.hypot(r,o);return{x:e+(i[0]+t[0])/2,z:n+(i[2]+t[2])/2,c:o/a,s:-r/a,w:.06,l:a/2+.012,low:Math.min(i[1],t[1])-.6,high:Math.max(i[1],t[1])+s}}function Ul(i,t,e,n,s){const r=t-i.x,o=n-i.z;return e>=i.low-s&&e<=i.high+s&&Math.abs(r*i.c+o*i.s)<i.w+s&&Math.abs(o*i.c-r*i.s)<i.l+s}function Fl(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.cos(t.heading),r=Math.sin(t.heading);let o=1/0,a=0,l=0;function c(h,u){const p=e*h+n*u,g=.953*Math.abs(h*s+u*r)+2.37*Math.abs(u*s-h*r)+i.w*Math.abs(h*i.c+u*i.s)+i.l*Math.abs(u*i.c-h*i.s)-Math.abs(p);return g<o&&(o=g,a=p<0?-h:h,l=p<0?-u:u),g>0}if(c(i.c,i.s)&&c(-i.s,i.c)&&c(s,r)&&c(-r,s))return{depth:o,nx:a,nz:l}}function Ym(i,t,e,n){for(let s=0;s<4;s++){let r=!1;for(const o of i){if(n+1.5<o.low||n>o.high||Math.abs(e.x-o.x)>o.w+o.l+3||Math.abs(e.z-o.z)>o.w+o.l+3)continue;const a=Fl(o,e);if(!a)continue;const l=Fl(o,t)?.depth??0;if(!(a.depth<=l)){if(s===3)return t;e={...e,x:e.x+a.nx*(a.depth-l+1e-5),z:e.z+a.nz*(a.depth-l+1e-5)},r=!0}}if(!r)return e}return t}function fa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ie;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let p=0;p<i.length;++p){const f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Nl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][p]);const g=Nl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Nl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ae(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){const _=h.getComponent(p,g);a.setComponent(p+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function jm(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let x=0,M=a.length;x<M;x++){const v=a[x],E=i.attributes[v];l[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const w=i.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((R,C)=>{const y=new R.array.constructor(R.count*R.itemSize);c[v][C]=new R.constructor(y,R.itemSize,R.normalized)}))}const f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=f*_;for(let x=0;x<r;x++){const M=n?n.getX(x):x;let v="";for(let E=0,w=a.length;E<w;E++){const R=a[E],C=i.getAttribute(R),y=C.itemSize;for(let b=0;b<y;b++)v+=`${~~(C[u[b]](M)*_+m)},`}if(v in e)h.push(e[v]);else{for(let E=0,w=a.length;E<w;E++){const R=a[E],C=i.getAttribute(R),y=i.morphAttributes[R],b=C.itemSize,D=l[R],L=c[R];for(let N=0;N<b;N++){const F=u[N],V=p[N];if(D[V](o,C[F](M)),y)for(let G=0,K=y.length;G<K;G++)L[G][V](o,y[G][F](M))}}e[v]=o,h.push(o),o++}}const d=i.clone();for(const x in i.attributes){const M=l[x];if(d.setAttribute(x,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),x in c)for(let v=0;v<c[x].length;v++){const E=c[x][v];d.morphAttributes[x][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return d.setIndex(h),d}class os{parts=[];add(t,e,n,s,r,o=0,a=0){t.index&&(t=t.toNonIndexed()),t.rotateZ(o),t.rotateY(a),t.translate(n,s,r);const l=t.attributes.position,c=t.attributes.normal,h=[];for(let f=0;f<l.count;f++){const g=Math.abs(c.getX(f))>Math.abs(c.getZ(f));h.push(g?l.getZ(f):l.getX(f),Math.abs(c.getY(f))>.65?l.getX(f)*1.23:l.getY(f))}t.setAttribute("uv",new zt(h,2));const u=new Ot(e),p=[];for(let f=0;f<t.attributes.position.count;f++)p.push(u.r,u.g,u.b);t.setAttribute("color",new zt(p,3)),this.parts.push(t)}block(t,e,n,s,r,o,a,l=0,c=0){this.add(new Ze(r,o,a),t,e,n,s,l,c)}trunk(t,e,n,s,r,o,a,l=6){this.add(new Xe(r,o,a,l,1,!0),t,e,n,s)}build(){return fa(this.parts)}}function Bl(i,t){const e=new os;e.trunk(5784374,0,3.8,0,.135,.26,8,4);const n=2;for(let s=0;s<n;s++){const r=s/n;if(i){const a=2.45-r*1.7,l=new Vr(a,8,5,1,!0),c=l.attributes.position;for(let h=0;h<c.count;h++)c.getY(h)<0&&c.setY(h,c.getY(h)-Ft(s,h%10)*.9);l.computeVertexNormals(),e.add(l,[2113063,2639921,3429426,3956792][Math.floor(r*4)],0,2.4+r*10+8/2,0,0,s*1.23)}else{const o=new Hr(3.5,0),a=0;e.add(o,[5075243,6060330,6851636,7706170][Math.floor(r*4)],a*Math.cos(s*2.4),6.1+4.4*r,a*Math.sin(s*2.4),s,s*.8)}}return e.build()}function qi(i,t=10896434,e=6827808){const n=new os,s=i==="church",r=i==="barn",[o,a,l]=Cc(i),c=s?16051407:r?9583664:t,h=16774876,u=s?3687235:r?4473666:e;n.block(c,0,(l-1.6)/2,0,o,l+1.6,a),n.block(7828328,0,-.32,0,o+.14,1.3,a+.14);const p=new Xe(1,1,a,3);p.rotateX(-Math.PI/2),p.scale(o/1.732,o*.195,1),n.add(p,c,0,l+o*.093,0),n.block(u,0,l+o*.31+.09,0,.37,.22,a+.96);for(const f of[-1,1]){n.block(u,f*o*.254,l+o*.15,0,o*.622,.23,a+.85,-f*.565),n.block(h,f*o/2,l-.16,0,.23,.18,a+.41);for(const g of[-1,1])n.block(h,f*o/2,l*.5,g*a/2,.27,l,.26);for(let g=-1;g<=1;g++){const _=s?2.9:1.55,m=l*.5,d=g*a*.31;if(r&&g===0){n.block(5254692,f*(o*.5+.1),2,0,.21,4,4.6);continue}n.block(h,f*(o*.5+.05),m,d,.17,_+.27,1.51),n.block(3493978,f*(o*.5+.12),m,d,.08,_,1.18),n.block(h,f*(o*.5+.17),m,d,.044,.061,1.2),n.block(h,f*(o*.5+.17),m,d,.044,_,.057)}n.block(h,0,l*.53,f*a*.5,1.7,1.8,.22),n.block(3953505,0,l*.53,f*(a*.5+.12),1.42,1.5,.08)}if(s){n.block(c,0,7.5,-8,5,16,5),n.trunk(u,0,20,-8,.1,4.17,9,4),n.block(u,0,24.8,-8,.14,2,.14),n.block(u,0,25,-8,1.08,.14,.14);for(const f of[-1,1])n.block(2698282,f*2.51,13.2,-8,.1,2.5,1.25)}else r||n.block(6965309,.8,l+2.6,-2,.78,2.6,.84);return n.build()}function Zm(){const i=new os;i.trunk(15068652,0,23,0,1.15,2.2,47,10),i.block(16447982,0,47,0,3,3,5);for(let t=0;t<3;t++){const e=2*Math.PI*t/3+.33;i.block(14804968,-Math.sin(e)*13,47+Math.cos(e)*13,3,1.43,26,.42,e)}return i.build()}function Km(){const i=new os;return i.block(16316646,0,.36,0,.115,1.3,.09),i.block(2435368,0,.84,0,.122,.22,.1),i.block(16762442,0,.845,0,.075,.09,.11),i.build()}function $m(){const i=new os;for(let t=0;t<7;t++){const e=new Vr(.032,.19+Ft(0,t)*.32,3,1,!0);i.add(e,t%2?10724433:9345342,Ft(3,t)-.5,.13,Ft(2,t)-.5,Ft(4,t)-.5,t)}return i.build()}const Jm={pineFar:Bl(!0),birchFar:Bl(!1),ochre:qi("home",15251040,5326139),sage:qi("home",8494481,4733493),cream:qi("home",15065030,9782059),home:qi("home"),barn:qi("barn"),church:qi("church"),mill:Zm(),post:Km(),grass:$m()},Tr=new gn({vertexColors:!0,side:2}),Dc={value:0};function Qm(i){Dc.value=i}Tr.onBeforeCompile=i=>{i.uniforms.breeze=Dc,i.vertexShader=`uniform float breeze;
`+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    if(position.y>6.36 && position.x>.08 && (color.b>.4 || color.r>.95)){
      transformed.z+=.18*position.x*sin(breeze*3.1-position.x*3.8+position.y);
      transformed.y+=.045*position.x*sin(breeze*4.-position.x*5.);
    }
  `)};const Lc={};function Ie(i,t){const e=new os;t(e),Lc[i]=e.build()}const In=8937793,Or=6309685,Ne=15131092,Si=9845800,an=4936012;Ie("mail",i=>{i.block(In,0,.52,0,.11,1.35,.11),i.block(3235396,0,1.22,0,.38,.48,.32),i.block(an,0,1.49,0,.44,.07,.39,.09),i.block(Ne,0,1.26,.165,.22,.07,.01);for(const t of[.8,1.35])i.block(t===.8?3231031:5654843,t,.45,0,.46,.91,.52),i.block(an,t,.93,0,.51,.08,.56)});Ie("stop",i=>{Os(i,5,3),i.block(Si,0,1.1,-.72,3.8,2.4,.15);for(const t of[-1.84,1.84])i.block(Si,t,1.1,0,.16,2.4,1.5),i.block(Ne,t,1.15,.72,.18,2.4,.16);i.block(an,0,2.37,0,4.2,.19,1.95),i.block(In,0,.46,-.31,3.55,.14,.53),i.block(Ne,1,1.5,-.625,.6,.77,.04),i.block(1459607,-1.85,2.06,.85,.53,.53,.08),i.block(16763959,-1.85,2.06,.9,.39,.21,.03)});Ie("fence",i=>{for(let t=0;t<5;t++){for(const e of[-.11,.11])i.block(Or,t*1.6-3.2,.58,e,.085,1.52,.085,e*.45);if(t<4)for(let e=0;e<4;e++)i.block(In,t*1.6-2.4,.24+e*.22,0,1.92,.109,.13,.24)}});Ie("logs",i=>{for(let t=0;t<4;t++)for(let e=0;e<9-t;e++){const n=new Xe(.144,.146,1.04,8).rotateX(Math.PI/2);i.add(n,(e+t)%2?11831636:13478772,(e-4+t/2)*.3,.14+t*.26,0)}});Ie("hay",i=>{i.add(new Xe(.86,.86,1.43,18).rotateX(Math.PI/2),14267499,0,.84,0);for(const t of[-.48,.48])i.add(new Ns(.86,.017,4,18),15458498,0,.84,t)});Ie("flag",i=>{i.trunk(Ne,0,3.95,0,.042,.085,8.2,9);for(let t=0;t<24;t++)for(let e=0;e<10;e++)i.add(new qe(.1,.15),e===4||e===5||t===8||t===9||t===10?16764160:27303,.11+.1*t,6.45+.15*e,0)});Ie("pole",i=>{i.trunk(Or,0,3,0,.09,.16,7.8),i.block(Or,0,6.47,0,1.9,.13,.16);for(const t of[-.75,.75])i.block(an,t,6.6,0,.12,.25,.12)});Ie("pier",i=>{for(let t=0;t<28;t++)i.block(In,0,.36,t*.35,2,.15,.333);for(const t of[-.84,.84])for(const e of[0,3,6,9])i.trunk(Or,t,-2.9,e,.105,.15,7.7);i.block(Ne,1.99,.18,7,1.32,.37,3.7),i.block(3434379,1.99,.39,7,1.34,.1,3.73);for(const t of[6,7,8])i.block(In,1.99,.5,t,1.24,.09,.31)});const t0={shop:[5.6,4.2,6],station:[3,2,4.5],parking:[2.15,.94,1.5],trailer:[1.65,1,1.6],tractor:[1.6,1,2.4],glasshouse:[3.5,2,3],stop:[1.9,.8,2.4]},zr=3691878,Us=12367010,yi=2370604,e0=16758072;function Ic(i,t,e){i.block(In,t,.5,e,2,.1,.54),i.block(In,t,.88,e-.22,2,.4,.09);for(const n of[-.78,.78])i.block(an,t+n,.2,e,.1,.62,.48)}function Os(i,t=6,e=3.4){i.block(8683379,0,-.17,0,t,.4,e)}Ie("shop",i=>{i.block(Us,0,2.1,0,11.2,6.3,8.4),i.block(yi,0,5.28,0,11.6,.32,8.8),i.block(1663056,0,3.12,4.3,11.5,.62,.45);for(const t of[-4,-2,0,2,4])i.block(Ne,t,1.42,4.24,1.97,2.61,.12),i.block(zr,t,1.42,4.32,1.82,2.39,.06),i.block(yi,t,1.45,4.37,.045,2.4,.04),i.block(zr,t,4.22,4.24,1.38,1.04,.1),i.block(Ne,t,3.69,4.28,1.59,.07,.17);for(let t=0;t<18;t++)i.block(t%2?Ne:Si,(t-8.5)*.62,2.71,4.87,.62,.16,1.45)});Ie("station",i=>{Os(i,11,8);for(const t of[-1,1])i.block(Ne,t*3,2,0,.27,4.35,.27),i.block(an,t*2,.21,0,1.8,.42,1.3),i.block(Si,t*2,1.1,0,.93,1.65,.69),i.block(Ne,t*2,1.56,0,1.02,.92,.72),i.block(yi,t*2,1.62,.37,.69,.34,.06);i.block(e0,0,4.16,0,10.7,.57,7.8),i.block(Si,0,4,0,10.75,.15,7.85)});Ie("square",i=>{Os(i,13,11);for(const t of[-4,0,4])Ic(i,t,-3);i.trunk(Us,0,.28,0,2,2,.54,16),i.add(new Xe(1.83,1.83,.12,16),7248555,0,.51,0),i.trunk(Us,0,1,0,.19,.4,1.52),i.add(new Wr(.48,10,8),6390900,0,1.94,0)});Ie("lamp",i=>{i.trunk(an,0,2.71,0,.06,.12,6),i.block(an,0,5.69,.55,.09,.11,1.24),i.block(yi,0,5.66,1.19,.47,.16,.78),i.block(16772533,0,5.54,1.19,.4,.11,.73)});Ie("gate",i=>{for(const t of[-2,0,2])i.block(Ne,t,.54,0,.14,1.35,.14);for(const t of[-1,1]){for(const e of[.36,1])i.block(In,t,e,0,2,.09,.07);i.block(Ne,t,.68,0,2.08,.08,.07,t*.31)}});function kr(i,t,e){for(const n of[-1,1])i.add(new Xe(t,t,.31,12).rotateX(Math.PI/2),yi,e,t,n*.84),i.add(new Xe(.56*t,.56*t,.33,12).rotateX(Math.PI/2),Us,e,t,n*.84)}Ie("parking",i=>{Os(i,8,4);for(const t of[-3,3])i.block(Ne,t,.042,0,.09,.02,3.7);i.block(4287108,0,.64,0,4.3,.65,1.8),i.block(zr,-.19,1.15,0,2.75,.55,1.69),i.block(4287108,-.19,1.45,0,2.71,.09,1.73);for(const t of[-1.46,-.3,1.13])i.block(an,t,1.19,0,.12,.58,1.73);for(const t of[-1,1])kr(i,.36,t*1.35),i.block(Ne,2.16,.71,t*.59,.06,.2,.44),i.block(Si,-2.16,.73,t*.62,.06,.22,.38)});Ie("trailer",i=>{kr(i,.37,0),i.block(an,0,.59,0,3.3,.21,1.9);for(const t of[-.89,.89])i.block(Us,0,.91,t,3.3,.51,.08);i.block(an,2,.55,0,1.37,.12,.14)});Ie("tractor",i=>{kr(i,.76,-.8),kr(i,.45,1.1),i.block(4092215,.2,1.09,0,3.27,.85,1.2),i.block(zr,-.63,1.92,0,1.53,1.08,1.51),i.block(Ne,-.63,2.52,0,1.66,.14,1.65),i.trunk(yi,1.22,1.93,.44,.07,.07,1.13)});for(const i of["layby","view"])Ie(i,t=>{if(Os(t,7,5),Ic(t,0,0),i==="layby"){t.block(In,0,.82,1,2.2,.11,.8);for(const e of[-.8,.8])t.block(an,e,.42,1,.12,.84,.59)}t.block(In,-2.6,.95,0,.16,2.16,.16),t.block(1595269,-2.6,1.8,0,1.44,.95,.1),t.block(Ne,-2.6,1.78,.06,1.16,.67,.04);for(let e=0;e<3;e++)t.block(an,-2.6,1.62+e*.14,.09,.84,.04,.03)});for(const i of["glasshouse","boathouse"])Ie(i,t=>{const e=i==="boathouse",n=e?Si:9546659;for(const s of[-1,1])t.block(n,s*3.3,1.08,0,.12,2.5,4),t.block(e?yi:n,s*1.72,2.82,0,3.74,.19,4.38,-s*.32);t.block(n,0,1.06,-2,6.6,2.55,.14),e||t.block(n,0,1.06,2,6.6,2.55,.14);for(let s=-3.3;s<3.4;s+=1.1)(!e||Math.abs(s)>3)&&t.block(Ne,s,1.05,2.08,.08,2.6,.1)});const n0=new ea({color:3290418});function i0(i,t,e=[]){const n=t.i*Jt,s=t.j*Jt,r=new Map;function o(l,c,h,u,p=0){const f=new se().makeRotationY(p).setPosition(c-n,h,u-s);r.has(l)||r.set(l,[]),r.get(l).push(f)}if(t.detail&&t.i%2===0){const l=[],c=[];for(const h of[...t.props,...t.sites??[]]){if(!["home","barn","church","shop","square","station","stop","layby"].includes(h.k))continue;const{u,v:p}=Ee(h.x,h.z),f=Math.sign(u-n);if(Math.abs(u-n)>42||De(u,p).d<8)continue;const g=De(n,p).width,_=g+.38,m=Math.abs(u-n),d=["shop","square","station"].includes(h.k)?4:1.55,x=d===4?[.21,.205,.19]:[.34,.286,.2];let M;for(let v=_;v<=m;v+=1.5){const E=[];for(const w of[-d,d]){const R=n+v*f,C=p+w,y=he(R,C),b=Bs(y.x,y.z,{u:R,v:C});if(!b||b.low<.6||b.grade>.32)break;E.push([y.x-n,b.h+.09,y.z-s])}if(E.length<2)break;if(M){l.push(...M[0],...E[0],...E[1],...M[0],...E[1],...M[1]);for(let w=0;w<6;w++)c.push(...x)}M=E}}if(l.length){const h=new ie;h.setAttribute("position",new zt(l,3)),h.setAttribute("color",new zt(c,3)),h.computeVertexNormals();const u=new Qt(h,Tr);u.receiveShadow=!0,i.add(u)}}for(const l of t.sites??[]){if(l.text)continue;o(l.k,l.x,l.y,l.z,l.angle);const c=t0[l.k];c&&e.push({x:l.x,z:l.z,c:Math.cos(l.angle),s:-Math.sin(l.angle),w:c[0],l:c[1],low:l.y-1,high:l.y+c[2]})}if(t.detail!==0)for(const l of t.props){let c=function(f,g,_,m=0){const d=l.x+(g*u+_*p)*l.s,x=l.z+(_*u-g*p)*l.s,{u:M,v}=Ee(d,x),E=De(M,v);E.d>E.width+4&&Ge(M,v)>1&&o(f,d,ke(M,v),x,h+m)};if(l.k!=="home"&&l.k!=="barn")continue;const h=l.angle,u=Math.cos(h),p=Math.sin(h);if(l.k==="home")c("mail",-2,8),c("logs",0,-7.2),c("fence",6,0,Math.PI/2),Ft(l.x|0,l.z|0)>.44&&c("flag",5,9);else for(let f=0;f<5;f++)c("hay",10+f*3,11+Ft(f,s)*9,Ft(f,n)*3)}const a=Ln(n,s);if(t.detail!==0&&t.i%4===0&&["country","woods","snow"].includes(a)){const l=[];for(let c=s-160;c<s+160;c+=40){const h=n+9,u=he(h,c),p=he(h,c+40),f=ke(h,c),g=ke(h,c+40);if(!(Ge(h,c)<1||De(h,c).d<8)&&(o("pole",u.x,f,u.z),!(Ge(h,c+40)<1||De(h,c+40).d<8)))for(const _ of[-.75,.75])for(let m=0;m<6;m++)for(const d of[m/6,(m+1)/6])l.push(u.x+(p.x-u.x)*d+_-n,f+(g-f)*d+6.6-3.8*d*(1-d),u.z+(p.z-u.z)*d-s)}if(l.length){const c=new ie;c.setAttribute("position",new zt(l,3)),i.add(new na(c,n0))}if(t.j%3===0&&Ge(n-7,s+30)>1){const c=he(n-7,s+30),h=he(n-7,s+31);o("stop",c.x,ke(n-7,s+30),c.z,Math.atan2(h.x-c.x,h.z-c.z)+Math.PI/2)}}if(t.detail!==0&&(a==="pass"||a==="fjord")&&t.i%4===0&&(t.j+1)%3===0){const l=[],c=[];for(let f=-22;f<22;f+=2){const g=_=>4+6*Math.min(1,(22-Math.abs(_))/9);for(const[_,m]of[[f,4],[f,g(f)],[f+2,4],[f+2,4],[f,g(f)],[f+2,g(f+2)]]){const d=he(n+m,s+_);l.push(d.x-n,ke(n+m,s+_)+.065,d.z-s),c.push(.23,.205,.16)}}const h=new ie;h.setAttribute("position",new zt(l,3)),h.setAttribute("color",new zt(c,3)),h.computeVertexNormals();const u=new Qt(h,Tr);u.receiveShadow=!0,i.add(u);const p=he(n+10,s);o("fence",p.x,ke(n+10,s),p.z,Math.PI/2)}if(t.detail!==0)for(let l=0;l<t.vertices.length;l+=3){const c=t.vertices[l+1];if(c<.08||c>.38)continue;const h=n+t.vertices[l],u=s+t.vertices[l+2],{u:p,v:f}=Ee(h,u);if(!(De(p,f).d<48)){for(let g=0;g<8;g++){const _=g*Math.PI/4,m=Ee(h+9*Math.sin(_),u+9*Math.cos(_));if(Ge(m.u,m.v)<-1){o("pier",h,0,u,_),(t.density??2)>0&&Ft(t.i,t.j,63)<.35&&o("boathouse",h,0,u,_);break}}if(r.has("pier"))break}}for(const[l,c]of r){const h=new Dr(Lc[l],Tr,c.length);c.forEach((u,p)=>h.setMatrixAt(p,u)),h.castShadow=h.receiveShadow=!0,i.add(h)}}const s0=[50,60,75,87.5,100],r0=[512,1024,2048,4096],o0=[0,1024,2048,4096],Ol=[2,3,4,5,6];function a0(i){return{scale:s0[i],distance:i,textures:[0,1,2,2,3][i],shadows:[1,2,2,3,3][i],plants:i,reflection:[0,1,2,3,4][i],particles:[0,1,2,3,3][i],glow:[0,1,1,2,2][i],post:[0,0,1,2,3][i]}}function l0(i,t,e){const n={...a0(i),light:0,auto:!1,target:60,exterior:54,interior:60,edge:!1,hud:100,fps:!1,...e};if(!t)return n;const s={...n};for(const o of["edge","auto","fps"])typeof t[o]=="boolean"&&(s[o]=t[o]);t.target===30&&(s.target=30);const r={light:2,scale:100,interior:85,exterior:78,hud:150,plants:4,distance:4,textures:3,shadows:3,reflection:4,particles:3,glow:2,post:3};for(const o of Object.keys(r)){const a=o==="scale"?40:o==="interior"||o==="exterior"?42:o==="hud"?75:0,l=t[o];typeof l=="number"&&Number.isFinite(l)&&l>=a&&l<=r[o]&&(o==="scale"||Number.isInteger(l))&&(s[o]=l)}return s}function c0(i){return/swiftshader|llvmpipe|softpipe|software (?:rasterizer|renderer|adapter)|basic render driver|\bwarp\b|lavapipe/i.test(i)}function h0(i,t){return t?{...i,distance:0,plants:0,textures:0,shadows:0,post:0,particles:0,glow:0,reflection:0}:i}const Ss=new U;function un(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ss.copy(t),Ss[n]=0,Ss.normalize();const c=.5*o/(o+a),h=1-Ss.angleTo(i)/l;return Math.sign(Ss[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Dn extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new U,m=.5/o;for(let d=0,x=0;d<u.length;d+=3,x+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:_.set(1,0,0),f[x+0]=un(_,c,"z","y",r,n),f[x+1]=1-un(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-un(_,c,"z","y",r,n),f[x+1]=1-un(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-un(_,c,"x","z",r,t),f[x+1]=un(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-un(_,c,"x","z",r,t),f[x+1]=1-un(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-un(_,c,"x","y",r,t),f[x+1]=1-un(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=un(_,c,"x","y",r,t),f[x+1]=1-un(_,c,"y","x",r,e);break}}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.segments,t.radius)}}const Wo=[[-.005,.76,.387,.12],[.72,.7,.358,.068]],zl=[[0,.412,-.251,.048]];class Uc{constructor(t,e,n,s,r,o){this.width=e,this.height=n,this.y=s,this.back=o;const a=document.createElement("canvas");a.width=512,a.height=Math.round(512*n/e),this.ctx=a.getContext("2d"),this.map=new Un(a),this.map.colorSpace=Me,this.map.generateMipmaps=o,this.map.minFilter=o?1008:1006;const l=new qe(e,n);if(!o){const c=l.attributes.position;for(let h=0;h<c.count;h++)c.getY(h)>0&&(c.setX(h,c.getX(h)*.87),l.attributes.uv.setX(h,.5+c.getX(h)/e))}this.mesh=new Qt(l,new Tn({map:this.map,transparent:!0,side:2,depthWrite:!1})),this.mesh.position.set(0,s,r),this.mesh.visible=!1,this.mesh.renderOrder=8,t.add(this.mesh)}ctx;map;mesh;last=0;angle=0;dry=20;runners=[];update(t,e,n,s){t.time-this.last>.5&&(this.ctx.clearRect(0,0,this.ctx.canvas.width,this.ctx.canvas.height),this.runners.length=0);const r=Math.min(.12,t.time-this.last);if(r<1/(n>1?45:24)&&Math.abs(this.angle-s)<.025)return;if(this.last=t.time,this.dry=t.rain>.01?0:this.dry+r,this.mesh.visible=this.dry<12,!this.mesh.visible){this.angle=s;return}const o=this.ctx,a=o.canvas.width,l=o.canvas.height;o.globalCompositeOperation="destination-out",o.fillStyle="rgba(0,0,0,"+(1-Math.exp(-r*(this.dry?1:.52)))+")",o.fillRect(0,0,a,l),o.globalCompositeOperation="source-over",o.globalAlpha=1;const c=(u,p,f)=>{o.fillStyle="rgba(17,34,48,.36)",o.beginPath(),o.ellipse(u,p,f,f*1.23,0,0,Math.PI*2),o.fill(),o.fillStyle="rgba(220,242,255,.73)",o.beginPath(),o.arc(u-f*.28,p-f*.42,f*.51,0,Math.PI*2),o.fill()},h=t.rain*r*(this.back?92:290)*(1+e*.038)*(n?1:.42);for(let u=0,p=Math.floor(h+Math.random());u<p;u++){const f=Math.random()*a,g=Math.random()*l,_=.58+Math.random()**3*1.59;c(f,g,_),_>2.03&&this.runners.length<(n?18:6)&&this.runners.push({x:f,y:g,r:_*.62})}if(this.runners.length&&(this.runners=this.runners.filter(u=>(u.y+=r*(23-e*(this.back?.47:1.55))*u.r,u.x+=r*(t.wind*5+Math.sin(u.y*.09)*3),u.r-=r*.54,u.r<.8||u.y<0||u.y>l?!1:(o.globalAlpha=.22,c(u.x,u.y,u.r),!0)))),o.globalAlpha=1,this.angle!==s){o.save(),o.translate(a/2,l/2+this.y*l/this.height),o.scale(a/this.width,-l/this.height),o.globalCompositeOperation="destination-out",o.strokeStyle="#000",o.lineWidth=.014;const u=Math.ceil(Math.abs(s-this.angle)*75);for(const[p,f,g,_]of this.back?zl:Wo)for(let m=0;m<=u;m++)o.save(),o.translate(p,this.back?-.214:0),o.rotate(this.angle+(s-this.angle)*m/u),o.beginPath(),o.moveTo(-g-f/2,_),o.lineTo(-g+f/2,_),o.stroke(),o.restore();o.restore(),this.runners=this.runners.filter(p=>{const f=(p.x/a-.5)*this.width,g=(.5-p.y/l)*this.height+this.y;return!(this.back?zl:Wo).some(([_,m,d,x])=>{const M=f-_,v=g+(this.back?.214:0);return Math.abs(M*Math.cos(s)+v*Math.sin(s)+d)<m/2&&Math.abs(v*Math.cos(s)-M*Math.sin(s)-x)<.055})})}this.angle=s,this.map.needsUpdate=!0}}function Xo(){const i=[];function t(s,r,o,a,l,c=0){const h=s.index?s.toNonIndexed():s;h.rotateZ(c).translate(o,a,l);const u=new Ot(r),p=h.attributes.position.count,f=new Ae(new Float32Array(p*3),3);for(let g=0;g<p;g++)f.setXYZ(g,u.r,u.g,u.b);h.setAttribute("color",f),i.push(h)}const e=(s,r)=>new Xe(s,s,r,18).rotateX(Math.PI/2);function n(){const s=new Qt(fa(i),new ss({vertexColors:!0,roughness:.65}));return s.castShadow=s.receiveShadow=!0,s}return{part:t,pivot:e,build:n}}function u0(i){const t=new ze,e=[],n=Xo();n.part(new Dn(1.59,.094,.084,2,.014),1514528,0,-.041,.016),t.add(n.build());for(const[r,o,a,l]of Wo){const{part:c,pivot:h,build:u}=Xo(),p=r-a;c(h(.029,.03),1053721,r,0,-.019),c(h(.021,.017),3554113,r,0,-.041),c(new Dn(Math.hypot(a,l),.019,.017,1,.004),3159612,r-a/2,l/2,-.036,-Math.atan2(l,a)),c(new Dn(.057,.027,.031,1,.005),1514529,p,l,-.025),c(new Ze(o,.009,.011),527376,p,l,-.006),c(new Dn(o-.014,.015,.013,1,.004),2501940,p,l,-.017);const f=u();f.geometry.translate(-r,0,0),f.position.x=r,e.push(f),t.add(f)}t.rotation.x=Math.atan2(.758,.473),t.position.set(0,1.046,-1.018),i.add(t);const s=new Uc(t,1.58,.87,.435,-.001,!1);return(r,o,a)=>{const l=-1.53*r.front.position;for(const c of e)c.rotation.z=l;s.update(r,o,a,l)}}function f0(i){i.geometry.computeBoundingBox();const t=i.geometry.boundingBox.max.z,{part:e,pivot:n,build:s}=Xo();e(n(.033,.023),1119514,0,-.214,.0115),e(n(.025,.025),3685955,0,-.214,.034),e(new Dn(.257,.022,.021,1,.006),3159612,.125,-.19,.032,.19),e(new Dn(.053,.031,.032,1,.006),2106923,.251,-.166,.021),e(new Ze(.412,.008,.01),592912,.251,-.166,.0055),e(new Dn(.398,.014,.012,1,.004),2435374,.251,-.166,.015);const r=s();r.geometry.translate(0,.214,0),r.position.set(0,-.214,t),i.add(r);const o=new Uc(i,1.45,.53,0,t+.002,!0);return(a,l,c)=>{r.rotation.z=2.78*a.rear.position,o.update(a,l,c,r.rotation.z)}}function d0(i){const t=i.clone();return t.customProgramCacheKey=()=>"heated-rear-screen",t.onBeforeCompile=(e,n)=>{i.onBeforeCompile(e,n),e.vertexShader=`varying vec2 panePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      panePoint=position.xy;
    `),e.fragmentShader=`varying vec2 panePoint;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      float wireY=panePoint.y/.057;
      float pixel=max(.023,fwidth(wireY));
      float line=1.-smoothstep(.0,pixel,abs(fract(wireY+.5)-.5));
      line*=1.-smoothstep(.42,.91,pixel);
      if(abs(wireY)<3.5 && abs(panePoint.x)<.695)outgoingLight*=1.-line*min(.32,.021/pixel);
      #include <opaque_fragment>
    `)},t}const p0="/scene/assets/day-C9Oyk-u8.webp",m0="/scene/assets/evening-C_5VqRbF.webp",g0="/scene/assets/field-Bl6Q_aF-.webp",_0="/scene/assets/gravel-surface-DC_427Tt.webp",v0="/scene/assets/gravel-NNrFvSqI.webp",x0="/scene/assets/ground-surface-frQ0Evfx.webp",M0="/scene/assets/ground-L7kQiwxS.webp",S0="/scene/assets/planks-Ns9e408-.webp",y0="/scene/assets/road-surface-C_59eR8l.webp",b0="/scene/assets/road-CRE9nKNR.webp",E0="/scene/assets/stones-gXYDPuua.webp",T0=Object.assign({"./art/day.webp":p0,"./art/evening.webp":m0,"./art/field.webp":g0,"./art/gravel-surface.webp":_0,"./art/gravel.webp":v0,"./art/ground-surface.webp":x0,"./art/ground.webp":M0,"./art/planks.webp":S0,"./art/road-surface.webp":y0,"./art/road.webp":b0,"./art/stones.webp":E0}),w0=["road","gravel","ground"],qo=["day","evening","road","gravel","ground","field","planks","stones","road-surface","gravel-surface","ground-surface"];function A0(i){const t=i.endsWith("-surface")?[128,128,212]:i==="road"?[102,102,105]:i==="field"?[78,87,42]:[161,141,109],e=new Qo(new Uint8Array([...t,255]),1,1);return i.endsWith("-surface")||(e.colorSpace=Me),e.needsUpdate=!0,e}const yn=Object.fromEntries(qo.map(i=>[i,{value:A0(i)}]));let Do=0,kl=-1;const R0={road:4096,field:2048,gravel:2048};async function Fc(i){if(i===kl)return;kl=i;const t=++Do,e=r0[i],n=async s=>{const r=s==="day"||s==="evening",o=yn[s],a=r?Math.min(e*2,4096):Math.min(e,R0[s]??1024);if(o.value.image?.width!==a)try{const l=await fetch(T0["./art/"+s+".webp"]);if(!l.ok)throw Error(String(l.status));const c=await l.blob(),h=await createImageBitmap(c,{resizeWidth:a,resizeHeight:r?a/4:a,resizeQuality:"high",imageOrientation:"flipY",colorSpaceConversion:"none"});if(t!==Do){h.close();return}const u=new Fe(h);u.wrapS=1e3,u.wrapT=r?1001:1e3,s.endsWith("-surface")||(u.colorSpace=Me),u.anisotropy=[2,4,8,8][i],u.needsUpdate=!0;const p=o.value;o.value=u,p.dispose(),p.image instanceof ImageBitmap&&p.image.close()}catch(l){console.warn("Material missing",s,l)}};for(let s=0;s<qo.length&&t===Do;s+=3)await Promise.all(qo.slice(s,s+3).map(n))}const ti={dayTex:yn.day,eveningTex:yn.evening,sunDir:{value:new U},evening:{value:1},rainy:{value:0},elapsed:{value:0}},da=`
uniform sampler2D dayTex,eveningTex;
uniform vec3 sunDir;
uniform float evening,rainy,elapsed;
vec3 cloudsAt(vec3 d){
  float lon=atan(d.z,d.x)-atan(sunDir.z,sunDir.x);
  float lat=asin(clamp(d.y,0.,1.))*.6366198;
  // Slow parallax above the horizon, keeping the sun fixed in each preset.
  // atan wraps by one full turn at the west meridian. Both the motion
  // and the footprint used for mip selection must agree across that wrap.
  float drift=.022*sin(.017*elapsed+.34*sin(lon))*smoothstep(.07,.6,lat);
  vec2 uv=vec2(.598+lon*.15915494+drift,lat);
  if(evening>.5)uv.y=pow(lat,1.34);
  #ifdef LAKE
  // Filter the sky over a rough reflection lobe. Adjacent wave normals
  // can point in very different directions, even with a stationary eye.
  float lod=log2(float(textureSize(dayTex,0).x)) - 8.3;
  vec3 c=evening>.5?textureLod(eveningTex,uv,lod).rgb:textureLod(dayTex,uv,lod).rgb;
  #else
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 c=evening>.5?textureGrad(eveningTex,uv,dx,dy).rgb:textureGrad(dayTex,uv,dx,dy).rgb;
  #endif
  c=mix(c,vec3(.27,.32,.38)*(.43+dot(c,vec3(.19,.62,.19))),rainy*.86);
  return c*mix(vec3(.94,1.,1.06),vec3(1.13,.97,.86),evening);
}
`,Ue={originXZ:{value:new Lt},wet:{value:0},gust:{value:0},rainHits:{value:0},beads:{value:0},windTime:{value:0},fine:{value:1},asphaltTex:yn.road,stoneTex:yn.stones,grassTex:yn.field,soilTex:yn.ground,soilNR:yn["ground-surface"],woodTex:yn.planks,vehicleXZ:{value:new Lt},vehicleDir:{value:new Lt},braking:{value:0},contact:{value:0}};function C0(i){Ue.fine.value=+(i.textures!==0)}const Nc=`
float randomCell(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float variation(vec2 a){
  vec2 i=floor(a),t=fract(a);
  t=t*t*(3.-2.*t);
  return mix(mix(randomCell(i),randomCell(i+vec2(1,0)),t.x),
    mix(randomCell(i+vec2(0,1)),randomCell(i+1.),t.x),t.y);
}
`,P0=`
uniform sampler2D stoneTex;
uniform vec2 vehicleXZ,vehicleDir;
uniform float contact;
// Distance from the underbody in the horizontal car frame. Evaluate on
// the receiving triangles so the crown, shoulder and slopes cannot clip it.
float contactLight(float lateral,float longitudinal){
  vec2 edge=max(vec2(lateral,abs(longitudinal))-vec2(.60,1.66),vec2(0.));
  float fade=smoothstep(0.,1.,length(edge/vec2(.84,1.18)));
  return 1.-contact*.72*(1.-fade);
}

vec3 aggregateBed(vec3 rock,float mottling,float wetness){
  vec3 tone=mix(vec3(.40,.30,.21),vec3(.65,.54,.42),mottling);
  return (rock*.25+tone*rock.r+vec3(.012,.009,.006))*(1.-.32*wetness);
}
`;function qr(i,t=!1){Object.assign(i.uniforms,Ue),i.vertexShader=`varying vec3 absolute; varying vec2 coord; uniform vec2 originXZ;
`+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 pos=vec4(position,1.);
    #ifdef USE_INSTANCING
      pos=instanceMatrix*pos;
    #endif
    absolute=(modelMatrix*pos).xyz+vec3(originXZ.x,0.,originXZ.y);
    coord=uv;
  `),i.fragmentShader=`varying vec3 absolute; varying vec2 coord; uniform float wet,fine;
  `+Nc+(t?P0:"")+i.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
      float distanceHaze=length(absolute-(cameraPosition+vec3(originXZ.x,0.,originXZ.y)))*fogDensity;
      float lowMist=exp(-max(0.,absolute.y)*.092);
      float depthFog=1.-exp(-distanceHaze*distanceHaze*(.85+.68*lowMist));
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,depthFog);
    #endif
  `),i.fragmentShader=`uniform vec2 originXZ;
`+i.fragmentShader}function Gl(i){const t=new ss({roughness:.82,metalness:0}),e=w0[i?1:0];return t.customProgramCacheKey=()=>e,t.onBeforeCompile=n=>{qr(n,!0),Object.assign(n.uniforms,{aggregate:yn[e],packedNR:yn[i?"gravel-surface":"road-surface"]}),n.vertexShader=`attribute float painted;varying float markings;
`+n.vertexShader.replace("coord=uv;","coord=uv; markings=painted;"),n.fragmentShader=`
      varying float markings;
      uniform sampler2D aggregate,packedNR;
      uniform float braking,rainHits,windTime;
    `+n.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=absolute.xz;
      vec2 st=p/${i?"5.8":"15.3"};
      vec3 albedo=texture2D(aggregate,st).rgb;
      vec3 detail=texture2D(packedNR,st).rgb;
      float island=variation(p*.106);
      float coarse=variation(p*.64);
      float patchTone=variation(p*.031);
      float x=abs(coord.x-.5);
      float edge=(x-.5)*${i?"5.5":"8.9"};
      float apron=smoothstep(${i?"-.47,.21":"-.26,.12"},edge+.22*(coarse-.5));
      float path=1.-smoothstep(.028,.075,abs(abs(x-.25)-.097)+.025*(coarse-.5));
      vec3 chips=texture2D(stoneTex,p*.38).rgb;
      float dirt=chips.r;
      float blend=.25+.43*island;
      vec3 overlay=texture2D(aggregate,st.yx*2.35).rgb;
      albedo=mix(albedo,overlay,blend)*mix(.82,1.14,patchTone);
      float track=path*(.06+.13*island);
      float paint=0.;
      ${i?`
        albedo=albedo*vec3(.92,.97,1.14)*(.82+.6*dirt+track)+dirt*.043;
      `:`
        albedo=vec3(dot(albedo,vec3(.36,.44,.2)))*vec3(.95,.97,1.)*(1.-track);
        vec2 du=min(fwidth(coord)*.65,vec2(.09,.2))+.0004;
        float center=1.-smoothstep(.008-du.x,.008+du.x,x);
        float borders=1.-smoothstep(.007-du.x,.007+du.x,abs(x-.439));
        float marks=center*(1.-smoothstep(.145-du.y,.145+du.y,abs(fract(coord.y)-.5)));
        marks+=borders*(1.-smoothstep(.39-2.*du.y,.39+2.*du.y,abs(fract(coord.y*4.)-.5)));
        paint=clamp(marks,0.,1.)*markings*clamp(.65+dirt*.78,.54,1.);
        float fissure=abs(variation(p*.69+island*.43)-.51);
        float wear=(1.-smoothstep(.002,.016,fissure))*smoothstep(.56,.77,coarse)*(1.-smoothstep(.04,.31,fwidth(p.y)));
        albedo*=1.-.41*wear;
        paint*=1.-.58*wear;
        albedo=mix(albedo,vec3(.79,.76,.64),paint);
      `}
      float broken=variation(vec2(p.x*3.3,p.y*1.7));
      float puddles=smoothstep(.41,.70,coarse*.25+island*.52+.092*path+.11*detail.b+.13*broken);
      float damp=wet*(.31+.64*puddles)*(1.-paint*.7);
      vec3 bed=aggregateBed(chips,coarse,wet);
      vec2 grainUV=p*1.72;
      vec2 dx=dFdx(grainUV),dy=dFdy(grainUV);
      // Even at maximum scatter the smoothstep is zero inside this point.
      if(fine>0.&&edge>-1.32){
        float small=textureGrad(stoneTex,grainUV,dx,dy).g;
        float scatter=.68*(small-dirt)+.18*(broken-.5);
        apron=smoothstep(${i?"-.42,.13":"-.22,.08"},edge+.24*(coarse-.5)+scatter);
        bed*=clamp(.65+2.35*small,.65,1.66);
      }
      ${i?`
        // Carry the road's sand colour through the loose gravel.
        bed=mix(bed,albedo*(1.-.32*wet),.39*(1.-smoothstep(.0,.56,edge)));
      `:""}
      diffuseColor.rgb=mix(albedo*(1.-.56*damp),bed,apron*(1.-paint));
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=mix(clamp(.41+detail.b*.52-.065*path,.55,.95),.137,damp);
    `).replace("#include <normal_fragment_maps>",`
      vec2 bump=(detail.rg-.5)*${i?"1.25":"1.0"}*(1.-.9*damp)*fine;
      normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
    `).replace("#include <opaque_fragment>",`
      vec2 rel=p-vehicleXZ;
      float rear=dot(rel,-vehicleDir);
      float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
      outgoingLight*=contactLight(lateral,rear);
      if(rainHits>.01&&dot(rel,rel)<410.){
        vec2 cell=p*3.1;
        float id=dot(floor(cell),vec2(35.64,72.91));
        vec3 noise=fract(sin(vec3(id,id*1.41,id*3.4))*438.4);
        float age=fract(windTime*2.7+noise.z);
        float r=length(fract(cell)-.24-noise.xy*.52);
        float splash=1.-smoothstep(.0,.06,abs(r-.21*age));
        outgoingLight+=vec3(.23,.26,.29)*rainHits*splash*pow(1.-age,2.)*(.25+puddles)*(1.-smoothstep(25.,225.,dot(rel,rel)));
      }
      // Keep the wet reflections of the tail lights above the shadow.
      float gleam=exp(-pow(abs(lateral-.72)*4.,2.)-max(0.,rear-2.)*.88)*smoothstep(1.9,2.55,rear);
      outgoingLight+=vec3(.6,.026,.008)*gleam*wet*(.17+.83*braking)*(.3+puddles);
      #include <opaque_fragment>
    `)},t}const Bc=`
  if(absolute.y<0.){
    vec3 eye=cameraPosition+vec3(originXZ.x,0.,originXZ.y)-absolute;
    float path=-absolute.y/max(.21,normalize(eye).y);
    outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,exp(-vec3(3.2,1.78,1.51)*path));
  }
`;function D0(){const i=new ss({color:9670278,roughness:.89});return i.onBeforeCompile=t=>{qr(t),t.fragmentShader=`uniform sampler2D stoneTex,soilNR;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 face=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
        vec3 weight=face*face;
        vec3 p=absolute*1.28;
        // Project the same mineral grain onto the sides and crown.
        float grit=dot(weight,vec3(texture2D(stoneTex,p.yz).g,
          texture2D(stoneTex,p.xz).g,texture2D(stoneTex,p.xy).g));
        float veins=variation(p.xz*4.+p.y*vec2(2.,-7.));
        vec2 relief=texture2D(soilNR,p.xz*.7+p.y*.46).rg-.5;
        float damp=max(.52*wet,1.-smoothstep(.01,.17,absolute.y+.055*(veins-.5)));
        diffuseColor.rgb*=clamp(.46+1.86*grit+.36*veins,.44,1.58)*(1.-.49*damp);
        diffuseColor.rgb*=.72+.28*face.y;
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.88,.5,damp);
      `).replace("#include <normal_fragment_maps>",`
        normal=normalize(normal+mat3(viewMatrix)*vec3(relief.x,0.,relief.y)*.86);
      `).replace("#include <opaque_fragment>",Bc+`
#include <opaque_fragment>`)},i}function L0(){const i=new gn({vertexColors:!0});return i.onBeforeCompile=t=>{qr(t,!0),t.vertexShader=`varying vec3 fieldMasks;
`+Nc+t.vertexShader.replace("coord=uv;",`
      coord=uv;
      vec2 plot=absolute.xz;
      fieldMasks=vec3(variation(plot/81.),variation(plot*.029),variation(plot*.009));
    `),t.fragmentShader=`uniform float windTime;varying vec3 fieldMasks;uniform sampler2D grassTex,soilTex,soilNR;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p=absolute.xz;
        float field=fieldMasks.x;
        float clumps=variation(p/2.5);
        float bands=fieldMasks.y+.27*variation(p*.088);
        float slope=1.-smoothstep(.80,.993,abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
        // Warp the long repeats, then cross the grain with a rotated layer.
        vec2 drift=vec2(field,bands)*4.2;
        vec3 meadow=texture2D(grassTex,(p+drift)/19.).rgb;
        vec3 dry=texture2D(soilTex,(p.yx-drift)/28.).rgb;
        vec3 stone=texture2D(stoneTex,p*.38).rgb;
        float grain=texture2D(grassTex,mat2(.8,.6,-.6,.8)*p/4.7).g;
        float straw=smoothstep(.35,.85,.39*field+.42*bands+.28*clumps+.37*grain);
        vec3 soil=mix(meadow*vec3(3.2,3.8,5.6),dry*vec3(2.05,2.5,2.5),straw);
        float crop=.5+.5*sin(p.x*.9+p.y*.41+sin(p.x*.06));
        vec3 color=diffuseColor.rgb*(.42+.92*soil)*(.81+grain*1.6+.15*clumps);
        color*=mix(.91,1.15,field)*(1.-.14*wet);
        color+=smoothstep(.3,.48,diffuseColor.r)*crop*vec3(.068,.045,.009);
        color*=mix(vec3(.72,.86,.84),vec3(1.23,1.06,.87),straw);
        color*=vec3(.84,.96,1.17)*mix(.85,1.04,smoothstep(.25,.5,fieldMasks.z));
        float shore=1.-smoothstep(.38,2.2,absolute.y+clumps*.9);
        float exposed=smoothstep(.47,.86,.32*bands+.44*clumps+.43*slope+.4*dry.r);
        vec3 earth=dry*vec3(.9,.70,.47)*(1.-.34*wet);
        color=mix(color,earth,.58*exposed);
        color=mix(color,stone*vec3(.93,.85,.66),max(slope*.83,shore));

        vec3 soilSurface=texture2D(soilNR,p/7.).rgb;
        float d=coord.x;
        float flecks=0.;
        vec3 bed=aggregateBed(stone,clumps,wet);
        if(fine>0.){
          float small=texture2D(stoneTex,p*1.72).g;
          // Use the surface map for both relief and fine colour contrast.
          flecks=clamp((small-stone.g)*1.7+(soilSurface.r-soilSurface.g)*.57,-.52,.62);
          color*=1.+flecks*.67;
          bed*=clamp(.65+2.35*small,.65,1.66);
        }
        // Raised dry lip, weathered earth and a greener, damp ditch bottom.
        float margin=d+.95*(clumps-.5)+.6*flecks+.7*(grain-.15);
        float bank=smoothstep(.86,1.94,margin)*(1.-smoothstep(2.18,4.2,margin));
        color*=mix(vec3(1.),vec3(.57,.74,.66),bank*(.7+.3*clumps));
        color=mix(color,earth,.68*(1.-smoothstep(.54,2.07,margin)));
        float shoulder=1.-smoothstep(.35,1.27,margin);
        vec3 cliff=texture2D(stoneTex,vec2(p.x+p.y*.63,absolute.y)*.083).rgb;
        color=mix(color,cliff*vec3(1.08,1.03,1.),slope*.74);
        float drySand=smoothstep(.57,.84,diffuseColor.r)*smoothstep(.38,.53,diffuseColor.g);
        color=mix(color,vec3(.78,.48,.21)*(.97+.04*sin(p.x*3.+bands*18.)+.11*clumps),drySand);
        float snow=smoothstep(.46,.79,diffuseColor.b);
        float rust=smoothstep(.14,.36,diffuseColor.r-diffuseColor.g);
        color=mix(color,vec3(.52,.159,.059)*(.74+.55*stone.r+.11*sin(absolute.y*1.9)),rust*slope);
        color=mix(color,vec3(.81,.88,.97)*(.8+.24*grain+.1*clumps),snow*(1.-.65*slope));
        float wave=sin(p.x*1.3+p.y*.77+clumps*4.-windTime*1.5);
        float foam=(1.-smoothstep(.01,.13+min(.3,fwidth(absolute.y)),abs(absolute.y-.055-.042*wave)));
        color=mix(color,vec3(.64,.73,.68),foam*.39*(1.-smoothstep(.12,1.2,fwidth(p.x))));
        diffuseColor.rgb=mix(color,bed,shoulder*(1.-shore));
        float damp=1.-smoothstep(.015,.23,absolute.y+.095*(clumps-.5)+.055*flecks);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.46,.51,.55),damp);
      `).replace("#include <normal_fragment_maps>",`
        vec2 bumps=soilSurface.rg-.5;
        normal=normalize(normal+mat3(viewMatrix)*vec3(bumps.x,0.,bumps.y)*fine*.84);
      `).replace("#include <opaque_fragment>",`
        ${Bc}
        vec2 rel=absolute.xz-vehicleXZ;
        if(contact>0. && dot(rel,rel)<12.){
          float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
          outgoingLight*=contactLight(lateral,dot(rel,vehicleDir));
        }
        #include <opaque_fragment>
      `)},i}function I0(){const i=new gn({vertexColors:!0,side:2});return i.onBeforeCompile=t=>{qr(t),t.fragmentShader=`uniform sampler2D woodTex;
`+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 c=diffuseColor.rgb;
      if(c.r>.08&&c.r>c.g*1.85){
        bool roof=c.r<.19;
        vec2 local=coord;
        vec3 boards=texture2D(woodTex,local.yx*.38).rgb;
        if(!roof){
          float seam=abs(fract(local.x*5.)-.5);
          float panel=(1.-smoothstep(.02,.08,seam))*(1.-smoothstep(.02,.16,fwidth(local.x)));
          float aging=variation(absolute.xz*.19+absolute.y*.15);
          diffuseColor.rgb*=mix(vec3(.54),vec3(1.58),boards.rrr*2.2)*(.82+.34*aging-.34*panel);
        }
        else{
          vec2 row=local*vec2(4.,3.);
          float tile=sin(row.x*6.283)*.13+.92;
          float width=min(.48,max(fwidth(row.x),fwidth(row.y)));
          tile*=.76+.24*smoothstep(.01,.17+width,fract(row.y));
          diffuseColor.rgb*=mix(1.35,tile*(1.+boards.r*4.),1.-smoothstep(.3,.95,width*2.));
        }
      }
      if(c.b>c.r*1.65){
        vec3 view=normalize(vViewPosition);
        vec2 recess=fract(coord*.79+view.xy*.15);
        float curtain=smoothstep(.26,.46,abs(recess.x-.5));
        float glare=pow(1.-abs(dot(normalize(vNormal),view)),3.);
        diffuseColor.rgb=mix(c*.58,vec3(.13,.16,.17),curtain*.62)+vec3(.08,.14,.21)*(.24+glare);
      }
    `)},i}const as=(i,t=.1,e=.53)=>new ss({color:i,metalness:t,roughness:e}),Mn=new Ph({color:1992074,metalness:.42,roughness:.29,clearcoat:.76,clearcoatRoughness:.18,envMapIntensity:1.75}),je=as(11647674,.79,.24),Ji=as(1448735),de=as(1053721),Cs=as(2633267),Mi=as(2507346,.35,.17);Mi.envMapIntensity=2.28;Mi.onBeforeCompile=i=>{Object.assign(i.uniforms,ti),i.fragmentShader=da+i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float shape=smoothstep(.04,.7,R.y);
    R.y=abs(R.y)*.48;
    vec3 pane=cloudsAt(normalize(R));
    outgoingLight+=mix(vec3(.006,.011,.013),pane*vec3(.095,.145,.19),shape);
    #include <opaque_fragment>
  `)};const Vl=new Tn({color:16723475}),Qn=as(6121581,.7,.38);function Yo(i){const t=new Map;for(const e of i.children)if(e instanceof Qt&&!e.material.transparent){const n=t.get(e.material)??[];n.push(e),t.set(e.material,n)}for(const[e,n]of t){if(n.length<2)continue;const s=n.map(r=>{r.updateMatrix();const o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();return(!e.hasOwnProperty("map")||!e.map)&&o.deleteAttribute("uv"),o.applyMatrix4(r.matrix),r.removeFromParent(),r.geometry.dispose(),o});sn(i,fa(s),e,0,0,0),s.forEach(r=>r.dispose())}}function U0(i){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(128,128,30,128,128,125);n.addColorStop(0,"#1d282c"),n.addColorStop(1,"#0b1115"),e.fillStyle=n,e.fillRect(0,0,256,256),e.textAlign="center",e.textBaseline="middle",e.font="bold 17px sans-serif";for(let r=0;r<7;r++){const o=4.62*(r/6-.5);e.fillStyle=r>4&&!i?"#ee713a":"#dfeff6",e.fillText(String(i?r*30:r),128+82*Math.sin(o),128-82*Math.cos(o))}e.font="15px sans-serif",e.fillStyle="#cadfd8",e.fillText(i?"km/h":"× 1000",128,180);const s=new Un(t);return s.colorSpace=Me,new Tn({map:s,toneMapped:!1})}function F0(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"#ffffff"),e.addColorStop(.3,"rgba(255,244,227,.31)"),e.addColorStop(1,"rgba(255,246,236,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Un(i)}const N0=F0();Mn.onBeforeCompile=i=>{i.uniforms.beads=Ue.beads,i.fragmentShader=`varying vec3 coatP; uniform float beads;
`+i.fragmentShader,i.vertexShader=`varying vec3 coatP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coatP=position;`),Object.assign(i.uniforms,ti),i.fragmentShader=da+i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float falloff=smoothstep(.045,.18,R.y);
    vec3 coat=cloudsAt(R);
    vec2 grid=(coatP.xz+coatP.y*vec2(.51,.89))*112.;
    float spread=length(fwidth(grid));
    if(beads>.01&&spread<1.){
      float pattern=fract(sin(dot(floor(grid),vec2(17.37,58.52)))*4375.3);
      float bead=length(fract(grid)-.5-.42*(vec2(pattern,fract(pattern*7.))-.5));
      outgoingLight+=beads*(1.-smoothstep(.0,.21,bead))*(1.-spread)*pattern*.52;
    }
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=coat*vec3(.105,.155,.20)*falloff*(.83+.94*edge);
    #include <opaque_fragment>
  `)};const ys=new ss({color:11210769,emissive:16718345,emissiveIntensity:.32}),Lo=new Tn({color:16776421}),B0=new Tn({color:16734255});function sn(i,t,e,n,s,r){const o=new Qt(t,e);return o.position.set(n,s,r),i.add(o),o.castShadow=!0,o.receiveShadow=!0,o}function mt(i,t,e,n,s,r,o,a,l=0){return sn(i,l?new Dn(r,o,a,2,l):new Ze(r,o,a),t,e,n,s)}function ni(i,t,e,n,s,r,o){return sn(i,new Ns(r,o,10,40),t,e,n,s)}function O0(i,t,e,n,s,r,o){const a=document.createElement("canvas");a.width=512,a.height=128;const l=a.getContext("2d");l.fillStyle="#eff2eb",l.fillRect(0,0,512,128),l.fillStyle="#275088",l.fillRect(0,0,47,128),l.fillStyle="white",l.font="36px sans-serif",l.fillText("S",12,104),l.fillStyle="#172027",l.font="bold 110px monospace",l.textAlign="center",l.fillText(t,275,103);const c=new Un(a);c.colorSpace=Me,sn(i,new qe(e,n),new gn({map:c}),s,r,o)}function Io(i,t,e){const n=[],s=[];e.forEach(([o,a,l,c,h],u)=>{for(const[p,f]of[[-l,a],[-l,a+.11],[-h-.035,c-.04],[-h+.05,c],[0,c+.016],[h-.05,c],[h+.035,c-.04],[l,a+.11],[l,a]])n.push(p,f,o);if(u>0)for(let p=0;p<8;p++){const f=(u-1)*9+p;s.push(f,f+9,f+1,f+1,f+9,f+10)}});for(let o=1;o<8;o++){const a=9*(e.length-1);s.push(0,o,o+1,a,a+o+1,a+o)}const r=new ie;r.setAttribute("position",new zt(n,3)),r.setIndex(s),r.computeVertexNormals(),t.side=2,sn(i,r,t,0,0,0)}function z0(){const i=new ze;sn(i,new Xe(.351,.351,.238,40),Ji,0,0,0).rotation.z=Math.PI/2;for(const t of[-1,1]){for(const e of[-.062,0,.062])t>0&&(ni(i,de,e,0,0,.351,.004).rotation.y=Math.PI/2);ni(i,Ji,t*.101,0,0,.298,.05).rotation.y=Math.PI/2,ni(i,je,t*.127,0,0,.219,.013).rotation.y=Math.PI/2,sn(i,new Xe(.18,.18,.022,24),Cs,t*.119,0,0).rotation.z=Math.PI/2;for(let e=0;e<8;e++){const n=e*Math.PI/4;mt(i,je,t*.138,.117*Math.sin(n),.117*Math.cos(n),.019,.037,.19).rotation.x=-n}ni(i,Qn,t*.13,0,0,.187,.009).rotation.y=Math.PI/2;for(let e=0;e<5;e++){const n=e*Math.PI*.4;sn(i,new Xe(.009,.009,.012,6),de,t*.162,.035*Math.cos(n),.035*Math.sin(n)).rotation.z=Math.PI/2}sn(i,new Xe(.055,.055,.022,20),je,t*.15,0,0).rotation.z=Math.PI/2}return Yo(i),i}class k0{mirrors=[];targets=[];mirrorView=new tn(42,1.98,.12,430);mirrorIndex=0;nextMirror=-1;halos=[];glow=1;front;rear;root=new ze;body=new ze;inside=new ze;wheels=[];wheel=new ze;needles=[];constructor(t){const e=this.body;t.add(this.root),this.root.add(e,this.inside),Io(e,Mn,[[-2.31,.37,.79,.77,.71],[-2.09,.34,.92,.914,.83],[-1.39,.33,.946,.985,.862],[-.71,.295,.953,1.023,.88],[.69,.295,.95,1.057,.88],[1.68,.321,.95,1.076,.86],[2.21,.39,.893,1.05,.81]]);for(const s of[-1,1])mt(e,Mn,0,.456,s*2.15,1.813,.38,.38,.105);mt(e,de,0,.306,0,1.846,.17,4.52,.066),mt(e,Mn,0,.701,2.185,1.769,.521,.183,.076),mt(e,de,0,.332,2.269,1.722,.174,.196,.064),mt(e,je,0,.404,2.365,1.51,.026,.014),Io(e,Mi,[[-1.018,.92,.835,1.029,.79],[-.26,.92,.86,1.502,.69],[.36,.94,.864,1.543,.693],[1.811,.975,.836,1.503,.689],[2.182,.964,.841,1.083,.758]]),Io(e,Mn,[[-.36,1.402,.729,1.524,.632],[-.12,1.421,.753,1.563,.67],[.52,1.431,.754,1.587,.68],[1.41,1.425,.75,1.571,.69],[1.923,1.39,.729,1.544,.655]]);for(const s of[-1,1])mt(e,Qn,s*.603,1.578,.781,.013,.012,1.67,.005),mt(e,de,s*.57,.563,2.32,.33,.041,.045,.02),mt(e,Qn,s*.57,.568,2.342,.28,.012,.008);mt(e,Mn,0,.989,2.202,1.68,.13,.143,.044),mt(e,de,0,.934,2.285,1.613,.06,.02,.008),mt(e,Qn,0,.797,2.288,.53,.024,.016),mt(e,de,0,.482,2.349,1.25,.04,.027,.01),mt(e,de,0,1.47,2.047,1.39,.064,.061,.023),mt(e,Mn,0,1.51,1.923,1.53,.115,.305,.037),mt(e,ys,0,1.497,2.081,.72,.034,.021);const n=mt(e,d0(Mi),0,1.279,2.025,1.475,.546,.034,.016);n.rotation.x=-.722,mt(e,de,0,1.067,2.194,1.6,.059,.038),this.rear=f0(n),this.front=u0(this.root),mt(e,je,0,.933,2.298,1.612,.011,.009),mt(e,de,0,.688,2.279,.565,.163,.028,.021),O0(e,"ERIK 01",.51,.125,0,.692,2.297),ni(e,je,0,.849,2.286,.044,.008),mt(e,je,0,.849,2.286,.115,.012,.008),mt(e,de,0,.602,-2.337,.92,.305,.081,.035);for(let s=-6;s<=6;s++)mt(e,je,s*.065,.607,-2.387,.016,.23,.015);for(const s of[-1,1]){mt(e,Lo,.658*s,.714,-2.307,.415,.114,.046,.017),mt(e,de,.911*s,.426,0,.074,.211,2.02,.022),mt(e,je,.936*s,.347,0,.043,.035,1.985),mt(e,ys,s*.702,.882,2.272,.355,.143,.047,.024),mt(e,ys,s*.817,1.042,2.212,.112,.38,.065,.028).rotation.x=-.31,mt(e,Vl,s*.695,.919,2.298,.313,.018,.009),mt(e,Vl,s*.84,.883,2.297,.021,.082,.009),mt(e,Lo,s*.702,.859,2.299,.175,.017,.01),mt(e,de,s*.7,.799,2.276,.34,.018,.027);const r=new yh(new fc({map:N0,color:16723988,depthWrite:!1,transparent:!0,blending:2}));r.position.set(s*.704,.9,2.344),this.halos.push(r),e.add(r);const o=r.clone();o.material=r.material.clone(),o.material.color.setHex(16773072),o.position.set(s*.67,.716,-2.36),this.halos.push(o),e.add(o),mt(e,ys,s*.704,.461,2.34,.235,.034,.018),mt(e,de,s*.63,.292,2.356,.186,.067,.039,.018),mt(e,je,s*.683,1.608,.794,.046,.049,1.992,.018);for(const l of[-.08,1.64])mt(e,de,s*.682,1.57,l,.071,.074,.179);const a=mt(e,Mn,s*.76,1.267,-.634,.096,.083,.948,.018);a.rotation.x=-.553,mt(e,Mn,s*.762,1.269,2.005,.148,.11,.646,.028).rotation.x=.855;for(const l of[.34,1.41])mt(e,de,s*.8,1.263,l,.05,.534,.104).rotation.z=s*.278;mt(e,je,s*.865,1.057,.61,.039,.026,2.865);for(const l of[.16,1.198])mt(e,je,.923*s,.943,l,.032,.042,.192,.013);mt(e,de,s*.932,1.069,-.63,.196,.052,.095,.023),mt(e,Mn,s*1.028,1.119,-.63,.209,.128,.139,.043),mt(e,Mi,s*1.038,1.12,-.555,.162,.09,.013,.01)}for(let s=0;s<4;s++){const r=s%2?1:-1,o=s<2?-Sn:Sn,a=z0();a.position.set(r*Rn,xi,o),this.wheels.push(a),this.root.add(a),sn(e,new Ns(.381,.033,6,36,Math.PI),de,r*.934,.352,o).rotation.y=Math.PI/2}this.dashboard(),Yo(e),Yo(this.inside)}dashboard(){const t=this.inside;mt(t,Mn,0,.849,-1.62,1.79,.088,1.447,.042).rotation.x=-.11,mt(t,Ji,0,.91,-1.031,1.77,.066,.19,.018),mt(t,Qn,0,.825,-.303,1.69,.019,.036,.008);for(const r of[-1,1]){mt(t,de,r*.905,.78,-.127,.106,.284,1.51,.036),mt(t,Qn,r*.864,.879,-.147,.01,.025,1.23);const o=new ze;o.position.set(r*1.041,1.056,-.65),o.rotation.set(-.19,r<0?.42:-.71,0,"YXZ"),t.add(o),mt(o,de,0,0,0,.255,.147,.084,.024);const a=new Tn({vertexColors:!0});this.mirrors.push(a),mt(o,Mi,0,0,.042,.229,.122,.008,.004);const l=new qe(.219,.111,1,5),c=new Ot,h=[];for(const u of[5470611,8560298,11977148,8360328,5662308,4280149]){c.setHex(u);for(let p=0;p<2;p++)h.push(c.r,c.g,c.b)}l.setAttribute("color",new zt(h,3)),sn(o,l,a,0,0,.047),mt(t,de,r*.93,1.002,-.646,.231,.059,.084,.013),mt(t,Cs,r*.857,.917,-.654,.084,.235,.164,.022).rotation.z=-r*.13,mt(t,Cs,r*.831,.938,-.674,.071,.188,.384,.016),mt(t,de,r*.853,.904,-.547,.102,.136,.62,.045),mt(t,Ji,r*.89,.902,-.37,.078,.05,.97,.018)}for(const r of[-.796,.465,.619]){mt(t,Ji,r,.817,-.29,.127,.098,.037,.014);for(let o=0;o<6;o++)mt(t,Qn,r,.778+o*.014,-.265,.107,.005,.006)}mt(t,Cs,0,.744,-.675,1.91,.384,.74,.089),mt(t,de,-.38,1.027,-.659,.578,.236,.386,.069);for(const r of[-1,1]){mt(t,Cs,r*.862,1.32,-.57,.087,.074,1.32,.024).rotation.x=-.63;const o=-.38+.112*r,a=new ze;a.position.set(o,1.038,-.454),t.add(a),sn(a,new sa(.088,48),U0(r>0),0,0,-.002),ni(a,je,0,0,0,.089,.004);for(let c=0;c<=30;c++){const h=(c-15)*.154;mt(a,Lo,.078*Math.sin(h),.078*Math.cos(h),.005,.002,c%5===0?.014:.006,.002).rotation.z=-h}const l=new ze;a.add(l),this.needles.push(l),mt(l,B0,0,.034,.011,.003,.069,.003)}t.add(this.wheel),this.wheel.position.set(-.38,.794,-.295),ni(this.wheel,Ji,0,0,0,.188,.018),mt(this.wheel,de,0,0,0,.356,.049,.036,.014),mt(this.wheel,de,0,-.02,0,.159,.128,.071,.031),ni(this.wheel,je,0,0,.037,.023,.003),mt(t,Qn,.193,.837,-.318,.291,.199,.04,.019),mt(t,de,.193,.837,-.31,.273,.189,.044,.015),mt(t,Mi,.193,.837,-.286,.253,.164,.015);const e=document.createElement("canvas");e.width=384,e.height=248;const n=e.getContext("2d");n.fillStyle="#152a30",n.fillRect(0,0,384,248),n.fillStyle="#a5d6be",n.font="bold 28px sans-serif",n.fillText("ERIK",28,55),n.fillStyle="#c1dada",n.font="18px sans-serif",n.fillText("ON THE ROAD",28,85),n.beginPath(),n.moveTo(0,214),n.lineTo(133,124),n.lineTo(192,174),n.lineTo(252,103),n.lineTo(384,194),n.lineTo(384,248),n.lineTo(0,248),n.fillStyle="#376359",n.fill(),n.fillStyle="#ffcb7a",n.beginPath(),n.arc(309,69,32,0,Math.PI*2),n.fill();const s=new Un(e);s.colorSpace=Me,sn(t,new qe(.244,.15),new Tn({map:s,toneMapped:!1}),.193,.837,-.273)}reflect(t,e,n,s){const r=[0,0,192,288,448][s];if(this.targets.length&&(!this.inside.visible||r!==this.targets[0].width)&&(this.targets.forEach(l=>l.dispose()),this.targets=[],this.nextMirror=-1,this.mirrors.forEach(l=>{l.map=null,l.vertexColors=!0,l.needsUpdate=!0})),!r||!this.inside.visible||n<this.nextMirror)return;const o=!this.targets.length;if(o)for(const l of this.mirrors){const c=new Vn(r,r/2);c.texture.repeat.x=-1,c.texture.offset.x=1,l.map=c.texture,l.vertexColors=!1,l.needsUpdate=!0,this.targets.push(c)}this.nextMirror=n+1/[1,1,16,24,40][s];const a=t.shadowMap.autoUpdate;try{this.root.visible=!1,t.shadowMap.autoUpdate=!1;for(let l=0;l<(o?2:1);l++){const c=this.mirrorIndex++%2,h=c*2-1,u=this.mirrorView;u.position.set(h,1.04,-.6).applyQuaternion(this.root.quaternion).add(this.root.position),u.rotation.set(-.101,this.root.rotation.y+Math.PI+h*.22,0,"YXZ"),t.setRenderTarget(this.targets[c]),t.render(e,u)}}finally{t.setRenderTarget(null),this.root.visible=!0,t.shadowMap.autoUpdate=a}}update(t,e,n,s){this.root.position.set(t.x-e,t.y,t.z-n),this.root.rotation.set(t.pitch,-t.heading,t.roll,"YXZ"),this.inside.visible=s,this.body.visible=!s,this.wheel.rotation.z=-t.steer*11,this.needles[0].rotation.z=2.31-t.rpm/6e3*4.62,this.needles[1].rotation.z=2.31-Math.abs(t.speed)*3.6/180*4.62,ys.emissiveIntensity=t.braking?1.95:.225,this.halos.forEach((r,o)=>{const a=t.braking&&o%2===0?1:.42;r.visible=this.glow>0,r.scale.set(.74+a*.38,.41+a*.35,1),r.material.opacity=a*(this.glow===2?.62:.35)}),this.wheels.forEach((r,o)=>{r.visible=!s,r.position.y=t.wheels[o],r.rotation.set(-t.travel/xi,o<2?-t.wheelAngle:0,0,"YXZ")})}}const Hl=[{sun:[-.653,.201,-.763],key:16765589,strength:4.15,zenith:16774109,bounce:10525336,fill:1.26,haze:15128509,exposure:1.01},{sun:[-.59,.94,-.35],key:16773074,strength:2.86,zenith:14282239,bounce:12101520,fill:1.39,haze:12770545,exposure:.91},{sun:[-.62,.76,-.77],key:16770750,strength:2.73,zenith:14215935,bounce:10266027,fill:1.51,haze:12833243,exposure:.98}];function G0(){const i=new Uint8Array(65536);for(let e=0;e<i.length;e++)i[e]=Ft(e,7)*255;const t=new Qo(i,256,256,1028);return t.wrapS=t.wrapT=1e3,t.magFilter=t.minFilter=1006,t.needsUpdate=!0,t}const Wl=da+`
uniform float clock,warm,rain,flash,drops,bow;
uniform sampler2D grain;
uniform vec3 sun;
varying vec3 wp;
float n(vec2 p){return texture2D(grain,p/256.).r;}
float fbm(vec2 p){
  mat2 m=mat2(1.59,1.21,-1.21,1.59);
  return .49*n(p)+.255*n(m*p)+.14*n(m*m*p)+.078*n(m*m*m*p)+.037*n(m*m*m*m*p);
}
vec3 sky(vec3 d){
  float y=max(.001,d.y);
  float nearSun=max(dot(sun,d),0.);
  vec3 horizon=mix(vec3(.755,.90,1.04),vec3(1.19,.84,.51),warm);
  vec3 air=cloudsAt(d);
  vec2 p=d.xz/(y+.04)*1.62+vec2(clock*.013,6.1);
  float cover=fbm(p);
  float mask=rain*smoothstep(.31,.67,cover);
  vec3 sunlight=mix(vec3(1.,.929,.76),vec3(1.,.601,.242),warm);
  air=mix(air*.85,vec3(.36,.456,.58),mask*.65);
  air=mix(horizon*.78,air,smoothstep(.0,.075,y));
  air+=sunlight*(.083*pow(nearSun,6.)+.61*pow(nearSun,86.));
  air+=vec3(.23,.22,.21)*smoothstep(.48,.89,cover)*smoothstep(.05,.4,y);
  vec3 cloud=air*.68;
  #ifdef LAKE
  // Integrate the bright disk over the small waves within a pixel.
  float disk=.94*pow(nearSun,315.)*(1.-mask*.87);
  #else
  float disk=(2.8*pow(nearSun,1170.)+14.*smoothstep(.999883,.999967,nearSun))*(1.-mask*.87);
  #endif
  vec3 lit=mix(air,cloud,mask)+disk*sunlight*(1.-smoothstep(.35,.86,rain));
  vec3 storm=vec3(.16,.202,.263)*(.42+cover*.91+.35*exp(-y*6.));
  float arc=(dot(d,sun)+.74)*34.;
  vec3 spectrum=max(vec3(0.),1.-abs(vec3(arc)-vec3(.34,0.,-.34))*2.);
  return mix(lit,storm,rain*rain*.96)+flash*vec3(.65,.74,1.)+bow*spectrum*.19*smoothstep(.02,.12,d.y);

}
`,Xl=`
varying vec3 wp;
void main(){
  vec4 p=modelMatrix*vec4(position,1.0);wp=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,ql=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function V0(i){const t=new U,e={...ti,sun:{value:t},clock:{value:0},grain:{value:G0()},offset:{value:new Lt},flash:{value:0},drops:{value:0},bow:{value:0},frozen:{value:0},warm:{value:1},rain:{value:0},hasLakeMap:{value:0},lakeMap:{value:null}},n=new Qt(new Wr(2900,40,20),new on({uniforms:e,vertexShader:Xl,side:1,depthWrite:!1,fragmentShader:Wl+`
    void main(){
      vec3 d=normalize(wp-cameraPosition);
      vec3 col=sky(d);
      vec2 p=normalize(d.xz+.0001);
      float a=fbm(p*9.+42.)*.078+fbm(p*53.)*.016-.029;
      float b=fbm(p*14.+24.)*.056+fbm(p*98.)*.013-.023;
      float edge=fbm(p*480.)*.009;
      vec3 ridge=mix(vec3(.38,.516,.64),vec3(.54,.51,.464),warm);
      col=mix(col,ridge,1.-smoothstep(a-.002,a,d.y));
      col=mix(col,ridge*vec3(.64,.74,.72),1.-smoothstep(b+edge-.002,b+edge,d.y));
      gl_FragColor=vec4(col,1.);
    `+ql})),s=new Qt(new qe(4300,4300),new on({uniforms:e,vertexShader:Xl,transparent:!0,depthWrite:!0,defines:{LAKE:1},fragmentShader:Wl+`
    uniform vec2 offset;
    uniform samplerCube lakeMap;
    uniform float frozen,hasLakeMap;
    // Continuous slopes instead of sharp changes between noise texels.
    // Fade each band before its wavelength falls below a screen pixel.
    vec2 ripple(vec2 uv,float footprint){
      vec2 f=fract(uv);
      vec2 q=floor(uv)+f*f*(3.-2.*f)+.5;
      return (vec2(n(q),n(q+vec2(73.,29.)))-.5)*(1.-smoothstep(.18,1.1,footprint));
    }
    void main(){
      vec2 p=wp.xz+offset;
      float span=max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
      float dist=length(wp-cameraPosition);
      vec3 d=normalize(wp-cameraPosition);
      vec2 wind=mat2(.8,.6,-.6,.8)*p;
      vec2 roll=ripple(wind*vec2(.055,.20)+clock*vec2(.023,.12),span*.15);
      vec2 swell=ripple(wind*vec2(.38,.93)+clock*vec2(.075,.26),span*.93);
      vec2 wave=ripple(wind*vec2(1.48,3.8)+clock*vec2(-.18,.61)+swell*.8,span*3.8);
      vec2 crossWave=ripple(p*vec2(6.7,3.5)-clock*vec2(.87,.41),span*6.7);
      vec2 tilt=roll*.032+swell*vec2(.033,.052)+wave*vec2(.045,.078)+crossWave*(.036+.021*rain);
      vec2 capillary=ripple(wind*vec2(4.7,12.5)+wave*1.7+clock*vec2(.53,1.26),span*9.);
      tilt+=capillary*vec2(.024,.043);
      // At grazing angles a pixel covers many metres of water. Represent
      // residual wave groups in angular space, below the pixel frequency.
      vec2 bands=ripple(vec2(dot(d.xz,vec2(52.,-87.)),d.y*294.)+
        roll*1.2+clock*vec2(.12,.37),294.*length(fwidth(d)));
      tilt+=bands*.044*smoothstep(.03,.52,span);
      if(drops>.01&&span<.13){
        vec2 cell=p*2.9;
        vec2 local=fract(cell)-.5;
        float age=fract(clock*1.9+n(floor(cell)));
        float ring=length(local)-.42*age;
        tilt+=drops*local*.53*exp(-560.*ring*ring)*(1.-age)*(1.-smoothstep(.03,.13,span));
      }
      vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
      vec3 r=reflect(d,N);
      r.y=sqrt(r.y*r.y+.00012);
      r=normalize(r);
      vec3 reflection=sky(r);
      if(hasLakeMap>.5){
        float lod=.85+.65*smoothstep(.03,2.,span);
        reflection=mix(reflection,textureLod(lakeMap,r,lod).rgb,.66*(1.-smoothstep(.035,.31,r.y)));
      }
      float fresnel=.058+.61*pow(1.-clamp(-dot(d,N),0.,1.),4.);
      float haze=smoothstep(230.,1450.,dist);
      float opacity=mix(.19,1.,smoothstep(9.,68.,dist));
      float alpha=mix(fresnel,1.,opacity);
      vec3 lakeColor=mix(vec3(.012,.062,.059),reflection,fresnel/alpha);
      lakeColor=mix(lakeColor,vec3(.45,.62,.7)*(.83+.29*fbm(p*.08)),frozen);
      alpha=mix(alpha,1.,frozen);
      gl_FragColor=vec4(mix(lakeColor,vec3(.61,.71,.76),haze),alpha);
    `+ql}));s.material.polygonOffset=!0,s.material.polygonOffsetFactor=.35,s.material.polygonOffsetUnits=1,s.rotation.x=-Math.PI/2,s.renderOrder=-1,n.renderOrder=4,i.add(n,s);const r=new gc,o=new Ih;r.castShadow=!0,r.shadow.bias=-19e-5,r.shadow.normalBias=.036,i.add(r,r.target,o);let a=.00258;const l=new Ot(9017768),c=i.fog=new Jo(12836071);function h(f,g){const _=Hl[g.light],m=o0[g.shadows];t.fromArray(_.sun).normalize(),ti.sunDir.value.copy(t),ti.evening.value=+(g.light===0),ti.rainy.value=+(g.light===2),e.warm.value=+(g.light===0),e.rain.value=+(g.light===2),r.color.setHex(_.key),r.intensity=_.strength,o.color.setHex(_.zenith),o.groundColor.setHex(_.bounce),o.intensity=_.fill,f.toneMappingExposure=_.exposure,c.color.setHex(_.haze),c.density=a=[.0039,.00258,.00194,.00152,.00124][g.distance]*(g.light===2?1.12:1),f.shadowMap.enabled=m>0,(r.shadow.mapSize.x!==m||!m)&&(r.shadow.map?.dispose(),r.shadow.map=null,r.shadow.mapSize.set(m||1024,m||1024));const d=[40,44,61,89][g.shadows];Object.assign(r.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:348}),r.shadow.camera.updateProjectionMatrix()}function u(f,g,_,m,d,x){const M=Hl[x.light];ti.rainy.value=e.rain.value=d.cloud,e.flash.value=d.flash,e.drops.value=x.particles>=2?d.fall*(1-d.snow):0,e.bow.value=d.wet*Math.max(0,1-d.cloud*2)*Math.max(0,1-d.fall*12),r.intensity=M.strength*(1-d.cloud)**1.65,o.intensity=M.fill+d.cloud*.32+d.flash*2.5,c.color.setHex(M.haze).lerp(l,d.cloud*.89),c.color.addScalar(d.flash*.27);const v=Ee(f.position.x+_,f.position.z+m),E=Tl("snow",v.u,v.v);e.frozen.value=E,c.density=a*(1+.58*Tl("marsh",v.u,v.v)+.21*E)+d.haze*.006,ti.elapsed.value=g,e.clock.value=g,e.offset.value.set(_,m),n.position.copy(f.position),s.position.set(f.position.x,0,f.position.z);const w=2*r.shadow.camera.right/r.shadow.mapSize.x,R=new U(t.z,0,-t.x).normalize(),C=new U().crossVectors(t,R),y=r.target.position.copy(f.position);y.x+=_,y.z+=m;for(const b of[R,C]){const D=y.dot(b);y.addScaledVector(b,Math.round(D/w)*w-D)}y.x-=_,y.z-=m,r.position.copy(y).addScaledVector(t,173)}function p(f){e.lakeMap.value=f,e.hasLakeMap.value=f?1:0}return{apply:h,tick:u,sun:t,lake:s,reflect:p,cover:()=>e.rain.value}}function H0(i,t,e){const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,512);r.addColorStop(0,"#427ab4"),r.addColorStop(.33,"#89b7df"),r.addColorStop(.486,e?"#ffebc4":"#eaf6ff"),r.addColorStop(.503,"#a6b0a1"),r.addColorStop(.62,"#585a43"),r.addColorStop(1,"#34393b"),s.fillStyle=r,s.fillRect(0,0,1024,512);const o=512+Math.atan2(i.z,i.x)*512/Math.PI,a=256-Math.asin(i.y)*512/Math.PI,l=s.createRadialGradient(o,a,1,o,a,114);if(l.addColorStop(0,"#fffde0"),l.addColorStop(1,"#fff6d100"),s.fillStyle=l,s.fillRect(0,0,1024,255),t)for(let h=0;h<1024;h++){const u=12+29*(.5+.5*Math.sin(h*.074))*Ft(h>>2,16)+Ft(h,8)*8;s.fillStyle="#283e32",s.fillRect(h,256-u,1,u+19)}const c=new Un(n);return c.colorSpace=Me,c.mapping=303,c}class W0{constructor(t,e){this.scene=t,this.sky=e}baked;capture;probe;last=new U(1/0,0,0);cover=0;next=0;key="";release(){this.key="",this.sky.reflect(null),this.scene.environment=null,this.baked?.dispose(),this.capture?.dispose(),this.probe=void 0,this.capture=void 0,this.baked=void 0,this.last.x=1/0,this.next=0}apply(t){const e=t.light+":"+t.reflection;e!==this.key&&(this.release(),this.key=e,this.baked=H0(this.sky.sun,t.reflection>=2,t.light===0),this.scene.environment=this.baked,this.scene.environmentIntensity=t.reflection===0?.34:.69,t.reflection>=3&&(this.capture=new hc(t.reflection===4?256:128,{type:1009,generateMipmaps:!0,minFilter:1008}),this.probe=new lc(.35,3650,this.capture)))}tick(t,e,n,s,r){if(!this.probe||!this.capture||r<this.next)return;const o=new U(n,0,s),a=this.sky.cover();if(this.last.distanceTo(o)<14&&Math.abs(a-this.cover)<.18)return;this.cover=a,this.last.copy(o),this.next=r+1.2;const l=t.shadowMap.autoUpdate,c=this.scene.environment;try{t.shadowMap.autoUpdate=!1,this.scene.environment=this.baked,e.visible=!1,this.sky.lake.visible=!1,this.probe.position.copy(e.position).y+=1.38,this.probe.update(t,this.scene),this.sky.reflect(this.capture.texture),this.scene.environment=this.capture.texture}catch(h){this.scene.environment=c,this.probe=void 0,console.warn(h)}finally{e.visible=!0,this.sky.lake.visible=!0,t.shadowMap.autoUpdate=l}}}class X0{target;scene=new uc;view=new oa(-1,1,1,-1,0,1);u={rgb:{value:null},depths:{value:null},sunUV:{value:new Lt},size:{value:new Lt},clips:{value:new Lt},strength:{value:0},level:{value:0}};constructor(){const t=new on({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 at;
        uniform sampler2D rgb,depths;
        uniform vec2 sunUV,size,clips;
        uniform float strength,level;
        float z(vec2 p){
          float v=texture2D(depths,p).x;
          return clips.x*clips.y/(clips.y-v*(clips.y-clips.x));
        }
        float neighbour(float center,vec2 offset,float r){
          float l=(center-z(at+offset))/r;
          float h=(center-z(at-offset))/r;
          // Falloff rejects depth jumps at the silhouette of the car.
          return smoothstep(.02,.38,(h+l)*.5)*(1.-smoothstep(.59,1.5,max(abs(h),abs(l))));
        }
        void main(){
          vec3 col=texture2D(rgb,at).rgb;
          float d=z(at);
          if(d>.32&&d<95.){
            float radius=clamp(.042*d,.105,.76);
            vec2 delta=clamp(size.y*.68*radius/d,2.,35.)/size;
            float ao=0.;
            vec2 dir=vec2(1.,0.);
            float taps=level<1.5?3.:level<2.5?5.:8.;
            for(int i=0;i<8;i++){
              if(float(i)>=taps)break;
              ao+=neighbour(d,dir*delta*(.37+.63*float(i)/taps),radius);
              dir=mat2(-.737,.676,-.676,-.737)*dir;
            }
            col*=1.-.52*ao/taps;
          }
          if(level>=2.&&strength>.01){
            vec2 beam=sunUV-at;
            float f=length(beam*vec2(size.x/size.y,1.));
            if(f<.53){
              float rays=0.;
              float taps=level>2.?16.:9.;
              for(int i=1;i<=16;i++){
                if(float(i)>taps)break;
                vec2 p=at+beam*(float(i)/taps)*.86;
                rays+=smoothstep(185.,730.,z(p));
              }
              col+=vec3(.195,.137,.067)*strength*(rays/taps)*pow(1.-f/.53,2.)*smoothstep(1.8,12.,d);
            }
          }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.scene.add(new Qt(new qe(2,2),t))}release(){this.target?.dispose(),this.target=void 0,this.u.rgb.value=null,this.u.depths.value=null}draw(t,e,n,s,r,o=1){if(!r||!t.extensions.has("EXT_color_buffer_float")){this.target&&this.release(),t.render(e,n);return}const{width:a,height:l}=t.domElement,c=r===3&&a*l<=84e5?Math.min(2,t.capabilities.maxSamples):0;(!this.target||this.target.samples!==c)&&(this.target?.dispose(),this.target=new Vn(a,l,{type:1016,depthTexture:new ia(a,l),samples:c}));const h=this.target;h.setSize(a,l),t.setRenderTarget(h),t.render(e,n),t.setRenderTarget(null);const u=s.clone().multiplyScalar(1100).add(n.position).project(n);this.u.rgb.value=h.texture,this.u.depths.value=h.depthTexture,this.u.level.value=r,this.u.size.value.set(a,l),this.u.clips.value.set(n.near,n.far),this.u.sunUV.value.set(u.x*.5+.5,u.y*.5+.5),this.u.strength.value=u.z>1?0:o*Math.min(1,Math.max(0,1-Math.max(0,Math.abs(u.x)-.87,Math.abs(u.y)-.87)*6)),t.render(this.scene,this.view)}}class q0{cursor=0;count=144;x=NaN;z=NaN;mark=new be;mesh;born=new Pr(new Float32Array(this.count).fill(-100),1);time={value:0};constructor(t){const e=new qe(.21,.49).rotateX(-Math.PI/2);e.setAttribute("born",this.born);const n=new Tn({color:3154712,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});n.onBeforeCompile=s=>{s.uniforms.clock=this.time,s.vertexShader=`attribute float born;uniform float clock;varying float life;
`+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        life=1.-smoothstep(3.,11.,clock-born);
      `),s.fragmentShader=`varying float life;
`+s.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=life;
#include <opaque_fragment>`)},this.mesh=new Dr(e,n,this.count),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}clear(){this.born.array.fill(-100),this.born.needsUpdate=!0,this.x=NaN}update(t,e,n,s,r){if(t.airborne){this.x=NaN;return}const o=Math.hypot(t.x-this.x,t.z-this.z);if(this.mesh.position.set(-s,0,-r),this.time.value=n,this.mesh.visible=e>0,o>10&&this.clear(),!(o<.42)){if(e&&o<=10&&(t.kind==="grass"||t.kind==="gravel")){const a=Math.sin(t.heading),l=Math.cos(t.heading),c=Math.ceil(o/.46);for(let h=1;h<=c;h++)for(const u of[-.85,.85]){const p=this.x+(t.x-this.x)*h/c+u*l-1.36*a,f=this.z+(t.z-this.z)*h/c+u*a+1.36*l,{h:g,kind:_}=ei(p,f);_===t.kind&&(this.mark.position.set(p,g+(_==="grass"?.034:.13),f),this.mark.rotation.set(t.pitch,-t.heading,t.roll,"YXZ"),this.mark.updateMatrix(),this.mesh.setMatrixAt(this.cursor,this.mark.matrix),this.born.setX(this.cursor,n),this.cursor=(this.cursor+1)%this.count)}this.born.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0}this.x=t.x,this.z=t.z}}}const Uo=256;class Y0{cursor=0;serial=0;remainder=0;lastX=NaN;lastZ=NaN;pos=new Ae(new Float32Array(Uo*3),3).setUsage(35048);velocity=new Ae(new Float32Array(Uo*3),3).setUsage(35048);info=new Ae(new Float32Array(Uo*4),4).setUsage(35048);uniforms={wetness:{value:0},time:{value:0},pixels:{value:500},cameraXZ:{value:new Lt},tail:{value:0}};points;constructor(t){const e=new ie;e.setAttribute("position",this.pos),e.setAttribute("velocity",this.velocity),e.setAttribute("info",this.info),this.info.array.fill(-100);const n=new on({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 velocity;
        attribute vec4 info;
        uniform float time,pixels,tail,wetness;
        uniform vec2 cameraXZ;
        varying vec4 tint;
        void main(){
          float t=time-info.x, a=t/max(.01,info.y);
          if(a<0.||a>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;tint=vec4(0.);return;}
          vec3 point=position-vec3(cameraXZ.x,0.,cameraXZ.y)+velocity*t;
          float water=1.-step(.5,abs(info.z-1.));
          float leaf=step(1.5,info.z);
          point.y-=(.15+water*1.52+leaf*2.7)*t*t;
          vec4 eye=modelViewMatrix*vec4(point,1.);
          gl_Position=projectionMatrix*eye;
          float size=mix(.22+a*.88,.028+.056*a,leaf)*info.w;
          // Keep the earth-coloured dry dust low and soft, separate from wheel spray.
          float dust=1.-max(water,leaf);
          size*=1.-.27*dust;
          gl_PointSize=clamp(pixels*size/max(.1,-eye.z),1.,186.);
          vec3 color=mix(vec3(.64,.39,.18),vec3(.76,.843,.91),water);
          color=mix(color,vec3(.53,.44,.056),leaf)+vec3(.39,.01,0.)*tail*(1.-a);
          tint=vec4(color,mix(1.-.38*dust,wetness,water)*(.17+leaf*.68)*(1.-a)*smoothstep(0.,.11,a));
        }`,fragmentShader:`
        varying vec4 tint;
        void main(){
          vec2 uv=gl_PointCoord*2.-1.;
          float v=max(0.,1.-dot(uv,uv));
          gl_FragColor=vec4(tint.rgb,tint.a*v*v);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.points=new Ch(e,n),this.points.frustumCulled=!1,t.add(this.points)}clear(){this.info.array.fill(-100),this.info.needsUpdate=!0,this.remainder=0,this.lastX=NaN,this.lastZ=NaN}update(t,e,n,s,r,o,a,l){const c=[0,56,128,256][e],h=c===0||Math.hypot(t.x-this.lastX,t.z-this.lastZ)>10;if(this.lastX=t.x,this.lastZ=t.z,h&&this.points.visible&&(this.info.array.fill(-100),this.info.needsUpdate=!0),this.points.visible=!h,h)return;this.points.geometry.setDrawRange(0,c),this.uniforms.wetness.value=n,this.uniforms.time.value=r,this.uniforms.pixels.value=l,this.uniforms.cameraXZ.value.set(o,a),this.uniforms.tail.value=t.braking?1:0;const u=Math.abs(t.speed);if(t.airborne||!n&&t.kind==="road"||u<1.6||s<=0)return;const p=(n?Math.sqrt(n):t.kind==="gravel"?1.32:1)*jt((u-1.6)/13)*[0,34,65,125][e];if(this.remainder+=s*p,this.remainder<1)return;const f=Math.sin(t.heading),g=Math.cos(t.heading),_=t.speed<0?-1:1;for(;this.remainder>=1;){this.remainder--;const m=this.serial++,d=this.cursor++%c,x=m%2?1:-1,M=Ft(m,87),v=Ft(m,13),E=t.kind==="grass"&&v<.52,w=x*(.81+.16*M),R=_*(1.67+v*.36),C=x*(M+.18),y=_*(v+.3);this.pos.setXYZ(d,t.x+g*w-f*R,t.y+.22,t.z+f*w+g*R),this.velocity.setXYZ(d,g*C-f*y,E?1.69+M:n?.61+M:.45+.28*M,f*C+g*y),this.info.setXYZW(d,r,E?.54:n?.55:.82+M*.49,E?2:n?1:0,.51+v*.72)}this.pos.needsUpdate=this.velocity.needsUpdate=this.info.needsUpdate=!0}}class j0 extends ze{anchor=new U(NaN,0,0);parentWorld=new se;updateMatrixWorld(){this.parent&&this.position.equals(this.anchor)&&this.parent.matrixWorld.equals(this.parentWorld)||(super.updateMatrixWorld(!0),this.parent&&(this.parentWorld.copy(this.parent.matrixWorld),this.anchor.copy(this.position)))}}const Z0=new gn({vertexColors:!0,side:2});class K0{constructor(t,e,n,s=2,r){if(this.u=t,this.v=e,this.blocks=n,this.rails=s,!(s<3||!r))for(const o of[...r.props,...r.sites??[]]){if(!["home","church","barn","station","shop","square","stop","parking","layby","view"].includes(o.k))continue;const a=Ee(o.x,o.z);Math.abs(a.u-t)<45&&this.entrances.push(a.v)}}vertices=[];colors=[];entrances=[];quad(t,e,n,s,r){this.vertices.push(...t,...e,...n,...t,...n,...s);const o=new Ot(r);for(let a=0;a<6;a++)this.colors.push(o.r,o.g,o.b)}segment(t,e,n,s,r,o,a,l){if(l)return!1;if(o&&vi(e,n+1)){const _=[[-s,0],[-s,3.8],[-s*.74,5.1],[0,5.85],[s*.74,5.1],[s,3.8],[s,0]],m=!vi(e,n-1)||!vi(e,n+3);for(let d=1;d<_.length;d++){const[x,M]=_[d-1],[v,E]=_[d],w=t(n,x,M),R=t(n+2,x,M),C=t(n+2,v,E),y=t(n,v,E);if(this.quad(w,R,C,y,m?12038821:n%12===0?8617844:5592917),m){const b=vi(e,n-1)?n+2:n;this.quad(t(b,x,M),t(b,v,E),t(b,v*1.35,E*1.3),t(b,x*1.35,M*1.3),11249047)}}for(const d of[-1,1]){const x=d*s;this.blocks.push(Pc(t(n,x,r),t(n+2,x,r),this.u,this.v,4.7));const M=E=>{const w=Math.round((E-144)/960)*960+144;return 1-Math.pow(Math.abs(E-w)/56,2)},v=(E,w)=>{const R=[9,7,-.5][w]+M(E)*[17,12,0][w];return t(E,d*[0,s*1.65,22][w],R)};for(let E=0;E<2;E++)this.quad(v(n,E),v(n+2,E),v(n+2,E+1),v(n,E+1),Ft(n,E)>.5?7828584:6908254);if(m){const E=vi(e,n-1)?n+2:n;this.quad(t(E,0,7.605),t(E,x,6.63),v(E,1),v(E,0),6841949),this.quad(t(E,x*1.35,0),t(E,x*1.35,5),v(E,1),v(E,2),6841949)}n%8===0&&this.quad(t(n,x*.99,1),t(n+.26,x*.99,1),t(n+.26,x*.99,1.3),t(n,x*.99,1.3),16764786)}return!1}const h=o?e:n,u=o?n:e;if(a){const _=t(n,-s,r-.43),m=t(n,s,r-.43);if(this.quad(_,m,t(n+2,s,r-.43),t(n+2,-s,r-.43),6908262),n%16===0){const d=Math.min(-2,Ge(h,u)-1),x=[[-s*.64,0],[s*.64,0],[s*.64,1],[-s*.64,1]].map(([M,v])=>t(n+v,M,r-.4));for(let M=0;M<4;M++){const v=x[M],E=x[(M+1)%4];this.quad(v,E,[E[0],d,E[2]],[v[0],d,v[2]],7894894)}}return this.rails>0}if(this.rails<2)return!1;const p=Ln(h,u),f=Math.abs(n-320*Math.round(n/320)),g=p==="pass"||p==="fjord"||p==="canyon";return g&&f>55?!0:this.rails===2||s===2.55||o&&(this.entrances.some(_=>Math.abs(n+1-_)<6)||g&&e%1280===0&&Math.abs(n+1+320-960*Math.round((n+1+320)/960))<24)?!1:this.rails===4||Ft(e,Math.floor(n/80),o?431:432)<.45}attach(t){if(!this.vertices.length)return;const e=new ie;e.setAttribute("position",new zt(this.vertices,3)),e.setAttribute("color",new zt(this.colors,3)),e.computeVertexNormals();const n=new Qt(e,Z0);n.receiveShadow=n.castShadow=!0,t.add(n)}}function Mr(i,t=0){const e=document.createElement("canvas");e.width=512,e.height=768;const n=e.getContext("2d");let s=0;const r=()=>Ft(s++,t*79+(i?61:97));function o(m,d,x,M,v,E){n.beginPath(),n.moveTo(m,d),n.lineTo(x,M),n.strokeStyle=E,n.lineWidth=v,n.stroke()}for(let m=0;m<18;m++)o(256,768,256,59+m*37,2+m*.74,i?"#4b3826":t?"#665242":"#a9997c");if(i)for(let m=0;m<154;m++){const d=627-m*3.93,x=m%2?1:-1,M=(.39+r()*.61)*(9+Math.pow(d/625,.9)*(t?164:218)),v=M*(r()-.2)*.49,E=M*(.15+.18*r()),w=r()*12;o(256,d,256+x*M,d+v,1.3,"#493928");for(let R=0;R<68;R++){const C=R/68,y=256+x*M*C,b=d+C*v+E*Math.sin(C*2.85)*.5,D=(r()-.13)*x*16,L=(r()-.34)*Math.min(83,(1.28-C)*M*.72),N=9+w+6*r()+7*C-L*.105;o(y,b,y+D,b+L,3.8,"hsl(129,29%,"+N+"%)");for(let F=0;F<7;F++){const V=r();o(y+D*V,b+L*V,y+D*V+(r()-.5)*17,b+L*V+(r()-.65)*17,1.63,"hsl(102,29%,"+(N+10*r())+"%)")}}}else for(let m=0;m<24;m++){const d=m%2?-1:1,x=613-m*17,M=(t?196:153)*(.37+.62*r())*Math.sin(.54+m*.106),v=Math.min(x-133,94+165*r()),E=256+M*d,w=x-v;o(256,x,E,w,3+3*r(),"#62563d");for(let R=0;R<6;R++){const C=.37+.63*r(),y=256+C*M*d,b=x-C*v,D=y+(r()-.42)*62,L=b-r()*48;o(y,b,D,L,1.9,"#51412d");const N=17+33*r(),F=32-b*.024+9*r();for(let V=0;V<8;V++){const G=N*r(),K=r()*6.28,k=D+G*Math.cos(K),tt=L+G*Math.sin(K),$=F+r()*8+(L-tt)*.21;n.fillStyle="hsl("+(t?83:96)+",39%,"+($-8)+"%)",n.beginPath(),n.ellipse(k,tt,11,13,0,0,6.29),n.fill();for(let j=0;j<41;j++){const rt=r()*6.28,J=27*Math.sqrt(r()),lt=J*Math.sin(rt);n.fillStyle="hsl("+(80+24*r())+",42%,"+($-lt*.34+7*r())+"%)",n.beginPath(),n.ellipse(k+J*Math.cos(rt),tt+lt,1.4+r()*4.5,1.8+r()*4.5,rt,0,Math.PI*2),n.fill()}}}}for(let m=0;m<90;m++){const d=m/90,x=2*Math.PI*d,M=256+Math.cos(x)*(i?35:82)*r(),v=68+Math.sin(x)*32*r();if(!i){o(256,210,M,v,.9,"#574428");for(let E=0;E<38;E++){const w=18*r(),R=r()*Math.PI*2;n.fillStyle="hsl("+(82+r()*23)+",39%,"+(31+r()*14)+"%)",n.fillRect(M+Math.cos(R)*w,v+Math.sin(R)*w,3.8,5.4)}}}const a=new Un(e);a.colorSpace=Me,a.anisotropy=4;const l=new gn({map:a,alphaTest:.31,side:2,emissive:593158}),c=i?9.8:t?13.5:11.2,h=i?15.7:t?11.2:14.1,u=[],p=[],f=[],g=[];for(let m=0;m<4;m++){const d=m*Math.PI/4;for(let M=0;M<4;M++){const v=M%2-.5;u.push(c*v*Math.cos(d),M<2?-.68:h,c*v*Math.sin(d)),f.push(M%2,M<2?0:1),g.push(v*1.03*Math.cos(d),.84,v*1.03*Math.sin(d))}const x=m*4;p.push(x,x+1,x+2,x+2,x+1,x+3)}const _=new ie;return _.setAttribute("position",new zt(u,3)),_.setAttribute("normal",new zt(g,3)),_.setAttribute("uv",new zt(f,2)),_.setIndex(p),l.alphaToCoverage=!0,l.onBeforeCompile=m=>{m.uniforms.gust=Ue.gust,m.uniforms.windTime=Ue.windTime,m.vertexShader=`uniform float windTime,gust;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase=instanceMatrix[3].x*.16+windTime*.79+instanceMatrix[3].z*.094;
      transformed.x+=(1.+gust*2.)*uv.y*uv.y*(.093*sin(phase)+.055*sin(phase*.56+windTime*.74));
      transformed.z+=.048*uv.y*uv.y*cos(phase*1.71);
    `),m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      #if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )
        float ice=smoothstep(1.18,1.95,vColor.b);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.87,.94),ice*(.5+.5*smoothstep(.025,.16,diffuseColor.g)));
      #endif
    `),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)},{mat:l,geometry:_}}const Ps={pine:Mr(!0),birch:Mr(!1),spruce:Mr(!0,1),oak:Mr(!1,1)};for(const i of["pine","birch"]){const t=Ps[i],e=t.geometry.clone();e.setIndex([0,1,2,2,1,3,8,9,10,10,9,11]),Ps[i+"Far"]={geometry:e,mat:t.mat}}const Yl=new Map,jl=new qe(3.55,1.08),$0=new Ze(.091,2.24,.091),Zl=new gn({color:10266021}),Sr=new gn({color:8937793}),J0=new Ze(2.16,.11,.44),Q0=new Ze(2.16,.13,.81),Kl=new Ze(.15,.83,.15);function tg(i){let t=Yl.get(i);if(t)return t;const e=document.createElement("canvas");e.width=640,e.height=192;const n=e.getContext("2d"),s=i[0]==="D",r=i[0]==="+"||i[0]==="-";n.fillStyle=r?"#f4edcb":"#17589c",n.fillRect(0,0,640,192),n.strokeStyle=r?"#19202a":"#fffef1",n.lineWidth=8,n.strokeRect(9,9,622,174),n.fillStyle=n.strokeStyle,n.font="bold 80px sans-serif",n.textBaseline="middle",n.fillText(i.slice(1),r?45:131,100,r?550:464),n.lineWidth=16,n.beginPath();const o=i.startsWith("L")?-1:1;s?(n.moveTo(76,143),n.lineTo(76,51),n.moveTo(39,87),n.lineTo(76,51),n.lineTo(113,87)):r?i[0]==="-"&&(n.strokeStyle="#bb301e",n.moveTo(20,172),n.lineTo(620,20)):(n.moveTo(81-39*o,96),n.lineTo(81+32*o,96),n.moveTo(81-3*o,59),n.lineTo(81+32*o,96),n.lineTo(81-3*o,133)),n.stroke();const a=new Un(e);return a.colorSpace=Me,a.anisotropy=8,t=new gn({map:a}),Yl.set(i,t),t}function Fo(i){const t=new ze,e=new Qt(jl,tg(i));e.position.y=2.2,t.add(e);const n=new Qt(jl,Zl);n.position.set(0,2.2,-.01),n.rotation.y=Math.PI,t.add(n);for(const s of[-1,1]){const r=new Qt($0,Zl);r.position.set(s*1.14,.91,-.054),t.add(r)}return t}function eg(){const i=new ze,t=new Qt(Q0,Sr);t.position.y=.79,i.add(t);for(const e of[-1,1]){const n=new Qt(J0,Sr);n.position.set(0,.45,.82*e),i.add(n);for(const s of[-1,1]){const r=new Qt(Kl,Sr);r.position.set(e*.79,.35,s*.47),r.rotation.x=-s*.58,i.add(r);const o=new Qt(Kl,Sr);o.scale.y=2.34,o.rotation.x=1.57,o.position.set(e*.79,.31,0),i.add(o)}}for(const e of i.children)e.castShadow=!0,e.receiveShadow=!0;return i}function ng(i,t){const e=Jt*t.i,n=Jt*t.j;for(const o of t.sites??[])if(o.text){const a=Fo(o.text);a.rotation.y=o.angle,a.position.set(o.x-e,o.y,o.z-n),i.add(a)}if(t.i%2!==0||t.detail===0)return;const s=(o,a,l,c)=>{const h=he(a,l),u=he(a,l+c);o.position.set(h.x-e,ke(a,l),h.z-n),o.rotation.y=Math.atan2(u.x-h.x,u.z-h.z),i.add(o)},r=t.i%4===0?6.75:5.1;if(t.j%3===0)for(const o of[-1,1]){const a=e+o*r,l=n+o*52;if(Ge(a,l)<1.1)continue;const c=la(e+o*640,n);s(Fo("R"+c),a,l,o)}if((t.j-1)%3===0){const o=Oc(e,n),a=e+o*r,l=n+o*39;Ge(a,l)>1&&Ge(e+o*187,n)>.9&&s(Fo("RRastplats"),a,l,o)}}const Oc=(i,t)=>Ft(i,t,52)>.45?1:-1;function ig(i,t,e,n,s){const r=e+s*6;if(Ge(e,n)<.9)return;const o=eg(),a=he(r,n);o.position.set(a.x-t.i*Jt,ke(r,n),a.z-t.j*Jt);const l=he(r+s,n);o.rotation.y=Math.atan2(l.x-a.x,l.z-a.z),i.add(o)}function sg(i){return 2+i*2}function rg(i,t,e,n,s,r){const o=i+e*171+(n?0:71),a=m=>Ft(t,o,7*r+m),l=t+2*a(0),c=ha(i,l,e,n,s),h=Le(l*.14,o),u=Zt(.19,.62,h),p=c+.13+a(1)*ce(1.15,3.55,u),f=Zt(.6,1.8,p)*(1-Zt(2.6,4.2,p)),g=a(2)<.018+.25*Zt(.52,.79,h)*f,_=(.39+.65*a(4))*(.71+.46*u+.32*f);return{at:l,angle:a(5)*Math.PI*2,offset:p,kind:g?"flower":"grass",size:_}}function og(i,t,e,n,s,r){const o=i+e*171+(n?0:71);if(!(r<2||Ft(t,o,215)>=(r-1)*(s?.24:.15)))return{along:.1+.8*Ft(t,o,216),across:.27+.44*Ft(t,o,217),size:.06+.092*Ft(t,o,218),angle:Ft(t,o,219)*Math.PI*2}}function No(i,t){const e=document.createElement("canvas");e.width=384,e.height=192;const n=e.getContext("2d");let s=0;const r=()=>Ft(i?19:t?31:77,s++);for(let f=0;f<174;f++){const g=r()*384,_=(.4+r()*.6)*Math.sin(Math.PI*g/384),m=_*(i?158:134),d=(r()-.5)*(i?42:77),x=188-m;n.fillStyle="hsl("+(i?56+r()*22:64+r()*21)+",43%,"+(23+r()*30)+"%)",n.beginPath(),n.moveTo(g,192),n.quadraticCurveTo(g+d*.2,184-m*.73,g+d,x),n.lineTo(g+1+r()*1.7,192),n.fill(),_>.39&&r()<.11&&(n.strokeStyle=i?"#854c21":t?r()>.42?"#f6e5ad":"#efbb39":"#c6b96c",n.lineWidth=t?6:i?4:2.4,n.beginPath(),n.moveTo(g+d,x+4),n.lineTo(g+d*1.11,x-(t?2:11)),n.stroke())}if(!i){const f=n.createLinearGradient(0,115,0,192);f.addColorStop(0,"rgba(39,44,16,0)"),f.addColorStop(1,"rgba(32,32,12,.57)"),n.globalCompositeOperation="source-atop",n.fillStyle=f,n.fillRect(0,115,384,77),n.globalCompositeOperation="source-over";for(let g=0;g<13;g++){const _=42+r()*300,m=_+r()*54-27,d=188-(90+r()*78)*Math.sin(Math.PI*_/384);n.strokeStyle="#96854c",n.lineWidth=1.6,n.beginPath(),n.moveTo(_,192),n.quadraticCurveTo(_,d+47,m,d),n.stroke(),n.fillStyle=t?"#fff1c8":"#c3ad70";for(let x=0;x<5;x++)n.beginPath(),n.ellipse(m+(x%2?1:-1)*x*1.35,d+x*(t?1.3:3.4),t?3:1.55,3.3,x%2?.65:-.65,0,Math.PI*2),n.fill()}}const o=new Un(e);o.colorSpace=Me;const a=new gn({map:o,alphaTest:.29,side:2,emissive:1119491});a.alphaToCoverage=!0,a.customProgramCacheKey=()=>i?"reed":"verge",a.onBeforeCompile=f=>{f.uniforms.windTime=Ue.windTime;const g=i?"(.044*(1.-smoothstep(14.,55.,length((modelViewMatrix*vec4(plant,1.)).xyz))))":".056";f.vertexShader=`uniform float windTime;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 plant=instanceMatrix[3].xyz;
      float breeze=sin(plant.z*.47+windTime*1.4+plant.x*.73);
      transformed.x+=${g}*uv.y*breeze;
      vNormal=normalize(normalMatrix*vec3(.09*breeze,.87,.17));
    `),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`),i&&(f.vertexShader=`varying float reedY;
`+f.vertexShader.replace("#include <project_vertex>",`
        reedY=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
        #include <project_vertex>
      `),f.fragmentShader=`varying float reedY;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,smoothstep(-.23,.04,reedY));
        #include <opaque_fragment>
      `))};const l=[],c=[],h=[],u=[];for(let f=0;f<2;f++){const g=f*1.57;for(let m=0;m<4;m++){const d=(m%2-.5)*(i?1.46:1.25);l.push(d*Math.cos(g),m<2?-.08:i?1.25:t?.6:.48,d*Math.sin(g)),c.push(m%2,m<2?0:1),u.push(0,1,0)}const _=4*f;h.push(_,_+1,_+2,_+2,_+1,_+3)}const p=new ie;return p.setAttribute("position",new zt(l,3)),p.setAttribute("normal",new zt(u,3)),p.setAttribute("uv",new zt(c,2)),p.setIndex(h),{mat:a,geometry:p}}const ag=D0();function Bo(i){const t=new Hr(1,i===0?1:3);t.deleteAttribute("uv"),t.deleteAttribute("normal");const e=jm(t);t.dispose();const n=e.attributes.position,s=r=>Math.sign(r)*Math.abs(r)**(.72+.09*i);for(let r=0;r<n.count;r++){const o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=.82+.29*Le(i*13+o*1.65+a,l*1.75-a)+.096*Le(o*5,l*5+a),h=s(a)*c*(.33+.083*i)-.06+.078*o-.042*l;n.setXYZ(r,(s(o)*c+.16*a)*.54,h,(s(l)*c-.11*o)*(.86-.085*i))}return e.computeVertexNormals(),{geometry:e,mat:ag}}function lg(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"rgba(24,18,8,.59)"),e.addColorStop(.4,"rgba(24,18,8,.29)"),e.addColorStop(1,"rgba(24,18,8,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new qe(10,10);n.rotateX(-Math.PI/2);const s=new Tn({map:new Un(i),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return{geometry:n,mat:s}}const yr={grass:No(!1,!1),flower:No(!1,!0),reed:No(!0,!1),shade:lg(),rock0:Bo(0),rock1:Bo(1),rock2:Bo(2)};function cg(i,t,e,n){const s=i.vertices;if(!s.some((h,u)=>u%3===1&&h<.55)||!s.some((h,u)=>u%3===1&&h>-.55))return{vertices:s,colors:i.colors,indices:t};const r=Array.from(s),o=Array.from(i.colors);let a=t;for(let h=0;h<2;h++){let u=function(_,m){const d=r[3*_+1],x=r[3*m+1];if(Math.min(d,x)>.55||Math.max(d,x)<-.55)return-1;const M=Math.min(_,m)*g+Math.max(_,m),v=f.get(M);if(v!==void 0)return v;const E=r.length/3;f.set(M,E);for(let w=0;w<3;w++)r.push((r[3*_+w]+r[3*m+w])*.5),o.push((o[3*_+w]+o[3*m+w])*.5);return e.push((e[2*_]+e[2*m])*.5,0),E};const p=[],f=new Map,g=r.length/3;for(let _=0;_<a.length;_+=3){const m=a[_],d=a[_+1],x=a[_+2],M=u(m,d),v=u(d,x),E=u(x,m);M<0&&v<0&&E<0?p.push(m,d,x):M>=0&&v>=0&&E>=0?p.push(m,M,E,M,d,v,v,x,E,M,v,E):M<0&&v<0?p.push(x,E,d,E,m,d):v<0&&E<0?p.push(m,M,x,M,d,x):E<0&&M<0?p.push(d,v,m,v,x,m):M<0?p.push(x,E,v,E,m,d,E,d,v):v<0?p.push(m,M,E,M,d,x,M,x,E):p.push(d,v,M,v,x,m,v,m,M)}a=p}const l=i.i*Jt,c=i.j*Jt;for(let h=0;h<r.length;h+=3){const u=r[h+1];if(Math.abs(u)>=.31)continue;const p=l+r[h],f=c+r[h+2],g=.22*(Le(p*.46,f*.46)-.5)+.095*(Le(p*1.35,f*1.35)-.5);r[h+1]+=g*(1-Zt(.025,.31,Math.abs(u)))}return n>=0&&hg(r,a,l,c,n,i.props),{vertices:new Float32Array(r),colors:new Float32Array(o),indices:a}}function hg(i,t,e,n,s,r){for(let o=0;o<t.length;o+=3){const a=3*t[o],l=3*t[o+1],c=3*t[o+2];if(Math.min(i[a+1],i[l+1],i[c+1])>.55||Math.max(i[a+1],i[l+1],i[c+1])<-.43)continue;const h=M=>Ft(o+e,n,M+571),u=Math.sqrt(h(0)),p=h(1)*u,f=M=>i[a+M]*(1-u)+i[l+M]*(u-p)+i[c+M]*p,g=e+f(0),_=f(1),m=n+f(2);if(_<-.43||_>.55)continue;const d=Le(g*.19+8,m*.19),x=h(2)*Math.PI*2;if(d>.61&&_>-.32&&_<.36)h(3)<.32+.14*s&&r.push({x:g,y:_,z:m,angle:x,s:.52+h(4)*.84,k:"reed"});else if(h(3)<(.17+.064*s)*(.55+Zt(.44,.16,d))){const M=.105+Math.pow(h(4),2.6)*(.58+.62*h(5));if(_<-.19-.31*M||_>.32&&M>.51)continue;r.push({x:g,y:_,z:m,angle:x,s:M,k:M<.32?"rock0":h(6)<.5?"rock1":"rock2"})}}}const ug=L0(),fg=[Gl(!1),Gl(!0)],dg=new gn({vertexColors:!0,side:2}),pg=I0(),$l=new gn({color:11974833}),zc=[];for(let i=0;i<en;i++)for(let t=0;t<en;t++){const e=i*(en+1)+t;zc.push(e,e+en+1,e+1,e+1,e+en+1,e+en+2)}function mg(i,t){const e=new ie,n=[];for(let o=0;o<i.vertices.length;o+=3){const a=De(i.i*Jt+(o/3%(en+1)-en/2)*Jt/en,i.j*Jt+(Math.floor(o/3/(en+1))-en/2)*Jt/en);n.push(a.d-a.width,0)}const s=cg(i,zc,n,t);e.setAttribute("position",new Ae(s.vertices,3)),e.setAttribute("color",new Ae(s.colors,3)),e.setAttribute("uv",new zt(n,2)),e.setIndex(s.indices),e.computeVertexNormals();const r=new Qt(e,ug);return r.receiveShadow=!0,r.renderOrder=2,r}function gg(i,t,e,n,s,r){const o=t.i*Jt,a=t.j*Jt,l=[],c=new K0(o,a,e,r,t);if(n)for(let u=0;u<t.vertices.length;u+=3){const p=t.vertices[u]+o,f=t.vertices[u+1],g=t.vertices[u+2]+a,_=Ft(u,t.i,t.j+34);if(f>1&&_<.033*(s+1)){const{u:m,v:d}=Ee(p,g),x=De(m,d);x.d>x.width+2&&t.props.push({x:p,y:f,z:g,angle:_*47,s:.76+_*3,k:_<.029?"flower":"grass"})}}function h(u,p,f,g,_,m=!1){const d=m?2.55:_?2.75:4.45,x=[],M=[],v=[],E=[];let w=new Map,R=new Map,C=f;const y=(F,V,G)=>{const K=F===C?w:F===C+2?R:void 0;let k=K?.get(V);if(!k){const tt=u?p+V:F,$=u?F:p+V,{x:j,z:rt}=he(tt,$);k=[j-o,ke(tt,$),rt-a],K?.set(V,k)}return[k[0],k[1]+G,k[2]]},b=Ac(u,m),D=u?960:640;for(let F=f;F<g;F+=2){C=F;const V=w;w=R,R=V,R.clear();const G=Math.abs(F+1-Math.round((F+1)/D)*D)<(u?5:6),K=ua(u,p,F,d),k=u&&Math.abs(F+1-320-Math.round((F+1-320)/960)*960)<6,tt=c.segment(y,p,F,d,b,u,K,G||k);for(const $ of[-1,1]){if(K&&F%16===0){const j=y(F+2,$*d,b-.4),rt=y(F,$*d,b-.4),J=Math.max(2,rt[1]+1);l.push(...rt,...j,rt[0],rt[1]-J,rt[2],rt[0],rt[1]-J,rt[2],...j,j[0],j[1]-J,j[2])}if(tt){const j=y(F,$*d,b),rt=y(F+2,$*d,b);n&&e.push(Pc(j,rt,o,a));for(const J of[.48,.87]){const lt=[j[0],j[1]+J,j[2]],vt=[rt[0],rt[1]+J,rt[2]];l.push(...lt,...vt,j[0],lt[1]+.1,j[2],j[0],lt[1]+.1,j[2],...vt,rt[0],vt[1]+.1,rt[2])}if(l.push(...j,...rt,j[0],j[1]-.45,j[2],j[0],j[1]-.45,j[2],...rt,rt[0],rt[1]-.45,rt[2]),F%6===0){const J=y(F+.14,$*d,b);l.push(...j,...J,j[0],j[1]+1,j[2],...J,J[0],J[1]+1,J[2],j[0],j[1]+1,j[2])}}if(!_&&!G&&!K&&F%32===0){const[j,rt,J]=y(F,$*(d+.6),0);t.props.push({x:j+o,y:rt,z:J+a,k:"post",angle:u?0:1.57,s:1})}if(n&&!K&&!G)for(let j=0;j<sg(s);j++){const rt=rg(p,F,$,u,_,j),J=p+$*(d+rt.offset),lt=u?J:rt.at,vt=u?rt.at:J,X=De(lt,vt);if(X.d<X.width+.39)continue;const{x:Z,z:ht}=he(lt,vt);t.props.push({x:Z,y:ke(lt,vt),z:ht,k:rt.kind,angle:rt.angle,s:rt.size})}}if(!K&&!G)for(const $ of[-1,1]){const j=x.length/3;for(const J of[F,F+2])for(const lt of[0,ha(p,J,$,u,_)])x.push(...y(J,$*(d+lt),lt?-.035:b)),M.push(.5+$*(.5+lt/(2*d)),(J-Math.floor(f/120)*120)/12),v.push(0);u===($===1)?E.push(j,j+2,j+1,j+2,j+3,j+1):E.push(j,j+1,j+2,j+2,j+1,j+3);const rt=og(p,F,$,u,_,s);if(rt){const{along:J,across:lt,size:vt,angle:X}=rt,Z=Math.max(0,1-J-lt),ht=Math.max(0,J+lt-1),Ct=Ht=>x[3*j+Ht]*Z+x[3*j+3+Ht]*(lt-ht)+x[3*j+6+Ht]*(J-ht)+x[3*j+9+Ht]*ht,Mt=Ct(0),qt=Ct(1),ve=Ct(2),P=x.length/3;x.push(Mt,qt+.41*vt,ve);for(let Ht=0;Ht<6;Ht++){const kt=X+Ht*Math.PI/3;x.push(Mt+.67*vt*Math.cos(kt),qt-.26*vt,ve+vt*Math.sin(kt)),E.push(P,P+1+(Ht+1)%6,P+1+Ht)}for(let Ht=0;Ht<7;Ht++)M.push(1.09,0),v.push(0)}}for(const $ of[0,1]){const j=$?d:0,rt=$?0:-d,J=x.length/3;for(const lt of[F,F+2])for(const vt of[rt,j])x.push(...y(lt,vt,b+(vt===0?.025:0))),M.push(vt/(2*d)+.5,(lt-Math.floor(f/120)*120)/12),v.push(G?0:1);u?E.push(J,J+2,J+1,J+2,J+3,J+1):E.push(J,J+1,J+2,J+2,J+1,J+3)}}const L=new ie;L.setAttribute("position",new zt(x,3)),L.setAttribute("uv",new zt(M,2)),L.setAttribute("painted",new zt(v,1)),L.setIndex(E),L.computeVertexNormals();const N=new Qt(L,fg[+_]);N.receiveShadow=!0,N.renderOrder=1,i.add(N)}if(t.i%2===0&&h(!0,o,a-160,a+160,t.i%4!==0),t.j%3===0&&h(!1,a,o-160,o+160,t.j%6!==0),(t.j-1)%3===0)for(let u=Math.floor((o-188)/640)*640;u<=o+188;u+=640){const p=Oc(u,a),f=u+p*188,g=Math.max(o-160,Math.min(u,f)),_=Math.min(o+160,Math.max(u,f));if(g<_&&h(!1,a,g,_,!0,!0),f>=o-160&&f<o+160){t.detail!==0&&ig(i,t,f,a,p);const m=f+p*14,d=a+10;t.density!==0&&Ge(m,d)>1&&t.props.push({...he(m,d),y:ke(m,d),angle:0,k:"home",s:.62})}}if(c.attach(i),l.length){const u=new ie;u.setAttribute("position",new zt(l,3)),u.computeVertexNormals(),$l.side=2,i.add(new Qt(u,$l))}}class _g{constructor(t,e,n,s=2){this.d=t,this.close=e,this.plants=n,this.group.add(mg(t,e?n:-1)),gg(this.group,t,this.blocks,e,n,s),e&&(ng(this.group,t),i0(this.group,t,this.blocks));const r={};for(const a of t.props){if((a.k==="grass"||a.k==="flower"||a.k==="pine"||a.k==="birch")&&!Um(a))continue;const l=a.k==="pine"||a.k==="birch";if(a.k==="grass"||a.k==="flower"){const{u,v:p}=Ee(a.x,a.z);if(["snow","desert","canyon"].includes(Ln(u,p)))continue}const c=Ft(Math.floor(a.x),Math.floor(a.z),652);if(l&&c>[.5,.75,.9,.98,1][n])continue;let h=a.k;if(l&&(e?Ft(Math.floor(a.x),Math.ceil(a.z))>.52&&(h=h==="pine"?"spruce":"oak"):h+="Far"),a.k==="home"){const{u,v:p}=Ee(a.x,a.z);h=Am(a,Ln(u,p))}(r[h]??=[]).push(a),!l&&!yr[a.k]&&a.k!=="post"&&this.blocks.push(...qm(a)),e&&(l||a.k==="home"||a.k==="church"||a.k==="barn")&&(r.shade??=[]).push({...a,y:a.y+.12,s:a.s*(l?1.06:2.33)})}const o=new be;for(const[a,l]of Object.entries(r)){const c=new Dr(yr[a]?.geometry??Ps[a]?.geometry??Jm[a],yr[a]?.mat??Ps[a]?.mat??(["home","barn","church","ochre","sage","cream"].includes(a)?pg:dg),l.length),h=a.startsWith("rock");c.castShadow=e&&(!yr[a]||h),c.receiveShadow=e&&a!=="shade",l.forEach((u,p)=>{o.position.set(u.x-t.i*Jt,u.y,u.z-t.j*Jt),o.rotation.y=u.angle,o.scale.setScalar(u.s),Ps[a]&&(o.scale.y*=.82+.4*Ft(u.x|0,u.z|0)),h&&o.scale.set(u.s*(.65+.6*Ft(p,44)),u.s*(.66+.6*Ft(p,45)),u.s),o.updateMatrix(),c.setMatrixAt(p,o.matrix);const f=.76+.31*Ft(p,t.i,t.j),g=new Ot(f,f,f*.965);if(["birch","pine","oak","spruce","birchFar","pineFar"].includes(a)){const{u:_,v:m}=Ee(u.x,u.z);Ln(_,m)==="snow"&&g.setRGB(1.9,1.62,3.8),la(_,m)==="Höstskogen"&&g.setRGB(2.51,.49+Ft(p,44)*.59,.18)}if(h){const _=Ft(p,t.i,93)-.5;g.setRGB(f*(1+.34*_),f,f*(.97-.35*_))}else if(a==="grass"||a==="flower"){const _=Zt(.27,.75,Le(u.x*.095,u.z*.095));g.setRGB(f*(.78+.48*_),f*(.86+.13*_),f*(.87-.16*_))}c.setColorAt(p,g)}),this.group.add(c)}}group=new j0;blocks=[];dispose(){this.group.removeFromParent();for(const t of this.group.children)t instanceof Dr?t.dispose():(t instanceof Qt||t instanceof na)&&t.geometry.dispose()}}const mn=new uc,bn=new k0(mn),Gr=V0(mn),pa=new W0(mn,Gr),kc=new q0(mn),Gc=new X0,Vc=new Y0(mn);async function jo(i){await Fc(i.textures)}function Zo(i,t){bn.glow=t.glow,C0(t),Gr.apply(i,t),pa.apply(t),Fc(t.textures)}function vg(i){bn.reflect(i,mn,0,0),Gc.release(),pa.release(),mn.traverse(t=>{t instanceof gc&&(t.shadow.map?.dispose(),t.shadow.map=null)}),kc.clear(),Vc.clear()}function Hc(i,t,e,n,s,r,o,a,l){Ue.originXZ.value.set(s,r),Ue.windTime.value=o,Ue.vehicleXZ.value.set(e.x,e.z),Ue.vehicleDir.value.set(Math.sin(e.heading),-Math.cos(e.heading)),Ue.braking.value=+e.braking,Ue.wet.value=l.wet,Ue.gust.value=l.wind,Ue.rainHits.value=n.particles>=2?l.rain*(1-l.snow):0,Ue.beads.value=n.particles>=2?l.wet:0,Gr.tick(t,o,s,r,l,n),mn.environmentIntensity=(n.reflection===0?.34:.69)*(1-.48*l.cloud),Ue.contact.value=0,pa.tick(i,bn.root,e.x,e.z,o),kc.update(e,n.particles,o,s,r),Vc.update(e,n.particles,l.wet,a,o,s,r,i.domElement.height),bn.reflect(i,mn,o,n.reflection),Ue.contact.value=+bn.body.visible,Gc.draw(i,mn,t,Gr.sun,n.post,1-l.cloud)}const xg=Object.freeze(Object.defineProperty({__proto__:null,Chunk:_g,apply:Zo,draw:Hc,park:vg,prepare:jo,scene:mn,vehicle:bn},Symbol.toStringTag,{value:"Module"}));function Jl(i,t){return Math.abs(i)>=Jt*.25?Math.sign(i):Math.abs(i)>Jt*.18&&Math.sign(i)===t?t:0}const Ds=1.5;function Mg(i,t,e,n,s){const r=Bm(i,t,e);if(!n&&!s)return r;for(let o=Math.min(n,0)-1;o<=Math.max(n,0)+1;o++)for(let a=Math.min(s,0)-1;a<=Math.max(s,0)+1;a++)(Math.abs(o)>1||Math.abs(a)>1)&&r.set(i+o+","+(t+a),Ds);return new Map([...r].sort((o,a)=>o[1]-a[1]))}function Sg(i,t){if(!t.size)return!1;for(const[e,n]of i){if(n>=Ds)break;if(!t.get(e)?.close)return!1}return!0}function yg(i){return new Worker("/scene/assets/worker-B1sGSNps.js",{type:"module",name:i?.name})}class bg{constructor(t,e=[],n=2,s=2,r=2){this.layer=t,this.worker.postMessage({landscapes:e,density:n,detail:s}),this.worker.onmessage=({data:o})=>{const a=o.i+","+o.j,l=this.waiting.get(a);if(l!==void 0){const c=new this.layer.Chunk(o,l<=Ds,this.plants,r),h=this.chunks.get(a);if(h){const u=new Set(h.blocks);this.nearby=this.nearby.filter(p=>!u.has(p)),h.dispose()}this.chunks.set(a,c),c.group.position.set(o.i*Jt-this.ox,0,o.j*Jt-this.oz),this.layer.scene.add(c.group),c.close&&this.nearby.push(...c.blocks),this.waiting.delete(a)}this.busy=!1,this.next()},this.worker.onerror=()=>{throw Error("Kunde inte skapa landskapet. Ladda om sidan.")}}worker=new yg;chunks=new Map;waiting=new Map;dx=0;dz=0;current="";busy=!1;ox=0;oz=0;radius=4;plants=1;nearby=[];use(t){if(t!==this.layer){for(const e of this.chunks.values())e.dispose();this.chunks.clear(),this.waiting.clear(),this.nearby=[],this.current="",this.layer=t}}get ready(){return Sg(this.waiting,this.chunks)}next(){!this.busy&&this.waiting.size&&(this.busy=!0,this.worker.postMessage(this.waiting.keys().next().value.split(",").map(Number)))}local=[];prior;count=0;cx=1/0;cz=1/0;refresh(t,e){this.prior===this.nearby&&this.count===this.nearby.length&&Math.abs(t-this.cx)<24&&Math.abs(e-this.cz)<24||(this.prior=this.nearby,this.count=this.nearby.length,this.cx=t,this.cz=e,this.local=this.nearby.filter(n=>Math.abs(t-n.x)<44&&Math.abs(e-n.z)<44))}blocked=(t,e,n)=>(this.refresh(t.x,t.z),Ym(this.local,t,e,n));overlaps(t,e,n){return this.refresh(t,n),this.local.some(s=>Ul(s,t,e,n,0))}cameraHit(t,e,n){this.refresh(t,n);const{u:s,v:r}=Ee(t,n),o=Math.round(s/1280)*1280;return Math.abs(s-o)<5&&vi(o,r)&&e-ke(s,r)>4.4?!0:this.local.some(a=>Ul(a,t,e,n,.45))}update(t,e){const{u:n,v:s}=Ee(t,e),r=Fr(n),o=Fr(s);this.dx=Jl(n-r*Jt,this.dx),this.dz=Jl(s-o*Jt,this.dz);const a=[r,o,this.dx,this.dz,this.radius,this.plants].join(",");if(this.current!==a){this.current=a,this.ox=r*Jt,this.oz=o*Jt,this.nearby=[],this.waiting=Mg(r,o,this.radius,this.dx,this.dz);for(const[l,c]of this.chunks){const h=this.waiting.get(l);h===void 0?(c.dispose(),this.chunks.delete(l)):(c.close===h<=Ds&&c.plants===this.plants&&this.waiting.delete(l),c.group.position.set(c.d.i*Jt-this.ox,0,c.d.j*Jt-this.oz),c.close&&h<=Ds&&this.nearby.push(...c.blocks))}this.next()}}}const Eg={weather:"auto",pace:1,excluded:[],manualPeriod:1.33,lightning:1,weatherGrip:!1,wipers:"auto",weatherVolume:48,wiperVolume:34},Jn={clear:[0,0,0,0,.1],broken:[.38,0,0,.02,.22],cloud:[.78,0,0,.08,.28],drizzle:[.76,.18,0,.14,.24],rain:[.9,.55,0,.21,.38],heavy:[.99,.92,0,.4,.68],storm:[1,1,0,.47,1],fog:[.55,0,0,.78,.08],snow:[.72,.44,1,.28,.24],blizzard:[.94,.97,1,.65,.95],after:[.24,0,0,.06,.17]};function Tg(i,t){return(i==="desert"||i==="canyon")&&(t*=.83),["fjord","coast","isles"].includes(i)&&(t=.14+.86*t),i==="marsh"&&t<.12?"fog":t<.35?"clear":t<.65?"broken":t<.8?"cloud":t>=.97?"fog":i==="snow"||i==="tundra"&&t>.88?t>.95?"blizzard":"snow":t<.88?"drizzle":t<.95?"rain":t<.962?"heavy":"storm"}class Ql{phase=0;wait=0;moving=!1;duration=1;get position(){return .5-.5*Math.cos(this.phase*Math.PI*2)}step(t,e){this.wait-=t,!this.moving&&e&&(this.wait<=0||e<2)&&(this.moving=!0,this.duration=Math.min(1.33,e)),this.moving&&(this.phase+=t/this.duration,this.phase>=1&&(this.phase=0,this.moving=!1,this.wait=Math.max(0,e-this.duration)))}}class Oo{mode="clear";remaining=270;wet=0;seed=Math.floor(Math.random()*1e8);cloud=0;fall=0;snow=0;haze=0;wind=0;windBase=0;time=0;exposure=1;flash=0;strike=0;thunder=0;distance=0;rumble=0;boltAge=10;nextBolt=5;manual=!1;front=new Ql;rear=new Ql;last;biome="";rate=1/55;constructor(t){if(t&&typeof t.mode=="string"&&Object.hasOwn(Jn,t.mode)&&Number.isFinite(t.seed)&&Number.isFinite(t.wet)&&Number.isFinite(t.remaining)){this.mode=t.mode,this.remaining=jt(t.remaining,0,720),this.seed=t.seed,this.wet=Jn[this.mode][1]?jt(t.wet):0;const e=t.transition,n=Array.isArray(e)&&e.length===5&&e.every(s=>Number.isFinite(s)&&s>=0&&s<=1);[this.cloud,this.fall,this.snow,this.haze,this.windBase]=n?e:Jn[this.mode],Jn[this.mode][1]||(this.fall=0)}}save(){return{mode:this.mode,remaining:this.remaining,seed:this.seed,wet:this.wet,transition:[this.cloud,this.fall,this.snow,this.haze,this.windBase]}}get rain(){return this.fall*this.exposure}get grip(){return 1-this.wet*(.17+.12*this.snow)}step(t,e,n,s){const{u:r,v:o}=Ee(n,s),a=Math.round(r/640)*640,l=Ln(r,o);this.time+=t;const c=t*e.pace,h=this.last!==e.weather,u=Math.abs(r-a)<5&&vi(a,o);this.exposure+=jt((u?0:1)-this.exposure,-t*4,t*4),e.weather!=="auto"?(this.mode=e.weather,this.rate=1/3):((h&&this.last!==void 0||this.mode==="after")&&(this.remaining=0),this.remaining-=c,this.remaining<=0&&(this.mode=Tg(l,Ft(++this.seed,75)),this.remaining=240+480*Ft(this.seed,19),this.rate=1/(30+60*Ft(this.seed,8))),this.biome!==l&&Jn[this.mode][1]&&(l==="snow"||l==="tundra"?this.mode=["heavy","blizzard","storm"].includes(this.mode)?"blizzard":"snow":l==="desert"||l==="canyon"?this.mode="broken":(this.mode==="snow"||this.mode==="blizzard")&&(this.mode="rain")),e.excluded.includes(this.mode)&&(this.mode==="storm"&&!e.excluded.includes("rain")?this.mode="rain":this.mode==="blizzard"&&!e.excluded.includes("snow")?this.mode="snow":this.mode="clear")),this.biome=l,h&&e.weather!=="auto"&&this.last===void 0&&([this.cloud,this.fall,this.snow,this.haze,this.windBase]=Jn[this.mode]),this.last===void 0&&!Jn[this.mode][1]&&(this.wet=this.fall=0),h&&this.last!==void 0&&this.mode==="after"&&this.wet===0&&(this.wet=1),this.last=e.weather;const[p,f,g,_,m]=Jn[this.mode],d=this.rate*(e.weather==="auto"?c:t),x=(E,w,R=1)=>E+jt(w-E,-d*R,d*R);this.cloud=x(this.cloud,p),this.fall=x(this.fall,f&&this.cloud<.44&&this.fall===0?0:f,1.25),this.snow=x(this.snow,g,2),this.haze=x(this.haze,_),this.windBase=x(this.windBase,m),this.wind=this.windBase*(1+.25*Math.sin(this.time*.73)+.16*Math.sin(this.time*1.67)),this.wet=jt(this.wet+(this.fall>0?t*this.fall/19:-t/30)),this.wet<1e-10&&(this.wet=0);const M=e.wipers==="manual"?this.manual?e.manualPeriod:0:this.rain<.025?0:this.rain<.32?4:this.rain<.74?1.33:.86;e.wipers==="auto"&&(this.manual=!1),this.front.step(t,M),this.rear.step(t,M?M*2.6:0),this.boltAge+=t,this.mode==="storm"&&this.fall>.6?(this.nextBolt-=t)<=0&&(this.strike++,this.boltAge=0,this.distance=420+Ft(this.seed,this.strike)*1800,this.nextBolt=10+Ft(this.strike,64)*23):this.nextBolt=4,this.flash=(e.lightning===2?1:e.lightning===1?.22:0)*Math.exp(-this.boltAge*7)*this.exposure;const v=this.distance/343;this.strike&&this.boltAge>=v&&this.boltAge-t<v&&this.thunder++,this.rumble=this.strike&&this.boltAge>=v?Math.exp(-(this.boltAge-v)*.76)*(1-this.distance/3400):0}}class wg{geom=new Nh;u={phase:{value:new U},velocity:{value:new U},snow:{value:0},time:{value:0}};particles;bolt=new na(new ie,new ea({transparent:!0,depthWrite:!1,fog:!1}));strike=-1;drift=new U;last=0;constructor(){const t=new qe;this.geom.index=t.index,this.geom.setAttribute("position",t.attributes.position);const e=new Float32Array(12e3*3);for(let s=0;s<e.length;s++)e[s]=Ft(s,384);this.geom.setAttribute("seed",new Pr(e,3));const n=new on({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,vertexShader:`
      attribute vec3 seed;
      uniform vec3 phase,velocity;
      uniform float snow,time;
      varying vec2 uvDrop;
      varying float opacity;
      void main(){
        vec3 span=vec3(31.,14.,31.);
        vec3 p=mod(seed*span-phase,span)-span*.5;
        p.x+=snow*sin(time*1.6+seed.z*90.)*.48;
        float d=length(p);
        vec3 dir=mat3(viewMatrix)*velocity;
        vec2 axis=normalize(dir.xy+vec2(.0001));
        vec3 eye=mat3(viewMatrix)*p;
        float width=mix(.013,.053,snow)*(.64+seed.y);
        float size=max(width,-eye.z*.0036);
        float len=mix(min(.59,(.014*length(dir.xy)+.045)*(.66+seed.z*.65)),size,snow);
        eye.xy+=axis*position.y*len+vec2(axis.y,-axis.x)*position.x*size;
        gl_Position=projectionMatrix*vec4(eye,1.);
        uvDrop=position.xy*2.;
        opacity=(width/size)*smoothstep(1.7,3.8,d)*(1.-smoothstep(10.,15.,d))*(.16+seed.x*.28+.42*snow);
      }`,fragmentShader:`
      varying vec2 uvDrop;
      varying float opacity;
      uniform float snow;
      void main(){
        float fade=1.-smoothstep(.15,1.,dot(uvDrop,uvDrop));
        gl_FragColor=vec4(mix(vec3(.64,.76,.88),vec3(.99),snow),fade*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.particles=new Qt(this.geom,n),this.particles.frustumCulled=!1,this.particles.renderOrder=5,this.bolt.frustumCulled=!1,this.bolt.renderOrder=4}update(t,e,n,s,r,o,a){this.particles.parent!==t&&t.add(this.particles,this.bolt),this.particles.visible=n.rain>.01;const l=Math.min(.12,n.time-this.last);if(this.last=n.time,this.particles.visible){this.geom.instanceCount=Math.floor([2350,5500,8900,12e3][r]*n.rain);const c=this.u,h=s.speed;c.snow.value=n.snow,c.time.value=n.time;const u=c.velocity.value.set(n.wind*5,-13+11.4*n.snow,n.wind*1.1);this.drift.addScaledVector(u,l),u.x-=Math.sin(s.heading)*h,u.z+=Math.cos(s.heading)*h,c.phase.value.copy(e.position).sub(this.drift),c.phase.value.x+=o,c.phase.value.z+=a}if(this.bolt.visible=n.flash>.018,!!this.bolt.visible){if(this.strike!==n.strike){this.strike=n.strike;const c=[];let h=0;for(let u=0;u<24;u++){const p=h+(Ft(u,n.strike)-.5)*15,f=115-u*5;c.push(h,f,0,p,f-5,0),u%5===1&&c.push(h,f,0,h+12,f-8,0,h+12,f-8,0,h+9,f-14,0),h=p}this.bolt.geometry.dispose(),this.bolt.geometry=new ie,this.bolt.geometry.setAttribute("position",new zt(c,3)),this.bolt.position.set(0,0,-305).applyQuaternion(e.quaternion),this.bolt.position.y=0,this.bolt.position.add(e.position),this.bolt.quaternion.copy(e.quaternion)}this.bolt.material.opacity=Math.min(1,n.flash*2.7),this.bolt.material.color.setRGB(3,3.5,5)}}}function Ag(i){const{v:t}=Ee(i.x,i.z),e=4.5+.32*i.speed;let n=e,s=0,r=0;for(let l=0;l<3;l++){const c=he(1.78,t-n),h=c.x-i.x,u=c.z-i.z;s=h*Math.cos(i.heading)+u*Math.sin(i.heading),r=Math.hypot(h,u),n*=e/Math.max(r,.1)}const a=Math.atan(2*2.72*s/Math.max(1,r*r))/.59*(1+.002*i.speed**2);return{steer:jt(a,-1,1),gas:1,brake:0}}const wr={light:[0,25e4,{shadows:0}],mobile:[1,54e4,{distance:0,shadows:0}],balanced:[2,92e4,{distance:1,post:0,particles:1,reflection:1,shadows:1}],high:[2,24e5,{}],ultra:[4,4e6,{}]},br=Object.keys(wr),bs=Nr.map(([i])=>i);async function Rg(i,t,e,n){const s=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,r=i.getContext("webgl2",{alpha:!1,antialias:!s});if(!r)throw new Error("WebGL 2 unavailable");const o=r.getExtension("WEBGL_debug_renderer_info"),a=r.getParameter(o?o.UNMASKED_RENDERER_WEBGL:r.RENDERER),l=c0(a),c=new Sm({canvas:i,context:r});c.shadowMap.type=2,c.toneMapping=4,c.toneMappingExposure=.92,yl([]);const h=new Xm;h.choose(2),h.limit=32;const u=new tn(54,1,.38,3800),p={...Eg,pace:12,lightning:0},f=new wg;let g=new Oo;g.remaining=180;let _=h.heading,m=h.pitch,d=!1,x=!0,M=!0,v=0,E=0,w=0,R,C,y=0,b,D,L,N,F="country",V="road",G=0,K,k=0,tt=0,$=0,j=0,rt=0,J=!1,lt=0,vt=0,X=30;const Z=l?"light":s?"mobile":"high";function ht(Rt){b=l?"light":Rt;const[A,S,O]=wr[b];if(D=s?Math.min(12e5,S):S,L=h0(l0(A,O),l),M=!0,N){const Y=jo(L);Zo(c,L),N.radius=Ol[L.distance],N.plants=L.plants,Y.then(Pt).catch(Ht)}}function Ct(){K=t.quality,ht(K==="auto"?Z:K),$=j=rt=vt=0,lt=E+3,X=30,t.resetQuality=!1}Ct(),await jo(L),Zo(c,L);function Mt(Rt){if(N){N.worker.terminate();for(const S of N.chunks.values())S.dispose()}yl(Rt),N=new bg(xg,Rt),N.radius=Ol[L.distance],N.plants=L.plants,N.worker.addEventListener("error",Ht);const A=N;N.worker.addEventListener("message",()=>{t.paused&&A===N&&!N.waiting.size&&Pt()})}function qt(Rt){h.place(Tc(Rt)),h.pedalLock=!1,h.speed=h.limit/3.6,_=h.heading,m=h.pitch,F=Rt,G=w=0,M=!0}Mt([]),qt("country");function ve(Rt,A){const S=bs.includes(Rt),O=bs.includes(V);if((S||O)&&Mt(S?[Rt]:[]),S||A||O){const Y=S?Rt:A?bs[(bs.indexOf(F)+1)%bs.length]:F;i.parentElement.classList.add("changing"),J=!0,qt(Y)}V=Rt,G=0}function P(){if((K!==t.quality||t.resetQuality)&&Ct(),t.restartRun){const Rt=g.time;g=new Oo,g.time=Rt,g.wet=1,t.restartRun=!1,t.advance=!0}if(p.weather!==t.weather&&(p.weather=t.weather,t.paused)){const Rt=g.time;g=new Oo,g.time=Rt,g.remaining=180,g.step(0,p,h.x,h.z),p.weather==="after"&&(g.wet=1)}(V!==t.area||t.advance)&&(ve(t.area,t.advance),t.advance=!1)}function Ht(Rt){d||(d=!0,cancelAnimationFrame(y),i.parentElement.classList.remove("changing"),N.worker.terminate(),n(Rt))}i.addEventListener("webglcontextlost",()=>Ht(new Error("WebGL context lost"))),new ResizeObserver(Pt).observe(i),document.addEventListener("visibilitychange",Pt);function Pt(){M=!0,v=k=tt=$=j=0,gt()}function gt(){!d&&!y&&!document.hidden&&(y=requestAnimationFrame(Te))}function ue(Rt){const{ox:A,oz:S}=N,O=t.camera===2,Y=t.camera===1,et=R/C;bn.update(h,A,S,O);const q=bn.root.position;_+=(h.heading-_)*(1-Math.exp(-Rt*5.8)),m+=(h.pitch-m)*(1-Math.exp(-Rt*12));const{x:At,y:at}=t.framing();if(u.near=O?.09:.38,u.fov=O?64:54,u.setViewOffset(R,C,(.5-At)*R,-at*C,R,C),O)u.position.set(-.38,1.34,.35).applyQuaternion(bn.root.quaternion).add(q),u.rotation.set(m*.76-.105,-h.heading,h.roll*.36,"YXZ");else{const nt=_+(Y?.34:0),dt=Math.sin(nt),It=Math.cos(nt),bt=(Y?11:8.1)+Math.max(0,.95/et-1)*3.25,ut=(Y?4.45:2.8)-Math.sin(m)*bt*.76;u.position.set(-bt*dt,ut,bt*It).add(q);const Gt=u.position;Gt.y=Math.max(Gt.y,ei(Gt.x+A,Gt.z+S).h+.86),u.lookAt(q.x+5.45*dt,q.y+1.075+Math.sin(m)*3.7,q.z-5.45*It)}Qm(E),bn.front(g,h.speed,L.particles),bn.rear(g,h.speed,L.particles),f.update(mn,u,g,h,L.particles,A,S),Hc(c,u,h,L,A,S,E,Rt,g);const{u:yt,v:Tt}=Ee(h.x,h.z);F=Ln(yt,Tt),e({area:F,weather:g.mode,profile:b,fps:rt,location:la(yt,Tt),distance:h.travel,speed:Math.round(h.speed*3.6)})}function St(Rt){if(!k){k=Rt,tt=0;return}if(tt++,Rt-k<2e3)return;const A=tt*1e3/(Rt-k);if(rt=Math.round(A),k=Rt,tt=0,K!=="auto"||E<lt)return;$=A<28.5?$+1:0,j=A>=29.5?j+1:0;const S=br.indexOf(b);if($>=2||A<20){if(S>0)ht(br[S-1]);else if(D>15e4)D=Math.max(15e4,D*.8),M=!0;else return;vt=E+X,X=Math.min(240,X*2)}else if(j>=4&&E>=vt)if(S===0&&D<wr.light[1])D=Math.min(wr.light[1],D*1.25),M=!0;else if(!l&&S<br.indexOf(s?"high":"ultra"))ht(br[S+1]);else return;else return;lt=E+2,$=j=rt=0}let Vt=0;function Te(Rt){if(y=0,!(d||document.hidden))try{if(!M&&Rt<Vt-1)return gt();Vt=M||Rt-Vt>34?Rt+1e3/30:Vt+1e3/30;const A=v?Math.min((Rt-v)/1e3,.12):0;if(v=Rt,P(),V==="tour"&&G>=45&&!t.paused&&ve("tour",!0),N.update(h.x,h.z),!N.ready)return k=v=0,gt();if(M){R=Math.max(1,i.clientWidth),C=Math.max(1,i.clientHeight);const O=Math.min(devicePixelRatio,2,Math.sqrt(D/(R*C)));c.setSize(Math.round(R*O),Math.round(C*O),!1),M=!1}const S=t.paused||x||J?0:A;for(w+=S;w>=fn;){const O=g.mode,Y=g.remaining;g.step(fn,p,h.x,h.z),p.weather==="auto"&&g.remaining>Y&&(g.remaining=O===g.mode?0:Math.min(g.remaining,420)),h.step(Ag(h),N.blocked),w-=fn}E+=S,G+=S,!t.paused&&!J&&St(Rt),ue(S),J&&(i.parentElement.classList.remove("changing"),J=!1),x=!1,t.paused||gt()}catch(A){Ht(A)}}return gt(),Pt}export{Rg as drive};
