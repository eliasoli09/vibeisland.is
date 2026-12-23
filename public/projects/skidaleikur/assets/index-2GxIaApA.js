(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="172",pd=0,Oc=1,md=2,Vu=1,Gu=2,ci=3,Hn=0,tn=1,un=2,mi=0,ws=1,Zi=2,Bc=3,Hc=4,Wu=5,qi=100,gd=101,vd=102,xd=103,_d=104,yd=200,Xu=201,Md=202,bd=203,sl=204,Po=205,Sd=206,wd=207,Td=208,Ad=209,Ed=210,Rd=211,Cd=212,Ld=213,Pd=214,rl=0,ol=1,al=2,Ls=3,ll=4,cl=5,hl=6,ul=7,qu=0,Dd=1,Id=2,gi=0,Nd=1,Ud=2,zd=3,Fd=4,kd=5,Od=6,Bd=7,Vc="attached",Hd="detached",Yu=300,Ps=301,Ds=302,fl=303,dl=304,Vo=306,$i=1e3,Ei=1001,Do=1002,cn=1003,ju=1004,cr=1005,ln=1006,bo=1007,qn=1008,Kn=1009,Ku=1010,Zu=1011,br=1012,nc=1013,Ji=1014,On=1015,Bn=1016,ic=1017,sc=1018,Is=1020,$u=35902,Ju=1021,Qu=1022,fn=1023,tf=1024,ef=1025,Ts=1026,Ns=1027,Go=1028,rc=1029,nf=1030,oc=1031,ac=1033,So=33776,wo=33777,To=33778,Ao=33779,pl=35840,ml=35841,gl=35842,vl=35843,xl=36196,_l=37492,yl=37496,Ml=37808,bl=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Rl=37815,Cl=37816,Ll=37817,Pl=37818,Dl=37819,Il=37820,Nl=37821,Eo=36492,Ul=36494,zl=36495,sf=36283,Fl=36284,kl=36285,Ol=36286,Sr=2300,wr=2301,ta=2302,Gc=2400,Wc=2401,Xc=2402,Vd=2500,Gd=0,rf=1,Bl=2,Wd=3200,Xd=3201,of=0,qd=1,Ai="",je="srgb",en="srgb-linear",Io="linear",Te="srgb",is=7680,qc=519,Yd=512,jd=513,Kd=514,af=515,Zd=516,$d=517,Jd=518,Qd=519,Hl=35044,As=35048,Yc="300 es",pi=2e3,No=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jc=1234567;const gr=Math.PI/180,Us=180/Math.PI;function An(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[r&255]+Je[r>>8&255]+Je[r>>16&255]+Je[r>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ee(r,t,e){return Math.max(t,Math.min(e,r))}function lc(r,t){return(r%t+t)%t}function tp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function ep(r,t,e){return r!==t?(e-r)/(t-r):0}function vr(r,t,e){return(1-e)*r+e*t}function np(r,t,e,n){return vr(r,t,1-Math.exp(-e*n))}function ip(r,t=1){return t-Math.abs(lc(r,t*2)-t)}function sp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function rp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function op(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ap(r,t){return r+Math.random()*(t-r)}function lp(r){return r*(.5-Math.random())}function cp(r){r!==void 0&&(jc=r);let t=jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hp(r){return r*gr}function up(r){return r*Us}function fp(r){return(r&r-1)===0&&r!==0}function dp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function pp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function mp(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function be(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const lf={DEG2RAD:gr,RAD2DEG:Us,generateUUID:An,clamp:ee,euclideanModulo:lc,mapLinear:tp,inverseLerp:ep,lerp:vr,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:op,randFloat:ap,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:dp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:be,denormalize:Fn};class ${constructor(t=0,e=0){$.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,s,o,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],_=i[4],x=i[7],M=i[2],w=i[5],E=i[8];return s[0]=o*v+a*y+l*M,s[3]=o*g+a*_+l*w,s[6]=o*p+a*x+l*E,s[1]=c*v+h*y+u*M,s[4]=c*g+h*_+u*w,s[7]=c*p+h*x+u*E,s[2]=f*v+d*y+m*M,s[5]=f*g+d*_+m*w,s[8]=f*p+d*x+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Jt;function cf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Tr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gp(){const r=Tr("canvas");return r.style.display="block",r}const Kc={};function _s(r){r in Kc||(Kc[r]=!0,console.warn(r))}function vp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function xp(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _p(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){const r={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?Io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[en]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),r}const fe=yp();function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Es(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ss;class Mp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=Tr("canvas")),ss.width=t.width,ss.height=t.height;const n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bp=0;class hf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(na(i[o].image)):s.push(na(i[o]))}else s=na(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function na(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;class Ve extends Hs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ei,i=Ei,s=ln,o=qn,a=fn,l=Kn,c=Ve.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=An(),this.name="",this.source=new hf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Yu;Ve.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,M=(p+1)/2,w=(h+f)/4,E=(u+v)/4,T=(m+g)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=E/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=T/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=E/s,i=T/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wp extends Hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new hf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends wp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uf extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tp extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const M=Math.sqrt(_),w=Math.atan2(M,p*y);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}const x=a*y;if(l=l*g+f*x,c=c*g+d*x,h=h*g+m*x,u=u*g+v*x,g===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new L,Jc=new xe;class Zn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(s,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Ur.subVectors(this.max,Ys),rs.subVectors(t.a,Ys),os.subVectors(t.b,Ys),as.subVectors(t.c,Ys),_i.subVectors(os,rs),yi.subVectors(as,os),zi.subVectors(rs,as);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-zi.y,zi.x,0];return!sa(e,rs,os,as,Ur)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,rs,os,as,Ur))?!1:(zr.crossVectors(_i,yi),e=[zr.x,zr.y,zr.z],sa(e,rs,os,as,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,Nr=new Zn,rs=new L,os=new L,as=new L,_i=new L,yi=new L,zi=new L,Ys=new L,Ur=new L,zr=new L,Fi=new L;function sa(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Fi.fromArray(r,s);const a=i.x*Math.abs(Fi.x)+i.y*Math.abs(Fi.y)+i.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ap=new Zn,js=new L,ra=new L;class En{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(ra)),this.expandByPoint(js.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new L,oa=new L,Fr=new L,Mi=new L,aa=new L,kr=new L,la=new L;class Wo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oa.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(oa);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=Mi.dot(this.direction),l=-Mi.dot(Fr),c=Mi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(oa).addScaledVector(Fr,f),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){aa.subVectors(e,t),kr.subVectors(n,t),la.crossVectors(aa,kr);let o=this.direction.dot(la),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);const l=a*this.direction.dot(kr.crossVectors(Mi,kr));if(l<0)return null;const c=a*this.direction.dot(aa.cross(Mi));if(c<0||l+c>o)return null;const h=-a*Mi.dot(la);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,v,g){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,v,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),s=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Rp)}lookAt(t,e,n){const i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),bi.crossVectors(n,gn),bi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),bi.crossVectors(n,gn)),bi.normalize(),Or.crossVectors(gn,bi),i[0]=bi.x,i[4]=Or.x,i[8]=gn.x,i[1]=bi.y,i[5]=Or.y,i[9]=gn.y,i[2]=bi.z,i[6]=Or.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],_=n[7],x=n[11],M=n[15],w=i[0],E=i[4],T=i[8],b=i[12],S=i[1],A=i[5],P=i[9],z=i[13],I=i[2],U=i[6],F=i[10],H=i[14],k=i[3],Z=i[7],it=i[11],pt=i[15];return s[0]=o*w+a*S+l*I+c*k,s[4]=o*E+a*A+l*U+c*Z,s[8]=o*T+a*P+l*F+c*it,s[12]=o*b+a*z+l*H+c*pt,s[1]=h*w+u*S+f*I+d*k,s[5]=h*E+u*A+f*U+d*Z,s[9]=h*T+u*P+f*F+d*it,s[13]=h*b+u*z+f*H+d*pt,s[2]=m*w+v*S+g*I+p*k,s[6]=m*E+v*A+g*U+p*Z,s[10]=m*T+v*P+g*F+p*it,s[14]=m*b+v*z+g*H+p*pt,s[3]=y*w+_*S+x*I+M*k,s[7]=y*E+_*A+x*U+M*Z,s[11]=y*T+_*P+x*F+M*it,s[15]=y*b+_*z+x*H+M*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,x=h*v*c-m*u*c+m*a*d-o*v*d-h*a*p+o*u*p,M=m*u*l-h*v*l-m*a*f+o*v*f+h*a*g-o*u*g,w=e*y+n*_+i*x+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=y*E,t[1]=(v*f*s-u*g*s-v*i*d+n*g*d+u*i*p-n*f*p)*E,t[2]=(a*g*s-v*l*s+v*i*c-n*g*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=_*E,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*E,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=x*E,t[9]=(m*u*s-h*v*s-m*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(o*v*s-m*a*s+m*n*c-e*v*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=M*E,t[13]=(h*v*i-m*u*i+m*n*f-e*v*f-h*n*g+e*u*g)*E,t[14]=(m*a*i-o*v*i-m*n*l+e*v*l+o*n*g-e*a*g)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,v=o*h,g=o*u,p=a*u,y=l*c,_=l*h,x=l*u,M=n.x,w=n.y,E=n.z;return i[0]=(1-(v+p))*M,i[1]=(d+x)*M,i[2]=(m-_)*M,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(f+p))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+_)*E,i[9]=(g-y)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ls.set(i[0],i[1],i[2]).length();const o=ls.set(i[4],i[5],i[6]).length(),a=ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);const c=1/s,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=pi){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===pi)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===No)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=pi){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,v;if(a===pi)m=(o+s)*u,v=-2*u;else if(a===No)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ls=new L,Pn=new zt,Ep=new L(0,0,0),Rp=new L(1,1,1),bi=new L,Or=new L,gn=new L,Qc=new zt,th=new xe;class yn{constructor(t=0,e=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cp=0;const eh=new L,cs=new xe,si=new zt,Br=new L,Ks=new L,Lp=new L,Pp=new xe,nh=new L(1,0,0),ih=new L(0,1,0),sh=new L(0,0,1),rh={type:"added"},Dp={type:"removed"},hs={type:"childadded",child:null},ca={type:"childremoved",child:null};class Pe extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new L,e=new yn,n=new xe,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Jt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ks,Br,this.up):si.lookAt(Br,Ks,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),cs.setFromRotationMatrix(si),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new L(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new L,ri=new L,ha=new L,oi=new L,us=new L,fs=new L,oh=new L,ua=new L,fa=new L,da=new L,pa=new pe,ma=new pe,ga=new pe;class kn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Dn.subVectors(i,e),ri.subVectors(n,e),ha.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(ri),l=Dn.dot(ha),c=ri.dot(ri),h=ri.dot(ha),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(pa,s.x),o.addScaledVector(ma,s.y),o.addScaledVector(ga,s.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),ri.subVectors(t,e),Dn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;us.subVectors(i,n),fs.subVectors(s,n),ua.subVectors(t,n);const l=us.dot(ua),c=fs.dot(ua);if(l<=0&&c<=0)return e.copy(n);fa.subVectors(t,i);const h=us.dot(fa),u=fs.dot(fa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(us,o);da.subVectors(t,s);const d=us.dot(da),m=fs.dot(da);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fs,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return oh.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(oh,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function va(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=lc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=va(o,s,t+1/3),this.g=va(o,s,t),this.b=va(o,s,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return fe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(ee(Qe.r*255,0,255))*65536+Math.round(ee(Qe.g*255,0,255))*256+Math.round(ee(Qe.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,i=Qe.g,s=Qe.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=je){fe.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,i=Qe.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Hr);const n=vr(Si.h,Hr.h,e),i=vr(Si.s,Hr.s,e),s=vr(Si.l,Hr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Pt;Pt.NAMES=df;let Ip=0;class jn extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=An(),this.name="",this.type="Material",this.blending=ws,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=Po,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yn extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new L,Vr=new $;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}}class pf extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mf extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Np=0;const Sn=new zt,xa=new Pe,ds=new L,vn=new Zn,Zs=new Zn,Xe=new L;class le extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?mf:pf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,Zs.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,Zs.max),vn.expandByPoint(Xe)):(vn.expandByPoint(Zs.min),vn.expandByPoint(Zs.max))}vn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(t,c),Xe.add(ds)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new L,l[T]=new L;const c=new L,h=new L,u=new L,f=new $,d=new $,m=new $,v=new L,g=new L;function p(T,b,S){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(v),a[b].add(v),a[S].add(v),l[T].add(g),l[b].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){const S=y[T],A=S.start,P=S.count;for(let z=A,I=A+P;z<I;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new L,x=new L,M=new L,w=new L;function E(T){M.fromBufferAttribute(i,T),w.copy(M);const b=a[T];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(w,b);const A=x.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,A)}for(let T=0,b=y.length;T<b;++T){const S=y[T],A=S.start,P=S.count;for(let z=A,I=A+P;z<I;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,s=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new zt,ki=new Wo,Gr=new En,lh=new L,Wr=new L,Xr=new L,qr=new L,_a=new L,Yr=new L,ch=new L,jr=new L;class ve extends Pe{constructor(t=new le,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Yr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(_a.fromBufferAttribute(u,t),o?Yr.addScaledVector(_a,h):Yr.addScaledVector(_a.sub(e),h))}e.add(Yr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),ki.copy(t.ray).recast(t.near),!(Gr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Gr,lh)===null||ki.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ah.copy(s).invert(),ki.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,M=_;x<M;x+=3){const w=a.getX(x),E=a.getX(x+1),T=a.getX(x+2);i=Kr(this,p,t,n,c,h,u,w,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=Kr(this,o,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,M=_;x<M;x+=3){const w=x,E=x+1,T=x+2;i=Kr(this,p,t,n,c,h,u,w,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,_=g+1,x=g+2;i=Kr(this,o,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Up(r,t,e,n,i,s,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Hn,a),l===null)return null;jr.copy(a),jr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:r}}function Kr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Wr),r.getVertexPosition(l,Xr),r.getVertexPosition(c,qr);const h=Up(r,t,e,n,Wr,Xr,qr,ch);if(h){const u=new L;kn.getBarycoord(ch,Wr,Xr,qr,u),i&&(h.uv=kn.getInterpolatedAttribute(i,a,l,c,u,new $)),s&&(h.uv1=kn.getInterpolatedAttribute(s,a,l,c,u,new $)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};kn.getNormal(Wr,Xr,qr,f.normal),h.face=f,h.barycoord=u}return h}class es extends le{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(v,g,p,y,_,x,M,w,E,T,b){const S=x/E,A=M/T,P=x/2,z=M/2,I=w/2,U=E+1,F=T+1;let H=0,k=0;const Z=new L;for(let it=0;it<F;it++){const pt=it*A-z;for(let Gt=0;Gt<U;Gt++){const ce=Gt*S-P;Z[v]=ce*y,Z[g]=pt*_,Z[p]=I,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Gt/E),u.push(1-it/T),H+=1}}for(let it=0;it<T;it++)for(let pt=0;pt<E;pt++){const Gt=f+pt+U*it,ce=f+pt+U*(it+1),Y=f+(pt+1)+U*(it+1),rt=f+(pt+1)+U*it;l.push(Gt,ce,rt),l.push(ce,Y,rt),k+=6}a.addGroup(d,k,b),d+=k,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(r){const t={};for(let e=0;e<r.length;e++){const n=zs(r[e]);for(const i in n)t[i]=n[i]}return t}function zp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Uo={clone:zs,merge:on};var Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vf extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new L,hh=new $,uh=new $;class an extends vf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,hh,uh),e.subVectors(uh,hh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class Op extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(ps,ms,t,e);i.layers=this.layers,this.add(i);const s=new an(ps,ms,t,e);s.layers=this.layers,this.add(s);const o=new an(ps,ms,t,e);o.layers=this.layers,this.add(o);const a=new an(ps,ms,t,e);a.layers=this.layers,this.add(a);const l=new an(ps,ms,t,e);l.layers=this.layers,this.add(l);const c=new an(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xf extends Ve{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new es(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:mi});s.uniforms.tEquirect.value=e;const o=new ve(i,s),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=ln),new Op(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class _f extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new L;class cc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new cc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const fh=new L,dh=new pe,ph=new pe,Vp=new L,mh=new zt,Zr=new L,ya=new En,gh=new zt,Ma=new Wo;class Gp extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zr),this.boundingBox.expandByPoint(Zr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zr),this.boundingSphere.expandByPoint(Zr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1&&(gh.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(gh),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ma)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;dh.fromBufferAttribute(i.attributes.skinIndex,t),ph.fromBufferAttribute(i.attributes.skinWeight,t),fh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=ph.getComponent(s);if(o!==0){const a=dh.getComponent(s);mh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vp.copy(fh).applyMatrix4(mh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class yf extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xo extends Ve{constructor(t=null,e=1,n=1,i,s,o,a,l,c=cn,h=cn,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vh=new zt,Wp=new zt;class hc{constructor(t=[],e=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:Wp;vh.multiplyMatrices(a,e[s]),vh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new hc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Xo(e,t,t,fn,On);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new yf),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Vl extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new zt,xh=new zt,$r=[],_h=new Zn,Xp=new zt,$s=new ve,Js=new En;class ys extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),_h.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(_h)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Js.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,gs),xh.multiplyMatrices(n,gs),$s.matrixWorld=xh,$s.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){const l=$r[o];l.instanceId=s,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(i*this.count),i,this.count,Go,On));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ba=new L,qp=new L,Yp=new Jt;class Wi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ba.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yp.getNormalMatrix(t),i=this.coplanarPoint(ba).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new En,Jr=new L;class qo{constructor(t=new Wi,e=new Wi,n=new Wi,i=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,g-d,x-p).normalize(),n[1].setComponents(l+s,f+c,g+d,x+p).normalize(),n[2].setComponents(l+o,f+h,g+m,x+y).normalize(),n[3].setComponents(l-o,f-h,g-m,x-y).normalize(),n[4].setComponents(l-a,f-u,g-v,x-_).normalize(),e===pi)n[5].setComponents(l+a,f+u,g+v,x+_).normalize();else if(e===No)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Jr.x=i.normal.x>0?t.max.x:t.min.x,Jr.y=i.normal.y>0?t.max.y:t.min.y,Jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mf extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zo=new L,Fo=new L,yh=new zt,Qs=new Wo,Qr=new En,Sa=new L,Mh=new L;class uc extends Pe{constructor(t=new le,e=new Mf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)zo.fromBufferAttribute(e,i-1),Fo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zo.distanceTo(Fo);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=s,t.ray.intersectsSphere(Qr)===!1)return;yh.copy(i).invert(),Qs.copy(t.ray).applyMatrix4(yh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=h.getX(v),y=h.getX(v+1),_=to(this,t,Qs,l,p,y);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),p=to(this,t,Qs,l,v,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=to(this,t,Qs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=to(this,t,Qs,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function to(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(zo.fromBufferAttribute(o,i),Fo.fromBufferAttribute(o,s),e.distanceSqToSegment(zo,Fo,Sa,Mh)>n)return;Sa.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Sa);if(!(l<t.near||l>t.far))return{distance:l,point:Mh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const bh=new L,Sh=new L;class jp extends uc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)bh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bh.distanceTo(Sh);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kp extends uc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class bf extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wh=new zt,Gl=new Wo,eo=new En,no=new L;class Qi extends Pe{constructor(t=new le,e=new bf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=s,t.ray.intersectsSphere(eo)===!1)return;wh.copy(i).invert(),Gl.copy(t.ray).applyMatrix4(wh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=c.getX(m);no.fromBufferAttribute(u,g),Th(no,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)no.fromBufferAttribute(u,m),Th(no,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Th(r,t,e,n,i,s,o){const a=Gl.distanceSqToPoint(r);if(a<e){const l=new L;Gl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class dn extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Zp extends Ve{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sf extends Ve{constructor(t,e,n,i,s,o,a,l,c,h=Ts){if(h!==Ts&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=Ji),n===void 0&&h===Ns&&(n=Is),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new $:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],s=[],o=[],a=new L,l=new zt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ee(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ee(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fc extends $n{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new $){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $p extends fc{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dc(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const io=new L,wa=new dc,Ta=new dc,Aa=new dc;class wf extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(io.subVectors(i[0],i[1]).add(i[0]),c=io);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(io.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),wa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),Ta.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),Aa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ta.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Aa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(l),Ta.calc(l),Aa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ah(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Jp(r,t){const e=1-r;return e*e*t}function Qp(r,t){return 2*(1-r)*r*t}function tm(r,t){return r*r*t}function xr(r,t,e,n){return Jp(r,t)+Qp(r,e)+tm(r,n)}function em(r,t){const e=1-r;return e*e*e*t}function nm(r,t){const e=1-r;return 3*e*e*r*t}function im(r,t){return 3*(1-r)*r*r*t}function sm(r,t){return r*r*r*t}function _r(r,t,e,n,i){return em(r,t)+nm(r,e)+im(r,n)+sm(r,i)}class Tf extends $n{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,s.x,o.x,a.x),_r(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rm extends $n{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,s.x,o.x,a.x),_r(t,i.y,s.y,o.y,a.y),_r(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Af extends $n{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends $n{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends $n{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xr(t,i.x,s.x,o.x),xr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends $n{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xr(t,i.x,s.x,o.x),xr(t,i.y,s.y,o.y),xr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ah(a,l.x,c.x,h.x,u.x),Ah(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new $().fromArray(i))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:$p,CatmullRomCurve3:wf,CubicBezierCurve:Tf,CubicBezierCurve3:rm,EllipseCurve:fc,LineCurve:Af,LineCurve3:om,QuadraticBezierCurve:Ef,QuadraticBezierCurve3:Rf,SplineCurve:Cf});class am extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ko[i.type]().fromJSON(i))}return this}}class Eh extends am{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Af(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Ef(this.currentPoint.clone(),new $(t,e),new $(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Tf(this.currentPoint.clone(),new $(t,e),new $(n,i),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new fc(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xi extends le{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function y(){const x=new L,M=new L;let w=0;const E=(e-t)/n;for(let T=0;T<=s;T++){const b=[],S=T/s,A=S*(e-t)+t;for(let P=0;P<=i;P++){const z=P/i,I=z*l+a,U=Math.sin(I),F=Math.cos(I);M.x=A*U,M.y=-S*n+g,M.z=A*F,u.push(M.x,M.y,M.z),x.set(U,E,F).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-S),b.push(m++)}v.push(b)}for(let T=0;T<i;T++)for(let b=0;b<s;b++){const S=v[b][T],A=v[b+1][T],P=v[b+1][T+1],z=v[b][T+1];(t>0||b!==0)&&(h.push(S,A,z),w+=3),(e>0||b!==s-1)&&(h.push(A,P,z),w+=3)}c.addGroup(p,w,0),p+=w}function _(x){const M=m,w=new $,E=new L;let T=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const A=m;for(let P=0;P<=i;P++){const I=P/i*l+a,U=Math.cos(I),F=Math.sin(I);E.x=b*F,E.y=g*S,E.z=b*U,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=U*.5+.5,w.y=F*.5*S+.5,d.push(w.x,w.y),m++}for(let P=0;P<i;P++){const z=M+P,I=A+P;x===!0?h.push(I,I+1,z):h.push(I+1,I,z),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pc extends xi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new pc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mc extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new L,x=new L,M=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],x),d(e[w+2],M),l(_,x,M,y)}function l(y,_,x,M){const w=M+1,E=[];for(let T=0;T<=w;T++){E[T]=[];const b=y.clone().lerp(x,T/w),S=_.clone().lerp(x,T/w),A=w-T;for(let P=0;P<=A;P++)P===0&&T===w?E[T][P]=b:E[T][P]=b.clone().lerp(S,P/A)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){const S=Math.floor(b/2);b%2===0?(f(E[T][S+1]),f(E[T+1][S]),f(E[T][S])):(f(E[T][S+1]),f(E[T+1][S+1]),f(E[T+1][S]))}}function c(y){const _=new L;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){const y=new L;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=g(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(x,1-M)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],M=o[y+4],w=Math.max(_,x,M),E=Math.min(_,x,M);w>.9&&E<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){const y=new L,_=new L,x=new L,M=new L,w=new $,E=new $,T=new $;for(let b=0,S=0;b<s.length;b+=9,S+=6){y.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),M.copy(y).add(_).add(x).divideScalar(3);const A=g(M);v(w,S+0,y,A),v(E,S+2,_,A),v(T,S+4,x,A)}}function v(y,_,x,M){M<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.vertices,t.indices,t.radius,t.details)}}class Li extends Eh{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Eh().fromJSON(i))}return this}}const lm={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Lf(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=dm(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<i;m+=e)u=r[m],f=r[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ar(s,o,e,a,l,d,0),o}};function Lf(r,t,e,n,i){let s,o;if(i===wm(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Rh(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Rh(s,r[s],r[s+1],o);return o&&Yo(o,o.next)&&(Rr(o),o=o.next),o}function ts(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Yo(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(r,t,e,n,i,s,o){if(!r)return;!o&&s&&xm(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?hm(r,n,i,s):cm(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Rr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=um(ts(r),t,e),Ar(r,t,e,n,i,s,2)):o===2&&fm(r,t,e,n,i,s):Ar(ts(r),t,e,n,i,s,1);break}}}function cm(r){const t=r.prev,e=r,n=r.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ms(i,a,s,l,o,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hm(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Ce(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Wl(d,m,t,e,n),y=Wl(v,g,t,e,n);let _=r.prevZ,x=r.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ms(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Ms(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ms(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Ms(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function um(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Yo(i,s)&&Pf(i,n,n.next,s)&&Er(i,s)&&Er(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Rr(n),Rr(n.next),n=r=s),n=n.next}while(n!==r);return ts(n)}function fm(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mm(o,a)){let l=Df(o,a);o=ts(o,o.next),l=ts(l,l.next),Ar(o,t,e,n,i,s,0),Ar(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function dm(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Lf(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ym(c));for(i.sort(pm),s=0;s<i.length;s++)e=mm(i[s],e);return e}function pm(r,t){return r.x-t.x}function mm(r,t){const e=gm(r,t);if(!e)return t;const n=Df(e,r);return ts(n,n.next),ts(e,e.next)}function gm(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ms(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Er(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&vm(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function vm(r,t){return Ce(r.prev,r,t.prev)<0&&Ce(t.next,r,r.next)<0}function xm(r,t,e,n){let i=r;do i.z===0&&(i.z=Wl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,_m(i)}function _m(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Wl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ym(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ms(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Mm(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!bm(r,t)&&(Er(r,t)&&Er(t,r)&&Sm(r,t)&&(Ce(r.prev,r,t.prev)||Ce(r,t.prev,t))||Yo(r,t)&&Ce(r.prev,r,r.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Yo(r,t){return r.x===t.x&&r.y===t.y}function Pf(r,t,e,n){const i=ro(Ce(r,t,e)),s=ro(Ce(r,t,n)),o=ro(Ce(e,n,r)),a=ro(Ce(e,n,t));return!!(i!==s&&o!==a||i===0&&so(r,e,t)||s===0&&so(r,n,t)||o===0&&so(e,r,n)||a===0&&so(e,t,n))}function so(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ro(r){return r>0?1:r<0?-1:0}function bm(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Er(r,t){return Ce(r.prev,r,r.next)<0?Ce(r,t,r.next)>=0&&Ce(r,r.prev,t)>=0:Ce(r,t,r.prev)<0||Ce(r,r.next,t)<0}function Sm(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Df(r,t){const e=new Xl(r.i,r.x,r.y),n=new Xl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Rh(r,t,e,n){const i=new Xl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Rr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Xl(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wm(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Pi{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Pi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Ch(t),Lh(n,t);let o=t.length;e.forEach(Ch);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Lh(n,e[l]);const a=lm.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ch(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Lh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Ki extends le{constructor(t=new Li([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tm;let _,x=!1,M,w,E,T;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,M=p.computeFrenetFrames(h,!1),w=new L,E=new L,T=new L),f||(g=0,d=0,m=0,v=0);const b=a.extractPoints(c);let S=b.shape;const A=b.holes;if(!Pi.isClockWise(S)){S=S.reverse();for(let J=0,at=A.length;J<at;J++){const N=A[J];Pi.isClockWise(N)&&(A[J]=N.reverse())}}const z=Pi.triangulateShape(S,A),I=S;for(let J=0,at=A.length;J<at;J++){const N=A[J];S=S.concat(N)}function U(J,at,N){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,N)}const F=S.length,H=z.length;function k(J,at,N){let wt,st,Et;const ft=J.x-at.x,Xt=J.y-at.y,yt=N.x-J.x,D=N.y-J.y,R=ft*ft+Xt*Xt,G=ft*D-Xt*yt;if(Math.abs(G)>Number.EPSILON){const j=Math.sqrt(R),nt=Math.sqrt(yt*yt+D*D),K=at.x-Xt/j,Ft=at.y+ft/j,vt=N.x-D/nt,Tt=N.y+yt/nt,ae=((vt-K)*D-(Tt-Ft)*yt)/(ft*D-Xt*yt);wt=K+ft*ae-J.x,st=Ft+Xt*ae-J.y;const ct=wt*wt+st*st;if(ct<=2)return new $(wt,st);Et=Math.sqrt(ct/2)}else{let j=!1;ft>Number.EPSILON?yt>Number.EPSILON&&(j=!0):ft<-Number.EPSILON?yt<-Number.EPSILON&&(j=!0):Math.sign(Xt)===Math.sign(D)&&(j=!0),j?(wt=-Xt,st=ft,Et=Math.sqrt(R)):(wt=ft,st=Xt,Et=Math.sqrt(R/2))}return new $(wt/Et,st/Et)}const Z=[];for(let J=0,at=I.length,N=at-1,wt=J+1;J<at;J++,N++,wt++)N===at&&(N=0),wt===at&&(wt=0),Z[J]=k(I[J],I[N],I[wt]);const it=[];let pt,Gt=Z.concat();for(let J=0,at=A.length;J<at;J++){const N=A[J];pt=[];for(let wt=0,st=N.length,Et=st-1,ft=wt+1;wt<st;wt++,Et++,ft++)Et===st&&(Et=0),ft===st&&(ft=0),pt[wt]=k(N[wt],N[Et],N[ft]);it.push(pt),Gt=Gt.concat(pt)}for(let J=0;J<g;J++){const at=J/g,N=d*Math.cos(at*Math.PI/2),wt=m*Math.sin(at*Math.PI/2)+v;for(let st=0,Et=I.length;st<Et;st++){const ft=U(I[st],Z[st],wt);ot(ft.x,ft.y,-N)}for(let st=0,Et=A.length;st<Et;st++){const ft=A[st];pt=it[st];for(let Xt=0,yt=ft.length;Xt<yt;Xt++){const D=U(ft[Xt],pt[Xt],wt);ot(D.x,D.y,-N)}}}const ce=m+v;for(let J=0;J<F;J++){const at=f?U(S[J],Gt[J],ce):S[J];x?(E.copy(M.normals[0]).multiplyScalar(at.x),w.copy(M.binormals[0]).multiplyScalar(at.y),T.copy(_[0]).add(E).add(w),ot(T.x,T.y,T.z)):ot(at.x,at.y,0)}for(let J=1;J<=h;J++)for(let at=0;at<F;at++){const N=f?U(S[at],Gt[at],ce):S[at];x?(E.copy(M.normals[J]).multiplyScalar(N.x),w.copy(M.binormals[J]).multiplyScalar(N.y),T.copy(_[J]).add(E).add(w),ot(T.x,T.y,T.z)):ot(N.x,N.y,u/h*J)}for(let J=g-1;J>=0;J--){const at=J/g,N=d*Math.cos(at*Math.PI/2),wt=m*Math.sin(at*Math.PI/2)+v;for(let st=0,Et=I.length;st<Et;st++){const ft=U(I[st],Z[st],wt);ot(ft.x,ft.y,u+N)}for(let st=0,Et=A.length;st<Et;st++){const ft=A[st];pt=it[st];for(let Xt=0,yt=ft.length;Xt<yt;Xt++){const D=U(ft[Xt],pt[Xt],wt);x?ot(D.x,D.y+_[h-1].y,_[h-1].x+N):ot(D.x,D.y,u+N)}}}Y(),rt();function Y(){const J=i.length/3;if(f){let at=0,N=F*at;for(let wt=0;wt<H;wt++){const st=z[wt];Ct(st[2]+N,st[1]+N,st[0]+N)}at=h+g*2,N=F*at;for(let wt=0;wt<H;wt++){const st=z[wt];Ct(st[0]+N,st[1]+N,st[2]+N)}}else{for(let at=0;at<H;at++){const N=z[at];Ct(N[2],N[1],N[0])}for(let at=0;at<H;at++){const N=z[at];Ct(N[0]+F*h,N[1]+F*h,N[2]+F*h)}}n.addGroup(J,i.length/3-J,0)}function rt(){const J=i.length/3;let at=0;St(I,at),at+=I.length;for(let N=0,wt=A.length;N<wt;N++){const st=A[N];St(st,at),at+=st.length}n.addGroup(J,i.length/3-J,1)}function St(J,at){let N=J.length;for(;--N>=0;){const wt=N;let st=N-1;st<0&&(st=J.length-1);for(let Et=0,ft=h+g*2;Et<ft;Et++){const Xt=F*Et,yt=F*(Et+1),D=at+wt+Xt,R=at+st+Xt,G=at+st+yt,j=at+wt+yt;Ot(D,R,G,j)}}}function ot(J,at,N){l.push(J),l.push(at),l.push(N)}function Ct(J,at,N){kt(J),kt(at),kt(N);const wt=i.length/3,st=y.generateTopUV(n,i,wt-3,wt-2,wt-1);re(st[0]),re(st[1]),re(st[2])}function Ot(J,at,N,wt){kt(J),kt(at),kt(wt),kt(at),kt(N),kt(wt);const st=i.length/3,Et=y.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);re(Et[0]),re(Et[1]),re(Et[3]),re(Et[1]),re(Et[2]),re(Et[3])}function kt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function re(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Am(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ko[i.type]().fromJSON(i)),new Ki(n,t.options)}}const Tm={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new $(s,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],v=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new $(o,1-l),new $(c,1-u),new $(f,1-m),new $(v,1-p)]:[new $(a,1-l),new $(h,1-u),new $(d,1-m),new $(g,1-p)]}};function Am(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gc extends mc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gc(t.radius,t.detail)}}class Di extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*f-o;for(let _=0;_<c;_++){const x=_*u-s;m.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const _=y+c*p,x=y+c*(p+1),M=y+1+c*(p+1),w=y+1+c*p;d.push(_,x,w),d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.width,t.height,t.widthSegments,t.heightSegments)}}class vc extends le{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new L,m=new $;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const y=p+g,_=y,x=y+n+1,M=y+n+2,w=y+1;a.push(_,x,w),a.push(x,M,w)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xc extends le{constructor(t=new Li([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(i,3)),this.setAttribute("normal",new Vt(s,3)),this.setAttribute("uv",new Vt(o,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];Pi.isClockWise(y)===!0&&(m[g]=y.reverse())}const v=Pi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){const y=d[g];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){const y=v[g],_=y[0]+u,x=y[1]+u,M=y[2]+u;n.push(_,x,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Em(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new xc(n,t.curveSegments)}}function Em(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Oo extends le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const w=M/e;u.x=-t*Math.cos(i+w*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+w*s)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+x,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=h[p][y+1],x=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(_,x,w),(p!==n-1||l<Math.PI)&&d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _c extends le{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*s,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _c(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yc extends le{constructor(t=new Rf(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new $;let h=new L;const u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){for(let _=0;_<e;_++)g(_);g(s===!1?e:0),y(),p()}function g(_){h=t.getPointAt(_/e,h);const x=o.normals[_],M=o.binormals[_];for(let w=0;w<=i;w++){const E=w/i*Math.PI*2,T=Math.sin(E),b=-Math.cos(E);l.x=b*x.x+T*M.x,l.y=b*x.y+T*M.y,l.z=b*x.z+T*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=i;x++){const M=(i+1)*(_-1)+(x-1),w=(i+1)*_+(x-1),E=(i+1)*_+x,T=(i+1)*(_-1)+x;m.push(M,w,T),m.push(w,E,T)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=i;x++)c.x=_/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new yc(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Jn extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qn extends Jn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rm extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cm extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function oo(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Lm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Pm(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ph(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function If(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Cr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Dm extends Cr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:s=t,a=2*e-n;break;case Xc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=t,l=2*n-e;break;case Xc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+x*o[u+M];return s}}class Im extends Cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class Nm extends Cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ti{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Im(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case wr:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Lm(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ta,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wr;class Vs extends ti{constructor(t,e,n){super(t,e,n)}}Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Sr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Nf extends ti{}Nf.prototype.ValueTypeName="color";class Fs extends ti{}Fs.prototype.ValueTypeName="number";class Um extends Cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)xe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ks extends ti{InterpolantFactoryMethodLinear(t){return new Um(this.times,this.values,this.getValueSize(),t)}}ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends ti{constructor(t,e,n){super(t,e,n)}}Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Sr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends ti{}Os.prototype.ValueTypeName="vector";class zm{constructor(t="",e=-1,n=[],i=Vd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(km(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(ti.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Pm(l);l=Ph(l,1,h),c=Ph(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Fs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,v){if(d.length!==0){const g=[],p=[];If(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){const _=f[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new Fs(".morphTargetInfluence["+v+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(Os,d+".position",f,"pos",i),n(ks,d+".quaternion",f,"rot",i),n(Os,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Fm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fs;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return Nf;case"quaternion":return ks;case"bool":case"boolean":return Vs;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function km(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Fm(r.type);if(r.times===void 0){const e=[],n=[];If(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Ri={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Om{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const Bm=new Om;class Ws{constructor(t){this.manager=t!==void 0?t:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class Hm extends Error{constructor(t,e){super(t),this.response=e}}class Uf extends Ws{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Ri.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:i});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ai[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{v+=x.byteLength;const M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let w=0,E=h.length;w<E;w++){const T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Hm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Ri.add(t,c);const h=ai[t];delete ai[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ai[t];if(h===void 0)throw this.manager.itemError(t),c;delete ai[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Vm extends Ws{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Ri.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Tr("img");function l(){h(),Ri.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Gm extends Ws{constructor(t){super(t)}load(t,e,n,i){const s=new Ve,o=new Vm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class jo extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ea=new zt,Dh=new L,Ih=new L;class Mc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qo,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ih),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wm extends Mc{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Us*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zf extends jo{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Wm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nh=new zt,tr=new L,Ra=new L;class Xm extends Mc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),i.makeTranslation(-tr.x,-tr.y,-tr.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}}class qm extends jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ko extends vf{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ym extends Mc{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ff extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class jm extends Ws{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Ri.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Ri.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Ri.add(t,l),s.manager.itemStart(t)}}class Km extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Uh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Uh(){return performance.now()}const bc="\\[\\]\\.:\\/",$m=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",Jm="[^"+bc.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",Sc),t0=/(WCOD+)?/.source.replace("WCOD",Jm),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),i0=new RegExp("^"+Qm+t0+e0+n0+"$"),s0=["material","materials","bones","map"];class r0{constructor(t,e,n){const i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Se{constructor(t,e,n){this.path=e,this.parsedPath=n||Se.parseTrackName(e),this.node=Se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Se.Composite(t,e,n):new Se(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){const e=i0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=Se.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Se.Composite=r0;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function zh(r,t,e,n){const i=o0(n);switch(e){case Ju:return r*t;case tf:return r*t;case ef:return r*t*2;case Go:return r*t/i.components*i.byteLength;case rc:return r*t/i.components*i.byteLength;case nf:return r*t*2/i.components*i.byteLength;case oc:return r*t*2/i.components*i.byteLength;case Qu:return r*t*3/i.components*i.byteLength;case fn:return r*t*4/i.components*i.byteLength;case ac:return r*t*4/i.components*i.byteLength;case So:case wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ml:case vl:return Math.max(r,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(r,8)*Math.max(t,8)/2;case xl:case _l:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Ul:case zl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case sf:case Fl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case kl:case Ol:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(r){switch(r){case Kn:case Ku:return{byteLength:1,components:1};case br:case Zu:case Bn:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Ji:case nc:case On:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kf(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function a0(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:E0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:L0,common:P0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:I0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:z0,emissivemap_pars_fragment:F0,colorspace_fragment:k0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:tg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:j0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Z0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:J0,lights_pars_begin:Q0,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Eg,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:zg,premultiplied_alpha_fragment:Fg,project_vertex:kg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:jg,skinning_vertex:Kg,skinnormal_vertex:Zg,specularmap_fragment:$g,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:vv,equirect_frag:xv,linedashed_vert:_v,linedashed_frag:yv,meshbasic_vert:Mv,meshbasic_frag:bv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Ev,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Lv,meshphysical_vert:Pv,meshphysical_frag:Dv,meshtoon_vert:Iv,meshtoon_frag:Nv,points_vert:Uv,points_frag:zv,shadow_vert:Fv,shadow_frag:kv,sprite_vert:Ov,sprite_frag:Bv},mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Xn={basic:{uniforms:on([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:on([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:on([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:on([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:on([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:on([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:on([mt.points,mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:on([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:on([mt.common,mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:on([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:on([mt.sprite,mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:on([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:on([mt.lights,mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Xn.physical={uniforms:on([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ao={r:0,b:0,g:0},Bi=new yn,Hv=new zt;function Vv(r,t,e,n,i,s,o){const a=new Pt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const M=m(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),x=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,x){const M=m(x);M&&(M.isCubeTexture||M.mapping===Vo)?(h===void 0&&(h=new ve(new es(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:zs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bi.copy(x.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(Bi)),h.material.toneMapped=fe.getTransfer(M.colorSpace)!==Te,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ve(new Di(2,2),new Le({name:"BackgroundMaterial",uniforms:zs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(M.colorSpace)!==Te,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(ao,gf(r)),n.buffers.color.setClear(ao.r,ao.g,ao.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:g,dispose:y}}function Gv(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(S,A,P,z,I){let U=!1;const F=u(z,P,A);s!==F&&(s=F,c(s.object)),U=d(S,z,P,I),U&&m(S,z,P,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(S,A,P,z),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,A,P){const z=P.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let U=I[A.id];U===void 0&&(U={},I[A.id]=U);let F=U[z];return F===void 0&&(F=f(l()),U[z]=F),F}function f(S){const A=[],P=[],z=[];for(let I=0;I<e;I++)A[I]=0,P[I]=0,z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,A,P,z){const I=s.attributes,U=A.attributes;let F=0;const H=P.getAttributes();for(const k in H)if(H[k].location>=0){const it=I[k];let pt=U[k];if(pt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),it===void 0||it.attribute!==pt||pt&&it.data!==pt.data)return!0;F++}return s.attributesNum!==F||s.index!==z}function m(S,A,P,z){const I={},U=A.attributes;let F=0;const H=P.getAttributes();for(const k in H)if(H[k].location>=0){let it=U[k];it===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));const pt={};pt.attribute=it,it&&it.data&&(pt.data=it.data),I[k]=pt,F++}s.attributes=I,s.attributesNum=F,s.index=z}function v(){const S=s.newAttributes;for(let A=0,P=S.length;A<P;A++)S[A]=0}function g(S){p(S,0)}function p(S,A){const P=s.newAttributes,z=s.enabledAttributes,I=s.attributeDivisors;P[S]=1,z[S]===0&&(r.enableVertexAttribArray(S),z[S]=1),I[S]!==A&&(r.vertexAttribDivisor(S,A),I[S]=A)}function y(){const S=s.newAttributes,A=s.enabledAttributes;for(let P=0,z=A.length;P<z;P++)A[P]!==S[P]&&(r.disableVertexAttribArray(P),A[P]=0)}function _(S,A,P,z,I,U,F){F===!0?r.vertexAttribIPointer(S,A,P,I,U):r.vertexAttribPointer(S,A,P,z,I,U)}function x(S,A,P,z){v();const I=z.attributes,U=P.getAttributes(),F=A.defaultAttributeValues;for(const H in U){const k=U[H];if(k.location>=0){let Z=I[H];if(Z===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const it=Z.normalized,pt=Z.itemSize,Gt=t.get(Z);if(Gt===void 0)continue;const ce=Gt.buffer,Y=Gt.type,rt=Gt.bytesPerElement,St=Y===r.INT||Y===r.UNSIGNED_INT||Z.gpuType===nc;if(Z.isInterleavedBufferAttribute){const ot=Z.data,Ct=ot.stride,Ot=Z.offset;if(ot.isInstancedInterleavedBuffer){for(let kt=0;kt<k.locationSize;kt++)p(k.location+kt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let kt=0;kt<k.locationSize;kt++)g(k.location+kt);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let kt=0;kt<k.locationSize;kt++)_(k.location+kt,pt/k.locationSize,Y,it,Ct*rt,(Ot+pt/k.locationSize*kt)*rt,St)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot,Z.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<k.locationSize;ot++)g(k.location+ot);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let ot=0;ot<k.locationSize;ot++)_(k.location+ot,pt/k.locationSize,Y,it,pt*rt,pt/k.locationSize*ot*rt,St)}}else if(F!==void 0){const it=F[H];if(it!==void 0)switch(it.length){case 2:r.vertexAttrib2fv(k.location,it);break;case 3:r.vertexAttrib3fv(k.location,it);break;case 4:r.vertexAttrib4fv(k.location,it);break;default:r.vertexAttrib1fv(k.location,it)}}}}y()}function M(){T();for(const S in n){const A=n[S];for(const P in A){const z=A[P];for(const I in z)h(z[I].object),delete z[I];delete A[P]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const P in A){const z=A[P];for(const I in z)h(z[I].object),delete z[I];delete A[P]}delete n[S.id]}function E(S){for(const A in n){const P=n[A];if(P[S.id]===void 0)continue;const z=P[S.id];for(const I in z)h(z[I].object),delete z[I];delete P[S.id]}}function T(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Wv(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xv(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==fn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==On&&!T)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:w}}function qv(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Wi,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const y=s?0:n,_=y*4;let x=p.clippingState||null;l.value=x,x=h(m,f,_,d);for(let M=0;M!==_;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Yv(r){let t=new WeakMap;function e(o,a){return a===fl?o.mapping=Ps:a===dl&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fl||a===dl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Bp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const bs=4,Fh=[.125,.215,.35,.446,.526,.582],Yi=20,Ca=new Ko,kh=new Pt;let La=null,Pa=0,Da=0,Ia=!1;const Xi=(1+Math.sqrt(5))/2,vs=1/Xi,Oh=[new L(-Xi,vs,0),new L(Xi,vs,0),new L(-vs,0,Xi),new L(vs,0,Xi),new L(0,Xi,-vs),new L(0,Xi,vs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){La=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Pa,Da),this._renderer.xr.enabled=Ia,t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Bn,format:fn,colorSpace:en,depthBuffer:!1},i=Bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jv(s)),this._blurMaterial=Kv(s,t,e)}return i}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,i){const a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(kh),h.toneMapping=gi,h.autoClear=!1;const d=new Yn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new ve(new es,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(kh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const _=this._cubeSize;lo(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ps||t.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Oh[(i-s-1)%Oh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ve(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Yi;g>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);const p=[];let y=0;for(let E=0;E<Yi;++E){const T=E/v,b=Math.exp(-T*T/2);p.push(b),E===0?y+=b:E<g&&(y+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const x=this._sizeLods[i],M=3*x*(i>_-bs?i-_+bs:0),w=4*(this._cubeSize-x);lo(e,M,w,3*x,2*x),l.setRenderTarget(e),l.render(u,Ca)}}function jv(r){const t=[],e=[],n=[];let i=r;const s=r-bs+1+Fh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-bs?l=Fh[o-r+bs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),_=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,T=w>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];y.set(b,v*m*w),_.set(f,g*m*w);const S=[w,w,w,w,w,w];x.set(S,p*m*w)}const M=new le;M.setAttribute("position",new se(y,v)),M.setAttribute("uv",new se(_,g)),M.setAttribute("faceIndex",new se(x,p)),t.push(M),i>bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bh(r,t,e){const n=new pn(r,t,e);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Kv(r,t,e){const n=new Float32Array(Yi),i=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Hh(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Vh(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function Zv(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fl||l===dl,h=l===Ps||l===Ds;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ql(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new ql(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $v(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jv(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const M=y[_+0],w=y[_+1],E=y[_+2];f.push(M,w,w,E,E,M)}}else if(m!==void 0){const y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const M=_+0,w=_+1,E=_+2;f.push(M,w,w,E,E,M)}}else return;const g=new(cf(f)?mf:pf)(f,1);g.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qv(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tx(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ex(r,t,e){const n=new WeakMap,i=new pe;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let M=a.attributes.position.count*x,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*w*4*u),T=new uf(E,M,w,u);T.type=On,T.needsUpdate=!0;const b=x*4;for(let A=0;A<u;A++){const P=p[A],z=y[A],I=_[A],U=M*w*4*A;for(let F=0;F<P.count;F++){const H=F*b;m===!0&&(i.fromBufferAttribute(P,F),E[U+H+0]=i.x,E[U+H+1]=i.y,E[U+H+2]=i.z,E[U+H+3]=0),v===!0&&(i.fromBufferAttribute(z,F),E[U+H+4]=i.x,E[U+H+5]=i.y,E[U+H+6]=i.z,E[U+H+7]=0),g===!0&&(i.fromBufferAttribute(I,F),E[U+H+8]=i.x,E[U+H+9]=i.y,E[U+H+10]=i.z,E[U+H+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new $(M,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function nx(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Of=new Ve,Gh=new Sf(1,1),Bf=new uf,Hf=new Tp,Vf=new xf,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),jh=new Float32Array(4);function Xs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Wh[i];if(s===void 0&&(s=new Float32Array(i),Wh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Zo(r,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ix(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function sx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function rx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function ox(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function ax(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;jh.set(n),r.uniformMatrix2fv(this.addr,!1,jh),We(e,n)}}function lx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Yh.set(n),r.uniformMatrix3fv(this.addr,!1,Yh),We(e,n)}}function cx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;qh.set(n),r.uniformMatrix4fv(this.addr,!1,qh),We(e,n)}}function hx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ux(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function fx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function dx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function px(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function mx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function gx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function vx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function xx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Gh.compareFunction=af,s=Gh):s=Of,e.setTexture2D(t||s,i)}function _x(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Hf,i)}function yx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vf,i)}function Mx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bf,i)}function bx(r){switch(r){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}function Sx(r,t){r.uniform1fv(this.addr,t)}function wx(r,t){const e=Xs(t,this.size,2);r.uniform2fv(this.addr,e)}function Tx(r,t){const e=Xs(t,this.size,3);r.uniform3fv(this.addr,e)}function Ax(r,t){const e=Xs(t,this.size,4);r.uniform4fv(this.addr,e)}function Ex(r,t){const e=Xs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Rx(r,t){const e=Xs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Cx(r,t){const e=Xs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Lx(r,t){r.uniform1iv(this.addr,t)}function Px(r,t){r.uniform2iv(this.addr,t)}function Dx(r,t){r.uniform3iv(this.addr,t)}function Ix(r,t){r.uniform4iv(this.addr,t)}function Nx(r,t){r.uniform1uiv(this.addr,t)}function Ux(r,t){r.uniform2uiv(this.addr,t)}function zx(r,t){r.uniform3uiv(this.addr,t)}function Fx(r,t){r.uniform4uiv(this.addr,t)}function kx(r,t,e){const n=this.cache,i=t.length,s=Zo(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Of,s[o])}function Ox(r,t,e){const n=this.cache,i=t.length,s=Zo(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Hf,s[o])}function Bx(r,t,e){const n=this.cache,i=t.length,s=Zo(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Vf,s[o])}function Hx(r,t,e){const n=this.cache,i=t.length,s=Zo(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bf,s[o])}function Vx(r){switch(r){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Ex;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Lx;case 35667:case 35671:return Px;case 35668:case 35672:return Dx;case 35669:case 35673:return Ix;case 5125:return Nx;case 36294:return Ux;case 36295:return zx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Hx}}class Gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bx(e.type)}}class Wx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vx(e.type)}}class Xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Kh(r,t){r.seq.push(t),r.map[t.id]=t}function qx(r,t,e){const n=r.name,i=n.length;for(Na.lastIndex=0;;){const s=Na.exec(n),o=Na.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Kh(e,c===void 0?new Gx(a,r,t):new Wx(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Xx(a),Kh(e,u)),e=u}}}class Ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);qx(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Zh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Yx=37297;let jx=0;function Kx(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $h=new Jt;function Zx(r){fe._getMatrix($h,fe.workingColorSpace,r);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(r)){case Io:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Jh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Kx(r.getShaderSource(t),o)}else return i}function $x(r,t){const e=Zx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(r,t){let e;switch(t){case Nd:e="Linear";break;case Ud:e="Reinhard";break;case zd:e="Cineon";break;case Fd:e="ACESFilmic";break;case Od:e="AgX";break;case Bd:e="Neutral";break;case kd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const co=new L;function Qx(){fe.getLuminanceCoefficients(co);const r=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function e_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function hr(r){return r!==""}function Qh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(r){return r.replace(i_,r_)}const s_=new Map;function r_(r,t){let e=$t[t];if(e===void 0){const n=s_.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(r){return r.replace(o_,a_)}function a_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function nu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Vu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ps:case Ds:t="ENVMAP_TYPE_CUBE";break;case Vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function u_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Dd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function f_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d_(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=l_(e),c=c_(e),h=h_(e),u=u_(e),f=f_(e),d=t_(e),m=e_(s),v=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(g=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?$t.tonemapping_pars_fragment:"",e.toneMapping!==gi?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Yl(o),o=Qh(o,e),o=tu(o,e),a=Yl(a),a=Qh(a,e),a=tu(a,e),o=eu(o),a=eu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+g+o,x=y+p+a,M=Zh(i,i.VERTEX_SHADER,_),w=Zh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,M),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(A){if(r.debug.checkShaderErrors){const P=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(M).trim(),I=i.getShaderInfoLog(w).trim();let U=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,M,w);else{const H=Jh(i,M,"vertex"),k=Jh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+H+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(z===""||I==="")&&(F=!1);F&&(A.diagnostics={runnable:U,programLog:P,vertexShader:{log:z,prefix:g},fragmentShader:{log:I,prefix:p}})}i.deleteShader(M),i.deleteShader(w),T=new Ro(i,v),b=n_(i,v)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,Yx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}let p_=0;class m_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new g_(t),e.set(t,n)),n}}class g_{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}}function v_(r,t,e,n,i,s,o){const a=new ff,l=new m_,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,A,P,z){const I=P.fog,U=z.geometry,F=b.isMeshStandardMaterial?P.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),k=H&&H.mapping===Vo?H.image.height:null,Z=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const it=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pt=it!==void 0?it.length:0;let Gt=0;U.morphAttributes.position!==void 0&&(Gt=1),U.morphAttributes.normal!==void 0&&(Gt=2),U.morphAttributes.color!==void 0&&(Gt=3);let ce,Y,rt,St;if(Z){const Me=Xn[Z];ce=Me.vertexShader,Y=Me.fragmentShader}else ce=b.vertexShader,Y=b.fragmentShader,l.update(b),rt=l.getVertexShaderID(b),St=l.getFragmentShaderID(b);const ot=r.getRenderTarget(),Ct=r.state.buffers.depth.getReversed(),Ot=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,re=!!b.map,J=!!b.matcap,at=!!H,N=!!b.aoMap,wt=!!b.lightMap,st=!!b.bumpMap,Et=!!b.normalMap,ft=!!b.displacementMap,Xt=!!b.emissiveMap,yt=!!b.metalnessMap,D=!!b.roughnessMap,R=b.anisotropy>0,G=b.clearcoat>0,j=b.dispersion>0,nt=b.iridescence>0,K=b.sheen>0,Ft=b.transmission>0,vt=R&&!!b.anisotropyMap,Tt=G&&!!b.clearcoatMap,ae=G&&!!b.clearcoatNormalMap,ct=G&&!!b.clearcoatRoughnessMap,Dt=nt&&!!b.iridescenceMap,Wt=nt&&!!b.iridescenceThicknessMap,qt=K&&!!b.sheenColorMap,It=K&&!!b.sheenRoughnessMap,he=!!b.specularMap,Qt=!!b.specularColorMap,Ae=!!b.specularIntensityMap,O=Ft&&!!b.transmissionMap,xt=Ft&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,bt=b.alphaTest>0,Mt=!!b.alphaHash,Zt=!!b.extensions;let De=gi;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(De=r.toneMapping);const $e={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:Y,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&z.instanceColor!==null,instancingMorph:Ot&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:en,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:J,envMap:at,envMapMode:at&&H.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:wt,bumpMap:st,normalMap:Et,displacementMap:f&&ft,emissiveMap:Xt,normalMapObjectSpace:Et&&b.normalMapType===qd,normalMapTangentSpace:Et&&b.normalMapType===of,metalnessMap:yt,roughnessMap:D,anisotropy:R,anisotropyMap:vt,clearcoat:G,clearcoatMap:Tt,clearcoatNormalMap:ae,clearcoatRoughnessMap:ct,dispersion:j,iridescence:nt,iridescenceMap:Dt,iridescenceThicknessMap:Wt,sheen:K,sheenColorMap:qt,sheenRoughnessMap:It,specularMap:he,specularColorMap:Qt,specularIntensityMap:Ae,transmission:Ft,transmissionMap:O,thicknessMap:xt,gradientMap:q,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:bt,alphaHash:Mt,combine:b.combine,mapUv:re&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:wt&&v(b.lightMap.channel),bumpMapUv:st&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:ft&&v(b.displacementMap.channel),emissiveMapUv:Xt&&v(b.emissiveMap.channel),metalnessMapUv:yt&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:vt&&v(b.anisotropyMap.channel),clearcoatMapUv:Tt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(b.sheenRoughnessMap.channel),specularMapUv:he&&v(b.specularMap.channel),specularColorMapUv:Qt&&v(b.specularColorMap.channel),specularIntensityMapUv:Ae&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:xt&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(re||Q),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:De,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===Te,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===Te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(r.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=m[b.type];let A;if(S){const P=Xn[S];A=Uo.clone(P.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let P=0,z=h.length;P<z;P++){const I=h[P];if(I.cacheKey===S){A=I,++A.usedTimes;break}}return A===void 0&&(A=new d_(r,S,b,s),h.push(A)),A}function w(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function x_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function __(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function iu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function su(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,v,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||__),n.length>1&&n.sort(f||iu),i.length>1&&i.sort(f||iu)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function y_(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new su,r.set(n,[o])):i>=s.length?(o=new su,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function M_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Pt};break;case"SpotLight":e={position:new L,direction:new L,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new L,halfWidth:new L,halfHeight:new L};break}return r[t.id]=e,e}}}function b_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let S_=0;function w_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function T_(r){const t=new M_,e=b_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,s=new zt,o=new zt;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,_=0,x=0,M=0,w=0,E=0;c.sort(w_);for(let b=0,S=c.length;b<S;b++){const A=c[b],P=A.color,z=A.intensity,I=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*z,u+=P.g*z,f+=P.b*z;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],z);E++}else if(A.isDirectionalLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,k=e.get(A);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=F,d++}else if(A.isSpotLight){const F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(P).multiplyScalar(z),F.distance=I,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[v]=F;const H=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,H.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[v]=H.matrix,A.castShadow){const k=e.get(A);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=U,x++}v++}else if(A.isRectAreaLight){const F=t.get(A);F.color.copy(P).multiplyScalar(z),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=F,g++}else if(A.isPointLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){const H=A.shadow,k=e.get(A);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=A.shadow.matrix,_++}n.point[m]=F,m++}else if(A.isHemisphereLight){const F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(z),F.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[p]=F,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==M||T.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=M,T.numLightProbes=E,n.version=S_++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ru(r){const t=new T_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function A_(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new ru(r),t.set(i,[a])):s>=o.length?(a=new ru(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function C_(r,t,e){let n=new qo;const i=new $,s=new $,o=new pe,a=new Rm({depthPacking:Xd}),l=new Cm,c={},h=e.maxTextureSize,u={[Hn]:tn,[tn]:Hn,[un]:un},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:E_,fragmentShader:R_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new le;m.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ve(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let p=this.type;this.render=function(w,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=r.getRenderTarget(),S=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),P=r.state;P.setBlending(mi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const z=p!==ci&&this.type===ci,I=p===ci&&this.type!==ci;for(let U=0,F=w.length;U<F;U++){const H=w[U],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const Z=k.getFrameExtents();if(i.multiply(Z),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,k.mapSize.y=s.y)),k.map===null||z===!0||I===!0){const pt=this.type!==ci?{minFilter:cn,magFilter:cn}:{};k.map!==null&&k.map.dispose(),k.map=new pn(i.x,i.y,pt),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const it=k.getViewportCount();for(let pt=0;pt<it;pt++){const Gt=k.getViewport(pt);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),P.viewport(o),k.updateMatrices(H,pt),n=k.getFrustum(),x(E,T,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===ci&&y(k,T),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,S,A)};function y(w,E){const T=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(E,null,T,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(E,null,T,d,v,null)}function _(w,E,T,b){let S=null;const A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=S.uuid,z=E.uuid;let I=c[P];I===void 0&&(I={},c[P]=I);let U=I[z];U===void 0&&(U=S.clone(),I[z]=U,E.addEventListener("dispose",M)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ci?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=r.properties.get(S);P.light=T}return S}function x(w,E,T,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ci)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const z=t.update(w),I=w.material;if(Array.isArray(I)){const U=z.groups;for(let F=0,H=U.length;F<H;F++){const k=U[F],Z=I[k.materialIndex];if(Z&&Z.visible){const it=_(w,Z,b,S);w.onBeforeShadow(r,w,E,T,z,it,k),r.renderBufferDirect(T,null,z,it,w,k),w.onAfterShadow(r,w,E,T,z,it,k)}}}else if(I.visible){const U=_(w,I,b,S);w.onBeforeShadow(r,w,E,T,z,U,null),r.renderBufferDirect(T,null,z,U,w,null),w.onAfterShadow(r,w,E,T,z,U,null)}}const P=w.children;for(let z=0,I=P.length;z<I;z++)x(P[z],E,T,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(const T in c){const b=c[T],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const L_={[rl]:ol,[al]:hl,[ll]:ul,[Ls]:cl,[ol]:rl,[hl]:al,[ul]:ll,[cl]:Ls};function P_(r,t){function e(){let O=!1;const xt=new pe;let q=null;const Q=new pe(0,0,0,0);return{setMask:function(bt){q!==bt&&!O&&(r.colorMask(bt,bt,bt,bt),q=bt)},setLocked:function(bt){O=bt},setClear:function(bt,Mt,Zt,De,$e){$e===!0&&(bt*=De,Mt*=De,Zt*=De),xt.set(bt,Mt,Zt,De),Q.equals(xt)===!1&&(r.clearColor(bt,Mt,Zt,De),Q.copy(xt))},reset:function(){O=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,xt=!1,q=null,Q=null,bt=null;return{setReversed:function(Mt){if(xt!==Mt){const Zt=t.get("EXT_clip_control");xt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const De=bt;bt=null,this.setClear(De)}xt=Mt},getReversed:function(){return xt},setTest:function(Mt){Mt?ot(r.DEPTH_TEST):Ct(r.DEPTH_TEST)},setMask:function(Mt){q!==Mt&&!O&&(r.depthMask(Mt),q=Mt)},setFunc:function(Mt){if(xt&&(Mt=L_[Mt]),Q!==Mt){switch(Mt){case rl:r.depthFunc(r.NEVER);break;case ol:r.depthFunc(r.ALWAYS);break;case al:r.depthFunc(r.LESS);break;case Ls:r.depthFunc(r.LEQUAL);break;case ll:r.depthFunc(r.EQUAL);break;case cl:r.depthFunc(r.GEQUAL);break;case hl:r.depthFunc(r.GREATER);break;case ul:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){bt!==Mt&&(xt&&(Mt=1-Mt),r.clearDepth(Mt),bt=Mt)},reset:function(){O=!1,q=null,Q=null,bt=null,xt=!1}}}function i(){let O=!1,xt=null,q=null,Q=null,bt=null,Mt=null,Zt=null,De=null,$e=null;return{setTest:function(Me){O||(Me?ot(r.STENCIL_TEST):Ct(r.STENCIL_TEST))},setMask:function(Me){xt!==Me&&!O&&(r.stencilMask(Me),xt=Me)},setFunc:function(Me,Rn,ei){(q!==Me||Q!==Rn||bt!==ei)&&(r.stencilFunc(Me,Rn,ei),q=Me,Q=Rn,bt=ei)},setOp:function(Me,Rn,ei){(Mt!==Me||Zt!==Rn||De!==ei)&&(r.stencilOp(Me,Rn,ei),Mt=Me,Zt=Rn,De=ei)},setLocked:function(Me){O=Me},setClear:function(Me){$e!==Me&&(r.clearStencil(Me),$e=Me)},reset:function(){O=!1,xt=null,q=null,Q=null,bt=null,Mt=null,Zt=null,De=null,$e=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,M=null,w=null,E=new Pt(0,0,0),T=0,b=!1,S=null,A=null,P=null,z=null,I=null;const U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=H>=2);let Z=null,it={};const pt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),ce=new pe().fromArray(pt),Y=new pe().fromArray(Gt);function rt(O,xt,q,Q){const bt=new Uint8Array(4),Mt=r.createTexture();r.bindTexture(O,Mt),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<q;Zt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(xt,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,bt):r.texImage2D(xt+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,bt);return Mt}const St={};St[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),St[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),St[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(Ls),st(!1),Et(Oc),ot(r.CULL_FACE),N(mi);function ot(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function Ct(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Ot(O,xt){return u[O]!==xt?(r.bindFramebuffer(O,xt),u[O]=xt,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=xt),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=xt),!0):!1}function kt(O,xt){let q=d,Q=!1;if(O){q=f.get(xt),q===void 0&&(q=[],f.set(xt,q));const bt=O.textures;if(q.length!==bt.length||q[0]!==r.COLOR_ATTACHMENT0){for(let Mt=0,Zt=bt.length;Mt<Zt;Mt++)q[Mt]=r.COLOR_ATTACHMENT0+Mt;q.length=bt.length,Q=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,Q=!0);Q&&r.drawBuffers(q)}function re(O){return m!==O?(r.useProgram(O),m=O,!0):!1}const J={[qi]:r.FUNC_ADD,[gd]:r.FUNC_SUBTRACT,[vd]:r.FUNC_REVERSE_SUBTRACT};J[xd]=r.MIN,J[_d]=r.MAX;const at={[yd]:r.ZERO,[Xu]:r.ONE,[Md]:r.SRC_COLOR,[sl]:r.SRC_ALPHA,[Ed]:r.SRC_ALPHA_SATURATE,[Td]:r.DST_COLOR,[Sd]:r.DST_ALPHA,[bd]:r.ONE_MINUS_SRC_COLOR,[Po]:r.ONE_MINUS_SRC_ALPHA,[Ad]:r.ONE_MINUS_DST_COLOR,[wd]:r.ONE_MINUS_DST_ALPHA,[Rd]:r.CONSTANT_COLOR,[Cd]:r.ONE_MINUS_CONSTANT_COLOR,[Ld]:r.CONSTANT_ALPHA,[Pd]:r.ONE_MINUS_CONSTANT_ALPHA};function N(O,xt,q,Q,bt,Mt,Zt,De,$e,Me){if(O===mi){v===!0&&(Ct(r.BLEND),v=!1);return}if(v===!1&&(ot(r.BLEND),v=!0),O!==Wu){if(O!==g||Me!==b){if((p!==qi||x!==qi)&&(r.blendEquation(r.FUNC_ADD),p=qi,x=qi),Me)switch(O){case ws:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zi:r.blendFunc(r.ONE,r.ONE);break;case Bc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,M=null,w=null,E.set(0,0,0),T=0,g=O,b=Me}return}bt=bt||xt,Mt=Mt||q,Zt=Zt||Q,(xt!==p||bt!==x)&&(r.blendEquationSeparate(J[xt],J[bt]),p=xt,x=bt),(q!==y||Q!==_||Mt!==M||Zt!==w)&&(r.blendFuncSeparate(at[q],at[Q],at[Mt],at[Zt]),y=q,_=Q,M=Mt,w=Zt),(De.equals(E)===!1||$e!==T)&&(r.blendColor(De.r,De.g,De.b,$e),E.copy(De),T=$e),g=O,b=!1}function wt(O,xt){O.side===un?Ct(r.CULL_FACE):ot(r.CULL_FACE);let q=O.side===tn;xt&&(q=!q),st(q),O.blending===ws&&O.transparent===!1?N(mi):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):Ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){S!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),S=O)}function Et(O){O!==pd?(ot(r.CULL_FACE),O!==A&&(O===Oc?r.cullFace(r.BACK):O===md?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ct(r.CULL_FACE),A=O}function ft(O){O!==P&&(F&&r.lineWidth(O),P=O)}function Xt(O,xt,q){O?(ot(r.POLYGON_OFFSET_FILL),(z!==xt||I!==q)&&(r.polygonOffset(xt,q),z=xt,I=q)):Ct(r.POLYGON_OFFSET_FILL)}function yt(O){O?ot(r.SCISSOR_TEST):Ct(r.SCISSOR_TEST)}function D(O){O===void 0&&(O=r.TEXTURE0+U-1),Z!==O&&(r.activeTexture(O),Z=O)}function R(O,xt,q){q===void 0&&(Z===null?q=r.TEXTURE0+U-1:q=Z);let Q=it[q];Q===void 0&&(Q={type:void 0,texture:void 0},it[q]=Q),(Q.type!==O||Q.texture!==xt)&&(Z!==q&&(r.activeTexture(q),Z=q),r.bindTexture(O,xt||St[O]),Q.type=O,Q.texture=xt)}function G(){const O=it[Z];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(O){ce.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),ce.copy(O))}function It(O){Y.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function he(O,xt){let q=c.get(xt);q===void 0&&(q=new WeakMap,c.set(xt,q));let Q=q.get(O);Q===void 0&&(Q=r.getUniformBlockIndex(xt,O.name),q.set(O,Q))}function Qt(O,xt){const Q=c.get(xt).get(O);l.get(xt)!==Q&&(r.uniformBlockBinding(xt,Q,O.__bindingPointIndex),l.set(xt,Q))}function Ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,it={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,M=null,w=null,E=new Pt(0,0,0),T=0,b=!1,S=null,A=null,P=null,z=null,I=null,ce.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:Ct,bindFramebuffer:Ot,drawBuffers:kt,useProgram:re,setBlending:N,setMaterial:wt,setFlipSided:st,setCullFace:Et,setLineWidth:ft,setPolygonOffset:Xt,setScissorTest:yt,activeTexture:D,bindTexture:R,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:Dt,texImage3D:Wt,updateUBOMapping:he,uniformBlockBinding:Qt,texStorage2D:ae,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Ft,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:qt,viewport:It,reset:Ae}}function D_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return d?new OffscreenCanvas(D,R):Tr("canvas")}function v(D,R,G){let j=1;const nt=yt(D);if((nt.width>G||nt.height>G)&&(j=G/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(j*nt.width),Ft=Math.floor(j*nt.height);u===void 0&&(u=m(K,Ft));const vt=R?m(K,Ft):u;return vt.width=K,vt.height=Ft,vt.getContext("2d").drawImage(D,0,0,K,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Ft+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(D,R,G,j,nt=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=R;if(R===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),R===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),R===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),R===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),R===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),R===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),R===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),R===r.RGBA){const Ft=nt?Io:fe.getTransfer(j);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=Ft===Te?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(D,R){let G;return D?R===null||R===Ji||R===Is?G=r.DEPTH24_STENCIL8:R===On?G=r.DEPTH32F_STENCIL8:R===br&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ji||R===Is?G=r.DEPTH_COMPONENT24:R===On?G=r.DEPTH_COMPONENT32F:R===br&&(G=r.DEPTH_COMPONENT16),G}function M(D,R){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==cn&&D.minFilter!==ln?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){const R=D.target;R.removeEventListener("dispose",w),T(R),R.isVideoTexture&&h.delete(R)}function E(D){const R=D.target;R.removeEventListener("dispose",E),S(R)}function T(D){const R=n.get(D);if(R.__webglInit===void 0)return;const G=D.source,j=f.get(G);if(j){const nt=j[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(D),Object.keys(j).length===0&&f.delete(G)}n.remove(D)}function b(D){const R=n.get(D);r.deleteTexture(R.__webglTexture);const G=D.source,j=f.get(G);delete j[R.__cacheKey],o.memory.textures--}function S(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let nt=0;nt<R.__webglFramebuffer[j].length;nt++)r.deleteFramebuffer(R.__webglFramebuffer[j][nt]);else r.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)r.deleteFramebuffer(R.__webglFramebuffer[j]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=D.textures;for(let j=0,nt=G.length;j<nt;j++){const K=n.get(G[j]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(D)}let A=0;function P(){A=0}function z(){const D=A;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),A+=1,D}function I(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){const G=n.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){const j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,D,R);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+R)}function F(D,R){const G=n.get(D);if(D.version>0&&G.__version!==D.version){Y(G,D,R);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+R)}function H(D,R){const G=n.get(D);if(D.version>0&&G.__version!==D.version){Y(G,D,R);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+R)}function k(D,R){const G=n.get(D);if(D.version>0&&G.__version!==D.version){rt(G,D,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+R)}const Z={[$i]:r.REPEAT,[Ei]:r.CLAMP_TO_EDGE,[Do]:r.MIRRORED_REPEAT},it={[cn]:r.NEAREST,[ju]:r.NEAREST_MIPMAP_NEAREST,[cr]:r.NEAREST_MIPMAP_LINEAR,[ln]:r.LINEAR,[bo]:r.LINEAR_MIPMAP_NEAREST,[qn]:r.LINEAR_MIPMAP_LINEAR},pt={[Yd]:r.NEVER,[Qd]:r.ALWAYS,[jd]:r.LESS,[af]:r.LEQUAL,[Kd]:r.EQUAL,[Jd]:r.GEQUAL,[Zd]:r.GREATER,[$d]:r.NOTEQUAL};function Gt(D,R){if(R.type===On&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ln||R.magFilter===bo||R.magFilter===cr||R.magFilter===qn||R.minFilter===ln||R.minFilter===bo||R.minFilter===cr||R.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Z[R.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Z[R.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Z[R.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,it[R.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,it[R.minFilter]),R.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,pt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===cn||R.minFilter!==cr&&R.minFilter!==qn||R.type===On&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ce(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));const j=R.source;let nt=f.get(j);nt===void 0&&(nt={},f.set(j,nt));const K=I(R);if(K!==D.__cacheKey){nt[K]===void 0&&(nt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[K].usedTimes++;const Ft=nt[D.__cacheKey];Ft!==void 0&&(nt[D.__cacheKey].usedTimes--,Ft.usedTimes===0&&b(R)),D.__cacheKey=K,D.__webglTexture=nt[K].texture}return G}function Y(D,R,G){let j=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(j=r.TEXTURE_3D);const nt=ce(D,R),K=R.source;e.bindTexture(j,D.__webglTexture,r.TEXTURE0+G);const Ft=n.get(K);if(K.version!==Ft.__version||nt===!0){e.activeTexture(r.TEXTURE0+G);const vt=fe.getPrimaries(fe.workingColorSpace),Tt=R.colorSpace===Ai?null:fe.getPrimaries(R.colorSpace),ae=R.colorSpace===Ai||vt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ct=v(R.image,!1,i.maxTextureSize);ct=Xt(R,ct);const Dt=s.convert(R.format,R.colorSpace),Wt=s.convert(R.type);let qt=_(R.internalFormat,Dt,Wt,R.colorSpace,R.isVideoTexture);Gt(j,R);let It;const he=R.mipmaps,Qt=R.isVideoTexture!==!0,Ae=Ft.__version===void 0||nt===!0,O=K.dataReady,xt=M(R,ct);if(R.isDepthTexture)qt=x(R.format===Ns,R.type),Ae&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,qt,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,qt,ct.width,ct.height,0,Dt,Wt,null));else if(R.isDataTexture)if(he.length>0){Qt&&Ae&&e.texStorage2D(r.TEXTURE_2D,xt,qt,he[0].width,he[0].height);for(let q=0,Q=he.length;q<Q;q++)It=he[q],Qt?O&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Dt,Wt,It.data):e.texImage2D(r.TEXTURE_2D,q,qt,It.width,It.height,0,Dt,Wt,It.data);R.generateMipmaps=!1}else Qt?(Ae&&e.texStorage2D(r.TEXTURE_2D,xt,qt,ct.width,ct.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct.width,ct.height,Dt,Wt,ct.data)):e.texImage2D(r.TEXTURE_2D,0,qt,ct.width,ct.height,0,Dt,Wt,ct.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qt&&Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,qt,he[0].width,he[0].height,ct.depth);for(let q=0,Q=he.length;q<Q;q++)if(It=he[q],R.format!==fn)if(Dt!==null)if(Qt){if(O)if(R.layerUpdates.size>0){const bt=zh(It.width,It.height,R.format,R.type);for(const Mt of R.layerUpdates){const Zt=It.data.subarray(Mt*bt/It.data.BYTES_PER_ELEMENT,(Mt+1)*bt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,Mt,It.width,It.height,1,Dt,Zt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,It.width,It.height,ct.depth,Dt,It.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,qt,It.width,It.height,ct.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,It.width,It.height,ct.depth,Dt,Wt,It.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,qt,It.width,It.height,ct.depth,0,Dt,Wt,It.data)}else{Qt&&Ae&&e.texStorage2D(r.TEXTURE_2D,xt,qt,he[0].width,he[0].height);for(let q=0,Q=he.length;q<Q;q++)It=he[q],R.format!==fn?Dt!==null?Qt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Dt,It.data):e.compressedTexImage2D(r.TEXTURE_2D,q,qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?O&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Dt,Wt,It.data):e.texImage2D(r.TEXTURE_2D,q,qt,It.width,It.height,0,Dt,Wt,It.data)}else if(R.isDataArrayTexture)if(Qt){if(Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,qt,ct.width,ct.height,ct.depth),O)if(R.layerUpdates.size>0){const q=zh(ct.width,ct.height,R.format,R.type);for(const Q of R.layerUpdates){const bt=ct.data.subarray(Q*q/ct.data.BYTES_PER_ELEMENT,(Q+1)*q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,ct.width,ct.height,1,Dt,Wt,bt)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Dt,Wt,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,qt,ct.width,ct.height,ct.depth,0,Dt,Wt,ct.data);else if(R.isData3DTexture)Qt?(Ae&&e.texStorage3D(r.TEXTURE_3D,xt,qt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Dt,Wt,ct.data)):e.texImage3D(r.TEXTURE_3D,0,qt,ct.width,ct.height,ct.depth,0,Dt,Wt,ct.data);else if(R.isFramebufferTexture){if(Ae)if(Qt)e.texStorage2D(r.TEXTURE_2D,xt,qt,ct.width,ct.height);else{let q=ct.width,Q=ct.height;for(let bt=0;bt<xt;bt++)e.texImage2D(r.TEXTURE_2D,bt,qt,q,Q,0,Dt,Wt,null),q>>=1,Q>>=1}}else if(he.length>0){if(Qt&&Ae){const q=yt(he[0]);e.texStorage2D(r.TEXTURE_2D,xt,qt,q.width,q.height)}for(let q=0,Q=he.length;q<Q;q++)It=he[q],Qt?O&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Dt,Wt,It):e.texImage2D(r.TEXTURE_2D,q,qt,Dt,Wt,It);R.generateMipmaps=!1}else if(Qt){if(Ae){const q=yt(ct);e.texStorage2D(r.TEXTURE_2D,xt,qt,q.width,q.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Dt,Wt,ct)}else e.texImage2D(r.TEXTURE_2D,0,qt,Dt,Wt,ct);g(R)&&p(j),Ft.__version=K.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function rt(D,R,G){if(R.image.length!==6)return;const j=ce(D,R),nt=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+G);const K=n.get(nt);if(nt.version!==K.__version||j===!0){e.activeTexture(r.TEXTURE0+G);const Ft=fe.getPrimaries(fe.workingColorSpace),vt=R.colorSpace===Ai?null:fe.getPrimaries(R.colorSpace),Tt=R.colorSpace===Ai||Ft===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ae=R.isCompressedTexture||R.image[0].isCompressedTexture,ct=R.image[0]&&R.image[0].isDataTexture,Dt=[];for(let Q=0;Q<6;Q++)!ae&&!ct?Dt[Q]=v(R.image[Q],!0,i.maxCubemapSize):Dt[Q]=ct?R.image[Q].image:R.image[Q],Dt[Q]=Xt(R,Dt[Q]);const Wt=Dt[0],qt=s.convert(R.format,R.colorSpace),It=s.convert(R.type),he=_(R.internalFormat,qt,It,R.colorSpace),Qt=R.isVideoTexture!==!0,Ae=K.__version===void 0||j===!0,O=nt.dataReady;let xt=M(R,Wt);Gt(r.TEXTURE_CUBE_MAP,R);let q;if(ae){Qt&&Ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,he,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){q=Dt[Q].mipmaps;for(let bt=0;bt<q.length;bt++){const Mt=q[bt];R.format!==fn?qt!==null?Qt?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Mt.width,Mt.height,qt,Mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,he,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Mt.width,Mt.height,qt,It,Mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,he,Mt.width,Mt.height,0,qt,It,Mt.data)}}}else{if(q=R.mipmaps,Qt&&Ae){q.length>0&&xt++;const Q=yt(Dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,he,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ct){Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt[Q].width,Dt[Q].height,qt,It,Dt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,he,Dt[Q].width,Dt[Q].height,0,qt,It,Dt[Q].data);for(let bt=0;bt<q.length;bt++){const Zt=q[bt].image[Q].image;Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,Zt.width,Zt.height,qt,It,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,he,Zt.width,Zt.height,0,qt,It,Zt.data)}}else{Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,qt,It,Dt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,he,qt,It,Dt[Q]);for(let bt=0;bt<q.length;bt++){const Mt=q[bt];Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,qt,It,Mt.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,he,qt,It,Mt.image[Q])}}}g(R)&&p(r.TEXTURE_CUBE_MAP),K.__version=nt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function St(D,R,G,j,nt,K){const Ft=s.convert(G.format,G.colorSpace),vt=s.convert(G.type),Tt=_(G.internalFormat,Ft,vt,G.colorSpace),ae=n.get(R),ct=n.get(G);if(ct.__renderTarget=R,!ae.__hasExternalTextures){const Dt=Math.max(1,R.width>>K),Wt=Math.max(1,R.height>>K);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,Tt,Dt,Wt,R.depth,0,Ft,vt,null):e.texImage2D(nt,K,Tt,Dt,Wt,0,Ft,vt,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),Et(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,nt,ct.__webglTexture,0,st(R)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,nt,ct.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(D,R,G){if(r.bindRenderbuffer(r.RENDERBUFFER,D),R.depthBuffer){const j=R.depthTexture,nt=j&&j.isDepthTexture?j.type:null,K=x(R.stencilBuffer,nt),Ft=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=st(R);Et(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,K,R.width,R.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,K,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,K,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ft,r.RENDERBUFFER,D)}else{const j=R.textures;for(let nt=0;nt<j.length;nt++){const K=j[nt],Ft=s.convert(K.format,K.colorSpace),vt=s.convert(K.type),Tt=_(K.internalFormat,Ft,vt,K.colorSpace),ae=st(R);G&&Et(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,Tt,R.width,R.height):Et(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,Tt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(R.depthTexture);j.__renderTarget=R,(!j.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);const nt=j.__webglTexture,K=st(R);if(R.depthTexture.format===Ts)Et(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(R.depthTexture.format===Ns)Et(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ot(D){const R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const j=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),j){const nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=j}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(R.__webglFramebuffer,D)}else if(G){R.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[j]),R.__webglDepthbuffer[j]===void 0)R.__webglDepthbuffer[j]=r.createRenderbuffer(),ot(R.__webglDepthbuffer[j],D,!1);else{const nt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),ot(R.__webglDepthbuffer,D,!1);else{const j=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function kt(D,R,G){const j=n.get(D);R!==void 0&&St(j.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Ot(D)}function re(D){const R=D.texture,G=n.get(D),j=n.get(R);D.addEventListener("dispose",E);const nt=D.textures,K=D.isWebGLCubeRenderTarget===!0,Ft=nt.length>1;if(Ft||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=R.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)G.__webglFramebuffer[vt][Tt]=r.createFramebuffer()}else G.__webglFramebuffer[vt]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)G.__webglFramebuffer[vt]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Ft)for(let vt=0,Tt=nt.length;vt<Tt;vt++){const ae=n.get(nt[vt]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&Et(D)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<nt.length;vt++){const Tt=nt[vt];G.__webglColorRenderbuffer[vt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);const ae=s.convert(Tt.format,Tt.colorSpace),ct=s.convert(Tt.type),Dt=_(Tt.internalFormat,ae,ct,Tt.colorSpace,D.isXRRenderTarget===!0),Wt=st(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,Dt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)St(G.__webglFramebuffer[vt][Tt],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else St(G.__webglFramebuffer[vt],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(R)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let vt=0,Tt=nt.length;vt<Tt;vt++){const ae=nt[vt],ct=n.get(ae);e.bindTexture(r.TEXTURE_2D,ct.__webglTexture),Gt(r.TEXTURE_2D,ae),St(G.__webglFramebuffer,D,ae,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,0),g(ae)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let vt=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),Gt(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)St(G.__webglFramebuffer[Tt],D,R,r.COLOR_ATTACHMENT0,vt,Tt);else St(G.__webglFramebuffer,D,R,r.COLOR_ATTACHMENT0,vt,0);g(R)&&p(vt),e.unbindTexture()}D.depthBuffer&&Ot(D)}function J(D){const R=D.textures;for(let G=0,j=R.length;G<j;G++){const nt=R[G];if(g(nt)){const K=y(D),Ft=n.get(nt).__webglTexture;e.bindTexture(K,Ft),p(K),e.unbindTexture()}}}const at=[],N=[];function wt(D){if(D.samples>0){if(Et(D)===!1){const R=D.textures,G=D.width,j=D.height;let nt=r.COLOR_BUFFER_BIT;const K=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ft=n.get(D),vt=R.length>1;if(vt)for(let Tt=0;Tt<R.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),vt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ft.__webglColorRenderbuffer[Tt]);const ae=n.get(R[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ae,0)}r.blitFramebuffer(0,0,G,j,0,0,G,j,nt,r.NEAREST),l===!0&&(at.length=0,N.length=0,at.push(r.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(at.push(K),N.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<R.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,Ft.__webglColorRenderbuffer[Tt]);const ae=n.get(R[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,ae,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function st(D){return Math.min(i.maxSamples,D.samples)}function Et(D){const R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ft(D){const R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Xt(D,R){const G=D.colorSpace,j=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==en&&G!==Ai&&(fe.getTransfer(G)===Te?(j!==fn||nt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=kt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Et}function I_(r,t){function e(n,i=Ai){let s;const o=fe.getTransfer(i);if(n===Kn)return r.UNSIGNED_BYTE;if(n===ic)return r.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return r.BYTE;if(n===Zu)return r.SHORT;if(n===br)return r.UNSIGNED_SHORT;if(n===nc)return r.INT;if(n===Ji)return r.UNSIGNED_INT;if(n===On)return r.FLOAT;if(n===Bn)return r.HALF_FLOAT;if(n===Ju)return r.ALPHA;if(n===Qu)return r.RGB;if(n===fn)return r.RGBA;if(n===tf)return r.LUMINANCE;if(n===ef)return r.LUMINANCE_ALPHA;if(n===Ts)return r.DEPTH_COMPONENT;if(n===Ns)return r.DEPTH_STENCIL;if(n===Go)return r.RED;if(n===rc)return r.RED_INTEGER;if(n===nf)return r.RG;if(n===oc)return r.RG_INTEGER;if(n===ac)return r.RGBA_INTEGER;if(n===So||n===wo||n===To||n===Ao)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===So)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===So)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===yl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xl||n===_l)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===yl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Ll||n===Pl||n===Dl||n===Il||n===Nl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ml)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Ul||n===zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Eo)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sf||n===Fl||n===kl||n===Ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Eo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const N_={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`;class F_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:U_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k_ extends Hs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const v=new F_,g=e.getContextAttributes();let p=null,y=null;const _=[],x=[],M=new $;let w=null;const E=new an;E.viewport=new pe;const T=new an;T.viewport=new pe;const b=[E,T],S=new Km;let A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ua,_[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ua,_[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ua,_[Y]=rt),rt.getHandSpace()};function z(Y){const rt=x.indexOf(Y.inputSource);if(rt===-1)return;const St=_[rt];St!==void 0&&(St.update(Y.inputSource,Y.frame,c||o),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",U);for(let Y=0;Y<_.length;Y++){const rt=x[Y];rt!==null&&(x[Y]=null,_[Y].disconnect(rt))}A=null,P=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",I),i.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let St=null,ot=null,Ct=null;g.depth&&(Ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?Ns:Ts,ot=g.stencil?Is:Ji);const Ot={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new pn(f.textureWidth,f.textureHeight,{format:fn,type:Kn,depthTexture:new Sf(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Y){for(let rt=0;rt<Y.removed.length;rt++){const St=Y.removed[rt],ot=x.indexOf(St);ot>=0&&(x[ot]=null,_[ot].disconnect(St))}for(let rt=0;rt<Y.added.length;rt++){const St=Y.added[rt];let ot=x.indexOf(St);if(ot===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=x.length){x.push(St),ot=Ot;break}else if(x[Ot]===null){x[Ot]=St,ot=Ot;break}if(ot===-1)break}const Ct=_[ot];Ct&&Ct.connect(St)}}const F=new L,H=new L;function k(Y,rt,St){F.setFromMatrixPosition(rt.matrixWorld),H.setFromMatrixPosition(St.matrixWorld);const ot=F.distanceTo(H),Ct=rt.projectionMatrix.elements,Ot=St.projectionMatrix.elements,kt=Ct[14]/(Ct[10]-1),re=Ct[14]/(Ct[10]+1),J=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],N=(Ct[8]-1)/Ct[0],wt=(Ot[8]+1)/Ot[0],st=kt*N,Et=kt*wt,ft=ot/(-N+wt),Xt=ft*-N;if(rt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xt),Y.translateZ(ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const yt=kt+ft,D=re+ft,R=st-Xt,G=Et+(ot-Xt),j=J*re/D*yt,nt=at*re/D*yt;Y.projectionMatrix.makePerspective(R,G,j,nt,yt,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let rt=Y.near,St=Y.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(St=v.depthFar)),S.near=T.near=E.near=rt,S.far=T.far=E.far=St,(A!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,P=S.far),E.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,S.layers.mask=E.layers.mask|T.layers.mask;const ot=Y.parent,Ct=S.cameras;Z(S,ot);for(let Ot=0;Ot<Ct.length;Ot++)Z(Ct[Ot],ot);Ct.length===2?k(S,E,T):S.projectionMatrix.copy(E.projectionMatrix),it(Y,S,ot)};function it(Y,rt,St){St===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let pt=null;function Gt(Y,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ot=!1;St.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let Ot=0;Ot<St.length;Ot++){const kt=St[Ot];let re=null;if(d!==null)re=d.getViewport(kt);else{const at=u.getViewSubImage(f,kt);re=at.viewport,Ot===0&&(t.setRenderTargetTextures(y,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let J=b[Ot];J===void 0&&(J=new an,J.layers.enable(Ot),J.viewport=new pe,b[Ot]=J),J.matrix.fromArray(kt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(kt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(re.x,re.y,re.width,re.height),Ot===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(J)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Ot=u.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,i.renderState)}}for(let St=0;St<_.length;St++){const ot=x[St],Ct=_[St];ot!==null&&Ct!==void 0&&Ct.update(ot,rt,c||o)}pt&&pt(Y,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const ce=new kf;ce.setAnimationLoop(Gt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const Hi=new yn,O_=new zt;function B_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gf(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Hi.copy(x),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Hi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function H_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(m(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));const M=_.program;n.updateUBOMapping(y,M);const w=t.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){const _=u();y.__bindingPointIndex=_;const x=r.createBuffer(),M=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],x=y.uniforms,M=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let w=0,E=x.length;w<E;w++){const T=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,S=T.length;b<S;b++){const A=T[b];if(d(A,w,b,M)===!0){const P=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let U=0;U<z.length;U++){const F=z[U],H=v(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,P+I,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,_,x,M){const w=y.value,E=_+"_"+x;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{const T=M[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(y){const _=y.uniforms;let x=0;const M=16;for(let E=0,T=_.length;E<T;E++){const b=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,A=b.length;S<A;S++){const P=b[S],z=Array.isArray(P.value)?P.value:[P.value];for(let I=0,U=z.length;I<U;I++){const F=z[I],H=v(F),k=x%M,Z=k%H.boundary,it=k+Z;x+=Z,it!==0&&M-it<H.storage&&(x+=M-it),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=H.storage}}}const w=x%M;return w>0&&(x+=M-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class V_{constructor(t={}){const{canvas:e=gp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=gi,this.toneMappingExposure=1;const x=this;let M=!1,w=0,E=0,T=null,b=-1,S=null;const A=new pe,P=new pe;let z=null;const I=new Pt(0);let U=0,F=e.width,H=e.height,k=1,Z=null,it=null;const pt=new pe(0,0,F,H),Gt=new pe(0,0,F,H);let ce=!1;const Y=new qo;let rt=!1,St=!1;this.transmissionResolutionScale=1;const ot=new zt,Ct=new zt,Ot=new L,kt=new pe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function at(){return T===null?k:1}let N=n;function wt(C,B){return e.getContext(C,B)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ec}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){const B="webgl2";if(N=wt(B,C),N===null)throw wt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,Et,ft,Xt,yt,D,R,G,j,nt,K,Ft,vt,Tt,ae,ct,Dt,Wt,qt,It,he,Qt,Ae,O;function xt(){st=new $v(N),st.init(),Qt=new I_(N,st),Et=new Xv(N,st,t,Qt),ft=new P_(N,st),Et.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Xt=new tx(N),yt=new x_,D=new D_(N,st,ft,yt,Et,Qt,Xt),R=new Yv(x),G=new Zv(x),j=new a0(N),Ae=new Gv(N,j),nt=new Jv(N,j,Xt,Ae),K=new nx(N,nt,j,Xt),qt=new ex(N,Et,D),ct=new qv(yt),Ft=new v_(x,R,G,st,Et,Ae,ct),vt=new B_(x,yt),Tt=new y_,ae=new A_(st),Wt=new Vv(x,R,G,ft,K,d,l),Dt=new C_(x,K,Et),O=new H_(N,Xt,Et,ft),It=new Wv(N,st,Xt),he=new Qv(N,st,Xt),Xt.programs=Ft.programs,x.capabilities=Et,x.extensions=st,x.properties=yt,x.renderLists=Tt,x.shadowMap=Dt,x.state=ft,x.info=Xt}xt();const q=new k_(x,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=B,e.width=Math.floor(C*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(F*k,H*k).floor()},this.setDrawingBufferSize=function(C,B,W){F=C,H=B,k=W,e.width=Math.floor(C*W),e.height=Math.floor(B*W),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,B,W,X){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,B,W,X),ft.viewport(A.copy(pt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Gt)},this.setScissor=function(C,B,W,X){C.isVector4?Gt.set(C.x,C.y,C.z,C.w):Gt.set(C,B,W,X),ft.scissor(P.copy(Gt).multiplyScalar(k).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){ft.setScissorTest(ce=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){it=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(C=!0,B=!0,W=!0){let X=0;if(C){let V=!1;if(T!==null){const lt=T.texture.format;V=lt===ac||lt===oc||lt===rc}if(V){const lt=T.texture.type,_t=lt===Kn||lt===Ji||lt===br||lt===Is||lt===ic||lt===sc,Rt=Wt.getClearColor(),Nt=Wt.getClearAlpha(),Yt=Rt.r,jt=Rt.g,Bt=Rt.b;_t?(m[0]=Yt,m[1]=jt,m[2]=Bt,m[3]=Nt,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=Yt,v[1]=jt,v[2]=Bt,v[3]=Nt,N.clearBufferiv(N.COLOR,0,v))}else X|=N.COLOR_BUFFER_BIT}B&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Wt.dispose(),Tt.dispose(),ae.dispose(),yt.dispose(),R.dispose(),G.dispose(),K.dispose(),Ae.dispose(),O.dispose(),Ft.dispose(),q.dispose(),q.removeEventListener("sessionstart",Dc),q.removeEventListener("sessionend",Ic),Ni.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=Xt.autoReset,B=Dt.enabled,W=Dt.autoUpdate,X=Dt.needsUpdate,V=Dt.type;xt(),Xt.autoReset=C,Dt.enabled=B,Dt.autoUpdate=W,Dt.needsUpdate=X,Dt.type=V}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Zt(C){const B=C.target;B.removeEventListener("dispose",Zt),De(B)}function De(C){$e(C),yt.remove(C)}function $e(C){const B=yt.get(C).programs;B!==void 0&&(B.forEach(function(W){Ft.releaseProgram(W)}),C.isShaderMaterial&&Ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,W,X,V,lt){B===null&&(B=re);const _t=V.isMesh&&V.matrixWorld.determinant()<0,Rt=ld(C,B,W,X,V);ft.setMaterial(X,_t);let Nt=W.index,Yt=1;if(X.wireframe===!0){if(Nt=nt.getWireframeAttribute(W),Nt===void 0)return;Yt=2}const jt=W.drawRange,Bt=W.attributes.position;let de=jt.start*Yt,_e=(jt.start+jt.count)*Yt;lt!==null&&(de=Math.max(de,lt.start*Yt),_e=Math.min(_e,(lt.start+lt.count)*Yt)),Nt!==null?(de=Math.max(de,0),_e=Math.min(_e,Nt.count)):Bt!=null&&(de=Math.max(de,0),_e=Math.min(_e,Bt.count));const ke=_e-de;if(ke<0||ke===1/0)return;Ae.setup(V,X,Rt,W,Nt);let Ie,me=It;if(Nt!==null&&(Ie=j.get(Nt),me=he,me.setIndex(Ie)),V.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*at()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(V.isLine){let Ht=X.linewidth;Ht===void 0&&(Ht=1),ft.setLineWidth(Ht*at()),V.isLineSegments?me.setMode(N.LINES):V.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else V.isPoints?me.setMode(N.POINTS):V.isSprite&&me.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Ke=V._multiDrawCounts,ye=V._multiDrawCount,Cn=Nt?j.get(Nt).bytesPerElement:1,ns=yt.get(X).currentProgram.getUniforms();for(let mn=0;mn<ye;mn++)ns.setValue(N,"_gl_DrawID",mn),me.render(Ht[mn]/Cn,Ke[mn])}else if(V.isInstancedMesh)me.renderInstances(de,ke,V.count);else if(W.isInstancedBufferGeometry){const Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ke=Math.min(W.instanceCount,Ht);me.renderInstances(de,ke,Ke)}else me.render(de,ke)};function Me(C,B,W){C.transparent===!0&&C.side===un&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,Ir(C,B,W),C.side=Hn,C.needsUpdate=!0,Ir(C,B,W),C.side=un):Ir(C,B,W)}this.compile=function(C,B,W=null){W===null&&(W=C),p=ae.get(W),p.init(B),_.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==W&&C.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const X=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const lt=V.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){const Rt=lt[_t];Me(Rt,W,V),X.add(Rt)}else Me(lt,W,V),X.add(lt)}),_.pop(),p=null,X},this.compileAsync=function(C,B,W=null){const X=this.compile(C,B,W);return new Promise(V=>{function lt(){if(X.forEach(function(_t){yt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){V(C);return}setTimeout(lt,10)}st.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Rn=null;function ei(C){Rn&&Rn(C)}function Dc(){Ni.stop()}function Ic(){Ni.start()}const Ni=new kf;Ni.setAnimationLoop(ei),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){Rn=C,q.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},q.addEventListener("sessionstart",Dc),q.addEventListener("sessionend",Ic),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,T),p=ae.get(C,_.length),p.init(B),_.push(p),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),St=this.localClippingEnabled,rt=ct.init(this.clippingPlanes,St),g=Tt.get(C,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){const lt=x.xr.getDepthSensingMesh();lt!==null&&Jo(lt,B,-1/0,x.sortObjects)}Jo(C,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Z,it),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Wt.addToRenderList(g,C),this.info.render.frame++,rt===!0&&ct.beginShadows();const W=p.state.shadowsArray;Dt.render(W,C,B),rt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){const lt=B.cameras;if(V.length>0)for(let _t=0,Rt=lt.length;_t<Rt;_t++){const Nt=lt[_t];Uc(X,V,C,Nt)}J&&Wt.render(C);for(let _t=0,Rt=lt.length;_t<Rt;_t++){const Nt=lt[_t];Nc(g,C,Nt,Nt.viewport)}}else V.length>0&&Uc(X,V,C,B),J&&Wt.render(C),Nc(g,C,B);T!==null&&E===0&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,B),Ae.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],rt===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Jo(C,B,W,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){X&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ct);const _t=K.update(C),Rt=C.material;Rt.visible&&g.push(C,_t,Rt,W,kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){const _t=K.update(C),Rt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),kt.copy(_t.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(Ct)),Array.isArray(Rt)){const Nt=_t.groups;for(let Yt=0,jt=Nt.length;Yt<jt;Yt++){const Bt=Nt[Yt],de=Rt[Bt.materialIndex];de&&de.visible&&g.push(C,_t,de,W,kt.z,Bt)}}else Rt.visible&&g.push(C,_t,Rt,W,kt.z,null)}}const lt=C.children;for(let _t=0,Rt=lt.length;_t<Rt;_t++)Jo(lt[_t],B,W,X)}function Nc(C,B,W,X){const V=C.opaque,lt=C.transmissive,_t=C.transparent;p.setupLightsView(W),rt===!0&&ct.setGlobalState(x.clippingPlanes,W),X&&ft.viewport(A.copy(X)),V.length>0&&Dr(V,B,W),lt.length>0&&Dr(lt,B,W),_t.length>0&&Dr(_t,B,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Uc(C,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new pn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Bn:Kn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const lt=p.state.transmissionRenderTarget[X.id],_t=X.viewport||A;lt.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const Rt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(I),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),J&&Wt.render(W);const Nt=x.toneMapping;x.toneMapping=gi;const Yt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),rt===!0&&ct.setGlobalState(x.clippingPlanes,X),Dr(C,W,X),D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt),st.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Bt=0,de=B.length;Bt<de;Bt++){const _e=B[Bt],ke=_e.object,Ie=_e.geometry,me=_e.material,Ht=_e.group;if(me.side===un&&ke.layers.test(X.layers)){const Ke=me.side;me.side=tn,me.needsUpdate=!0,zc(ke,W,X,Ie,me,Ht),me.side=Ke,me.needsUpdate=!0,jt=!0}}jt===!0&&(D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt))}x.setRenderTarget(Rt),x.setClearColor(I,U),Yt!==void 0&&(X.viewport=Yt),x.toneMapping=Nt}function Dr(C,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let V=0,lt=C.length;V<lt;V++){const _t=C[V],Rt=_t.object,Nt=_t.geometry,Yt=X===null?_t.material:X,jt=_t.group;Rt.layers.test(W.layers)&&zc(Rt,B,W,Nt,Yt,jt)}}function zc(C,B,W,X,V,lt){C.onBeforeRender(x,B,W,X,V,lt),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,B,W,X,C,lt),V.transparent===!0&&V.side===un&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,x.renderBufferDirect(W,B,X,V,C,lt),V.side=Hn,V.needsUpdate=!0,x.renderBufferDirect(W,B,X,V,C,lt),V.side=un):x.renderBufferDirect(W,B,X,V,C,lt),C.onAfterRender(x,B,W,X,V,lt)}function Ir(C,B,W){B.isScene!==!0&&(B=re);const X=yt.get(C),V=p.state.lights,lt=p.state.shadowsArray,_t=V.state.version,Rt=Ft.getParameters(C,V.state,lt,B,W),Nt=Ft.getProgramCacheKey(Rt);let Yt=X.programs;X.environment=C.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(C.isMeshStandardMaterial?G:R).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",Zt),Yt=new Map,X.programs=Yt);let jt=Yt.get(Nt);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===_t)return kc(C,Rt),jt}else Rt.uniforms=Ft.getUniforms(C),C.onBeforeCompile(Rt,x),jt=Ft.acquireProgram(Rt,Nt),Yt.set(Nt,jt),X.uniforms=Rt.uniforms;const Bt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=ct.uniform),kc(C,Rt),X.needsLights=hd(C),X.lightsStateVersion=_t,X.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.directionalShadowMap.value=V.state.directionalShadowMap,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotShadowMap.value=V.state.spotShadowMap,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMap.value=V.state.pointShadowMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=jt,X.uniformsList=null,jt}function Fc(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=Ro.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function kc(C,B){const W=yt.get(C);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function ld(C,B,W,X,V){B.isScene!==!0&&(B=re),D.resetTextureUnits();const lt=B.fog,_t=X.isMeshStandardMaterial?B.environment:null,Rt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:en,Nt=(X.isMeshStandardMaterial?G:R).get(X.envMap||_t),Yt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!W.morphAttributes.position,de=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color;let ke=gi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ke=x.toneMapping);const Ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=Ie!==void 0?Ie.length:0,Ht=yt.get(X),Ke=p.state.lights;if(rt===!0&&(St===!0||C!==S)){const nn=C===S&&X.id===b;ct.setState(X,C,nn)}let ye=!1;X.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ke.state.version||Ht.outputColorSpace!==Rt||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==Nt||X.fog===!0&&Ht.fog!==lt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==Yt||Ht.vertexTangents!==jt||Ht.morphTargets!==Bt||Ht.morphNormals!==de||Ht.morphColors!==_e||Ht.toneMapping!==ke||Ht.morphTargetsCount!==me)&&(ye=!0):(ye=!0,Ht.__version=X.version);let Cn=Ht.currentProgram;ye===!0&&(Cn=Ir(X,B,V));let ns=!1,mn=!1,qs=!1;const Re=Cn.getUniforms(),Mn=Ht.uniforms;if(ft.useProgram(Cn.program)&&(ns=!0,mn=!0,qs=!0),X.id!==b&&(b=X.id,mn=!0),ns||S!==C){ft.buffers.depth.getReversed()?(ot.copy(C.projectionMatrix),xp(ot),_p(ot),Re.setValue(N,"projectionMatrix",ot)):Re.setValue(N,"projectionMatrix",C.projectionMatrix),Re.setValue(N,"viewMatrix",C.matrixWorldInverse);const hn=Re.map.cameraPosition;hn!==void 0&&hn.setValue(N,Ot.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&Re.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Re.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,mn=!0,qs=!0)}if(V.isSkinnedMesh){Re.setOptional(N,V,"bindMatrix"),Re.setOptional(N,V,"bindMatrixInverse");const nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Re.setValue(N,"boneTexture",nn.boneTexture,D))}V.isBatchedMesh&&(Re.setOptional(N,V,"batchingTexture"),Re.setValue(N,"batchingTexture",V._matricesTexture,D),Re.setOptional(N,V,"batchingIdTexture"),Re.setValue(N,"batchingIdTexture",V._indirectTexture,D),Re.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Re.setValue(N,"batchingColorTexture",V._colorsTexture,D));const bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&qt.update(V,W,Cn),(mn||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,Re.setValue(N,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mn.envMap.value=Nt,Mn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),mn&&(Re.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&cd(Mn,qs),lt&&X.fog===!0&&vt.refreshFogUniforms(Mn,lt),vt.refreshMaterialUniforms(Mn,X,k,H,p.state.transmissionRenderTarget[C.id]),Ro.upload(N,Fc(Ht),Mn,D)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ro.upload(N,Fc(Ht),Mn,D),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Re.setValue(N,"center",V.center),Re.setValue(N,"modelViewMatrix",V.modelViewMatrix),Re.setValue(N,"normalMatrix",V.normalMatrix),Re.setValue(N,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const nn=X.uniformsGroups;for(let hn=0,Qo=nn.length;hn<Qo;hn++){const Ui=nn[hn];O.update(Ui,Cn),O.bind(Ui,Cn)}}return Cn}function cd(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function hd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,W){yt.get(C.texture).__webglTexture=B,yt.get(C.depthTexture).__webglTexture=W;const X=yt.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){const W=yt.get(C);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const ud=N.createFramebuffer();this.setRenderTarget=function(C,B=0,W=0){T=C,w=B,E=W;let X=!0,V=null,lt=!1,_t=!1;if(C){const Nt=yt.get(C);if(Nt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Nt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Nt.__hasExternalTextures)D.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&yt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(_t=!0);const jt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[B])?V=jt[B][W]:V=jt[B],lt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?V=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?V=jt[W]:V=jt,A.copy(C.viewport),P.copy(C.scissor),z=C.scissorTest}else A.copy(pt).multiplyScalar(k).floor(),P.copy(Gt).multiplyScalar(k).floor(),z=ce;if(W!==0&&(V=ud),ft.bindFramebuffer(N.FRAMEBUFFER,V)&&X&&ft.drawBuffers(C,V),ft.viewport(A),ft.scissor(P),ft.setScissorTest(z),lt){const Nt=yt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,W)}else if(_t){const Nt=yt.get(C.texture),Yt=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,W,Yt)}else if(C!==null&&W!==0){const Nt=yt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(C,B,W,X,V,lt,_t){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){ft.bindFramebuffer(N.FRAMEBUFFER,Rt);try{const Nt=C.texture,Yt=Nt.format,jt=Nt.type;if(!Et.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&W>=0&&W<=C.height-V&&N.readPixels(B,W,X,V,Qt.convert(Yt),Qt.convert(jt),lt)}finally{const Nt=T!==null?yt.get(T).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,B,W,X,V,lt,_t){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){const Nt=C.texture,Yt=Nt.format,jt=Nt.type;if(!Et.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-X&&W>=0&&W<=C.height-V){ft.bindFramebuffer(N.FRAMEBUFFER,Rt);const Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(B,W,X,V,Qt.convert(Yt),Qt.convert(jt),0);const de=T!==null?yt.get(T).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,de);const _e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await vp(N,_e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(Bt),N.deleteSync(_e),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,W=0){C.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);const X=Math.pow(2,-W),V=Math.floor(C.image.width*X),lt=Math.floor(C.image.height*X),_t=B!==null?B.x:0,Rt=B!==null?B.y:0;D.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,_t,Rt,V,lt),ft.unbindTexture()};const fd=N.createFramebuffer(),dd=N.createFramebuffer();this.copyTextureToTexture=function(C,B,W=null,X=null,V=0,lt=null){C.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],B=arguments[2],lt=arguments[3]||0,W=null),lt===null&&(V!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=V,V=0):lt=0);let _t,Rt,Nt,Yt,jt,Bt,de,_e,ke;const Ie=C.isCompressedTexture?C.mipmaps[lt]:C.image;if(W!==null)_t=W.max.x-W.min.x,Rt=W.max.y-W.min.y,Nt=W.isBox3?W.max.z-W.min.z:1,Yt=W.min.x,jt=W.min.y,Bt=W.isBox3?W.min.z:0;else{const bn=Math.pow(2,-V);_t=Math.floor(Ie.width*bn),Rt=Math.floor(Ie.height*bn),C.isDataArrayTexture?Nt=Ie.depth:C.isData3DTexture?Nt=Math.floor(Ie.depth*bn):Nt=1,Yt=0,jt=0,Bt=0}X!==null?(de=X.x,_e=X.y,ke=X.z):(de=0,_e=0,ke=0);const me=Qt.convert(B.format),Ht=Qt.convert(B.type);let Ke;B.isData3DTexture?(D.setTexture3D(B,0),Ke=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),Ke=N.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),Ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const ye=N.getParameter(N.UNPACK_ROW_LENGTH),Cn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ns=N.getParameter(N.UNPACK_SKIP_PIXELS),mn=N.getParameter(N.UNPACK_SKIP_ROWS),qs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ie.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);const Re=C.isDataArrayTexture||C.isData3DTexture,Mn=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){const bn=yt.get(C),nn=yt.get(B),hn=yt.get(bn.__renderTarget),Qo=yt.get(nn.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,hn.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let Ui=0;Ui<Nt;Ui++)Re&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,V,Bt+Ui),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(B).__webglTexture,lt,ke+Ui)),N.blitFramebuffer(Yt,jt,_t,Rt,de,_e,_t,Rt,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||yt.has(C)){const bn=yt.get(C),nn=yt.get(B);ft.bindFramebuffer(N.READ_FRAMEBUFFER,fd),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,dd);for(let hn=0;hn<Nt;hn++)Re?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bn.__webglTexture,V,Bt+hn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bn.__webglTexture,V),Mn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nn.__webglTexture,lt,ke+hn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nn.__webglTexture,lt),V!==0?N.blitFramebuffer(Yt,jt,_t,Rt,de,_e,_t,Rt,N.COLOR_BUFFER_BIT,N.NEAREST):Mn?N.copyTexSubImage3D(Ke,lt,de,_e,ke+hn,Yt,jt,_t,Rt):N.copyTexSubImage2D(Ke,lt,de,_e,Yt,jt,_t,Rt);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ke,lt,de,_e,ke,_t,Rt,Nt,me,Ht,Ie.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,lt,de,_e,ke,_t,Rt,Nt,me,Ie.data):N.texSubImage3D(Ke,lt,de,_e,ke,_t,Rt,Nt,me,Ht,Ie):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,lt,de,_e,_t,Rt,me,Ht,Ie.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,lt,de,_e,Ie.width,Ie.height,me,Ie.data):N.texSubImage2D(N.TEXTURE_2D,lt,de,_e,_t,Rt,me,Ht,Ie);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Cn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ns),N.pixelStorei(N.UNPACK_SKIP_ROWS,mn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qs),lt===0&&B.generateMipmaps&&N.generateMipmap(Ke),ft.unbindTexture()},this.copyTextureToTexture3D=function(C,B,W=null,X=null,V=0){return C.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],B=arguments[3],V=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,W,X,V)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),ft.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,ft.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Lt=(r,t,e)=>r<t?t:r>e?e:r,ie=r=>Lt(r,0,1),dt=(r,t,e)=>r+(t-r)*e,et=(r,t,e)=>{const n=ie((e-r)/(t-r));return n*n*(3-2*n)},ue=(r,t)=>1-Math.exp(-r*t),Ue=Math.PI*2,we=Math.PI/180;function $o(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const hi=new Uint8Array(512);{const r=$o(1944),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){const n=Math.floor(r()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)hi[e]=t[e&255]}const ur=new Float32Array(256),fr=new Float32Array(256);for(let r=0;r<256;r++)ur[r]=Math.cos(r/256*Ue)*1.42,fr[r]=Math.sin(r/256*Ue)*1.42;function Fe(r,t,e=256){const n=Math.floor(r),i=Math.floor(t),s=r-n,o=t-i,a=(n%e+e)%e,l=(i%e+e)%e,c=(a+1)%e,h=(l+1)%e,u=s*s*s*(s*(s*6-15)+10),f=o*o*o*(o*(o*6-15)+10),d=hi[hi[a]+l],m=hi[hi[c]+l],v=hi[hi[a]+h],g=hi[hi[c]+h],p=ur[d]*s+fr[d]*o,y=ur[m]*(s-1)+fr[m]*o,_=ur[v]*s+fr[v]*(o-1),x=ur[g]*(s-1)+fr[g]*(o-1);return dt(dt(p,y,u),dt(_,x,u),f)}function ho(r,t,e,n=.5){let i=.5,s=0;for(let o=0;o<e;o++)s+=i*Fe(r,t),r=r*2.03+17.1,t=t*2.03+9.7,i*=n;return s}function G_(r,t,e){let n=.5,i=0,s=1;for(let o=0;o<e;o++){const a=Fe(r,t);let l=1-Math.sqrt(a*a+.0025)*1.35;l=l<0?0:l*l,i+=l*n*s,s=l,r=r*2.07+31.3,t=t*2.07+11.9,n*=.5}return i}class W_{ctx=null;master;noise;wind;carve;grind;hum;unlock(){if(this.ctx){this.ctx.resume().catch(()=>{});return}try{const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=.55;const e=t.createDynamicsCompressor();this.master.connect(e).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const n=this.noise.getChannelData(0);let i=0;for(let s=0;s<n.length;s++){const o=Math.random()*2-1;i=i*.86+o*.14,n[s]=o*.45+i*1.5}this.wind=this.loop("bandpass",420,.6),this.carve=this.loop("bandpass",2300,.55),this.grind=this.loop("bandpass",3400,7),this.hum=t.createGain(),this.hum.gain.value=0;for(const[s,o]of[[58,.5],[87.4,.25],[175,.1]]){const a=t.createOscillator();a.type="triangle",a.frequency.value=s;const l=t.createGain();l.gain.value=o,a.connect(l).connect(this.hum),a.start()}this.hum.connect(this.master),t.resume().catch(()=>{})}catch{this.ctx=null}}loop(t,e,n){const i=this.ctx,s=i.createBufferSource();s.buffer=this.noise,s.loop=!0;const o=i.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;const a=i.createGain();return a.gain.value=0,s.connect(o).connect(a).connect(this.master),s.start(0,Math.random()*2),{g:a,f:o}}update(t){const e=this.ctx;if(!e)return;const n=e.currentTime,i=t.paused?0:1,s=ie(t.speed/34),o=1-t.slow*.45;this.wind.g.gain.setTargetAtTime(i*(.025+s*s*.6)*(t.lift?1.4:1),n,.12),this.wind.f.frequency.setTargetAtTime((260+s*950)*o,n,.12),this.carve.g.gain.setTargetAtTime(i*(t.ground?ie(t.speed/14)*(.05+.42*t.edge):0),n,.05),this.carve.f.frequency.setTargetAtTime((t.powder>.5?750:2100)+t.edge*900,n,.08),this.grind.g.gain.setTargetAtTime(i*(t.rail?.32:0),n,.02),this.hum.gain.setTargetAtTime(i*(t.lift?.09:0),n,.3)}hit(t,e,n,i,s="lowpass"){const o=this.ctx;if(!o)return;const a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type=s,l.frequency.value=t,l.Q.value=e;const c=o.createGain();c.gain.setValueAtTime(n,o.currentTime),c.gain.exponentialRampToValueAtTime(6e-4,o.currentTime+i),a.connect(l).connect(c).connect(this.master),a.start(o.currentTime,Math.random()*2,i+.05)}tone(t,e,n,i,s="sine",o=0){const a=this.ctx;if(!a)return;const l=a.currentTime+o,c=a.createOscillator();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i);const h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.008),h.gain.exponentialRampToValueAtTime(5e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.05)}pop(){this.hit(1500,.8,.4,.13,"bandpass"),this.tone(170,330,.16,.12)}stomp(t,e){const n=Lt(t/10,.25,1);this.tone(120,38,.85*n,.28),this.hit(900,.6,.75*n,.32),e&&[523,784,1047].forEach((i,s)=>this.tone(i,i,.07,.4,"triangle",.05+s*.055))}clank(){for(const t of[612,1377,2210,3140])this.tone(t,t*.985,.13,.3,"triangle");this.hit(4200,3,.3,.08,"bandpass")}bail(){this.hit(480,.6,.95,.7),this.tone(92,34,.6,.4)}slow(t){this.tone(t?260:70,t?62:230,.22,.42)}click(){this.tone(880,1180,.05,.05,"triangle")}}const uo=Math.PI/180,za=(r,t,e,n,i)=>({x:r+Math.cos(e*uo)*n-Math.sin(e*uo)*i,z:t+Math.sin(e*uo)*n+Math.cos(e*uo)*i,deg:e}),fo={hlidarfjall:{id:"hlidarfjall",short:"Hlíðarfjall",place:"Akureyri",mainLift:"Fjarkinn",mainLiftAcc:"Fjarkann",summitLift:"Fjallkonan",summitPiste:"Norðurbakki",summitName:"Fjallkonan · Toppur",vistaDeg:-21,sun:{golden:24,midday:72,aurora:150},cloudY:150,rockiness:.8,seed:3,land:"fjord",gullies:[],zones:[{kind:"bigair",x:-240,z:-660,deg:10,len:480,half:28},{kind:"rails",...za(-240,-660,10,40,56),len:300,half:13},{kind:"halfpipe",...za(-240,-660,10,50,-84),len:270,half:22},{kind:"cliff",x:-580,z:-580,deg:0,len:250,half:48}],extraSigns:[],links:[{name:"",difficulty:"intermediate",points:[[-1098,122],[-1010,112],[-923.6,118.9]]}],liftElev:{Fjallkonan:[0,1014],Fjarkinn:[0,700]},lodges:[{name:"Skíðahótelið",kind:"base",x:951,z:-205,deg:155,elev:506},{name:"Strýtuskáli",kind:"summit",x:-205,z:-40,deg:180,elev:700}]},blafjoll:{id:"blafjoll",short:"Bláfjöll",place:"Höfuðborgarsvæðið",mainLift:"Kóngurinn",mainLiftAcc:"Kónginn",summitLift:"Kóngurinn",summitPiste:"Öxlin",summitName:"Kóngurinn · Toppur",vistaDeg:-124,sun:{golden:166,midday:118,aurora:60},cloudY:30,rockiness:1.5,seed:11,land:"lava",gullies:[{name:"Kóngsgil",piste:"Gilið",reach:150,gain:5},{name:"Suðurgil",piste:"Gosinn",reach:140,gain:5}],zones:[{kind:"bigair",x:-40,z:-165,deg:200,len:480,half:28},{kind:"rails",...za(-40,-165,200,30,56),len:300,half:13},{kind:"halfpipe",x:120,z:-460,deg:180,len:270,half:22},{kind:"cliff",x:840,z:-480,deg:200,len:250,half:48}],extraSigns:[{name:"Kóngsgil",x:92,z:190},{name:"Suðurgil",x:-290,z:690},{name:"Eldborgargil",x:560,z:-700}],links:[],liftElev:{Kóngurinn:[460,683],Drottningin:[455,670],Gosinn:[510,665]},lodges:[{name:"Bláfjallaskáli",kind:"base",style:"low",x:-690,z:-372,deg:-129}]}},Ss=r=>({x:r[0],z:r[1]}),Fa=(r,t)=>$o((r==="hlidarfjall"?100:900)+t*7919);function ou(r){const t=atob(r),e=new Float32Array(t.length>>1);for(let n=0;n<e.length;n++)e[n]=(t.charCodeAt(n*2)|t.charCodeAt(n*2+1)<<8)/10-100;return e}let po=null;function X_(){return po??=fetch("./data/resorts.json").then(r=>{if(!r.ok)throw new Error(`resorts.json: HTTP ${r.status}`);return r.json()}),po.catch(()=>{po=null}),po}const At=1600,Be=4,gt=At*2/Be+1,er=13,q_=30,Rs=[{size:"S",lip:95,u:-17.5,hw:4,h:1.3,run:8,gap:5,land:24},{size:"L",lip:95,u:0,hw:6,h:3.6,run:14,gap:14,land:46},{size:"M",lip:95,u:17.5,hw:4.5,h:2.2,run:11,gap:9,land:34},{size:"XL",lip:285,u:0,hw:8,h:6.2,run:20,gap:26,land:78}],Tc=[{kind:"rainbow",name:"Regnbogabox",s:52,u:0,len:13,width:.7,pts:[[0,.75],[3,1.45],[6.5,1.9],[10,1.45],[13,.75]]},{kind:"flatdown",name:"Flat-Down",s:104,u:4,len:15,width:.14,pts:[[0,.8],[7.5,1.7],[15,.7]]},{kind:"box",name:"Battleship",s:104,u:-5,len:14,width:1,pts:[[0,.8],[14,.8]]},{kind:"kink",name:"Kink",s:168,u:0,len:18,width:.14,pts:[[0,.85],[5,1.35],[9,1],[13,1.4],[18,.6]]}],ge={flat:3.4,r:6.7,lip:9.9,top:3.4,floor:-3.1,deck:14,start:22,end:245},dr={edge:92,drop:12,catch:9.5};class Y_{constructor(t){this.cfg=t,this.kind=t.kind,this.dx=Math.cos(t.deg*we),this.dz=Math.sin(t.deg*we),this.len=t.len,this.half=t.half}kind;dx;dz;len;half;h0=0;grade=0;s(t,e){return(t-this.cfg.x)*this.dx+(e-this.cfg.z)*this.dz}u(t,e){return-(t-this.cfg.x)*this.dz+(e-this.cfg.z)*this.dx}at(t,e){return{x:this.cfg.x+this.dx*t-this.dz*e,z:this.cfg.z+this.dz*t+this.dx*e}}plane(t){return this.h0-this.grade*t}sdf(t,e){const n=Math.max(-t,t-this.len),i=Math.abs(e)-this.half;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}cliffEdge(t){return dr.edge+Fe(t*.045+4.2,1.7)*11+Fe(t*.19,8.1)*2.4}cliffDrop(t){return dr.drop*(.62+.38*et(26,8,Math.abs(t+3)))*et(47,38,Math.abs(t))}feature(t,e){if(t<0||t>this.len||Math.abs(e)>this.half)return 0;switch(this.kind){case"bigair":{let n=0;for(const i of Rs){const s=Math.abs(e-i.u);if(s>i.hw+7)continue;const o=t-i.lip;if(o<=0&&o>-i.run){const a=1+o/i.run;n=Math.max(n,i.h*(.12*a+.88*a*a)*et(i.hw+.7,i.hw,s))}else if(o>0&&o<i.gap+i.land){const a=i.h*.74,l=ie((o-i.gap)/i.land);n=Math.max(n,a*(1-l*l*(3-2*l))*et(i.hw+6.5,i.hw+2,s))}}return n}case"rails":{let n=0;for(const i of Tc){const s=t-(i.s-.35),o=Math.abs(e-i.u);if(s<=0&&s>-4.5&&o<1.9){const a=1+s/4.5;n=Math.max(n,i.pts[0][1]*.92*a*a*et(1.8,1.4,o))}}return n}case"halfpipe":{const n=ge,i=et(0,n.start,t)*et(this.len,n.end-4,t),s=Math.abs(e);let o;if(s<n.flat)o=n.floor;else if(s<n.lip){const a=s-n.flat;o=n.floor+n.r-Math.sqrt(Math.max(0,n.r*n.r-a*a))}else if(s<n.lip+.4){const a=n.lip-n.flat;o=dt(n.floor+n.r-Math.sqrt(n.r*n.r-a*a),n.top,(s-n.lip)/.4)}else s<n.deck?o=n.top:o=n.top*et(this.half-.5,n.deck,s);return o*i}case"cliff":{const n=this.cliffEdge(e),i=this.cliffDrop(e),s=i*.52,o=et(48,40,Math.abs(e));if(t<=n){const d=ie((t-12)/(n-12)),m=.55*et(7,0,n-t);return(s*d*d*(3-2*d)+m)*o}const a=t-n,l=-(i-s);if(a<1.6)return dt(s+.55*o,l,a/1.6);const c=i/dr.drop*dr.catch;let h=l-c*et(5,44,a)+(c-l)*et(44,this.len-n-3,a);const u=n+52+Fe(e*.12,3.3)*5,f=et(12,18,e)*et(40,34,e);return f>0&&(h+=f*(t<u?3.4*et(u-22,u,t):3.4*et(1.2,0,t-u))),h}}}}const Wn={h:1.7,from:1.5,to:15,foot:-15.5,brow:-6.5},Nn=11;function au(r,t){const e=1/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t))),n=et(0,.22,r);return(At-24)*e*(1-n)+n*2300+7700*(.36*r+.64*Math.pow(r,2.1))}const ka=2300,j_=3.2,lu=350;function K_(r){const t=Math.max(0,r-ka);return r<=ka?r:ka+t+j_*(t-lu*(1-Math.exp(-t/lu)))}class Ac{constructor(t,e){this.raw=t,this.cfg=e,this.base0=t.base,this.zones=e.zones.map(n=>new Y_(n))}h=new Float32Array(gt*gt);groom=new Float32Array(gt*gt);rock=new Float32Array(gt*gt);latU=new Float32Array(gt*gt);cord=new Float32Array(gt*gt);zones;tracks=[];base0;decks=[];near;pano;latV=new Float32Array(gt*gt);cordV=new Float32Array(gt*gt);static*create(t,e){const n=new Ac(t,e);return n.near=ou(t.near.d),yield,n.pano=ou(t.pano.d),yield,n.benchmark(),yield,yield*n.bake(),n}benchmark(){const t=[];for(const o of this.raw.lifts){const a=this.cfg.liftElev[o.name];if(!a?.[0])continue;const[l,c]=[o.points[0],o.points[o.points.length-1]].map(Ss),[h,u]=this.dem(l.x,l.z)<this.dem(c.x,c.z)?[l,c]:[c,l];t.push({...h,e:a[0]-this.base0},{...u,e:a[1]-this.base0})}if(!t.length)return;const{n:e,cell:n}=this.raw.near,i=(e-1)*n/2,s=190;for(let o=0;o<6;o++)for(const a of t){const l=a.e-this.dem(a.x,a.z);if(!(Math.abs(l)<.05))for(let c=0;c<e;c++)for(let h=0;h<e;h++){const u=(h*n-i-a.x)**2+(c*n-i-a.z)**2;u<s*s*6&&(this.near[c*e+h]+=l*Math.exp(-u/(s*s)))}}}altitude(t){return this.base0+t}zone(t){return this.zones.find(e=>e.kind===t)}dem(t,e){const{n,cell:i}=this.raw.near,s=(n-1)*i/2,o=Lt((t+s)/i,0,n-1.001),a=Lt((e+s)/i,0,n-1.001),l=Math.floor(o),c=Math.floor(a),h=cu(o-l),u=cu(a-c);let f=0;for(let d=0;d<4;d++){const m=Lt(c+d-1,0,n-1)*n;let v=0;for(let g=0;g<4;g++)v+=this.near[m+Lt(l+g-1,0,n-1)]*h[g];f+=v*u[d]}return f-this.base0}shown(t,e){const{eye:n}=this.raw;return n-this.base0+(t-n)*(e/K_(e))}seaY(t){return this.shown(0,t)}farElev(t,e){const{ang:n,rad:i}=this.raw.pano,s=Math.hypot(t,e),o=(Math.atan2(e,t)+Ue)%Ue;let a=0,l=1;for(let m=0;m<18;m++){const v=(a+l)/2;au(v,o)<s?a=v:l=v}const c=o/Ue*n,h=Math.min(i-.001,a*i),u=Math.floor(c),f=Math.floor(h),d=(m,v)=>this.pano[v*n+m%n];return dt(dt(d(u,f),d(u+1,f),c-u),dt(d(u,f+1),d(u+1,f+1),c-u),h-f)}far(t,e){return Math.max(Math.abs(t),Math.abs(e))<=At?this.dem(t,e):this.shown(this.farElev(t,e),Math.hypot(t,e))}*bake(){const{h:t,rock:e,cfg:n}=this;for(let s=0,o=0;s<gt;s++){const a=-At+s*Be;for(let l=0;l<gt;l++,o++)t[o]=this.far(-At+l*Be,a);yield}const i=t.slice();for(let s=1,o;s<gt-1;s++){const a=-At+s*Be;for(let l=1;l<gt-1;l++){o=s*gt+l;const c=-At+l*Be,h=(i[o+1]-i[o-1])/(2*Be),u=(i[o+gt]-i[o-gt])/(2*Be),f=Math.hypot(h,u),d=1+6.5*et(.24,.7,f);let v=(G_(c*.0105+3.1,a*.0105,4)-.42)*d+ho(c*.016,a*.016+7,3)*(1.6+d*.2);const g=n.land==="lava",p=(i[o]+ho(c*.0045,a*.0045+3,3)*26)/(g?27:38),y=p-Math.floor(p),_=ho(c*.0065+40,a*.0065+Math.floor(p)*3.7,3),x=g?et(.23,.36,f):et(.42,.62,f),M=x*et(-.2,.02,_+(g?.1:0))*et(.02,.1,y)*et(.52,.34,y),w=(y<.42?et(0,.42,y):1)-y;v+=x*w*(g?9:7);const E=et(.62,.95,f),T=Math.max(M,E,et(.2,.36,ho(c*.011+90,a*.011,4)*n.rockiness+et(.3,.6,f)*.16));v+=T*(.8+3*Math.abs(Fe(c*.06,a*.06))),t[o]+=v*et(At-10,At-170,Math.max(Math.abs(c),Math.abs(a))),e[o]=Math.max(e[o],T)}yield}yield*this.bakePistes(i),yield*this.bakeZones(i)}*bakePistes(t){const{h:e,groom:n,rock:i,latU:s,cord:o}=this,a=new Float32Array(gt*gt),l=new Float32Array(gt*gt),c=new Float32Array(gt*gt),h=new Float32Array(gt*gt),u=new Float32Array(gt*gt).fill(1e9),f=new Float32Array(gt*gt),d=new Float32Array(gt*gt),m=er+q_,v=[],g=[{g:n,u:s,c:o,d:new Float32Array(gt*gt).fill(1e9)},{g:new Float32Array(gt*gt),u:this.latV,c:this.cordV,d:new Float32Array(gt*gt).fill(1e9)}],p=[new Int16Array(gt*gt).fill(-1),new Int16Array(gt*gt).fill(-1)];for(const _ of[...this.raw.pistes,...this.cfg.links]){yield;const x=hu(_.points.map(Ss),9);if(x.length<3)continue;let M=x.map(I=>Ze(t,I.x,I.z));M[0]<M[M.length-1]&&(x.reverse(),M.reverse());for(let I=0;I<14;I++)M=M.map((U,F)=>(M[Math.max(0,F-1)]+2*U+M[Math.min(M.length-1,F+1)])/4);const w=M.slice(),E=M.slice();for(let I=1;I<M.length;I++)w[I]=Math.min(w[I],w[I-1]-.45);for(let I=M.length-2;I>=0;I--)E[I]=Math.max(E[I],E[I+1]+.45);M=M.map((I,U)=>(w[U]+E[U])/2);const T=[0];for(let I=1;I<x.length;I++)T.push(T[I-1]+Math.hypot(x[I].x-x[I-1].x,x[I].z-x[I-1].z));if(_.name===this.cfg.summitPiste&&this.cfg.liftElev[this.cfg.summitLift]?.[0]){const I=this.raw.lifts.find(H=>H.name===this.cfg.summitLift),U=[I.points[0],I.points[I.points.length-1]].map(Ss),F=this.cfg.liftElev[this.cfg.summitLift][1]-this.base0;U.some(H=>Math.hypot(H.x-x[0].x,H.z-x[0].z)<40)&&(M=M.map((H,k)=>Math.min(H,F-.3-.075*Math.max(0,T[k]-10))))}this.tracks.push({name:_.name,difficulty:_.difficulty,pts:x,h:M,len:T});const b=[];for(let I=0;I<x.length-1;I++){const U=x[I],F=x[I+1],H=F.x-U.x,k=F.z-U.z,Z=Math.hypot(H,k)||1,it=wn(Math.min(U.x,F.x)-m),pt=wn(Math.max(U.x,F.x)+m),Gt=wn(Math.min(U.z,F.z)-m),ce=wn(Math.max(U.z,F.z)+m);for(let Y=Gt;Y<=ce;Y++)for(let rt=it;rt<=pt;rt++){const St=-At+rt*Be,ot=-At+Y*Be,Ct=ie(((St-U.x)*H+(ot-U.z)*k)/(Z*Z)),Ot=Math.hypot(St-U.x-H*Ct,ot-U.z-k*Ct),kt=Y*gt+rt;Ot<m&&Ot<u[kt]&&(u[kt]>1e8&&b.push(kt),u[kt]=Ot,f[kt]=dt(M[I],M[I+1],Ct),d[kt]=Ot*Math.sign(-(St-U.x)*k+(ot-U.z)*H||1))}}for(const I of b){const U=et(m,er,u[I]),F=U*U*U+1e-5;l[I]+=F,c[I]+=F*f[I],U>h[I]&&(h[I]=U)}const S=[0,0];for(const I of b)if(u[I]<er+4)for(const U of[0,1])g[U].g[I]>.05&&S[U]++;const A=S[0]<=S[1]?0:1,P=v.push(A)-1,z=g[A];for(const I of b){const U=et(er+3,er-2,u[I]),F=p[A][I]>=0&&z.g[I]>0;U>0&&F&&(a[I]=Math.max(a[I],Math.min(U,z.g[I]))),(U>z.g[I]||!F&&u[I]<z.d[I])&&(z.u[I]=d[I],z.d[I]=u[I],p[A][I]=P),U>z.g[I]&&(z.g[I]=U),u[I]=1e9}}const y=g[1].g;for(let _=0;_<gt*gt;_++){const x=n[_],M=y[_],w=1-et(.05,.55,a[_]),E=x+M>0?et(.3,.7,M/(x+M)):0;o[_]=x*(1-E)*w,this.cordV[_]=M*E*w,n[_]=Math.max(x,M),h[_]>0&&(e[_]=dt(e[_],c[_]/l[_],h[_]),i[_]*=1-et(.25,.75,h[_]))}yield,yield*this.gullies(t);for(const _ of this.raw.lifts){yield;const[x,M]=[_.points[0],_.points[_.points.length-1]].map(Ss);if(_.type==="chair_lift")this.stations(_.name,x,M);else for(const w of[x,M])this.pad(w,6,20)}for(const _ of this.cfg.lodges)this.pad(_,22,30,_.elev===void 0?void 0:_.elev-this.base0)}stations(t,e,n){Ze(this.h,e.x,e.z)>Ze(this.h,n.x,n.z)&&([e,n]=[n,e]);const i=Math.hypot(n.x-e.x,n.z-e.z),s=(n.x-e.x)/i,o=(n.z-e.z)/i;for(const[a,l]of[[e,!1],[n,!0]]){const c=this.cfg.liftElev[t]?.[l?1:0],h=c?c-this.base0-(l?Wn.h*.975:0):Ze(this.h,a.x,a.z),u=l?-Nn-2:-11,f=l?34:Nn+2;if(this.eachCell(a.x,a.z,78,(d,m,v)=>{const g=(m-a.x)*s+(v-a.z)*o,p=-(m-a.x)*o+(v-a.z)*s,y=Math.max(u-g,g-f),_=Math.abs(p)-(l&&g>6?17:11),x=y>0&&_>0?Math.hypot(y,_):Math.max(y,_),M=et(l&&g<0?24:30,0,x);M<=0||(this.h[d]=dt(this.h[d],h,M),this.rock[d]*=1-M,this.groom[d]=Math.max(this.groom[d],M*.95),this.cord[d]*=1-M,this.cordV[d]*=1-M)}),this.decks.push({x:a.x,z:a.z,dx:s,dz:o,y:h,top:l}),l)for(let d=0;d<9;d++)this.fine.add(Math.floor((a.x+At+(d%3-1)*18)/Gn)*1e3+Math.floor((a.z+At+(Math.floor(d/3)-1)*18)/Gn))}}ramp(t,e){let n=0;for(const i of this.decks){if(!i.top)continue;const s=t-i.x,o=e-i.z;if(s*s+o*o>1400)continue;const a=s*i.dx+o*i.dz,l=Math.abs(-s*i.dz+o*i.dx),c=Lt((a+Wn.from)/(Wn.to+Wn.from),0,1),h=c<.2?1-3.125*c*c:c>.8?3.125*(1-c)*(1-c):1.125-1.25*c;n=Math.max(n,Wn.h*h*et(Wn.foot,Wn.brow,a)*et(11,6.2,l))}return n}*gullies(t){if(!this.cfg.gullies.length)return;const e=Oa(t,17);yield;for(const n of this.cfg.gullies){const i=this.tracks.filter(v=>v.name===n.piste).sort((v,g)=>g.pts.length-v.pts.length)[0]?.pts;if(!i)continue;const s=hu(i,8),o=140,a=5,l=2*o/a+1,c=s.map((v,g)=>{const p=s[Math.max(0,g-2)],y=s[Math.min(s.length-1,g+2)],_=Math.hypot(y.x-p.x,y.z-p.z)||1;return Array.from({length:l},(x,M)=>Ze(t,v.x-(y.z-p.z)/_*(M*a-o),v.z+(y.x-p.x)/_*(M*a-o)))}),h=[];let u=[];c.forEach((v,g)=>{const p=Math.min(...v),y=new Int16Array(l);u=v.map((_,x)=>{let M=1e9;if(g===0)M=0;else for(let w=Math.max(0,x-2);w<=Math.min(l-1,x+2);w++){const E=u[w]+.25*(x-w)**2+4*Math.max(0,_-c[g-1][w]);E<M&&(M=E,y[x]=w)}return M+(_-p)+Math.abs(x*a-o)*.02}),h.push(y)});let f=s.map(()=>0);for(let v=s.length-1,g=u.indexOf(Math.min(...u));v>=0;g=h[v][g],v--)f[v]=g*a-o;for(let v=0;v<8;v++)f=f.map((g,p)=>(f[Math.max(0,p-1)]+2*g+f[Math.min(f.length-1,p+1)])/4);const d=s.map((v,g)=>{const p=s[Math.max(0,g-2)],y=s[Math.min(s.length-1,g+2)],_=Math.hypot(y.x-p.x,y.z-p.z)||1;return{x:v.x-(y.z-p.z)/_*f[g],z:v.z+(y.x-p.x)/_*f[g]}});yield;const m=new Map;d.forEach((v,g)=>{const p=g/(d.length-1);this.eachCell(v.x,v.z,n.reach,(y,_,x)=>{const M=Math.hypot(_-v.x,x-v.z);M<(m.get(y)?.[0]??n.reach)&&m.set(y,[M,p])})}),yield;for(const[v,[g,p]]of m){const y=-At+v%gt*Be,_=-At+Math.floor(v/gt)*Be,x=et(0,.14,p)*et(1,.72,p)*et(n.reach,n.reach*.6,g),M=1-et(.05,.4,this.groom[v]),w=t[v]-e[v];this.h[v]+=x*M*Lt(w*.55,-n.gain,n.gain);const E=(t[v]+Fe(y*.004,_*.004+9)*7)/19,T=Math.abs(E-Math.floor(E)-.5)*2,b=et(.62,.86,T)*et(.5,2.6,w)*et(-.28,.08,Fe(y*.0075+5,_*.0075));this.rock[v]=Math.max(this.rock[v]*(1-.6*x*(1-b)),x*M*b*1.05)}yield}}pad(t,e,n,i){const s=i??Ze(this.h,Lt(t.x,-At+8,At-8),Lt(t.z,-At+8,At-8));this.eachCell(t.x,t.z,e+n,(o,a,l)=>{const c=et(e+n,e,Math.hypot(a-t.x,l-t.z));this.h[o]=dt(this.h[o],s,c),this.rock[o]*=1-c,this.groom[o]=Math.max(this.groom[o],c*.9),this.cord[o]*=1-c,this.cordV[o]*=1-c})}eachCell(t,e,n,i){for(let s=wn(e-n);s<=wn(e+n);s++)for(let o=wn(t-n);o<=wn(t+n);o++)i(s*gt+o,-At+o*Be,-At+s*Be)}*bakeZones(t){for(const e of this.zones){const n=e.at(0,0),i=e.at(e.len,0);e.h0=Ze(t,n.x,n.z),e.grade=(e.h0-Ze(t,i.x,i.z))/e.len}for(const e of this.zones){yield;const n=e.at(e.len/2,0),i=e.kind!=="cliff";let s=0;for(let a=0;a<=e.len;a+=20)for(const l of[-e.half,e.half]){const c=e.at(a,l);s=Math.max(s,Math.abs(Ze(t,c.x,c.z)-e.plane(a)))}const o=30+s*3.2;this.eachCell(n.x,n.z,e.len/2+e.half+o,(a,l,c)=>{const h=e.s(l,c),u=e.u(l,c),f=e.sdf(h,u);if(f>o)return;let d=1-et(0,o,f);for(const m of this.zones)if(m!==e&&f>0){const v=m.sdf(m.s(l,c),m.u(l,c));v<=0?d=0:v<o&&(d*=v/(v+f))}this.h[a]=dt(this.h[a],e.plane(Lt(h,-10,e.len+10)),d),this.rock[a]*=1-d,f<2?(this.groom[a]=i?1:0,this.latU[a]=u,this.cord[a]=i?1:0,this.cordV[a]=0):(i||(this.groom[a]*=1-d),this.cord[a]*=et(2,12,f),this.cordV[a]*=et(2,12,f))})}}base(t,e){const n=Lt((t+At)/Be,1,gt-2.01),i=Lt((e+At)/Be,1,gt-2.01),s=Math.round(n),o=Math.round(i),a=n-s,l=i-o,c=.5*(.5-a)*(.5-a),h=.75-a*a,u=.5*(.5+a)*(.5+a),f=this.h,d=o*gt+s,m=f[d-gt-1]*c+f[d-gt]*h+f[d-gt+1]*u,v=f[d-1]*c+f[d]*h+f[d+1]*u,g=f[d+gt-1]*c+f[d+gt]*h+f[d+gt+1]*u;return m*.5*(.5-l)*(.5-l)+v*(.75-l*l)+g*.5*(.5+l)*(.5+l)}groomAt(t,e){return Ze(this.groom,t,e)}rockAt(t,e){return Ze(this.rock,t,e)}zoneAt(t,e){for(const n of this.zones)if(!(Math.abs(t-n.cfg.x)>n.len+60||Math.abs(e-n.cfg.z)>n.len+60)&&n.sdf(n.s(t,e),n.u(t,e))<=0)return n;return null}ground(t,e){const n=this.groomAt(t,e);let i=this.base(t,e);n<.98&&(i+=(1-n)*(.5*Fe(t*.085,e*.085)+.13*Fe(t*.2,e*.2+5)));const s=this.rockAt(t,e);return i+=this.ramp(t,e),s>.05&&(i+=s*(Math.abs(Fe(t*.24,e*.24))*1.7+.5*Fe(t*.71,e*.71))),i}height(t,e){const n=this.zoneAt(t,e);return this.ground(t,e)+(n?n.feature(n.s(t,e),n.u(t,e)):0)}surface(t,e){const n=this.zoneAt(t,e);if(n)return this.patchY(n,t,e)??this.height(t,e);const s=this.fine.size>0&&this.isFine(Math.floor((t+At)/Gn)*Gn-At,Math.floor((e+At)/Gn)*Gn-At)?1:2,o=(t+At)/(mo*s),a=(e+At)/(mo*s),l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=this.vertex((l+1)*s,c*s),d=this.vertex(l*s,(c+1)*s);if(h+u<=1){const v=this.vertex(l*s,c*s);return v+(f-v)*h+(d-v)*u}const m=this.vertex((l+1)*s,(c+1)*s);return m+(d-m)*(1-h)+(f-m)*(1-u)}vKey=new Int32Array(4096).fill(-1);vY=new Float32Array(4096);vertex(t,e){const n=e*4099+t,i=t+e*67&4095;return this.vKey[i]!==n&&(this.vKey[i]=n,this.vY[i]=this.ground(-At+t*mo,-At+e*mo)),this.vY[i]}fine=new Set;isFine(t,e){return this.fine.has(Math.round((t+At)/Gn)*1e3+Math.round((e+At)/Gn))}patches=new Map;patchY(t,e,n){const i=this.patches.get(t);if(!i)return null;const s=t.s(e,n),o=t.u(e,n);if(t.kind==="cliff"){const v=s-t.cliffEdge(o);if(v>-.05&&v<3.6)return null}const{cols:a}=i,l=a.length;let c=0,h=l-1;for(;h-c>1;){const v=c+h>>1;a[v]<=o?c=v:h=v}const u=(o-a[c])/(a[c+1]-a[c]),f=1e-5,d=i.brk.length-1,m=Math.max(0,i.hint-2);for(let v=0;v<d;v++){const g=(m+v)%d;if(i.brk[g+1])continue;const p=g*l+c,y=p+l,_=i.s[p],x=i.s[p+1],M=i.s[y],w=i.s[y+1];if(s>M&&s>w||s<_&&s<x)continue;const E=(s-_-u*(x-_))/(M-_);if(E>=-f&&u+E<=1+f)return i.hint=g,i.y[p]+u*(i.y[p+1]-i.y[p])+E*(i.y[y]-i.y[p]);const T=(s-w-(1-u)*(M-w))/(x-w);if(T>=-f&&1-u+T<=1+f)return i.hint=g,i.y[y+1]+(1-u)*(i.y[y]-i.y[y+1])+T*(i.y[p+1]-i.y[y+1])}return null}normal(t,e,n,i,s){const a=Math.hypot(n,i)||1;n/=a,i/=a;const c=(this.height(t,e)-this.height(t-n*.45,e-i*.45))/.45,h=(this.height(t-i*.45,e+n*.45)-this.height(t+i*.45,e-n*.45))/(2*.45);return s.set(-(c*n-h*i),1,-(c*i+h*n)).normalize()}snowAttr(t,e,n,i,s,o){const a=o*4,l=this.groomAt(t,e);i[a]=Ze(this.latU,t,e),i[a+1]=l,i[a+2]=ie(this.rockAt(t,e)*.75+et(.8,.62,n)*.8)*(1-l),i[a+3]=Ze(this.cord,t,e),s[o*2]=Ze(this.latV,t,e),s[o*2+1]=Ze(this.cordV,t,e)}inside(t,e){let n=1e3;for(const i of this.zones)n=Math.min(n,i.sdf(i.s(t,e),i.u(t,e)));return n}tile(t,e,n){const i=Ec,s=n/i,o=i+3,a=new Float32Array(o*o),l=t+n/2,c=e+n/2,h=this.zones.some(x=>x.sdf(x.s(l,c),x.u(l,c))<n*.72);for(let x=0,M=0;x<o;x++)for(let w=0;w<o;w++,M++)a[M]=this.ground(t+(w-1)*s,e+(x-1)*s);const u=i+1,f=u*u+4*u,d=new Float32Array(f*3),m=new Float32Array(f*3),v=new Float32Array(f*4),g=new Float32Array(f*2),p=h?new Float32Array(f):null;let y=0;for(let x=0;x<u;x++)for(let M=0;M<u;M++,y++){const w=t+M*s,E=e+x*s,T=(x+1)*o+M+1,b=(a[T-1]-a[T+1])/(2*s),S=(a[T-o]-a[T+o])/(2*s),A=1/Math.sqrt(b*b+S*S+1);d[y*3]=w,d[y*3+1]=a[T],d[y*3+2]=E,m[y*3]=b*A,m[y*3+1]=A,m[y*3+2]=S*A,this.snowAttr(w,E,A,v,g,y),p&&(p[y]=this.inside(w,E))}for(const x of[M=>M,M=>i*u+M,M=>M*u,M=>M*u+i])for(let M=0;M<u;M++,y++){const w=x(M);d[y*3]=d[w*3],d[y*3+1]=d[w*3+1]-s*1.1-.4,d[y*3+2]=d[w*3+2],m.copyWithin(y*3,w*3,w*3+3),v.copyWithin(y*4,w*4,w*4+4),g.copyWithin(y*2,w*2,w*2+2),p&&(p[y]=p[w])}const _=$_(d,m,v,g,J_());return p&&_.setAttribute("aCut",new se(p,1)),{geo:_,cut:h}}*zonePatch(t){const{rows:e,cols:n}=Q_(t),i=e.length,s=n.length,o=i*s+2*(i+s),a=new Float32Array(o*3),l=new Float32Array(o*4),c=new Float32Array(o*2),h=t.kind!=="cliff",u=new Float32Array(i*s);let f=0;for(let M=0;M<i;M++,yield)for(let w=0;w<s;w++,f++){const E=n[w],T=t.kind==="cliff"?t.cliffEdge(E):0,b=Lt(e[M].at(T),0,t.len),S=t.feature(b,E),A=e[M].face?ie(t.cliffDrop(E)/5):0,P=t.at(u[f]=b+A*(Fe(E*.34,M*1.7)*1.1+Fe(E*1.1,M*2.3)*.5),E),z=this.ground(P.x,P.z);a[f*3]=P.x,a[f*3+1]=(A?this.ground(t.at(b,E).x,t.at(b,E).z):z)+S,a[f*3+2]=P.z;let I=0,U=1,F=1,H=h?-9:0;const k=Math.abs(E);if(t.kind==="halfpipe"){if(I=et(ge.flat-.6,ge.flat+2.6,k)*et(ge.lip+1.2,ge.lip-.3,k)*.8,F=1-et(ge.flat-1,ge.flat+1.8,k)+.35*et(ge.lip+.4,ge.lip+1.6,k),k>ge.deck){const it=et(ge.deck+2,ge.deck,k);U=.5+.5*it,F*=it}}else if(t.kind==="cliff"){U=F=0;const Z=b-T,it=t.cliffDrop(E);H=ie(it/6)*et(-.2,.15,Z)*et(4.2,1.7,Z)*1.5,H=Math.max(H,ie(it/8)*et(.14,.36,Fe(E*.16,b*.12))*et(-9,-1,Z)*et(14,3,Z)*.8*et(6,11,Math.abs(E+3)))}else{const it=(t.feature(b,Math.min(E+.3,t.half))-t.feature(b,Math.max(E-.3,-t.half)))/.6,pt=(t.feature(Math.min(b+.3,t.len),E)-t.feature(b,E))/.3;(Math.abs(it)>.5||pt<-.8&&S>.2)&&(F=0)}if(h){const Z=ie(Math.min(b,t.len-b,t.half-k)/2.5);F*=Z,I*=Z}c[f*2]=b,c[f*2+1]=I,l[f*4]=E,l[f*4+1]=U,l[f*4+2]=H,l[f*4+3]=F}this.patches.set(t,{cols:n,brk:e.map(M=>!!M.brk),s:u,y:u.map((M,w)=>a[w*3+1]),hint:0});const d=Math.max(1,Math.round(t.len/120)),m=Array.from({length:d},()=>[]),v=M=>Lt(Math.floor(e[Math.min(M,i-1)].at(dr.edge)/t.len*d),0,d-1);for(let M=0;M<i-1;M++){if(e[M+1].brk)continue;const w=m[v(M)];for(let E=0;E<s-1;E++){const T=M*s+E;w.push(T,T+1,T+s,T+1,T+s+1,T+s)}}const g=(M,w,E)=>{for(let T=0;T<M;T++){const b=w(T);if(a[(f+T)*3]=a[b*3],a[(f+T)*3+1]=a[b*3+1]-2.5,a[(f+T)*3+2]=a[b*3+2],l.copyWithin((f+T)*4,b*4,b*4+4),c.copyWithin((f+T)*2,b*2,b*2+2),T<M-1){const S=w(T+1);m[E(T)].push(b,S,f+T,S,f+T+1,f+T,b,f+T,S,S,f+T,f+T+1)}}f+=M};g(s,M=>M,()=>0),g(s,M=>(i-1)*s+M,()=>d-1),g(i,M=>M*s,v),g(i,M=>M*s+s-1,v),yield;const p=new le;p.setAttribute("position",new se(a,3)),p.setIndex(m.flat().filter((M,w,E)=>Math.max(E[w-w%3],E[w-w%3+1],E[w-w%3+2])<i*s)),p.computeVertexNormals();const y=p.getAttribute("normal");for(let M=i*s;M<o;M++)y.setXYZ(M,0,1,0);const _=new se(l,4),x=new se(c,2);return m.map(M=>{const w=new le;w.setAttribute("position",p.getAttribute("position")),w.setAttribute("normal",y),w.setAttribute("aSnow",_),w.setAttribute("aComb",x),w.setIndex(M);const E=new Zn,T=new L;for(const b of M)E.expandByPoint(T.fromArray(a,b*3));return w.boundingSphere=E.getBoundingSphere(new En),w})}*farMesh(){const{ang:e,rad:n}=this.raw.pano,i=e/12,s=new Float32Array((n+1)*e*3);for(let u=0;u<=n;u++)for(let f=0;f<e;f++){const d=f/e*Ue,m=au(u/n,d),v=(u*e+f)*3;s[v]=Math.cos(d)*m,s[v+1]=this.shown(this.pano[u*e+f],m),s[v+2]=Math.sin(d)*m}yield;const o=new Float32Array(s.length),a=new L,l=new L,c=(u,f)=>(Lt(u,0,n)*e+(f+e)%e)*3;for(let u=0;u<=n;u++)for(let f=0;f<e;f++){const d=c(u,f),m=c(u-1,f),v=c(u+1,f),g=c(u,f-1),p=c(u,f+1);a.set(s[v]-s[m],s[v+1]-s[m+1],s[v+2]-s[m+2]),l.set(s[p]-s[g],s[p+1]-s[g+1],s[p+2]-s[g+2]),l.cross(a).normalize().toArray(o,d)}const h=[];for(let u=0;u<12;u++){yield;const f=i+1,d=new Float32Array((n+1)*f*3),m=new Float32Array((n+1)*f*3),v=new Float32Array((n+1)*f),g=[];let p=0;for(let _=0;_<=n;_++)for(let x=0;x<=i;x++,p++){const M=c(_,u*i+x);d.set([s[M],s[M+1]+(_===0?-16:_===1?-5:0),s[M+2]],p*3),m.set([o[M],o[M+1],o[M+2]],p*3),v[p]=this.pano[M/3],_<n&&x<i&&Math.max(v[p],this.pano[c(_,u*i+x+1)/3],this.pano[c(_+1,u*i+x)/3],this.pano[c(_+1,u*i+x+1)/3])>-8&&g.push(p,p+1,p+f,p+1,p+f+1,p+f)}const y=new le;y.setAttribute("position",new se(d,3)),y.setAttribute("normal",new se(m,3)),y.setAttribute("aElev",new se(v,1)),y.setIndex(g),y.computeBoundingSphere(),h.push(y)}return h}*bakeStatic(t){const e=gt-1,n=new Float32Array(e*e),i=new Float32Array(e*e),s=new Float32Array(e*e);for(const c of t){yield;const h=this.height(c.x,c.z)+13.5,u=48;for(let f=wn(c.z-u);f<=Math.min(e-1,wn(c.z+u));f++)for(let d=wn(c.x-u);d<=Math.min(e-1,wn(c.x+u));d++){const m=-At+d*Be,v=-At+f*Be,g=m-c.x,p=v-c.z,y=Math.hypot(g,p);if(y>u)continue;const _=Math.max(3,h-this.h[f*gt+d]),x=et(-.45,.75,y<1?1:(g*c.aimX+p*c.aimZ)/y)*.9+.1,M=g*g+p*p+_*_,w=x*9200/Math.pow(M,1.5)*et(u,u*.4,y),E=f*e+d;n[E]+=w,i[E]-=g/(y+6)*w,s[E]-=p/(y+6)*w}}const o=Oa(this.h,7);yield;const a=Oa(o,7);yield;const l=new Uint8Array(e*e*4);for(let c=0;c<e;c++,yield)for(let h=0;h<e;h++){const u=c*e+h,f=c*gt+h,d=n[u]||1;l[u*4]=Lt(n[u]*80,0,255),l[u*4+1]=127.5+127*Lt(i[u]/d,-1,1),l[u*4+2]=127.5+127*Lt(s[u]/d,-1,1),l[u*4+3]=255*Lt(1-Math.max(0,a[f]-this.h[f])*.075+Math.max(0,this.h[f]-a[f])*.01,.45,1)}return Gf(l,e,fn)}*bakeSun(t){const n=At*2/400,i=new Uint8Array(400*400),s=Math.hypot(t.x,t.z),o=t.x/s,a=t.z/s,l=t.y/s;for(let c=0;c<400;c++,yield)for(let h=0;h<400;h++){const u=-At+(h+.5)*n,f=-At+(c+.5)*n,d=Ze(this.h,u,f)+1.5;let m=1;for(let v=16;v<1500&&m>0;v*=1.13){const g=u+o*v,p=f+a*v;if(Math.abs(g)>=At||Math.abs(p)>=At)break;const y=(d+l*v-Ze(this.h,g,p))/v;m=Math.min(m,.5+y*22)}i[c*400+h]=255*ie(m)}return i}}const Z_=r=>Gf(r,Math.sqrt(r.length),Go);function Gf(r,t,e){const n=new Xo(r,t,t,e,Kn);return n.magFilter=n.minFilter=ln,n.unpackAlignment=1,n.needsUpdate=!0,n}function Oa(r,t){const e=(n,i,s)=>{const o=new Float32Array(n.length);for(let a=0;a<gt;a++){let l=0;for(let c=-t;c<=t;c++)l+=n[a*s+Lt(c,0,gt-1)*i];for(let c=0;c<gt;c++)o[a*s+c*i]=l/(2*t+1),l+=n[a*s+Math.min(gt-1,c+t+1)*i]-n[a*s+Math.max(0,c-t)*i]}return o};return e(e(r,1,gt),gt,1)}const cu=r=>[(1-r)**3/6,(3*r**3-6*r*r+4)/6,(-3*r**3+3*r*r+3*r+1)/6,r**3/6],wn=r=>Lt(Math.round((r+At)/Be),0,gt-1);function Ze(r,t,e){const n=Lt((t+At)/Be,0,gt-1.001),i=Lt((e+At)/Be,0,gt-1.001),s=Math.floor(n),o=Math.floor(i),a=o*gt+s,l=n-s;return dt(dt(r[a],r[a+1],l),dt(r[a+gt],r[a+gt+1],l),i-o)}function $_(r,t,e,n,i){const s=new le;return s.setAttribute("position",new se(r,3)),s.setAttribute("normal",new se(t,3)),s.setAttribute("aSnow",new se(e,4)),s.setAttribute("aComb",new se(n,2)),s.setIndex(i),s.computeBoundingSphere(),s}function hu(r,t){let e=r;for(let s=0;s<2&&e.length>2;s++){const o=[e[0]];for(let a=0;a<e.length-1;a++)o.push({x:dt(e[a].x,e[a+1].x,.25),z:dt(e[a].z,e[a+1].z,.25)}),o.push({x:dt(e[a].x,e[a+1].x,.75),z:dt(e[a].z,e[a+1].z,.75)});o.push(e[e.length-1]),e=o}const n=[e[0]];let i=t;for(let s=1;s<e.length;s++){let o=e[s-1];const a=e[s];let l=Math.hypot(a.x-o.x,a.z-o.z);for(;l>=i;)o={x:dt(o.x,a.x,i/l),z:dt(o.z,a.z,i/l)},n.push(o),l=Math.hypot(a.x-o.x,a.z-o.z),i=t;i-=l}return i<t*.7&&n.push(e[e.length-1]),n}const Ec=32,Gn=50,mo=Gn/Ec/2;function J_(){const r=Ec,t=r+1,e=[];for(let s=0;s<r;s++)for(let o=0;o<r;o++){const a=s*t+o;e.push(a,a+t,a+1,a+1,a+t,a+t+1)}let n=t*t;const i=(s,o)=>{for(let a=0;a<r;a++){const l=s(a),c=s(a+1);o?e.push(l,c,n+a,c,n+a+1,n+a):e.push(l,n+a,c,c,n+a,n+a+1)}n+=t};return i(s=>s,!0),i(s=>r*t+s,!1),i(s=>s*t,!1),i(s=>s*t+r,!0),new se(new Uint16Array(e),1)}function Q_(r){const t=r.len,e=r.half,n=(u,f,d)=>{const m=Math.max(1,Math.round((f-u)/d));return Array.from({length:m+1},(v,g)=>u+(f-u)*g/m)},i=(u,f,d,m,v=[])=>{const g=new Set(v),p=[...new Set([...u,...v,d,m])].filter(y=>y>=d&&y<=m).sort((y,_)=>y-_);return p.filter((y,_)=>g.has(y)||y===d||y===m||_>0&&y-p[_-1]>=f&&!(p[_+1]!==void 0&&g.has(p[_+1])&&p[_+1]-y<f))};if(r.kind==="halfpipe"){const f=[0,1.8,2.9,...n(0,13,1).map(d=>ge.flat+ge.r*Math.sin(d/13*Math.asin((ge.lip-ge.flat)/ge.r))),ge.lip+.2,ge.lip+.42,12,ge.deck,...n(ge.deck,e-.5,1.5),e];return{rows:i([...n(0,t,3.4),...n(0,ge.start,1.8),...n(ge.end-4,t,1.8)],.8,0,t).map(d=>({at:()=>d})),cols:i([...f,...f.map(d=>-d)],.05,-e,e)}}if(r.kind==="cliff"){const u=[];for(let f=0;f<20;f++){const d=f/20;u.push({at:m=>(m-14)*d})}for(const f of[-14,-10.5,-7.5,-5,-3.2,-1.9,-1,-.4,0])u.push({at:d=>d+f});u.push({at:f=>f,brk:!0});for(const f of[.1,.4,.7,1,1.3])u.push({at:d=>d+f,face:!0});u.push({at:f=>f+1.6});for(const f of[2.4,3.6,5.2,7.2,9.6,12.4,15.6,19,23])u.push({at:d=>d+f});for(let f=1;f<=40;f++){const d=f/40;u.push({at:m=>dt(m+23,t,d)})}return{rows:u,cols:n(-e,e,1.25)}}const s=[],o=n(0,t,4),a=n(-e,e,3.5),l=[];if(r.kind==="bigair")for(const u of Rs){s.push(u.lip),o.push(...n(u.lip-u.run,u.lip,.9),u.lip+.04,u.lip+1.5,...n(u.lip+u.gap,u.lip+u.gap+u.land,2.6));for(const f of[-1,1])l.push(...[u.hw*.5,u.hw,u.hw+.35,u.hw+.7,u.hw+2,u.hw+3.4,u.hw+5,u.hw+6.5].map(d=>u.u+f*d))}else for(const u of Tc){s.push(u.s-.35),o.push(...n(u.s-4.85,u.s-.35,.75),u.s-.31);for(const f of[-1,1])l.push(...[.7,1.4,1.6,1.8].map(d=>u.u+f*d))}const c=s.flatMap(u=>[u,u+.04]),h=[];for(const u of i(o,.5,0,t,c))h.push({at:()=>u}),s.includes(u)&&h.push({at:()=>u,brk:!0});return{rows:h,cols:i(a,1.1,-e,e,l.filter(u=>Math.abs(u)<e))}}const t1={400:330,200:150,100:62};class Rc{constructor(t,e,n){this.t=t,this.mat=e,this.cutMat=n}group=new dn;roots=[];budget=0;static*create(t,e,n,i){const s=new Rc(t,e,n);return yield*s.build(i),s}*build(t){const{t:e,mat:n}=this;for(let i=-At;i<At;i+=400)for(let s=-At;s<At;s+=400)this.roots.push({x:s,z:i,size:400,mesh:null,kids:null});for(const i of this.roots)this.make(i),yield;for(const i of e.zones)for(const s of yield*e.zonePatch(i)){const o=new ve(s,n);o.receiveShadow=!0,o.castShadow=i.kind!=="rails",o.matrixAutoUpdate=!1,this.group.add(o)}for(const i of yield*e.farMesh()){const s=new ve(i,t);s.matrixAutoUpdate=!1,this.group.add(s)}}make(t){const{geo:e,cut:n}=this.t.tile(t.x,t.z,t.size),i=new ve(e,n?this.cutMat:this.mat);i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.visible=!1,this.group.add(i),t.mesh=i}drop(t){for(const e of t.kids??[])this.drop(e),e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());t.kids=null}hide(t){for(const e of t.kids??[])e.mesh&&(e.mesh.visible=!1),this.hide(e)}visit(t,e,n){const i=Math.max(Math.abs(t.x+t.size/2-e),Math.abs(t.z+t.size/2-n))-t.size/2,s=t1[t.size]??(t.size===Gn&&this.t.isFine(t.x,t.z)?32:-1e9);if(i<s){const o=t.size/2;t.kids??=[0,1,2,3].map(a=>({x:t.x+(a&1)*o,z:t.z+(a>>1)*o,size:o,mesh:null,kids:null}));for(const a of t.kids)!a.mesh&&this.budget>0&&(this.budget--,this.make(a));if(t.kids.every(a=>a.mesh)){t.mesh.visible=!1;for(const a of t.kids)this.visit(a,e,n);return}}else t.kids&&i>s*1.35+20&&this.drop(t);t.mesh.visible=!0,this.hide(t)}rest(){for(const t of this.roots)this.drop(t),t.mesh.visible=!0}update(t,e,n){this.budget=n;for(const i of this.roots)this.visit(i,t,e)}dispose(){this.group.traverse(t=>{t instanceof ve&&t.geometry.dispose()})}}function Wf(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new le;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=uu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const m=uu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function uu(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new se(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function e1(r,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=r.getIndex(),i=r.getAttribute("position"),s=n?n.count:i.count;let o=0;const a=Object.keys(r.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){const x=a[y],M=r.attributes[x];l[x]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);const w=r.morphAttributes[x];w&&(c[x]||(c[x]=[]),w.forEach((E,T)=>{const b=new E.array.constructor(E.count*E.itemSize);c[x][T]=new E.constructor(b,E.itemSize,E.normalized)}))}const d=t*.5,m=Math.log10(1/t),v=Math.pow(10,m),g=d*v;for(let y=0;y<s;y++){const _=n?n.getX(y):y;let x="";for(let M=0,w=a.length;M<w;M++){const E=a[M],T=r.getAttribute(E),b=T.itemSize;for(let S=0;S<b;S++)x+=`${~~(T[u[S]](_)*v+g)},`}if(x in e)h.push(e[x]);else{for(let M=0,w=a.length;M<w;M++){const E=a[M],T=r.getAttribute(E),b=r.morphAttributes[E],S=T.itemSize,A=l[E],P=c[E];for(let z=0;z<S;z++){const I=u[z],U=f[z];if(A[U](o,T[I](_)),b)for(let F=0,H=b.length;F<H;F++)P[F][U](o,b[F][I](_))}}e[x]=o,h.push(o),o++}}const p=r.clone();for(const y in r.attributes){const _=l[y];if(p.setAttribute(y,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in c)for(let x=0;x<c[y].length;x++){const M=c[y][x];p.morphAttributes[y][x]=new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)}}return p.setIndex(h),p}function fu(r,t){if(t===Gd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Bl||t===rf){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Bl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}const te=(r,t,e)=>new Pt(r,t,e),jl={golden:{sunEl:12.5,sun:te(1,.79,.53),sunI:7.8,env:.95,zenith:te(.045,.135,.34),mid:te(.17,.29,.5),horizon:te(1.06,.68,.4),glow:te(1.3,.74,.3),envMid:te(.12,.32,.7),envHorizon:te(.27,.4,.62),fog:te(.24,.34,.5),fogSun:te(1.25,.78,.44),fogD:11e-5,cloudLit:te(1.5,.94,.62),cloudDark:te(.33,.37,.5),cirrus:.62,stars:0,aurora:0,flood:.08,city:.3,exposure:.72,bloom:.24,bloomAt:3.4,rays:.26,lift:te(.004,.006,.02),gain:te(1.02,1,.98),sat:1.08,sparkle:1},midday:{sunEl:34,sun:te(1,.95,.86),sunI:4.7,env:.8,zenith:te(.045,.16,.5),mid:te(.14,.36,.8),horizon:te(.62,.8,1),glow:te(.6,.55,.45),envMid:te(.2,.38,.8),envHorizon:te(.5,.68,.95),fog:te(.42,.58,.82),fogSun:te(.85,.88,.92),fogD:1e-4,cloudLit:te(1.25,1.27,1.32),cloudDark:te(.55,.65,.82),cirrus:.6,stars:0,aurora:0,flood:0,city:0,exposure:.55,bloom:.12,bloomAt:3.2,rays:.08,lift:te(0,0,.004),gain:te(1,1,1.01),sat:1.12,sparkle:1.3},aurora:{sunEl:38,sun:te(.36,.56,1),sunI:1.15,env:.75,zenith:te(.0035,.0075,.026),mid:te(.007,.018,.05),horizon:te(.024,.052,.1),glow:te(.02,.03,.05),envMid:te(.012,.034,.13),envHorizon:te(.018,.045,.14),fog:te(.017,.034,.075),fogSun:te(.03,.05,.09),fogD:125e-6,cloudLit:te(.13,.2,.31),cloudDark:te(.02,.035,.075),cirrus:.22,stars:1,aurora:1,flood:1,city:1,exposure:1.05,bloom:.34,bloomAt:1.5,rays:0,lift:te(.002,.004,.012),gain:te(.98,1,1.04),sat:1.08,sparkle:.7}},Kt={uTime:{value:0},uSunDir:{value:new L(0,1,0)},uSunCol:{value:new Pt},uFog:{value:new Pt},uFogSun:{value:new Pt},uFogD:{value:1e-4},uFogY:{value:0},uSunMap:{value:null},uStaticMap:{value:null},uNoise:{value:null},uFlood:{value:0},uSparkle:{value:1},uAurora:{value:0},uZenith:{value:new Pt},uMid:{value:new Pt},uHorizon:{value:new Pt},uGlow:{value:new Pt},uCloudLit:{value:new Pt},uCloudDark:{value:new Pt},uCirrus:{value:0},uStars:{value:0},uCity:{value:0},uCityDir:{value:new $(1,0)},uSunDisc:{value:1},uLand:{value:0},uTown:{value:new L(3500,0,900)},uHole:{value:new pe(3e3,0,2e3,2e3)},uPeek:{value:new pe(0,0,0,0)}},Kl=`
#define fall(a, b, x) (1. - smoothstep(a, b, x))
uniform float uTime; uniform vec3 uSunDir, uSunCol, uFog, uFogSun; uniform float uFogD, uFogY, uFlood;
uniform sampler2D uSunMap, uStaticMap, uNoise;
vec3 applyAir(vec3 c, vec3 wp, float amount){
  vec3 d = wp - cameraPosition; float l = length(d); vec3 v = d / max(l, .001);
  float hy = exp(-max(0., min(wp.y, cameraPosition.y) - uFogY) * .0022);
  float f = 1. - exp(-pow(l * uFogD * (.55 + .75 * hy), 1.15));
  float s = max(dot(v, uSunDir), 0.);
  vec3 a = mix(uFog, uFogSun, pow(s, 5.) * .55 + pow(s, 40.) * .35);
  return mix(c, a, clamp(f * amount, 0., 1.));
}
uniform vec4 uPeek;
float bayer(vec2 a){ a = floor(a); return fract(a.x * .5 + a.y * a.y * .75); }
/* Things between the lens and the rider dissolve in a fine screen: a cone around the sight line, and anything touching the lens. */
void clearSight(vec3 wp){
  vec3 d = wp - cameraPosition; float l = length(d); float k = smoothstep(.5, 1.9, l);
  if (uPeek.w > 0.) {
    vec3 a = uPeek.xyz - cameraPosition; float t = dot(d, a) / dot(a, a);
    if (t > 0. && t < .9) k = min(k, max(smoothstep(.75, 1.5, length(d - a * t) / (t * uPeek.w)), smoothstep(.8, .9, t)));
  }
  if (k < 1. && k <= bayer(gl_FragCoord.xy * .5) * .25 + bayer(gl_FragCoord.xy) + .03) discard;
}
vec2 bakeUv(vec3 wp){ return wp.xz / ${(At*2).toFixed(1)} + .5; }
`;function Ii(r,t,e=""){return r.userData.air||(r.userData.air=!0,r.onBeforeCompile=n=>{Object.assign(n.uniforms,Kt),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
${Kl}
//__EXTRA__`).replace("#include <lights_fragment_begin>",$t.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color *= bakedSun;`).replace("IncidentLight directLight;",`IncidentLight directLight;
        vec2 bUv = bakeUv(vWp);
        float bakedSun = any(greaterThan(abs(bUv - .5), vec2(.5))) ? 1. : texture2D(uSunMap, bUv).r;`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        if (uFlood > 0.) {
          vec4 fl = texture2D(uStaticMap, bUv);
          vec3 fd = normalize(vec3(fl.g * 2. - 1., .62, fl.b * 2. - 1.));
          vec3 fv = normalize((viewMatrix * vec4(fd, 0.)).xyz);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1., .76, .48) * fl.r * uFlood * (.12 + .88 * max(dot(normal, fv), 0.));
        }`).replace("#include <opaque_fragment>",`outgoingLight = applyAir(outgoingLight, vWp, 1.);
#include <opaque_fragment>`),t?.(n)},r.customProgramCacheKey=()=>`air${e}`),r}function n1(r){const e=new Float32Array(262144),n=(o,a)=>{let l=0,c=.5,h=8;for(let u=0;u<6;u++)l+=c*Fe(o/512*h,a/512*h,h),c*=.52,h*=2;return l};for(let o=0;o<512;o++)for(let a=0;a<512;a++)e[o*512+a]=n(a,o);const i=new Uint8Array(512*512*4);for(let o=0;o<512;o++)for(let a=0;a<512;a++){const l=o*512+a,c=e[o*512+(a+1)%512]-e[o*512+(a+512-1)%512],h=e[(o+1)%512*512+a]-e[(o+512-1)%512*512+a];i[l*4]=127.5+127.5*Math.max(-1,Math.min(1,e[l]*1.7)),i[l*4+1]=127.5+127.5*Math.max(-1,Math.min(1,c*8)),i[l*4+2]=127.5+127.5*Math.max(-1,Math.min(1,h*8)),i[l*4+3]=127.5+127.5*Math.max(-1,Math.min(1,Fe(a/512*16+3,o/512*16+5,16)+.5*Fe(a/512*64,o/512*64,64)))}const s=new Xo(i,512,512,fn);return s.wrapS=s.wrapT=$i,s.magFilter=ln,s.minFilter=qn,s.generateMipmaps=!0,s.anisotropy=r,s.needsUpdate=!0,s}const Xf=`
vec4 tn(vec2 p){ return texture2D(uNoise, p); }
/* Dark Icelandic basalt: horizontal lava strata, vertical columns, rusty oxidation. */
vec3 basalt(vec3 wp, vec3 n, out float relief){
  float side = abs(n.x) > abs(n.z) ? wp.z : wp.x;
  vec4 a = tn(vec2(side, wp.y) * .035);
  vec4 b = tn(vec2(side, wp.y) * .19 + .3);
  float strata = sin(wp.y * .85 + a.r * 9. + side * .03) * .5 + .5;
  float cols = tn(vec2(side * .11, wp.y * .012)).r;
  relief = a.r * .4 + b.r * .35 + cols * .25;
  vec3 c = mix(vec3(.016, .017, .022), vec3(.092, .087, .086), smoothstep(.3, .75, relief) * .8 + strata * .2);
  c = mix(c, vec3(.1, .058, .04), smoothstep(.68, .88, a.a) * .22);
  return c * .8 * (.6 + .7 * strata * smoothstep(.35, .6, b.r));
}`;function du(r=!1){const t=new Jn({color:16777215,roughness:.82,metalness:0});return Ii(t,e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSnow; attribute vec2 aComb; varying vec4 vSnow; varying vec2 vComb; varying vec3 vNw;${r?"attribute float aCut; varying float vCut;":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSnow = aSnow; vComb = aComb; vNw = normal;${r?"vCut = aCut;":""}`),e.fragmentShader=e.fragmentShader.replace("//__EXTRA__",`
varying vec4 vSnow; varying vec2 vComb; varying vec3 vNw; uniform float uSparkle; ${r?"varying float vCut;":""}
float gRock, gGlint, gAo;
${Xf}
vec3 hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
/* Discrete ice-crystal glints on a distance-scaled lattice so they stay about a pixel wide. */
float glints(vec3 wp, vec3 h, float px){
  float lod = max(0., log2(px * 1.15 / .011)); float g = 0.;
  for (int i = 0; i < 2; i++) {
    float l = floor(lod) + float(i); float w = i == 0 ? 1. - fract(lod) : fract(lod);
    float c = .011 * exp2(l);
    vec3 r = hash3(vec3(floor(wp.xz / c), l * 7.));
    vec2 f = fract(wp.xz / c) - .5;
    vec3 fn = normalize(vec3(r.x * 2. - 1., .85, r.y * 2. - 1.));
    float a = max(dot(fn, h), 0.);
    g += w * fall(.05, .4, length(f)) * smoothstep(.996, .9997, a) * (.4 + r.z);
  }
  return g;
}
/* Corduroy for one combing direction. "lat" is a continuous distance across the pass, "k" how strongly it reads. */
void combed(float lat, float k, vec3 nw, vec3 px1, vec3 py1, float wear, float wob, inout vec3 cord, inout float ao, inout float band){
  float cu = lat + wob;
  vec3 r1 = cross(py1, nw), r2 = cross(nw, px1);
  float det = dot(px1, r1);
  vec3 gu = (r1 * dFdx(lat) + r2 * dFdy(lat)) * sign(det) / max(abs(det), 1e-9);
  float gl = length(gu);
  float cd = smoothstep(.55, .85, gl) * fall(1.2, 1.6, gl) * smoothstep(.02, .9, k);
  float P = .112;
  float fw = max(fwidth(cu), 1e-5);
  // Ridges dissolve well before they reach pixel size, so they never moire into stripes.
  float vis = fall(P * .12, P * .42, fw) * cd;
  float ph = fract(cu / P) * 6.28318;
  vec3 gd = gu / max(gl, 1e-4);
  cord += gd * sin(ph) * mix(.14, .25, smoothstep(.15, .5, uSunDir.y)) * vis * wear;
  // Tiller seams and broad pass undulation keep the piste readable at distance.
  float seam = abs(fract(cu / 4.6 + .5) - .5) * 4.6;
  float sm = fall(.03, .2, seam) * cd * fall(.15, .8, fw);
  float bandV = cd * fall(.2, 1.4, fw);
  vec4 bt = tn(vec2(cu * .055, .37));
  band += (bt.r - .5) * bandV;
  cord += gd * (bt.g - .5) * .22 * bandV;
  ao *= 1. - vis * (.5 - .5 * cos(ph)) * .2 * wear - sm * .10;
}`).replace("#include <normal_fragment_begin>",`
        ${r?"if (vCut < -.35) discard;":""}
        vec3 nw = normalize(vNw);
        vec3 px1 = dFdx(vWp), py1 = dFdy(vWp);
        vec3 fn = normalize(cross(px1, py1)); fn *= sign(dot(fn, cameraPosition - vWp));
        // Smooth normals smear across kicker lips and cliff edges: fall back to the facet there.
        nw = normalize(mix(nw, fn, smoothstep(.05, .2, 1. - dot(nw, fn))));
        float dist = length(vWp - cameraPosition);
        float pxs = sqrt(length(px1.xz) * length(py1.xz));
        vec2 w = vWp.xz;
        vec4 nA = tn(w * .0123), nB = tn(w * .071 + nA.rg * .02), nC = tn(w * .43);
        float groom = vSnow.y;
        float slope = 1. - nw.y;
        // Rock splat: baked outcrops + steepness, broken up by noise, with snow caught on ledges.
        float rk = vSnow.z + (nA.r - .5) * .55 + (nB.r - .5) * .7 + smoothstep(.2, .42, slope) * .55 - .12;
        gRock = smoothstep(.42, .56, rk) * fall(.15, .6, groom);
        float relief; vec3 rockCol = basalt(vWp, nw, relief);
        gRock *= smoothstep(.0, .12, relief - (nC.r - .5) * .12 - .2 + slope * .3);
        // Under a low sun a few degrees of tilt is the difference between light and shadow: keep open snow gentle there.
        float rake = mix(.2, .6, smoothstep(.15, .5, uSunDir.y));
        vec2 g = ((nA.gb - .5) * .7 * (1. - groom * .92) + (nB.gb - .5) * .7 * (1. - .85 * groom)) * mix(rake, 1., gRock);
        // Fine grain stays out of rock: boosted there it breaks faces into salt and pepper.
        vec2 gFine = (nC.gb - .5) * (.36 - .16 * groom) * mix(.55 + rake * .6, 1., gRock) * (1. - .75 * gRock);
        // Wind-scoured sastrugi off-piste.
        vec4 sg = tn(vec2(w.x * .05 + w.y * .02, w.y * .32 - w.x * .12));
        g += (sg.gb - .5) * vec2(.12, .7) * (1. - groom) * rake * smoothstep(.4, .66, nA.a);
        // Where the sun only grazes the slope the same bumps would turn it into blotches.
        float graze = mix(mix(.4, 1., smoothstep(.02, .34, dot(nw, uSunDir))), 1., gRock);
        g *= graze; gFine *= graze;
        gAo = 1. - (1. - nB.r) * .1;
        float wear = .8 + .5 * (nC.r - .5) + .45 * (nA.a - .5);
        vec3 cord = vec3(0.); float band = 0.;
        float wob = (nB.r - .5) * .035;
        combed(vSnow.x, vSnow.w, nw, px1, py1, wear, wob, cord, gAo, band);
        combed(vComb.x, vComb.y, nw, px1, py1, wear, wob, cord, gAo, band);
        float ledge = nw.y;
        vec3 nn = nw + cord - vec3(g.x, 0., g.y) * mix(1., 1.9, gRock) - vec3(gFine.x, 0., gFine.y);
        nw = normalize(nn);
        vec3 normal = normalize((viewMatrix * vec4(nw, 0.)).xyz);
        vec3 nonPerturbedNormal = normal;
        vec3 vv = normalize(cameraPosition - vWp);
        gGlint = glints(vWp + 100., normalize(uSunDir + vv), pxs) * uSparkle * (1. - gRock) * fall(12., 42., dist);
        vec3 snowCol = mix(vec3(.83, .875, .935), vec3(.93, .945, .97), nB.r * .5 + .5 + band * .8);
        snowCol *= mix(vec3(.62, .74, .95), vec3(1.), gAo);
        vec3 rc = mix(rockCol, snowCol, smoothstep(.62, .95, ledge + (nB.r - .5) * .7 + (relief - .5) * .35) * .5);
        diffuseColor.rgb = mix(snowCol, rc, gRock);
      `).replace("#include <normal_fragment_maps>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness;").replace("#include <lights_physical_fragment>",`roughnessFactor = mix(.72 - .18 * groom, .8, gRock);
#include <lights_physical_fragment>`).replace("#include <aomap_fragment>",`
        float bakedAo = any(greaterThan(abs(bUv - .5), vec2(.5))) ? 1. : texture2D(uStaticMap, bUv).a;
        reflectedLight.indirectDiffuse *= bakedAo * mix(1., gAo, .8);
        reflectedLight.indirectSpecular *= bakedAo * .5;
        // Snow scatters: tame the grazing mirror streak that used to wipe out relief toward the sun.
        reflectedLight.directSpecular *= mix(.22, .8, gRock);
        // Light bleeding through snow grains when looking toward the sun.
        float back = pow(max(dot(-vv, uSunDir), 0.), 6.);
        float shade = clamp(dot(reflectedLight.directDiffuse, vec3(.4)) / max(dot(uSunCol, vec3(.4)) * .12, .001), 0., 1.);
        reflectedLight.directDiffuse += snowCol * uSunCol * (1. - gRock) * back * .018 * shade;
        reflectedLight.directSpecular += uSunCol * gGlint * 2.6 * shade;
      `)},r?"snowcut":"snow")}function i1(){const r=new Jn({color:16777215,roughness:.95,metalness:0});return Ii(r,t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aElev; varying float vElev; varying vec3 vNw;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vNw = normal; vElev = aElev;`),t.fragmentShader=t.fragmentShader.replace("//__EXTRA__",`varying vec3 vNw; varying float vElev; uniform float uLand; uniform vec3 uTown;
${Xf}`).replace("#include <normal_fragment_begin>",`
        vec3 nw = normalize(vNw);
        float dist = length(vWp - cameraPosition);
        float fine = fall(1800., 4200., dist);
        vec4 a = tn(vWp.xz * .00061), b = tn(vWp.xz * .0021 + a.rg * .05), c = tn(vWp.xz * .012);
        // Avalanche chutes: noise stretched down the fall line, blended between the two wall directions.
        float wx = smoothstep(.3, .7, nw.x * nw.x / max(nw.x * nw.x + nw.z * nw.z, 1e-4));
        float steep = 1. - smoothstep(.90, .985, nw.y);
        vec4 v = mix(tn(vec2(vWp.x * .0011 + a.r * .1, vWp.y * .00035)), tn(vec2(vWp.z * .0011 + a.r * .1, vWp.y * .00035)), wx);
        nw = normalize(nw - vec3(b.g - .5, 0., b.b - .5) * .7 - vec3(c.g - .5, 0., c.b - .5) * .7 * fine - vec3(v.g - .5, 0., v.g - .5) * .9 * steep);
        // Trap basalt: level lava flows show as dark bands wherever the slope is too steep to hold snow.
        float bandY = vElev / 46. + a.r * 1.6 + b.r * .5;
        float flow = abs(fract(bandY) - .5) * 2.;
        float strata = tn(vec2(a.r * .4, vElev * .0052)).r;
        float hold = nw.y + (b.r - .5) * .42 + (c.r - .5) * .34 * fine + (v.r - .5) * .55 * steep - smoothstep(.45, .85, flow) * .1 * steep;
        // Bláfjöll: thin wind-packed snow over young lava. Moss-black rims and pressure ridges break through all over the
        // plain, and the scarps of the plateaus are bare.
        float low = fall(120., 420., vElev);
        float crust = smoothstep(.5, .64, b.r * .55 + a.a * .28 + c.r * .28);
        hold -= uLand * (.03 + .5 * crust * (.45 + .55 * low) * (1. - .45 * steep) + .22 * steep);
        float snow = smoothstep(.60, .78, hold);
        vec3 rock = mix(vec3(.018, .019, .024), vec3(.082, .070, .064), strata * .6 + c.r * .4);
        rock = mix(rock, vec3(.060, .034, .024), uLand * smoothstep(.55, .8, a.a) * .5);
        // Fields and birch scrub in the valley floor.
        float farm = fall(20., 260., vElev) * (1. - uLand);
        vec3 snowC = mix(vec3(.83, .88, .95), vec3(.50, .53, .55), farm * smoothstep(.42, .72, b.a * .6 + c.r * .45));
        // Ploughed streets and yards darken the snow under the town.
        float urban = (1. - uLand) * fall(.55, 1.15, length(vWp.xz - uTown.xy) / uTown.z) * fall(60., 150., vElev);
        snowC = mix(snowC, vec3(.27, .30, .345), urban * (.5 + .4 * smoothstep(.42, .58, c.r)));
        // Tide line: dark wet shingle between snow and water.
        snowC = mix(vec3(.10, .11, .12), snowC, smoothstep(.6, 3.4, vElev + (c.r - .5) * 3.));
        diffuseColor.rgb = mix(rock, snowC, snow);
        vec3 normal = normalize((viewMatrix * vec4(nw, 0.)).xyz);
        vec3 nonPerturbedNormal = normal;`).replace("#include <normal_fragment_maps>","")},"far")}const s1=`
varying vec3 vD;
uniform float uTime, uCirrus, uStars, uAurora, uSunDisc; uniform vec3 uSunDir, uSunCol, uZenith, uMid, uHorizon, uGlow, uCloudLit, uCloudDark;
uniform sampler2D uNoise; uniform vec2 uCityDir;
#define fall(a, b, x) (1. - smoothstep(a, b, x))
vec4 tn(vec2 p){ return texture2D(uNoise, p); }
float hash(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float nz(vec2 p, float l){ return textureLod(uNoise, p, l).r; }
/* One sheet of the aurora. The sheet is a wandering line across the sky: noise at three scales bends its hem, folds
   bunch the rays where it turns edge-on, and slow patches decide where it burns and where it is hardly there. Every
   term is a smooth function of direction, so there is no marching and nothing to turn into static. */
vec3 veil(float az, float el, float seed, float base, float tall, float gain, float lean){
  float t = uTime * .012 + seed * 7.3;
  // Rays converge on the magnetic zenith, so they splay outwards with height.
  float a = az * (1. - lean * el) + seed * 1.7;
  float w1 = nz(vec2(a * .050 + seed * .31, t * .020 + seed * .11), 3.);
  float w2 = nz(vec2(a * .135 - t * .012, seed * .47 + t * .015), 2.5);
  float w3 = nz(vec2(a * .41 + t * .02, seed * .83 - t * .02), 2.);
  float hem = base + (w1 - .5) * .95 + (w2 - .5) * .34 + (w3 - .5) * .085;
  float h = el - hem;
  // The same bends drive the bunching of the rays.
  float ra = a + (w1 - .5) * 3.4 + (w2 - .5) * 1.5;
  float r1 = nz(vec2(ra * .19 + t * .015, seed * .17 + t * .006), 1.5);
  float r2 = nz(vec2(ra * .77 - t * .03, seed * .43 + .2 + t * .01), 1.5);
  float r3 = nz(vec2(ra * 2.3 + t * .05, seed * .71 + .6), 2.);
  float rays = .16 + 1.9 * pow(clamp(r1 * .55 + r2 * .33 + r3 * .22 - .16, 0., 1.), 1.7);
  float patchy = smoothstep(.36, .66, nz(vec2(a * .085 + seed * .37 + t * .01, t * .017 + seed), 3.) * .75 + w3 * .27);
  float reach = tall * (.22 + 1.5 * smoothstep(.34, .72, r1) * (.35 + .65 * r2)) * (.45 + .85 * patchy);
  float foot = mix(.05, .012, patchy);
  float body = smoothstep(-foot, foot * 1.6, h) * exp(-max(h, 0.) / max(reach, .01));
  // A diffuse skirt under the brightest stretches.
  float mist = exp(-pow(abs(h) / (tall * .9 + .04), 1.6)) * .10 * patchy;
  float k = clamp(h / (tall * 1.7), 0., 1.);
  vec3 col = mix(vec3(.13, 1., .44), vec3(.06, .74, .62), smoothstep(.1, .5, k));
  col = mix(col, vec3(.42, .20, .86), smoothstep(.38, .85, k + (r2 - .5) * .3));
  col = mix(col, vec3(.86, .22, .46), smoothstep(.7, 1., k) * .5 * patchy);
  // Pink fringe along the lower edge where it burns hardest.
  col += vec3(.75, .12, .38) * exp(-pow((h - .006) * 70., 2.)) * smoothstep(.72, 1., patchy) * .35;
  return (col * body * rays * (.10 + .90 * patchy) + vec3(.07, .62, .36) * mist) * gain;
}
vec3 aurora(vec3 d){
  if (d.y < .01) return vec3(0.);
  float el = asin(clamp(d.y, 0., 1.));
  // Measured from the view axis; the wrap sits behind the slopes and is faded out.
  float az = atan(dot(d.xz, vec2(-uCityDir.y, uCityDir.x)), dot(d.xz, uCityDir));
  // Breathing: whole sheets flare and fade against one another.
  vec3 br = .75 + .35 * sin(uTime * vec3(.021, .034, .027) + vec3(0., 2.1, 4.4));
  vec3 c = veil(az, el, 1., .17, .13, 1.5 * br.x, .25) + veil(az * .82 + .5, el, 2.37, .34, .24, 1.35 * br.y, .42) + veil(az * 1.31 - .8, el, 3.91, .52, .17, .7 * br.z, .55) + veil(az * .6 + 2.2, el, 5.23, .80, .34, .6 * br.x, .7);
  return c * smoothstep(.02, .13, d.y) * fall(1.0, 1.5, el) * fall(2.2, 3.0, abs(az));
}
vec3 stars(vec3 d){
  vec3 s = vec3(0.);
  for (int i = 0; i < 2; i++) {
    float sc = i == 0 ? 170. : 340.;
    vec3 p = d * sc; vec3 c = floor(p); float h = hash(c);
    if (h > (i == 0 ? .9945 : .988)) {
      vec3 o = vec3(hash(c + 7.), hash(c + 13.), hash(c + 29.)) * .5 + .25;
      float r = length(fract(p) - o);
      float tw = .72 + .28 * sin(uTime * (2. + h * 40.) + h * 900.);
      s += mix(vec3(.7, .82, 1.), vec3(1., .86, .7), hash(c + 3.)) * fall(.0, i == 0 ? .17 : .22, r) * tw * (i == 0 ? 3.4 : 1.);
    }
  }
  return s;
}
void main(){
  vec3 d = normalize(vD);
  float y = max(d.y, 0.);
  float sd = max(dot(d, uSunDir), 0.);
  float az = max(dot(normalize(d.xz + 1e-5), normalize(uSunDir.xz)), 0.);
  vec3 hor = mix(uMid * 1.15, uHorizon, .3 + .7 * pow(az, 1.6));
  vec3 c = mix(hor, uMid, 1. - exp(-y * 6.5));
  c = mix(c, uZenith, 1. - exp(-y * 2.1));
  if (d.y < 0.) c = mix(hor, uCloudDark, fall(-.12, 0., d.y));
  c += uGlow * (pow(sd, 7.) * .42 + pow(sd, 48.) * .8 + pow(sd, 420.) * 2.2);
  // High cirrus and thin altocumulus bars.
  vec2 cp = d.xz / (y + .11);
  vec4 n1 = tn(cp * vec2(.032, .075) + uTime * .00035);
  vec4 n2 = tn(cp * .21 + n1.rg * .12 + uTime * .0006);
  float cl = smoothstep(.44, .86, n1.r * .74 + n2.r * .42) * smoothstep(.02, .16, y) * uCirrus;
  float lit = .35 + .5 * pow(sd, 3.) + .35 * n2.r;
  c = mix(c, mix(uCloudDark, uCloudLit, lit), cl * .72);
  if (uStars > 0.) {
    c += stars(d) * uStars * smoothstep(.02, .25, d.y) * (1. - cl);
    // Shimmer of the airglow band low over the horizon.
    c += vec3(.010, .030, .034) * exp(-y * 9.) * uAurora;
    c += aurora(d) * uAurora * (1. - cl * .5);
  }
  c += uSunCol * smoothstep(.99985, .99993, sd) * 5. * uSunDisc;
  gl_FragColor = vec4(c, 1.);
}`,Ba=6;function pu(r){const t=r.raw.town;if(!t?.length)return new L(0,0,1);const e=o=>t.map(a=>a[o]).sort((a,l)=>a-l)[t.length>>1],n=e(0),i=e(1),s=t.map(o=>Math.hypot(o[0]-n,o[1]-i)).sort((o,a)=>o-a);return new L(n,i,s[Math.floor(s.length*.9)])}function*r1(r){const s=[],o=[],a=[];for(let h=0;h<=44;h++,yield)for(let u=0;u<=256;u++){const f=2300+7700*Math.pow(h/44,1.4),d=u/256*Ue,m=Math.cos(d)*f,v=Math.sin(d)*f;s.push(m,r.seaY(f),v),a.push(r.farElev(m,v)<3)}const l=257;for(let h=0;h<44;h++)for(let u=0;u<256;u++){const f=h*l+u;(a[f]||a[f+1]||a[f+l]||a[f+l+1])&&o.push(f,f+1,f+l,f+1,f+l+1,f+l)}const c=new le;return c.setAttribute("position",new Vt(s,3)),c.setIndex(o),c}function Zl(r,t,e=new L){const n=t.sun[r]*we,i=jl[r].sunEl*we;return e.set(Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i))}class o1{constructor(t,e){this.scene=e,this.pmrem=new ql(t),this.dome=new ve(new Oo(1,32,20),new Le({uniforms:Kt,side:tn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:s1})),this.dome.frustumCulled=!1,this.dome.renderOrder=5,this.clouds=new ys(new vc(350,11e3,48,6).rotateX(-Math.PI/2),new Le({uniforms:Kt,transparent:!0,depthWrite:!1,side:un,vertexShader:"varying vec3 vWp; varying float vF; void main(){ vec4 p = instanceMatrix * vec4(position, 1.); vF = instanceMatrix[3][0]; p.x -= vF; vWp = (modelMatrix * p).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWp, 1.); }",fragmentShader:`varying vec3 vWp; varying float vF; uniform vec3 uCloudLit, uCloudDark; uniform vec2 uCityDir; uniform vec4 uHole;
        ${Kl}
        float dens(vec2 p){
          float t = uTime * .00012;
          float a = texture2D(uNoise, p * .00016 + t).r, b = texture2D(uNoise, p * .0007 + a * .08 - t * 1.7).r;
          return a * .60 + b * .40;
        }
        void main(){
          float r = length(vWp.xz);
          vec2 q2 = vec2(dot(vWp.xz, uCityDir), dot(vWp.xz, vec2(-uCityDir.y, uCityDir.x)));
          float hole = fall(.72, 1.3, length((q2 - uHole.xy) / uHole.zw));
          float n = dens(vWp.xz) + texture2D(uNoise, vWp.xz * .0031 + uTime * .0004).r * .14 - hole * .55;
          float a = smoothstep(.36 + vF * .30, .56 + vF * .28, n);
          a *= smoothstep(1500., 2600., r) * fall(8200., 11000., r);
          if (a < .004) discard;
          float toSun = dens(vWp.xz + uSunDir.xz * 260.);
          float lit = clamp(.28 + vF * .75 + (n - toSun) * 2.4, 0., 1.25);
          vec3 col = mix(uCloudDark, uCloudLit, lit);
          float s = max(dot(normalize(vWp - cameraPosition), uSunDir), 0.);
          col += uFogSun * pow(s, 8.) * .4;
          gl_FragColor = vec4(applyAir(col, vWp, .6), a * .52);
        }`}),Ba),this.clouds.frustumCulled=!1,this.clouds.renderOrder=10,this.water=new ve(new le,new Le({uniforms:Kt,vertexShader:"varying vec3 vWp; void main(){ vWp = position; gl_Position = projectionMatrix * viewMatrix * vec4(vWp, 1.); }",fragmentShader:`varying vec3 vWp; uniform vec3 uZenith, uMid, uHorizon, uGlow; uniform vec2 uCityDir; uniform vec3 uTown; uniform float uCity, uAurora, uLand;
        ${Kl}
        void main(){
          vec3 v = normalize(vWp - cameraPosition);
          float l = length(vWp - cameraPosition);
          vec4 n = texture2D(uNoise, vWp.xz * .0011 + uTime * .0006), n2 = texture2D(uNoise, vWp.xz * .0083 - uTime * .0021), n3 = texture2D(uNoise, vWp.zx * .031 + uTime * .004);
          float calm = fall(500., 5200., l);
          vec2 tilt = (n.gb - .5) * .07 + (n2.gb - .5) * .13 * (.35 + .65 * calm) + (n3.gb - .5) * .10 * calm;
          vec3 N = normalize(vec3(tilt.x, 1., tilt.y));
          vec3 r = reflect(v, N);
          // Waves tilted toward the viewer mirror higher, bluer sky than a flat sheet would.
          r.y = abs(r.y) + .16; r = normalize(r);
          float F = .02 + .98 * pow(1. - max(dot(-v, N), 0.), 5.);
          float az = max(dot(normalize(r.xz + 1e-5), normalize(uSunDir.xz)), 0.);
          vec3 sky = mix(mix(uMid * 1.15, uHorizon, .25 + .75 * pow(az, 1.6)), uMid, 1. - exp(-r.y * 6.5));
          sky = mix(sky, uZenith, 1. - exp(-r.y * 2.1));
          float sd = max(dot(r, uSunDir), 0.);
          sky += uGlow * pow(sd, 48.) * .6;
          // Aurora on the sea: a dim, blotchy sheen that follows cat's-paws of wind, never a stripe.
          sky += vec3(.004, .036, .027) * uAurora * (.25 + 1.5 * smoothstep(.36, .7, n.r * .7 + n2.r * .3));
          // Low sun: a widening field of separate glints. Wave facets at three scales have to line up to flash.
          float path = pow(max(dot(normalize(vec3(r.x, r.y * .3, r.z)), normalize(vec3(uSunDir.x, uSunDir.y * .3, uSunDir.z))), 0.), 46.);
          float facet = smoothstep(.50, .74, n2.r * .5 + n3.r * .36 + n.r * .2);
          sky += uSunCol * path * (.05 + .62 * facet * facet) * (.35 + 1.1 * smoothstep(.4, .62, n.a)) * (1. - uAurora);
          vec3 deep = mix(vec3(.010, .034, .052), vec3(.018, .030, .040), uLand) * (.25 + 2.2 * dot(uMid, vec3(.33)));
          vec3 c = mix(deep, sky, clamp(F * 1.1 + .10, 0., .72));
          c *= 1. + (n.r * .7 + n2.r * .3 - .5) * .5 * (.25 + .75 * calm) * (1. - .6 * uAurora);
          // Town lights in the harbour: short broken ripples close under the quays.
          float rip = smoothstep(.55, .74, n3.r * .6 + n2.r * .45) * (.4 + .6 * smoothstep(.45, .6, n2.a));
          float bay = exp(-pow(max(length(vWp.xz - uTown.xy) - uTown.z * .55, 0.) / (uTown.z * .42), 1.5));
          c += vec3(1., .62, .26) * (rip * .5 + .03) * bay * uCity * .5 * (1. - uLand);
          gl_FragColor = vec4(applyAir(c, vWp, .45), 1.);
        }`})),this.water.frustumCulled=!1,this.cityMat=new Le({uniforms:{...Kt,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:Zi,vertexShader:`attribute float aS; varying float vS; varying float vT; uniform float uTime, uPx;
        void main(){ vS = aS; vT = .82 + .18 * sin(uTime * (1.5 + aS * 5.) + aS * 90.);
          vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * clamp((aS > .93 ? 17000. : 9500.) / -mv.z, 1.8, aS > .93 ? 7. : 4.2); }`,fragmentShader:`varying float vS, vT; uniform float uCity;
        void main(){ float d = length(gl_PointCoord - .5) * 2.; vec3 c = mix(vec3(1., .50, .17), vec3(1., .86, .66), fract(vS * 7.)); if (vS > .985) c = vec3(.45, .85, 1.);
          gl_FragColor = vec4(c * vT * uCity * (vS > .93 ? 2.1 : 1.05) * (exp(-d * d * 7.) + exp(-d * d * 1.6) * .22) * (1. - smoothstep(.8, 1., d)), 1.); }`}),this.group.add(this.dome,this.clouds,this.water,this.sun,this.sun.target);const n=new ve(this.dome.geometry,this.dome.material);n.frustumCulled=!1,this.envScene.add(n,new ve(new Oo(.9,32,12,0,Ue,Math.PI*.52,Math.PI*.48),this.bounce)),this.sun.castShadow=!0;const i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.near=1,i.camera.far=700,i.bias=-5e-4,i.normalBias=.06,i.radius=2;const s=i.camera;s.left=s.bottom=-40,s.right=s.top=40,s.updateProjectionMatrix(),e.add(this.group)}group=new dn;dome;sun=new Ff(16777215,1);preset=jl.golden;env=null;pmrem;envScene=new _f;bounce=new Yn({side:tn});clouds;water;cityMat;houseMat=Ii(new Jn({vertexColors:!0,roughness:.85}));town=[];lowlands=new Map;setPixelRatio(t){this.cityMat.uniforms.uPx.value=t}setResort(t,e){const n=t.vistaDeg*we;Kt.uFogY.value=e.seaY(3600)+40,Kt.uCityDir.value.set(Math.cos(n),Math.sin(n)),Kt.uLand.value=t.land==="fjord"?0:1,Kt.uHole.value.set(3300,0,3500,4300);const i=new zt;for(let o=0;o<Ba;o++){const a=o/(Ba-1);this.clouds.setMatrixAt(o,i.makeTranslation(a,t.cloudY-30+a*85,0))}this.clouds.instanceMatrix.needsUpdate=!0;const s=this.lowlands.get(t.id);Kt.uTown.value.copy(s.town),this.water.geometry=s.water,this.group.remove(...this.town),this.town=s.objects,this.group.add(...this.town)}*prepare(t,e){if(this.lowlands.has(t.id))return;const n=yield*r1(e);yield,this.lowlands.set(t.id,{water:n,objects:yield*this.makeTown(t,e),town:pu(e)})}*makeTown(t,e){const n=$o(t.seed*77),i=[],s=[],o=[],a=(u,f,d,m=n())=>{i.push(u,f,d),s.push(m)};for(const[u,f]of e.raw.lamps??[])e.farElev(u,f)>1.5&&a(u,e.far(u,f)+5,f);const l=(e.raw.town??[]).map(([u,f,d,m,v,g])=>({x:u,z:f,w:d,d:m,ang:v,church:g,e:e.farElev(u,f)})).filter(u=>u.e>1.2);if(l.length){const u=new xe,f=new zt,d=new Pt,m=new L,v=new L,g=new L(0,1,0),p=A=>{const P=A.getAttribute("position").count;return A.deleteAttribute("uv"),A.setAttribute("color",new Vt(new Array(P*3).fill(1),3)),A.computeVertexNormals(),A},y=p(new xi(Math.SQRT1_2,Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0).toNonIndexed()),_=[[-.53,0,.56],[.53,0,.56],[.53,1,0],[-.53,0,.56],[.53,1,0],[-.53,1,0],[.53,0,-.56],[-.53,0,-.56],[-.53,1,0],[.53,0,-.56],[-.53,1,0],[.53,1,0],[.5,0,.5],[.5,0,-.5],[.5,1,0],[-.5,0,-.5],[-.5,0,.5],[-.5,1,0]],x=p(new le().setAttribute("position",new Vt(_.flat(),3))),M=new ys(y,this.houseMat,l.length),w=new ys(x,this.houseMat,l.length),E=[14672092,15262418,13225168,14210248,12172738,15329766,9386540,5533836,13480554,8227456],T=[15331061,15331061,14673647,15002354,8135708,9120802,10238506,3817286,4869975,3099196];for(const[A,P]of l.entries()){A%60===0&&(yield);const z=P.w*P.d,[I,U,F]=P.w>=P.d?[P.w,P.d,P.ang]:[P.d,P.w,P.ang+Math.PI/2],H=z>420,k=H?5.5+n()*4:z>170?4.5+n()*5:3.6+n()*1.6,Z=e.far(P.x,P.z),it=Math.abs(Math.sin(Math.floor(P.x/260)*12.9+Math.floor(P.z/260)*78.2)*43758.5)%1,pt=Gt=>Gt[Math.floor(it*Gt.length+n()*3)%Gt.length];u.setFromAxisAngle(g,-F),M.setMatrixAt(A,f.compose(m.set(P.x,Z-3,P.z),u,v.set(I,k+3,U))),w.setMatrixAt(A,f.compose(m.set(P.x,Z+k,P.z),u,v.set(I,H?.15:Math.min(3.6,U*.36),U))),M.setColorAt(A,d.setHex(H?[14277854,11844804,9279910][Math.floor(n()*3)]:pt(E)).multiplyScalar(.74)),w.setColorAt(A,d.setHex(H?[15133682,5660780,12897494][Math.floor(n()*3)]:pt(T)).multiplyScalar(.95)),n()<.62&&a(P.x+(n()-.5)*22,Z+5+n()*3,P.z+(n()-.5)*22),z>260&&n()<.5&&a(P.x,Z+k+1,P.z,.94+n()*.05)}const b=1500,S=new ys(p(new pc(.5,1,4,1,!0).translate(0,.5,0).toNonIndexed()),this.houseMat,b);for(let A=0;A<b;A++){A%80===0&&(yield);const P=l[Math.floor(n()*l.length)],z=P.x+(n()-.5)*70,I=P.z+(n()-.5)*70,U=e.farElev(z,I)>6?5+n()*6:0;S.setMatrixAt(A,f.compose(m.set(z,e.far(z,I)-1,I),u.identity(),v.set(U*.95,U,U*.95))),S.setColorAt(A,d.setRGB(.028+n()*.03,.042+n()*.03,.034))}for(const A of[M,w,S])A.computeBoundingSphere(),o.push(A);yield,o.push(yield*this.harbour(e,a,n))}const c=new le;c.setAttribute("position",new Vt(i,3)),c.setAttribute("aS",new Vt(s,1));const h=new Qi(c,this.cityMat);return h.frustumCulled=!1,h.renderOrder=30,o.push(h),o}*harbour(t,e,n){const i=[],s=new Pt,o=(x,M,w,E,T,b)=>{const S=x.index?x.toNonIndexed():x;S.deleteAttribute("uv");const A=S.getAttribute("position").count;s.setHex(M),S.setAttribute("color",new Vt(Array.from({length:A},()=>[s.r,s.g,s.b]).flat(),3)),i.push(S.rotateY(b).translate(w,E,T))},a=(x,M,w,E=0,T=0,b=0)=>new es(x,M,w).translate(E,T,b),l=(x,M)=>t.seaY(Math.hypot(x,M));(t.raw.piers??[]).forEach(([x,M,w,E],T)=>{const b=Math.hypot(w-x,E-M),S=-Math.atan2(E-M,w-x),A=(x+w)/2,P=(M+E)/2,z=l(A,P);o(a(b,7,9),4146251,A,z,P,S),o(a(b,.6,6),14542060,A,z+3.6,P,S);for(let it=0;it<b;it+=22)e(x+(w-x)*it/b,z+9,M+(E-M)*it/b,.95);if(b<24)return;const I=1+T%3*.35,U=Math.sin(S),F=Math.cos(S),H=A+U*11.5,k=P+F*11.5,Z=new xi(.5,.36,1,8,1).scale(38*I,6*I,8*I);o(Z,[1916787,8133914,2054725][T%3],H,z+1.6*I,k,S),o(a(12*I,6*I,6*I,-9*I,6.5*I,0),15133164,H,z,k,S),o(a(18*I,1.6*I,5.6*I,5*I,4.8*I,0),12107202,H,z,k,S);for(const it of[-6,11])o(a(.7,13*I,.7,it*I,10*I,0),10133670,H,z,k,S);e(H,z+14*I,k,.97)});const{x:h,y:u,z:f}=pu(t);let d=null;for(let x=-Math.PI;x<Math.PI;x+=.0052){yield;let M=null;for(let w=2400;w<5600;w+=16){const E=Math.cos(x)*w,T=Math.sin(x)*w;if(!(Math.hypot(E-h,T-u)>f*1.15)&&t.farElev(E,T)<0){M=[E,T];break}}if(M&&d){const w=Math.hypot(M[0]-d[0],M[1]-d[1]);if(w<70){const E=(M[0]+d[0])/2,T=(M[1]+d[1])/2,b=l(E,T),S=-Math.atan2(M[1]-d[1],M[0]-d[0]);o(a(w+3,6,8),6119782,E,b,T,S),o(a(w+3,.5,7),12173770,E,b+3.2,T,S),e(E,b+8,T,n()<.3?.95:n()*.9)}}d=M}const[m,v]=t.raw.church??[h,u],g=t.far(m,v),p=-Math.atan2(u-v,h-m+400),y=2;o(a(26*y,11*y,10*y,-12*y,4*y,0),12434098,m,g,v,p),o(new xi(.1,7.6*y,5*y,4,1).rotateY(Math.PI/4).scale(2.3,1,.95).translate(-12*y,12*y,0),3817285,m,g,v,p);for(const x of[-1,1])for(const[M,w]of[[6.2,17],[4.8,22],[3.2,26]])o(a(M*y,w*y,M*y,3*y,w*y/2-1,x*4.6*y),13223613,m,g,v,p);o(a(4*y,14*y,6*y,4*y,6*y,0),11841961,m,g,v,p),e(m+9,g+12,v,.96),e(m+9,g+24,v,.95);const _=new ve(Wf(i),this.houseMat);return i.forEach(x=>x.dispose()),_}setMode(t,e){const n=this.preset=jl[t],i=n.sunEl*we;Zl(t,e,Kt.uSunDir.value),this.sun.castShadow=n.flood<.5,this.sun.color.copy(n.sun),this.sun.intensity=n.sunI,Kt.uSunCol.value.copy(n.sun).multiplyScalar(n.sunI),Kt.uFog.value.copy(n.fog),Kt.uFogSun.value.copy(n.fogSun),Kt.uFogD.value=n.fogD,Kt.uZenith.value.copy(n.zenith),Kt.uMid.value.copy(n.mid),Kt.uHorizon.value.copy(n.horizon),Kt.uGlow.value.copy(n.glow),Kt.uCloudLit.value.copy(n.cloudLit),Kt.uCloudDark.value.copy(n.cloudDark),Kt.uCirrus.value=n.cirrus,Kt.uStars.value=n.stars,Kt.uAurora.value=n.aurora,Kt.uFlood.value=n.flood*1.7,Kt.uCity.value=n.city,Kt.uSparkle.value=n.sparkle,this.scene.environmentIntensity=n.env,Kt.uMid.value.copy(n.envMid),Kt.uHorizon.value.copy(n.envHorizon),Kt.uSunDisc.value=0,this.bounce.color.copy(n.sun).multiplyScalar(n.sunI*Math.sin(i)*.8/Math.PI).add(n.envMid.clone().multiplyScalar(.55)),this.env?.dispose(),this.env=this.pmrem.fromScene(this.envScene,.02,.1,10),this.scene.environment=this.env.texture,Kt.uSunDisc.value=t==="aurora"?0:1,Kt.uMid.value.copy(n.mid),Kt.uHorizon.value.copy(n.horizon)}follow(t){const e=this.sun.shadow.camera,n=(e.right-e.left)/this.sun.shadow.mapSize.x,i=Kt.uSunDir.value,s=new L(0,1,0).cross(i).normalize(),o=i.clone().cross(s),a=Math.round(t.dot(s)/n)*n,l=Math.round(t.dot(o)/n)*n,c=s.multiplyScalar(a).addScaledVector(o,l).addScaledVector(i,t.dot(i));this.sun.target.position.copy(c),this.sun.position.copy(c).addScaledVector(i,350)}}const qf={value:new $(.02,.02)},Yf=Ii(new Jn({vertexColors:!0,side:un}),r=>{r.uniforms.uGlowI=qf,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMat; varying vec3 vMat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat = aMat;`),r.fragmentShader=r.fragmentShader.replace("//__EXTRA__","varying vec3 vMat; uniform vec2 uGlowI;").replace("#include <map_fragment>","clearSight(vWp);").replace("#include <roughnessmap_fragment>","float roughnessFactor = vMat.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vMat.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (vMat.z > 1.5 ? vec3(1., .82, .58) * uGlowI.y : vec3(1., .66, .3) * uGlowI.x * vMat.z);")},"paint"),tt={steel:{c:7765381,r:.45,m:.65},dark:{c:1777445,r:.6,m:.3},orange:{c:15749135,r:.6},white:{c:15001836,r:.75},snow:{c:15265526,r:.9},wood:{c:6178097,r:.9},roof:{c:8265499,r:.65,m:.1},slate:{c:2303790,r:.8},concrete:{c:8751244,r:.95},cabin:{c:13225683,r:.5,m:.1},window:{c:923167,r:.14,m:.3,glow:1},lamp:{c:3354666,r:.6,glow:2}},mu=new Pt;function ht(r,t){const e=r.index?r.toNonIndexed():r;e!==r&&r.dispose(),e.deleteAttribute("uv");const n=e.getAttribute("position").count,i=new Float32Array(n*3),s=new Float32Array(n*3);mu.setHex(t.c);for(let o=0;o<n;o++)mu.toArray(i,o*3),s[o*3]=t.r??.7,s[o*3+1]=t.m??0,s[o*3+2]=t.glow??0;return e.setAttribute("color",new se(i,3)),e.setAttribute("aMat",new se(s,3)),e}const He=r=>{const t=Wf(r);return r.forEach(e=>e.dispose()),t},ut=(r,t,e)=>new L(r,t,e),Ut=(r,t,e,n=0,i=0,s=0)=>new es(r,t,e).translate(n,i,s),Ne=(r,t,e,n=8,i=0,s=0,o=0)=>new xi(r,t,e,n).translate(i,s,o);function Ee(r,t,e,n=6){const i=e.clone().sub(t);return new xi(r,r,i.length(),n).applyQuaternion(new xe().setFromUnitVectors(ut(0,1,0),i.normalize())).translate((t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2)}class jf{parts=[];add(t,e,n=0,i=0,s=0,o=0,a=0){a&&e.rotateX(a),o&&e.rotateY(o),this.parts.push(ht(e.translate(n,i,s),t))}build(t,e=!0){if(!this.parts.length)return;const n=new ve(He(this.parts),Yf);n.castShadow=e,n.receiveShadow=!0,n.matrixAutoUpdate=!1,t.add(n)}}const Ha=new En,a1=new zt;class Vn{constructor(t,e,n,i,s=0,o=Yf,a=!0){this.lods=e,this.cap=n,this.radius=i,this.lift=s,this.m=new Float32Array(n*16),this.p=new Float32Array(n*4),this.meshes=e.map((l,c)=>{const h=new ys(l.geo,o,Math.max(1,n));return h.instanceMatrix.setUsage(As),h.castShadow=a&&c===0,h.receiveShadow=!0,h.frustumCulled=!1,h.count=0,h.matrixAutoUpdate=!1,t.add(h),h})}meshes;m;p;count=0;set(t,e,n=1){e.toArray(this.m,t*16);const i=e.elements;this.p[t*4]=i[12],this.p[t*4+1]=i[13]+this.lift,this.p[t*4+2]=i[14],this.p[t*4+3]=this.radius*n}add(t,e=1){this.count<this.cap&&this.set(this.count++,t,e)}cull(t,e,n){const i=this.lods.map(()=>0);for(let s=0;s<this.count;s++){const o=s*4,a=this.p[o+3],l=Math.hypot(this.p[o]-e.x,this.p[o+1]-e.y,this.p[o+2]-e.z),c=this.lods.findIndex(f=>l<f.to*Math.max(1,a/this.radius));if(c<0||(Ha.center.set(this.p[o],this.p[o+1],this.p[o+2]),Ha.radius=a,l>n&&!t.intersectsSphere(Ha)))continue;const h=this.meshes[c].instanceMatrix.array,u=i[c]++*16;for(let f=0;f<16;f++)h[u+f]=this.m[s*16+f]}this.meshes.forEach((s,o)=>{s.count=i[o],s.visible=i[o]>0,i[o]&&(s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,i[o]*16),s.instanceMatrix.needsUpdate=!0)})}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose()}}const Un=(r,t,e,n=0)=>a1.makeRotationY(n).setPosition(r,t,e),ji='"Barlow Condensed", "Arial Narrow", sans-serif';class l1{constructor(t=2048){this.size=t,this.cv.width=this.cv.height=t,this.g=this.cv.getContext("2d")}cv=document.createElement("canvas");g;x=0;y=0;row=0;quads=[];tex=null;mat=null;cell(t,e,n){this.x+t+4>this.size&&(this.x=0,this.y+=this.row+4,this.row=0);const{x:i,y:s}=this;this.x+=t+4,this.row=Math.max(this.row,e),this.g.save(),this.g.translate(i,s),this.g.beginPath(),this.g.rect(0,0,t,e),this.g.clip(),n(this.g,t,e),this.g.restore();const o=this.size;return{u0:(i+1)/o,u1:(i+t-1)/o,v0:1-(s+e-1)/o,v1:1-(s+1)/o}}add(t,e,n){const i=t.index?t.toNonIndexed():t,s=i.getAttribute("uv");for(let o=0;o<s.count;o++)s.setXY(o,e.u0+(e.u1-e.u0)*s.getX(o),e.v0+(e.v1-e.v0)*s.getY(o));this.quads.push(i.applyMatrix4(n))}board(t,e,n,i){this.add(new Di(t,e).translate(0,0,.032),n,i),this.add(new Di(t,e).rotateY(Math.PI).translate(0,0,-.032),n,i)}build(t,e){this.tex=new Zp(this.cv),this.tex.colorSpace=je,this.tex.anisotropy=e,this.mat=Ii(new Jn({map:this.tex,emissiveMap:this.tex,emissive:16777215,emissiveIntensity:.1,roughness:.75,side:un}),i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`clearSight(vWp);
#include <map_fragment>`)},"sign");const n=new ve(He(this.quads),this.mat);n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,t.add(n)}get texture(){return this.tex}dispose(){this.tex?.dispose(),this.mat?.dispose(),this.cv.width=this.cv.height=0}}const Lr=3.35,$l=.72,Kf=.115,Va={Fjarkinn:2379916,Fjallkonan:11740958,Kóngurinn:2052e3,Drottningin:11542556,Gosinn:2914885};function gu(r,t,e,n){return new yc(new wf(t,!1,"centripetal"),e,r,n)}function Ga(r,t,e){const n=Math.min(t,e)*.42,i=new Li;return i.moveTo(-e/2+n,-t/2),i.lineTo(e/2-n,-t/2),i.quadraticCurveTo(e/2,-t/2,e/2,-t/2+n),i.lineTo(e/2,t/2-n),i.quadraticCurveTo(e/2,t/2,e/2-n,t/2),i.lineTo(-e/2+n,t/2),i.quadraticCurveTo(-e/2,t/2,-e/2,t/2-n),i.lineTo(-e/2,-t/2+n),i.quadraticCurveTo(-e/2,-t/2,-e/2+n,-t/2),new Ki(i,{depth:r,bevelEnabled:!1,curveSegments:2}).translate(0,0,-r/2).rotateY(Math.PI/2)}const Zf=[[-.185,-.066,.1],[-.02,-.055,0],[.145,-.056,-.05]];function vu(r,t){const e=-Lr,n={c:r,r:.72},i={c:10133928,r:.38,m:.7},s=t?10:4,o=gu(.042,[ut(0,.02,0),ut(0,-.5,.02),ut(0,-1.1,.26),ut(0,-1.9,.46),ut(0,e+.98,.44)],t?14:4,s),a=c=>gu(.03,[ut(c*.93,e+.98,.42),ut(c,e+.86,.41),ut(c,e+.3,.36),ut(c,e-.06,.29),ut(c,e-.115,.18),ut(c,e-.12,-.24)],t?16:4,t?8:3),l=[ht(o,i),ht(Ee(.036,ut(-1.02,e+.98,.42),ut(1.02,e+.98,.42),s),i),ht(a(-1.12),i),ht(a(1.12),i)];if(!t)return He([...l,ht(Ut(2.14,.09,.5,0,e-.055,0),n),ht(Ut(2.14,.56,.08,0,0,0).rotateX(.16).translate(0,e+.36,.33),n)]);l.push(ht(Ut(.1,.13,.46,0,0,0),tt.dark),ht(Ut(.2,.09,.2,0,.055,0),i),ht(Ne(.055,.055,.34,10).rotateX(Math.PI/2).translate(.09,-.02,0),tt.orange),ht(Ne(.05,.05,.26,10).rotateZ(Math.PI/2).translate(0,-.13,0),tt.dark),ht(Ne(.075,.075,.07,12).rotateZ(Math.PI/2).translate(0,-.3,0),i));for(const c of[.19,-.19])l.push(ht(Ee(.022,ut(-1.12,e-.118,c),ut(1.12,e-.118,c),7),i));for(const[c,h]of[[e+.12,.375],[e+.62,.425]])l.push(ht(Ee(.02,ut(-1.1,c,h),ut(1.1,c,h),7),i));for(const c of[-.54,0,.54])l.push(ht(Ee(.016,ut(c,e+.02,.35),ut(c,e+.98,.45),6),i),ht(Ut(.03,.05,.5,c,e-.1,0),tt.dark));for(const c of[-1.07,1.07])l.push(ht(Ga(.07,.045,.42).translate(c,e+.27,.12),tt.dark),ht(Ee(.016,ut(c,e-.08,-.06),ut(c,e+.25,-.06),6),i));for(const c of[-.545,.545]){for(const[h,u,f]of Zf)l.push(ht(Ga(1.05,.062,.152).rotateX(f).translate(c,e+u,h),n));for(let h=0;h<4;h++)l.push(ht(Ga(1.05,.135,.058).rotateX(.13).translate(c,e+.14+h*.157,.318+h*.021),h===3?tt.dark:n));for(const h of[-.4,.4])for(let u=0;u<4;u++)l.push(ht(Ne(.012,.012,.012,6).rotateX(Math.PI/2).translate(c+h,e+.14+u*.157,.284+u*.021),i))}return l.push(ht(Ut(.3,.2,.012,0,e+.38,.41),tt.white)),He(l)}const c1=ut(0,-Lr+.72,.3),pr=ut(0,-.46,-.66),h1=1.9;function u1(){const{y:r,z:t}=pr,e=[ht(Ee(.022,ut(-1,r,t),ut(1,r,t),8),tt.steel)];for(const n of[-1.02,1.02])e.push(ht(Ee(.022,ut(n,0,0),ut(n,-.1,-.5),6),tt.steel),ht(Ee(.022,ut(n,-.1,-.5),ut(n,r,t),6),tt.steel));for(const n of[-.54,.54])e.push(ht(Ee(.018,ut(n,r,t),ut(n,-1.16,-.84),6),tt.steel),ht(Ee(.022,ut(n-.22,-1.16,-.84),ut(n+.22,-1.16,-.84),6),tt.dark));return He(e)}const f1=()=>He([ht(Ut(.16,.5,.2,0,-.35,0),tt.dark),ht(Ee(.014,ut(0,-.6,0),ut(0,-2.3,.4),4),tt.dark),ht(Ee(.03,ut(-.5,-2.3,.4),ut(.5,-2.3,.4),5),tt.wood)]),d1=()=>He([ht(Ee(.018,ut(0,0,0),ut(0,-2.1,.5),4),tt.steel),ht(Ne(.17,.17,.05,10).rotateX(1.2).translate(0,-2.15,.52),tt.dark)]);function xu(r,t){const e=r?2.7:1.1,n=[ht(Ut(e*2+.7,r?.3:.16,r?.34:.16,0,.42,0),tt.steel)];for(const i of[-e,e]){if(n.push(ht(Ut(.1,.16,r?2.4:1.1,i,.14,0),tt.dark)),!t)continue;const s=r?6:3;for(let o=0;o<s;o++)n.push(ht(Ne(.17,.17,.1,8).rotateZ(Math.PI/2).translate(i,-.03,(o-(s-1)/2)*.37),tt.dark));r&&n.push(ht(Ut(.5,.04,2.2,i+Math.sign(i)*.4,.55,0),tt.steel),ht(Ee(.02,ut(i+Math.sign(i)*.62,.55,-1.1),ut(i+Math.sign(i)*.62,1.5,-1.1),4),tt.steel),ht(Ee(.02,ut(i+Math.sign(i)*.62,1.5,-1.1),ut(i+Math.sign(i)*.62,1.5,1.1),4),tt.steel))}return He(n)}function _u(r,t){const e=r?.34:.16,n=[ht(Ne(e*.72,e,1,t?12:5,0,.5,0),tt.steel)];if(t&&r){for(const i of[-.2,.2])n.push(ht(Ut(.03,.72,.03,i,.6,e+.12),tt.dark));for(let i=.25;i<.95;i+=.045)n.push(ht(Ut(.4,.0035,.03,0,i,e+.12),tt.dark))}return He(n)}const p1=r=>He([ht(Ne(r+.14,r+.14,1.7,12,0,1.15,0),tt.orange),ht(Ne(r+.155,r+.155,.16,12,0,1.5,0),tt.white),ht(Ne(r+.4,r+.55,.7,10),tt.concrete)]),Ci=Lr+$l-Kf;function m1(r){const t=Ci+(r<0?Wn.h:0),e=[ht(Ne(.42,.52,t+.6,14,0,(t+.6)/2,0),tt.steel),ht(Ne(.7,.7,1.8,14,0,1.2,0),tt.orange)],n=new Li([[-3.6,0],[3.6,0],[3.4,1.1],[2.5,1.7],[-2.5,1.7],[-3.4,1.1]].map(([o,a])=>new $(o,a)));e.push(ht(new Ki(n,{depth:6.4,bevelEnabled:!1}).translate(0,t+.45,-3.2+r*.6),tt.cabin)),e.push(ht(Ut(7.4,.3,6.56,0,t+.72,r*.6),tt.orange),ht(Ut(5.1,.16,6.5,0,t+2.2,r*.6),tt.snow));const i=8.6;e.push(ht(Ut(2.6,2.5,3,i,1.35,r*1.5),tt.cabin),ht(Ut(3.1,.2,3.5,i,2.7,r*1.5),tt.dark),ht(Ut(3,.22,3.4,i,2.9,r*1.5),tt.snow),ht(Ut(2.64,.95,2.4,i,1.75,r*1.5),tt.window));const s=r*-10.6;for(const o of[-2.7,2.7])e.push(ht(Ut(.16,.22,Nn-3,o,t+.3,s/2+r*-1.6),tt.steel));e.push(ht(Ut(10.4,.32,.36,0,t+.55,s),tt.steel),ht(Ut(5.6,.12,.12,0,t+.42,s*.62),tt.steel));for(const o of[-Bo,Bo])e.push(ht(Ne(.16,.2,t+1.2,10,o,(t+.2)/2-.2,s),tt.steel),ht(Ne(.3,.3,1.5,10,o,.95+(r<0?.6:0),s),tt.orange));if(r>0){for(const o of[1.05,4.35])for(const a of[4.4,6.2,8])e.push(ht(Ee(.05,ut(o,0,a),ut(o,1.15,a),6),tt.orange));e.push(ht(Ut(2.6,.03,.14,2.7,.03,-In),{c:12849710,r:.8}))}return He(e)}const g1=r=>He([ht(new _c(r-.05,.1,6,32).rotateX(Math.PI/2),tt.dark),...[0,1,2].map(t=>ht(Ut(r*2,.08,.14).rotateY(t*Math.PI/3),tt.steel))]),Bo=5,In=3.4,v1=()=>({pos:ut(0,0,0),quat:new xe,bar:0,grips:[ut(0,0,0),ut(0,0,0)],vel:ut(0,0,0)}),di=new zt,Co=new zt,x1=ut(1,1,1);class _1{chair;name;bottom=ut(0,0,0);top=ut(0,0,0);dir=ut(0,0,0);side=ut(0,0,0);length=0;level=0;railY=[0,0];plan=0;speed;boost=1;pace=1;offset=0;px=[];cum=[0];count;half;towers=[];poles=[];spin=0;time=0;p1=ut(0,0,0);d1=ut(0,0,0);q1=new xe;e1=new yn;constructor(t,e){this.name=t.name,this.chair=t.type==="chair_lift",this.half=this.chair?2.7:t.type==="drag_lift"?1.1:.75,this.speed=this.chair?5:3;const n=t.type==="rope_tow"||t.type==="magic_carpet",i=this.chair?10.5:n?1.1:6.2,s=this.chair?Ci:n?.95:3.1;let[o,a]=[t.points[0],t.points[t.points.length-1]].map(Ss);e.height(o.x,o.z)>e.height(a.x,a.z)&&([o,a]=[a,o]),this.bottom.set(o.x,e.height(o.x,o.z),o.z),this.top.set(a.x,e.height(a.x,a.z),a.z),this.dir.set(a.x-o.x,0,a.z-o.z);const l=this.plan=this.dir.length();this.dir.normalize(),this.side.set(-this.dir.z,0,this.dir.x);const{side:c}=this,h=this.chair?27:12,u=[],f=t.points.map(Ss).map(A=>({s:(A.x-o.x)*this.dir.x+(A.z-o.z)*this.dir.z,o:(A.x-o.x)*c.x+(A.z-o.z)*c.z})).sort((A,P)=>A.s-P.s).filter(A=>A.s>h+22&&A.s<l-h-22),d=[{s:h,o:0,mapped:!1}];for(const A of[...f,{s:l-h,o:0,end:!0}]){const P=d[d.length-1];if(A.s-P.s<24&&!("end"in A))continue;const z=Math.max(1,Math.round((A.s-P.s)/(this.chair?86:62)));for(let I=1;I<=z;I++)d.push({s:dt(P.s,A.s,I/z),o:dt(P.o,A.o,I/z),mapped:I===z&&!("end"in A)})}const m=A=>{if(A<=d[0].s||A>=d[d.length-1].s)return 0;let P=0;for(;P<d.length-2&&A>d[P+1].s;)P++;return dt(d[P].o,d[P+1].o,(A-d[P].s)/(d[P+1].s-d[P].s))},v=(A,P=m(A))=>e.height(o.x+this.dir.x*A+c.x*P,o.z+this.dir.z*A+c.z*P),g=this.bottom.y+s,p=(this.chair?v(l+Wn.brow+1):this.top.y)+s;this.level=this.chair?Nn:0;const y=(A,P)=>u.push({s:A,y:P,g:0,o:0,mapped:!1});y(0,g),this.chair&&y(Nn,g);const _=u.length;d.forEach(({s:A,o:P,mapped:z},I)=>{const U=v(A,P),F=I===0||I===d.length-1;u.push({s:A,g:U,o:P,mapped:z,y:U+(F?s+(i-s)*.35:i)})});const x=u.length-1;this.chair&&y(l-Nn,p),y(l,p);const M=A=>{let P=0;for(;P<u.length-2&&A>u[P+1].s;)P++;const z=u[P+1].s-u[P].s,I=(A-u[P].s)/z,U=this.chair&&(P===0||P===u.length-2);return dt(u[P].y,u[P+1].y,I)-(U?0:4*I*(1-I)*Math.min(1.3,z*z*16e-5)*(n?.1:1))},w=A=>this.chair?4.2+1.3*et(0,26,Math.min(A,l-A)-Nn):s*.8,E=this.chair?Nn+2:30;for(let A=0;A<14;A++)for(let P=E;P<l-E;P+=this.chair?2:6){const z=v(P)+w(P)-M(P);if(z>0){let I=0;for(;I<u.length-2&&P>u[I+1].s;)I++;I>=_&&I<=x&&(u[I].y+=z*.6),I+1>=_&&I+1<=x&&(u[I+1].y+=z*.6)}}const T=(A,P)=>{P+=m(A),this.px.push(ut(o.x+this.dir.x*A+c.x*P,M(Lt(A,0,l)),o.z+this.dir.z*A+c.z*P))},b=this.half,S=Math.ceil(l/2.5);for(let A=0;A<=S;A++)T(A/S*l,b);for(let A=1;A<10;A++){const P=A/10*Math.PI;T(l+Math.sin(P)*b,Math.cos(P)*b)}for(let A=S;A>=0;A--)T(A/S*l,-b);for(let A=1;A<=10;A++){const P=A/10*Math.PI;T(-Math.sin(P)*b,-Math.cos(P)*b)}for(let A=1;A<this.px.length;A++)this.cum.push(this.cum[A-1]+this.px[A].distanceTo(this.px[A-1]));this.length=this.cum[S],this.count=n?0:Math.max(4,Math.round(this.total/(this.chair?30:18)));for(const A of u.slice(_,x+1)){const P=o.x+this.dir.x*A.s+c.x*A.o,z=o.z+this.dir.z*A.s+c.z*A.o,I=e.height(P,z);this.towers.push({x:P,z,g:I,H:A.y-I,mapped:A.mapped}),this.poles.push({x:P,z,r:this.chair?.5:.25,h:A.y-I+.7})}for(const A of[this.bottom,this.top])this.poles.push({x:A.x,z:A.z,r:this.chair?.8:.3,h:this.chair?Ci+2.2:s+.7});if(this.chair)for(const A of[Nn-.4,l-Nn+.4])for(const P of[-Bo,Bo])this.poles.push({x:o.x+this.dir.x*A+c.x*P,z:o.z+this.dir.z*A+c.z*P,r:.3,h:Ci+.7});if(this.chair)for(const A of[-1.5,l+1.5])this.poles.push({x:o.x+this.dir.x*A+c.x*8.6,z:o.z+this.dir.z*A+c.z*8.6,r:2,h:3});this.railY=[g,p]}get total(){return this.cum[this.cum.length-1]}get ropeSpeed(){return this.speed*this.pace}point(t,e,n){return n.set(this.bottom.x+this.dir.x*t+this.side.x*e,0,this.bottom.z+this.dir.z*t+this.side.z*e)}locate(t,e,n){const i=this.total;t=(t%i+i)%i;let s=0,o=this.cum.length-1;for(;o-s>1;){const a=s+o>>1;this.cum[a]<=t?s=a:o=a}e.lerpVectors(this.px[s],this.px[o],(t-this.cum[s])/(this.cum[o]-this.cum[s])),n.subVectors(this.px[o],this.px[s]).setY(0).normalize()}barAt(t){const e=this.total;return t=(t%e+e)%e,t>this.length?0:et(12,24,t)*et(this.length-17,this.length-31,t)}frame(t,e,n){this.locate(t,this.p1,this.d1);const i=this.chair?et(Nn,32,Math.min(t%this.total,Math.abs(this.length-t%this.total))):1,s=this.chair?Math.sin(this.time*1.1+e*2.1)*.022*i:.05;return this.q1.setFromEuler(this.e1.set(s,Math.atan2(-this.d1.x,-this.d1.z),Math.sin(this.time*.8+e)*.014*i,"YXZ")),n.compose(this.p1,this.q1,x1)}bar(t,e){return e.makeRotationX((1-this.barAt(t))*h1).setPosition(c1)}update(t){this.time+=t,this.pace+=(this.boost-this.pace)*(1-Math.exp(-t*1.8));const e=this.speed*this.pace;this.offset=(this.offset+e*t)%this.total,this.spin-=e/this.half*t}settle(){this.pace=this.boost}dist(t){return(t*(this.total/this.count)+this.offset)%this.total}nearest(t){let e=0,n=1e9;for(let i=0;i<this.count;i++){const s=Math.abs(this.dist(i)-t);s<n&&(n=s,e=i)}return e}nextAt(t,e){let n=0,i=1e9;for(let s=0;s<this.count;s++){const o=this.until(s,t);o>e&&o<i&&(i=o,n=s)}return n}until(t,e){const n=this.total;return((e-this.dist(t))%n+n)%n}place(t,e){const n=this.total;this.offset=((e-t*(n/this.count))%n+n)%n}progress(t){return this.dist(t)/this.length}seat(t,e,n){const i=this.dist(t);this.frame(i,t,di);const s=-.81+e*.54;n.pos.set(s,-Lr+Kf,.1).applyMatrix4(di),n.quat.copy(this.q1),n.bar=this.barAt(i),n.vel.copy(this.d1).multiplyScalar(this.ropeSpeed),this.bar(i,Co).premultiply(di),n.grips[0].set(s-.19,pr.y,pr.z).applyMatrix4(Co),n.grips[1].set(s+.19,pr.y,pr.z).applyMatrix4(Co)}}const $f=new Le({uniforms:{...Kt,uH:{value:720}},transparent:!0,side:un,vertexShader:`attribute vec3 aDir; attribute vec2 aSide; uniform float uH; varying float vA; varying float vS; varying float vL; varying vec3 vW;
    void main(){ vec3 s = normalize(cross(aDir, position - cameraPosition)); vec4 c = projectionMatrix * viewMatrix * vec4(position, 1.);
      float px = max(c.w, .1) * 2. / (projectionMatrix[1][1] * uH); float hw = max(aSide.y, px * .8);
      vA = clamp(aSide.y / (px * .55), .30, 1.); vS = aSide.x; vW = position + s * aSide.x * hw; vL = c.w; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,fragmentShader:`varying float vA; varying float vS; varying float vL; varying vec3 vW; uniform vec3 uFog, uMid; uniform float uFogD;
    void main(){ vec3 c = vec3(.016, .018, .022) + uMid * .05 * (1. - vS * vS); float f = 1. - exp(-pow(vL * uFogD, 1.15)); float e = vA < 1. ? 1. - smoothstep(.55, 1., abs(vS)) : 1.; gl_FragColor = vec4(mix(c, uFog, f), vA * e); }`}),y1=r=>{$f.uniforms.uH.value=r};class Cc{group=new dn;instances=[];lifts=[];chairs=[];bars;tbars;platters;wheels;constructor(){}static*create(t,e,n){const i=new Cc;return yield*i.build(t,e,n),i}*build(t,e,n){for(const c of t)this.lifts.push(new _1(c,e)),yield;const i=this.lifts.filter(c=>c.chair),s=this.lifts.filter((c,h)=>t[h].type==="drag_lift"),o=this.lifts.filter((c,h)=>t[h].type==="platter"),a=c=>c.reduce((h,u)=>h+u.count,0),l=c=>(this.instances.push(c),c);for(const c of i)yield,this.chairs.push(l(new Vn(this.group,[{geo:vu(Va[c.name]??2771576,!0),to:75},{geo:vu(Va[c.name]??2771576,!1),to:1100}],c.count,2.6,-1.8)));this.bars=l(new Vn(this.group,[{geo:u1(),to:90}],a(i),2.6,-1.8)),this.tbars=l(new Vn(this.group,[{geo:f1(),to:420}],a(s),1.6,-1.2,void 0,!1)),this.platters=l(new Vn(this.group,[{geo:d1(),to:420}],a(o),1.6,-1.2,void 0,!1)),this.wheels=l(new Vn(this.group,[{geo:g1(2.7),to:700}],i.length*2,3));for(const c of[!0,!1]){yield;const h=this.lifts.filter(p=>p.chair===c&&p.count>0),u=h.reduce((p,y)=>p+y.towers.length+(c?0:2),0),f=l(new Vn(this.group,[{geo:_u(c,!0),to:110},{geo:_u(c,!1),to:c?2200:1100}],u,7,5)),d=l(new Vn(this.group,[{geo:xu(c,!0),to:110},{geo:xu(c,!1),to:c?2200:1100}],u,3.2)),m=l(new Vn(this.group,[{geo:p1(c?.34:.16),to:c?700:400}],u,1.6,.8)),v=new zt,g=new xe;for(const p of h){const y=Math.atan2(-p.dir.x,-p.dir.z);g.setFromAxisAngle(ut(0,1,0),y);const _=c?[]:[p.bottom,p.top].map(x=>({x:x.x,z:x.z,g:x.y,H:3.1}));for(const x of[...p.towers,..._])f.add(v.compose(ut(x.x,x.g,x.z),g,ut(1,x.H+.7,1))),d.add(Un(x.x,x.g+x.H,x.z,y)),m.add(Un(x.x,x.g,x.z,y))}}for(const c of[0,1]){yield;const h=l(new Vn(this.group,[{geo:m1(c?-1:1),to:2400}],i.length,10,3));for(const u of i){const f=c?u.top:u.bottom;h.add(Un(f.x,u.railY[c]-Ci-(c?Wn.h:0),f.z,Math.atan2(-u.dir.x,-u.dir.z)))}}for(const c of i){const h=`#${(Va[c.name]??2771576).toString(16).padStart(6,"0")}`,u=n.cell(512,104,(f,d,m)=>{f.fillStyle=h,f.fillRect(0,0,d,m),f.fillStyle="#fff",f.fillRect(0,m-7,d,7),f.font=`italic 800 88px ${ji}`,f.textAlign="center",f.textBaseline="middle",f.fillText(c.name.toUpperCase(),d/2,m/2+3,d-40)});for(const[f,d]of[[c.bottom,1],[c.top,-1]]){const m=Un(f.x,c.railY[d>0?0:1]-Ci,f.z,Math.atan2(-c.dir.x,-c.dir.z)).clone();for(const v of[-3.2+d*.6-.06,3.2+d*.6+.06])n.board(5.9,1.2,u,m.clone().multiply(di.makeTranslation(0,Ci+1.05,v)));for(const v of[-3.72,3.72])n.board(5.4,1.1,u,m.clone().multiply(di.makeRotationY(Math.PI/2).setPosition(v,Ci+.98,d*.6)))}}yield,this.carpets(t,e),yield,this.cables(),yield,this.update(0)}carpets(t,e){const n=new jf;this.lifts.forEach((i,s)=>{const o=Math.atan2(-i.dir.x,-i.dir.z),a=ut(0,0,0);if(t[s].type==="magic_carpet")for(let l=2;l<i.plan-2;l+=4){i.point(l,0,a);const c=e.height(a.x,a.z),h=Math.atan2(e.height(a.x+i.dir.x*2,a.z+i.dir.z*2)-e.height(a.x-i.dir.x*2,a.z-i.dir.z*2),4);n.add(tt.dark,Ut(.9,.14,4.06,0,.08,0),a.x,c,a.z,o,h);for(const u of[-.62,.62])n.add(tt.orange,Ut(.26,.2,4.06,u,.08,0),a.x,c,a.z,o,h)}if(t[s].type==="rope_tow")for(const l of i.towers)n.add(tt.orange,Ne(.05,.06,l.H+.4,6,0,l.H/2,0),l.x,l.g,l.z)}),n.build(this.group)}cables(){const t=[],e=[],n=[],i=[],s=(l,c)=>{l.forEach((h,u)=>{const f=l[Math.min(l.length-1,u+1)].clone().sub(l[Math.max(0,u-1)]).normalize(),d=t.length/3;for(const m of[-1,1])t.push(h.x,h.y,h.z),e.push(f.x,f.y,f.z),n.push(m,c);u<l.length-1&&i.push(d,d+1,d+2,d+1,d+3,d+2)})};for(const l of this.lifts)(l.name!==""||l.count)&&s(l.px,l.chair?.028:.014);const o=new le;o.setAttribute("position",new Vt(t,3)),o.setAttribute("aDir",new Vt(e,3)),o.setAttribute("aSide",new Vt(n,2)),o.setIndex(i);const a=new ve(o,$f);a.renderOrder=3,a.frustumCulled=!1,this.group.add(a)}update(t){let e=0,n=0,i=0,s=0,o=0;for(const a of this.lifts){if(t>0&&a.update(t),!a.count)continue;const l=a.chair?this.chairs[o++]:a.half>1?this.tbars:this.platters;for(let c=0;c<a.count;c++){const h=a.dist(c);a.frame(h,c,di),a.chair?(l.set(c,di),this.bars.set(e++,a.bar(h,Co).premultiply(di))):l.set(a.half>1?n++:i++,di)}if(a.chair){l.count=a.count;for(const c of[a.bottom,a.top])this.wheels.set(s++,Un(c.x,a.railY[c===a.top?1:0],c.z,a.spin))}}this.bars.count=e,this.tbars.count=n,this.platters.count=i,this.wheels.count=s}dispose(){this.instances.forEach(t=>t.dispose()),this.group.traverse(t=>{t instanceof ve&&t.geometry.dispose()})}}let Wa=null;function Jf(r){if(Wa)return Wa;let t;r.root.traverse(o=>{o.isSkinnedMesh&&(t=o)});const{position:e,skinIndex:n,skinWeight:i}=t.geometry.attributes,s=r.skiNodes.map(o=>{const a=t.skeleton.bones.indexOf(o),l=new Map;for(let c=0;c<e.count;c++){if(n.getX(c)!==a||i.getX(c)<.999)continue;const h=new L().fromBufferAttribute(e,c).applyMatrix4(t.bindMatrix).applyMatrix4(t.skeleton.boneInverses[a]);if(h.y>-.06||Math.abs(h.x)<.005)continue;const u=Math.round(h.z*1e4)*2+(h.x>0?1:0);(!l.has(u)||h.y<l.get(u).y)&&l.set(u,h)}return[...l.values()]});return Wa={mesh:t,soles:s}}function M1(r,t,e){const{soles:n}=Jf(r);r.root.updateMatrixWorld(!0);const i=n.map((c,h)=>c.map(u=>u.clone().applyMatrix4(r.skiNodes[h].matrixWorld))),s=i.map(c=>c.map(()=>-1e9)),[o,a,l]=[0,1,2].map(()=>new L);for(const c of t.children){const h=c.geometry;if(!c.visible||!h.index||!h.boundingSphere||h.boundingSphere.center.distanceTo(e)>h.boundingSphere.radius+3)continue;const u=h.getAttribute("position"),f=h.getAttribute("aCut");for(let d=0;d<h.index.count;d+=3){const[m,v,g]=[0,1,2].map(y=>h.index.getX(d+y));if(o.fromBufferAttribute(u,m),Math.abs(o.x-e.x)+Math.abs(o.z-e.z)>14)continue;a.fromBufferAttribute(u,v).sub(o),l.fromBufferAttribute(u,g).sub(o);const p=a.x*l.z-l.x*a.z;Math.abs(p)<1e-7||i.forEach((y,_)=>y.forEach((x,M)=>{const w=x.x-o.x,E=x.z-o.z,T=(w*l.z-E*l.x)/p,b=(E*a.x-w*a.z)/p;Math.min(T,b,1-T-b)<-1e-6||f&&f.getX(m)*(1-T-b)+f.getX(v)*T+f.getX(g)*b<0||(s[_][M]=Math.max(s[_][M],o.y+T*a.y+b*l.y))}))}}return i.map((c,h)=>Math.min(...c.map((u,f)=>u.y-s[h][f])))}function b1(r,t){const{mesh:e}=Jf(r);r.root.updateMatrixWorld(!0);const n=t.clone().invert().multiply(e.matrixWorld),i=new L,s={},o=e.geometry.getAttribute("skinIndex");for(let a=0;a<o.count;a++)if(e.getVertexPosition(a,i).applyMatrix4(n),!(Math.abs(i.x+.545)>.514))for(const[l,c,h]of Zf){const u=i.y+Lr-c,f=i.z-l;if(Math.abs(u*Math.cos(h)+f*Math.sin(h))>.029||Math.abs(f*Math.cos(h)-u*Math.sin(h))>.06)continue;const d=e.skeleton.bones[o.getX(a)].name;s[d]=(s[d]??0)+1}return s}const S1=14,w1=3.5,T1=.1,Qf=new MessageChannel,td=[];Qf.port1.onmessage=()=>td.shift()?.();const A1=r=>new Promise(t=>{if(r){td.push(t),Qf.port2.postMessage(0);return}document.hidden?setTimeout(t,0):requestAnimationFrame(()=>setTimeout(t,0))});function E1(r){for(;;){const t=r.next();if(t.done)return t.value}}class yu{done;urgent=!1;cost={longest:0,total:0,slices:0};constructor(t,e=!1){this.urgent=e,this.done=this.run(t)}async run(t){for(let e=performance.now();;){await A1(this.urgent);const n=performance.now(),i=n+(this.urgent?S1:Math.max(w1,Math.min(60,(n-e)*T1)));e=n;let s=t.next();for(;!s.done&&performance.now()<i;)s=t.next();const o=performance.now()-n;if(this.cost.longest=Math.max(this.cost.longest,o),this.cost.total+=o,this.cost.slices++,s.done)return s.value}}}const nr=new L(0,1,0),R1=[[5.7,2.05],[9,3.4],[4.3,1.25]];class C1{constructor(t){this.cam=t}mode="chase";view=0;orbitX=0;orbitY=0;film=0;dir=new L(1,0,0);look=new L;prev=new L;shake=0;t=0;fov=60;fresh=!0;idle=0;swing=0;side=1;cut(){this.fresh=!0,this.swing=this.film=0}thump(t){this.shake=Math.max(this.shake,t)}orbit(t,e){this.orbitX+=t,this.orbitY=Lt(this.orbitY+e,-.5,.9),this.idle=0}sweep(t,e,n){const i=t.world.terrain,s=14;let o=1;for(const a of[t.world.colliders,t.world.screens])for(const l of a){if(l.h<2.5)continue;const c=l.r+.45;if(Math.abs(l.x-e.x)>14+c||Math.abs(l.z-e.z)>14+c)continue;const h=i.height(l.x,l.z)+l.h;if(!(Math.hypot(e.x-l.x,e.z-l.z)<c))for(let u=3;u<=s;u++){const f=u/s;if(Math.hypot(dt(e.x,n.x,f)-l.x,dt(e.z,n.z,f)-l.z)<c&&dt(e.y,n.y,f)<h){o=Math.min(o,(u-1)/s);break}}}o<1&&n.lerpVectors(e,n,o)}update(t,e,n){const i=e.world.terrain;this.t+=t,this.idle+=t,this.idle>1.2&&(this.orbitX*=1-ue(2.2,t),this.orbitY*=1-ue(2.2,t));const{slow:s,riding:o}=n,a=e.vel.length(),l=i.zoneAt(e.pos.x,e.pos.z),c=new L;if(a>1.2&&e.mode!=="lift"?c.copy(e.vel).multiplyScalar(1/a):c.copy(e.fwd),l?.kind==="halfpipe")c.set(l.dx+c.x*.3,-l.grade,l.dz+c.z*.3);else if(e.mode==="air"){const A=Math.hypot(c.x,c.z)||1;c.set(c.x/A,Lt(c.y/A,-.55,.1)*.6-.12,c.z/A)}c.normalize();const h=this.fresh;this.dir.lerp(c,h?1:ue(e.mode==="air"?2.4:4.6,t)).normalize();const u=Math.hypot(this.dir.x,this.dir.z)||1,f=-this.dir.z/u,d=this.dir.x/u;let m=0;if(n.exit>.01)this.side=1,m=2.65*et(0,.7,n.exit);else if(n.queue)m=dt(.95,2.35,n.board);else if(n.trick&&this.mode==="chase"){if(this.film<.02){const A=P=>i.height(e.pos.x+f*P*5,e.pos.z+d*P*5);this.side=A(1)<=A(-1)+.3?1:-1}m=this.side*dt(2.15,.42,et(1.15,.2,e.toLand))}this.film=dt(this.film,n.trick?1:0,h?1:ue(n.trick?4:2.6,t)),this.swing=dt(this.swing,m,h?1:ue(e.mode==="air"?3.6:2.4,t));const v=this.cam,g=new L,p=new L,y=new L().copy(e.pos).addScaledVector(nr,1);let _=14,x=58+15*ie((a-8)/26);const M=o&&this.mode==="chase"?"lift":this.mode;if(M==="lift"&&o){const A=et(26,8,o.end),P=dt(.72+Math.sin(this.t*.07)*.24,.42,A)+this.orbitX,z=dt(4.4,3.7,A);g.set(Math.sin(P)*z,1.55+this.orbitY*2.4,-Math.cos(P)*z).applyQuaternion(o.quat).add(e.pos),p.copy(e.pos).addScaledVector(nr,1.15),x=58,_=20,this.swing=2.65}else if(M==="closeup"||M==="cinematic"){const A=M==="closeup",P=Math.atan2(-e.fwd.x,-e.fwd.z)+(A?Math.PI*.8:.75+Math.sin(this.t*.16)*.9)+this.orbitX,z=A?3.1:6;g.set(Math.sin(P)*z,1.35+this.orbitY*2.4,Math.cos(P)*z).add(e.pos),p.copy(e.pos).addScaledVector(nr,.86),x=A?42:46,_=A?30:14}else{const[A,P]=R1[this.view],z=this.film,I=Math.min(1,Math.abs(this.swing)/1.2),U=dt(dt(A,A*.8,s)+ie(a/34)*.9+(e.mode==="air"?.7:0),4.5,Math.max(z,I*.8)),F=this.dir.clone().applyAxisAngle(nr,this.orbitX+this.swing);I>0&&(F.y*=1-I*.8),F.normalize(),g.copy(e.pos).addScaledVector(F,-U);const H=Math.cos(this.swing);if(g.y+=dt(P,dt(.25,1.9,et(-.6,.9,H)),z)+this.orbitY*4-s*.3*(1-z),p.copy(e.pos).addScaledVector(this.dir,dt(4,0,Math.max(s,I,z))).addScaledVector(nr,dt(1.35,.95,Math.max(s,z))),z>.01){const k=new L().subVectors(e.takeoff,e.pos),Z=Math.min(1.1,k.length()*.08);p.addScaledVector(k.normalize(),Z*z*et(.1,-.5,H)),p.y-=.55*z*et(.3,.9,H)}e.mode==="ground"&&(_=22),x=dt(x+s*4,60,z)}const w=i.height(g.x,g.z)+.75,E=(g.x+e.pos.x)/2,T=(g.z+e.pos.z)/2,b=(i.height(E,T)+.4)*2-(e.pos.y+1);if(g.y=M==="lift"?Math.max(g.y,w):Math.max(g.y,w,Math.min(b,g.y+4)),M!=="lift"&&this.sweep(e,y,g),h)v.position.copy(g),this.look.copy(p),this.fov=x;else{const A=new L().copy(e.pos).sub(this.prev);A.lengthSq()<400&&(v.position.add(A),this.look.add(A)),v.position.lerp(g,ue(_*.42,t)),this.look.lerp(p,ue(_*.6,t)),v.position.y=Math.max(v.position.y,i.height(v.position.x,v.position.z)+.55)}this.prev.copy(e.pos),this.fresh=!1,this.shake*=1-ue(6.5,t);const S=this.shake+et(20,36,a)*.012*(e.mode==="ground"?1:.2);v.lookAt(this.look),v.rotateX(Math.sin(this.t*47)*S*.035),v.rotateZ(Math.sin(this.t*39+1)*S*.03-(M==="chase"&&e.mode==="ground"?e.edge*.045:0)),this.fov=dt(this.fov,x,ue(4,t)),v.fov=this.fov+this.shake*3+(v.aspect<1?14:0),v.updateProjectionMatrix(),v.updateMatrixWorld(),this.orbitX>Ue&&(this.orbitX-=Ue)}}function L1(){const r=new Li;r.moveTo(0,.5),r.lineTo(0,4.6),r.bezierCurveTo(.05,5.4,.7,5.6,1.15,5.15),r.bezierCurveTo(1.05,3.8,1.1,2.2,.95,.75),r.closePath();const t=new xc(r,5),e=t.getAttribute("position"),n=t.getAttribute("uv");for(let i=0;i<e.count;i++)n.setXY(i,e.getX(i)/1.2,(e.getY(i)-.5)/5.1),e.setZ(i,Math.sin(e.getX(i)*2.6)*.09);return t.computeVertexNormals(),t}const P1=(r,t,e)=>(n,i,s)=>{n.fillStyle=t,n.fillRect(0,0,i,s),n.fillStyle=e,n.globalAlpha=.16,n.beginPath(),n.moveTo(0,s*.82),n.lineTo(i,s*.69),n.lineTo(i,s*.765),n.lineTo(0,s*.9),n.fill(),n.globalAlpha=1,n.translate(i*.44,s*.94),n.rotate(-Math.PI/2),n.font=`italic 800 ${Math.round(i*.7)}px ${ji}`,n.textBaseline="middle",n.fillText(r,0,4,s*.76)},Jl=new Le({uniforms:{uI:{value:0},uPx:{value:1}},transparent:!0,depthWrite:!1,blending:Zi,vertexShader:"attribute float aS; uniform float uPx; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; float px = aS * projectionMatrix[1][1] * 420. / -mv.z; vA = clamp(px / 5., .25, 1.); gl_PointSize = uPx * clamp(px, 3., 170.); }",fragmentShader:"varying float vA; uniform float uI; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = exp(-d * d * 5.) * .4 + exp(-d * d * 60.) * 2.4; gl_FragColor = vec4(vec3(1., .77, .46) * g * uI * vA * (1. - smoothstep(.75, 1., d)), 1.); }"}),D1=r=>{Jl.uniforms.uPx.value=r},I1=Ii(new Jn({color:16777215,roughness:.92}),r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRn;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vRn = normalize(mat3(instanceMatrix) * normal);`),r.fragmentShader=r.fragmentShader.replace("//__EXTRA__","varying vec3 vRn;").replace("#include <map_fragment>","clearSight(vWp);").replace("#include <color_fragment>",`
      float side = abs(vRn.x) > abs(vRn.z) ? vWp.z : vWp.x;
      vec4 ra = texture2D(uNoise, vec2(side, vWp.y) * .13), rb = texture2D(uNoise, vWp.xz * .21);
      float str = texture2D(uNoise, vec2(vWp.y * .11 + ra.r * .12, side * .015)).r;
      vec3 rk = mix(vec3(.014, .015, .019), vec3(.085, .08, .078), smoothstep(.3, .75, ra.r * .55 + str * .45));
      rk = mix(rk, vec3(.1, .058, .038), smoothstep(.66, .85, ra.a) * .3);
      float cap = smoothstep(.55, .72, normalize(vRn).y + (rb.r - .5) * .55 + (ra.r - .5) * .3);
      diffuseColor.rgb = mix(rk, vec3(.86, .9, .96), cap);`).replace("#include <normal_fragment_maps>",`
      vec3 facet = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      normal = normalize(mix(normal, facet, .55 * (1. - cap)) + vec3(ra.g - .5, ra.b - .5, 0.) * mix(1.7, .4, cap));`)},"rock"),N1={novice:"#2fa84f",easy:"#2b6fd6",intermediate:"#d8342b",advanced:"#111418"};class Lc{constructor(t){this.t=t}group=new dn;floods=[];rails=[];colliders=[];instances=[];signs=new l1;statics=new jf;tracks=[];posts;screens=[];static*create(t){const e=new Lc(t);return yield*e.build(),e}*build(){const{t}=this;this.posts=this.inst([{geo:He([ht(Ut(.09,2.5,.09,-.9,1.1,-.08),tt.wood),ht(Ut(.09,2.5,.09,.9,1.1,-.08),tt.wood),ht(Ut(2.36,.68,.05,0,2.1,0),tt.dark)]),to:700}],120,1.6,1.3),this.park(),yield,yield*this.trails(),yield,yield*this.buildFloods(),yield,yield*this.rocks(),yield,this.fences();for(const e of t.cfg.lodges)yield,this.lodge(e);yield,yield*this.oldTracks(),this.statics.build(this.group)}finish(t){this.signs.build(this.group,t)}setFlood(t){Jl.uniforms.uI.value=t*1.9,qf.value.set(.02+t*1.5,.02+t*7)}inst(t,e,n,i=0,s,o=!0){const a=new Vn(this.group,t,e,n,i,s,o);return this.instances.push(a),a}view(t){for(const e of this.tracks)e.m.visible=Math.hypot(e.x-t.x,e.z-t.z)<300}spot(t,e,n,i=0){const s=t.at(e,n);return Un(s.x,this.t.height(s.x,s.z),s.z,Math.atan2(-t.dx,-t.dz)+i).clone()}screen(t,e,n,i){const s=ut(e,0,0).applyMatrix4(t);this.screens.push({x:s.x,z:s.z,r:n,h:i})}park(){const t=this.t,e=this.statics,n=t.zone("bigair"),i=new le;i.setAttribute("position",new Vt([0,1.55,0,0,1.98,0,.72,1.84,.08],3)),i.setAttribute("uv",new Vt([0,0,0,1,1,.5],2)),i.computeVertexNormals();const s=this.inst([{geo:He([ht(i,tt.orange),ht(Ee(.022,ut(0,0,0),ut(0,2,0),5),tt.dark),ht(Ne(.075,.09,.5,8,0,.25,0),tt.orange),ht(Ne(.08,.09,.1,8,0,.32,0),tt.dark)]),to:480}],64,1.2,1),o=(d,m,v)=>s.add(this.spot(d,m,v)),a=L1();for(const d of Rs){const m=d.hw+.9;for(const p of[-1,1])o(n,d.lip-.4,d.u+p*m),o(n,d.lip-d.run,d.u+p*(m+.3)),o(n,d.lip+d.gap,d.u+p*(d.hw+3));const v=this.signs.cell(192,192,(p,y,_)=>{p.fillStyle="#10151d",p.fillRect(0,0,y,_),p.strokeStyle="#f0500f",p.lineWidth=11,p.strokeRect(6,6,y-12,_-12),p.fillStyle="#fff",p.font=`italic 800 ${d.size.length>1?124:150}px ${ji}`,p.textAlign="center",p.textBaseline="middle",p.fillText(d.size,y/2-5,_/2+8)}),g=this.spot(n,d.lip-d.run+2,d.u-d.hw-2.3,Math.PI);this.screen(g,0,.6,2.4),this.signs.board(1.15,1.15,v,g.clone().multiply(new zt().makeTranslation(0,1.75,0)));for(const p of[Ut(1.17,1.17,.05,0,1.75,0),Ut(.08,1.4,.08,-.45,.6),Ut(.08,1.4,.08,.45,.6)])e.add(tt.dark,p.applyMatrix4(g));(d.size==="L"||d.size==="XL")&&(d.size==="L"?[["ÍSLAND","#12315f","#ffffff"],["VEISLA","#f0500f","#ffffff"]]:[["ÍSLAND","#c4122e","#ffffff"],["XL AIR","#12315f","#ffd23c"],["VEISLA","#f0500f","#ffffff"],[t.cfg.short.toUpperCase(),"#0e141d","#39d3ee"]]).forEach(([y,_,x],M)=>{const w=this.spot(n,d.lip-3-Math.floor(M/2)*9,d.u+(M%2?d.hw+2.1:-d.hw-3.2));this.screen(w,.5,.75,5.4),this.signs.add(a.clone(),this.signs.cell(128,544,P1(y,_,x)),w),e.add(tt.dark,Ee(.03,ut(0,0,0),ut(0,5.3,0)).applyMatrix4(w))})}const l=t.zone("halfpipe"),c=this.inst([{geo:He([ht(Ee(.022,ut(0,-.1,0),ut(0,.5,0),6),tt.orange),ht(Ne(.026,.026,.09,6,0,.42,0),tt.white)]),to:260}],48,.6,.3);for(let d=ge.start+4;d<ge.end-4;d+=16)for(const m of[-1,1])c.add(this.spot(l,d,m*(ge.deck+3.4)));const h=t.zone("rails"),u=Math.atan2(-h.dx,-h.dz);for(const d of Tc){const m=[],v=[];for(let _=0;_<d.pts.length-1;_++){const x=d.kind==="rainbow"?5:1;for(let M=0;M<x;M++){const w=M/x;let E=dt(d.pts[_][1],d.pts[_+1][1],w);const T=dt(d.pts[_][0],d.pts[_+1][0],w);d.kind==="rainbow"&&(E=.75+Math.sin(T/d.len*Math.PI)*1.15),v.push([T,E])}}v.push(d.pts[d.pts.length-1]);for(const[_,x]of v){const M=h.at(d.s+_,d.u);m.push(ut(M.x,h.plane(d.s+_)+x,M.z))}const g=[0];for(let _=1;_<m.length;_++)g.push(g[_-1]+m[_].distanceTo(m[_-1]));this.rails.push({def:d,pts:m,cum:g,dir:m[m.length-1].clone().sub(m[0]).setY(0).normalize()});const p=[14692657,15764480,16766011,3120708,1867478,7358696];for(let _=0;_<m.length-1;_++){const x=m[_],M=m[_+1],w=x.distanceTo(M),E=Math.asin((M.y-x.y)/w),T=(x.x+M.x)/2,b=(x.y+M.y)/2,S=(x.z+M.z)/2;if(d.kind==="rainbow")p.forEach((A,P)=>e.add({c:A,r:.45},Ut(d.width/6,.05,w+.02,(P-2.5)*(d.width/6),-.025),T,b,S,u,E));else if(d.kind==="box"){e.add({c:15265007,r:.4},Ut(d.width-.12,.05,w,0,-.025),T,b,S,u,E);for(const A of[-.5,.5])e.add(tt.steel,Ut(.08,.1,w,A,-.03),T,b,S,u,E);e.add({c:1192287,r:.45},Ut(d.width-.1,.72,w-.6,0,-.45),T,b,S,u,E)}else e.add(tt.steel,new xi(.065,.065,w+.03,10).rotateX(Math.PI/2).translate(0,-.065,0),T,b,S,u,E)}const y=Math.round(d.len/3);for(let _=0;_<=y;_++){const x=.4+_/y*(d.len-.8);let M=0;for(;M<v.length-2&&v[M+1][0]<x;)M++;const w=dt(v[M][1],v[M+1][1],(x-v[M][0])/(v[M+1][0]-v[M][0])),E=h.at(d.s+x,d.u),T=t.height(E.x,E.z);e.add(d.kind==="box"?tt.dark:tt.orange,Ut(.09,w+.2,.09,0,(w+.2)/2-.3),E.x,T,E.z,u),e.add(tt.dark,Ut(.7,.07,.1,0,.05),E.x,T,E.z,u)}for(const _ of[-1,1])o(h,d.s-4.5,d.u+_*2.1)}const f=(d,m,v,g,p)=>{const y=this.spot(d,m,v,Math.PI),_=this.signs.cell(512,166,(x,M,w)=>{x.fillStyle="#0e141d",x.fillRect(0,0,M,w),x.fillStyle="#f0500f",x.fillRect(0,0,16,w),x.fillStyle="#fff",x.font=`italic 800 74px ${ji}`,x.fillText(g,40,84,M-60),x.fillStyle="#58d4ec",x.font=`600 40px ${ji}`,x.fillText(p,42,138,M-60)});for(const x of[-1.1,0,1.1])this.screen(y,x,.7,2.9);this.signs.board(3.4,1.1,_,y.clone().multiply(new zt().makeTranslation(0,2.3,0)));for(const x of[Ut(3.42,1.12,.05,0,2.3,0)])e.add(tt.dark,x.applyMatrix4(y));for(const x of[-1.5,1.5])e.add(tt.wood,Ut(.1,2.9,.1,x,1.4,-.08).applyMatrix4(y))};f(n,34,-23,"VEISLA · STÖKKPALLAR","S · M · L · XL"),f(l,4,-17,"HÁLFPÍPA","6,5 m veggir"),f(t.zone("cliff"),30,-26,"PÚÐUR OG KLETTASTÖKK","Ótroðið · á eigin ábyrgð"),f(h,14,-9,"RAIL PARK","Box · Rail · Kink")}*trails(){const t=this.t,e=He([ht(Ee(.035,ut(0,-.3,0),ut(0,1.9,0),6),tt.orange),ht(Ne(.04,.04,.2,6,0,1.55,0),tt.dark)]),n=this.inst([{geo:e,to:160},{geo:ht(Ee(.05,ut(0,-.3,0),ut(0,1.9,0),3),tt.orange),to:620}],900,1.1,.9);for(const i of t.tracks){yield;const s=i.len[i.len.length-1];let o=8;for(let a=1;a<i.pts.length-1;a++){if(i.len[a]<o)continue;o+=48;const l=i.pts[a+1].x-i.pts[a-1].x,c=i.pts[a+1].z-i.pts[a-1].z,h=Math.hypot(l,c)||1;for(const u of[-1,1]){const f=i.pts[a].x-c/h*u*14.2,d=i.pts[a].z+l/h*u*14.2;Math.abs(f)>At-30||Math.abs(d)>At-30||t.zoneAt(f,d)||this.onPiste(f,d,i)||n.add(Un(f,t.height(f,d),d))}}i.name&&s>60&&this.sign(i.name,N1[i.difficulty]??"#2b6fd6",i.pts[Math.min(3,i.pts.length-2)],i.pts[Math.min(4,i.pts.length-1)])}for(const i of t.cfg.extraSigns)this.sign(i.name,"#d8342b",i,{x:i.x-5,z:i.z+5})}onPiste(t,e,n){for(const i of this.t.tracks)if(i!==n){for(let s=0;s<i.pts.length;s+=1)if((i.pts[s].x-t)**2+(i.pts[s].z-e)**2<144)return!0}return!1}sign(t,e,n,i){const s=Math.hypot(i.x-n.x,i.z-n.z)||1,o=(i.x-n.x)/s,a=(i.z-n.z)/s,l=Lt(n.x+a*11.5,-At+40,At-40),c=Lt(n.z-o*11.5,-At+40,At-40),h=Un(l,this.t.height(l,c),c,Math.atan2(-o,-a)+Math.PI).clone(),u=this.signs.cell(400,108,(f,d,m)=>{f.fillStyle="#f4f6f8",f.fillRect(0,0,d,m),f.fillStyle=e,f.fillRect(0,0,84,m),f.fillStyle="#fff",f.beginPath(),f.moveTo(26,26),f.lineTo(61,m/2),f.lineTo(26,m-26),f.fill(),f.fillStyle="#10151d",f.font=`800 66px ${ji}`,f.textBaseline="middle",f.fillText(t,100,m/2+5,d-114)});this.screen(h,-.6,.65,2.5),this.screen(h,.6,.65,2.5),this.signs.board(2.3,.62,u,h.clone().multiply(new zt().makeTranslation(0,2.1,0))),this.posts.add(h)}*buildFloods(){const t=this.t,e=(p,y,_,x)=>{for(const w of this.floods)if((w.x-p)**2+(w.z-y)**2<1764)return;if(Math.abs(p)>At-60||Math.abs(y)>At-60)return;const M=Math.hypot(_,x)||1;this.floods.push({x:p,z:y,aimX:_/M,aimZ:x/M,warm:1})},n=t.zone("bigair");for(let p=24;p<n.len;p+=66)for(const y of[-34,34]){const _=n.at(p+(y>0?41:33),y);e(_.x,_.z,n.dx*.55+n.dz*Math.sign(y),n.dz*.55-n.dx*Math.sign(y))}const i=t.zone("halfpipe");for(let p=18;p<i.len;p+=58){const y=i.at(p,15.5);e(y.x,y.z,i.dz,-i.dx)}const s=t.zone("rails");for(let p=20;p<260;p+=60){const y=s.at(p,11.5);e(y.x,y.z,s.dz,-s.dx)}const o=t.tracks.slice().sort((p,y)=>+!!y.name-+!!p.name);for(const p of o){if(yield,!p.name&&p.difficulty==="novice")continue;let y=1;for(let _=4;_<p.pts.length-2;_+=10){const x=p.pts[_+1].x-p.pts[_].x,M=p.pts[_+1].z-p.pts[_].z,w=Math.hypot(x,M)||1,E=p.pts[_].x-M/w*y*16.5,T=p.pts[_].z+x/w*y*16.5;this.floods.length<96&&!t.zoneAt(E,T)&&!this.onPiste(E,T,p)&&e(E,T,M/w*y+x/w*.5,-(x/w)*y+M/w*.5),y=-y}}for(const p of t.cfg.lodges)e(p.x+20,p.z+20,-1,-1);for(const p of t.decks){const y=p.top?12:-9;e(p.x+p.dx*y+p.dz*13,p.z+p.dz*y-p.dx*13,-p.dz,p.dx)}const a=[[-1.6,13.75],[-.8,13.75],[0,13.75],[.8,13.75],[1.6,13.75],[-1.1,12.95],[1.1,12.95]],l=p=>a.flatMap(([y,_])=>[...p?[ht(Ut(.56,.42,.2).rotateX(-.5).translate(y,_,-.16),tt.dark)]:[],ht(Ut(.46,.32,.05,0,0,-.11).rotateX(-.5).translate(y,_,-.16),tt.lamp)]),c=[];for(let p=2.6;p<12.5;p+=.5)c.push(ht(Ut(.36,.03,.03,0,p,.14),tt.steel));const h=He([ht(Ee(.13,ut(0,-.4,0),ut(0,14,0),9),tt.steel),ht(Ut(3.6,.14,.14,0,13.5,0),tt.steel),ht(Ut(2.8,.12,.12,0,12.7,0),tt.steel),...c,...l(!0),ht(Ne(.42,.46,1.9,12,0,1,0),tt.orange),ht(Ne(.47,.47,.34,12,0,1.1,0),tt.white)]),u=He([ht(Ee(.15,ut(0,-.4,0),ut(0,14,0),3),tt.steel),ht(Ut(3.6,.3,.16,0,13.6,0),tt.dark),ht(Ne(.44,.44,1.9,5,0,1,0),tt.orange),...l(!1)]),f=this.inst([{geo:h,to:90},{geo:u,to:1900}],this.floods.length,8,7);for(const p of this.floods)f.add(Un(p.x,t.height(p.x,p.z),p.z,Math.atan2(-p.aimX,-p.aimZ)));const d=[],m=[];for(const p of this.floods){const y=t.height(p.x,p.z);this.colliders.push({x:p.x,z:p.z,r:.5,h:14});for(const[_,x]of a)d.push(p.x-p.aimZ*_*1+p.aimX*.42,y+x-.06,p.z+p.aimX*_+p.aimZ*.42),m.push(1.5)}const v=new le;v.setAttribute("position",new Vt(d,3)),v.setAttribute("aS",new Vt(m,1));const g=new Qi(v,Jl);g.renderOrder=40,g.frustumCulled=!1,this.group.add(g)}*rocks(){const t=this.t,e=Fa(t.cfg.id,5),n=(l,c)=>{let h=new gc(1,c);const u=h.getAttribute("position"),f=ut(0,0,0);for(let d=0;d<u.count;d++){f.fromBufferAttribute(u,d);const m=Math.atan2(f.z,f.x),v=Math.floor(m/Ue*(7+l))+l*13,g=.82+.3*Math.abs(Fe(v*1.7,Math.floor(f.y*2.6+l)*.9+.5)),p=1+Fe(f.x*1.6+l*9,f.y*1.6+f.z*1.6)*.42+Fe(f.x*4.5,f.z*4.5+f.y*4+l)*.16;f.multiplyScalar(g*p),f.y=f.y>.5?.5+(f.y-.5)*.35:f.y,u.setXYZ(d,f.x,f.y*(l===3?1.5:.8),f.z)}return h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=e1(h,.001),h.computeVertexNormals(),h},i=[[],[],[],[]],s=(l,c,h,u=.25)=>{const f=Math.floor(e()*4),d=t.height(l,c),m=h*(.7+e()*.7);i[f].push([new zt().compose(ut(l,d-m*u,c),new xe().setFromEuler(new yn((e()-.5)*.5,e()*Ue,(e()-.5)*.5)),ut(h,m,h*(.7+e()*.6))),Math.max(h,m)]),h>.8&&this.colliders.push({x:l,z:c,r:h*.8,h:m*.75})},o=Math.round(700*t.cfg.rockiness);for(let l=0,c=0;l<6e4&&c<o;l++){l%500===0&&(yield);const h=(e()*2-1)*(At-60),u=(e()*2-1)*(At-60);if(t.rockAt(h,u)<.42||t.groomAt(h,u)>.02||t.zoneAt(h,u))continue;const f=1+Math.floor(e()*4);for(let d=0;d<f;d++){const m=h+(e()-.5)*9,v=u+(e()-.5)*9;t.groomAt(m,v)<.02&&!t.zoneAt(m,v)&&(s(m,v,.4+Math.pow(e(),2.6)*3.4),c++)}}const a=t.zone("cliff");for(let l=-44;l<44;l+=1.5){const c=a.cliffEdge(l),h=Math.abs(l+3)<11;if(e()<.8){const u=a.at(c+2.2+e()*1.6,l);s(u.x,u.z,.7+e()*1.5,.1)}if(!h&&e()<.42){const u=a.at(c-1-e()*5,l);s(u.x,u.z,.4+e()*1.2)}}for(const[l,c]of i.entries()){yield;const h=n(l,3);yield;const u=this.inst([{geo:h,to:55},{geo:n(l,1),to:200},{geo:n(l,0),to:520}],c.length,1.5,0,I1);for(const[f,d]of c)u.add(f,d)}}fences(){const t=this.t,e=Fa(t.cfg.id,9),n=Array.from({length:6},(a,l)=>ht(Ut(8.6,.15,.03,0,.35+l*.29,0),tt.wood)),i=He([...n,...[-4,-1.35,1.35,4].map(a=>ht(Ut(.1,2.5,.1,a,.95,.07),tt.wood))]),s=this.inst([{geo:i,to:700}],60,4.6,1),o=t.tracks.filter(a=>a.name).slice(0,8);for(const a of o){const l=3+Math.floor(e()*6);for(let c=l;c<Math.min(a.pts.length-1,l+5);c++){const h=a.pts[c],u=a.pts[c+1],f=Math.hypot(u.x-h.x,u.z-h.z)||1,d=-(u.z-h.z)/f,m=(u.x-h.x)/f,v=(h.x+u.x)/2+d*25,g=(h.z+u.z)/2+m*25;if(Math.abs(v)>At-40||Math.abs(g)>At-40||t.groomAt(v,g)>.02||t.zoneAt(v,g))continue;const p=Math.atan2(-(u.x-h.x),-(u.z-h.z))+Math.PI/2;s.add(Un(v,t.height(v,g),g,p))}}}lodge(t){const e=this.t.height(t.x,t.z),n=t.kind==="base",i=t.style==="low",s=i?44:n?30:13,o=i?15:n?12:8,a=i?4.1:n?8.4:3.6,l=Un(t.x,e,t.z,t.deg*we).clone(),c=this.statics,h=(T,b,S=0,A=0,P=0)=>c.add(T,b.translate(S,A,P).applyMatrix4(l)),u=(T,b,S,A,P)=>{const z=new Li([[-b/2-A,-.2],[0,S],[b/2+A,-.2],[b/2+A,-.2+P],[0,S+P],[-b/2-A,-.2+P]].map(([I,U])=>new $(I,U)));return new Ki(z,{depth:T+A*2,bevelEnabled:!1}).translate(0,0,-T/2-A).rotateY(Math.PI/2)},f=i?{c:3817544,r:.85}:n?tt.white:tt.wood,d=i?2.6:n?5:2.4;if(h(tt.concrete,Ut(s+.4,1.8,o+.4,0,-.4,0)),h(f,Ut(s,a,o,0,a/2,0)),h(i?tt.slate:tt.roof,u(s,o,d,i?1.4:.7,.22),0,a,0),h(tt.snow,u(s-.8,o-1.4,d-.35,i?1.1:.5,.42),0,a+.42,0),h(f,new Ki(new Li([new $(-o/2,0),new $(o/2,0),new $(0,d)]),{depth:s-.1,bevelEnabled:!1}).translate(0,0,-s/2+.05).rotateY(Math.PI/2),0,a,0),i){const b=new Li([new $(-6.5,0),new $(6.5,0),new $(6.5,a),new $(0,a+5.4),new $(-6.5,a)]);h({c:10104604,r:.8},new Ki(b,{depth:9,bevelEnabled:!1}),0,0,-o/2-3),h(tt.slate,u(9.4,13,5.4,.9,.24).rotateY(Math.PI/2),0,a,-o/2+1.5),h(tt.snow,u(8.8,12,5.1,.7,.4).rotateY(Math.PI/2),0,a+.45,-o/2+1.5);for(let S=-2;S<=2;S++){const A=a+4.2-Math.abs(S)*1.75;h(tt.window,Ut(1.9,A,.12),S*2.15,A/2+.5,-o/2-3.04)}for(let S=0;S<8;S++)for(const A of[-1,1])h(tt.window,Ut(2.9,1.9,.12),A*(13/2+2.4+S%4*3.75),2.1,(S<4?-1:1)*(o/2+.03))}else{const T=n?3:1,b=n?11:4;for(let S=0;S<T;S++)for(let A=0;A<b;A++)for(const P of[-1,1]){const z=dt(-s/2+1.8,s/2-1.8,A/(b-1)),I=1.7+S*2.7;h(tt.slate,Ut(1.36,1.5,.1),z,I,(o/2+.01)*P),h(tt.window,Ut(1.16,1.3,.12),z,I,(o/2+.02)*P)}if(n)for(const S of[-9,0,9])h(tt.white,Ut(2.6,2.4,3),S,a+1.5,-o/2+2.2),h(tt.roof,u(3,2.6,1.2,.25,.16).rotateY(Math.PI/2),S,a+2.7,-o/2+2.2),h(tt.window,Ut(1.4,1.2,.1),S,a+1.6,-o/2+.68)}const m=-o/2-(i?3:0);h(tt.wood,Ut(s*.8,.3,6),0,.35,m-3);for(let T=0;T<(n?5:2);T++){const b=(T-(n?2:.5))*4.4;h(tt.wood,Ut(2.2,.08,.8),b,1.2,m-3);for(const S of[-3.8,-2.2])h(tt.wood,Ut(2.2,.07,.32),b,.9,m+S);h(tt.dark,Ut(.1,.8,1.6),b,.85,m-3)}const v=n?26:8;for(let T=0;T<v;T++)h(T%3?tt.orange:{c:1867478,r:.45},Ut(.09,1.75,.03,0,.9,0).rotateX(.16),-s/2+2+T*.34,.1,m-7.2);h(tt.steel,Ee(.04,ut(-s/2+1.5,1.2,0),ut(-s/2+2+v*.34,1.2,0)),0,0,m-7.1);const g=n?8:4.4,p=n?1.3:.7,y=this.signs.cell(512,Math.round(512*p/g),(T,b,S)=>{T.fillStyle="#12315f",T.fillRect(0,0,b,S),T.fillStyle="#fff",T.font=`800 ${Math.round(S*.78)}px ${ji}`,T.textAlign="center",T.textBaseline="middle",T.fillText(t.name,b/2,S/2+4,b-40)}),_=l.clone().multiply(new zt().makeRotationY(Math.PI).setPosition(i?-13:0,a-(i?.5:.75),-o/2-.12));this.signs.add(new Di(g,p),y,_);const x=new Di(2.5,1.8,10,1),M=x.getAttribute("position");for(let T=0;T<M.count;T++)M.setZ(T,Math.sin(M.getX(T)*2.8)*.16);x.computeVertexNormals(),this.signs.add(x,this.signs.cell(250,180,T=>{T.fillStyle="#02529c",T.fillRect(0,0,250,180),T.fillStyle="#fff",T.fillRect(70,0,40,180),T.fillRect(0,70,250,40),T.fillStyle="#dc1e35",T.fillRect(80,0,20,180),T.fillRect(0,80,250,20)}),l.clone().multiply(new zt().makeTranslation(s/2+5.3,8.6,-o/2-5))),h(tt.white,Ee(.06,ut(s/2+4,0,-o/2-5),ut(s/2+4,9.7,-o/2-5)));const w=Math.cos(t.deg*we),E=Math.sin(t.deg*we);for(let T=-s/2+3;T<=s/2-3;T+=5)this.colliders.push({x:t.x+T*w,z:t.z-T*E,r:o/2,h:a})}*oldTracks(){const t=this.t,e=Fa(t.cfg.id,21),n=[],i=[],s=[],o=[],a=ut(0,0,0),l=(m,v,g)=>{let p=-1;const y=_=>{const x=m(_);return x&&Math.abs(x.x)<At-30&&Math.abs(x.z)<At-30?x:null};for(let _=0;_<v;_+=2.2){const x=y(_),M=y(Math.max(0,_-1.5)),w=y(_+1.5);if(!x||!M||!w){p=-1;continue}const E=w.x-M.x,T=w.z-M.z,b=Math.hypot(E,T)||1,S=n.length/3;t.normal(x.x,x.z,E,T,a);const A=a.y<.75;for(const P of[-.05,.05]){const z=x.x-T/b*P,I=x.z+E/b*P;n.push(z,t.height(z,I)+.022,I),i.push(a.x+T/b*P*9,a.y,a.z-E/b*P*9),s.push(.5,.6,.78,A?0:g*Math.min(1,_/12,(v-_)/12))}p>=0&&o.push(p,p+1,S,p+1,S+1,S),p=S}},c=(m,v)=>{const g=.25+e()*.4;l(p=>m(p,-.16),v,g),l(p=>m(p,.16),v,g)};for(const m of t.tracks){const v=m.len[m.len.length-1],g=Math.min(4,1+Math.floor(v/200));for(let p=0;p<g;p++){yield;const y=2+e()*5,_=26+e()*46,x=e()*Ue,M=(e()-.5)*12,w=(E,T)=>{const b=Lt(Math.floor(E/(v/(m.pts.length-1))),0,m.pts.length-2),S=E/(v/(m.pts.length-1))-b,A=m.pts[b],P=m.pts[b+1],z=P.x-A.x,I=P.z-A.z,U=Math.hypot(z,I)||1,F=M+T+Math.sin(E/_*Ue+x)*y;return{x:A.x+z*S-I/U*F,z:A.z+I*S+z/U*F}};c((E,T)=>{let b=0,S=0;for(let A=-4;A<=4;A++){const P=w(Lt(E+A*3,0,v),T);b+=P.x/9,S+=P.z/9}return{x:b,z:S}},v)}}for(const m of t.zones){const v=m.kind==="halfpipe"?7.5:m.half-4,g=m.kind==="bigair"?12:m.kind==="rails"?5:m.kind==="halfpipe"?9:3;for(let p=0;p<g;p++){yield;const y=m.kind==="halfpipe"?5+e()*3.5:1+e()*5,_=34+e()*50,x=e()*Ue,M=m.kind==="halfpipe"?0:(e()*2-1)*(v-5);c((w,E)=>{const T=Lt(M+E+Math.sin(w/_*Ue+x)*y,-v-1.4,v+1.4);for(const b of Rs)if(m.kind==="bigair"&&Math.abs(T-b.u)<b.hw+6&&w>b.lip-b.run-1&&w<b.lip+b.gap+6)return null;return m.at(w,T)},m.len-4)}}const h=(m,v,g,p,y)=>{let _=-1;for(let x=0;x<=v;x+=1.7){const M=m(x),w=n.length/3,E=Math.min(1,x/6,(v-x)/6);for(const T of[-g,g]){const b=M.x+p*T,S=M.z+y*T;n.push(b,t.height(b,S)+.03,S),i.push(0,1,0),s.push(.04,.23,.62,.62*(v<20?1:E))}_>=0&&o.push(_,_+1,w,_+1,w+1,w),_=w}},u=t.zone("halfpipe"),f=t.zone("bigair");for(const m of[-1,1])h(v=>u.at(ge.start+v,m*(ge.lip+.62)),ge.end-ge.start-6,.09,-u.dz,u.dx);for(const m of Rs)h(v=>f.at(m.lip-.5,m.u-m.hw+.4+v),m.hw*2-.8,-.1,f.dx,f.dz);yield;const d=new Map;for(let m=0;m<o.length;m+=3){const v=`${Math.floor(n[o[m]*3]/200)},${Math.floor(n[o[m]*3+2]/200)}`,g=d.get(v);g?g.push(o[m],o[m+1],o[m+2]):d.set(v,[o[m],o[m+1],o[m+2]])}for(const[m,v]of d){yield;const g=new Map,p=[],y=[],_=[],x=[];for(const b of v){let S=g.get(b);S===void 0&&(S=g.size,g.set(b,S),p.push(n[b*3],n[b*3+1],n[b*3+2]),y.push(i[b*3],i[b*3+1],i[b*3+2]),_.push(s[b*4],s[b*4+1],s[b*4+2],s[b*4+3])),x.push(S)}const M=new le;M.setAttribute("position",new Vt(p,3)),M.setAttribute("normal",new Vt(y,3)),M.setAttribute("color",new Vt(_,4)),M.setIndex(x);const w=new ve(M,ed);w.receiveShadow=!0,w.renderOrder=1;const[E,T]=m.split(",").map(b=>Number(b)*200+100);this.tracks.push({m:w,x:E,z:T}),this.group.add(w)}}dispose(){this.instances.forEach(t=>t.dispose()),this.signs.dispose(),this.group.traverse(t=>{(t instanceof ve||t instanceof Qi)&&t.geometry.dispose()})}}const ed=Ii(new Jn({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6}),void 0,"trk"),li=900,U1=2.5;class Mu{mesh;pos=new Float32Array(li*4*3);nor=new Float32Array(li*4*3);col=new Float32Array(li*4*4);idx=new Uint16Array(li*18);head=0;last=new L(1e9,0,0);broken=!0;w=0;constructor(){const t=new le,e=(n,i)=>new se(n,i).setUsage(As);t.setAttribute("position",e(this.pos,3)),t.setAttribute("normal",e(this.nor,3)),t.setAttribute("color",e(this.col,4)),t.setIndex(new se(this.idx,1).setUsage(As)),this.mesh=new ve(t,ed),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.renderOrder=2}link(t,e){if(!e){this.idx.fill(0,t*18,t*18+18);return}const n=(t+1)%li;for(let i=0,s=t*18;i<3;i++,s+=6){const o=t*4+i,a=n*4+i;this.idx[s]=o,this.idx[s+1]=o+1,this.idx[s+2]=a,this.idx[s+3]=o+1,this.idx[s+4]=a+1,this.idx[s+5]=a}}reset(){this.col.fill(0),this.idx.fill(0),this.head=0,this.broken=!0,this.last.set(1e9,0,0),this.touch()}touch(){const t=this.mesh.geometry;for(const e of["position","normal","color"])t.getAttribute(e).needsUpdate=!0;t.index.needsUpdate=!0}lift(){this.broken=!0}add(t,e,n,i,s,o,a){const l=this.last.distanceTo(t);if(l<.35)return;if(l>U1)this.broken=!0;else if(!this.broken&&(t.x-this.last.x)*i.x+(t.z-this.last.z)*i.z<=0)return;this.last.copy(t),this.w=this.broken?s*.6:this.w+(s-this.w)*Math.min(1,l*.4),s=this.w;const c=this.head,h=(c+li-1)%li,u=[-1.7,-.7,.7,1.7],f=[-.25,.95,-.95,.25];for(let d=0;d<4;d++){const m=(c*4+d)*3,v=t.x+e.x*u[d]*s,g=t.z+e.z*u[d]*s;this.pos[m]=v,this.pos[m+1]=a.surface(v,g)+.024,this.pos[m+2]=g,this.nor[m]=n.x+e.x*f[d],this.nor[m+1]=n.y,this.nor[m+2]=n.z+e.z*f[d];const p=(c*4+d)*4,y=d===1||d===2;this.col[p]=y?.42:.95,this.col[p+1]=y?.54:.97,this.col[p+2]=y?.76:1,this.col[p+3]=this.broken?0:y?o:0,this.col[((c+1)%li*4+d)*4+3]=0}if(this.broken)for(let d=0;d<4;d++)this.col[(h*4+d)*4+3]=0;this.link(h,!this.broken),this.link(c,!1),this.broken=!1,this.head=(c+1)%li,this.touch()}}const xn=5200;class z1{points;p=new Float32Array(xn*3);v=new Float32Array(xn*3);a=new Float32Array(xn*4);rot=new Float32Array(xn);spin=new Float32Array(xn);grow=new Float32Array(xn);life=new Float32Array(xn);max=new Float32Array(xn);s0=new Float32Array(xn);head=0;mat;constructor(){const t=new le;t.setAttribute("position",new se(this.p,3).setUsage(As)),t.setAttribute("aP",new se(this.a,4).setUsage(As)),t.setAttribute("aR",new se(this.rot,1).setUsage(As)),this.mat=new Le({uniforms:{...Kt,uAmb:{value:new Pt(.4,.5,.7)},uH:{value:720},uWarm:{value:0},uDeep:{value:0}},transparent:!0,depthWrite:!1,blending:Wu,blendSrc:Xu,blendDst:Po,vertexShader:`attribute vec4 aP; attribute float aR; varying float vR; varying vec4 vP; varying vec3 vW; varying float vZ; uniform float uH;
        void main(){ vP = aP; vR = aR; vW = position; vec4 mv = viewMatrix * vec4(position, 1.); vZ = -mv.z; gl_Position = projectionMatrix * mv;
          float s = aP.x * projectionMatrix[1][1] * uH * .5 / max(vZ, .1); gl_PointSize = aP.y <= 0. ? 0. : clamp(s, 1., 420.); if (aP.y <= 0.) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`varying float vR; varying vec4 vP; varying vec3 vW; varying float vZ; uniform sampler2D uNoise; uniform vec3 uSunCol, uSunDir, uAmb; uniform float uWarm, uDeep;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.; float d = dot(q, q);
          vec3 V = normalize(vW - cameraPosition); float fs = max(dot(V, uSunDir), 0.);
          vec3 amb = uAmb + vec3(1., .74, .46) * uWarm;
          // Every sprite has its own turn and stretch, so no two share an outline.
          float an = vP.z * 6.28 + vR; float ca = cos(an), sa = sin(an); vec2 r = mat2(ca, -sa, sa, ca) * q;
          if (vP.w > .5) {
            if (d > 1.) discard;
            // Broken flakes: an angular sliver rather than a dot.
            float e = abs(r.x) * (1.1 + fract(vP.z * 7.) * 1.3) + abs(r.y) * (1.1 + fract(vP.z * 13.) * .7);
            float a = (1. - smoothstep(.35, 1.05, e)) * vP.y * smoothstep(.5, 1.4, vZ);
            vec3 c = amb + uSunCol * (.16 + .5 * pow(fs, 4.));
            gl_FragColor = vec4(c * 1.15 * a, a);
          } else {
            // Type 0..-1: rolling billow to dense core, thrown straight off the edge.
            float tight = clamp(-vP.w, 0., 1.);
            r *= vec2(1. + .55 * fract(vP.z * 5.3), 1.);
            float s = dot(r, r);
            vec4 n = texture2D(uNoise, r * .09 + vP.z * 3.7 + vR * .02); vec4 n2 = texture2D(uNoise, r * .27 + vP.z * 1.3 - vR * .03); vec4 n3 = texture2D(uNoise, r * .8 + vP.z * 9.1);
            // Gaussian falloff eroded by three scales of noise. It is already nothing well inside the sprite's edge.
            float soft = exp(-s * mix(3.1, 2.3, tight)) - .045;
            float wisp = (n.r - .5) * 1.5 + (n2.r - .5) * 1.0 + (n3.r - .5) * .55;
            float body = smoothstep(.02, .85, soft + soft * wisp * 1.7) * (1. - smoothstep(.45, .92, d));
            float a = body * vP.y * smoothstep(1.4, 4.4, vZ);
            if (a < .003) discard;
            // Fake volume normal so billows have a lit and a shaded side.
            vec3 N = vec3(q.x, -q.y, sqrt(max(0., 1. - min(d, 1.)))) + vec3(n2.g - .5, n2.b - .5, 0.) * 1.9 + vec3(n3.g - .5, n3.b - .5, 0.) * .8;
            vec3 L = (viewMatrix * vec4(uSunDir, 0.)).xyz;
            float w = clamp(dot(normalize(N), L) * .5 + .5, 0., 1.);
            // Lit crown over a blue-grey belly: the shade is what lets white smoke stand out from white snow.
            float lit = smoothstep(.24, .78, w * .72 + .28 * (.5 - .5 * q.y) + (n2.r - .5) * .35);
            vec3 grey = mix(vec3(dot(amb, vec3(.3, .55, .15))), amb, .5);
            vec3 belly = grey * vec3(.62, .69, .78) + uSunCol * .014;
            vec3 crown = grey * .9 + uSunCol * (.17 + .10 * tight);
            // Under a high sun the snow behind is as bright as the smoke: only its own shade gives it a shape.
            belly *= 1. - uDeep * .16 * smoothstep(.15, .7, body);
            lit = mix(lit, smoothstep(.34, .80, lit), uDeep);
            crown += uSunCol * .11 * uDeep;
            vec3 c = mix(belly, crown, lit);
            // Thin edges glow when the sun is behind them.
            c += uSunCol * (.05 + .5 * pow(fs, 5.)) * (1. - body) * lit;
            gl_FragColor = vec4(c * a, a);
          }
        }`}),this.points=new Qi(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=60}emit(t,e,n,i,s,o,a,l,c,h){const u=this.head;this.head=(u+1)%xn,this.p.set([t,e,n],u*3),this.v.set([i,s,o],u*3),this.s0[u]=a,this.life[u]=this.max[u]=l,this.a.set([a,c,Math.random(),h],u*4),this.a0[u]=c,this.rot[u]=0,this.spin[u]=(Math.random()-.5)*(h>0?16:1.7),this.grow[u]=h<0?2.6:2.2+Math.random()*Math.random()*5}a0=new Float32Array(xn);clear(){this.life.fill(0);for(let t=0;t<xn;t++)this.a[t*4+1]=0}update(t,e){for(let n=0;n<xn;n++){if(this.life[n]<=0)continue;this.life[n]-=t;const i=n*3,s=this.a[n*4+3]>0,o=1-Math.max(0,this.life[n])/this.max[n];this.rot[n]+=this.spin[n]*t;const a=Math.exp(-(s?.7:1.2+n%7*.18)*t);if(this.v[i]=this.v[i]*a+(s?0:1.5*t),!s){const l=Math.sin(this.p[i+2]*.9+n)*2.2*t;this.v[i+1]+=l,this.v[i+2]+=Math.cos(this.p[i]*.8+n*1.7)*2*t}this.v[i+1]=this.v[i+1]*a-(s?7.5:1.15)*t,this.v[i+2]*=a,this.p[i]+=this.v[i]*t,this.p[i+1]+=this.v[i+1]*t,this.p[i+2]+=this.v[i+2]*t,s&&(n&3)===0&&o>.2&&this.p[i+1]<e.height(this.p[i],this.p[i+2])&&(this.life[n]=0),this.a[n*4]=s?this.s0[n]:this.s0[n]*(1+this.grow[n]*(1-Math.exp(-o*2.4))),this.a[n*4+1]=this.life[n]<=0?0:this.a0[n]*(s?1-o*o:Math.pow(1-o,1.35)*ie(o*14))}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aP").needsUpdate=!0,this.points.geometry.getAttribute("aR").needsUpdate=!0}}function F1(){const t=new Float32Array(3300);for(let i=0;i<1100*3;i++)t[i]=Math.random()*44;const e=new le;e.setAttribute("position",new se(t,3));const n=new Qi(e,new Le({uniforms:Kt,transparent:!0,depthWrite:!1,blending:Zi,vertexShader:`uniform float uTime; uniform vec3 uSunDir; varying float vA; varying float vF;
      void main(){
        vec3 q = position + vec3(uTime * .9 + sin(uTime * .4 + position.y) * .8, -uTime * .55, uTime * .35 + cos(uTime * .5 + position.x) * .6);
        q = mod(q - cameraPosition, 44.) - 22.; float l = length(q);
        vec4 mv = viewMatrix * vec4(q + cameraPosition, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(16. / -mv.z, 1.2, 4.);
        vF = pow(max(dot(normalize(q), uSunDir), 0.), 3.);
        vA = (1. - smoothstep(13., 22., l)) * smoothstep(1., 3., l) * (.35 + .65 * pow(abs(sin(uTime * 3. + position.z * 7.)), 6.));
      }`,fragmentShader:"varying float vA, vF; uniform vec3 uSunCol, uFog; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4((uFog * .45 + uSunCol * (.05 + .35 * vF)) * vA * (1. - smoothstep(.1, .5, d)), 1.); }"}));return n.frustumCulled=!1,n.renderOrder=61,n}class k1{group=new dn;trails=[new Mu,new Mu];cloud=new z1;carry=0;f=new L;s=new L;p=new L;constructor(){this.group.add(this.trails[0].mesh,this.trails[1].mesh,this.cloud.points,F1())}audit(){let t=0,e=0;for(const n of this.trails){const i=n.mesh.geometry.getAttribute("position"),s=n.mesh.geometry.index;for(let o=0;o<s.count;o+=3){const a=s.getX(o),l=s.getX(o+1),c=s.getX(o+2);if(!(a===l&&l===c)){e++;for(const[h,u]of[[a,l],[l,c],[c,a]])t=Math.max(t,Math.hypot(i.getX(h)-i.getX(u),i.getY(h)-i.getY(u),i.getZ(h)-i.getZ(u)))}}}return{longest:t,count:e}}reset(){this.trails.forEach(t=>t.reset()),this.cloud.clear()}update(t,e,n,i,s){if(this.cloud.update(t,n),e.mode!=="ground"&&e.mode!=="glide"){this.trails.forEach(m=>m.lift()),e.mode==="bail"&&e.bailT<.9&&t>0&&this.burst(e.pos,e.vel,3+Math.floor(e.vel.length()*.4),.7,.6);return}const o=e.vel.length();this.f.copy(e.fwd),this.s.crossVectors(this.f,e.normal).normalize();const a=ie(Math.abs(e.edge)/1.05),l=e.powder,c=s.filter(m=>m.on&&m.gap<.01);if(s.forEach((m,v)=>{if(!m.on||m.gap>.01){this.trails[v].lift();return}if(o<.4)return;const g=dt(.05,.095,l)+ie(Math.abs(e.slip)/5)*.12+(i?.1:0);this.trails[v].add(m.mark,this.s,n.normal(m.mark.x,m.mark.z,this.f.x,this.f.z,this.p),e.vel,g,Lt(.35+m.load*a*.6+l*.3,0,.92)*(1-ie(n.rockAt(m.tail.x,m.tail.z)*1.4)),n)}),!c.length)return;const h=a*a+ie(Math.abs(e.slip)/4)*1.1+(i?1.3:0)+l*(.3+a*1.1);this.carry+=h*ie((o-2.5)/12)*(760+220*l)*t;const u=i?0:l*(1-ie(a/.4));let f=Math.min(200,Math.floor(this.carry));this.carry-=Math.floor(this.carry);const d=-Math.sign(e.edge||e.slip||.01);for(;f-- >0;){const m=c[c.length>1&&Math.random()<c[1].load/(c[0].load+c[1].load)?1:0],v=Math.random(),g=Math.random(),p=g<.035+.05*l,y=!p&&g<.2+.12*l,_=p||y||g<.36+.3*l,M=i||l>.5&&a<.3?(Math.random()<.5?-1:1)*(.45+.45*u+Math.random()*.8):d*(.35+Math.random()*.75),w=(1.3+o*.2)*(.45+a+.2*u)*M*(y?1.15:1),E=(.8+o*(.05+.075*a+.075*l))*(.3+Math.random()*(y?.9:_?.75:1))*(1-.5*u),T=p?.12+Math.random()*.12:_?.2+Math.random()*.25+l*.32:.25+Math.random()*.45,b=.45*Math.random(),S=p?.45+Math.random()*.5:y?.07+Math.random()*.13+.07*l:_?.12+Math.random()*Math.random()*.45+l*(.08+Math.random()*.3):.016+Math.random()*Math.random()*.05,A=p?1.8+Math.random()*1.2:y?.35+Math.random()*.45:_?.8+Math.random()*1.1+l*.8:.45+Math.random()*.8,P=p?.09:y?.5+.3*a:_?(.26+a*.16+.12*l)*(1-.5*u):.95;this.cloud.emit(m.tail.x+(m.tip.x-m.tail.x)*b-this.f.x*v*o*t+this.s.x*M*.1,m.tail.y+(m.tip.y-m.tail.y)*b+e.sink+.03-this.f.y*v*o*t,m.tail.z+(m.tip.z-m.tail.z)*b-this.f.z*v*o*t+this.s.z*M*.1,e.vel.x*T+this.s.x*w,Math.max(0,e.vel.y*T)+E,e.vel.z*T+this.s.z*w,S,A,P,y?-1:_?0:1)}}burst(t,e,n,i,s,o){const a=Math.atan2(e.z,e.x);for(let l=0;l<n;l++){const c=a+(l&1?1:-1)*(Math.PI/2)+(Math.random()-.5)*2.1,h=Math.random(),u=Math.random()<.25+.3*s,f=(1.6+h*5)*i,d=Math.cos(c),m=Math.sin(c),v=u&&Math.random()<.5?.05+.15*Math.random():.3+.5*Math.random(),g=u?.75+Math.random()*.5:.35+Math.random()*.4;this.cloud.emit(t.x+d*g,t.y+.04-(o?(o.x*d+o.z*m)/o.y*g:0),t.z+m*g,d*f+e.x*v,(u?.5+Math.random()*2.6:1.2+Math.random()*5)*i,m*f+e.z*v,u?.18+Math.random()*Math.random()*.95*i:.02+Math.random()*Math.random()*.075,u?.9+Math.random()*(.8+s*1.4):.6+Math.random()*1.1,u?.24+.24*s:1,u?l%3?0:-.7:1)}}shed(t,e){for(let n=0;n<46;n++){const i=.35+Math.random()*.5;this.cloud.emit(t.x+(Math.random()-.5)*.8,t.y+.05,t.z+(Math.random()-.5)*.8,e.x*i+(Math.random()-.5)*2,Math.max(0,e.y)*i+Math.random()*1.6,e.z*i+(Math.random()-.5)*2,n%3?.02+Math.random()*.03:.15+Math.random()*.2,.6+Math.random()*.9,n%3?1:.2,n%3?1:0)}}}class O1{points;p=new Float32Array(480);v=new Float32Array(480);l=new Float32Array(160);h=0;constructor(){const t=new le;t.setAttribute("position",new se(this.p,3)),t.setAttribute("aL",new se(this.l,1)),this.points=new Qi(t,new Le({transparent:!0,depthWrite:!1,blending:Zi,vertexShader:"attribute float aL; varying float vL; void main(){ vL = aL; vec4 m = viewMatrix * vec4(position, 1.); gl_Position = aL <= 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * m; gl_PointSize = clamp(26. / -m.z, 1.5, 6.); }",fragmentShader:"varying float vL; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(6., 2.6, .7) * (1. - smoothstep(0., .5, d)) * vL * 2., 1.); }"})),this.points.frustumCulled=!1,this.points.renderOrder=62}emit(t,e,n){for(;n-- >0;){const i=this.h;this.h=(i+1)%160,this.p.set([t.x,t.y,t.z],i*3),this.v.set([e.x*.45+(Math.random()-.5)*4,.6+Math.random()*2.6,e.z*.45+(Math.random()-.5)*4],i*3),this.l[i]=.25+Math.random()*.4}}update(t){for(let e=0;e<160;e++)if(this.l[e]>0){this.l[e]-=t,this.v[e*3+1]-=9.8*t;for(let n=0;n<3;n++)this.p[e*3+n]+=this.v[e*3+n]*t}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aL").needsUpdate=!0}}const B1='<svg viewBox="0 0 38 26" aria-hidden="true"><path fill="currentColor" stroke="none" d="M11 2h16c6 0 9 6 10 14 .6 5-1 8-4 8-3.400 0-5-6-8-6H13c-3 0-4.600 6-8 6-3 0-4.600-3-4-8C2 8 5 2 11 2zm-1 5v3H7v3h3v3h3v-3h3v-3h-3V7zm15.500 1.200a2 2 0 100 4 2 2 0 000-4zm4 4a2 2 0 100 4 2 2 0 000-4z"/></svg>',H1=`<svg viewBox="0 0 260 176" fill="none" stroke="#dfe9f2" stroke-width="2" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="13" font-weight="600" role="img" aria-label="Skýringarmynd af fjarstýringu">
<path d="M78 44h104c30 0 44 26 50 62 5 30-4 48-20 48-19 0-27-32-46-32H94c-19 0-27 32-46 32-16 0-25-18-20-48 6-36 20-62 50-62z" fill="rgba(255,255,255,.07)"/>
<path d="M58 40c4-10 14-13 34-12M202 40c-4-10-14-13-34-12" stroke-width="5" stroke="#4fd6f0"/>
<circle cx="80" cy="76" r="14"/><circle cx="80" cy="76" r="6" fill="#dfe9f2"/><circle cx="156" cy="104" r="13"/><circle cx="156" cy="104" r="6" fill="#dfe9f2"/>
<path d="M99 95h8v7h7v8h-7v7h-8v-7h-7v-8h7z"/>
<circle cx="186" cy="90" r="7.500" fill="#39b25a" stroke="none"/><circle cx="201" cy="76" r="7.500" fill="#d8453b" stroke="none"/><circle cx="171" cy="76" r="7.500" fill="#2f74d8" stroke="none"/><circle cx="186" cy="62" r="7.500" fill="#e0a92e" stroke="none"/>
<g fill="#fff" stroke="none" text-anchor="middle" font-size="11"><text x="186" y="94">A</text><text x="201" y="80">B</text><text x="171" y="80">X</text><text x="186" y="66">Y</text></g>
<g fill="#dfe9f2" stroke="none" text-anchor="middle" font-size="12"><text x="186" y="110">✕</text><text x="217" y="80">○</text><text x="155" y="80">□</text><text x="186" y="52">△</text></g>
<g fill="#dfe9f2" stroke="none"><text x="6" y="14">LT / L2 · Húka</text><text x="254" y="14" text-anchor="end">RT / R2 · Grip</text><text x="6" y="30">LB / L1</text><text x="254" y="30" text-anchor="end">RB / R1</text><text x="130" y="38" text-anchor="middle">Valmynd</text></g>
<rect x="138" y="70" width="10" height="6" rx="3"/><rect x="112" y="70" width="10" height="6" rx="3"/></svg>`,V1=[["Beygja / snúningur í lofti","A D","Vinstri pinni","Vinstri pinni"],["Húka (hraði)","W eða Shift","LT","L2"],["Bremsa","S","Vinstri pinni aftur","Vinstri pinni aftur"],["Stökkva (halda og sleppa)","Bil","A","✕"],["Heljarstökk fram / aftur","W / S í lofti","Vinstri pinni","Vinstri pinni"],["Grip: Mute","1","RT + X","R2 + □"],["Grip: Japan","2","RT + Y","R2 + △"],["Grip: Safety","3","RT + B","R2 + ○"],["Grip: Tail","4","RT + A","R2 + ✕"],["Grip: Nose / Blunt","W + 1 / S + 4","RT + ↑ / ↓","R2 + ↑ / ↓"],["Grip: Truckdriver","Tvö grip saman","RT + LT","R2 + L2"],["Jafnvægi á handriði / skipta um stíl","A D / W S","Vinstri pinni","Vinstri pinni"],["Hægmynd í lofti","Q eða E","LB eða RB","L1 eða R1"],["Fara í stólalyftu","L","X","□"],["Byrja aftur","R","Y","△"],["Snúa myndavél","Draga með mús","Hægri pinni","Hægri pinni"],["Skipta um sjónarhorn","C","RS (ýta)","R3 (ýta)"],["Valmynd","M eða Esc","Menu / View","Options / Create"],["Velja / til baka í valmynd","Enter / Esc","A / B","✕ / ○"]],Xa=r=>{const t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstElementChild},bu=r=>Math.round(r).toString().replace(/\B(?=(\d{3})+$)/g,"."),Su=Math.PI*52;class G1{constructor(t,e){this.act=e,this.el=Xa(`<div id="hud">
      <div class="score"><div><div class="lbl">Stig</div><div class="num" data-k="num">0</div><div class="sub" data-k="sub"></div></div><div class="x" data-k="x">x1</div></div>
      <div class="speed"><svg viewBox="0 0 124 70"><path class="bg" d="M10 66a52 52 0 01104 0"/><path class="fg" data-k="arc" d="M10 66a52 52 0 01104 0"/></svg>
        <div class="v" data-k="v">0</div><div class="u">km/h</div><div class="hint" data-k="hint">M · Valmynd ${B1}</div></div>
      <div class="trick" data-k="trick" aria-live="polite"><div class="name" data-k="name"></div><div class="pts" data-k="pts"></div></div>
      <div class="balance" data-k="bal" aria-hidden="true"><i data-k="balDot"></i></div>
      <div class="lift" data-k="lift"><b data-k="liftName"></b> <span data-k="liftPct"></span><span class="keys"><em data-k="liftTap"></em><em>Haltu inni til að hoppa af</em></span><i data-k="liftBar"></i></div>
      <div class="note" data-k="note" role="status"></div></div>`),this.menu=Xa(`<div id="menu" role="dialog" aria-modal="true" aria-label="Valmynd"><div class="sheet">
      <header><h1>Valmynd</h1><button class="close" data-a="close">Halda áfram (M)</button></header>
      <div class="top"><div><h2>Skíðasvæði</h2><div class="row r2">
        <button class="opt" data-a="resort" data-v="hlidarfjall">Hlíðarfjall<small>Akureyri</small></button>
        <button class="opt" data-a="resort" data-v="blafjoll">Bláfjöll<small>Höfuðborgarsvæðið</small></button></div></div>
      <div><h2>Birta og veður</h2><div class="row r3">
        <button class="opt" data-a="light" data-v="golden">Gullna stundin<small>Lág vetrarsól</small></button>
        <button class="opt" data-a="light" data-v="midday">Bjartur dagur<small>Heiður himinn</small></button>
        <button class="opt" data-a="light" data-v="aurora">Norðurljós<small>Flóðljós að nóttu</small></button></div></div></div>
      <h2>Hraðferð</h2><div class="row r4">
        <button class="opt" data-a="spot" data-v="summit"><span data-k="mSummit"></span><small>Troðin braut niður</small></button>
        <button class="opt" data-a="spot" data-v="bigair">Veisla · Stökkpallar<small>S, M, L og XL</small></button>
        <button class="opt" data-a="spot" data-v="halfpipe">Hálfpípa<small>Stórir veggir</small></button>
        <button class="opt" data-a="spot" data-v="rails">Handrið og box<small>Jafnvægi á stáli</small></button>
        <button class="opt" data-a="spot" data-v="cliff">Klettastökk<small>Djúpur púðursnjór</small></button>
        <button class="opt" data-a="spot" data-v="base"><span data-k="mLodge"></span><small>Skálinn við brekkuræturnar</small></button>
        <button class="opt" data-a="spot" data-v="lift"><span data-k="mQueue"></span><small>Skíða að lyftunni</small></button>
        <button class="opt" data-a="spot" data-v="ride">Fara í lyftuna núna<small data-k="mRide"></small></button></div>
      <h2>Stýring</h2><div class="tabs" role="group" aria-label="Sýna stýringu fyrir">
        <button class="opt" data-a="dev" data-v="keys">Lyklaborð</button><button class="opt" data-a="dev" data-v="xbox">Xbox</button><button class="opt" data-a="dev" data-v="ps">PlayStation</button></div>
      <div class="guide" data-dev="keys">${H1}<table><thead><tr><th></th><th>Lyklaborð</th><th>Xbox</th><th>PlayStation</th></tr></thead><tbody>
        ${V1.map(n=>`<tr>${n.map(i=>`<td>${i}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div><div class="cue" aria-hidden="true">Meira ↓</div></div>`),this.load=Xa('<div id="load"><h1>Ísland<br>Skíðaleikur</h1><p data-k="loadText">Hleð fjallinu …</p></div>'),t.append(this.el,this.menu,this.load);for(const n of[this.el,this.menu,this.load])n.querySelectorAll("[data-k]").forEach(i=>this.q[i.dataset.k]=i);this.q.arc.setAttribute("stroke-dasharray",`${Su}`),this.menu.inert=!0,this.sheet=this.menu.querySelector(".sheet"),this.sheet.addEventListener("scroll",()=>this.cue(),{passive:!0}),addEventListener("resize",()=>this.cue()),this.menu.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i){n.target===this.menu&&this.act.close();return}const s=i.dataset.v??"";i.dataset.a==="close"?this.act.close():i.dataset.a==="dev"?(this.picked=!0,this.device(s)):i.dataset.a==="resort"?this.act.resort(s):i.dataset.a==="spot"?this.act.spot(s):this.act.light(s)})}el;menu;load;q={};shown=0;trickT=0;noteT=0;cache={};focusI=0;sheet;picked=!1;device(t){this.menu.querySelector(".guide").dataset.dev=t,this.menu.querySelectorAll('[data-a="dev"]').forEach(e=>{const n=e.dataset.v===t;e.classList.toggle("sel",n),e.setAttribute("aria-pressed",String(n))}),this.cue()}cue(){this.menu.classList.toggle("more",this.sheet.scrollHeight-this.sheet.clientHeight-this.sheet.scrollTop>6)}set(t,e){this.cache[t]!==e&&(this.cache[t]=e,this.q[t].textContent=e)}labels(t){this.set("mSummit",t.summit),this.set("mLodge",t.lodge),this.set("mQueue",`Röðin í ${t.liftAcc}`),this.set("mRide",`${t.lift} · Stólalyfta`)}update(t,e){Number.isFinite(this.shown)||(this.shown=0);const n=Number.isFinite(e.score)?e.score:0;this.shown+=(n-this.shown)*Math.min(1,t*9),Math.abs(n-this.shown)<5&&(this.shown=n),this.set("num",bu(this.shown)),this.set("x",`x${e.combo}`),this.q.x.classList.toggle("hot",e.combo>2),this.set("sub",`${e.resort} · ${Math.round(e.alt)} m`),this.set("v",String(Math.round(e.kmh))),this.q.arc.style.strokeDashoffset=String(Su*(1-Math.min(1,e.kmh/130))),this.q.hint.classList.toggle("pad",e.pad),this.trickT>0&&(this.trickT-=t)<=0&&this.q.trick.classList.remove("on"),this.noteT>0&&(this.noteT-=t)<=0&&this.q.note.classList.remove("on")}live(t){if(!t){(this.trickT<=0||this.trickT>50)&&(this.trickT=0,this.q.trick.classList.remove("on"));return}this.trickT=99,this.q.trick.classList.add("on"),this.set("name",t),this.set("pts","")}land(t,e,n){const i=e==="perfect"?"PERFEKT!":e==="sketchy"?"TÆPT!":"FELL!";this.cache.name="\0";const s=document.createElement("b");s.className=e,s.textContent=i,this.q.name.replaceChildren(t?`${t} · `:"",s),this.set("pts",n>0?`+${bu(n)}`:""),this.q.trick.classList.remove("pop"),this.q.trick.offsetWidth,this.q.trick.classList.add("on","pop"),this.trickT=1.8}hideTrick(){this.trickT=0,this.q.trick.classList.remove("on")}lift(t){this.q.lift.classList.toggle("on",!!t),t&&(this.set("liftName",`${t.name} · Stólalyfta`),this.set("liftPct",`${Math.round(t.pct*100)}%`),this.set("liftTap",`Bil / A / ✕ · ${t.fast?"Hægja á":"Hraða ferðinni"}`),this.q.liftBar.style.width=`${t.pct*100}%`)}balance(t){this.q.bal.classList.toggle("on",t!==null),t!==null&&(this.q.balDot.style.left=`${50+Math.max(-1,Math.min(1,t))*50}%`,this.q.bal.classList.toggle("hot",Math.abs(t)>.6))}note(t,e=4){this.set("note",t),this.q.note.classList.add("on"),this.noteT=e}clearNote(){this.noteT>0&&(this.noteT=0,this.q.note.classList.remove("on"))}setMenu(t,e,n,i=null){t&&!this.picked&&this.device(i??"keys"),this.menu.classList.toggle("on",t),this.menu.inert=!t,this.el.classList.toggle("off",t),this.menu.querySelectorAll('.opt:not([data-a="dev"])').forEach(s=>{const o=s.dataset.a==="resort"&&s.dataset.v===e||s.dataset.a==="light"&&s.dataset.v===n;s.classList.toggle("sel",o),s.dataset.a!=="spot"&&s.setAttribute("aria-pressed",String(o)),s.classList.remove("focus")}),this.menu.querySelectorAll('[data-a="dev"]').forEach(s=>s.classList.remove("focus")),this.focusI=Math.max(0,this.options().findIndex(s=>s.dataset.v===e)),t&&(this.sheet.scrollTop=0),this.cue(),t?this.menu.querySelector(".close")?.focus({preventScroll:!0}):document.activeElement?.blur()}options(){return[...this.menu.querySelectorAll(".opt")].filter(t=>t.offsetParent!==null)}nav(t,e,n){const i=this.options();if(i.length){if(this.focusI=Math.min(this.focusI,i.length-1),t||e){{const s=i[this.focusI].getBoundingClientRect();let o=-1,a=1e9;i.forEach((l,c)=>{if(c===this.focusI)return;const h=l.getBoundingClientRect(),u=h.left+h.width/2-s.left-s.width/2,f=h.top+h.height/2-s.top-s.height/2,d=u*t+f*e,m=Math.abs(u*e)+Math.abs(f*t);if(d<8)return;const v=d+m*2.2;v<a&&(a=v,o=c)}),o>=0&&(this.focusI=o)}i.forEach((s,o)=>s.classList.toggle("focus",o===this.focusI)),i[this.focusI].scrollIntoView({block:"nearest"})}n&&this.focusI>=0&&i[this.focusI].click()}}loading(t){this.load.classList.toggle("done",t===null),t!==null&&this.set("loadText",t)}}const go=(r,t=.16)=>Math.abs(r)<t?0:(r-Math.sign(r)*t)/(1-t),W1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"]);class X1{c={steer:0,pitch:0,tuck:!1,brake:!1,jumpHeld:!1,jumpPressed:!1,jumpReleased:!1,slowmo:!1,board:!1,reset:!1,menu:!1,camera:!1,grab:null,orbitX:0,orbitY:0};gamepad=!1;onFirst=null;down=new Set;hit=new Set;pads=new Map;prevJump=!1;navX=0;navY=0;touchSteer=0;eatenKeys=new Set;wasMenu=!1;padKey="";get family(){return this.pad?/054c|sony|playstation|dualsense|dualshock/i.test(this.pad.id)?"ps":"xbox":null}pad=null;constructor(){addEventListener("keydown",t=>{t.ctrlKey||t.metaKey||t.altKey||(W1.has(t.code)&&!(t.target instanceof HTMLButtonElement)&&t.preventDefault(),t.repeat||(this.down.add(t.code),this.hit.add(t.code)),this.first())}),addEventListener("keyup",t=>{this.down.delete(t.code),this.eatenKeys.delete(t.code)}),addEventListener("blur",()=>{this.down.clear(),this.eatenKeys.clear()}),addEventListener("pointerdown",()=>this.first()),addEventListener("gamepaddisconnected",t=>{const e=t.gamepad;e&&this.pads.delete(Vi(e))})}first(){this.onFirst?.(),this.onFirst=null}poll(t,e){const n=this.c,i=this.wasMenu&&!e;if(this.wasMenu=e,i){for(const _ of this.down)this.eatenKeys.add(_);this.hit.clear(),this.prevJump=!1}const s=(..._)=>_.some(x=>this.down.has(x)&&!this.eatenKeys.has(x)),o=(..._)=>_.some(x=>this.hit.has(x));let a=(s("KeyD","ArrowRight")?1:0)-(s("KeyA","ArrowLeft")?1:0),l=(s("KeyW","ArrowUp")?1:0)-(s("KeyS","ArrowDown")?1:0),c=s("ShiftLeft","ShiftRight"),h=s("Space");n.orbitX=n.orbitY=0,n.slowmo=o("KeyQ","KeyE"),n.board=o("KeyL"),n.reset=o("KeyR"),n.menu=o("KeyM","Escape"),n.camera=o("KeyC");const u=s("Digit1","KeyJ"),f=s("Digit2","KeyK"),d=s("Digit3","KeyI"),m=s("Digit4","KeyO");let v=wu(u,f,d,m,l);const g={dx:0,dy:0,ok:!1,back:!1},p=this.live(),y=this.pick(p);this.gamepad=!!y;for(const _ of p){const x=this.pads.get(Vi(_));i&&_.buttons.forEach((M,w)=>{ir(M)&&x.eaten.add(w)});for(const M of x.eaten)(!_.buttons[M]||!ir(_.buttons[M]))&&x.eaten.delete(M)}if(y){const{prev:_,eaten:x}=this.pads.get(Vi(y)),M=y.mapping==="standard",w=y.buttons.map(ir);M||(w.length=Math.min(w.length,4));for(const A of x)A<w.length&&(w[A]=!1);const E=A=>!!w[A]&&!_[A],T=go(y.axes[0]??0),b=go(y.axes[1]??0),S=!!w[7];if(Math.abs(T)>Math.abs(a)&&(a=T),Math.abs(b)>Math.abs(l)&&(l=-b),M&&(n.orbitX=go(y.axes[2]??0),n.orbitY=go(y.axes[3]??0)),w[6]&&(c=!0),S&&(v??=wu(!!w[2],!!w[3],!!w[1],!!w[0],w[12]?1:w[13]?-1:0)??(w[12]?"Nose":w[13]?"Blunt":w[6]?"Truckdriver":T<-.4?"Japan":T>.4?"Tail":"Safety")),w[0]&&!(S&&t)&&(h=!0),n.board||=E(2)&&!S,n.reset||=E(3)&&!S,n.slowmo||=E(4)||E(5),n.camera||=E(11),n.menu||=E(9)||E(8),e){g.dx=(E(15)?1:0)-(E(14)?1:0),g.dy=(E(13)?1:0)-(E(12)?1:0);const A=Math.abs(T)>.6?Math.sign(T):0,P=Math.abs(b)>.6?Math.sign(b):0;A!==this.navX&&!g.dx&&(g.dx=A),P!==this.navY&&!g.dy&&(g.dy=P),this.navX=A,this.navY=P,g.ok=E(0),g.back=E(1)}w.some((A,P)=>A&&!_[P])&&this.first()}for(const _ of p)this.pads.get(Vi(_)).prev=_.buttons.map(ir);return n.steer=Lt(a+this.touchSteer,-1,1),n.pitch=Lt(l,-1,1),n.tuck=c||l>.5,n.brake=l<-.4,n.jumpHeld=h,n.jumpPressed=h&&!this.prevJump,n.jumpReleased=!h&&this.prevJump,this.prevJump=h,n.grab=v,this.hit.clear(),e&&Object.assign(n,{steer:0,pitch:0,tuck:!1,brake:!1,jumpHeld:!1,jumpPressed:!1,jumpReleased:!1,slowmo:!1,board:!1,reset:!1,camera:!1,grab:null,orbitX:0,orbitY:0}),g}live(){let t=[];try{t=Array.from(navigator.getGamepads?.()??[])}catch{}const e=t.filter(i=>!!i&&i.connected),n=new Set(e.map(Vi));for(const i of this.pads.keys())n.has(i)||this.pads.delete(i);for(const i of n)this.pads.has(i)||this.pads.set(i,{prev:[],eaten:new Set});return e}pick(t){const e=o=>o.buttons.some(ir),n=t.find(o=>Vi(o)===this.padKey),i=(n&&e(n)?n:t.find(o=>o.mapping==="standard"&&e(o)))??n??t.find(o=>o.mapping==="standard")??t[0]??null,s=i?Vi(i):"";return s!==this.padKey&&(this.padKey=s,this.navX=this.navY=0),this.pad=i,i}rumble(t,e){try{this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:t,weakMagnitude:t*.7})?.catch(()=>{})}catch{}}}const ir=r=>r.pressed||r.value>.35,Vi=r=>`${r.index}|${r.id}|${r.mapping}`;function wu(r,t,e,n,i){const s=Number(r)+Number(t)+Number(e)+Number(n);return s===0?null:s>=2?"Truckdriver":r?i>.5?"Nose":"Mute":t?"Japan":e?i>.5?"Nose":"Safety":i<-.5?"Blunt":"Tail"}const _n=9.81,q1=86,Y1=15.5,qa=68*we,vo=1/120,xo=new L(0,1,0);function Ya(r,t,e,n){const i=Math.abs(r),s=Math.abs(t);let o="";if(i===0)o=s>=180?String(s):"";else if(i===1)s<180?o=r>0?"Backflip":"Frontflip":s>=900?o=`Cork ${s}`:o=`${r>0?"Rodeo":"Misty"} ${s}`;else{const l=i===2?"Double":i===3?"Triple":"Quad";o=s<180?`${l} ${r>0?"Backflip":"Frontflip"}`:`${l} Cork ${s}`}return[...n,...o?[o]:[],...e.map(l=>l==="Truckdriver"?l:`${l} Grab`)].join(" + ")}function j1(r,t,e,n,i){const s=Math.abs(r),o=Math.abs(t);return Math.round((s*s*350+s*450+o/180*130+(o/360)**2*60+n*220+e*260+Math.max(0,i-.6)*160)/10)*10}const K1=r=>1-.42*r,Z1=.05,$1=.2,ja=.82,J1=12,Q1=25,Ka=.02;class ty{constructor(t){this.ev=t}pos=new L;vel=new L;quat=new xe;normal=new L(0,1,0);fwd=new L(1,0,0);mode="ground";edge=0;slip=0;gLoad=1;powder=0;flex=0;wobble=0;flip=0;spin=0;flipRate=0;spinRate=0;airtime=0;toLand=0;launchSpeed=0;takeoff=new L;grab=null;charge=0;switchYaw=0;plant=0;bailT=0;score=0;combo=1;comboT=0;script=null;world;grip=1;holding=0;lip=null;flight=0;shift=new L;root0=new L;low=[1,1];lowAt=[new L,new L];near=!1;held=0;sink=0;safe={pos:new L,fwd:new L(1,0,0),score:0,combo:1};grabs=[];grabTime=0;railTricks=[];qBase=new xe;rest=0;pipeSide=0;rail=null;last=null;railCool=0;bailSpin=new L;n=new L;r=new L;tmp=new L;q=new xe;m=new zt;get speed(){return this.mode==="rail"?Math.abs(this.rail.v):this.vel.length()}get airborne(){return this.mode==="air"}get railStyle(){return this.rail?.style??""}get balance(){return this.rail?.bal??0}get finite(){return[this.pos.x,this.pos.y,this.pos.z,this.vel.x,this.vel.y,this.vel.z,this.quat.x,this.quat.y,this.quat.z,this.quat.w,this.score,this.combo,this.flip,this.spin,this.edge].every(Number.isFinite)}spawn(t,e,n,i,s=0){const o=this.world.terrain;this.pos.set(t,o.height(t,e),e),this.fwd.set(n,0,i).normalize(),o.normal(t,e,n,i,this.normal),this.fwd.addScaledVector(this.normal,-this.fwd.dot(this.normal)).normalize(),this.vel.copy(this.fwd).multiplyScalar(s),this.mode="ground",this.edge=this.slip=this.flex=this.wobble=this.charge=this.switchYaw=this.bailT=this.gLoad=0,this.combo=1,this.comboT=0,this.script=null,this.rail=null,this.clearAir(),this.lip=null,this.shift.set(0,0,0),this.powder=this.snowDepth(t,e),this.sink=this.powder*this.sinkDepth(s),this.orient(1)}resume(){const{score:t,combo:e,comboT:n,edge:i}=this,s=this.quat.clone(),o=this.vel.clone(),a=this.fwd.clone();this.spawn(this.pos.x,this.pos.z,a.x,a.z,o.length()),this.quat.copy(s),this.vel.copy(o),this.fwd.copy(a),this.edge=i,this.sink=this.powder=0,this.score=t,this.combo=e,this.comboT=n}enterLift(){this.clearAir(),this.script=null,this.rail=null,this.mode="lift",this.edge=this.slip=this.charge=this.flex=this.wobble=this.switchYaw=this.plant=this.bailT=this.railCool=this.sink=0,this.gLoad=1,this.shift.set(0,0,0),this.lip=null}sinkDepth(t){return dt(.22,.1,et(1,15,t))}clearAir(){this.flip=this.spin=this.flipRate=this.spinRate=this.airtime=this.toLand=this.grabTime=this.held=0,this.grabs=[],this.railTricks=[],this.grab=null,this.pipeSide=0}launch(t,e,n,i){this.clearAir(),this.pos.copy(t),this.vel.copy(e),this.fwd.copy(e).setY(0).normalize(),this.normal.set(0,1,0),this.beginAir(!1,!1),this.script={...n,t:0,dur:this.predict()*.97},this.launchSpeed=e.length();for(let s=0;s<i*this.script.dur&&this.mode==="air";s+=vo)this.integrateAir(vo,null);this.composeAir()}dropIn(t,e){this.script=null,this.pos.copy(t),this.vel.copy(e),this.fwd.copy(e).setY(0).normalize(),this.normal.set(0,1,0),this.switchYaw=this.edge=this.wobble=this.charge=0,this.beginAir(!1,!1),this.composeAir()}snowDepth(t,e){const n=this.world.terrain,i=n.zoneAt(t,e);return(1-(i?i.kind==="cliff"?0:1:n.groomAt(t,e)))*(1-ie(n.rockAt(t,e)*1.6))}update(t,e){if(this.last=e,this.mode==="lift"||this.mode==="glide"||!(t>0))return;this.guard(),t=Math.min(t,.25),this.mode==="ground"&&(e.jumpHeld&&(this.charge=Math.min(1,this.charge+t*2.4)),e.jumpReleased&&this.charge>0&&this.jump()),this.mode==="rail"&&e.jumpPressed&&this.leaveRail(3.4,!0);const n=Math.max(1,Math.ceil(t/vo-1e-6)),i=t/n;for(let o=0;o<n;o++)this.shift.multiplyScalar(Math.exp(-10*i)),this.mode==="ground"?this.stepGround(i,e):this.mode==="air"?(this.rest=0,this.integrateAir(i,e),this.rest>1e-5&&this.mode==="ground"&&this.stepGround(this.rest,e)):this.mode==="rail"?this.stepRail(i,e):this.mode==="bail"&&this.stepBail(i);this.comboT>0&&this.mode!=="air"&&this.mode!=="rail"&&(this.comboT-=t,this.comboT<=0&&(this.combo=1)),this.flex=dt(this.flex,this.mode==="ground"?Lt((this.gLoad-1)*.32,0,.55)+this.charge*.55:0,ue(7,t)),this.wobble=Math.max(0,this.wobble-t*1.1),this.plant*=1-ue(4,t),this.railCool-=t;const s=this.mode==="ground"?this.powder*Lt(this.sinkDepth(this.vel.length())+.055*(this.gLoad-1)+.07*this.flex,.1,.22):0;this.sink+=(s-this.sink)*ue(9,t),this.orient(t),this.guard()}guard(){const t=this.safe;if(this.finite){this.mode==="ground"&&(t.pos.copy(this.pos),t.fwd.copy(this.fwd)),t.score=this.score,t.combo=this.combo;return}console.error("Player state was not finite; restored the last valid position"),this.score=Number.isFinite(this.score)?this.score:t.score,this.spawn(t.pos.x,t.pos.z,t.fwd.x,t.fwd.z,0)}jump(){const t=2.7+this.charge*2.8;this.charge=0;const e=this.tmp.copy(this.normal).lerp(xo,.6).normalize();this.vel.addScaledVector(e,t),this.pos.y+=.06,this.beginAir(!0,!0)}beginAir(t,e){this.clearAir(),this.launchSpeed=this.vel.length(),this.takeoff.copy(this.pos),this.mode="air",this.flight++,this.lip=null,this.near=!1,this.shift.set(0,0,0);const i=this.world.terrain.zoneAt(this.pos.x,this.pos.z);if(i?.kind==="halfpipe"&&this.vel.y>2){const s=i.u(this.pos.x,this.pos.z);Math.abs(s)>ge.flat+3.4&&this.offTheLip(Math.sign(s),i.dx,i.dz,t)}this.basis(this.fwd,this.normal,this.qBase),this.toLand=this.predict(),this.edge=0,e&&this.ev.onTakeoff(t)}offTheLip(t,e,n,i){this.pipeSide=t;const s=t*(-this.vel.x*n+this.vel.z*e),o=this.last,a=Math.sign(this.fwd.x*e+this.fwd.z*n)||1,l=Lt((o?.steer??0)*-t*a,-1,1),c=Lt(this.edge/qa*-t*a,-1,1),h=Lt(l*.65+c*.5,-1,1),u=Math.max(0,this.vel.y),f=ie(u*u/(ge.r*_n)-.15),d=i||h<-.1?0:Math.min(.9*f,Math.max(0,s)*.4),m=Math.max(0,h)*(Math.max(0,s)+.6+.9*f),v=d*(1-Math.max(0,h))+m;this.vel.x+=n*t*v,this.vel.z-=e*t*v,this.lip={wall:s,left:s-v,carve:h,flight:this.flight};const g=Math.sign(this.vel.x*e+this.vel.z*n)||1;this.vel.x+=e*g*m*.35,this.vel.z+=n*g*m*.35}basis(t,e,n){const i=new L().copy(e).normalize(),s=new L().crossVectors(t,i).normalize(),o=new L().crossVectors(s,i);return n.setFromRotationMatrix(this.m.makeBasis(s,i,o))}stepGround(t,e){const n=this.world.terrain,{pos:i,vel:s,fwd:o,n:a,r:l}=this;n.normal(i.x,i.z,s.lengthSq()>1?s.x:o.x,s.lengthSq()>1?s.z:o.z,a),this.normal.copy(a),o.addScaledVector(a,-o.dot(a)).normalize(),l.crossVectors(o,a).normalize();const c=s.length(),h=n.rockAt(i.x,i.z);this.powder=dt(this.powder,this.snowDepth(i.x,i.z),ue(6,t));const u=e.steer*qa*dt(.35,1,ie(c/9));Math.sign(e.steer)!==Math.sign(this.edge)&&Math.abs(e.steer)>.3&&Math.abs(this.edge)>.3&&(this.plant=Math.sign(e.steer)),this.edge+=(u-this.edge)*ue(dt(6.2,4,this.powder),t);const f=Math.abs(this.edge),d=et(0,22*we,f),m=Y1*Math.max(.3,Math.cos(f)),v=c/m*d,g=dt(1.9,0,ie(c/7))*Math.abs(e.steer),p=Math.min(v+g,24/Math.max(c,4))*Math.sign(this.edge||e.steer);o.applyAxisAngle(a,-p*t),l.crossVectors(o,a).normalize(),this.gLoad=Math.sqrt(1+(c*p/_n)**2);let y=s.dot(o),_=s.dot(l);const x=dt(dt(8.5,4.2,this.powder),3,ie(h))*(e.brake?.55:1),M=Math.hypot(y,_);_*=Math.exp(-x*t);const w=Math.hypot(y,_),E=.93-.35*et(.2,.7,Math.abs(_)/Math.max(M,1));y+=Math.sign(y||1)*(M-w)*E,this.slip=_,s.copy(o).multiplyScalar(y).addScaledVector(l,_),s.x+=a.x*a.y*_n*t,s.z+=a.z*a.y*_n*t,s.y+=(a.y*a.y-1)*_n*t;const T=s.length();if(T>.001){const H=dt(dt(.036,.09,this.powder),.025,ie(h)*.6)*(1+.5*(this.gLoad-1)*.6),k=dt(.55,.24,e.tuck?1:0);let Z=H*_n*a.y+.5*1.25*k*T*T/q1;e.brake&&(Z+=6.2*ie(T/3)),s.multiplyScalar(Math.max(0,T-Z*t)/T)}e.tuck&&T<5&&s.addScaledVector(o,3.2*t);const b=i.x+s.x*t,S=i.z+s.z*t,A=n.height(b,S);if(T>1.5&&i.y+s.y*t-A>4e-4*(t/vo)**2){const H=this.arc();if(H.t>.35&&H.gap>.35){if(this.charge>.05){this.jump();return}i.set(b,Math.max(A,i.y+s.y*t),S),this.beginAir(!1,!0);return}}if(A-i.y>1.1){s.multiplyScalar(.2),T>9&&this.bail();return}const P=i.x,z=i.y,I=i.z;i.set(b,A,S),n.normal(b,S,s.x,s.z,a);const U=s.length();s.addScaledVector(a,-s.dot(a));const F=s.length();F>1e-4&&s.multiplyScalar(dt(F,U,.985)/F),this.collide(P,z,I),this.trySnapRail(e),this.bounds()}bounds(){const t=At-45;(Math.abs(this.pos.x)>t||Math.abs(this.pos.z)>t)&&(this.pos.x=Lt(this.pos.x,-t,t),this.pos.z=Lt(this.pos.z,-t,t),this.vel.multiplyScalar(.9))}collide(t,e,n){if(this.mode==="bail")return;const i=this.pos.x-t,s=this.pos.z-n,o=i*i+s*s;for(const a of this.world.colliders){const l=a.r+.3;if(Math.abs(this.pos.x-a.x)>l+Math.abs(i)||Math.abs(this.pos.z-a.z)>l+Math.abs(s))continue;const c=o>1e-9?ie(((a.x-t)*i+(a.z-n)*s)/o):1,h=t+i*c-a.x,u=n+s*c-a.z,f=Math.hypot(h,u);if(f>l)continue;const d=o>1e-9?Math.sqrt(Math.max(0,l*l-f*f)/o):1;if(Math.min(dt(e,this.pos.y,ie(c-d)),dt(e,this.pos.y,ie(c+d)))>this.world.terrain.height(a.x,a.z)+a.h)continue;const v=f>.02?h/f:-i/(Math.sqrt(o)||1),g=f>.02?u/f:-s/(Math.sqrt(o)||1);this.pos.x=a.x+v*l,this.pos.z=a.z+g*l;const p=this.vel.x*v+this.vel.z*g;if(p<0&&(this.vel.x-=v*p*1.3,this.vel.z-=g*p*1.3,p<-5.5)){this.bail();return}}}arc(){const t=this.world.terrain;let e=0;for(let n=.02;n<6;n+=n<.3?.02:.05){const i=this.pos.y+this.vel.y*n-.5*_n*n*n-t.height(this.pos.x+this.vel.x*n,this.pos.z+this.vel.z*n);if(i<=0)return{t:n,gap:e};e=Math.max(e,i)}return{t:6,gap:e}}predict(){return this.arc().t}integrateAir(t,e){if(!(t>0))return;const{pos:n,vel:i}=this,s=this.world.terrain,o=n.x,a=n.y,l=n.z;this.airtime+=t;const c=1-.0022*i.length()*t;n.addScaledVector(i,t),n.y-=.5*_n*t*t,i.y-=_n*t,i.x*=c,i.z*=c,this.toLand-=t,this.toLand<.3&&this.toLand>-.05&&(this.toLand=Math.max(0,this.toLand));const h=this.script;if(h){h.t+=t;const m=ie(h.t/h.dur),v=dt(m,m*m*(3-2*m),.35),g=this.flip,p=this.spin;this.flip=h.flips*Ue*v,this.spin=h.spins*Ue*v,this.flipRate=(this.flip-g)/t,this.spinRate=(this.spin-p)/t,this.setGrab(m>h.g0&&m<h.g1?h.grab:null,t)}else if(e){this.setGrab(e.grab,t);const m=this.grab||e.tuck?1.14:1,v=e.steer,g=e.pitch;Math.abs(v)>.1?this.spinRate+=(-v*8.6*m-this.spinRate)*ue(4.2,t):this.spinRate=this.settle(this.spin,this.spinRate,Math.PI,t),Math.abs(g)>.1?this.flipRate+=(-g*6.7*m-this.flipRate)*ue(4,t):this.flipRate=this.settle(this.flip,this.flipRate,Ue,t),this.spin+=this.spinRate*t,this.flip+=this.flipRate*t}const u=Math.max(.02,this.toLand),f=s.normal(n.x+i.x*u,n.z+i.z*u,i.x,i.z,this.n),d=this.tmp.set(i.x,i.y-_n*u,i.z);d.addScaledVector(f,-d.dot(f)),d.lengthSq()>.5&&(d.normalize(),this.basis(d,f,this.q),this.qBase.slerp(this.q,ue((this.pipeSide?3:1.7)+13*et(.55,.05,this.toLand),t))),this.railCool<=0&&this.trySnapRail(e),this.mode==="air"&&(this.collide(o,a,l),this.mode==="air"&&(this.touches(t)?this.land():(Math.abs(n.x)>At-45||Math.abs(n.z)>At-45)&&this.bounds()))}rootPos(t){t.copy(this.pos);const e=this.mode==="air";if(!e&&this.mode!=="bail")return t;const n=this.tmp.set(0,1,0).applyQuaternion(this.quat),i=et(.95,.7,n.y);let s=ja,o;if(e)o=et(0,.18,this.airtime)*Math.max(this.script?1:et(0,.12,this.toLand),i);else{const l=this.bailT/1.2;o=et(1,.65,l),s=dt(ja,.45,et(0,.25,l)*et(1,.6,l))}if(t.addScaledVector(n,-ja*o),t.y+=s*o,e)return t;t.add(this.shift);let a=0;for(const[l,c]of[[1.55,.16],[1.25,.2],[.75,.16]]){const h=t.x+n.x*l,u=t.z+n.z*l;a=Math.max(a,this.world.terrain.height(h,u)+c-t.y-n.y*l)}return t.y+=a,t}touches(t){const{pos:e,vel:n}=this,i=this.world.terrain,s=e.y-i.height(e.x,e.z);if(s>1.25&&!this.near)return!1;this.composeAir();const o=Math.min(this.low[0],this.low[1]),a=new L;let l=this.probe(t);const c=this.near;if(this.near=s<=1.25,s<-.4)return!0;const h=a.set(0,1.55,0).applyQuaternion(this.quat).add(this.rootPos(this.root0));if(h.y-i.height(h.x,h.z)<.14&&s<1)return!0;if(l>0||s>0&&this.airtime<.12)return!1;const u=this.lowAt[this.low[0]<this.low[1]?0:1],f=-n.dot(i.normal(u.x,u.z,n.x,n.z,this.n));if(s>0&&f<.4)return!1;let d=0;for(let m=0;m<5&&Math.abs(l)>3e-4;m++){const v=Lt(m===0&&c&&o>0?l/(l-o)*t:d-l/Math.max(f,.4),0,t);if(v===d)break;e.addScaledVector(n,d-v),d=v,l=this.probe(0)}return this.airtime-=d,this.rest=d,!0}probe(t){return this.ev.skis(t).forEach((e,n)=>{this.low[n]=e.low,this.lowAt[n].copy(e.at)}),Math.min(this.low[0],this.low[1])}settle(t,e,n,i){const s=Math.round((t+e*.2)/n)*n,o=dt(3.2,7.5,et(1,.25,this.toLand)),a=(s-t)*o*o-e*o*1.9;return Lt(e+a*i,-8.6,8.6)}setGrab(t,e){t!==this.grab&&(this.held=0),this.grab=t,!(!t||this.grip>Z1)&&(this.held+=e,this.grabTime+=e,this.held>$1&&!this.grabs.includes(t)&&this.grabs.length<2&&this.grabs.push(t))}composeAir(){const t=ie(Math.abs(this.flip)/2)*ie(Math.abs(this.spin)/2),e=new L(1,0,.42*t*Math.sign(this.spin||1)*Math.sin(this.flip*.5)**2).normalize();this.quat.copy(this.qBase).multiply(this.q.setFromAxisAngle(e,this.flip)).multiply(this.q.setFromAxisAngle(xo,this.spin+this.switchYaw))}liveName(){const t=this.script;return t?Ya(t.flips,Math.round(Math.abs(t.spins)*360/180)*180,this.grabs,[]):Ya(...this.counts(),this.grabs,this.railTricks)}counts(){return[Math.round(this.flip/Ue+Math.sign(this.flip)*.12),Math.round(Math.abs(this.spin)/Math.PI+.1)*180]}land(){const t=this.world.terrain;this.composeAir();const e=this.rootPos(this.root0),n=t.normal(this.pos.x,this.pos.z,this.vel.x,this.vel.z,this.normal),i=-this.vel.dot(n);let s=0,o=0,a=1;const l=new xe,c=new L,h=new L,u=new L,f=new L;let d=0;const m=[];this.ev.skis(0).forEach((H,k)=>{if(t.normal(this.lowAt[k].x,this.lowAt[k].z,this.vel.x,this.vel.z,f),m.push(f.clone()),this.low[k]<=Ka&&(d=Math.max(d,-this.vel.dot(f))),l.copy(this.quat).multiply(H.q),c.set(0,1,0).applyQuaternion(l),s=Math.max(s,Math.acos(Lt(c.dot(f),-1,1))/we),u.copy(this.vel).addScaledVector(f,-this.vel.dot(f)),h.set(0,0,-1).applyQuaternion(l),h.addScaledVector(f,-h.dot(f)),u.lengthSq()<4||h.lengthSq()<.01)return;const Z=h.normalize().dot(u.normalize());o=Math.max(o,Math.acos(Lt(Math.abs(Z),0,1))/we),a=Math.min(a,Z)});const v=[this.low[0],this.low[1]];Math.min(...v)>Ka&&(d=Math.max(0,i));const g=[0,1].filter(H=>v[H]<=.01||v[H]<=v[1-H]),p=g.map(H=>{const k=this.lowAt[H].clone();return k.y=t.surface(k.x,k.z),k}),y=v.every(H=>Math.abs(H)<=Ka)&&this.holding<.5,_=Math.round(this.spin/Math.PI),x=Math.round(this.flip/Ue),M=Math.abs(_)*180,w=this.snowDepth(this.pos.x,this.pos.z),E=d*K1(w);let T="perfect";s>42||o>58||E>19||c.set(0,1,0).applyQuaternion(this.quat).dot(n)<.6?T="bail":(s>J1||o>Q1||E>13.5||this.grab||!y)&&(T="sketchy");const b=Ya(x,M,this.grabs,this.railTricks),S=!!b,A=j1(x,M,this.grabs.length?this.grabTime:0,this.grabs.length,this.airtime);let P=0;T!=="bail"&&(S?(P=Math.round(A*(T==="perfect"?1:.7)*this.combo/10)*10,this.combo=Math.min(10,this.combo+1),this.comboT=9):this.airtime>1&&(P=Math.round(this.airtime*6)*10),this.score+=P);const z=this.airtime,I=this.vel.clone().addScaledVector(n,i);this.vel.copy(I).multiplyScalar(T==="sketchy"?.78:.97),this.vel.lengthSq()>1&&this.fwd.copy(this.vel),this.fwd.addScaledVector(n,-this.fwd.dot(n)).normalize(),this.switchYaw=a<0?Math.PI*Math.sign(this.spin||1):0,this.mode="ground",this.powder=w,this.flex=Lt(d/9,.25,1.1),this.wobble=T==="sketchy"?1:0;const U={verdict:T,name:b,points:P,impact:d,soft:w,airtime:z,tricked:S,tilt:s,yaw:o,gaps:v,at:p,up:g.map(H=>m[H]),flight:this.flight};this.clearAir(),this.script=null,this.pos.y=t.height(this.pos.x,this.pos.z),T==="bail"?this.bail(!1):this.orient(0);const F=e.clone();this.shift.set(0,0,0),this.shift.copy(F.sub(this.rootPos(this.root0))),this.ev.onLand(U)}bail(t=!0){this.mode!=="bail"&&(this.mode="bail",this.bailT=0,this.combo=1,this.comboT=0,this.charge=0,this.script=null,this.edge=0,this.rail&&(this.rail=null,this.ev.onRail(!1)),this.bailSpin.set(-(5+Math.random()*3),(Math.random()-.5)*7,(Math.random()-.5)*6),t&&this.ev.onBail())}stepBail(t){const e=this.world.terrain;this.bailT+=t;const{pos:n,vel:i}=this;i.y-=_n*t,n.addScaledVector(i,t);const s=e.height(n.x,n.z);if(n.y<=s+.02){n.y=s;const o=e.normal(n.x,n.z,i.x,i.z,this.normal),a=i.dot(o);a<0&&i.addScaledVector(o,-a*1.25),i.multiplyScalar(Math.exp(-1.9*t))}if(this.bounds(),this.bailT>=1.2){this.mode="ground",n.y=s;const o=i.lengthSq()>.4?i:this.fwd;this.fwd.copy(o).addScaledVector(this.normal,-o.dot(this.normal)).normalize(),this.switchYaw=0,this.flex=.8}}trySnapRail(t){if(!(this.railCool>0))for(const e of this.world.rails){const n=e.pts[0],i=this.pos.x-n.x,s=this.pos.z-n.z,o=i*e.dir.x+s*e.dir.z;if(o<-.4||o>e.def.len-.8||Math.abs(-i*e.dir.z+s*e.dir.x)>e.def.width/2+.6)continue;const l=_o(e,o);if(this.pos.y<l-.4||this.pos.y>l+.3||this.vel.y>2.5)continue;const c=this.vel.x*e.dir.x+this.vel.z*e.dir.z;if(c<this.vel.length()*.72||c<2||this.mode==="ground"&&this.pos.y>l-.02&&o<0)continue;const h=this.tmp.set(0,1,0).applyQuaternion(this.quat),u=this.n.set(0,0,-1).applyQuaternion(this.quat).setY(0).normalize(),f=Math.acos(Lt(Math.abs(u.dot(e.dir)),0,1))/we;if(h.y<.72){this.pos.y=Math.max(this.pos.y,l),this.bail();return}const d=this.mode==="air"&&f>45,m=d?Math.abs(this.spin)>1.9?"Lipslide":"Boardslide":"50-50",v=-i*e.dir.z+s*e.dir.x,g=(d?90-f:f)/45,p=Lt(v/(e.def.width/2+.9),-1,1)*.4+Math.sign(v||1)*(.05+.3*g*g+.5*(1-h.y));this.rail={r:e,s:Math.max(0,o),v:c,lat:v,yaw:this.spin,yawT:d?Math.PI/2:0,t:0,style:m,slope:0,bal:Lt(p,-.8,.8),balV:0,was:t?.pitch??0},this.mode="rail",this.railTricks=[...this.railTricks.slice(-2),m],this.script=null,this.charge=this.flip=0,this.grab=null,this.ev.onRail(!0);return}}stepRail(t,e){const n=this.rail,{r:i}=n,s=.2,o=(_o(i,n.s+s)-_o(i,n.s))/s,a=i.def.width>.4;n.v+=(-_n*o*.9-(a?.035:.02)*_n)*t,n.s+=n.v*t*(1/Math.sqrt(1+o*o)),n.t+=t;const l=Math.min(1,Math.abs(o-n.slope)*4);n.slope=o;const c=(a?.65:1)*(Math.abs(n.yawT)>.1?1.25:1);if(n.balV+=Math.sign(n.bal||1)*l*.8*c,n.balV+=(n.bal*3.4*c+Math.sin(n.t*5.3+i.def.s)*.55*c+e.steer*7.5-n.balV*1.1)*t,n.bal+=n.balV*t,Math.abs(e.pitch)>.5&&Math.abs(n.was)<=.5){const f=Math.abs(n.yawT)<.1;n.yawT=f?-Math.sign(n.bal||1)*Math.PI/2:0,n.style=f?"Boardslide":"50-50",n.balV+=Math.sign(n.bal||1)*.35,this.railTricks.includes(n.style)||this.railTricks.push(n.style)}n.was=e.pitch,n.yaw+=(n.yawT-n.yaw)*ue(11,t),n.lat*=1-ue(9,t);const h=Math.min(n.s,i.def.len),u=i.pts[0];if(this.pos.set(u.x+i.dir.x*h-i.dir.z*n.lat,_o(i,h)+.005,u.z+i.dir.z*h+i.dir.x*n.lat),this.vel.set(i.dir.x*n.v,o*n.v,i.dir.z*n.v),this.fwd.set(i.dir.x,o,i.dir.z).normalize(),this.normal.set(-i.dir.x*o,1,-i.dir.z*o).normalize(),Math.abs(n.bal)>=1||n.v<.6){const f=Math.sign(n.bal||1);this.vel.x+=-i.dir.z*f*2.2,this.vel.z+=i.dir.x*f*2.2,this.pos.x+=-i.dir.z*f*(i.def.width/2+.25),this.pos.z+=i.dir.x*f*(i.def.width/2+.25),n.v>6&&Math.abs(n.balV)>1.2?this.bail():this.leaveRail(0,!1);return}n.s>=i.def.len&&this.leaveRail(.7,!0)}leaveRail(t,e){const n=this.rail,i=e?this.railTricks:[];e&&(this.score+=Math.round((n.t*240+i.length*200)*(1-.4*Math.abs(n.bal))*this.combo/10)*10);const s=n.yaw;this.rail=null,this.vel.y+=t,this.pos.y+=.05,this.railCool=.6,this.beginAir(t>1,!1),this.railTricks=i,this.spin=s,this.ev.onRail(!1),this.ev.onTakeoff(t>1)}orient(t){if(this.mode==="air"){this.composeAir();return}if(this.mode==="bail"){const i=this.bailT/1.2,s=(1-i)*(1-i)*t;this.quat.multiply(this.q.setFromAxisAngle(this.tmp.copy(this.bailSpin).normalize(),this.bailSpin.length()*s*1.6)),i>.6&&this.quat.slerp(this.basis(this.fwd,this.normal,this.q),ue(9,t));return}if(this.mode==="rail"){this.basis(this.fwd,this.normal,this.quat).multiply(this.q.setFromAxisAngle(this.tmp.set(0,0,1),-this.rail.bal*.34)).multiply(this.q.setFromAxisAngle(xo,this.rail.yaw));return}if(this.mode!=="ground")return;this.switchYaw*=1-ue(this.flex>.4?.5:3.6,t),Math.abs(this.switchYaw)<.01&&(this.switchYaw=0);const e=this.basis(this.fwd,this.normal,new xe),n=Lt(Math.atan2(this.slip,Math.max(3,this.vel.length())),-.6,.6);e.multiply(this.q.setFromAxisAngle(xo,this.switchYaw+n*.35)),e.multiply(this.q.setFromAxisAngle(this.tmp.set(0,0,1),-this.edge*.62)),t>0&&t<1?this.quat.slerp(e,ue(26,t)):this.quat.copy(e)}drive(t){let e="stand",n=10;const i=this.mode==="ground"||this.mode==="glide";if(this.mode==="lift")e="chair";else if(this.mode==="bail")e=this.bailT<.8?"bail":"crouch",n=9;else if(this.mode==="rail")e=this.railStyle==="50-50"?"grind":"board",n=12;else if(this.mode==="air"){const s=Math.abs(this.flipRate)+Math.abs(this.spinRate)*.6;e=this.grab??(s>3&&this.toLand>.4?"flip":this.toLand<.35?"crouch":"air"),n=this.grab?13:dt(18,9,ie(this.toLand-.2))}else this.mode==="glide"?e="stand":t.brake&&this.vel.length()>1.5?e="brake":this.charge>.05?e="crouch":t.tuck&&Math.abs(this.edge)<.75&&this.vel.length()>5&&(e="tuck");return{pose:e,rate:n,lean:i?this.edge/qa:0,edge:i?this.edge:0,flex:i?this.flex:0,plant:this.plant,speed:i?this.vel.length():0,wobble:this.wobble,balance:this.balance}}}function _o(r,t){let e=0;const n=r.pts,i=a=>(n[a].x-n[0].x)*r.dir.x+(n[a].z-n[0].z)*r.dir.z;for(;e<n.length-2&&i(e+1)<t;)e++;const s=i(e),o=i(e+1);return dt(n[e].y,n[e+1].y,Lt((t-s)/(o-s),0,1))}const nd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ey=new Ko(-1,1,1,-1,0,1);class ny extends le{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const iy=new ny;class id{constructor(t){this._mesh=new ve(iy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ey)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class sd extends Pr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Uo.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new id(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Tu extends Pr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class sy extends Pr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ry{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new $);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sd(nd),this.copyPass.material.blending=mi,this.clock=new Zm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tu!==void 0&&(o instanceof Tu?n=!0:o instanceof sy&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new $);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oy extends Pr{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const ay={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bs extends Pr{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new $(t.x,t.y):new $(256,256),this.clearColor=new Pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(s,o,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new pn(s,o,{type:Bn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new pn(s,o,{type:Bn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=ay;this.highPassUniforms=Uo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new $(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=nd;this.copyUniforms=Uo.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pt,this.oldClearAlpha=1,this.basic=new Yn,this.fsQuad=new id(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new $(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new $(.5,.5)},direction:{value:new $(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Bs.BlurDirectionX=new $(1,0);Bs.BlurDirectionY=new $(0,1);const ly={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:1},uSun:{value:new L},uRays:{value:0},uRayCol:{value:new Pt},uSpeed:{value:0},uSlow:{value:0},uAspect:{value:1.6},uLift:{value:new Pt},uGain:{value:new Pt(1,1,1)},uSat:{value:1},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uTime, uExposure, uRays, uSpeed, uSlow, uAspect, uSat, uFade; uniform vec3 uSun, uRayCol, uLift, uGain;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 aces(vec3 x){
  const mat3 a = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777);
  const mat3 b = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602);
  x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(b * x, 0., 1.);
}
void main(){
  vec2 c = vUv - .5; float r = length(c * vec2(uAspect, 1.)); float jit = h(gl_FragCoord.xy + fract(uTime) * 61.);
  // Speed: slight radial smear at the rim plus split-toning of the edges in slow motion.
  float amt = (uSpeed * .02 + uSlow * .007) * smoothstep(.32, .95, r);
  vec3 col;
  if (amt > .0002) {
    col = vec3(0.);
    for (int i = 0; i < 4; i++) { float t = (float(i) + jit) / 4.; vec2 u = vUv - c * amt * t; float ca = uSlow * .0016 * r;
      col += vec3(texture2D(tDiffuse, u + c * ca).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - c * ca).b); }
    col /= 4.;
  } else col = texture2D(tDiffuse, vUv).rgb;
  // Light shafts: march toward the sun through pixels brighter than the sky; ridgelines and the skier occlude it.
  if (uRays > 0. && uSun.z > 0.) {
    vec2 d = (uSun.xy - vUv) / 12.; vec2 p = vUv + d * jit; float s = 0., w = 1.;
    for (int i = 0; i < 12; i++) { vec3 q = texture2D(tDiffuse, clamp(p, .001, .999)).rgb; s += smoothstep(4.5, 12., dot(q, vec3(.35))) * 1.6 * w; w *= .92; p += d; }
    float near = exp(-length((uSun.xy - vUv) * vec2(uAspect, 1.)) * 1.7);
    col += uRayCol * s / 12. * uRays * uSun.z * (near * 1.5 + .12);
  }
  // Wind streaks at the periphery above ~75 km/h.
  if (uSpeed > .01) {
    float an = atan(c.y, c.x * uAspect); float id = floor(an * 46.); float k = h(vec2(id, 3.));
    float ph = fract(k * 7. + uTime * (1.6 + k)); float st = smoothstep(.965, 1., k) * (1. - smoothstep(.0, .16, abs(r - (.42 + ph * .75)))) * (1. - smoothstep(.1, .5, abs(fract(an * 46.) - .5)));
    col += st * uSpeed * .22 * (.25 + dot(col, vec3(.33)));
  }
  col *= uExposure * (1. - .32 * smoothstep(.45, 1.15, r) - uSlow * .1 * smoothstep(.4, 1., r));
  // Shoulder on luminance only: sunlit snow rolls off below white and keeps its warm/cool split.
  float L = dot(col, vec3(.2126, .7152, .0722)); float over = max(L - .42, 0.);
  col *= (min(L, .42) + over / (1. + over * 1.5)) / max(L, 1e-4);
  col = aces(col * 1.35);
  col = pow(col, vec3(1. / 2.2));
  col = col * uGain + uLift * (1. - col);
  float l = dot(col, vec3(.2126, .7152, .0722));
  col = mix(vec3(l), col, uSat + uSlow * .06);
  col = mix(col, col * col * (3. - 2. * col), .16);
  col += (jit - .5) / 180.;
  gl_FragColor = vec4(col * (1. - uFade), 1.);
}`};class cy{constructor(t,e,n,i){this.camera=n;const s=t.getDrawingBufferSize(new $);this.composer=new ry(t,new pn(s.x,s.y,{type:Bn,samples:i})),this.composer.addPass(new oy(e,n)),this.bloom=new Bs(new $(s.x/2,s.y/2),.3,.5,3),this.composer.addPass(this.bloom),this.final=new sd(ly),this.composer.addPass(this.final)}composer;bloom;final;p=new L;preset(t){const e=this.final.uniforms;e.uExposure.value=t.exposure,e.uRays.value=t.rays,e.uRayCol.value.copy(t.sun),e.uLift.value.copy(t.lift),e.uGain.value.copy(t.gain),e.uSat.value=t.sat,this.bloom.strength=t.bloom,this.bloom.threshold=t.bloomAt}setSamples(t){for(const e of[this.composer.renderTarget1,this.composer.renderTarget2])e.samples=t,e.dispose()}resize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.final.uniforms.uAspect.value=t/e}render(t,e,n,i,s){const o=this.final.uniforms;this.p.copy(this.camera.position).addScaledVector(t,1e3).project(this.camera);const a=this.camera.getWorldDirection(new L).dot(t);o.uSun.value.set(this.p.x*.5+.5,this.p.y*.5+.5,lf.smoothstep(a,.35,.75)),o.uSpeed.value=e,o.uSlow.value=n,o.uTime.value=i%97,o.uFade.value=s,this.composer.render()}}class hy extends Ws{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new my(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new Ay(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new xy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new My(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new wy(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new Ry(e)}),this.register(function(e){return new Cy(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=yr.extractUrlBase(t);o=yr.resolveURL(c,this.path)}else o=yr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Uf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===rd){try{o[oe.KHR_BINARY_GLTF]=new Ly(t)}catch(u){i&&i(u);return}s=JSON.parse(o[oe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Gy(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case oe.KHR_MATERIALS_UNLIT:o[u]=new dy;break;case oe.KHR_DRACO_MESH_COMPRESSION:o[u]=new Py(s,this.dracoLoader);break;case oe.KHR_TEXTURE_TRANSFORM:o[u]=new Dy;break;case oe.KHR_MESH_QUANTIZATION:o[u]=new Iy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function uy(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const oe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fy{constructor(t){this.parser=t,this.name=oe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Pt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ff(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qm(h),c.distance=u;break;case"spot":c=new zf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class dy{constructor(){this.name=oe.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(t,e,n){const i=[];t.color=new Pt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],en),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,je))}return Promise.all(i)}}class py{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class my{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new $(a,a)}return Promise.all(s)}}class gy{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class vy{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class xy{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Pt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,je)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class _y{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class yy{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Pt().setRGB(a[0],a[1],a[2],en),Promise.all(s)}}class My{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class by{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Pt().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,je)),Promise.all(s)}}class Sy{constructor(t){this.parser=t,this.name=oe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class wy{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Ty{constructor(t){this.parser=t,this.name=oe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Ay{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Ey{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Ry{constructor(t){this.name=oe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Cy{constructor(t){this.name=oe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const v=new zt,g=new L,p=new xe,y=new L(1,1,1),_=new ys(m.geometry,m.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(g,p,y));for(const x in l)if(x==="_COLOR_0"){const M=l[x];_.instanceColor=new Vl(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);Pe.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const rd="glTF",sr=12,Au={JSON:1313821514,BIN:5130562};class Ly{constructor(t){this.name=oe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-sr,s=new DataView(t,sr);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Au.JSON){const c=new Uint8Array(t,sr+o,a);this.content=n.decode(c)}else if(l===Au.BIN){const c=sr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Py{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=oe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ql[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Ql[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Cs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const v=d.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(d)},a,c,en,f)})})}}class Dy{constructor(){this.name=oe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Iy{constructor(){this.name=oe.KHR_MESH_QUANTIZATION}}class od extends Cr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,v=m-c,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+u;for(let x=0;x!==a;x++){const M=o[v+x+a],w=o[v+x+l]*h,E=o[m+x+a],T=o[m+x]*h;s[x]=y*M+_*w+g*E+p*T}return s}}const Ny=new xe;class Uy extends od{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Ny.fromArray(s).normalize().toArray(s),s}}const Tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eu={9728:cn,9729:ln,9984:ju,9985:bo,9986:cr,9987:qn},Ru={33071:Ei,33648:Do,10497:$i},Za={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zy={CUBICSPLINE:void 0,LINEAR:wr,STEP:Sr},$a={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),r.DefaultMaterial}function Gi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ui(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ky(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Oy(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function By(r){let t;const e=r.extensions&&r.extensions[oe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ja(e.attributes):t=r.indices+":"+Ja(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ja(r.targets[n]);return t}function Ja(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function tc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Vy=new zt;class Gy{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new uy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Gm(this.options.manager):this.textureLoader=new jm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Gi(s,a,i),ui(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[oe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(yr.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Za[i.type],a=Cs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new se(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Za[i.type],c=Cs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=e.cache.get(y);_||(v=new c(a,p*d,i.count*d/h),_=new Hp(v,d/h),e.cache.add(y,_)),g=new cc(_,l,f%d/h,m)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),g=new se(v,l,m);if(i.sparse!==void 0){const p=Za.SCALAR,y=Cs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new y(o[1],_,i.sparse.count*p),w=new c(o[2],x,i.sparse.count*l);a!==null&&(g=new se(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,T=M.length;E<T;E++){const b=M[E];if(g.setX(b,w[E*l]),l>=2&&g.setY(b,w[E*l+1]),l>=3&&g.setZ(b,w[E*l+2]),l>=4&&g.setW(b,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Eu[f.magFilter]||ln,h.minFilter=Eu[f.minFilter]||qn,h.wrapS=Ru[f.wrapS]||$i,h.wrapT=Ru[f.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==ln,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(v){const g=new Ve(v);g.needsUpdate=!0,f(g)}),e.load(yr.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ui(u,o),u.userData.mimeType=o.mimeType||Hy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[oe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[oe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[oe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new bf,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Mf,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Jn}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[oe.KHR_MATERIALS_UNLIT]){const u=i[oe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Pt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],en),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,je)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=un);const h=s.alphaMode||$a.OPAQUE;if(h===$a.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$a.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Yn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new $(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Yn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Yn){const u=s.emissiveFactor;a.emissive=new Pt().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&o!==Yn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,je)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),ui(u,s),e.associations.set(u,{materials:t}),s.extensions&&Gi(i,u,s),u})}createUniqueName(t){const e=Se.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Cu(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=By(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[oe.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Cu(new le,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Fy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const v=h[d],g=o[d];let p;const y=c[d];if(g.mode===Tn.TRIANGLES||g.mode===Tn.TRIANGLE_STRIP||g.mode===Tn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Gp(v,y):new ve(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Tn.TRIANGLE_STRIP?p.geometry=fu(p.geometry,rf):g.mode===Tn.TRIANGLE_FAN&&(p.geometry=fu(p.geometry,Bl));else if(g.mode===Tn.LINES)p=new jp(v,y);else if(g.mode===Tn.LINE_STRIP)p=new uc(v,y);else if(g.mode===Tn.LINE_LOOP)p=new Kp(v,y);else if(g.mode===Tn.POINTS)p=new Qi(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Oy(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),ui(p,s),g.extensions&&Gi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Gi(i,u[0],s),u[0];const f=new dn;s.extensions&&Gi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new an(lf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ko(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ui(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new zt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new hc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],v=d.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){const x=f[y],M=d[y],w=m[y],E=v[y],T=g[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const b=n._createAnimationTracks(x,M,w,E,T);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new zm(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Vy)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new yf:c.length>1?h=new dn:c.length===1?h=c[0]:h=new Pe,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),ui(h,s),s.extensions&&Gi(n,h,s),s.matrix!==void 0){const u=new zt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new dn;n.name&&(s.name=i.createUniqueName(n.name)),ui(s,n),n.extensions&&Gi(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof jn||f instanceof Ve)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];Ti[s.path]===Ti.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ti[s.path]){case Ti.weights:c=Fs;break;case Ti.rotation:c=ks;break;case Ti.position:case Ti.scale:c=Os;break;default:switch(n.itemSize){case 1:c=Fs;break;case 2:case 3:default:c=Os;break}break}const h=i.interpolation!==void 0?zy[i.interpolation]:wr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+Ti[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=tc(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ks?Uy:od;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Wy(r,t,e){const n=t.attributes,i=new Zn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=tc(Cs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new L,l=new L;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const v=tc(Cs[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new En;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Cu(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Ql[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return fe.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),ui(r,t),Wy(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ky(r,t.targets,e):r})}const qe=r=>({...Ho,...r}),Ho={hips:[0,.8,.1],hipsRot:[-14,0,0],torso:[-16,0,0],head:[22,0,0],footL:[-.15,0,0],footR:[.15,0,0],skiL:[0,0,0],skiR:[0,0,0],handL:[-.42,.86,-.38],handR:[.42,.86,-.38],poleL:[-.12,-.8,.6],poleR:[.12,-.8,.6]},Xy=["Mute","Japan","Safety","Tail","Nose","Blunt","Truckdriver"],yo={stand:Ho,crouch:qe({hips:[0,.6,.2],hipsRot:[-26,0,0],torso:[-26,0,0],head:[40,0,0],handL:[-.4,.62,-.42],handR:[.4,.62,-.42]}),tuck:qe({hips:[0,.56,.27],hipsRot:[-42,0,0],torso:[-36,0,0],head:[66,0,0],handL:[-.11,.8,-.6],handR:[.11,.8,-.6],poleL:[-.1,.02,1],poleR:[.1,.02,1]}),brake:qe({hips:[0,.68,.2],hipsRot:[-22,0,0],footL:[-.3,0,0],footR:[.3,0,0],skiL:[0,-22,-14],skiR:[0,22,14],handL:[-.6,.86,-.3],handR:[.6,.86,-.3]}),air:qe({hips:[0,.72,.1],hipsRot:[-20,0,0],torso:[-14,0,0],head:[24,0,0],footL:[-.15,.11,-.02],footR:[.15,.11,-.02],handL:[-.62,.92,-.16],handR:[.62,.92,-.16],poleL:[-.35,-.6,.7],poleR:[.35,-.6,.7]}),flip:qe({hips:[0,.6,.14],hipsRot:[-30,0,0],torso:[-26,0,0],head:[10,0,0],footL:[-.15,.21,-.1],footR:[.15,.21,-.1],handL:[-.44,.62,-.26],handR:[.44,.62,-.26],poleL:[-.3,-.2,.9],poleR:[.3,-.2,.9]}),Mute:qe({hips:[0,.6,.18],hipsRot:[-34,0,0],torso:[-30,-16,0],head:[34,10,0],footL:[-.1,.25,-.1],footR:[.1,.29,-.12],skiL:[8,-16,0],skiR:[10,16,0],handL:[.12,.42,-.42],handR:[.74,1.02,.06],poleL:[-.7,-.1,.7],poleR:[.5,.2,.8]}),Japan:qe({hips:[0,.7,-.04],hipsRot:[-12,0,0],torso:[-28,22,8],head:[22,-14,0],footL:[-.1,.27,.3],footR:[.1,.33,.34],skiL:[-30,-14,0],skiR:[-34,12,0],handL:[-.12,.42,.18],handR:[.76,1.12,-.12],poleL:[-.8,.1,.5],poleR:[.6,.5,.6]}),Safety:qe({hips:[0,.58,.16],hipsRot:[-30,0,0],torso:[-24,-10,-14],head:[30,0,8],footL:[-.15,.25,-.06],footR:[.15,.31,-.06],skiL:[6,0,8],skiR:[6,0,12],handL:[-.74,1,0],handR:[.27,.42,.02],poleL:[-.5,.3,.8],poleR:[.8,0,.6]}),Tail:qe({hips:[0,.68,0],hipsRot:[-6,0,0],torso:[-12,-28,-16],head:[18,10,0],footL:[-.13,.11,-.16],footR:[.13,.31,.22],skiL:[20,0,0],skiR:[-38,0,0],handL:[-.72,1.02,-.2],handR:[.2,.62,.5],poleL:[-.5,.1,.8],poleR:[.7,.3,.7]}),Nose:qe({hips:[0,.6,.3],hipsRot:[-42,0,0],torso:[-44,-12,0],head:[50,0,0],footL:[-.14,.13,.06],footR:[.14,.35,-.22],skiL:[0,0,0],skiR:[34,0,0],handL:[-.72,.9,.16],handR:[.18,.66,-.72],poleL:[-.4,.2,.9],poleR:[.8,.2,.3]}),Blunt:qe({hips:[0,.66,-.04],hipsRot:[-4,0,0],torso:[-14,34,18],head:[20,-16,0],footL:[-.13,.31,.2],footR:[.13,.21,.1],skiL:[-46,8,0],skiR:[-26,-4,0],handL:[-.2,.68,.5],handR:[.74,1.1,-.2],poleL:[-.7,.3,.7],poleR:[.5,.4,.8]}),Truckdriver:qe({hips:[0,.58,.32],hipsRot:[-46,0,0],torso:[-42,0,0],head:[58,0,0],footL:[-.16,.33,-.18],footR:[.16,.33,-.18],skiL:[34,0,0],skiR:[34,0,0],handL:[-.2,.68,-.66],handR:[.2,.68,-.66],poleL:[-.9,.2,.3],poleR:[.9,.2,.3]}),grind:qe({hips:[0,.64,.14],hipsRot:[-20,0,0],torso:[-20,0,0],head:[28,0,0],footL:[-.17,0,0],footR:[.17,0,0],handL:[-.72,.98,-.16],handR:[.72,.98,-.16],poleL:[-.5,-.3,.7],poleR:[.5,-.3,.7]}),board:qe({hips:[0,.62,.1],hipsRot:[-18,24,0],torso:[-20,34,0],head:[20,26,0],footL:[-.27,0,0],footR:[.27,0,0],handL:[-.74,.94,-.2],handR:[.74,1.04,0],poleL:[-.5,-.3,.7],poleR:[.5,-.3,.7]}),bail:qe({hips:[0,.62,.1],hipsRot:[-30,14,10],torso:[-34,24,14],head:[16,20,10],footL:[-.34,.15,-.24],footR:[.28,.25,.26],skiL:[22,-28,20],skiR:[-26,34,-16],handL:[-.64,1.12,-.3],handR:[.6,.6,.3],poleL:[-.8,.5,.2],poleR:[.6,.6,.5]}),chair:qe({hips:[0,.94,0],hipsRot:[4,0,0],torso:[-2,0,0],head:[2,-10,0],footL:[-.13,.43,-.58],footR:[.13,.43,-.56],skiL:[9,3,0],skiR:[11,-3,0],handL:[-.26,1.06,-.34],handR:[.26,1.06,-.34],poleL:[-.2,-.95,-.25],poleR:[.2,-.95,-.25]}),ready:qe({hips:[0,.94,-.06],hipsRot:[-14,0,0],torso:[-20,0,0],head:[28,0,0],footL:[-.13,.38,-.5],footR:[.13,.38,-.5],skiL:[7,0,0],skiR:[7,0,0],handL:[-.34,1,-.22],handR:[.34,1,-.22],poleL:[-.3,-.12,.95],poleR:[.3,-.12,.95]}),wait:qe({hips:[0,.76,.12],hipsRot:[-16,6,0],torso:[-12,22,0],head:[14,52,0],handL:[-.3,.92,-.3],handR:[.3,.92,-.3],poleL:[-.2,-.45,.85],poleR:[.2,-.45,.85]})},Lu=.42,Pu=.4,qy=.29,Yy=.27,Qa=.15,jy=.048,Du=1.12,tl={Mute:[{hand:"L",ski:"R",x:-.052,z:-.4}],Japan:[{hand:"L",ski:"R",x:-.052,z:.36}],Safety:[{hand:"R",ski:"R",x:.052,z:.06}],Tail:[{hand:"R",ski:"R",x:.02,z:.76,tip:!0}],Nose:[{hand:"R",ski:"R",x:.02,z:-.84,tip:!0}],Blunt:[{hand:"L",ski:"L",x:-.052,z:.56}],Truckdriver:[{hand:"L",ski:"L",x:-.02,z:-.84,tip:!0},{hand:"R",ski:"R",x:.02,z:-.84,tip:!0}]},ne=()=>new L,Mr=ne(),zn=ne(),fi=ne(),ze=ne(),rn=ne(),Iu=ne(),Ky=[ne(),ne()],Pc=new zt,Mo=new xe,Zy=new xe,Nu=new xe,Uu=new xe,Lo=new yn,$y=new L(0,.12,-1),rr=(r,t)=>t.setFromEuler(Lo.set(r[0]*we,r[1]*we,r[2]*we,"YXZ"));function el(r,t,e){return zn.copy(r).negate().normalize(),Mr.copy(t).addScaledVector(zn,-t.dot(zn)).normalize(),fi.crossVectors(Mr,zn),e.setFromRotationMatrix(Pc.makeBasis(Mr,zn,fi))}function zu(r,t,e){return fi.copy(t).normalize(),zn.copy(r).negate().addScaledVector(fi,r.dot(fi)),zn.lengthSq()<1e-5&&zn.set(0,1,0).addScaledVector(fi,-fi.y),zn.normalize(),Mr.crossVectors(zn,fi),e.setFromRotationMatrix(Pc.makeBasis(Mr,zn,fi))}const mr=Array.from({length:33},(r,t)=>{const e=-.82+1.74*t/32,n=Math.abs(e>0?e/.92:e/.82);let i=.048+(e>0?.015:.0115)*Math.min(1,n/.78)**2;const s=(n-.86)/.14;s>0&&(i*=Math.sqrt(Math.max(.03,1-s*s*.97)));const o=(e>0?.085:.06)*Math.max(0,(n-.7)/.3)**2;return[[-i,o,-e-.055],[i,o,-e-.055]]}).flat(),Fu=4e-4;class Jy{root=new dn;loaded=!1;contacts=[0,1].map(()=>({mark:ne(),tail:ne(),tip:ne(),side:ne(),load:.5,gap:0,on:!1}));skis=[0,1].map(()=>({p:ne(),q:new xe,low:1,at:ne()}));get holding(){return Math.max(this.reach.L,this.reach.R)}hipGap=0;grip=1;barGap=1;n={};cur=structuredClone(Ho);lean=0;edge=0;flex=0;t=0;stick=0;reach={L:0,R:0};att={L:{p:ne(),axis:ne(),w:0},R:{p:ne(),axis:ne(),w:0}};async load(){const t=await new hy().loadAsync("./models/skier.glb");t.scene.traverse(e=>{this.n[e.name]=e;const n=e;if(!n.isMesh)return;n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;const i=n.material;i.side=Hn,i.shadowSide=Hn});for(const e of["Hips","Torso","Head",...["L","R"].flatMap(n=>["UpperArm","Forearm","Hand","Pole","Thigh","Shin","Ski"].map(i=>i+n))])if(!this.n[e])throw new Error(`skier.glb: bone ${e} missing`);for(const e of Xy)this.fitGrab(e);this.root.add(t.scene),this.loaded=!0}fitGrab(t){const e=yo[t],n=structuredClone(e),i=this.n,s=$o(t.length*91+t.charCodeAt(0)),o=[...["footL","footR"].flatMap(m=>[0,1,2].map(v=>[m,v,v?.13:.05])),...["skiL","skiR"].flatMap(m=>[[m,0,13],[m,1,8]]),["torso",0,13],["torso",1,14],["torso",2,10],["hipsRot",0,10]],a=new xe,l=new xe,c=new xe,h=ne(),u=ne(),f=()=>{let m=0;rr(e.hipsRot,a),rr(e.torso,l).premultiply(a);for(const v of["L","R"]){const g=v==="L"?e.footL:e.footR;rr(v==="L"?e.skiL:e.skiR,c),h.set(0,Qa,0).applyQuaternion(c).add(ze.fromArray(g)),u.copy(i["Thigh"+v].position).applyQuaternion(a).add(ze.fromArray(e.hips));const p=h.distanceTo(u);m+=900*(Math.max(0,.36-p)**2+Math.max(0,p-.79)**2)}for(const v of tl[t]){rr(v.ski==="L"?e.skiL:e.skiR,c),h.set(v.x,.01,v.z).applyQuaternion(c).add(ze.fromArray(v.ski==="L"?e.footL:e.footR)),u.copy(i["UpperArm"+v.hand].position).applyQuaternion(l).add(rn.copy(i.Torso.position).applyQuaternion(a)).add(ze.fromArray(e.hips));const g=h.distanceTo(u);m+=5e3*(Math.max(0,g-.605)**2+Math.max(0,.36-g)**2)}for(const[v,g,p]of o)m+=.05*((e[v][g]-n[v][g])/p)**2;return m};let d=f();for(let m=0;m<3e3;m++){const[v,g,p]=o[Math.floor(s()*o.length)],y=e[v][g];e[v][g]+=(s()-.5)*p*(m<1200?1.2:.25);const _=f();_<d?d=_:e[v][g]=y}}limb(t,e,n,i,s,o,a,l,c,h,u){const f=Iu.copy(t.position).applyQuaternion(n).add(i);ze.copy(s).sub(f);const d=Lt(ze.length(),Math.abs(o-a)+.05,o+a-.002);ze.normalize();const m=ne().crossVectors(ze,l).multiplyScalar(c);m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize();const v=Math.acos(Lt((o*o+d*d-a*a)/(2*o*d),-1,1)),g=ze.clone().applyAxisAngle(m,v*c);rn.copy(f).addScaledVector(g,o),u.copy(f).addScaledVector(ze,d);const p=u.clone().sub(rn).normalize(),y=el(g,m,Mo),_=el(p,m,h);return t.quaternion.copy(n).invert().multiply(y),e.quaternion.copy(y).invert().multiply(_),p}update(t,e,n,i,s=null,o=null){const a=this.n;if(!a.Hips)return;this.t+=t;const l=ue(e.rate,t),c=yo[e.pose]??Ho,h=e.mix?yo[e.mix.pose]:c,u=e.mix?.w??0;for(const U of Object.keys(c))for(let F=0;F<3;F++)this.cur[U][F]=dt(this.cur[U][F],dt(c[U][F],h[U][F],u),l);this.lean=dt(this.lean,e.lean,ue(9,t)),this.edge=dt(this.edge,e.edge,ue(14,t)),this.flex=dt(this.flex,e.flex,ue(14,t)),!n||n.w<=0?this.stick=0:this.stick=n.w<1?Math.min(n.w,this.stick+t*14):Math.min(1,Math.max(this.stick,.02)+t*14);const f=this.cur,d=this.lean,m=Math.abs(d),v=this.t,g=e.pose==="chair"||e.pose==="ready",p=g?0:1,y=Math.min(1,e.speed/28)*.006,_=e.wobble;a.Hips.position.set(f.hips[0]+d*.12+e.balance*.05,f.hips[1]-(this.flex*.2+m*.13)*p+Math.sin(v*31)*y*p,f.hips[2]+this.flex*.07),o&&a.Hips.position.add(ze.copy(o).applyQuaternion(Uu.copy(this.root.quaternion).invert())),s&&s.w>0&&(ze.copy(s.p).sub(this.root.position).applyQuaternion(Uu.copy(this.root.quaternion).invert()),a.Hips.position.lerp(ze,s.w)),a.Hips.quaternion.setFromEuler(Lo.set((f.hipsRot[0]-this.flex*8)*we,(f.hipsRot[1]+d*12)*we,(f.hipsRot[2]+d*8+e.balance*8+_*10*Math.sin(v*9))*we,"YXZ")),a.Torso.quaternion.setFromEuler(Lo.set((f.torso[0]-this.flex*12+Math.sin(v*1.7)*.8)*we,(f.torso[1]+d*10)*we,(f.torso[2]+d*26-e.balance*26+_*18*Math.sin(v*11+1))*we,"YXZ")),a.Head.quaternion.setFromEuler(Lo.set((f.head[0]+this.flex*14)*we,(f.head[1]-d*24)*we,(f.head[2]+d*14+e.balance*14)*we,"YXZ"));const x=a.Hips.quaternion.clone(),M=a.Hips.position,w=this.root.quaternion.clone().invert(),E=[],T=[];for(let U=0;U<2;U++){const F=U?1:-1,H=U?f.footR:f.footL,k=rr(U?f.skiR:f.skiL,new xe),Z=F*d>0?1:0,it=new L(H[0]+F*p*m*.05,H[1],H[2]-Z*m*.12),pt=this.contacts[U];pt.on=this.stick>0,n&&(pt.on&&this.settle(it,k,n,w,pt,f.skiL[2]*(U?0:1)+f.skiR[2]*(U?1:0)),pt.on||(this.skis[U].low=this.lowest(it,k,n),this.skis[U].at.copy(rn))),pt.load=.5+(Z?-.32:.32)*m,T.push(it),E.push(k)}if(n&&n.reach>0){const U=this.skis[0].low>this.skis[1].low?0:1,F=this.skis[U],H=Math.min(.24,F.low-this.skis[1-U].low)*n.reach;T[U].add(ze.set(0,-H,0).applyQuaternion(w)),F.low=this.lowest(T[U],E[U],n),F.at.copy(rn)}for(let U=0;U<2;U++)n&&this.rest(T[U],E[U],n,w,this.contacts[U]),this.skis[U].p.copy(T[U]),this.skis[U].q.copy(E[U]);const b=T.map((U,F)=>ne().set(0,Qa,0).applyQuaternion(E[F]).add(U));for(let U=0;U<5;U++)for(let F=0;F<2;F++){const H=Iu.copy(a[F?"ThighR":"ThighL"].position).applyQuaternion(x).add(M),k=H.distanceTo(b[F])-(Lu+Pu-.02);k>0&&M.addScaledVector(ze.copy(b[F]).sub(H).normalize(),k)}s&&(this.hipGap=ze.copy(M).applyQuaternion(this.root.quaternion).add(this.root.position).distanceTo(s.p));const S=ne(),A=Zy;for(let U=0;U<2;U++){const F=U?"R":"L";this.limb(a["Thigh"+F],a["Shin"+F],x,M,b[U],Lu,Pu,$y,1,A,S),a["Ski"+F].quaternion.copy(A).invert().multiply(E[U])}const P=x.clone().multiply(a.Torso.quaternion),z=ne().copy(a.Torso.position).applyQuaternion(x).add(M),I=tl[e.pose];for(const U of["L","R"]){const F=I?.find(k=>k.hand===U),H=this.att[U];if(F){const k=F.ski==="R"?1:0;H.p.set(F.x,.01,F.z).applyQuaternion(E[k]).add(T[k]),H.axis.set(F.tip?U==="R"?1:-1:0,0,F.tip?0:1).applyQuaternion(E[k]),H.w=1,this.reach[U]=Math.min(1,this.reach[U]+t/.24)}else i&&i.w>0?(H.p.copy(i.grips[U==="R"?1:0]).sub(this.root.position).applyQuaternion(w),H.axis.set(U==="R"?1:-1,0,0),this.reach[U]=H.w=i.w):this.reach[U]=Math.max(0,this.reach[U]-t/.16)}this.grip=I?0:1,this.barGap=i?0:1;for(const U of["L","R"]){const F=U==="L"?-1:1,H=U==="L"?f.handL:f.handR,k=U==="L"?f.poleL:f.poleR,Z=this.att[U],it=et(0,1,this.reach[U]),pt=e.plant*F>0?Math.abs(e.plant):0,ce=ne().set(H[0]+p*(d*.12+F*m*.2+Math.sin(v*2.3+F)*.012+_*.25*Math.sin(v*13+F)),H[1]-p*(this.flex*.12-_*.25*Math.abs(Math.cos(v*9+F))+(F*d>0?-m*.04:m*.24)-e.balance*F*.3)+pt*.06,H[2]-pt*.24),Y=ne().copy(a["UpperArm"+U].position).applyQuaternion(P).add(z),rt=ne();it>0&&(rt.copy(Z.p).sub(Y),rt.addScaledVector(Z.axis,-rt.dot(Z.axis)).normalize(),ce.lerp(ze.copy(Z.p).addScaledVector(rt,-.078),it));const St=ne().set(F*.75,-.45,.75),ot=this.limb(a["UpperArm"+U],a["Forearm"+U],P,z,ce,qy,Yy,St,-1,A,S),Ct=ne().set(k[0]+F*.1*m,k[1]-pt*.3,k[2]-pt*.75).normalize();if(n&&n.w>0){const wt=ne().copy(S).addScaledVector(Ct,Du).applyQuaternion(this.root.quaternion).add(this.root.position),st=n.height(wt.x,wt.z)+.02-wt.y;st>0&&(Ct.y+=st/Du*1.15,Ct.normalize())}const Ot=Ct.dot(ot),kt=Lt(Ot,-.62,.62),re=ne().copy(Ct).addScaledVector(ot,-Ot);re.lengthSq()<1e-4&&re.set(0,-1,0).addScaledVector(ot,ot.y);const J=re.normalize().multiplyScalar(Math.sqrt(1-kt*kt)).addScaledVector(ot,kt),at=zu(ot,J,Nu);it>0&&at.slerp(zu(rt,Z.axis,Mo),it),a["Hand"+U].quaternion.copy(A).invert().multiply(at);const N=el(g?Ct:rn.set(0,0,1).applyQuaternion(at),ze.set(1,0,0),Mo);if(a["Pole"+U].quaternion.copy(at).invert().multiply(N),it>0){const wt=ze.set(0,-.078,0).applyQuaternion(at).add(S).distanceTo(Z.p);I?.some(st=>st.hand===U)&&(this.grip=Math.max(this.grip,wt)),i&&(this.barGap=Math.max(this.barGap,wt))}else I?.some(wt=>wt.hand===U)&&(this.grip=1),i&&(this.barGap=1)}}settle(t,e,n,i,s,o){const a=this.root.quaternion,l=this.root.position,c=ne().set(0,0,t.z).applyQuaternion(a),h=ne().set(0,0,-1).applyQuaternion(e).applyQuaternion(a).setY(0).normalize(),u=ne().set(1,0,0).applyQuaternion(a).setY(0).normalize(),f=l.x+c.x+u.x*t.x,d=l.z+c.z+u.z*t.x,m=.55,v=(P,z)=>n.height(f+h.x*P-h.z*z,d+h.z*P+h.x*z),g=v(0,0),p=v(m,0),y=v(-m,0),_=v(0,.2),x=v(0,-.2);h.y=(p-y)/(2*m),h.normalize();const M=ne().set(-h.z,(_-x)/.4,h.x).normalize(),w=ne().crossVectors(M,h).normalize();M.crossVectors(h,w);const E=Lt(this.edge*.92-o*we,-1,1);w.applyAxisAngle(h,E),M.crossVectors(h,w);const T=Mo.setFromRotationMatrix(Pc.makeBasis(M,w,ne().copy(h).negate())),b=Math.max(g,(p+y)/2)-n.sink+jy*Math.abs(Math.sin(E)),S=ne().set(f-l.x,b-l.y,d-l.z).applyQuaternion(i),A=this.stick;t.lerp(S,A),e.slerp(Nu.copy(i).multiply(T),A),s.side.copy(M)}lowest(t,e,n){let i=1e9;for(const[s,o,a]of mr){const l=ze.set(s,o,a).applyQuaternion(e).add(t).applyQuaternion(this.root.quaternion).add(this.root.position),c=l.y-n.height(l.x,l.z);c<i&&(i=c,rn.copy(l))}return i}rest(t,e,n,i,s){const o=n.w>=1&&s.on,a=Fu-n.sink*(o?1:this.stick);for(let m=0;m<6;m++){const v=a-this.lowest(t,e,n);if(Math.abs(v)<Fu/2||v<0&&!o)break;const g=.25,p=(n.height(rn.x+g,rn.z)-n.height(rn.x-g,rn.z))/(2*g),y=(n.height(rn.x,rn.z+g)-n.height(rn.x,rn.z-g))/(2*g),_=Lt(v,-.6,.6)/(1+p*p+y*y);t.add(ze.set(-p*_,_,-y*_).applyQuaternion(i))}const l=this.root.quaternion,c=this.root.position;s.gap=this.lowest(t,e,n)+n.sink;const h=.008+n.sink*.5,u=s.gap-n.sink;let f=!0,d=0;for(let m=0;m<mr.length;m+=2){const[v,g]=[m,m+1].map(M=>Ky[M-m].fromArray(mr[M]).applyQuaternion(e).add(t).applyQuaternion(l).add(c)),p=v.y-n.height(v.x,v.z)-u,y=g.y-n.height(g.x,g.z)-u;if(Math.min(p,y)>h)continue;const _=Math.max(1e-4,h-p),x=Math.max(1e-4,h-y);s.tip.copy(v).lerp(g,x/(_+x)),f&&(s.tail.copy(s.tip),d=mr[m][2],f=!1)}s.mark.set(0,0,.76).applyQuaternion(e).add(t).applyQuaternion(l).add(c),s.mark.lerp(s.tail,(1-et(.15,.45,d))*(1-this.stick)),s.mark.y=n.height(s.mark.x,s.mark.z)-n.sink}get skiNodes(){return[this.n.SkiL,this.n.SkiR]}ankle=Qa;snap(t,e=!1){this.stick=e?1:0;const n=yo[t];for(const s of Object.keys(n))for(let o=0;o<3;o++)this.cur[s][o]=n[s][o];this.lean=this.edge=this.flex=0;const i=tl[t];this.reach={L:i?.some(s=>s.hand==="L")?1:0,R:i?.some(s=>s.hand==="R")?1:0}}}const ad=1,xs=2.7-.81+ad*.54,or=2.4,nl=.8,ar=5,Qy=1.6,ku=.3,tM=.36,Ou=.7,Bu=[.058,.08],Hu=[.09,.34],eM=1/60,lr=[[1,4],[.86,4],[.74,2],[.62,0]],nM=()=>new Promise(r=>{setTimeout(r,30)}),iM=["golden","midday","aurora"],il=new L(0,1,0);class sM{renderer;scene=new _f;cam=new an(60,1,.2,16e3);rig=new C1(this.cam);sky;post;hud;input=new X1;audio=new W_;fx=new k1;sparks=new O1;skier=new Jy;player;snowMat=du();cutMat=du(!0);farMat=i1();frustum=new qo;pv=new zt;spot=new zf(16765600,0,60,.5,.9,1.4);world=null;worlds=new Map;jobs=new Map;covered=!1;times=[];drawing=!0;resort="hlidarfjall";lighting="golden";menuOpen=!1;ride=null;glide=null;seat=v1();slow=0;slowOn=!1;autoSlow=0;autoUsed=!1;demo=!1;filming=!1;time=0;last=0;fps=60;lowT=0;highT=0;level=0;ceiling=0;raised=!1;maxRatio=1;fixedQuality;rideCool=0;busy=Promise.resolve();hinted=!1;paused=!1;constructor(t){this.renderer=new V_({antialias:!1,powerPreference:"high-performance",stencil:!1});const e=this.renderer.getContext(),n=e.getExtension("WEBGL_debug_renderer_info"),i=/swiftshader|llvmpipe|software/i.test(n?String(e.getParameter(n.UNMASKED_RENDERER_WEBGL)):""),s=new URLSearchParams(location.search).get("quality"),o=s==="perf";this.fixedQuality=i||o||s==="high";const a=o?0:4;this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gu,this.renderer.toneMapping=gi,this.renderer.outputColorSpace=en,this.renderer.info.autoReset=!1,this.maxRatio=Math.min(devicePixelRatio||1,o?1:1.5),this.renderer.setPixelRatio(this.maxRatio),this.renderer.setSize(innerWidth,innerHeight),t.append(this.renderer.domElement),Kt.uNoise.value=n1(i?1:Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.sky=new o1(this.renderer,this.scene),this.post=new cy(this.renderer,this.scene,this.cam,a),this.sky.sun.shadow.mapSize.setScalar(o?1024:2048),this.spot.castShadow=!0,this.spot.shadow.mapSize.set(1024,1024),this.spot.shadow.camera.near=2,this.spot.shadow.bias=-.002,this.spot.shadow.normalBias=.05,this.scene.add(this.spot,this.spot.target,this.fx.group,this.sparks.points,this.skier.root),this.hud=new G1(t,{resort:u=>{this.audio.click(),this.setResort(u).then(()=>this.setMenuOpen(!1))},spot:u=>{this.audio.click(),this.setMenuOpen(!1),u==="ride"?this.startChairlift(.04):this.teleport(u)},light:u=>{this.audio.click(),this.setLighting(u)},close:()=>this.setMenuOpen(!1)}),this.player=new ty({onTakeoff:u=>{this.autoUsed=!1,u&&this.audio.pop(),this.player.speed>8&&this.fx.shed(this.player.pos,this.player.vel)},onLand:u=>this.landed(u),onRail:u=>{this.audio.clank(),this.input.rumble(.4,90),this.hud.balance(null),u&&this.endSlow()},skis:u=>(this.posed+=u,this.pose(u),this.skier.skis),onBail:()=>{this.audio.bail(),this.rig.thump(1.1),this.input.rumble(1,350),this.endSlow(),this.fx.burst(this.player.pos,this.player.vel,170,1,.4+.6*this.player.powder),this.hud.land("","bail",0)}}),this.input.onFirst=()=>this.audio.unlock(),addEventListener("resize",()=>this.resize());let l=null;const c=this.renderer.domElement;c.addEventListener("pointerdown",u=>{l={x:u.clientX,y:u.clientY},c.setPointerCapture(u.pointerId)}),c.addEventListener("pointermove",u=>{l&&(this.rig.orbit((l.x-u.clientX)*.006,(u.clientY-l.y)*.004),l={x:u.clientX,y:u.clientY})});const h=()=>{l=null};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h),this.resize()}async start(){try{await Promise.all([this.skier.load(),document.fonts?.load('800 40px "Barlow Condensed"').catch(()=>[])??null,document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>[])??null])}catch(t){throw this.hud.loading("Ekki tókst að hlaða skíðamanninum. Prófaðu að endurhlaða síðuna."),t}this.skier.root.traverse(t=>{t instanceof ve&&Ii(t.material,e=>{e.fragmentShader=e.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float ny = dot(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz);
        reflectedLight.indirectDiffuse = reflectedLight.indirectDiffuse * 1.6 + diffuseColor.rgb * uSunCol * .036 * (1. + 1.5 * uSunDir.y) * (.75 - .3 * ny);`).replace("directLight.color *= bakedSun;","directLight.color *= bakedSun * smoothstep(0., .3, dot(nonPerturbedNormal, directLight.direction));")},"skier")}),await this.setResort("hlidarfjall"),this.last=performance.now(),this.renderer.setAnimationLoop(t=>this.frame(t)),this.ahead()}async ahead(){const t=Object.keys(fo).find(e=>e!==this.resort);for(const e of[this.world,await this.prepare(t,!1)])await new yu(this.shade(e)).done}*shade(t){for(const e of iM)if(!t.suns[e]){const n=yield*t.terrain.bakeSun(Zl(e,t.cfg));t.suns[e]??=n}}resize(){this.cam.aspect=innerWidth/Math.max(1,innerHeight),this.cam.updateProjectionMatrix();const t=this.maxRatio*lr[this.level][0];this.renderer.setPixelRatio(t),this.renderer.setSize(innerWidth,innerHeight),this.post.resize(innerWidth,innerHeight,t),this.fx.cloud.mat.uniforms.uH.value=innerHeight*t,this.sky.setPixelRatio(t),D1(t),y1(innerHeight*t)}async prepare(t,e){const n=(await X_())[t];let i=this.jobs.get(t);i||(i=new yu(this.assemble(n,fo[t]),e),this.jobs.set(t,i),i.done.catch(()=>this.jobs.delete(t))),e&&(i.urgent=!0);const s=await i.done;return this.worlds.set(t,s),s}*assemble(t,e){const n=yield*Ac.create(t,e);yield*this.sky.prepare(e,n);const i=yield*Rc.create(n,this.snowMat,this.cutMat,this.farMat),s=yield*Lc.create(n),o=yield*Cc.create(t.lifts,n,s.signs);yield,s.finish(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),yield;const a=o.lifts.find(f=>f.name===e.mainLift),l=new dn;l.add(i.group,s.group,o.group);const c=yield*n.bakeStatic(s.floods),h=this.lighting,u=yield*n.bakeSun(Zl(h,e));return{cfg:e,terrain:n,view:i,props:s,lifts:o,main:a,root:l,still:c,baked:null,warm:!1,suns:{[h]:u}}}setResort(t){if(!fo[t])return Promise.reject(new Error(`Unknown resort: ${t}`));const e=this.busy.then(async()=>{if(this.world?.cfg.id===t)return;const n=fo[t],i=this.world,s=performance.now(),o=this.worlds.has(t);this.hud.loading(`Hleð ${n.short} …`),await nM(),this.covered=!0;const a=this.worlds.get(t)??await this.prepare(t,!0);let l=o?0:this.jobs.get(t).cost.longest;const c=async h=>{const u=performance.now();h(),l=Math.max(l,performance.now()-u),await new Promise(f=>{setTimeout(f,0)})};if(await c(()=>{if(i){i.view.rest(),this.scene.remove(i.root);for(const u of[i.still,i.baked?.sun,i.props.signs.texture])u?.dispose();i.baked=null}this.scene.add(a.root),this.world=a,this.resort=t;const h=[...a.props.colliders,...a.lifts.lifts.flatMap(u=>u.poles.map(f=>({...f})))];this.player.world={terrain:a.terrain,rails:a.props.rails,colliders:h,screens:a.props.screens},Kt.uStaticMap.value=a.still,this.sky.setResort(n,a.terrain)}),await c(()=>{this.setLighting(this.lighting);for(const h of[a.still,a.baked.sun,a.props.signs.texture])h&&this.renderer.initTexture(h)}),await c(()=>{this.hud.labels({summit:n.summitName,lodge:n.lodges[0].name,lift:n.mainLift,liftAcc:n.mainLiftAcc}),this.teleport("bigair")}),!a.warm){if(a.warm=!0,!i){const h=this.sky.sun.castShadow;this.sky.sun.castShadow=!1,this.spot.visible=!0,await this.renderer.compileAsync(this.scene,this.cam);const u=new pn(8,8,{type:Bn});this.renderer.setRenderTarget(u),this.renderer.render(this.scene,this.cam),this.renderer.setRenderTarget(null),u.dispose(),this.sky.sun.castShadow=h,this.spot.visible=!1}await this.renderer.compileAsync(this.scene,this.cam)}i||await c(()=>this.render(0)),this.covered=!1,this.hud.loading(null),this.times.push({id:t,cached:o,ms:performance.now()-s,longest:l,build:o?0:this.jobs.get(t).cost.total}),this.times.length>40&&this.times.shift()});return this.busy=e.catch(n=>{console.error(n),this.covered=!1,this.hud.loading(this.world?null:"Ekki tókst að hlaða fjallinu. Prófaðu að endurhlaða síðuna.")}),e}timings(){return{switches:this.times.slice(),ready:[...this.worlds.keys()],suns:Object.fromEntries([...this.worlds].map(([t,e])=>[t,Object.keys(e.suns)]))}}setLighting(t){this.lighting=t;const e=this.world;if(!e)return;this.sky.setMode(t,e.cfg),e.baked?.mode!==t&&(e.baked?.sun.dispose(),e.suns[t]??=E1(e.terrain.bakeSun(Kt.uSunDir.value)),e.baked={mode:t,sun:Z_(e.suns[t])}),Kt.uSunMap.value=e.baked.sun;const n=this.sky.preset;this.post.preset(n),e.props.setFlood(n.flood),this.fx.cloud.mat.uniforms.uAmb.value.copy(n.mid).multiplyScalar({golden:1.3,midday:1.45,aurora:2.8}[t]).add(n.fog.clone().multiplyScalar(t==="midday"?.3:.5)),this.fx.cloud.mat.uniforms.uDeep.value=t==="midday"?1:0,this.fx.cloud.mat.uniforms.uWarm.value=0,this.menuOpen&&this.hud.setMenu(!0,this.resort,t,this.input.family)}leaveLift(){this.hud.clearNote(),this.world&&(this.world.main.boost=1),this.ride=null,this.glide=null,this.demo=this.filming=!1,this.hud.lift(null),this.hud.balance(null),this.hud.hideTrick(),this.endSlow(),this.autoUsed=!1}arrive(){const t=this.world;this.fx.reset(),this.player.script||(this.slow=0),this.player.mode==="ground"&&this.skier.snap(this.player.drive(this.input.c).pose,!0),this.pose(0),this.posed=0,this.rig.orbitX=this.rig.orbitY=0,this.rig.cut(),t.view.update(this.player.pos.x,this.player.pos.z,64),this.rideCool=1.5}teleport(t){const e=this.world;if(!e)return;this.leaveLift();const n=e.terrain,i=this.player;if(this.spotNow=t,t==="bigair"||t==="halfpipe"||t==="cliff"||t==="rails"){const s=n.zone(t),[o,a,l]=t==="bigair"?[40,0,11]:t==="halfpipe"?[9,0,8]:t==="rails"?[24,0,9]:[14,-3,9],c=s.at(o,a);i.spawn(c.x,c.z,s.dx,s.dz,l)}else if(t==="summit"){const s=e.lifts.lifts.find(h=>h.name===e.cfg.summitLift),o=n.tracks.filter(h=>h.name===e.cfg.summitPiste).sort((h,u)=>u.pts.length-h.pts.length)[0]??n.tracks[0],a=s.point(s.plan-4,-8.5,new L),l=o.pts.slice(0,40).find(h=>Math.hypot(h.x-a.x,h.z-a.z)>70)??o.pts[o.pts.length-1],c=Math.hypot(o.pts[0].x-a.x,o.pts[0].z-a.z)>70?o.pts[0]:l;i.spawn(a.x,a.z,c.x-a.x,c.z-a.z,4)}else{const s=e.main;if(t==="lift"){const o=s.point(In-7.5,xs,new L);i.spawn(o.x,o.z,s.dir.x,s.dir.z,0),this.hud.note(`L eða X / □ · Fara í ${e.cfg.mainLiftAcc}`,6)}else{const o=e.cfg.lodges[0],a=o.deg*we,l=o.x-Math.sin(a)*50,c=o.z-Math.cos(a)*50;i.spawn(l,c,dt(o.x,s.bottom.x,.35)-l,dt(o.z,s.bottom.z,.35)-c,0)}}this.arrive()}spotNow="bigair";startChairlift(t=.05){const e=this.world;if(!e)return;this.leaveLift();const n=e.main,i=Lt(Number.isFinite(t)?t:.05,.012,.97)*n.length,s=n.nearest(i);n.place(s,i),n.settle(),this.ride={lift:n,chair:s,phase:"seated",t:9,hold:0,s:0,lat:0,gate:!0},this.player.enterLift(),this.rideUpdate(0),this.skier.snap(n.length-i<17?"ready":"chair"),this.arrive()}board(){const t=this.world.main,e=this.player,n=e.pos.x-t.bottom.x,i=e.pos.z-t.bottom.z;if(Math.hypot(n,i)>16||e.mode!=="ground"){e.mode==="ground"&&this.hud.note(`${t.name} er ekki nálægt. Notaðu Hraðferð í valmyndinni.`,2.6);return}const s=n*t.dir.x+i*t.dir.z,o=n*t.side.x+i*t.side.z,a=s<In+.5&&Math.abs(o-xs)<1.6,l=a?Math.hypot(In-s,xs-o):Math.hypot(-5-s,xs-o)+In+5;t.boost=1,this.ride={lift:t,chair:t.nextAt(In,(l/or+1.2)*t.speed),phase:"queue",t:0,hold:0,s,lat:o,gate:a},e.enterLift(),e.vel.length()>or&&e.vel.setLength(or),this.hud.clearNote()}stand(t,e,n){const i=this.player,s=this.world.terrain;t.lift.point(t.s,t.lat,i.pos),i.pos.y=s.height(i.pos.x,i.pos.z),i.fwd.lerp(e,ue(5,n)).setY(0).normalize(),s.normal(i.pos.x,i.pos.z,i.fwd.x,i.fwd.z,i.normal);const o=i.fwd.clone().addScaledVector(i.normal,-i.fwd.dot(i.normal)).normalize();i.quat.slerp(new xe().setFromRotationMatrix(new zt().makeBasis(new L().crossVectors(o,i.normal),i.normal,o.negate())),ue(12,n))}rideUpdate(t){const e=this.ride,n=this.player,i=e.lift;if(e.t+=t,e.phase==="queue"){const[h,u]=e.gate?[In,xs]:[-5,xs],f=h-e.s,d=u-e.lat,m=Math.hypot(f,d),v=e.gate?m:m+In+5,g=Math.min(or,n.vel.length()+2.2*t,Math.sqrt(2*1.8*v)+.05),p=Math.min(m,g*t);m>.001&&(e.s+=f/m*p,e.lat+=d/m*p);const y=i.dir.clone().multiplyScalar(m>.001?f/m:1).addScaledVector(i.side,m>.001?d/m:0);n.vel.copy(y).multiplyScalar(v>.03?g:0),m<.05&&!e.gate&&(e.gate=!0),this.stand(e,v>1.2?y:i.dir,t);const _=i.until(e.chair,In),x=v/or+.8;i.boost=_>9?Lt((_-6)/Math.max(.6,x)/i.speed,.5,2):.5,v<.06&&(n.vel.set(0,0,0),_<.5*i.ropeSpeed*nl?(e.phase="match",e.t=0):_>i.total/i.count+2&&(e.chair=i.nextAt(In,2.5)));return}if(i.seat(e.chair,ad,this.seat),e.phase==="match"){const h=i.ropeSpeed*ie(e.t/nl);e.s+=h*t,n.vel.copy(i.dir).multiplyScalar(h),this.stand(e,i.dir,t),e.t>=nl&&(e.phase="seated",e.t=0,i.boost=1,this.audio.clank(),this.input.rumble(.3,80));return}const s=et(0,Ou,e.t),o=new L(0,-.94,0).applyQuaternion(this.seat.quat).add(this.seat.pos);s<1?(e.s+=i.ropeSpeed*t,this.stand(e,i.dir,t),n.pos.lerp(o,s),n.quat.slerp(this.seat.quat,s)):(n.pos.copy(o),n.quat.copy(this.seat.quat)),n.vel.copy(this.seat.vel),n.fwd.copy(i.dir),n.normal.set(0,1,0);const a=this.input.c,l=i.dist(e.chair),c=i.length-l;if(a.jumpHeld&&(e.hold+=t),e.hold>.65&&e.t>1.5){this.hopOff();return}a.jumpReleased&&(e.hold>0&&(i.boost=i.boost>1?1:5),e.hold=0),c<34&&(i.boost=Math.min(i.boost,c<10?ku:c<22?.6:1)),this.hud.lift({name:i.name,pct:ie(l/i.length),fast:i.boost>1}),(c<ar||l<1)&&this.dismount()}hopOff(){const t=this.ride.lift,e=this.player;this.leaveLift(),e.dropIn(e.pos.clone().addScaledVector(il,-.3),t.dir.clone().multiplyScalar(t.ropeSpeed)),this.rideCool=4}dismount(){const{lift:t,chair:e}=this.ride,n=this.player,s=this.world.terrain,o=t.ropeSpeed;this.leaveLift(),t.boost=ku;const a=Math.atan2(t.dir.z,t.dir.x),l=t.plan+13-((n.pos.x-t.bottom.x)*t.dir.x+(n.pos.z-t.bottom.z)*t.dir.z),c=n.world.colliders.filter(f=>Math.hypot(f.x-t.top.x,f.z-t.top.z)<90);let h=-1e9,u=[];for(let f=-160;f<=160;f+=10){const d=f*we;let m=n.pos.x,v=n.pos.z,g=0,p=1e3;const y=[new L(m,0,v)],_=l+Math.abs(d)*9+6;for(let T=0;T<_;T+=.5)if(T>l&&(g=Lt(g+Math.sign(d)*(.5/9),-Math.abs(d),Math.abs(d))),m+=Math.cos(a+g)*.5,v+=Math.sin(a+g)*.5,y.push(new L(m,0,v)),T>2)for(const b of c)p=Math.min(p,Math.hypot(b.x-m,b.z-v)-b.r);const M=(s.height(m,v)-s.height(m+Math.cos(a+g)*40,v+Math.sin(a+g)*40))/40;let w=1e3;for(const T of s.tracks)for(const b of T.pts)w=Math.min(w,Math.hypot(b.x-m-Math.cos(a+g)*14,b.z-v-Math.sin(a+g)*14));const E=Math.min(p,4)*14+Lt(M,-.3,.32)*160-Math.min(w,90)*.5-Math.abs(f)*.06-s.rockAt(m,v)*60-(Math.max(Math.abs(m),Math.abs(v))>At-120?200:0);E>h&&(h=E,u=y)}n.mode="glide",this.glide={path:u,at:0,v:o,lift:n.pos.y-s.height(n.pos.x,n.pos.z),t:0,chair:e,from:t.dist(e),gone:0,rise:0},this.glide.rise=this.glide.lift,this.rideCool=6}glideUpdate(t){const e=this.glide,n=this.player,i=this.world.terrain;if(!(t>0))return;const s=this.world.main;e.t+=t,e.v+=Lt(5.4-e.v,-1.6*t,3.2*t);const o=e.path.length,a=p=>{const y=Math.min(o-2,Math.floor(p/.5)),_=e.path[y].clone().lerp(e.path[y+1],Math.min(1,p/.5-y));return _.y=i.height(_.x,_.z),_},l=a(e.at),h=a(e.at+e.v*t).distanceTo(l);e.at+=e.v*t*(h>1e-6?e.v*t/h:1);const u=a(e.at),f=Math.min(o-2,Math.floor(e.at/.5)),d=e.path[Math.min(o-1,f+3)].clone().sub(e.path[f]).setY(0).normalize();e.gone=e.at-((s.dist(e.chair)-e.from)%s.total+s.total)%s.total,e.gone>3&&(s.boost=1);const m=n.fwd.clone();n.pos.copy(u),e.rise=e.lift*(1-et(0,.45,e.t)),n.pos.y+=e.rise,i.normal(u.x,u.z,d.x,d.z,n.normal),n.fwd.lerp(d,ue(9,t)).addScaledVector(n.normal,-n.fwd.dot(n.normal)).normalize(),n.vel.copy(u).sub(l).multiplyScalar(1/t);const v=(m.x*n.fwd.z-m.z*n.fwd.x)/t;n.edge=dt(n.edge,Lt(v*e.v*.11,-.5,.5),ue(5,t));const g=new zt().makeBasis(new L().crossVectors(n.fwd,n.normal),n.normal,n.fwd.clone().negate());n.quat.slerp(new xe().setFromRotationMatrix(g).multiply(new xe().setFromAxisAngle(new L(0,0,1),-n.edge*.62)),ue(12,t)),e.at>=(o-2)*.5&&(this.glide=null,s.boost=1,n.resume())}startSlow(t){this.slowOn||(this.slowOn=!0,this.autoSlow=t,this.audio.slow(!0))}endSlow(){this.slowOn&&this.audio.slow(!1),this.slowOn=!1}landed(t){this.endSlow(),this.demo=!1,this.lastLanding=t;const e=this.player,n=Lt(t.impact/10,.12,1.3);if(t.verdict==="bail")this.fx.burst(e.pos,e.vel,200,1.05,.35+.65*t.soft),this.audio.bail(),this.rig.thump(1.2),this.input.rumble(1,380);else if(t.airtime>.35){const i=Math.round((90+330*t.soft)*n);t.at.forEach((s,o)=>this.fx.burst(s,e.vel,Math.round(i/t.at.length),(.45+n*.5)*(1+.35*t.soft),t.soft,t.up[o])),this.audio.stomp(t.impact,t.verdict==="perfect"&&t.tricked),this.rig.thump(n*(t.tricked?.8:.4)),this.input.rumble(.7*Math.min(1,n),160)}t.tricked||t.verdict==="bail"||t.airtime>1.2?this.hud.land(t.verdict==="bail"?"":t.name||(t.airtime>1.2?"Stökk":""),t.verdict,t.points):this.hud.live("")}triggerTrickDemo(t="Double Cork 1080 + Japan Grab"){const e=this.world;if(!e)return;this.leaveLift();const n=t.toLowerCase(),i=Number(/\b(\d{3,4})\b/.exec(n)?.[1]??0),s=/triple/.test(n)?3:/double/.test(n)?2:/flip|rodeo|misty|cork/.test(n)?1:0,o=/front|misty/.test(n)?-1:1,a=i?i/360:s||/flip/.test(n)?0:3,c=[[/mute/,"Mute"],[/safety/,"Safety"],[/tail/,"Tail"],[/nose/,"Nose"],[/blunt/,"Blunt"],[/truck/,"Truckdriver"],[/japan/,"Japan"]].find(([m])=>m.test(n))?.[1]??"Japan",h=e.terrain.zone("bigair"),u=Rs.find(m=>m.size==="XL"),f=h.at(u.lip+.5,0),d=new L(f.x,h.plane(u.lip)+u.h+.1,f.z);this.player.score=Math.max(this.player.score,0),this.player.launch(d,new L(h.dx*21,9.4,h.dz*21),{flips:s*o,spins:a,grab:c,g0:.08,g1:.84},.27),this.skier.snap(c),this.demo=this.filming=!0,this.slowOn=!0,this.slow=1,this.autoSlow=1e9,this.arrive(),this.filming=!0,this.hud.live(this.player.liveName())}setCameraMode(t){this.rig.mode=t,this.rig.cut()}setMenuOpen(t){this.menuOpen=t,this.hud.setMenu(t,this.resort,this.lighting,this.input.family)}getState(){const t=this.player;return{resort:this.resort,lighting:this.lighting,speedKmh:Math.round(this.speedKmh()),altitudeM:this.world?Math.round(this.world.terrain.altitude(t.pos.y)):0,score:t.score,combo:t.combo,airborne:t.airborne,onLift:!!this.ride,menuOpen:this.menuOpen,gamepadConnected:this.input.gamepad,fps:Math.round(this.fps*10)/10,skierLoaded:this.skier.loaded,finite:t.finite,ride:this.ride?.phase??(this.glide?"exit":null),filming:this.rig.film,slow:this.slow,grip:this.skier.grip,held:t.held,barGap:this.skier.barGap,skiGap:this.skier.contacts.map(e=>e.on?e.gap:null),sink:t.sink,balance:t.balance,textures:this.renderer.info.memory.textures,geometries:this.renderer.info.memory.geometries,programs:this.renderer.info.programs?.length??0,hipGap:this.ride||this.glide?this.skier.hipGap:null,bench:this.glide?.gone??null,skiClear:this.skiClear(),velocity:t.vel.toArray(),landing:this.lastLanding,lip:t.lip,grab:t.grab,flipRate:t.flipRate,spinRate:t.spinRate,charge:t.charge,uTime:this.time,triangles:this.renderer.info.render.triangles,drawCalls:this.renderer.info.render.calls,mode:t.mode,airtime:t.airtime,toLand:t.toLand,trick:t.airborne?t.liveName():"",position:t.pos.toArray()}}skiClear(){const t=this.world?.terrain;if(!t)return 0;let e=1e9;const n=new L;this.skier.root.updateMatrixWorld(!0);for(const i of this.skier.skiNodes)for(const[s,o,a]of mr)n.set(s,o-this.skier.ankle,a).applyMatrix4(i.matrixWorld),e=Math.min(e,n.y-t.surface(n.x,n.z));return e}bases(){return this.world.view.update(this.player.pos.x,this.player.pos.z,64),M1(this.skier,this.world.view.group,this.player.pos)}seatHits(){const t=this.ride?.chair??this.glide?.chair;if(t===void 0)return null;const e=this.world.main;return b1(this.skier,e.frame(e.dist(t),t,new zt))}lastLanding=null;tracks(){return this.fx.audit()}places(){const t=this.world,e=(n,i)=>Math.round(t.terrain.altitude(t.terrain.height(n,i))*10)/10;return{lodges:Object.fromEntries(t.cfg.lodges.map(n=>[n.name,e(n.x,n.z)])),lifts:Object.fromEntries(t.lifts.lifts.filter(n=>n.name).map(n=>[n.name,{bottom:Math.round(t.terrain.altitude(n.bottom.y)),foot:[n.bottom.x,n.bottom.z],top:Math.round(t.terrain.altitude(n.top.y)),topAt:[n.top.x,n.top.z],towers:n.towers.length,mapped:n.towers.filter(i=>i.mapped).length,chair:n.chair,rise:Math.round((n.top.y-n.bottom.y)*10)/10}])),runs:[...new Set(t.terrain.tracks.map(n=>n.name).filter(Boolean))]}}speedKmh(){return this.player.speed*3.6}frame(t){const e=Math.max(.001,(t-this.last)/1e3);if(this.last=t,this.fps=dt(this.fps,1/e,1-Math.exp(-e*2.5)),this.adapt(e),!this.world||this.covered)return;const i=this.paused?0:Math.min(e,.2);if(this.paused){this.render(0);return}const s=Math.max(1,Math.ceil(i/eM-.2));for(let o=0;o<s;o++){const a=this.input.poll(this.player.airborne,this.menuOpen);this.input.c.menu||a.back?this.setMenuOpen(a.back?!1:!this.menuOpen):this.menuOpen&&this.hud.nav(a.dx,a.dy,a.ok),this.tick(i/s)}this.render(i)}tick(t){this.slow=dt(this.slow,this.slowOn?1:0,ue(this.slowOn?9:12,t)),this.step(this.menuOpen?0:t*dt(1,.32,this.slow),t)}step(t,e){const n=this.world,i=this.input.c,s=this.player;if(this.time+=t,Kt.uTime.value=this.time,i.camera&&(this.rig.view=(this.rig.view+1)%3),i.reset){this.teleport(this.spotNow);return}if((i.orbitX||i.orbitY)&&this.rig.orbit(-i.orbitX*e*2.6,i.orbitY*e*1.6),t>0)for(const a of n.lifts.lifts)a.update(t);this.rideCool-=t;const o=!!(this.ride||this.glide);if(this.ride)this.rideUpdate(t);else if(this.glide)this.glideUpdate(t);else if(t>0){i.board&&this.board();const a=n.main.bottom,l=Math.hypot(s.pos.x-a.x,s.pos.z-a.z);!this.ride&&this.rideCool<=0&&l<5&&s.mode==="ground"&&s.speed<9&&this.board()}if(t>0&&!o&&s.update(t,i),s.airborne){i.slowmo&&(this.slowOn?this.endSlow():this.startSlow(1e9));const a=s.airtime+s.toLand,l=Math.abs(s.flip)>1.9||Math.abs(s.spin)>1.5*Ue;!this.filming&&a>1.2&&s.toLand>.55&&(Math.abs(s.flip)>1.2||Math.abs(s.spin)>2.8||s.held>.2||a>1.5&&s.airtime>.2&&n.terrain.zoneAt(s.takeoff.x,s.takeoff.z)?.kind==="cliff")&&(this.filming=!0),!this.slowOn&&!this.autoUsed&&l&&a>1.4&&s.toLand>.6&&(this.autoUsed=!0,this.startSlow(1.9)),this.slowOn&&(this.autoSlow-=e,(this.autoSlow<=0||s.toLand<.1)&&this.endSlow()),this.hud.live(s.airtime>.25||this.demo?s.liveName():"")}else s.mode==="rail"?(this.hud.live(s.railStyle),this.hud.balance(s.balance),t>0&&Math.random()<.8&&this.sparks.emit(s.pos,s.vel,3)):this.slowOn&&this.endSlow();s.airborne||(this.filming=!1),(s.mode==="lift"||s.mode==="glide")&&this.hud.live(""),t>0&&(this.sparks.update(t),this.pose(Math.max(0,t-this.posed)),this.posed=0,this.fx.update(t,s,n.terrain,i.brake,this.skier.contacts)),!this.hinted&&this.time>1&&!this.ride&&!this.demo&&(this.hinted=!0,this.hud.note("A D beygja · Bil stökkva · W húka · S bremsa",6)),this.hud.update(e,{score:s.score,combo:s.combo,resort:n.cfg.short,alt:n.terrain.altitude(s.pos.y),kmh:this.speedKmh(),pad:this.input.gamepad}),this.audio.update({speed:this.ride?3:s.speed,ground:s.mode==="ground",edge:ie(Math.abs(s.edge)+Math.abs(s.slip)*.2),powder:s.powder,rail:s.mode==="rail",lift:!!this.ride,slow:this.slow,paused:this.menuOpen})}posed=0;pose(t){const e=this.player;e.rootPos(this.skier.root.position),this.skier.root.quaternion.copy(e.quat);const n=e.drive(this.input.c),i=this.ride,s=this.glide;let o=null,a=null,l=e.mode==="ground"||e.mode==="glide"?1:0;if(i?.phase==="seated"){const c=i.lift.length-i.lift.dist(i.chair);c<17&&(n.pose="ready"),o={grips:this.seat.grips,w:et(.8,1,this.seat.bar)},a={p:this.perch(this.seat.pos,this.seat.quat,Math.max(et(ar+3.2,ar+.9,c),et(.95,.25,i.t))),w:1},l=Math.max(1-et(.05,Ou*.8,i.t),et(ar+Qy,ar+.15,c)),n.rate=5}else if(i)n.pose=i.phase==="queue"&&e.speed>1?"stand":"wait",n.rate=6,l=1,i.phase==="match"&&(n.mix={pose:"ready",w:et(0,.3,i.t)},n.rate=14,a={p:this.perch(e.pos.clone().addScaledVector(il,$l),e.quat,1),w:et(0,tM,i.t)});else if(s){n.pose=s.gone<.55?"ready":"stand",n.mix={pose:"stand",w:et(0,.55,s.gone)},n.rate=12;const c=1-et(.6,1.3,s.gone);if(c>0){const h=new L(e.pos.x,e.pos.y-s.rise,e.pos.z).addScaledVector(il,$l+.06*et(0,.5,s.t));a={p:this.perch(h,e.quat,1),w:c}}}this.skier.update(t,n,{height:this.snowAt,sink:e.mode==="ground"?e.sink:0,w:l,reach:e.airborne&&!e.grab?et(.18,.05,e.toLand):0},o,a,e.mode==="ground"?e.shift:null),e.grip=this.skier.grip,e.holding=this.skier.holding}snowAt=(t,e)=>this.world.terrain.surface(t,e);perch(t,e,n){return t.clone().add(new L(0,dt(Bu[0],Hu[0],n),-dt(Bu[1],Hu[1],n)).applyQuaternion(e))}sight(){const t=this.world;this.render(0);const e=480,n=Math.max(1,Math.round(e/this.cam.aspect)),i=new pn(e,n),s=new Yn({color:16711935}),o=[];this.skier.root.traverse(g=>{g instanceof ve&&(o.push([g,g.material]),g.material=s)});const a=new Uint8Array(e*n*4),l=()=>(this.renderer.setRenderTarget(i),this.renderer.clear(),this.renderer.render(this.scene,this.cam),this.renderer.readRenderTargetPixels(i,0,0,e,n,a),a.slice()),c=g=>{let p=0;for(let y=0;y<g.length;y+=4)g[y]>220&&g[y+1]<40&&g[y+2]>220&&p++;return p},h=l(),u=[t.props.group,t.lifts.group];for(const g of u)g.visible=!1;const f=l(),d=this.scene.children.filter(g=>g.visible&&g!==this.skier.root&&!(g instanceof jo));for(const g of d)g.visible=!1;const m=l();for(const g of[...u,...d])g.visible=!0;for(const[g,p]of o)g.material=p;let v=0;for(let g=0;g<h.length;g+=4)Math.abs(h[g]-f[g])+Math.abs(h[g+1]-f[g+1])+Math.abs(h[g+2]-f[g+2])>24&&v++;return this.renderer.setRenderTarget(null),i.dispose(),s.dispose(),{visible:c(h)/Math.max(1,c(m)),share:c(m)/(e*n),furniture:v/(e*n)}}advance(t,e=60){const n=1/e;for(let i=0;i<t-1e-6&&!this.menuOpen;i+=n)this.input.poll(this.player.airborne,!1),this.tick(n),this.rig.update(n,this.player,this.shot())}shot(){const t=this.ride,e=this.glide;return{slow:this.slow,trick:this.filming&&this.player.airborne,riding:t?.phase==="seated"?{quat:this.seat.quat,end:t.lift.length-t.lift.dist(t.chair)}:null,queue:!!t&&t.phase!=="seated",board:t?t.phase==="queue"?et(11,4,t.lift.until(t.chair,In)):1:0,exit:e?1-et(.45,.95,e.at/(e.path.length*.5)):0}}render(t){if(!this.drawing)return;const e=this.world,n=this.player;this.rig.update(t,n,this.shot()),this.sky.follow(n.pos),Kt.uPeek.value.set(n.pos.x,n.pos.y+.85,n.pos.z,this.ride?.phase==="seated"||this.ride?.phase==="match"||this.glide&&this.glide.gone<2.5?0:1.05);const i=this.cam.position;e.view.update(i.x,i.z,1),e.lifts.update(0),e.props.view(i),this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse));for(const f of e.props.instances)f.cull(this.frustum,i,22);for(const f of e.lifts.instances)f.cull(this.frustum,i,22);const s=this.sky.preset.flood;let o=1e9,a=0,l=0;if(s>.5)for(const f of e.props.floods){const d=(f.x-n.pos.x)**2+(f.z-n.pos.z)**2;d<o&&(o=d,a=f.x,l=f.z)}const c=s>.5?et(75,20,Math.sqrt(o)):0,h=c*130+(s>.5?45:0);if(this.spot.intensity=dt(this.spot.intensity,h,ue(3,t)),this.spot.visible=s>.5,this.spot.visible){const f=new L(a-n.pos.x,0,l-n.pos.z),d=Math.min(16,f.length());f.normalize().multiplyScalar(d);const m=new L(n.pos.x+f.x,n.pos.y+13,n.pos.z+f.z);this.spot.position.distanceTo(m)>60?this.spot.position.copy(m):this.spot.position.lerp(m,ue(3,t)),this.spot.target.position.copy(n.pos).addScaledVector(n.fwd,3)}this.fx.cloud.mat.uniforms.uWarm.value=c*.5;const u=et(75,125,this.speedKmh())*(this.ride?0:1);this.renderer.info.reset(),this.post.render(Kt.uSunDir.value,u,this.slow,this.time,0)}adapt(t){if(this.fixedQuality||document.hidden)return;const e=Math.min(t,.1);this.lowT=this.fps<52?this.lowT+e:Math.max(0,this.lowT-e),this.highT=this.fps>57.5?this.highT+e:0;const n=this.level;this.lowT>1.4&&this.level<lr.length-1?(this.level++,this.raised&&(this.ceiling=this.level),this.raised=!1):this.highT>10&&this.level>this.ceiling&&(this.level--,this.raised=!0),this.level!==n&&(this.lowT=this.highT=0,lr[n][1]!==lr[this.level][1]&&this.post.setSamples(lr[this.level][1]),this.resize())}}const Ye=new sM(document.getElementById("app"));window.__SKI_APP__={setResort:r=>Ye.setResort(r),setLighting:r=>Ye.setLighting(r),teleport:r=>Ye.teleport(r),startChairlift:r=>Ye.startChairlift(r),triggerTrickDemo:r=>Ye.triggerTrickDemo(r),setCameraMode:r=>Ye.setCameraMode(r),setMenuOpen:r=>Ye.setMenuOpen(r),getState:()=>Ye.getState(),advance:(r,t)=>Ye.advance(r,t),bases:()=>Ye.bases(),seatHits:()=>Ye.seatHits(),tracks:()=>Ye.tracks(),timings:()=>Ye.timings(),sight:()=>Ye.sight(),setDraw:r=>{Ye.drawing=r},places:()=>Ye.places(),setPaused:r=>{Ye.paused=r}};Ye.start();
