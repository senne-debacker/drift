(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mh="160",_1=0,Of=1,v1=2,Xm=1,x1=2,Li=3,dr=0,_n=1,Pi=2,cr=0,Ns=1,vu=2,Bf=3,kf=4,S1=5,Ir=100,E1=101,M1=102,zf=103,Gf=104,y1=200,A1=201,T1=202,b1=203,xu=204,Su=205,w1=206,R1=207,C1=208,L1=209,P1=210,D1=211,I1=212,U1=213,N1=214,F1=0,O1=1,B1=2,al=3,k1=4,z1=5,G1=6,H1=7,$m=0,V1=1,W1=2,ur=0,X1=1,$1=2,q1=3,j1=4,Y1=5,K1=6,qm=300,Gs=301,Hs=302,Eu=303,Mu=304,Wl=306,yu=1e3,Yn=1001,Au=1002,ln=1003,Hf=1004,Ac=1005,Dn=1006,Z1=1007,Oa=1008,hr=1009,J1=1010,Q1=1011,gh=1012,jm=1013,ar=1014,or=1015,Ba=1016,Ym=1017,Km=1018,Or=1020,ev=1021,Kn=1023,tv=1024,nv=1025,Br=1026,Vs=1027,iv=1028,Zm=1029,rv=1030,Jm=1031,Qm=1033,Tc=33776,bc=33777,wc=33778,Rc=33779,Vf=35840,Wf=35841,Xf=35842,$f=35843,e0=36196,qf=37492,jf=37496,Yf=37808,Kf=37809,Zf=37810,Jf=37811,Qf=37812,ed=37813,td=37814,nd=37815,id=37816,rd=37817,sd=37818,ad=37819,od=37820,ld=37821,Cc=36492,cd=36494,ud=36495,sv=36283,hd=36284,fd=36285,dd=36286,t0=3e3,kr=3001,av=3200,ov=3201,lv=0,cv=1,Nn="",Yt="srgb",Vi="srgb-linear",_h="display-p3",Xl="display-p3-linear",ol="linear",mt="srgb",ll="rec709",cl="p3",as=7680,pd=519,uv=512,hv=513,fv=514,n0=515,dv=516,pv=517,mv=518,gv=519,Tu=35044,md="300 es",bu=1035,Fi=2e3,ul=2001;class ta{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gd=1234567;const Pa=Math.PI/180,ka=180/Math.PI;function Gi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[t&255]+Jt[t>>8&255]+Jt[t>>16&255]+Jt[t>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function cn(t,e,n){return Math.max(e,Math.min(n,t))}function vh(t,e){return(t%e+e)%e}function _v(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function vv(t,e,n){return t!==e?(n-t)/(e-t):0}function Da(t,e,n){return(1-n)*t+n*e}function xv(t,e,n,i){return Da(t,e,1-Math.exp(-n*i))}function Sv(t,e=1){return e-Math.abs(vh(t,e*2)-e)}function Ev(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Mv(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function yv(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Av(t,e){return t+Math.random()*(e-t)}function Tv(t){return t*(.5-Math.random())}function bv(t){t!==void 0&&(gd=t);let e=gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wv(t){return t*Pa}function Rv(t){return t*ka}function wu(t){return(t&t-1)===0&&t!==0}function Cv(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function hl(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Lv(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),u=s((e+i)/2),c=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":t.set(o*c,l*h,l*f,o*u);break;case"YZY":t.set(l*f,o*c,l*h,o*u);break;case"ZXZ":t.set(l*h,l*f,o*c,o*u);break;case"XZX":t.set(o*c,l*g,l*p,o*u);break;case"YXY":t.set(l*p,o*c,l*g,o*u);break;case"ZYZ":t.set(l*g,l*p,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function lt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const _d={DEG2RAD:Pa,RAD2DEG:ka,generateUUID:Gi,clamp:cn,euclideanModulo:vh,mapLinear:_v,inverseLerp:vv,lerp:Da,damp:xv,pingpong:Sv,smoothstep:Ev,smootherstep:Mv,randInt:yv,randFloat:Av,randFloatSpread:Tv,seededRandom:bv,degToRad:wv,radToDeg:Rv,isPowerOfTwo:wu,ceilPowerOfTwo:Cv,floorPowerOfTwo:hl,setQuaternionFromProperEuler:Lv,normalize:lt,denormalize:oi};class $e{constructor(e=0,n=0){$e.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,n,i,r,s,a,o,l,u){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],g=i[8],_=r[0],m=r[3],d=r[6],S=r[1],v=r[4],M=r[7],C=r[2],w=r[5],b=r[8];return s[0]=a*_+o*S+l*C,s[3]=a*m+o*v+l*w,s[6]=a*d+o*M+l*b,s[1]=u*_+c*S+h*C,s[4]=u*m+c*v+h*w,s[7]=u*d+c*M+h*b,s[2]=f*_+p*S+g*C,s[5]=f*m+p*v+g*w,s[8]=f*d+p*M+g*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return n*a*c-n*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*a-o*u,f=o*l-c*s,p=u*s-a*l,g=n*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*u-c*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(c*n-r*l)*_,e[5]=(r*s-o*n)*_,e[6]=p*_,e[7]=(i*l-u*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Lc.makeScale(e,n)),this}rotate(e){return this.premultiply(Lc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Lc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lc=new Ye;function i0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function fl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Pv(){const t=fl("canvas");return t.style.display="block",t}const vd={};function Ia(t){t in vd||(vd[t]=!0,console.warn(t))}const xd=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sd=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ho={[Vi]:{transfer:ol,primaries:ll,toReference:t=>t,fromReference:t=>t},[Yt]:{transfer:mt,primaries:ll,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Xl]:{transfer:ol,primaries:cl,toReference:t=>t.applyMatrix3(Sd),fromReference:t=>t.applyMatrix3(xd)},[_h]:{transfer:mt,primaries:cl,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Sd),fromReference:t=>t.applyMatrix3(xd).convertLinearToSRGB()}},Dv=new Set([Vi,Xl]),ct={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Dv.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=ho[e].toReference,r=ho[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ho[t].primaries},getTransfer:function(t){return t===Nn?ol:ho[t].transfer}};function Fs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Pc(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let os;class r0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=fl("canvas")),os.width=e.width,os.height=e.height;const i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=os}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=fl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fs(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Fs(n[i]/255)*255):n[i]=Fs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Iv=0;class s0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Gi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dc(r[a].image)):s.push(Dc(r[a]))}else s=Dc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Dc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?r0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uv=0;class vn extends ta{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=Yn,r=Yn,s=Dn,a=Oa,o=Kn,l=hr,u=vn.DEFAULT_ANISOTROPY,c=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Gi(),this.name="",this.source=new s0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===kr?Yt:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yu:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Au:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yu:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Au:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Yt?kr:t0}set encoding(e){Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===kr?Yt:Nn}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=qm;vn.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,n=0,i=0,r=1){bt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(u+1)/2,M=(p+1)/2,C=(d+1)/2,w=(c+f)/4,b=(h+_)/4,I=(g+m)/4;return v>M&&v>C?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=b/i):M>C?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=I/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=b/s,r=I/s),this.set(i,r,s,n),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nv extends ta{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new bt(0,0,e,n),this.scissorTest=!1,this.viewport=new bt(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(Ia("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===kr?Yt:Nn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new vn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new s0(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $r extends Nv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class a0 extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fv extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ya{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3];const f=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h;return}if(o===1){e[n+0]=f,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(h!==_||l!==f||u!==p||c!==g){let m=1-o;const d=l*f+u*p+c*g+h*_,S=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const C=Math.sqrt(v),w=Math.atan2(C,d*S);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}const M=o*S;if(l=l*m+f*M,u=u*m+p*M,c=c*m+g*M,h=h*m+_*M,m===1-o){const C=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=C,u*=C,c*=C,h*=C}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[n]=o*g+c*h+l*p-u*f,e[n+1]=l*g+c*f+u*h-o*p,e[n+2]=u*g+c*p+o*f-l*h,e[n+3]=c*g-o*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),h=o(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"YXZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"ZXY":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"ZYX":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"YZX":this._x=f*c*h+u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h-f*p*g;break;case"XZY":this._x=f*c*h-u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],h=n[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,o),h=Math.sin((1-n)*c)/u,f=Math.sin(n*c)/u;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,n=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ed.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*u+a*h-o*c,this.y=i+l*c+o*u-s*h,this.z=r+l*h+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ic=new N,Ed=new Ya;class Ka{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(s,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),po.subVectors(this.max,da),ls.subVectors(e.a,da),cs.subVectors(e.b,da),us.subVectors(e.c,da),Zi.subVectors(cs,ls),Ji.subVectors(us,cs),Ar.subVectors(ls,us);let n=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Ar.z,Ar.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Ar.z,0,-Ar.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Ar.y,Ar.x,0];return!Uc(n,ls,cs,us,po)||(n=[1,0,0,0,1,0,0,0,1],!Uc(n,ls,cs,us,po))?!1:(mo.crossVectors(Zi,Ji),n=[mo.x,mo.y,mo.z],Uc(n,ls,cs,us,po))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,fo=new Ka,ls=new N,cs=new N,us=new N,Zi=new N,Ji=new N,Ar=new N,da=new N,po=new N,mo=new N,Tr=new N;function Uc(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Tr.fromArray(t,s);const o=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=e.dot(Tr),u=n.dot(Tr),c=i.dot(Tr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const Ov=new Ka,pa=new N,Nc=new N;class $l{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Ov.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const n=pa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Nc)),this.expandByPoint(pa.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ai=new N,Fc=new N,go=new N,Qi=new N,Oc=new N,_o=new N,Bc=new N;class o0{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ai.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,n),Ai.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Fc.copy(e).add(n).multiplyScalar(.5),go.copy(n).sub(e).normalize(),Qi.copy(this.origin).sub(Fc);const s=e.distanceTo(n)*.5,a=-this.direction.dot(go),o=Qi.dot(this.direction),l=-Qi.dot(go),u=Qi.lengthSq(),c=Math.abs(1-a*a);let h,f,p,g;if(c>0)if(h=a*l-o,f=a*o-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const _=1/c;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+u}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Fc).addScaledVector(go,f),p}intersectSphere(e,n){Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,n,i,r,s){Oc.subVectors(n,e),_o.subVectors(i,e),Bc.crossVectors(Oc,_o);let a=this.direction.dot(Bc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);const l=o*this.direction.dot(_o.crossVectors(Qi,_o));if(l<0)return null;const u=o*this.direction.dot(Oc.cross(Qi));if(u<0||l+u>a)return null;const c=-o*Qi.dot(Bc);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,n,i,r,s,a,o,l,u,c,h,f,p,g,_,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,c,h,f,p,g,_,m)}set(e,n,i,r,s,a,o,l,u,c,h,f,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*c,p=a*h,g=o*c,_=o*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=p+g*u,n[5]=f-_*u,n[9]=-o*l,n[2]=_-f*u,n[6]=g+p*u,n[10]=a*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,g=u*c,_=u*h;n[0]=f+_*o,n[4]=g*o-p,n[8]=a*u,n[1]=a*h,n[5]=a*c,n[9]=-o,n[2]=p*o-g,n[6]=_+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,g=u*c,_=u*h;n[0]=f-_*o,n[4]=-a*h,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*c,n[9]=_-f*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*c,p=a*h,g=o*c,_=o*h;n[0]=l*c,n[4]=g*u-p,n[8]=f*u+_,n[1]=l*h,n[5]=_*u+f,n[9]=p*u-g,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*u,g=o*l,_=o*u;n[0]=l*c,n[4]=_-f*h,n[8]=g*h+p,n[1]=h,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=p*h+g,n[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,p=a*u,g=o*l,_=o*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=f*h+_,n[5]=a*c,n[9]=p*h-g,n[2]=g*h-p,n[6]=o*c,n[10]=_*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bv,e,kv)}lookAt(e,n,i){const r=this.elements;return En.subVectors(e,n),En.lengthSq()===0&&(En.z=1),En.normalize(),er.crossVectors(i,En),er.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),er.crossVectors(i,En)),er.normalize(),vo.crossVectors(En,er),r[0]=er.x,r[4]=vo.x,r[8]=En.x,r[1]=er.y,r[5]=vo.y,r[9]=En.y,r[2]=er.z,r[6]=vo.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],S=i[3],v=i[7],M=i[11],C=i[15],w=r[0],b=r[4],I=r[8],x=r[12],A=r[1],D=r[5],V=r[9],Y=r[13],L=r[2],R=r[6],F=r[10],X=r[14],W=r[3],$=r[7],q=r[11],J=r[15];return s[0]=a*w+o*A+l*L+u*W,s[4]=a*b+o*D+l*R+u*$,s[8]=a*I+o*V+l*F+u*q,s[12]=a*x+o*Y+l*X+u*J,s[1]=c*w+h*A+f*L+p*W,s[5]=c*b+h*D+f*R+p*$,s[9]=c*I+h*V+f*F+p*q,s[13]=c*x+h*Y+f*X+p*J,s[2]=g*w+_*A+m*L+d*W,s[6]=g*b+_*D+m*R+d*$,s[10]=g*I+_*V+m*F+d*q,s[14]=g*x+_*Y+m*X+d*J,s[3]=S*w+v*A+M*L+C*W,s[7]=S*b+v*D+M*R+C*$,s[11]=S*I+v*V+M*F+C*q,s[15]=S*x+v*Y+M*X+C*J,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*u*h-s*o*f+i*u*f+r*o*p-i*l*p)+_*(+n*l*p-n*u*f+s*a*f-r*a*p+r*u*c-s*l*c)+m*(+n*u*h-n*o*p-s*a*h+i*a*p+s*o*c-i*u*c)+d*(-r*o*c-n*l*h+n*o*f+r*a*h-i*a*f+i*l*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],S=h*m*u-_*f*u+_*l*p-o*m*p-h*l*d+o*f*d,v=g*f*u-c*m*u-g*l*p+a*m*p+c*l*d-a*f*d,M=c*_*u-g*h*u+g*o*p-a*_*p-c*o*d+a*h*d,C=g*h*l-c*_*l-g*o*f+a*_*f+c*o*m-a*h*m,w=n*S+i*v+r*M+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=S*b,e[1]=(_*f*s-h*m*s-_*r*p+i*m*p+h*r*d-i*f*d)*b,e[2]=(o*m*s-_*l*s+_*r*u-i*m*u-o*r*d+i*l*d)*b,e[3]=(h*l*s-o*f*s-h*r*u+i*f*u+o*r*p-i*l*p)*b,e[4]=v*b,e[5]=(c*m*s-g*f*s+g*r*p-n*m*p-c*r*d+n*f*d)*b,e[6]=(g*l*s-a*m*s-g*r*u+n*m*u+a*r*d-n*l*d)*b,e[7]=(a*f*s-c*l*s+c*r*u-n*f*u-a*r*p+n*l*p)*b,e[8]=M*b,e[9]=(g*h*s-c*_*s-g*i*p+n*_*p+c*i*d-n*h*d)*b,e[10]=(a*_*s-g*o*s+g*i*u-n*_*u-a*i*d+n*o*d)*b,e[11]=(c*o*s-a*h*s-c*i*u+n*h*u+a*i*p-n*o*p)*b,e[12]=C*b,e[13]=(c*_*r-g*h*r+g*i*f-n*_*f-c*i*m+n*h*m)*b,e[14]=(g*o*r-a*_*r-g*i*l+n*_*l+a*i*m-n*o*m)*b,e[15]=(a*h*r-c*o*r+c*i*l-n*h*l-a*i*f+n*o*f)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,c=a+a,h=o+o,f=s*u,p=s*c,g=s*h,_=a*c,m=a*h,d=o*h,S=l*u,v=l*c,M=l*h,C=i.x,w=i.y,b=i.z;return r[0]=(1-(_+d))*C,r[1]=(p+M)*C,r[2]=(g-v)*C,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(f+d))*w,r[6]=(m+S)*w,r[7]=0,r[8]=(g+v)*b,r[9]=(m-S)*b,r[10]=(1-(f+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=hs.set(r[0],r[1],r[2]).length();const a=hs.set(r[4],r[5],r[6]).length(),o=hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$n.copy(this);const u=1/s,c=1/a,h=1/o;return $n.elements[0]*=u,$n.elements[1]*=u,$n.elements[2]*=u,$n.elements[4]*=c,$n.elements[5]*=c,$n.elements[6]*=c,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,n.setFromRotationMatrix($n),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Fi){const l=this.elements,u=2*s/(n-e),c=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r);let p,g;if(o===Fi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ul)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Fi){const l=this.elements,u=1/(n-e),c=1/(i-r),h=1/(a-s),f=(n+e)*u,p=(i+r)*c;let g,_;if(o===Fi)g=(a+s)*h,_=-2*h;else if(o===ul)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const hs=new N,$n=new jt,Bv=new N(0,0,0),kv=new N(1,1,1),er=new N,vo=new N,En=new N,Md=new jt,yd=new Ya;class ql{constructor(e=0,n=0,i=0,r=ql.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ql.DEFAULT_ORDER="XYZ";class xh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zv=0;const Ad=new N,fs=new Ya,Ti=new jt,xo=new N,ma=new N,Gv=new N,Hv=new Ya,Td=new N(1,0,0),bd=new N(0,1,0),wd=new N(0,0,1),Vv={type:"added"},Wv={type:"removed"};class xn extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new N,n=new ql,i=new Ya,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ye}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return fs.setFromAxisAngle(e,n),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,n){return fs.setFromAxisAngle(e,n),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,n){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?xo.copy(e):xo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ma,xo,this.up):Ti.lookAt(xo,ma,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(Ti),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Wv)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Gv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}xn.DEFAULT_UP=new N(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new N,bi=new N,kc=new N,wi=new N,ds=new N,ps=new N,Rd=new N,zc=new N,Gc=new N,Hc=new N;let So=!1;class In{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),qn.subVectors(e,n),r.cross(qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){qn.subVectors(r,n),bi.subVectors(i,n),kc.subVectors(e,n);const a=qn.dot(qn),o=qn.dot(bi),l=qn.dot(kc),u=bi.dot(bi),c=bi.dot(kc),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-o*c)*f,g=(a*c-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(e,n,i,r,s,a,o,l){return So===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),So=!0),this.getInterpolation(e,n,i,r,s,a,o,l)}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static isFrontFacing(e,n,i,r){return qn.subVectors(i,n),bi.subVectors(e,n),qn.cross(bi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return In.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return So===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),So=!0),In.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return In.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ds.subVectors(r,i),ps.subVectors(s,i),zc.subVectors(e,i);const l=ds.dot(zc),u=ps.dot(zc);if(l<=0&&u<=0)return n.copy(i);Gc.subVectors(e,r);const c=ds.dot(Gc),h=ps.dot(Gc);if(c>=0&&h<=c)return n.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),n.copy(i).addScaledVector(ds,a);Hc.subVectors(e,s);const p=ds.dot(Hc),g=ps.dot(Hc);if(g>=0&&p<=g)return n.copy(s);const _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return o=u/(u-g),n.copy(i).addScaledVector(ps,o);const m=c*g-p*h;if(m<=0&&h-c>=0&&p-g>=0)return Rd.subVectors(s,r),o=(h-c)/(h-c+(p-g)),n.copy(r).addScaledVector(Rd,o);const d=1/(m+_+f);return a=_*d,o=f*d,n.copy(i).addScaledVector(ds,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Vc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class at{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=vh(e,1),n=cn(n,0,1),i=cn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Vc(a,s,e+1/3),this.g=Vc(a,s,e),this.b=Vc(a,s,e-1/3)}return ct.toWorkingColorSpace(this,r),this}setStyle(e,n=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yt){const i=l0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=Pc(e.r),this.g=Pc(e.g),this.b=Pc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return ct.fromWorkingColorSpace(Qt.copy(this),e),Math.round(cn(Qt.r*255,0,255))*65536+Math.round(cn(Qt.g*255,0,255))*256+Math.round(cn(Qt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.fromWorkingColorSpace(Qt.copy(this),n);const i=Qt.r,r=Qt.g,s=Qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=c<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=ct.workingColorSpace){return ct.fromWorkingColorSpace(Qt.copy(this),n),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Yt){ct.fromWorkingColorSpace(Qt.copy(this),e);const n=Qt.r,i=Qt.g,r=Qt.b;return e!==Yt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+n,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(tr),e.getHSL(Eo);const i=Da(tr.h,Eo.h,n),r=Da(tr.s,Eo.s,n),s=Da(tr.l,Eo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new at;at.NAMES=l0;let Xv=0;class Za extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ns,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=Su,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(i.blending=this.blending),this.side!==dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xu&&(i.blendSrc=this.blendSrc),this.blendDst!==Su&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==al&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class c0 extends Za{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new N,Mo=new $e;class Zn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Tu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=or,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mo.fromBufferAttribute(this,n),Mo.applyMatrix3(e),this.setXY(n,Mo.x,Mo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix3(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix4(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyNormalMatrix(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.transformDirection(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=oi(n,this.array)),n}setX(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=oi(n,this.array)),n}setY(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=oi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=oi(n,this.array)),n}setW(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}}class u0 extends Zn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class h0 extends Zn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ui extends Zn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let $v=0;const Rn=new jt,Wc=new xn,ms=new N,Mn=new Ka,ga=new Ka,qt=new N;class $i extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?h0:u0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,n,i){return Rn.makeTranslation(e,n,i),this.applyMatrix4(Rn),this}scale(e,n,i){return Rn.makeScale(e,n,i),this.applyMatrix4(Rn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ui(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ka);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Mn.min,ga.min),Mn.expandByPoint(qt),qt.addVectors(Mn.max,ga.max),Mn.expandByPoint(qt)):(Mn.expandByPoint(ga.min),Mn.expandByPoint(ga.max))}Mn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)qt.fromBufferAttribute(o,u),l&&(ms.fromBufferAttribute(e,u),qt.add(ms)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,a=n.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,u=[],c=[];for(let A=0;A<o;A++)u[A]=new N,c[A]=new N;const h=new N,f=new N,p=new N,g=new $e,_=new $e,m=new $e,d=new N,S=new N;function v(A,D,V){h.fromArray(r,A*3),f.fromArray(r,D*3),p.fromArray(r,V*3),g.fromArray(a,A*2),_.fromArray(a,D*2),m.fromArray(a,V*2),f.sub(h),p.sub(h),_.sub(g),m.sub(g);const Y=1/(_.x*m.y-m.x*_.y);isFinite(Y)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(Y),S.copy(p).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(Y),u[A].add(d),u[D].add(d),u[V].add(d),c[A].add(S),c[D].add(S),c[V].add(S))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let A=0,D=M.length;A<D;++A){const V=M[A],Y=V.start,L=V.count;for(let R=Y,F=Y+L;R<F;R+=3)v(i[R+0],i[R+1],i[R+2])}const C=new N,w=new N,b=new N,I=new N;function x(A){b.fromArray(s,A*3),I.copy(b);const D=u[A];C.copy(D),C.sub(b.multiplyScalar(b.dot(D))).normalize(),w.crossVectors(I,D);const Y=w.dot(c[A])<0?-1:1;l[A*4]=C.x,l[A*4+1]=C.y,l[A*4+2]=C.z,l[A*4+3]=Y}for(let A=0,D=M.length;A<D;++A){const V=M[A],Y=V.start,L=V.count;for(let R=Y,F=Y+L;R<F;R+=3)x(i[R+0]),x(i[R+1]),x(i[R+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,a=new N,o=new N,l=new N,u=new N,c=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,m),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)qt.fromBufferAttribute(e,n),qt.normalize(),e.setXYZ(n,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,h=o.normalized,f=new u.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let d=0;d<c;d++)f[g++]=u[p++]}return new Zn(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $i,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cd=new jt,br=new o0,yo=new $l,Ld=new N,gs=new N,_s=new N,vs=new N,Xc=new N,Ao=new N,To=new $e,bo=new $e,wo=new $e,Pd=new N,Dd=new N,Id=new N,Ro=new N,Co=new N;class Oi extends xn{constructor(e=new $i,n=new c0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ao.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],h=s[l];c!==0&&(Xc.fromBufferAttribute(h,e),a?Ao.addScaledVector(Xc,c):Ao.addScaledVector(Xc.sub(n),c))}n.add(Ao)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(s),br.copy(e.ray).recast(e.near),!(yo.containsPoint(br.origin)===!1&&(br.intersectSphere(yo,Ld)===null||br.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Cd.copy(s).invert(),br.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,C=v;M<C;M+=3){const w=o.getX(M),b=o.getX(M+1),I=o.getX(M+2);r=Lo(this,d,e,i,u,c,h,w,b,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const S=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);r=Lo(this,a,e,i,u,c,h,S,v,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,C=v;M<C;M+=3){const w=M,b=M+1,I=M+2;r=Lo(this,d,e,i,u,c,h,w,b,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const S=m,v=m+1,M=m+2;r=Lo(this,a,e,i,u,c,h,S,v,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function qv(t,e,n,i,r,s,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===dr,o),l===null)return null;Co.copy(o),Co.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Co);return u<n.near||u>n.far?null:{distance:u,point:Co.clone(),object:t}}function Lo(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,gs),t.getVertexPosition(l,_s),t.getVertexPosition(u,vs);const c=qv(t,e,n,i,gs,_s,vs,Ro);if(c){r&&(To.fromBufferAttribute(r,o),bo.fromBufferAttribute(r,l),wo.fromBufferAttribute(r,u),c.uv=In.getInterpolation(Ro,gs,_s,vs,To,bo,wo,new $e)),s&&(To.fromBufferAttribute(s,o),bo.fromBufferAttribute(s,l),wo.fromBufferAttribute(s,u),c.uv1=In.getInterpolation(Ro,gs,_s,vs,To,bo,wo,new $e),c.uv2=c.uv1),a&&(Pd.fromBufferAttribute(a,o),Dd.fromBufferAttribute(a,l),Id.fromBufferAttribute(a,u),c.normal=In.getInterpolation(Ro,gs,_s,vs,Pd,Dd,Id,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:l,c:u,normal:new N,materialIndex:0};In.getNormal(gs,_s,vs,h.normal),c.face=h}return c}class Ja extends $i{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ui(u,3)),this.setAttribute("normal",new ui(c,3)),this.setAttribute("uv",new ui(h,2));function g(_,m,d,S,v,M,C,w,b,I,x){const A=M/b,D=C/I,V=M/2,Y=C/2,L=w/2,R=b+1,F=I+1;let X=0,W=0;const $=new N;for(let q=0;q<F;q++){const J=q*D-Y;for(let te=0;te<R;te++){const H=te*A-V;$[_]=H*S,$[m]=J*v,$[d]=L,u.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[d]=w>0?1:-1,c.push($.x,$.y,$.z),h.push(te/b),h.push(1-q/I),X+=1}}for(let q=0;q<I;q++)for(let J=0;J<b;J++){const te=f+J+R*q,H=f+J+R*(q+1),j=f+(J+1)+R*(q+1),se=f+(J+1)+R*q;l.push(te,H,se),l.push(H,j,se),W+=6}o.addGroup(p,W,x),p+=W,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function on(t){const e={};for(let n=0;n<t.length;n++){const i=Ws(t[n]);for(const r in i)e[r]=i[r]}return e}function jv(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function f0(t){return t.getRenderTarget()===null?t.outputColorSpace:ct.workingColorSpace}const Yv={clone:Ws,merge:on};var Kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pr extends Za{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kv,this.fragmentShader=Zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class d0 extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Fi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Un extends d0{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const xs=-90,Ss=1;class Jv extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(xs,Ss,e,n);r.layers=this.layers,this.add(r);const s=new Un(xs,Ss,e,n);s.layers=this.layers,this.add(s);const a=new Un(xs,Ss,e,n);a.layers=this.layers,this.add(a);const o=new Un(xs,Ss,e,n);o.layers=this.layers,this.add(o);const l=new Un(xs,Ss,e,n);l.layers=this.layers,this.add(l);const u=new Un(xs,Ss,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(n,c),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class p0 extends vn{constructor(e,n,i,r,s,a,o,l,u,c){e=e!==void 0?e:[],n=n!==void 0?n:Gs,super(e,n,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qv extends $r{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Ia("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===kr?Yt:Nn),this.texture=new p0(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Dn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ja(5,5,5),s=new pr({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:cr});s.uniforms.tEquirect.value=n;const a=new Oi(r,s),o=n.minFilter;return n.minFilter===Oa&&(n.minFilter=Dn),new Jv(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const $c=new N,e2=new N,t2=new Ye;class Lr{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=$c.subVectors(i,n).cross(e2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta($c),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||t2.getNormalMatrix(e),r=this.coplanarPoint($c).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wr=new $l,Po=new N;class m0{constructor(e=new Lr,n=new Lr,i=new Lr,r=new Lr,s=new Lr,a=new Lr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Fi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],c=r[5],h=r[6],f=r[7],p=r[8],g=r[9],_=r[10],m=r[11],d=r[12],S=r[13],v=r[14],M=r[15];if(i[0].setComponents(l-s,f-u,m-p,M-d).normalize(),i[1].setComponents(l+s,f+u,m+p,M+d).normalize(),i[2].setComponents(l+a,f+c,m+g,M+S).normalize(),i[3].setComponents(l-a,f-c,m-g,M-S).normalize(),i[4].setComponents(l-o,f-h,m-_,M-v).normalize(),n===Fi)i[5].setComponents(l+o,f+h,m+_,M+v).normalize();else if(n===ul)i[5].setComponents(o,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Po.x=r.normal.x>0?e.max.x:e.min.x,Po.y=r.normal.y>0?e.max.y:e.min.y,Po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function g0(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function n2(t,e){const n=e.isWebGL2,i=new WeakMap;function r(u,c){const h=u.array,f=u.usage,p=h.byteLength,g=t.createBuffer();t.bindBuffer(c,g),t.bufferData(c,h,f),u.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(h instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:p}}function s(u,c,h){const f=c.array,p=c._updateRange,g=c.updateRanges;if(t.bindBuffer(h,u),p.count===-1&&g.length===0&&t.bufferSubData(h,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){const d=g[_];n?t.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):t.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}c.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):t.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const c=i.get(u);c&&(t.deleteBuffer(c.buffer),i.delete(u))}function l(u,c){if(u.isGLBufferAttribute){const f=i.get(u);(!f||f.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const h=i.get(u);if(h===void 0)i.set(u,r(u,c));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,u,c),h.version=u.version}}return{get:a,remove:o,update:l}}class Sh extends $i{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,h=e/o,f=n/l,p=[],g=[],_=[],m=[];for(let d=0;d<c;d++){const S=d*f-a;for(let v=0;v<u;v++){const M=v*h-s;g.push(M,-S,0),_.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){const v=S+u*d,M=S+u*(d+1),C=S+1+u*(d+1),w=S+1+u*d;p.push(v,M,w),p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new ui(g,3)),this.setAttribute("normal",new ui(_,3)),this.setAttribute("uv",new ui(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sh(e.width,e.height,e.widthSegments,e.heightSegments)}}var i2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r2=`#ifdef USE_ALPHAHASH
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
#endif`,s2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,l2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c2=`#ifdef USE_AOMAP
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
#endif`,u2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h2=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,f2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,d2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g2=`#ifdef USE_IRIDESCENCE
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
#endif`,_2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,T2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,b2=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,w2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R2=`vec3 transformedNormal = objectNormal;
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
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I2="gl_FragColor = linearToOutputTexel( gl_FragColor );",U2=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,N2=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,F2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,B2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W2=`#ifdef USE_GRADIENTMAP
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
}`,X2=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y2=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,K2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t3=`PhysicalMaterial material;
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
#endif`,n3=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,i3=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,r3=`#if defined( RE_IndirectDiffuse )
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
#endif`,s3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a3=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o3=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l3=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,c3=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,u3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d3=`#if defined( USE_POINTS_UV )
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
#endif`,p3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g3=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,v3=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,x3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,S3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T3=`#ifdef USE_NORMALMAP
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
#endif`,b3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,D3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,k3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V3=`#ifdef USE_SKINNING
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
#endif`,W3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X3=`#ifdef USE_SKINNING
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
#endif`,$3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y3=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,K3=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z3=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,ux=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ax=`#define PHONG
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
}`,Tx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Ix=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Nx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ge={alphahash_fragment:i2,alphahash_pars_fragment:r2,alphamap_fragment:s2,alphamap_pars_fragment:a2,alphatest_fragment:o2,alphatest_pars_fragment:l2,aomap_fragment:c2,aomap_pars_fragment:u2,batching_pars_vertex:h2,batching_vertex:f2,begin_vertex:d2,beginnormal_vertex:p2,bsdfs:m2,iridescence_fragment:g2,bumpmap_pars_fragment:_2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:x2,clipping_planes_pars_vertex:S2,clipping_planes_vertex:E2,color_fragment:M2,color_pars_fragment:y2,color_pars_vertex:A2,color_vertex:T2,common:b2,cube_uv_reflection_fragment:w2,defaultnormal_vertex:R2,displacementmap_pars_vertex:C2,displacementmap_vertex:L2,emissivemap_fragment:P2,emissivemap_pars_fragment:D2,colorspace_fragment:I2,colorspace_pars_fragment:U2,envmap_fragment:N2,envmap_common_pars_fragment:F2,envmap_pars_fragment:O2,envmap_pars_vertex:B2,envmap_physical_pars_fragment:K2,envmap_vertex:k2,fog_vertex:z2,fog_pars_vertex:G2,fog_fragment:H2,fog_pars_fragment:V2,gradientmap_pars_fragment:W2,lightmap_fragment:X2,lightmap_pars_fragment:$2,lights_lambert_fragment:q2,lights_lambert_pars_fragment:j2,lights_pars_begin:Y2,lights_toon_fragment:Z2,lights_toon_pars_fragment:J2,lights_phong_fragment:Q2,lights_phong_pars_fragment:e3,lights_physical_fragment:t3,lights_physical_pars_fragment:n3,lights_fragment_begin:i3,lights_fragment_maps:r3,lights_fragment_end:s3,logdepthbuf_fragment:a3,logdepthbuf_pars_fragment:o3,logdepthbuf_pars_vertex:l3,logdepthbuf_vertex:c3,map_fragment:u3,map_pars_fragment:h3,map_particle_fragment:f3,map_particle_pars_fragment:d3,metalnessmap_fragment:p3,metalnessmap_pars_fragment:m3,morphcolor_vertex:g3,morphnormal_vertex:_3,morphtarget_pars_vertex:v3,morphtarget_vertex:x3,normal_fragment_begin:S3,normal_fragment_maps:E3,normal_pars_fragment:M3,normal_pars_vertex:y3,normal_vertex:A3,normalmap_pars_fragment:T3,clearcoat_normal_fragment_begin:b3,clearcoat_normal_fragment_maps:w3,clearcoat_pars_fragment:R3,iridescence_pars_fragment:C3,opaque_fragment:L3,packing:P3,premultiplied_alpha_fragment:D3,project_vertex:I3,dithering_fragment:U3,dithering_pars_fragment:N3,roughnessmap_fragment:F3,roughnessmap_pars_fragment:O3,shadowmap_pars_fragment:B3,shadowmap_pars_vertex:k3,shadowmap_vertex:z3,shadowmask_pars_fragment:G3,skinbase_vertex:H3,skinning_pars_vertex:V3,skinning_vertex:W3,skinnormal_vertex:X3,specularmap_fragment:$3,specularmap_pars_fragment:q3,tonemapping_fragment:j3,tonemapping_pars_fragment:Y3,transmission_fragment:K3,transmission_pars_fragment:Z3,uv_pars_fragment:J3,uv_pars_vertex:Q3,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:rx,backgroundCube_frag:sx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:ux,distanceRGBA_frag:hx,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:vx,meshlambert_frag:xx,meshmatcap_vert:Sx,meshmatcap_frag:Ex,meshnormal_vert:Mx,meshnormal_frag:yx,meshphong_vert:Ax,meshphong_frag:Tx,meshphysical_vert:bx,meshphysical_frag:wx,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Lx,points_frag:Px,shadow_vert:Dx,shadow_frag:Ix,sprite_vert:Ux,sprite_frag:Nx},re={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ai={basic:{uniforms:on([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:on([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new at(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:on([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:on([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:on([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new at(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:on([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:on([re.points,re.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:on([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:on([re.common,re.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:on([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:on([re.sprite,re.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:on([re.common,re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:on([re.lights,re.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ai.physical={uniforms:on([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Do={r:0,b:0,g:0};function Fx(t,e,n,i,r,s,a){const o=new at(0);let l=s===!0?0:1,u,c,h=null,f=0,p=null;function g(m,d){let S=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?n:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),S=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||S)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Wl)?(c===void 0&&(c=new Oi(new Ja(1,1,1),new pr({name:"BackgroundCubeMaterial",uniforms:Ws(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,(h!==v||f!==v.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new Oi(new Sh(2,2),new pr({name:"BackgroundMaterial",uniforms:Ws(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,p=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null))}function _(m,d){m.getRGB(Do,f0(t)),i.buffers.color.setClear(Do.r,Do.g,Do.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function Ox(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=m(null);let u=l,c=!1;function h(L,R,F,X,W){let $=!1;if(a){const q=_(X,F,R);u!==q&&(u=q,p(u.object)),$=d(L,X,F,W),$&&S(L,X,F,W)}else{const q=R.wireframe===!0;(u.geometry!==X.id||u.program!==F.id||u.wireframe!==q)&&(u.geometry=X.id,u.program=F.id,u.wireframe=q,$=!0)}W!==null&&n.update(W,t.ELEMENT_ARRAY_BUFFER),($||c)&&(c=!1,I(L,R,F,X),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function f(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(L){return i.isWebGL2?t.bindVertexArray(L):s.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?t.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function _(L,R,F){const X=F.wireframe===!0;let W=o[L.id];W===void 0&&(W={},o[L.id]=W);let $=W[R.id];$===void 0&&($={},W[R.id]=$);let q=$[X];return q===void 0&&(q=m(f()),$[X]=q),q}function m(L){const R=[],F=[],X=[];for(let W=0;W<r;W++)R[W]=0,F[W]=0,X[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:X,object:L,attributes:{},index:null}}function d(L,R,F,X){const W=u.attributes,$=R.attributes;let q=0;const J=F.getAttributes();for(const te in J)if(J[te].location>=0){const j=W[te];let se=$[te];if(se===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),j===void 0||j.attribute!==se||se&&j.data!==se.data)return!0;q++}return u.attributesNum!==q||u.index!==X}function S(L,R,F,X){const W={},$=R.attributes;let q=0;const J=F.getAttributes();for(const te in J)if(J[te].location>=0){let j=$[te];j===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));const se={};se.attribute=j,j&&j.data&&(se.data=j.data),W[te]=se,q++}u.attributes=W,u.attributesNum=q,u.index=X}function v(){const L=u.newAttributes;for(let R=0,F=L.length;R<F;R++)L[R]=0}function M(L){C(L,0)}function C(L,R){const F=u.newAttributes,X=u.enabledAttributes,W=u.attributeDivisors;F[L]=1,X[L]===0&&(t.enableVertexAttribArray(L),X[L]=1),W[L]!==R&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,R),W[L]=R)}function w(){const L=u.newAttributes,R=u.enabledAttributes;for(let F=0,X=R.length;F<X;F++)R[F]!==L[F]&&(t.disableVertexAttribArray(F),R[F]=0)}function b(L,R,F,X,W,$,q){q===!0?t.vertexAttribIPointer(L,R,F,W,$):t.vertexAttribPointer(L,R,F,X,W,$)}function I(L,R,F,X){if(i.isWebGL2===!1&&(L.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const W=X.attributes,$=F.getAttributes(),q=R.defaultAttributeValues;for(const J in $){const te=$[J];if(te.location>=0){let H=W[J];if(H===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){const j=H.normalized,se=H.itemSize,ye=n.get(H);if(ye===void 0)continue;const Ee=ye.buffer,Oe=ye.type,ke=ye.bytesPerElement,Le=i.isWebGL2===!0&&(Oe===t.INT||Oe===t.UNSIGNED_INT||H.gpuType===jm);if(H.isInterleavedBufferAttribute){const Je=H.data,O=Je.stride,tn=H.offset;if(Je.isInstancedInterleavedBuffer){for(let be=0;be<te.locationSize;be++)C(te.location+be,Je.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let be=0;be<te.locationSize;be++)M(te.location+be);t.bindBuffer(t.ARRAY_BUFFER,Ee);for(let be=0;be<te.locationSize;be++)b(te.location+be,se/te.locationSize,Oe,j,O*ke,(tn+se/te.locationSize*be)*ke,Le)}else{if(H.isInstancedBufferAttribute){for(let Je=0;Je<te.locationSize;Je++)C(te.location+Je,H.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Je=0;Je<te.locationSize;Je++)M(te.location+Je);t.bindBuffer(t.ARRAY_BUFFER,Ee);for(let Je=0;Je<te.locationSize;Je++)b(te.location+Je,se/te.locationSize,Oe,j,se*ke,se/te.locationSize*Je*ke,Le)}}else if(q!==void 0){const j=q[J];if(j!==void 0)switch(j.length){case 2:t.vertexAttrib2fv(te.location,j);break;case 3:t.vertexAttrib3fv(te.location,j);break;case 4:t.vertexAttrib4fv(te.location,j);break;default:t.vertexAttrib1fv(te.location,j)}}}}w()}function x(){V();for(const L in o){const R=o[L];for(const F in R){const X=R[F];for(const W in X)g(X[W].object),delete X[W];delete R[F]}delete o[L]}}function A(L){if(o[L.id]===void 0)return;const R=o[L.id];for(const F in R){const X=R[F];for(const W in X)g(X[W].object),delete X[W];delete R[F]}delete o[L.id]}function D(L){for(const R in o){const F=o[R];if(F[L.id]===void 0)continue;const X=F[L.id];for(const W in X)g(X[W].object),delete X[W];delete F[L.id]}}function V(){Y(),c=!0,u!==l&&(u=l,p(u.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:Y,dispose:x,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:M,disableUnusedAttributes:w}}function Bx(t,e,n,i){const r=i.isWebGL2;let s;function a(c){s=c}function o(c,h){t.drawArrays(s,c,h),n.update(h,s,1)}function l(c,h,f){if(f===0)return;let p,g;if(r)p=t,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,c,h,f),n.update(h,s,f)}function u(c,h,f){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(c[g],h[g]);else{p.multiDrawArraysWEBGL(s,c,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_];n.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function kx(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let o=n.precision!==void 0?n.precision:"highp";const l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const u=a||e.has("WEBGL_draw_buffers"),c=n.logarithmicDepthBuffer===!0,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),d=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,M=a||e.has("OES_texture_float"),C=v&&M,w=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:w}}function zx(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Lr,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){n=c(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=t.get(h);if(!r||g===null||g.length===0||s&&!m)s?c(null):u();else{const S=s?0:i,v=S*4;let M=d.clippingState||null;l.value=M,M=c(g,f,v,p);for(let C=0;C!==v;++C)M[C]=n[C];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,M=p;v!==_;++v,M+=4)a.copy(h[v]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Gx(t){let e=new WeakMap;function n(a,o){return o===Eu?a.mapping=Gs:o===Mu&&(a.mapping=Hs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Eu||o===Mu)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new Qv(l.height/2);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Hx extends d0{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ps=4,Ud=[.125,.215,.35,.446,.526,.582],Ur=20,qc=new Hx,Nd=new at;let jc=null,Yc=0,Kc=0;const Pr=(1+Math.sqrt(5))/2,Es=1/Pr,Fd=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Pr,Es),new N(0,Pr,-Es),new N(Es,0,Pr),new N(-Es,0,Pr),new N(Pr,Es,0),new N(-Pr,Es,0)];class Od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){jc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jc,Yc,Kc),e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Gs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ba,format:Kn,colorSpace:Vi,depthBuffer:!1},r=Bd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bd(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(s)),this._blurMaterial=Wx(s,e,n)}return r}_compileMaterial(e){const n=new Oi(this._lodPlanes[0],e);this._renderer.compile(n,qc)}_sceneToCubeUV(e,n,i,r){const o=new Un(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,f=c.toneMapping;c.getClearColor(Nd),c.toneMapping=ur,c.autoClear=!1;const p=new c0({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Oi(new Ja,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Nd),_=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));const v=this._cubeSize;Io(r,S*v,d>2?v:0,v,v),c.setRenderTarget(r),_&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=h,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Gs||e.mapping===Hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Oi(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Io(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,qc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fd[(r-1)%Fd.length];this._blur(e,r-1,r,s,a)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new Oi(this._lodPlanes[r],u),f=u.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ur-1),_=s/g,m=isFinite(s)?1+Math.floor(c*_):Ur;m>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);const d=[];let S=0;for(let b=0;b<Ur;++b){const I=b/_,x=Math.exp(-I*I/2);d.push(x),b===0?S+=x:b<m&&(S+=2*x)}for(let b=0;b<d.length;b++)d[b]=d[b]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const M=this._sizeLods[r],C=3*M*(r>v-Ps?r-v+Ps:0),w=4*(this._cubeSize-M);Io(n,C,w,3*M,2*M),l.setRenderTarget(n),l.render(h,qc)}}function Vx(t){const e=[],n=[],i=[];let r=t;const s=t-Ps+1+Ud.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Ps?l=Ud[a-t+Ps-1]:a===0&&(l=0),i.push(l);const u=1/(o-2),c=-u,h=1+u,f=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,g=6,_=3,m=2,d=1,S=new Float32Array(_*g*p),v=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let w=0;w<p;w++){const b=w%3*2/3-1,I=w>2?0:-1,x=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];S.set(x,_*g*w),v.set(f,m*g*w);const A=[w,w,w,w,w,w];M.set(A,d*g*w)}const C=new $i;C.setAttribute("position",new Zn(S,_)),C.setAttribute("uv",new Zn(v,m)),C.setAttribute("faceIndex",new Zn(M,d)),e.push(C),r>Ps&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Bd(t,e,n){const i=new $r(t,e,n);return i.texture.mapping=Wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Wx(t,e,n){const i=new Float32Array(Ur),r=new N(0,1,0);return new pr({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function kd(){return new pr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function zd(){return new pr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Xx(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,u=l===Eu||l===Mu,c=l===Gs||l===Hs;if(u||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return n===null&&(n=new Od(t)),h=u?n.fromEquirectangular(o,h):n.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{const h=o.image;if(u&&h&&h.height>0||c&&h&&r(h)){n===null&&(n=new Od(t));const f=u?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",s),f.texture}else return null}}}return o}function r(o){let l=0;const u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function $x(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function qx(t,e,n,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,n.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],t.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],t.ARRAY_BUFFER)}}function u(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let v=0,M=S.length;v<M;v+=3){const C=S[v+0],w=S[v+1],b=S[v+2];f.push(C,w,w,b,b,C)}}else if(g!==void 0){const S=g.array;_=g.version;for(let v=0,M=S.length/3-1;v<M;v+=3){const C=v+0,w=v+1,b=v+2;f.push(C,w,w,b,b,C)}}else return;const m=new(i0(f)?h0:u0)(f,1);m.version=_;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function c(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function jx(t,e,n,i){const r=i.isWebGL2;let s;function a(p){s=p}let o,l;function u(p){o=p.type,l=p.bytesPerElement}function c(p,g){t.drawElements(s,g,o,p*l),n.update(g,s,1)}function h(p,g,_){if(_===0)return;let m,d;if(r)m=t,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](s,g,o,p*l,_),n.update(g,s,_)}function f(p,g,_){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<_;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(s,g,0,o,p,0,_);let d=0;for(let S=0;S<_;S++)d+=g[S];n.update(d,s,1)}}this.setMode=a,this.setIndex=u,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Yx(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Kx(t,e){return t[0]-e[0]}function Zx(t,e){return Math.abs(e[1])-Math.abs(t[1])}function Jx(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new bt,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function l(u,c,h){const f=u.morphTargetInfluences;if(e.isWebGL2===!0){const g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=g!==void 0?g.length:0;let m=s.get(c);if(m===void 0||m.count!==_){let R=function(){Y.dispose(),s.delete(c),c.removeEventListener("dispose",R)};var p=R;m!==void 0&&m.texture.dispose();const v=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],I=c.morphAttributes.color||[];let x=0;v===!0&&(x=1),M===!0&&(x=2),C===!0&&(x=3);let A=c.attributes.position.count*x,D=1;A>e.maxTextureSize&&(D=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const V=new Float32Array(A*D*4*_),Y=new a0(V,A,D,_);Y.type=or,Y.needsUpdate=!0;const L=x*4;for(let F=0;F<_;F++){const X=w[F],W=b[F],$=I[F],q=A*D*4*F;for(let J=0;J<X.count;J++){const te=J*L;v===!0&&(a.fromBufferAttribute(X,J),V[q+te+0]=a.x,V[q+te+1]=a.y,V[q+te+2]=a.z,V[q+te+3]=0),M===!0&&(a.fromBufferAttribute(W,J),V[q+te+4]=a.x,V[q+te+5]=a.y,V[q+te+6]=a.z,V[q+te+7]=0),C===!0&&(a.fromBufferAttribute($,J),V[q+te+8]=a.x,V[q+te+9]=a.y,V[q+te+10]=a.z,V[q+te+11]=$.itemSize===4?a.w:1)}}m={count:_,texture:Y,size:new $e(A,D)},s.set(c,m),c.addEventListener("dispose",R)}let d=0;for(let v=0;v<f.length;v++)d+=f[v];const S=c.morphTargetsRelative?1:1-d;h.getUniforms().setValue(t,"morphTargetBaseInfluence",S),h.getUniforms().setValue(t,"morphTargetInfluences",f),h.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const g=f===void 0?0:f.length;let _=i[c.id];if(_===void 0||_.length!==g){_=[];for(let M=0;M<g;M++)_[M]=[M,0];i[c.id]=_}for(let M=0;M<g;M++){const C=_[M];C[0]=M,C[1]=f[M]}_.sort(Zx);for(let M=0;M<8;M++)M<g&&_[M][1]?(o[M][0]=_[M][0],o[M][1]=_[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(Kx);const m=c.morphAttributes.position,d=c.morphAttributes.normal;let S=0;for(let M=0;M<8;M++){const C=o[M],w=C[0],b=C[1];w!==Number.MAX_SAFE_INTEGER&&b?(m&&c.getAttribute("morphTarget"+M)!==m[w]&&c.setAttribute("morphTarget"+M,m[w]),d&&c.getAttribute("morphNormal"+M)!==d[w]&&c.setAttribute("morphNormal"+M,d[w]),r[M]=b,S+=b):(m&&c.hasAttribute("morphTarget"+M)===!0&&c.deleteAttribute("morphTarget"+M),d&&c.hasAttribute("morphNormal"+M)===!0&&c.deleteAttribute("morphNormal"+M),r[M]=0)}const v=c.morphTargetsRelative?1:1-S;h.getUniforms().setValue(t,"morphTargetBaseInfluence",v),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function Qx(t,e,n,i){let r=new WeakMap;function s(l){const u=i.render.frame,c=l.geometry,h=e.get(l,c);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}class _0 extends vn{constructor(e,n,i,r,s,a,o,l,u,c){if(c=c!==void 0?c:Br,c!==Br&&c!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Br&&(i=ar),i===void 0&&c===Vs&&(i=Or),super(null,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const v0=new vn,x0=new _0(1,1);x0.compareFunction=n0;const S0=new a0,E0=new Fv,M0=new p0,Gd=[],Hd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function na(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Gd[r];if(s===void 0&&(s=new Float32Array(r),Gd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ht(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Vt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function jl(t,e){let n=Hd[e];n===void 0&&(n=new Int32Array(e),Hd[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function eS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function tS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2fv(this.addr,e),Vt(n,e)}}function nS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ht(n,e))return;t.uniform3fv(this.addr,e),Vt(n,e)}}function iS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4fv(this.addr,e),Vt(n,e)}}function rS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Vt(n,e)}else{if(Ht(n,i))return;Xd.set(i),t.uniformMatrix2fv(this.addr,!1,Xd),Vt(n,i)}}function sS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Vt(n,e)}else{if(Ht(n,i))return;Wd.set(i),t.uniformMatrix3fv(this.addr,!1,Wd),Vt(n,i)}}function aS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Vt(n,e)}else{if(Ht(n,i))return;Vd.set(i),t.uniformMatrix4fv(this.addr,!1,Vd),Vt(n,i)}}function oS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function lS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2iv(this.addr,e),Vt(n,e)}}function cS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3iv(this.addr,e),Vt(n,e)}}function uS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4iv(this.addr,e),Vt(n,e)}}function hS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function fS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2uiv(this.addr,e),Vt(n,e)}}function dS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3uiv(this.addr,e),Vt(n,e)}}function pS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4uiv(this.addr,e),Vt(n,e)}}function mS(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?x0:v0;n.setTexture2D(e||s,r)}function gS(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||E0,r)}function _S(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||M0,r)}function vS(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||S0,r)}function xS(t){switch(t){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return rS;case 35675:return sS;case 35676:return aS;case 5124:case 35670:return oS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return uS;case 5125:return hS;case 36294:return fS;case 36295:return dS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}function SS(t,e){t.uniform1fv(this.addr,e)}function ES(t,e){const n=na(e,this.size,2);t.uniform2fv(this.addr,n)}function MS(t,e){const n=na(e,this.size,3);t.uniform3fv(this.addr,n)}function yS(t,e){const n=na(e,this.size,4);t.uniform4fv(this.addr,n)}function AS(t,e){const n=na(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function TS(t,e){const n=na(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function bS(t,e){const n=na(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function wS(t,e){t.uniform1iv(this.addr,e)}function RS(t,e){t.uniform2iv(this.addr,e)}function CS(t,e){t.uniform3iv(this.addr,e)}function LS(t,e){t.uniform4iv(this.addr,e)}function PS(t,e){t.uniform1uiv(this.addr,e)}function DS(t,e){t.uniform2uiv(this.addr,e)}function IS(t,e){t.uniform3uiv(this.addr,e)}function US(t,e){t.uniform4uiv(this.addr,e)}function NS(t,e,n){const i=this.cache,r=e.length,s=jl(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||v0,s[a])}function FS(t,e,n){const i=this.cache,r=e.length,s=jl(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||E0,s[a])}function OS(t,e,n){const i=this.cache,r=e.length,s=jl(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||M0,s[a])}function BS(t,e,n){const i=this.cache,r=e.length,s=jl(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||S0,s[a])}function kS(t){switch(t){case 5126:return SS;case 35664:return ES;case 35665:return MS;case 35666:return yS;case 35674:return AS;case 35675:return TS;case 35676:return bS;case 5124:case 35670:return wS;case 35667:case 35671:return RS;case 35668:case 35672:return CS;case 35669:case 35673:return LS;case 5125:return PS;case 36294:return DS;case 36295:return IS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return NS;case 35679:case 36299:case 36307:return FS;case 35680:case 36300:case 36308:case 36293:return OS;case 36289:case 36303:case 36311:case 36292:return BS}}class zS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=xS(n.type)}}class GS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=kS(n.type)}}class HS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Zc=/(\w+)(\])?(\[|\.)?/g;function $d(t,e){t.seq.push(e),t.map[e.id]=e}function VS(t,e,n){const i=t.name,r=i.length;for(Zc.lastIndex=0;;){const s=Zc.exec(i),a=Zc.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){$d(n,u===void 0?new zS(o,t,e):new GS(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new HS(o),$d(n,h)),n=h}}}class Ko{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);VS(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function qd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const WS=37297;let XS=0;function $S(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function qS(t){const e=ct.getPrimaries(ct.workingColorSpace),n=ct.getPrimaries(t);let i;switch(e===n?i="":e===cl&&n===ll?i="LinearDisplayP3ToLinearSRGB":e===ll&&n===cl&&(i="LinearSRGBToLinearDisplayP3"),t){case Vi:case Xl:return[i,"LinearTransferOETF"];case Yt:case _h:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function jd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+$S(t.getShaderSource(e),a)}else return r}function jS(t,e){const n=qS(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function YS(t,e){let n;switch(e){case X1:n="Linear";break;case $1:n="Reinhard";break;case q1:n="OptimizedCineon";break;case j1:n="ACESFilmic";break;case K1:n="AgX";break;case Y1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function KS(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function ZS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ds).join(`
`)}function JS(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function QS(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ds(t){return t!==""}function Yd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(t){return t.replace(eE,nE)}const tE=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function nE(t,e){let n=Ge[e];if(n===void 0){const i=tE.get(e);if(i!==void 0)n=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ru(n)}const iE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(t){return t.replace(iE,rE)}function rE(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jd(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sE(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Xm?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===x1?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function aE(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Gs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oE(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function lE(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case $m:e="ENVMAP_BLENDING_MULTIPLY";break;case V1:e="ENVMAP_BLENDING_MIX";break;case W1:e="ENVMAP_BLENDING_ADD";break}return e}function cE(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function uE(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=sE(n),u=aE(n),c=oE(n),h=lE(n),f=cE(n),p=n.isWebGL2?"":KS(n),g=ZS(n),_=JS(s),m=r.createProgram();let d,S,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Ds).join(`
`),d.length>0&&(d+=`
`),S=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Ds).join(`
`),S.length>0&&(S+=`
`)):(d=[Jd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),S=[p,Jd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ur?"#define TONE_MAPPING":"",n.toneMapping!==ur?Ge.tonemapping_pars_fragment:"",n.toneMapping!==ur?YS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,jS("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Ru(a),a=Yd(a,n),a=Kd(a,n),o=Ru(o),o=Yd(o,n),o=Kd(o,n),a=Zd(a),o=Zd(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,S=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const M=v+d+a,C=v+S+o,w=qd(r,r.VERTEX_SHADER,M),b=qd(r,r.FRAGMENT_SHADER,C);r.attachShader(m,w),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function I(V){if(t.debug.checkShaderErrors){const Y=r.getProgramInfoLog(m).trim(),L=r.getShaderInfoLog(w).trim(),R=r.getShaderInfoLog(b).trim();let F=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,w,b);else{const W=jd(r,w,"vertex"),$=jd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+W+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(L===""||R==="")&&(X=!1);X&&(V.diagnostics={runnable:F,programLog:Y,vertexShader:{log:L,prefix:d},fragmentShader:{log:R,prefix:S}})}r.deleteShader(w),r.deleteShader(b),x=new Ko(r,m),A=QS(r,m)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,WS)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=b,this}let hE=0;class fE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dE(e),n.set(e,i)),i}}class dE{constructor(e){this.id=hE++,this.code=e,this.usedTimes=0}}function pE(t,e,n,i,r,s,a){const o=new xh,l=new fE,u=[],c=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function m(x,A,D,V,Y){const L=V.fog,R=Y.geometry,F=x.isMeshStandardMaterial?V.environment:null,X=(x.isMeshStandardMaterial?n:e).get(x.envMap||F),W=X&&X.mapping===Wl?X.image.height:null,$=g[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=q!==void 0?q.length:0;let te=0;R.morphAttributes.position!==void 0&&(te=1),R.morphAttributes.normal!==void 0&&(te=2),R.morphAttributes.color!==void 0&&(te=3);let H,j,se,ye;if($){const nn=ai[$];H=nn.vertexShader,j=nn.fragmentShader}else H=x.vertexShader,j=x.fragmentShader,l.update(x),se=l.getVertexShaderID(x),ye=l.getFragmentShaderID(x);const Ee=t.getRenderTarget(),Oe=Y.isInstancedMesh===!0,ke=Y.isBatchedMesh===!0,Le=!!x.map,Je=!!x.matcap,O=!!X,tn=!!x.aoMap,be=!!x.lightMap,Ne=!!x.bumpMap,_e=!!x.normalMap,St=!!x.displacementMap,He=!!x.emissiveMap,T=!!x.metalnessMap,E=!!x.roughnessMap,k=x.anisotropy>0,Q=x.clearcoat>0,Z=x.iridescence>0,ee=x.sheen>0,ve=x.transmission>0,le=k&&!!x.anisotropyMap,de=Q&&!!x.clearcoatMap,Ce=Q&&!!x.clearcoatNormalMap,Ve=Q&&!!x.clearcoatRoughnessMap,K=Z&&!!x.iridescenceMap,ot=Z&&!!x.iridescenceThicknessMap,Ke=ee&&!!x.sheenColorMap,Ue=ee&&!!x.sheenRoughnessMap,Ae=!!x.specularMap,pe=!!x.specularColorMap,ze=!!x.specularIntensityMap,rt=ve&&!!x.transmissionMap,yt=ve&&!!x.thicknessMap,qe=!!x.gradientMap,ie=!!x.alphaMap,P=x.alphaTest>0,ae=!!x.alphaHash,oe=!!x.extensions,Pe=!!R.attributes.uv1,we=!!R.attributes.uv2,ht=!!R.attributes.uv3;let ft=ur;return x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ft=t.toneMapping),{isWebGL2:c,shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:j,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:ke,instancing:Oe,instancingColor:Oe&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ee===null?t.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Vi,map:Le,matcap:Je,envMap:O,envMapMode:O&&X.mapping,envMapCubeUVHeight:W,aoMap:tn,lightMap:be,bumpMap:Ne,normalMap:_e,displacementMap:f&&St,emissiveMap:He,normalMapObjectSpace:_e&&x.normalMapType===cv,normalMapTangentSpace:_e&&x.normalMapType===lv,metalnessMap:T,roughnessMap:E,anisotropy:k,anisotropyMap:le,clearcoat:Q,clearcoatMap:de,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ve,iridescence:Z,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:ee,sheenColorMap:Ke,sheenRoughnessMap:Ue,specularMap:Ae,specularColorMap:pe,specularIntensityMap:ze,transmission:ve,transmissionMap:rt,thicknessMap:yt,gradientMap:qe,opaque:x.transparent===!1&&x.blending===Ns,alphaMap:ie,alphaTest:P,alphaHash:ae,combine:x.combine,mapUv:Le&&_(x.map.channel),aoMapUv:tn&&_(x.aoMap.channel),lightMapUv:be&&_(x.lightMap.channel),bumpMapUv:Ne&&_(x.bumpMap.channel),normalMapUv:_e&&_(x.normalMap.channel),displacementMapUv:St&&_(x.displacementMap.channel),emissiveMapUv:He&&_(x.emissiveMap.channel),metalnessMapUv:T&&_(x.metalnessMap.channel),roughnessMapUv:E&&_(x.roughnessMap.channel),anisotropyMapUv:le&&_(x.anisotropyMap.channel),clearcoatMapUv:de&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(x.sheenRoughnessMap.channel),specularMapUv:Ae&&_(x.specularMap.channel),specularColorMapUv:pe&&_(x.specularColorMap.channel),specularIntensityMapUv:ze&&_(x.specularIntensityMap.channel),transmissionMapUv:rt&&_(x.transmissionMap.channel),thicknessMapUv:yt&&_(x.thicknessMap.channel),alphaMapUv:ie&&_(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_e||k),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:Pe,vertexUv2s:we,vertexUv3s:ht,pointsUvs:Y.isPoints===!0&&!!R.attributes.uv&&(Le||ie),fog:!!L,useFog:x.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:Y.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:ft,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pi,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:oe&&x.extensions.derivatives===!0,extensionFragDepth:oe&&x.extensions.fragDepth===!0,extensionDrawBuffers:oe&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function d(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)A.push(D),A.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(S(A,x),v(A,x),A.push(t.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function S(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function v(x,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function M(x){const A=g[x.type];let D;if(A){const V=ai[A];D=Yv.clone(V.uniforms)}else D=x.uniforms;return D}function C(x,A){let D;for(let V=0,Y=u.length;V<Y;V++){const L=u[V];if(L.cacheKey===A){D=L,++D.usedTimes;break}}return D===void 0&&(D=new uE(t,A,x,s),u.push(D)),D}function w(x){if(--x.usedTimes===0){const A=u.indexOf(x);u[A]=u[u.length-1],u.pop(),x.destroy()}}function b(x){l.remove(x)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:I}}function mE(){let t=new WeakMap;function e(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function n(s){t.delete(s)}function i(s,a,o){t.get(s)[a]=o}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function gE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Qd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function ep(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h,f,p,g,_,m){let d=t[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},t[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function o(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):n.push(d)}function l(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):n.unshift(d)}function u(h,f){n.length>1&&n.sort(h||gE),i.length>1&&i.sort(f||Qd),r.length>1&&r.sort(f||Qd)}function c(){for(let h=e,f=t.length;h<f;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:c,sort:u}}function _E(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new ep,t.set(i,[a])):r>=s.length?(a=new ep,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function vE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new at};break;case"SpotLight":n={position:new N,direction:new N,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function xE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let SE=0;function EE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ME(t,e){const n=new vE,i=xE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);const s=new N,a=new jt,o=new jt;function l(c,h){let f=0,p=0,g=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let _=0,m=0,d=0,S=0,v=0,M=0,C=0,w=0,b=0,I=0,x=0;c.sort(EE);const A=h===!0?Math.PI:1;for(let V=0,Y=c.length;V<Y;V++){const L=c[V],R=L.color,F=L.intensity,X=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=R.r*F*A,p+=R.g*F*A,g+=R.b*F*A;else if(L.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(L.sh.coefficients[$],F);x++}else if(L.isDirectionalLight){const $=n.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*A),L.castShadow){const q=L.shadow,J=i.get(L);J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,r.directionalShadow[_]=J,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=L.shadow.matrix,M++}r.directional[_]=$,_++}else if(L.isSpotLight){const $=n.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(R).multiplyScalar(F*A),$.distance=X,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,r.spot[d]=$;const q=L.shadow;if(L.map&&(r.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&I++),r.spotLightMatrix[d]=q.matrix,L.castShadow){const J=i.get(L);J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,r.spotShadow[d]=J,r.spotShadowMap[d]=W,w++}d++}else if(L.isRectAreaLight){const $=n.get(L);$.color.copy(R).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=$,S++}else if(L.isPointLight){const $=n.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*A),$.distance=L.distance,$.decay=L.decay,L.castShadow){const q=L.shadow,J=i.get(L);J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,r.pointShadow[m]=J,r.pointShadowMap[m]=W,r.pointShadowMatrix[m]=L.shadow.matrix,C++}r.point[m]=$,m++}else if(L.isHemisphereLight){const $=n.get(L);$.skyColor.copy(L.color).multiplyScalar(F*A),$.groundColor.copy(L.groundColor).multiplyScalar(F*A),r.hemi[v]=$,v++}}S>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=re.LTC_FLOAT_1,r.rectAreaLTC2=re.LTC_FLOAT_2):(r.rectAreaLTC1=re.LTC_HALF_1,r.rectAreaLTC2=re.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=re.LTC_FLOAT_1,r.rectAreaLTC2=re.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=re.LTC_HALF_1,r.rectAreaLTC2=re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=p,r.ambient[2]=g;const D=r.hash;(D.directionalLength!==_||D.pointLength!==m||D.spotLength!==d||D.rectAreaLength!==S||D.hemiLength!==v||D.numDirectionalShadows!==M||D.numPointShadows!==C||D.numSpotShadows!==w||D.numSpotMaps!==b||D.numLightProbes!==x)&&(r.directional.length=_,r.spot.length=d,r.rectArea.length=S,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+b-I,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=x,D.directionalLength=_,D.pointLength=m,D.spotLength=d,D.rectAreaLength=S,D.hemiLength=v,D.numDirectionalShadows=M,D.numPointShadows=C,D.numSpotShadows=w,D.numSpotMaps=b,D.numLightProbes=x,r.version=SE++)}function u(c,h){let f=0,p=0,g=0,_=0,m=0;const d=h.matrixWorldInverse;for(let S=0,v=c.length;S<v;S++){const M=c[S];if(M.isDirectionalLight){const C=r.directional[f];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),f++}else if(M.isSpotLight){const C=r.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const C=r.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),o.identity(),a.copy(M.matrixWorld),a.premultiply(d),o.extractRotation(a),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const C=r.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const C=r.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:l,setupView:u,state:r}}function tp(t,e){const n=new ME(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(h){i.push(h)}function o(h){r.push(h)}function l(h){n.setup(i,h)}function u(h){n.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function yE(t,e){let n=new WeakMap;function i(s,a=0){const o=n.get(s);let l;return o===void 0?(l=new tp(t,e),n.set(s,[l])):a>=o.length?(l=new tp(t,e),o.push(l)):l=o[a],l}function r(){n=new WeakMap}return{get:i,dispose:r}}class AE extends Za{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=av,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TE extends Za{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wE=`uniform sampler2D shadow_pass;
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
}`;function RE(t,e,n){let i=new m0;const r=new $e,s=new $e,a=new bt,o=new AE({depthPacking:ov}),l=new TE,u={},c=n.maxTextureSize,h={[dr]:_n,[_n]:dr,[Pi]:Pi},f=new pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:bE,fragmentShader:wE}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new $i;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Oi(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xm;let d=this.type;this.render=function(w,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const x=t.getRenderTarget(),A=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),V=t.state;V.setBlending(cr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=d!==Li&&this.type===Li,L=d===Li&&this.type!==Li;for(let R=0,F=w.length;R<F;R++){const X=w[R],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const $=W.getFrameExtents();if(r.multiply($),s.copy(W.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/$.x),r.x=s.x*$.x,W.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/$.y),r.y=s.y*$.y,W.mapSize.y=s.y)),W.map===null||Y===!0||L===!0){const J=this.type!==Li?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new $r(r.x,r.y,J),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}t.setRenderTarget(W.map),t.clear();const q=W.getViewportCount();for(let J=0;J<q;J++){const te=W.getViewport(J);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),V.viewport(a),W.updateMatrices(X,J),i=W.getFrustum(),M(b,I,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===Li&&S(W,I),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(x,A,D)};function S(w,b){const I=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $r(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(b,null,I,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(b,null,I,p,_,null)}function v(w,b,I,x){let A=null;const D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=I.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const V=A.uuid,Y=b.uuid;let L=u[V];L===void 0&&(L={},u[V]=L);let R=L[Y];R===void 0&&(R=A.clone(),L[Y]=R,b.addEventListener("dispose",C)),A=R}if(A.visible=b.visible,A.wireframe=b.wireframe,x===Li?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:h[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const V=t.properties.get(A);V.light=I}return A}function M(w,b,I,x,A){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Li)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const Y=e.update(w),L=w.material;if(Array.isArray(L)){const R=Y.groups;for(let F=0,X=R.length;F<X;F++){const W=R[F],$=L[W.materialIndex];if($&&$.visible){const q=v(w,$,x,A);w.onBeforeShadow(t,w,b,I,Y,q,W),t.renderBufferDirect(I,null,Y,q,w,W),w.onAfterShadow(t,w,b,I,Y,q,W)}}}else if(L.visible){const R=v(w,L,x,A);w.onBeforeShadow(t,w,b,I,Y,R,null),t.renderBufferDirect(I,null,Y,R,w,null),w.onAfterShadow(t,w,b,I,Y,R,null)}}const V=w.children;for(let Y=0,L=V.length;Y<L;Y++)M(V[Y],b,I,x,A)}function C(w){w.target.removeEventListener("dispose",C);for(const I in u){const x=u[I],A=w.target.uuid;A in x&&(x[A].dispose(),delete x[A])}}}function CE(t,e,n){const i=n.isWebGL2;function r(){let P=!1;const ae=new bt;let oe=null;const Pe=new bt(0,0,0,0);return{setMask:function(we){oe!==we&&!P&&(t.colorMask(we,we,we,we),oe=we)},setLocked:function(we){P=we},setClear:function(we,ht,ft,Xt,nn){nn===!0&&(we*=Xt,ht*=Xt,ft*=Xt),ae.set(we,ht,ft,Xt),Pe.equals(ae)===!1&&(t.clearColor(we,ht,ft,Xt),Pe.copy(ae))},reset:function(){P=!1,oe=null,Pe.set(-1,0,0,0)}}}function s(){let P=!1,ae=null,oe=null,Pe=null;return{setTest:function(we){we?ke(t.DEPTH_TEST):Le(t.DEPTH_TEST)},setMask:function(we){ae!==we&&!P&&(t.depthMask(we),ae=we)},setFunc:function(we){if(oe!==we){switch(we){case F1:t.depthFunc(t.NEVER);break;case O1:t.depthFunc(t.ALWAYS);break;case B1:t.depthFunc(t.LESS);break;case al:t.depthFunc(t.LEQUAL);break;case k1:t.depthFunc(t.EQUAL);break;case z1:t.depthFunc(t.GEQUAL);break;case G1:t.depthFunc(t.GREATER);break;case H1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=we}},setLocked:function(we){P=we},setClear:function(we){Pe!==we&&(t.clearDepth(we),Pe=we)},reset:function(){P=!1,ae=null,oe=null,Pe=null}}}function a(){let P=!1,ae=null,oe=null,Pe=null,we=null,ht=null,ft=null,Xt=null,nn=null;return{setTest:function(dt){P||(dt?ke(t.STENCIL_TEST):Le(t.STENCIL_TEST))},setMask:function(dt){ae!==dt&&!P&&(t.stencilMask(dt),ae=dt)},setFunc:function(dt,rn,ri){(oe!==dt||Pe!==rn||we!==ri)&&(t.stencilFunc(dt,rn,ri),oe=dt,Pe=rn,we=ri)},setOp:function(dt,rn,ri){(ht!==dt||ft!==rn||Xt!==ri)&&(t.stencilOp(dt,rn,ri),ht=dt,ft=rn,Xt=ri)},setLocked:function(dt){P=dt},setClear:function(dt){nn!==dt&&(t.clearStencil(dt),nn=dt)},reset:function(){P=!1,ae=null,oe=null,Pe=null,we=null,ht=null,ft=null,Xt=null,nn=null}}}const o=new r,l=new s,u=new a,c=new WeakMap,h=new WeakMap;let f={},p={},g=new WeakMap,_=[],m=null,d=!1,S=null,v=null,M=null,C=null,w=null,b=null,I=null,x=new at(0,0,0),A=0,D=!1,V=null,Y=null,L=null,R=null,F=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=$>=2);let J=null,te={};const H=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),se=new bt().fromArray(H),ye=new bt().fromArray(j);function Ee(P,ae,oe,Pe){const we=new Uint8Array(4),ht=t.createTexture();t.bindTexture(P,ht),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ft=0;ft<oe;ft++)i&&(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)?t.texImage3D(ae,0,t.RGBA,1,1,Pe,0,t.RGBA,t.UNSIGNED_BYTE,we):t.texImage2D(ae+ft,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,we);return ht}const Oe={};Oe[t.TEXTURE_2D]=Ee(t.TEXTURE_2D,t.TEXTURE_2D,1),Oe[t.TEXTURE_CUBE_MAP]=Ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Oe[t.TEXTURE_2D_ARRAY]=Ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Oe[t.TEXTURE_3D]=Ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),ke(t.DEPTH_TEST),l.setFunc(al),He(!1),T(Of),ke(t.CULL_FACE),_e(cr);function ke(P){f[P]!==!0&&(t.enable(P),f[P]=!0)}function Le(P){f[P]!==!1&&(t.disable(P),f[P]=!1)}function Je(P,ae){return p[P]!==ae?(t.bindFramebuffer(P,ae),p[P]=ae,i&&(P===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ae),P===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ae)),!0):!1}function O(P,ae){let oe=_,Pe=!1;if(P)if(oe=g.get(ae),oe===void 0&&(oe=[],g.set(ae,oe)),P.isWebGLMultipleRenderTargets){const we=P.texture;if(oe.length!==we.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let ht=0,ft=we.length;ht<ft;ht++)oe[ht]=t.COLOR_ATTACHMENT0+ht;oe.length=we.length,Pe=!0}}else oe[0]!==t.COLOR_ATTACHMENT0&&(oe[0]=t.COLOR_ATTACHMENT0,Pe=!0);else oe[0]!==t.BACK&&(oe[0]=t.BACK,Pe=!0);Pe&&(n.isWebGL2?t.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function tn(P){return m!==P?(t.useProgram(P),m=P,!0):!1}const be={[Ir]:t.FUNC_ADD,[E1]:t.FUNC_SUBTRACT,[M1]:t.FUNC_REVERSE_SUBTRACT};if(i)be[zf]=t.MIN,be[Gf]=t.MAX;else{const P=e.get("EXT_blend_minmax");P!==null&&(be[zf]=P.MIN_EXT,be[Gf]=P.MAX_EXT)}const Ne={[y1]:t.ZERO,[A1]:t.ONE,[T1]:t.SRC_COLOR,[xu]:t.SRC_ALPHA,[P1]:t.SRC_ALPHA_SATURATE,[C1]:t.DST_COLOR,[w1]:t.DST_ALPHA,[b1]:t.ONE_MINUS_SRC_COLOR,[Su]:t.ONE_MINUS_SRC_ALPHA,[L1]:t.ONE_MINUS_DST_COLOR,[R1]:t.ONE_MINUS_DST_ALPHA,[D1]:t.CONSTANT_COLOR,[I1]:t.ONE_MINUS_CONSTANT_COLOR,[U1]:t.CONSTANT_ALPHA,[N1]:t.ONE_MINUS_CONSTANT_ALPHA};function _e(P,ae,oe,Pe,we,ht,ft,Xt,nn,dt){if(P===cr){d===!0&&(Le(t.BLEND),d=!1);return}if(d===!1&&(ke(t.BLEND),d=!0),P!==S1){if(P!==S||dt!==D){if((v!==Ir||w!==Ir)&&(t.blendEquation(t.FUNC_ADD),v=Ir,w=Ir),dt)switch(P){case Ns:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vu:t.blendFunc(t.ONE,t.ONE);break;case Bf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kf:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ns:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vu:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Bf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kf:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,C=null,b=null,I=null,x.set(0,0,0),A=0,S=P,D=dt}return}we=we||ae,ht=ht||oe,ft=ft||Pe,(ae!==v||we!==w)&&(t.blendEquationSeparate(be[ae],be[we]),v=ae,w=we),(oe!==M||Pe!==C||ht!==b||ft!==I)&&(t.blendFuncSeparate(Ne[oe],Ne[Pe],Ne[ht],Ne[ft]),M=oe,C=Pe,b=ht,I=ft),(Xt.equals(x)===!1||nn!==A)&&(t.blendColor(Xt.r,Xt.g,Xt.b,nn),x.copy(Xt),A=nn),S=P,D=!1}function St(P,ae){P.side===Pi?Le(t.CULL_FACE):ke(t.CULL_FACE);let oe=P.side===_n;ae&&(oe=!oe),He(oe),P.blending===Ns&&P.transparent===!1?_e(cr):_e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),o.setMask(P.colorWrite);const Pe=P.stencilWrite;u.setTest(Pe),Pe&&(u.setMask(P.stencilWriteMask),u.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),u.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),k(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ke(t.SAMPLE_ALPHA_TO_COVERAGE):Le(t.SAMPLE_ALPHA_TO_COVERAGE)}function He(P){V!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),V=P)}function T(P){P!==_1?(ke(t.CULL_FACE),P!==Y&&(P===Of?t.cullFace(t.BACK):P===v1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Le(t.CULL_FACE),Y=P}function E(P){P!==L&&(W&&t.lineWidth(P),L=P)}function k(P,ae,oe){P?(ke(t.POLYGON_OFFSET_FILL),(R!==ae||F!==oe)&&(t.polygonOffset(ae,oe),R=ae,F=oe)):Le(t.POLYGON_OFFSET_FILL)}function Q(P){P?ke(t.SCISSOR_TEST):Le(t.SCISSOR_TEST)}function Z(P){P===void 0&&(P=t.TEXTURE0+X-1),J!==P&&(t.activeTexture(P),J=P)}function ee(P,ae,oe){oe===void 0&&(J===null?oe=t.TEXTURE0+X-1:oe=J);let Pe=te[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},te[oe]=Pe),(Pe.type!==P||Pe.texture!==ae)&&(J!==oe&&(t.activeTexture(oe),J=oe),t.bindTexture(P,ae||Oe[P]),Pe.type=P,Pe.texture=ae)}function ve(){const P=te[J];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function le(){try{t.compressedTexImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{t.compressedTexImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{t.texSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ve(){try{t.texSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(){try{t.texStorage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ue(){try{t.texStorage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ae(){try{t.texImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{t.texImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ze(P){se.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),se.copy(P))}function rt(P){ye.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function yt(P,ae){let oe=h.get(ae);oe===void 0&&(oe=new WeakMap,h.set(ae,oe));let Pe=oe.get(P);Pe===void 0&&(Pe=t.getUniformBlockIndex(ae,P.name),oe.set(P,Pe))}function qe(P,ae){const Pe=h.get(ae).get(P);c.get(ae)!==Pe&&(t.uniformBlockBinding(ae,Pe,P.__bindingPointIndex),c.set(ae,Pe))}function ie(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},J=null,te={},p={},g=new WeakMap,_=[],m=null,d=!1,S=null,v=null,M=null,C=null,w=null,b=null,I=null,x=new at(0,0,0),A=0,D=!1,V=null,Y=null,L=null,R=null,F=null,se.set(0,0,t.canvas.width,t.canvas.height),ye.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:ke,disable:Le,bindFramebuffer:Je,drawBuffers:O,useProgram:tn,setBlending:_e,setMaterial:St,setFlipSided:He,setCullFace:T,setLineWidth:E,setPolygonOffset:k,setScissorTest:Q,activeTexture:Z,bindTexture:ee,unbindTexture:ve,compressedTexImage2D:le,compressedTexImage3D:de,texImage2D:Ae,texImage3D:pe,updateUBOMapping:yt,uniformBlockBinding:qe,texStorage2D:Ke,texStorage3D:Ue,texSubImage2D:Ce,texSubImage3D:Ve,compressedTexSubImage2D:K,compressedTexSubImage3D:ot,scissor:ze,viewport:rt,reset:ie}}function LE(t,e,n,i,r,s,a){const o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):fl("canvas")}function _(T,E,k,Q){let Z=1;if((T.width>Q||T.height>Q)&&(Z=Q/Math.max(T.width,T.height)),Z<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const ee=E?hl:Math.floor,ve=ee(Z*T.width),le=ee(Z*T.height);h===void 0&&(h=g(ve,le));const de=k?g(ve,le):h;return de.width=ve,de.height=le,de.getContext("2d").drawImage(T,0,0,ve,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ve+"x"+le+")."),de}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return wu(T.width)&&wu(T.height)}function d(T){return o?!1:T.wrapS!==Yn||T.wrapT!==Yn||T.minFilter!==ln&&T.minFilter!==Dn}function S(T,E){return T.generateMipmaps&&E&&T.minFilter!==ln&&T.minFilter!==Dn}function v(T){t.generateMipmap(T)}function M(T,E,k,Q,Z=!1){if(o===!1)return E;if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=E;if(E===t.RED&&(k===t.FLOAT&&(ee=t.R32F),k===t.HALF_FLOAT&&(ee=t.R16F),k===t.UNSIGNED_BYTE&&(ee=t.R8)),E===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(ee=t.R8UI),k===t.UNSIGNED_SHORT&&(ee=t.R16UI),k===t.UNSIGNED_INT&&(ee=t.R32UI),k===t.BYTE&&(ee=t.R8I),k===t.SHORT&&(ee=t.R16I),k===t.INT&&(ee=t.R32I)),E===t.RG&&(k===t.FLOAT&&(ee=t.RG32F),k===t.HALF_FLOAT&&(ee=t.RG16F),k===t.UNSIGNED_BYTE&&(ee=t.RG8)),E===t.RGBA){const ve=Z?ol:ct.getTransfer(Q);k===t.FLOAT&&(ee=t.RGBA32F),k===t.HALF_FLOAT&&(ee=t.RGBA16F),k===t.UNSIGNED_BYTE&&(ee=ve===mt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function C(T,E,k){return S(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function w(T){return T===ln||T===Hf||T===Ac?t.NEAREST:t.LINEAR}function b(T){const E=T.target;E.removeEventListener("dispose",b),x(E),E.isVideoTexture&&c.delete(E)}function I(T){const E=T.target;E.removeEventListener("dispose",I),D(E)}function x(T){const E=i.get(T);if(E.__webglInit===void 0)return;const k=T.source,Q=f.get(k);if(Q){const Z=Q[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(T),Object.keys(Q).length===0&&f.delete(k)}i.remove(T)}function A(T){const E=i.get(T);t.deleteTexture(E.__webglTexture);const k=T.source,Q=f.get(k);delete Q[E.__cacheKey],a.memory.textures--}function D(T){const E=T.texture,k=i.get(T),Q=i.get(E);if(Q.__webglTexture!==void 0&&(t.deleteTexture(Q.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(k.__webglFramebuffer[Z]))for(let ee=0;ee<k.__webglFramebuffer[Z].length;ee++)t.deleteFramebuffer(k.__webglFramebuffer[Z][ee]);else t.deleteFramebuffer(k.__webglFramebuffer[Z]);k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer[Z])}else{if(Array.isArray(k.__webglFramebuffer))for(let Z=0;Z<k.__webglFramebuffer.length;Z++)t.deleteFramebuffer(k.__webglFramebuffer[Z]);else t.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&t.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Z=0;Z<k.__webglColorRenderbuffer.length;Z++)k.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(k.__webglColorRenderbuffer[Z]);k.__webglDepthRenderbuffer&&t.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let Z=0,ee=E.length;Z<ee;Z++){const ve=i.get(E[Z]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(E[Z])}i.remove(E),i.remove(T)}let V=0;function Y(){V=0}function L(){const T=V;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),V+=1,T}function R(T){const E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function F(T,E){const k=i.get(T);if(T.isVideoTexture&&St(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,T,E);return}}n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+E)}function X(T,E){const k=i.get(T);if(T.version>0&&k.__version!==T.version){se(k,T,E);return}n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+E)}function W(T,E){const k=i.get(T);if(T.version>0&&k.__version!==T.version){se(k,T,E);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+E)}function $(T,E){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ye(k,T,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+E)}const q={[yu]:t.REPEAT,[Yn]:t.CLAMP_TO_EDGE,[Au]:t.MIRRORED_REPEAT},J={[ln]:t.NEAREST,[Hf]:t.NEAREST_MIPMAP_NEAREST,[Ac]:t.NEAREST_MIPMAP_LINEAR,[Dn]:t.LINEAR,[Z1]:t.LINEAR_MIPMAP_NEAREST,[Oa]:t.LINEAR_MIPMAP_LINEAR},te={[uv]:t.NEVER,[gv]:t.ALWAYS,[hv]:t.LESS,[n0]:t.LEQUAL,[fv]:t.EQUAL,[mv]:t.GEQUAL,[dv]:t.GREATER,[pv]:t.NOTEQUAL};function H(T,E,k){if(k?(t.texParameteri(T,t.TEXTURE_WRAP_S,q[E.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,q[E.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,q[E.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,J[E.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,J[E.minFilter])):(t.texParameteri(T,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(T,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(E.wrapS!==Yn||E.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(T,t.TEXTURE_MAG_FILTER,w(E.magFilter)),t.texParameteri(T,t.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==ln&&E.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const Q=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===ln||E.minFilter!==Ac&&E.minFilter!==Oa||E.type===or&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===Ba&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(t.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function j(T,E){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",b));const Q=E.source;let Z=f.get(Q);Z===void 0&&(Z={},f.set(Q,Z));const ee=R(E);if(ee!==T.__cacheKey){Z[ee]===void 0&&(Z[ee]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[ee].usedTimes++;const ve=Z[T.__cacheKey];ve!==void 0&&(Z[T.__cacheKey].usedTimes--,ve.usedTimes===0&&A(E)),T.__cacheKey=ee,T.__webglTexture=Z[ee].texture}return k}function se(T,E,k){let Q=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=t.TEXTURE_3D);const Z=j(T,E),ee=E.source;n.bindTexture(Q,T.__webglTexture,t.TEXTURE0+k);const ve=i.get(ee);if(ee.version!==ve.__version||Z===!0){n.activeTexture(t.TEXTURE0+k);const le=ct.getPrimaries(ct.workingColorSpace),de=E.colorSpace===Nn?null:ct.getPrimaries(E.colorSpace),Ce=E.colorSpace===Nn||le===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Ve=d(E)&&m(E.image)===!1;let K=_(E.image,Ve,!1,r.maxTextureSize);K=He(E,K);const ot=m(K)||o,Ke=s.convert(E.format,E.colorSpace);let Ue=s.convert(E.type),Ae=M(E.internalFormat,Ke,Ue,E.colorSpace,E.isVideoTexture);H(Q,E,ot);let pe;const ze=E.mipmaps,rt=o&&E.isVideoTexture!==!0&&Ae!==e0,yt=ve.__version===void 0||Z===!0,qe=C(E,K,ot);if(E.isDepthTexture)Ae=t.DEPTH_COMPONENT,o?E.type===or?Ae=t.DEPTH_COMPONENT32F:E.type===ar?Ae=t.DEPTH_COMPONENT24:E.type===Or?Ae=t.DEPTH24_STENCIL8:Ae=t.DEPTH_COMPONENT16:E.type===or&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Br&&Ae===t.DEPTH_COMPONENT&&E.type!==gh&&E.type!==ar&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ar,Ue=s.convert(E.type)),E.format===Vs&&Ae===t.DEPTH_COMPONENT&&(Ae=t.DEPTH_STENCIL,E.type!==Or&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Or,Ue=s.convert(E.type))),yt&&(rt?n.texStorage2D(t.TEXTURE_2D,1,Ae,K.width,K.height):n.texImage2D(t.TEXTURE_2D,0,Ae,K.width,K.height,0,Ke,Ue,null));else if(E.isDataTexture)if(ze.length>0&&ot){rt&&yt&&n.texStorage2D(t.TEXTURE_2D,qe,Ae,ze[0].width,ze[0].height);for(let ie=0,P=ze.length;ie<P;ie++)pe=ze[ie],rt?n.texSubImage2D(t.TEXTURE_2D,ie,0,0,pe.width,pe.height,Ke,Ue,pe.data):n.texImage2D(t.TEXTURE_2D,ie,Ae,pe.width,pe.height,0,Ke,Ue,pe.data);E.generateMipmaps=!1}else rt?(yt&&n.texStorage2D(t.TEXTURE_2D,qe,Ae,K.width,K.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,K.width,K.height,Ke,Ue,K.data)):n.texImage2D(t.TEXTURE_2D,0,Ae,K.width,K.height,0,Ke,Ue,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&yt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,Ae,ze[0].width,ze[0].height,K.depth);for(let ie=0,P=ze.length;ie<P;ie++)pe=ze[ie],E.format!==Kn?Ke!==null?rt?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,K.depth,Ke,pe.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,Ae,pe.width,pe.height,K.depth,0,pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,K.depth,Ke,Ue,pe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,Ae,pe.width,pe.height,K.depth,0,Ke,Ue,pe.data)}else{rt&&yt&&n.texStorage2D(t.TEXTURE_2D,qe,Ae,ze[0].width,ze[0].height);for(let ie=0,P=ze.length;ie<P;ie++)pe=ze[ie],E.format!==Kn?Ke!==null?rt?n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,pe.width,pe.height,Ke,pe.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?n.texSubImage2D(t.TEXTURE_2D,ie,0,0,pe.width,pe.height,Ke,Ue,pe.data):n.texImage2D(t.TEXTURE_2D,ie,Ae,pe.width,pe.height,0,Ke,Ue,pe.data)}else if(E.isDataArrayTexture)rt?(yt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,Ae,K.width,K.height,K.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Ke,Ue,K.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ae,K.width,K.height,K.depth,0,Ke,Ue,K.data);else if(E.isData3DTexture)rt?(yt&&n.texStorage3D(t.TEXTURE_3D,qe,Ae,K.width,K.height,K.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Ke,Ue,K.data)):n.texImage3D(t.TEXTURE_3D,0,Ae,K.width,K.height,K.depth,0,Ke,Ue,K.data);else if(E.isFramebufferTexture){if(yt)if(rt)n.texStorage2D(t.TEXTURE_2D,qe,Ae,K.width,K.height);else{let ie=K.width,P=K.height;for(let ae=0;ae<qe;ae++)n.texImage2D(t.TEXTURE_2D,ae,Ae,ie,P,0,Ke,Ue,null),ie>>=1,P>>=1}}else if(ze.length>0&&ot){rt&&yt&&n.texStorage2D(t.TEXTURE_2D,qe,Ae,ze[0].width,ze[0].height);for(let ie=0,P=ze.length;ie<P;ie++)pe=ze[ie],rt?n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Ke,Ue,pe):n.texImage2D(t.TEXTURE_2D,ie,Ae,Ke,Ue,pe);E.generateMipmaps=!1}else rt?(yt&&n.texStorage2D(t.TEXTURE_2D,qe,Ae,K.width,K.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ke,Ue,K)):n.texImage2D(t.TEXTURE_2D,0,Ae,Ke,Ue,K);S(E,ot)&&v(Q),ve.__version=ee.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ye(T,E,k){if(E.image.length!==6)return;const Q=j(T,E),Z=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+k);const ee=i.get(Z);if(Z.version!==ee.__version||Q===!0){n.activeTexture(t.TEXTURE0+k);const ve=ct.getPrimaries(ct.workingColorSpace),le=E.colorSpace===Nn?null:ct.getPrimaries(E.colorSpace),de=E.colorSpace===Nn||ve===le?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,Ve=E.image[0]&&E.image[0].isDataTexture,K=[];for(let ie=0;ie<6;ie++)!Ce&&!Ve?K[ie]=_(E.image[ie],!1,!0,r.maxCubemapSize):K[ie]=Ve?E.image[ie].image:E.image[ie],K[ie]=He(E,K[ie]);const ot=K[0],Ke=m(ot)||o,Ue=s.convert(E.format,E.colorSpace),Ae=s.convert(E.type),pe=M(E.internalFormat,Ue,Ae,E.colorSpace),ze=o&&E.isVideoTexture!==!0,rt=ee.__version===void 0||Q===!0;let yt=C(E,ot,Ke);H(t.TEXTURE_CUBE_MAP,E,Ke);let qe;if(Ce){ze&&rt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,yt,pe,ot.width,ot.height);for(let ie=0;ie<6;ie++){qe=K[ie].mipmaps;for(let P=0;P<qe.length;P++){const ae=qe[P];E.format!==Kn?Ue!==null?ze?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P,0,0,ae.width,ae.height,Ue,ae.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P,pe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P,0,0,ae.width,ae.height,Ue,Ae,ae.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P,pe,ae.width,ae.height,0,Ue,Ae,ae.data)}}}else{qe=E.mipmaps,ze&&rt&&(qe.length>0&&yt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,yt,pe,K[0].width,K[0].height));for(let ie=0;ie<6;ie++)if(Ve){ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,K[ie].width,K[ie].height,Ue,Ae,K[ie].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,K[ie].width,K[ie].height,0,Ue,Ae,K[ie].data);for(let P=0;P<qe.length;P++){const oe=qe[P].image[ie].image;ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P+1,0,0,oe.width,oe.height,Ue,Ae,oe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P+1,pe,oe.width,oe.height,0,Ue,Ae,oe.data)}}else{ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,Ae,K[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,Ue,Ae,K[ie]);for(let P=0;P<qe.length;P++){const ae=qe[P];ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P+1,0,0,Ue,Ae,ae.image[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,P+1,pe,Ue,Ae,ae.image[ie])}}}S(E,Ke)&&v(t.TEXTURE_CUBE_MAP),ee.__version=Z.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ee(T,E,k,Q,Z,ee){const ve=s.convert(k.format,k.colorSpace),le=s.convert(k.type),de=M(k.internalFormat,ve,le,k.colorSpace);if(!i.get(E).__hasExternalTextures){const Ve=Math.max(1,E.width>>ee),K=Math.max(1,E.height>>ee);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,ee,de,Ve,K,E.depth,0,ve,le,null):n.texImage2D(Z,ee,de,Ve,K,0,ve,le,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),_e(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,Z,i.get(k).__webglTexture,0,Ne(E)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,Z,i.get(k).__webglTexture,ee),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(T,E,k){if(t.bindRenderbuffer(t.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let Q=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(k||_e(E)){const Z=E.depthTexture;Z&&Z.isDepthTexture&&(Z.type===or?Q=t.DEPTH_COMPONENT32F:Z.type===ar&&(Q=t.DEPTH_COMPONENT24));const ee=Ne(E);_e(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ee,Q,E.width,E.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,Q,E.width,E.height)}else t.renderbufferStorage(t.RENDERBUFFER,Q,E.width,E.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){const Q=Ne(E);k&&_e(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,t.DEPTH24_STENCIL8,E.width,E.height):_e(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q,t.DEPTH24_STENCIL8,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,T)}else{const Q=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let Z=0;Z<Q.length;Z++){const ee=Q[Z],ve=s.convert(ee.format,ee.colorSpace),le=s.convert(ee.type),de=M(ee.internalFormat,ve,le,ee.colorSpace),Ce=Ne(E);k&&_e(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ce,de,E.width,E.height):_e(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ce,de,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,de,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ke(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const Q=i.get(E.depthTexture).__webglTexture,Z=Ne(E);if(E.depthTexture.format===Br)_e(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Vs)_e(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(T){const E=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ke(E.__webglFramebuffer,T)}else if(k){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]=t.createRenderbuffer(),Oe(E.__webglDepthbuffer[Q],T,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=t.createRenderbuffer(),Oe(E.__webglDepthbuffer,T,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Je(T,E,k){const Q=i.get(T);E!==void 0&&Ee(Q.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&Le(T)}function O(T){const E=T.texture,k=i.get(T),Q=i.get(E);T.addEventListener("dispose",I),T.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=E.version,a.memory.textures++);const Z=T.isWebGLCubeRenderTarget===!0,ee=T.isWebGLMultipleRenderTargets===!0,ve=m(T)||o;if(Z){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(o&&E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let de=0;de<E.mipmaps.length;de++)k.__webglFramebuffer[le][de]=t.createFramebuffer()}else k.__webglFramebuffer[le]=t.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)k.__webglFramebuffer[le]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ee)if(r.drawBuffers){const le=T.texture;for(let de=0,Ce=le.length;de<Ce;de++){const Ve=i.get(le[de]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&_e(T)===!1){const le=ee?E:[E];k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<le.length;de++){const Ce=le[de];k.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[de]);const Ve=s.convert(Ce.format,Ce.colorSpace),K=s.convert(Ce.type),ot=M(Ce.internalFormat,Ve,K,Ce.colorSpace,T.isXRRenderTarget===!0),Ke=Ne(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke,ot,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,k.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),H(t.TEXTURE_CUBE_MAP,E,ve);for(let le=0;le<6;le++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let de=0;de<E.mipmaps.length;de++)Ee(k.__webglFramebuffer[le][de],T,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else Ee(k.__webglFramebuffer[le],T,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);S(E,ve)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ee){const le=T.texture;for(let de=0,Ce=le.length;de<Ce;de++){const Ve=le[de],K=i.get(Ve);n.bindTexture(t.TEXTURE_2D,K.__webglTexture),H(t.TEXTURE_2D,Ve,ve),Ee(k.__webglFramebuffer,T,Ve,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),S(Ve,ve)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let le=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?le=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(le,Q.__webglTexture),H(le,E,ve),o&&E.mipmaps&&E.mipmaps.length>0)for(let de=0;de<E.mipmaps.length;de++)Ee(k.__webglFramebuffer[de],T,E,t.COLOR_ATTACHMENT0,le,de);else Ee(k.__webglFramebuffer,T,E,t.COLOR_ATTACHMENT0,le,0);S(E,ve)&&v(le),n.unbindTexture()}T.depthBuffer&&Le(T)}function tn(T){const E=m(T)||o,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let Q=0,Z=k.length;Q<Z;Q++){const ee=k[Q];if(S(ee,E)){const ve=T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,le=i.get(ee).__webglTexture;n.bindTexture(ve,le),v(ve),n.unbindTexture()}}}function be(T){if(o&&T.samples>0&&_e(T)===!1){const E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,Q=T.height;let Z=t.COLOR_BUFFER_BIT;const ee=[],ve=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=i.get(T),de=T.isWebGLMultipleRenderTargets===!0;if(de)for(let Ce=0;Ce<E.length;Ce++)n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){ee.push(t.COLOR_ATTACHMENT0+Ce),T.depthBuffer&&ee.push(ve);const Ve=le.__ignoreDepthValues!==void 0?le.__ignoreDepthValues:!1;if(Ve===!1&&(T.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),de&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,le.__webglColorRenderbuffer[Ce]),Ve===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[ve]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[ve])),de){const K=i.get(E[Ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,K,0)}t.blitFramebuffer(0,0,k,Q,0,0,k,Q,Z,t.NEAREST),u&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ee)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<E.length;Ce++){n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,le.__webglColorRenderbuffer[Ce]);const Ve=i.get(E[Ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,Ve,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}}function Ne(T){return Math.min(r.maxSamples,T.samples)}function _e(T){const E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function St(T){const E=a.render.frame;c.get(T)!==E&&(c.set(T,E),T.update())}function He(T,E){const k=T.colorSpace,Q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===bu||k!==Vi&&k!==Nn&&(ct.getTransfer(k)===mt?o===!1?e.has("EXT_sRGB")===!0&&Q===Kn?(T.format=bu,T.minFilter=Dn,T.generateMipmaps=!1):E=r0.sRGBToLinear(E):(Q!==Kn||Z!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=F,this.setTexture2DArray=X,this.setTexture3D=W,this.setTextureCube=$,this.rebindTextures=Je,this.setupRenderTarget=O,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=_e}function PE(t,e,n){const i=n.isWebGL2;function r(s,a=Nn){let o;const l=ct.getTransfer(a);if(s===hr)return t.UNSIGNED_BYTE;if(s===Ym)return t.UNSIGNED_SHORT_4_4_4_4;if(s===Km)return t.UNSIGNED_SHORT_5_5_5_1;if(s===J1)return t.BYTE;if(s===Q1)return t.SHORT;if(s===gh)return t.UNSIGNED_SHORT;if(s===jm)return t.INT;if(s===ar)return t.UNSIGNED_INT;if(s===or)return t.FLOAT;if(s===Ba)return i?t.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===ev)return t.ALPHA;if(s===Kn)return t.RGBA;if(s===tv)return t.LUMINANCE;if(s===nv)return t.LUMINANCE_ALPHA;if(s===Br)return t.DEPTH_COMPONENT;if(s===Vs)return t.DEPTH_STENCIL;if(s===bu)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===iv)return t.RED;if(s===Zm)return t.RED_INTEGER;if(s===rv)return t.RG;if(s===Jm)return t.RG_INTEGER;if(s===Qm)return t.RGBA_INTEGER;if(s===Tc||s===bc||s===wc||s===Rc)if(l===mt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Tc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Tc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Vf||s===Wf||s===Xf||s===$f)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Vf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$f)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===e0)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===qf||s===jf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===qf)return l===mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===jf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Yf||s===Kf||s===Zf||s===Jf||s===Qf||s===ed||s===td||s===nd||s===id||s===rd||s===sd||s===ad||s===od||s===ld)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Yf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Kf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Zf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Jf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Qf)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ed)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===td)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===nd)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===id)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===rd)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sd)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ad)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===od)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ld)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cc||s===cd||s===ud)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Cc)return l===mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ud)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===sv||s===hd||s===fd||s===dd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Cc)return o.COMPRESSED_RED_RGTC1_EXT;if(s===hd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===fd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===dd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Or?i?t.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class DE extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Uo extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IE={type:"move"};class Jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const _ of e.hand.values()){const m=n.getJointPose(_,i),d=this._getHandJoint(u,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(IE)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Uo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class UE extends ta{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,g=null;const _=n.getContextAttributes();let m=null,d=null;const S=[],v=[],M=new $e;let C=null;const w=new Un;w.layers.enable(1),w.viewport=new bt;const b=new Un;b.layers.enable(2),b.viewport=new bt;const I=[w,b],x=new DE;x.layers.enable(1),x.layers.enable(2);let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=S[H];return j===void 0&&(j=new Jc,S[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=S[H];return j===void 0&&(j=new Jc,S[H]=j),j.getGripSpace()},this.getHand=function(H){let j=S[H];return j===void 0&&(j=new Jc,S[H]=j),j.getHandSpace()};function V(H){const j=v.indexOf(H.inputSource);if(j===-1)return;const se=S[j];se!==void 0&&(se.update(H.inputSource,H.frame,u||a),se.dispatchEvent({type:H.type,data:H.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",L);for(let H=0;H<S.length;H++){const j=v[H];j!==null&&(v[H]=null,S[H].disconnect(j))}A=null,D=null,e.setRenderTarget(m),p=null,f=null,h=null,r=null,d=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(H){u=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const j={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,j),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new $r(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let j=null,se=null,ye=null;_.depth&&(ye=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,j=_.stencil?Vs:Br,se=_.stencil?Or:ar);const Ee={colorFormat:n.RGBA8,depthFormat:ye,scaleFactor:s};h=new XRWebGLBinding(r,n),f=h.createProjectionLayer(Ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new $r(f.textureWidth,f.textureHeight,{format:Kn,type:hr,depthTexture:new _0(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Oe=e.properties.get(d);Oe.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function L(H){for(let j=0;j<H.removed.length;j++){const se=H.removed[j],ye=v.indexOf(se);ye>=0&&(v[ye]=null,S[ye].disconnect(se))}for(let j=0;j<H.added.length;j++){const se=H.added[j];let ye=v.indexOf(se);if(ye===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=v.length){v.push(se),ye=Oe;break}else if(v[Oe]===null){v[Oe]=se,ye=Oe;break}if(ye===-1)break}const Ee=S[ye];Ee&&Ee.connect(se)}}const R=new N,F=new N;function X(H,j,se){R.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(se.matrixWorld);const ye=R.distanceTo(F),Ee=j.projectionMatrix.elements,Oe=se.projectionMatrix.elements,ke=Ee[14]/(Ee[10]-1),Le=Ee[14]/(Ee[10]+1),Je=(Ee[9]+1)/Ee[5],O=(Ee[9]-1)/Ee[5],tn=(Ee[8]-1)/Ee[0],be=(Oe[8]+1)/Oe[0],Ne=ke*tn,_e=ke*be,St=ye/(-tn+be),He=St*-tn;j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(He),H.translateZ(St),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const T=ke+St,E=Le+St,k=Ne-He,Q=_e+(ye-He),Z=Je*Le/E*T,ee=O*Le/E*T;H.projectionMatrix.makePerspective(k,Q,Z,ee,T,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function W(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;x.near=b.near=w.near=H.near,x.far=b.far=w.far=H.far,(A!==x.near||D!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,D=x.far);const j=H.parent,se=x.cameras;W(x,j);for(let ye=0;ye<se.length;ye++)W(se[ye],j);se.length===2?X(x,w,b):x.projectionMatrix.copy(w.projectionMatrix),$(H,x,j)};function $(H,j,se){se===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ka*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)};let q=null;function J(H,j){if(c=j.getViewerPose(u||a),g=j,c!==null){const se=c.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ye=!1;se.length!==x.cameras.length&&(x.cameras.length=0,ye=!0);for(let Ee=0;Ee<se.length;Ee++){const Oe=se[Ee];let ke=null;if(p!==null)ke=p.getViewport(Oe);else{const Je=h.getViewSubImage(f,Oe);ke=Je.viewport,Ee===0&&(e.setRenderTargetTextures(d,Je.colorTexture,f.ignoreDepthValues?void 0:Je.depthStencilTexture),e.setRenderTarget(d))}let Le=I[Ee];Le===void 0&&(Le=new Un,Le.layers.enable(Ee),Le.viewport=new bt,I[Ee]=Le),Le.matrix.fromArray(Oe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Oe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ke.x,ke.y,ke.width,ke.height),Ee===0&&(x.matrix.copy(Le.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ye===!0&&x.cameras.push(Le)}}for(let se=0;se<S.length;se++){const ye=v[se],Ee=S[se];ye!==null&&Ee!==void 0&&Ee.update(ye,j,u||a)}q&&q(H,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const te=new g0;te.setAnimationLoop(J),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}}function NE(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,f0(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,S,v,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),c(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,v):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===_n&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===_n&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=e.get(d).envMap;if(S&&(m.envMap.value=S,m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const v=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,n(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=v*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FE(t,e,n,i){let r={},s={},a=[];const o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){const M=v.program;i.uniformBlockBinding(S,M)}function u(S,v){let M=r[S.id];M===void 0&&(g(S),M=c(S),r[S.id]=M,S.addEventListener("dispose",m));const C=v.program;i.updateUBOMapping(S,C);const w=e.render.frame;s[S.id]!==w&&(f(S),s[S.id]=w)}function c(S){const v=h();S.__bindingPointIndex=v;const M=t.createBuffer(),C=S.__size,w=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,C,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,M),M}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const v=r[S.id],M=S.uniforms,C=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let w=0,b=M.length;w<b;w++){const I=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,A=I.length;x<A;x++){const D=I[x];if(p(D,w,x,C)===!0){const V=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let L=0;for(let R=0;R<Y.length;R++){const F=Y[R],X=_(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,t.bufferSubData(t.UNIFORM_BUFFER,V+L,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,V,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(S,v,M,C){const w=S.value,b=v+"_"+M;if(C[b]===void 0)return typeof w=="number"||typeof w=="boolean"?C[b]=w:C[b]=w.clone(),!0;{const I=C[b];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[b]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(S){const v=S.uniforms;let M=0;const C=16;for(let b=0,I=v.length;b<I;b++){const x=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,D=x.length;A<D;A++){const V=x[A],Y=Array.isArray(V.value)?V.value:[V.value];for(let L=0,R=Y.length;L<R;L++){const F=Y[L],X=_(F),W=M%C;W!==0&&C-W<X.boundary&&(M+=C-W),V.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=X.storage}}}const w=M%C;return w>0&&(M+=C-w),S.__size=M,S.__cache={},this}function _(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const S in r)t.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:u,dispose:d}}class y0{constructor(e={}){const{canvas:n=Pv(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const d=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this._useLegacyLights=!1,this.toneMapping=ur,this.toneMappingExposure=1;const v=this;let M=!1,C=0,w=0,b=null,I=-1,x=null;const A=new bt,D=new bt;let V=null;const Y=new at(0);let L=0,R=n.width,F=n.height,X=1,W=null,$=null;const q=new bt(0,0,R,F),J=new bt(0,0,R,F);let te=!1;const H=new m0;let j=!1,se=!1,ye=null;const Ee=new jt,Oe=new $e,ke=new N,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Je(){return b===null?X:1}let O=i;function tn(y,U){for(let z=0;z<y.length;z++){const G=y[z],B=n.getContext(G,U);if(B!==null)return B}return null}try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${mh}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",P,!1),n.addEventListener("webglcontextcreationerror",ae,!1),O===null){const U=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&U.shift(),O=tn(U,y),O===null)throw tn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let be,Ne,_e,St,He,T,E,k,Q,Z,ee,ve,le,de,Ce,Ve,K,ot,Ke,Ue,Ae,pe,ze,rt;function yt(){be=new $x(O),Ne=new kx(O,be,e),be.init(Ne),pe=new PE(O,be,Ne),_e=new CE(O,be,Ne),St=new Yx(O),He=new mE,T=new LE(O,be,_e,He,Ne,pe,St),E=new Gx(v),k=new Xx(v),Q=new n2(O,Ne),ze=new Ox(O,be,Q,Ne),Z=new qx(O,Q,St,ze),ee=new Qx(O,Z,Q,St),Ke=new Jx(O,Ne,T),Ve=new zx(He),ve=new pE(v,E,k,be,Ne,ze,Ve),le=new NE(v,He),de=new _E,Ce=new yE(be,Ne),ot=new Fx(v,E,k,_e,ee,f,l),K=new RE(v,ee,Ne),rt=new FE(O,St,Ne,_e),Ue=new Bx(O,be,St,Ne),Ae=new jx(O,be,St,Ne),St.programs=ve.programs,v.capabilities=Ne,v.extensions=be,v.properties=He,v.renderLists=de,v.shadowMap=K,v.state=_e,v.info=St}yt();const qe=new UE(v,O);this.xr=qe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=be.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=be.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(R,F,!1))},this.getSize=function(y){return y.set(R,F)},this.setSize=function(y,U,z=!0){if(qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=y,F=U,n.width=Math.floor(y*X),n.height=Math.floor(U*X),z===!0&&(n.style.width=y+"px",n.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(R*X,F*X).floor()},this.setDrawingBufferSize=function(y,U,z){R=y,F=U,X=z,n.width=Math.floor(y*z),n.height=Math.floor(U*z),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(A)},this.getViewport=function(y){return y.copy(q)},this.setViewport=function(y,U,z,G){y.isVector4?q.set(y.x,y.y,y.z,y.w):q.set(y,U,z,G),_e.viewport(A.copy(q).multiplyScalar(X).floor())},this.getScissor=function(y){return y.copy(J)},this.setScissor=function(y,U,z,G){y.isVector4?J.set(y.x,y.y,y.z,y.w):J.set(y,U,z,G),_e.scissor(D.copy(J).multiplyScalar(X).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(y){_e.setScissorTest(te=y)},this.setOpaqueSort=function(y){W=y},this.setTransparentSort=function(y){$=y},this.getClearColor=function(y){return y.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(y=!0,U=!0,z=!0){let G=0;if(y){let B=!1;if(b!==null){const ue=b.texture.format;B=ue===Qm||ue===Jm||ue===Zm}if(B){const ue=b.texture.type,xe=ue===hr||ue===ar||ue===gh||ue===Or||ue===Ym||ue===Km,Re=ot.getClearColor(),De=ot.getClearAlpha(),We=Re.r,Fe=Re.g,Be=Re.b;xe?(p[0]=We,p[1]=Fe,p[2]=Be,p[3]=De,O.clearBufferuiv(O.COLOR,0,p)):(g[0]=We,g[1]=Fe,g[2]=Be,g[3]=De,O.clearBufferiv(O.COLOR,0,g))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT),z&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",P,!1),n.removeEventListener("webglcontextcreationerror",ae,!1),de.dispose(),Ce.dispose(),He.dispose(),E.dispose(),k.dispose(),ee.dispose(),ze.dispose(),rt.dispose(),ve.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",nn),qe.removeEventListener("sessionend",dt),ye&&(ye.dispose(),ye=null),rn.stop()};function ie(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const y=St.autoReset,U=K.enabled,z=K.autoUpdate,G=K.needsUpdate,B=K.type;yt(),St.autoReset=y,K.enabled=U,K.autoUpdate=z,K.needsUpdate=G,K.type=B}function ae(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function oe(y){const U=y.target;U.removeEventListener("dispose",oe),Pe(U)}function Pe(y){we(y),He.remove(y)}function we(y){const U=He.get(y).programs;U!==void 0&&(U.forEach(function(z){ve.releaseProgram(z)}),y.isShaderMaterial&&ve.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,z,G,B,ue){U===null&&(U=Le);const xe=B.isMesh&&B.matrixWorld.determinant()<0,Re=d1(y,U,z,G,B);_e.setMaterial(G,xe);let De=z.index,We=1;if(G.wireframe===!0){if(De=Z.getWireframeAttribute(z),De===void 0)return;We=2}const Fe=z.drawRange,Be=z.attributes.position;let Rt=Fe.start*We,Sn=(Fe.start+Fe.count)*We;ue!==null&&(Rt=Math.max(Rt,ue.start*We),Sn=Math.min(Sn,(ue.start+ue.count)*We)),De!==null?(Rt=Math.max(Rt,0),Sn=Math.min(Sn,De.count)):Be!=null&&(Rt=Math.max(Rt,0),Sn=Math.min(Sn,Be.count));const $t=Sn-Rt;if($t<0||$t===1/0)return;ze.setup(B,G,Re,z,De);let Mi,Et=Ue;if(De!==null&&(Mi=Q.get(De),Et=Ae,Et.setIndex(Mi)),B.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*Je()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(B.isLine){let je=G.linewidth;je===void 0&&(je=1),_e.setLineWidth(je*Je()),B.isLineSegments?Et.setMode(O.LINES):B.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else B.isPoints?Et.setMode(O.POINTS):B.isSprite&&Et.setMode(O.TRIANGLES);if(B.isBatchedMesh)Et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Et.renderInstances(Rt,$t,B.count);else if(z.isInstancedBufferGeometry){const je=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Sc=Math.min(z.instanceCount,je);Et.renderInstances(Rt,$t,Sc)}else Et.render(Rt,$t)};function ht(y,U,z){y.transparent===!0&&y.side===Pi&&y.forceSinglePass===!1?(y.side=_n,y.needsUpdate=!0,uo(y,U,z),y.side=dr,y.needsUpdate=!0,uo(y,U,z),y.side=Pi):uo(y,U,z)}this.compile=function(y,U,z=null){z===null&&(z=y),m=Ce.get(z),m.init(),S.push(m),z.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),y!==z&&y.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(v._useLegacyLights);const G=new Set;return y.traverse(function(B){const ue=B.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){const Re=ue[xe];ht(Re,z,B),G.add(Re)}else ht(ue,z,B),G.add(ue)}),S.pop(),m=null,G},this.compileAsync=function(y,U,z=null){const G=this.compile(y,U,z);return new Promise(B=>{function ue(){if(G.forEach(function(xe){He.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){B(y);return}setTimeout(ue,10)}be.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ft=null;function Xt(y){ft&&ft(y)}function nn(){rn.stop()}function dt(){rn.start()}const rn=new g0;rn.setAnimationLoop(Xt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(y){ft=y,qe.setAnimationLoop(y),y===null?rn.stop():rn.start()},qe.addEventListener("sessionstart",nn),qe.addEventListener("sessionend",dt),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(U),U=qe.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,b),m=Ce.get(y,S.length),m.init(),S.push(m),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(Ee),se=this.localClippingEnabled,j=Ve.init(this.clippingPlanes,se),_=de.get(y,d.length),_.init(),d.push(_),ri(y,U,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(W,$),this.info.render.frame++,j===!0&&Ve.beginShadows();const z=m.state.shadowsArray;if(K.render(z,y,U),j===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(_,y),m.setupLights(v._useLegacyLights),U.isArrayCamera){const G=U.cameras;for(let B=0,ue=G.length;B<ue;B++){const xe=G[B];Pf(_,y,xe,xe.viewport)}}else Pf(_,y,U);b!==null&&(T.updateMultisampleRenderTarget(b),T.updateRenderTargetMipmap(b)),y.isScene===!0&&y.onAfterRender(v,y,U),ze.resetDefaultState(),I=-1,x=null,S.pop(),S.length>0?m=S[S.length-1]:m=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function ri(y,U,z,G){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||H.intersectsSprite(y)){G&&ke.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ee);const xe=ee.update(y),Re=y.material;Re.visible&&_.push(y,xe,Re,z,ke.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||H.intersectsObject(y))){const xe=ee.update(y),Re=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ke.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ke.copy(xe.boundingSphere.center)),ke.applyMatrix4(y.matrixWorld).applyMatrix4(Ee)),Array.isArray(Re)){const De=xe.groups;for(let We=0,Fe=De.length;We<Fe;We++){const Be=De[We],Rt=Re[Be.materialIndex];Rt&&Rt.visible&&_.push(y,xe,Rt,z,ke.z,Be)}}else Re.visible&&_.push(y,xe,Re,z,ke.z,null)}}const ue=y.children;for(let xe=0,Re=ue.length;xe<Re;xe++)ri(ue[xe],U,z,G)}function Pf(y,U,z,G){const B=y.opaque,ue=y.transmissive,xe=y.transparent;m.setupLightsView(z),j===!0&&Ve.setGlobalState(v.clippingPlanes,z),ue.length>0&&f1(B,ue,U,z),G&&_e.viewport(A.copy(G)),B.length>0&&co(B,U,z),ue.length>0&&co(ue,U,z),xe.length>0&&co(xe,U,z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function f1(y,U,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;const ue=Ne.isWebGL2;ye===null&&(ye=new $r(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Ba:hr,minFilter:Oa,samples:ue?4:0})),v.getDrawingBufferSize(Oe),ue?ye.setSize(Oe.x,Oe.y):ye.setSize(hl(Oe.x),hl(Oe.y));const xe=v.getRenderTarget();v.setRenderTarget(ye),v.getClearColor(Y),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();const Re=v.toneMapping;v.toneMapping=ur,co(y,z,G),T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye);let De=!1;for(let We=0,Fe=U.length;We<Fe;We++){const Be=U[We],Rt=Be.object,Sn=Be.geometry,$t=Be.material,Mi=Be.group;if($t.side===Pi&&Rt.layers.test(G.layers)){const Et=$t.side;$t.side=_n,$t.needsUpdate=!0,Df(Rt,z,G,Sn,$t,Mi),$t.side=Et,$t.needsUpdate=!0,De=!0}}De===!0&&(T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye)),v.setRenderTarget(xe),v.setClearColor(Y,L),v.toneMapping=Re}function co(y,U,z){const G=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ue=y.length;B<ue;B++){const xe=y[B],Re=xe.object,De=xe.geometry,We=G===null?xe.material:G,Fe=xe.group;Re.layers.test(z.layers)&&Df(Re,U,z,De,We,Fe)}}function Df(y,U,z,G,B,ue){y.onBeforeRender(v,U,z,G,B,ue),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(v,U,z,G,y,ue),B.transparent===!0&&B.side===Pi&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,v.renderBufferDirect(z,U,G,B,y,ue),B.side=dr,B.needsUpdate=!0,v.renderBufferDirect(z,U,G,B,y,ue),B.side=Pi):v.renderBufferDirect(z,U,G,B,y,ue),y.onAfterRender(v,U,z,G,B,ue)}function uo(y,U,z){U.isScene!==!0&&(U=Le);const G=He.get(y),B=m.state.lights,ue=m.state.shadowsArray,xe=B.state.version,Re=ve.getParameters(y,B.state,ue,U,z),De=ve.getProgramCacheKey(Re);let We=G.programs;G.environment=y.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(y.isMeshStandardMaterial?k:E).get(y.envMap||G.environment),We===void 0&&(y.addEventListener("dispose",oe),We=new Map,G.programs=We);let Fe=We.get(De);if(Fe!==void 0){if(G.currentProgram===Fe&&G.lightsStateVersion===xe)return Uf(y,Re),Fe}else Re.uniforms=ve.getUniforms(y),y.onBuild(z,Re,v),y.onBeforeCompile(Re,v),Fe=ve.acquireProgram(Re,De),We.set(De,Fe),G.uniforms=Re.uniforms;const Be=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Be.clippingPlanes=Ve.uniform),Uf(y,Re),G.needsLights=m1(y),G.lightsStateVersion=xe,G.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Fe,G.uniformsList=null,Fe}function If(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=Ko.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Uf(y,U){const z=He.get(y);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function d1(y,U,z,G,B){U.isScene!==!0&&(U=Le),T.resetTextureUnits();const ue=U.fog,xe=G.isMeshStandardMaterial?U.environment:null,Re=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Vi,De=(G.isMeshStandardMaterial?k:E).get(G.envMap||xe),We=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Fe=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!z.morphAttributes.position,Rt=!!z.morphAttributes.normal,Sn=!!z.morphAttributes.color;let $t=ur;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&($t=v.toneMapping);const Mi=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Et=Mi!==void 0?Mi.length:0,je=He.get(G),Sc=m.state.lights;if(j===!0&&(se===!0||y!==x)){const wn=y===x&&G.id===I;Ve.setState(G,y,wn)}let At=!1;G.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Sc.state.version||je.outputColorSpace!==Re||B.isBatchedMesh&&je.batching===!1||!B.isBatchedMesh&&je.batching===!0||B.isInstancedMesh&&je.instancing===!1||!B.isInstancedMesh&&je.instancing===!0||B.isSkinnedMesh&&je.skinning===!1||!B.isSkinnedMesh&&je.skinning===!0||B.isInstancedMesh&&je.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&je.instancingColor===!1&&B.instanceColor!==null||je.envMap!==De||G.fog===!0&&je.fog!==ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Ve.numPlanes||je.numIntersection!==Ve.numIntersection)||je.vertexAlphas!==We||je.vertexTangents!==Fe||je.morphTargets!==Be||je.morphNormals!==Rt||je.morphColors!==Sn||je.toneMapping!==$t||Ne.isWebGL2===!0&&je.morphTargetsCount!==Et)&&(At=!0):(At=!0,je.__version=G.version);let Mr=je.currentProgram;At===!0&&(Mr=uo(G,U,B));let Nf=!1,fa=!1,Ec=!1;const Zt=Mr.getUniforms(),yr=je.uniforms;if(_e.useProgram(Mr.program)&&(Nf=!0,fa=!0,Ec=!0),G.id!==I&&(I=G.id,fa=!0),Nf||x!==y){Zt.setValue(O,"projectionMatrix",y.projectionMatrix),Zt.setValue(O,"viewMatrix",y.matrixWorldInverse);const wn=Zt.map.cameraPosition;wn!==void 0&&wn.setValue(O,ke.setFromMatrixPosition(y.matrixWorld)),Ne.logarithmicDepthBuffer&&Zt.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Zt.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,fa=!0,Ec=!0)}if(B.isSkinnedMesh){Zt.setOptional(O,B,"bindMatrix"),Zt.setOptional(O,B,"bindMatrixInverse");const wn=B.skeleton;wn&&(Ne.floatVertexTextures?(wn.boneTexture===null&&wn.computeBoneTexture(),Zt.setValue(O,"boneTexture",wn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Zt.setOptional(O,B,"batchingTexture"),Zt.setValue(O,"batchingTexture",B._matricesTexture,T));const Mc=z.morphAttributes;if((Mc.position!==void 0||Mc.normal!==void 0||Mc.color!==void 0&&Ne.isWebGL2===!0)&&Ke.update(B,z,Mr),(fa||je.receiveShadow!==B.receiveShadow)&&(je.receiveShadow=B.receiveShadow,Zt.setValue(O,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yr.envMap.value=De,yr.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),fa&&(Zt.setValue(O,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&p1(yr,Ec),ue&&G.fog===!0&&le.refreshFogUniforms(yr,ue),le.refreshMaterialUniforms(yr,G,X,F,ye),Ko.upload(O,If(je),yr,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ko.upload(O,If(je),yr,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Zt.setValue(O,"center",B.center),Zt.setValue(O,"modelViewMatrix",B.modelViewMatrix),Zt.setValue(O,"normalMatrix",B.normalMatrix),Zt.setValue(O,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const wn=G.uniformsGroups;for(let yc=0,g1=wn.length;yc<g1;yc++)if(Ne.isWebGL2){const Ff=wn[yc];rt.update(Ff,Mr),rt.bind(Ff,Mr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Mr}function p1(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function m1(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(y,U,z){He.get(y.texture).__webglTexture=U,He.get(y.depthTexture).__webglTexture=z;const G=He.get(y);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,U){const z=He.get(y);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,z=0){b=y,C=U,w=z;let G=!0,B=null,ue=!1,xe=!1;if(y){const De=He.get(y);De.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(O.FRAMEBUFFER,null),G=!1):De.__webglFramebuffer===void 0?T.setupRenderTarget(y):De.__hasExternalTextures&&T.rebindTextures(y,He.get(y.texture).__webglTexture,He.get(y.depthTexture).__webglTexture);const We=y.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(xe=!0);const Fe=He.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?B=Fe[U][z]:B=Fe[U],ue=!0):Ne.isWebGL2&&y.samples>0&&T.useMultisampledRTT(y)===!1?B=He.get(y).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[z]:B=Fe,A.copy(y.viewport),D.copy(y.scissor),V=y.scissorTest}else A.copy(q).multiplyScalar(X).floor(),D.copy(J).multiplyScalar(X).floor(),V=te;if(_e.bindFramebuffer(O.FRAMEBUFFER,B)&&Ne.drawBuffers&&G&&_e.drawBuffers(y,B),_e.viewport(A),_e.scissor(D),_e.setScissorTest(V),ue){const De=He.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,De.__webglTexture,z)}else if(xe){const De=He.get(y.texture),We=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.__webglTexture,z||0,We)}I=-1},this.readRenderTargetPixels=function(y,U,z,G,B,ue,xe){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){_e.bindFramebuffer(O.FRAMEBUFFER,Re);try{const De=y.texture,We=De.format,Fe=De.type;if(We!==Kn&&pe.convert(We)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Be=Fe===Ba&&(be.has("EXT_color_buffer_half_float")||Ne.isWebGL2&&be.has("EXT_color_buffer_float"));if(Fe!==hr&&pe.convert(Fe)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===or&&(Ne.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-G&&z>=0&&z<=y.height-B&&O.readPixels(U,z,G,B,pe.convert(We),pe.convert(Fe),ue)}finally{const De=b!==null?He.get(b).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.copyFramebufferToTexture=function(y,U,z=0){const G=Math.pow(2,-z),B=Math.floor(U.image.width*G),ue=Math.floor(U.image.height*G);T.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,z,0,0,y.x,y.y,B,ue),_e.unbindTexture()},this.copyTextureToTexture=function(y,U,z,G=0){const B=U.image.width,ue=U.image.height,xe=pe.convert(z.format),Re=pe.convert(z.type);T.setTexture2D(z,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment),U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,G,y.x,y.y,B,ue,xe,Re,U.image.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,G,y.x,y.y,U.mipmaps[0].width,U.mipmaps[0].height,xe,U.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,G,y.x,y.y,xe,Re,U.image),G===0&&z.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(y,U,z,G,B=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ue=y.max.x-y.min.x+1,xe=y.max.y-y.min.y+1,Re=y.max.z-y.min.z+1,De=pe.convert(G.format),We=pe.convert(G.type);let Fe;if(G.isData3DTexture)T.setTexture3D(G,0),Fe=O.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)T.setTexture2DArray(G,0),Fe=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const Be=O.getParameter(O.UNPACK_ROW_LENGTH),Rt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Sn=O.getParameter(O.UNPACK_SKIP_PIXELS),$t=O.getParameter(O.UNPACK_SKIP_ROWS),Mi=O.getParameter(O.UNPACK_SKIP_IMAGES),Et=z.isCompressedTexture?z.mipmaps[B]:z.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,y.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,y.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,y.min.z),z.isDataTexture||z.isData3DTexture?O.texSubImage3D(Fe,B,U.x,U.y,U.z,ue,xe,Re,De,We,Et.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Fe,B,U.x,U.y,U.z,ue,xe,Re,De,Et.data)):O.texSubImage3D(Fe,B,U.x,U.y,U.z,ue,xe,Re,De,We,Et),O.pixelStorei(O.UNPACK_ROW_LENGTH,Be),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Sn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Mi),B===0&&G.generateMipmaps&&O.generateMipmap(Fe),_e.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){C=0,w=0,b=null,_e.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===_h?"display-p3":"srgb",n.unpackColorSpace=ct.workingColorSpace===Xl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Yt?kr:t0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===kr?Yt:Vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class OE extends y0{}OE.prototype.isWebGL1Renderer=!0;class BE extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class kE{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Tu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new N;class dl{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.applyMatrix4(e),this.setXYZ(n,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.applyNormalMatrix(e),this.setXYZ(n,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.transformDirection(e),this.setXYZ(n,sn.x,sn.y,sn.z);return this}setX(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=oi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=oi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=oi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=oi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Zn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class A0 extends Za{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ms;const _a=new N,ys=new N,As=new N,Ts=new $e,va=new $e,T0=new jt,No=new N,xa=new N,Fo=new N,np=new $e,Qc=new $e,ip=new $e;class zE extends xn{constructor(e=new A0){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new $i;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kE(n,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new dl(i,3,0,!1)),Ms.setAttribute("uv",new dl(i,2,3,!1))}this.geometry=Ms,this.material=e,this.center=new $e(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),T0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-As.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Oo(No.set(-.5,-.5,0),As,a,ys,r,s),Oo(xa.set(.5,-.5,0),As,a,ys,r,s),Oo(Fo.set(.5,.5,0),As,a,ys,r,s),np.set(0,0),Qc.set(1,0),ip.set(1,1);let o=e.ray.intersectTriangle(No,xa,Fo,!1,_a);if(o===null&&(Oo(xa.set(-.5,.5,0),As,a,ys,r,s),Qc.set(0,1),o=e.ray.intersectTriangle(No,Fo,xa,!1,_a),o===null))return;const l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||n.push({distance:l,point:_a.clone(),uv:In.getInterpolation(_a,No,xa,Fo,np,Qc,ip,new $e),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Oo(t,e,n,i,r,s){Ts.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(va.x=s*Ts.x-r*Ts.y,va.y=r*Ts.x+s*Ts.y):va.copy(Ts),t.copy(e),t.x+=va.x,t.y+=va.y,t.applyMatrix4(T0)}class b0 extends vn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mh extends $i{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),u(i),c(),this.setAttribute("position",new ui(s,3)),this.setAttribute("normal",new ui(s.slice(),3)),this.setAttribute("uv",new ui(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const v=new N,M=new N,C=new N;for(let w=0;w<n.length;w+=3)p(n[w+0],v),p(n[w+1],M),p(n[w+2],C),l(v,M,C,S)}function l(S,v,M,C){const w=C+1,b=[];for(let I=0;I<=w;I++){b[I]=[];const x=S.clone().lerp(M,I/w),A=v.clone().lerp(M,I/w),D=w-I;for(let V=0;V<=D;V++)V===0&&I===w?b[I][V]=x:b[I][V]=x.clone().lerp(A,V/D)}for(let I=0;I<w;I++)for(let x=0;x<2*(w-I)-1;x++){const A=Math.floor(x/2);x%2===0?(f(b[I][A+1]),f(b[I+1][A]),f(b[I][A])):(f(b[I][A+1]),f(b[I+1][A+1]),f(b[I+1][A]))}}function u(S){const v=new N;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(S),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function c(){const S=new N;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];const M=m(S)/2/Math.PI+.5,C=d(S)/Math.PI+.5;a.push(M,1-C)}g(),h()}function h(){for(let S=0;S<a.length;S+=6){const v=a[S+0],M=a[S+2],C=a[S+4],w=Math.max(v,M,C),b=Math.min(v,M,C);w>.9&&b<.1&&(v<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,v){const M=S*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){const S=new N,v=new N,M=new N,C=new N,w=new $e,b=new $e,I=new $e;for(let x=0,A=0;x<s.length;x+=9,A+=6){S.set(s[x+0],s[x+1],s[x+2]),v.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),w.set(a[A+0],a[A+1]),b.set(a[A+2],a[A+3]),I.set(a[A+4],a[A+5]),C.copy(S).add(v).add(M).divideScalar(3);const D=m(C);_(w,A+0,S,D),_(b,A+2,v,D),_(I,A+4,M,D)}}function _(S,v,M,C){C<0&&S.x===1&&(a[v]=S.x-1),M.x===0&&M.z===0&&(a[v]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mh(e.vertices,e.indices,e.radius,e.details)}}class yh extends Mh{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new yh(e.radius,e.detail)}}class GE{constructor(e,n,i=0,r=1/0){this.ray=new o0(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new xh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(e,n=!0,i=[]){return Cu(e,this,i,n),i.sort(rp),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Cu(e[r],this,i,n);return i.sort(rp),i}}function rp(t,e){return t.distance-e.distance}function Cu(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),i===!0){const r=t.children;for(let s=0,a=r.length;s<a;s++)Cu(r[s],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mh);function Zo(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function HE(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function w0(t){let e,n,i;t.length!==2?(e=Zo,n=(o,l)=>Zo(t(o),l),i=(o,l)=>t(o)-l):(e=t===Zo||t===HE?t:VE,n=t,i=t);function r(o,l,u=0,c=o.length){if(u<c){if(e(l,l)!==0)return c;do{const h=u+c>>>1;n(o[h],l)<0?u=h+1:c=h}while(u<c)}return u}function s(o,l,u=0,c=o.length){if(u<c){if(e(l,l)!==0)return c;do{const h=u+c>>>1;n(o[h],l)<=0?u=h+1:c=h}while(u<c)}return u}function a(o,l,u=0,c=o.length){const h=r(o,l,u,c-1);return h>u&&i(o[h-1],l)>-i(o[h],l)?h-1:h}return{left:r,center:a,right:s}}function VE(){return 0}function WE(t){return t===null?NaN:+t}w0(Zo);w0(WE).center;class qr{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){const n=this._partials;let i=0;for(let r=0;r<this._n&&r<32;r++){const s=n[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(n[i++]=o),e=a}return n[i]=e,this._n=i+1,this}valueOf(){const e=this._partials;let n=this._n,i,r,s,a=0;if(n>0){for(a=e[--n];n>0&&(i=a,r=e[--n],a=i+r,s=r-(a-i),!s););n>0&&(s<0&&e[n-1]<0||s>0&&e[n-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}}function*XE(t){for(const e of t)yield*e}function R0(t){return Array.from(XE(t))}var pt=1e-6,et=Math.PI,On=et/2,sp=et/4,zn=et*2,Ri=180/et,An=et/180,Mt=Math.abs,$E=Math.atan,za=Math.atan2,Ct=Math.cos,Lt=Math.sin,qE=Math.sign||function(t){return t>0?1:t<0?-1:0},Jr=Math.sqrt;function jE(t){return t>1?0:t<-1?et:Math.acos(t)}function Ga(t){return t>1?On:t<-1?-On:Math.asin(t)}function Bn(){}function pl(t,e){t&&op.hasOwnProperty(t.type)&&op[t.type](t,e)}var ap={Feature:function(t,e){pl(t.geometry,e)},FeatureCollection:function(t,e){for(var n=t.features,i=-1,r=n.length;++i<r;)pl(n[i].geometry,e)}},op={Sphere:function(t,e){e.sphere()},Point:function(t,e){t=t.coordinates,e.point(t[0],t[1],t[2])},MultiPoint:function(t,e){for(var n=t.coordinates,i=-1,r=n.length;++i<r;)t=n[i],e.point(t[0],t[1],t[2])},LineString:function(t,e){Lu(t.coordinates,e,0)},MultiLineString:function(t,e){for(var n=t.coordinates,i=-1,r=n.length;++i<r;)Lu(n[i],e,0)},Polygon:function(t,e){lp(t.coordinates,e)},MultiPolygon:function(t,e){for(var n=t.coordinates,i=-1,r=n.length;++i<r;)lp(n[i],e)},GeometryCollection:function(t,e){for(var n=t.geometries,i=-1,r=n.length;++i<r;)pl(n[i],e)}};function Lu(t,e,n){var i=-1,r=t.length-n,s;for(e.lineStart();++i<r;)s=t[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function lp(t,e){var n=-1,i=t.length;for(e.polygonStart();++n<i;)Lu(t[n],e,1);e.polygonEnd()}function Cs(t,e){t&&ap.hasOwnProperty(t.type)?ap[t.type](t,e):pl(t,e)}function Pu(t){return[za(t[1],t[0]),Ga(t[2])]}function Xs(t){var e=t[0],n=t[1],i=Ct(n);return[i*Ct(e),i*Lt(e),Lt(n)]}function Bo(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function ml(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function eu(t,e){t[0]+=e[0],t[1]+=e[1],t[2]+=e[2]}function ko(t,e){return[t[0]*e,t[1]*e,t[2]*e]}function Du(t){var e=Jr(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);t[0]/=e,t[1]/=e,t[2]/=e}function Iu(t,e){function n(i,r){return i=t(i,r),e(i[0],i[1])}return t.invert&&e.invert&&(n.invert=function(i,r){return i=e.invert(i,r),i&&t.invert(i[0],i[1])}),n}function Uu(t,e){return Mt(t)>et&&(t-=Math.round(t/zn)*zn),[t,e]}Uu.invert=Uu;function YE(t,e,n){return(t%=zn)?e||n?Iu(up(t),hp(e,n)):up(t):e||n?hp(e,n):Uu}function cp(t){return function(e,n){return e+=t,Mt(e)>et&&(e-=Math.round(e/zn)*zn),[e,n]}}function up(t){var e=cp(t);return e.invert=cp(-t),e}function hp(t,e){var n=Ct(t),i=Lt(t),r=Ct(e),s=Lt(e);function a(o,l){var u=Ct(l),c=Ct(o)*u,h=Lt(o)*u,f=Lt(l),p=f*n+c*i;return[za(h*r-p*s,c*n-f*i),Ga(p*r+h*s)]}return a.invert=function(o,l){var u=Ct(l),c=Ct(o)*u,h=Lt(o)*u,f=Lt(l),p=f*r-h*s;return[za(h*r+f*s,c*n+p*i),Ga(p*n-c*i)]},a}function KE(t,e,n,i,r,s){if(n){var a=Ct(e),o=Lt(e),l=i*n;r==null?(r=e+i*zn,s=e-l/2):(r=fp(a,r),s=fp(a,s),(i>0?r<s:r>s)&&(r+=i*zn));for(var u,c=r;i>0?c>s:c<s;c-=l)u=Pu([a,-o*Ct(c),-o*Lt(c)]),t.point(u[0],u[1])}}function fp(t,e){e=Xs(e),e[0]-=t,Du(e);var n=jE(-e[1]);return((-e[2]<0?-n:n)+zn-pt)%zn}function C0(){var t=[],e;return{point:function(n,i,r){e.push([n,i,r])},lineStart:function(){t.push(e=[])},lineEnd:Bn,rejoin:function(){t.length>1&&t.push(t.pop().concat(t.shift()))},result:function(){var n=t;return t=[],e=null,n}}}function Jo(t,e){return Mt(t[0]-e[0])<pt&&Mt(t[1]-e[1])<pt}function zo(t,e,n,i){this.x=t,this.z=e,this.o=n,this.e=i,this.v=!1,this.n=this.p=null}function L0(t,e,n,i,r){var s=[],a=[],o,l;if(t.forEach(function(g){if(!((_=g.length-1)<=0)){var _,m=g[0],d=g[_],S;if(Jo(m,d)){if(!m[2]&&!d[2]){for(r.lineStart(),o=0;o<_;++o)r.point((m=g[o])[0],m[1]);r.lineEnd();return}d[0]+=2*pt}s.push(S=new zo(m,g,null,!0)),a.push(S.o=new zo(m,null,S,!1)),s.push(S=new zo(d,g,null,!1)),a.push(S.o=new zo(d,null,S,!0))}}),!!s.length){for(a.sort(e),dp(s),dp(a),o=0,l=a.length;o<l;++o)a[o].e=n=!n;for(var u=s[0],c,h;;){for(var f=u,p=!0;f.v;)if((f=f.n)===u)return;c=f.z,r.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(o=0,l=c.length;o<l;++o)r.point((h=c[o])[0],h[1]);else i(f.x,f.n.x,1,r);f=f.n}else{if(p)for(c=f.p.z,o=c.length-1;o>=0;--o)r.point((h=c[o])[0],h[1]);else i(f.x,f.p.x,-1,r);f=f.p}f=f.o,c=f.z,p=!p}while(!f.v);r.lineEnd()}}}function dp(t){if(e=t.length){for(var e,n=0,i=t[0],r;++n<e;)i.n=r=t[n],r.p=i,i=r;i.n=r=t[0],r.p=i}}function tu(t){return Mt(t[0])<=et?t[0]:qE(t[0])*((Mt(t[0])+et)%zn-et)}function ZE(t,e){var n=tu(e),i=e[1],r=Lt(i),s=[Lt(n),-Ct(n),0],a=0,o=0,l=new qr;r===1?i=On+pt:r===-1&&(i=-On-pt);for(var u=0,c=t.length;u<c;++u)if(f=(h=t[u]).length)for(var h,f,p=h[f-1],g=tu(p),_=p[1]/2+sp,m=Lt(_),d=Ct(_),S=0;S<f;++S,g=M,m=w,d=b,p=v){var v=h[S],M=tu(v),C=v[1]/2+sp,w=Lt(C),b=Ct(C),I=M-g,x=I>=0?1:-1,A=x*I,D=A>et,V=m*w;if(l.add(za(V*x*Lt(A),d*b+V*Ct(A))),a+=D?I+x*zn:I,D^g>=n^M>=n){var Y=ml(Xs(p),Xs(v));Du(Y);var L=ml(s,Y);Du(L);var R=(D^I>=0?-1:1)*Ga(L[2]);(i>R||i===R&&(Y[0]||Y[1]))&&(o+=D^I>=0?1:-1)}}return(a<-pt||a<pt&&l<-1e-12)^o&1}function P0(t,e,n,i){return function(r){var s=e(r),a=C0(),o=e(a),l=!1,u,c,h,f={point:p,lineStart:_,lineEnd:m,polygonStart:function(){f.point=d,f.lineStart=S,f.lineEnd=v,c=[],u=[]},polygonEnd:function(){f.point=p,f.lineStart=_,f.lineEnd=m,c=R0(c);var M=ZE(u,i);c.length?(l||(r.polygonStart(),l=!0),L0(c,QE,M,n,r)):M&&(l||(r.polygonStart(),l=!0),r.lineStart(),n(null,null,1,r),r.lineEnd()),l&&(r.polygonEnd(),l=!1),c=u=null},sphere:function(){r.polygonStart(),r.lineStart(),n(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function p(M,C){t(M,C)&&r.point(M,C)}function g(M,C){s.point(M,C)}function _(){f.point=g,s.lineStart()}function m(){f.point=p,s.lineEnd()}function d(M,C){h.push([M,C]),o.point(M,C)}function S(){o.lineStart(),h=[]}function v(){d(h[0][0],h[0][1]),o.lineEnd();var M=o.clean(),C=a.result(),w,b=C.length,I,x,A;if(h.pop(),u.push(h),h=null,!!b){if(M&1){if(x=C[0],(I=x.length-1)>0){for(l||(r.polygonStart(),l=!0),r.lineStart(),w=0;w<I;++w)r.point((A=x[w])[0],A[1]);r.lineEnd()}return}b>1&&M&2&&C.push(C.pop().concat(C.shift())),c.push(C.filter(JE))}}return f}}function JE(t){return t.length>1}function QE(t,e){return((t=t.x)[0]<0?t[1]-On-pt:On-t[1])-((e=e.x)[0]<0?e[1]-On-pt:On-e[1])}var pp=P0(function(){return!0},eM,nM,[-et,-On]);function eM(t){var e=NaN,n=NaN,i=NaN,r;return{lineStart:function(){t.lineStart(),r=1},point:function(s,a){var o=s>0?et:-et,l=Mt(s-e);Mt(l-et)<pt?(t.point(e,n=(n+a)/2>0?On:-On),t.point(i,n),t.lineEnd(),t.lineStart(),t.point(o,n),t.point(s,n),r=0):i!==o&&l>=et&&(Mt(e-i)<pt&&(e-=i*pt),Mt(s-o)<pt&&(s-=o*pt),n=tM(e,n,s,a),t.point(i,n),t.lineEnd(),t.lineStart(),t.point(o,n),r=0),t.point(e=s,n=a),i=o},lineEnd:function(){t.lineEnd(),e=n=NaN},clean:function(){return 2-r}}}function tM(t,e,n,i){var r,s,a=Lt(t-n);return Mt(a)>pt?$E((Lt(e)*(s=Ct(i))*Lt(n)-Lt(i)*(r=Ct(e))*Lt(t))/(r*s*a)):(e+i)/2}function nM(t,e,n,i){var r;if(t==null)r=n*On,i.point(-et,r),i.point(0,r),i.point(et,r),i.point(et,0),i.point(et,-r),i.point(0,-r),i.point(-et,-r),i.point(-et,0),i.point(-et,r);else if(Mt(t[0]-e[0])>pt){var s=t[0]<e[0]?et:-et;r=n*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}function iM(t){var e=Ct(t),n=2*An,i=e>0,r=Mt(e)>pt;function s(c,h,f,p){KE(p,t,n,f,c,h)}function a(c,h){return Ct(c)*Ct(h)>e}function o(c){var h,f,p,g,_;return{lineStart:function(){g=p=!1,_=1},point:function(m,d){var S=[m,d],v,M=a(m,d),C=i?M?0:u(m,d):M?u(m+(m<0?et:-et),d):0;if(!h&&(g=p=M)&&c.lineStart(),M!==p&&(v=l(h,S),(!v||Jo(h,v)||Jo(S,v))&&(S[2]=1)),M!==p)_=0,M?(c.lineStart(),v=l(S,h),c.point(v[0],v[1])):(v=l(h,S),c.point(v[0],v[1],2),c.lineEnd()),h=v;else if(r&&h&&i^M){var w;!(C&f)&&(w=l(S,h,!0))&&(_=0,i?(c.lineStart(),c.point(w[0][0],w[0][1]),c.point(w[1][0],w[1][1]),c.lineEnd()):(c.point(w[1][0],w[1][1]),c.lineEnd(),c.lineStart(),c.point(w[0][0],w[0][1],3)))}M&&(!h||!Jo(h,S))&&c.point(S[0],S[1]),h=S,p=M,f=C},lineEnd:function(){p&&c.lineEnd(),h=null},clean:function(){return _|(g&&p)<<1}}}function l(c,h,f){var p=Xs(c),g=Xs(h),_=[1,0,0],m=ml(p,g),d=Bo(m,m),S=m[0],v=d-S*S;if(!v)return!f&&c;var M=e*d/v,C=-e*S/v,w=ml(_,m),b=ko(_,M),I=ko(m,C);eu(b,I);var x=w,A=Bo(b,x),D=Bo(x,x),V=A*A-D*(Bo(b,b)-1);if(!(V<0)){var Y=Jr(V),L=ko(x,(-A-Y)/D);if(eu(L,b),L=Pu(L),!f)return L;var R=c[0],F=h[0],X=c[1],W=h[1],$;F<R&&($=R,R=F,F=$);var q=F-R,J=Mt(q-et)<pt,te=J||q<pt;if(!J&&W<X&&($=X,X=W,W=$),te?J?X+W>0^L[1]<(Mt(L[0]-R)<pt?X:W):X<=L[1]&&L[1]<=W:q>et^(R<=L[0]&&L[0]<=F)){var H=ko(x,(-A+Y)/D);return eu(H,b),[L,Pu(H)]}}}function u(c,h){var f=i?t:et-t,p=0;return c<-f?p|=1:c>f&&(p|=2),h<-f?p|=4:h>f&&(p|=8),p}return P0(a,o,s,i?[0,-t]:[-et,t-et])}function rM(t,e,n,i,r,s){var a=t[0],o=t[1],l=e[0],u=e[1],c=0,h=1,f=l-a,p=u-o,g;if(g=n-a,!(!f&&g>0)){if(g/=f,f<0){if(g<c)return;g<h&&(h=g)}else if(f>0){if(g>h)return;g>c&&(c=g)}if(g=r-a,!(!f&&g<0)){if(g/=f,f<0){if(g>h)return;g>c&&(c=g)}else if(f>0){if(g<c)return;g<h&&(h=g)}if(g=i-o,!(!p&&g>0)){if(g/=p,p<0){if(g<c)return;g<h&&(h=g)}else if(p>0){if(g>h)return;g>c&&(c=g)}if(g=s-o,!(!p&&g<0)){if(g/=p,p<0){if(g>h)return;g>c&&(c=g)}else if(p>0){if(g<c)return;g<h&&(h=g)}return c>0&&(t[0]=a+c*f,t[1]=o+c*p),h<1&&(e[0]=a+h*f,e[1]=o+h*p),!0}}}}}var ya=1e9,Go=-ya;function sM(t,e,n,i){function r(u,c){return t<=u&&u<=n&&e<=c&&c<=i}function s(u,c,h,f){var p=0,g=0;if(u==null||(p=a(u,h))!==(g=a(c,h))||l(u,c)<0^h>0)do f.point(p===0||p===3?t:n,p>1?i:e);while((p=(p+h+4)%4)!==g);else f.point(c[0],c[1])}function a(u,c){return Mt(u[0]-t)<pt?c>0?0:3:Mt(u[0]-n)<pt?c>0?2:1:Mt(u[1]-e)<pt?c>0?1:0:c>0?3:2}function o(u,c){return l(u.x,c.x)}function l(u,c){var h=a(u,1),f=a(c,1);return h!==f?h-f:h===0?c[1]-u[1]:h===1?u[0]-c[0]:h===2?u[1]-c[1]:c[0]-u[0]}return function(u){var c=u,h=C0(),f,p,g,_,m,d,S,v,M,C,w,b={point:I,lineStart:V,lineEnd:Y,polygonStart:A,polygonEnd:D};function I(R,F){r(R,F)&&c.point(R,F)}function x(){for(var R=0,F=0,X=p.length;F<X;++F)for(var W=p[F],$=1,q=W.length,J=W[0],te,H,j=J[0],se=J[1];$<q;++$)te=j,H=se,J=W[$],j=J[0],se=J[1],H<=i?se>i&&(j-te)*(i-H)>(se-H)*(t-te)&&++R:se<=i&&(j-te)*(i-H)<(se-H)*(t-te)&&--R;return R}function A(){c=h,f=[],p=[],w=!0}function D(){var R=x(),F=w&&R,X=(f=R0(f)).length;(F||X)&&(u.polygonStart(),F&&(u.lineStart(),s(null,null,1,u),u.lineEnd()),X&&L0(f,o,R,s,u),u.polygonEnd()),c=u,f=p=g=null}function V(){b.point=L,p&&p.push(g=[]),C=!0,M=!1,S=v=NaN}function Y(){f&&(L(_,m),d&&M&&h.rejoin(),f.push(h.result())),b.point=I,M&&c.lineEnd()}function L(R,F){var X=r(R,F);if(p&&g.push([R,F]),C)_=R,m=F,d=X,C=!1,X&&(c.lineStart(),c.point(R,F));else if(X&&M)c.point(R,F);else{var W=[S=Math.max(Go,Math.min(ya,S)),v=Math.max(Go,Math.min(ya,v))],$=[R=Math.max(Go,Math.min(ya,R)),F=Math.max(Go,Math.min(ya,F))];rM(W,$,t,e,n,i)?(M||(c.lineStart(),c.point(W[0],W[1])),c.point($[0],$[1]),X||c.lineEnd(),w=!1):X&&(c.lineStart(),c.point(R,F),w=!1)}S=R,v=F,M=X}return b}}var Nu=t=>t,nu=new qr,Fu=new qr,D0,I0,Ou,Bu,Di={point:Bn,lineStart:Bn,lineEnd:Bn,polygonStart:function(){Di.lineStart=aM,Di.lineEnd=lM},polygonEnd:function(){Di.lineStart=Di.lineEnd=Di.point=Bn,nu.add(Mt(Fu)),Fu=new qr},result:function(){var t=nu/2;return nu=new qr,t}};function aM(){Di.point=oM}function oM(t,e){Di.point=U0,D0=Ou=t,I0=Bu=e}function U0(t,e){Fu.add(Bu*t-Ou*e),Ou=t,Bu=e}function lM(){U0(D0,I0)}var $s=1/0,gl=$s,Ha=-$s,_l=Ha,vl={point:cM,lineStart:Bn,lineEnd:Bn,polygonStart:Bn,polygonEnd:Bn,result:function(){var t=[[$s,gl],[Ha,_l]];return Ha=_l=-(gl=$s=1/0),t}};function cM(t,e){t<$s&&($s=t),t>Ha&&(Ha=t),e<gl&&(gl=e),e>_l&&(_l=e)}var ku=0,zu=0,Aa=0,xl=0,Sl=0,Is=0,Gu=0,Hu=0,Ta=0,N0,F0,li,ci,Fn={point:jr,lineStart:mp,lineEnd:gp,polygonStart:function(){Fn.lineStart=fM,Fn.lineEnd=dM},polygonEnd:function(){Fn.point=jr,Fn.lineStart=mp,Fn.lineEnd=gp},result:function(){var t=Ta?[Gu/Ta,Hu/Ta]:Is?[xl/Is,Sl/Is]:Aa?[ku/Aa,zu/Aa]:[NaN,NaN];return ku=zu=Aa=xl=Sl=Is=Gu=Hu=Ta=0,t}};function jr(t,e){ku+=t,zu+=e,++Aa}function mp(){Fn.point=uM}function uM(t,e){Fn.point=hM,jr(li=t,ci=e)}function hM(t,e){var n=t-li,i=e-ci,r=Jr(n*n+i*i);xl+=r*(li+t)/2,Sl+=r*(ci+e)/2,Is+=r,jr(li=t,ci=e)}function gp(){Fn.point=jr}function fM(){Fn.point=pM}function dM(){O0(N0,F0)}function pM(t,e){Fn.point=O0,jr(N0=li=t,F0=ci=e)}function O0(t,e){var n=t-li,i=e-ci,r=Jr(n*n+i*i);xl+=r*(li+t)/2,Sl+=r*(ci+e)/2,Is+=r,r=ci*t-li*e,Gu+=r*(li+t),Hu+=r*(ci+e),Ta+=r*3,jr(li=t,ci=e)}function B0(t){this._context=t}B0.prototype={_radius:4.5,pointRadius:function(t){return this._radius=t,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(t,e){switch(this._point){case 0:{this._context.moveTo(t,e),this._point=1;break}case 1:{this._context.lineTo(t,e);break}default:{this._context.moveTo(t+this._radius,e),this._context.arc(t,e,this._radius,0,zn);break}}},result:Bn};var Vu=new qr,iu,k0,z0,ba,wa,Va={point:Bn,lineStart:function(){Va.point=mM},lineEnd:function(){iu&&G0(k0,z0),Va.point=Bn},polygonStart:function(){iu=!0},polygonEnd:function(){iu=null},result:function(){var t=+Vu;return Vu=new qr,t}};function mM(t,e){Va.point=G0,k0=ba=t,z0=wa=e}function G0(t,e){ba-=t,wa-=e,Vu.add(Jr(ba*ba+wa*wa)),ba=t,wa=e}let _p,El,vp,xp;class Sp{constructor(e){this._append=e==null?H0:gM(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,n){switch(this._point){case 0:{this._append`M${e},${n}`,this._point=1;break}case 1:{this._append`L${e},${n}`;break}default:{if(this._append`M${e},${n}`,this._radius!==vp||this._append!==El){const i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,vp=i,El=this._append,xp=this._,this._=r}this._+=xp;break}}}result(){const e=this._;return this._="",e.length?e:null}}function H0(t){let e=1;this._+=t[0];for(const n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function gM(t){const e=Math.floor(t);if(!(e>=0))throw new RangeError(`invalid digits: ${t}`);if(e>15)return H0;if(e!==_p){const n=10**e;_p=e,El=function(r){let s=1;this._+=r[0];for(const a=r.length;s<a;++s)this._+=Math.round(arguments[s]*n)/n+r[s]}}return El}function _M(t,e){let n=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),Cs(o,r(s))),s.result()}return a.area=function(o){return Cs(o,r(Di)),Di.result()},a.measure=function(o){return Cs(o,r(Va)),Va.result()},a.bounds=function(o){return Cs(o,r(vl)),vl.result()},a.centroid=function(o){return Cs(o,r(Fn)),Fn.result()},a.projection=function(o){return arguments.length?(r=o==null?(t=null,Nu):(t=o).stream,a):t},a.context=function(o){return arguments.length?(s=o==null?(e=null,new Sp(n)):new B0(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return n;if(o==null)n=null;else{const l=Math.floor(o);if(!(l>=0))throw new RangeError(`invalid digits: ${o}`);n=l}return e===null&&(s=new Sp(n)),a},a.projection(t).digits(n).context(e)}function Ah(t){return function(e){var n=new Wu;for(var i in t)n[i]=t[i];return n.stream=e,n}}function Wu(){}Wu.prototype={constructor:Wu,point:function(t,e){this.stream.point(t,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function Th(t,e,n){var i=t.clipExtent&&t.clipExtent();return t.scale(150).translate([0,0]),i!=null&&t.clipExtent(null),Cs(n,t.stream(vl)),e(vl.result()),i!=null&&t.clipExtent(i),t}function V0(t,e,n){return Th(t,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,l=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;t.scale(150*a).translate([o,l])},n)}function vM(t,e,n){return V0(t,[[0,0],e],n)}function xM(t,e,n){return Th(t,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];t.scale(150*s).translate([a,o])},n)}function SM(t,e,n){return Th(t,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;t.scale(150*s).translate([a,o])},n)}var Ep=16,EM=Ct(30*An);function Mp(t,e){return+e?yM(t,e):MM(t)}function MM(t){return Ah({point:function(e,n){e=t(e,n),this.stream.point(e[0],e[1])}})}function yM(t,e){function n(i,r,s,a,o,l,u,c,h,f,p,g,_,m){var d=u-i,S=c-r,v=d*d+S*S;if(v>4*e&&_--){var M=a+f,C=o+p,w=l+g,b=Jr(M*M+C*C+w*w),I=Ga(w/=b),x=Mt(Mt(w)-1)<pt||Mt(s-h)<pt?(s+h)/2:za(C,M),A=t(x,I),D=A[0],V=A[1],Y=D-i,L=V-r,R=S*Y-d*L;(R*R/v>e||Mt((d*Y+S*L)/v-.5)>.3||a*f+o*p+l*g<EM)&&(n(i,r,s,a,o,l,D,V,x,M/=b,C/=b,w,_,m),m.point(D,V),n(D,V,x,M,C,w,u,c,h,f,p,g,_,m))}}return function(i){var r,s,a,o,l,u,c,h,f,p,g,_,m={point:d,lineStart:S,lineEnd:M,polygonStart:function(){i.polygonStart(),m.lineStart=C},polygonEnd:function(){i.polygonEnd(),m.lineStart=S}};function d(I,x){I=t(I,x),i.point(I[0],I[1])}function S(){h=NaN,m.point=v,i.lineStart()}function v(I,x){var A=Xs([I,x]),D=t(I,x);n(h,f,c,p,g,_,h=D[0],f=D[1],c=I,p=A[0],g=A[1],_=A[2],Ep,i),i.point(h,f)}function M(){m.point=d,i.lineEnd()}function C(){S(),m.point=w,m.lineEnd=b}function w(I,x){v(r=I,x),s=h,a=f,o=p,l=g,u=_,m.point=v}function b(){n(h,f,c,p,g,_,s,a,r,o,l,u,Ep,i),m.lineEnd=M,M()}return m}}var AM=Ah({point:function(t,e){this.stream.point(t*An,e*An)}});function TM(t){return Ah({point:function(e,n){var i=t(e,n);return this.stream.point(i[0],i[1])}})}function bM(t,e,n,i,r){function s(a,o){return a*=i,o*=r,[e+t*a,n-t*o]}return s.invert=function(a,o){return[(a-e)/t*i,(n-o)/t*r]},s}function yp(t,e,n,i,r,s){if(!s)return bM(t,e,n,i,r);var a=Ct(s),o=Lt(s),l=a*t,u=o*t,c=a/t,h=o/t,f=(o*n-a*e)/t,p=(o*e+a*n)/t;function g(_,m){return _*=i,m*=r,[l*_-u*m+e,n-u*_-l*m]}return g.invert=function(_,m){return[i*(c*_-h*m+f),r*(p-h*_-c*m)]},g}function wM(t){return RM(function(){return t})()}function RM(t){var e,n=150,i=480,r=250,s=0,a=0,o=0,l=0,u=0,c,h=0,f=1,p=1,g=null,_=pp,m=null,d,S,v,M=Nu,C=.5,w,b,I,x,A;function D(R){return I(R[0]*An,R[1]*An)}function V(R){return R=I.invert(R[0],R[1]),R&&[R[0]*Ri,R[1]*Ri]}D.stream=function(R){return x&&A===R?x:x=AM(TM(c)(_(w(M(A=R)))))},D.preclip=function(R){return arguments.length?(_=R,g=void 0,L()):_},D.postclip=function(R){return arguments.length?(M=R,m=d=S=v=null,L()):M},D.clipAngle=function(R){return arguments.length?(_=+R?iM(g=R*An):(g=null,pp),L()):g*Ri},D.clipExtent=function(R){return arguments.length?(M=R==null?(m=d=S=v=null,Nu):sM(m=+R[0][0],d=+R[0][1],S=+R[1][0],v=+R[1][1]),L()):m==null?null:[[m,d],[S,v]]},D.scale=function(R){return arguments.length?(n=+R,Y()):n},D.translate=function(R){return arguments.length?(i=+R[0],r=+R[1],Y()):[i,r]},D.center=function(R){return arguments.length?(s=R[0]%360*An,a=R[1]%360*An,Y()):[s*Ri,a*Ri]},D.rotate=function(R){return arguments.length?(o=R[0]%360*An,l=R[1]%360*An,u=R.length>2?R[2]%360*An:0,Y()):[o*Ri,l*Ri,u*Ri]},D.angle=function(R){return arguments.length?(h=R%360*An,Y()):h*Ri},D.reflectX=function(R){return arguments.length?(f=R?-1:1,Y()):f<0},D.reflectY=function(R){return arguments.length?(p=R?-1:1,Y()):p<0},D.precision=function(R){return arguments.length?(w=Mp(b,C=R*R),L()):Jr(C)},D.fitExtent=function(R,F){return V0(D,R,F)},D.fitSize=function(R,F){return vM(D,R,F)},D.fitWidth=function(R,F){return xM(D,R,F)},D.fitHeight=function(R,F){return SM(D,R,F)};function Y(){var R=yp(n,0,0,f,p,h).apply(null,e(s,a)),F=yp(n,i-R[0],r-R[1],f,p,h);return c=YE(o,l,u),b=Iu(e,F),I=Iu(c,b),w=Mp(b,C),L()}function L(){return x=A=null,D}return function(){return e=t.apply(this,arguments),D.invert=e.invert&&V,Y()}}function Xu(t,e){return[t,e]}Xu.invert=Xu;function CM(){return wM(Xu).scale(152.63)}function LM(t){return t}function PM(t){if(t==null)return LM;var e,n,i=t.scale[0],r=t.scale[1],s=t.translate[0],a=t.translate[1];return function(o,l){l||(e=n=0);var u=2,c=o.length,h=new Array(c);for(h[0]=(e+=o[0])*i+s,h[1]=(n+=o[1])*r+a;u<c;)h[u]=o[u],++u;return h}}function DM(t,e){for(var n,i=t.length,r=i-e;r<--i;)n=t[r],t[r++]=t[i],t[i]=n}function IM(t,e){return typeof e=="string"&&(e=t.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(n){return Ap(t,n)})}:Ap(t,e)}function Ap(t,e){var n=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=UM(t,e);return n==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:n,properties:r,geometry:s}:{type:"Feature",id:n,bbox:i,properties:r,geometry:s}}function UM(t,e){var n=PM(t.transform),i=t.arcs;function r(c,h){h.length&&h.pop();for(var f=i[c<0?~c:c],p=0,g=f.length;p<g;++p)h.push(n(f[p],p));c<0&&DM(h,g)}function s(c){return n(c)}function a(c){for(var h=[],f=0,p=c.length;f<p;++f)r(c[f],h);return h.length<2&&h.push(h[0]),h}function o(c){for(var h=a(c);h.length<4;)h.push(h[0]);return h}function l(c){return c.map(o)}function u(c){var h=c.type,f;switch(h){case"GeometryCollection":return{type:h,geometries:c.geometries.map(u)};case"Point":f=s(c.coordinates);break;case"MultiPoint":f=c.coordinates.map(s);break;case"LineString":f=a(c.arcs);break;case"MultiLineString":f=c.arcs.map(a);break;case"Polygon":f=l(c.arcs);break;case"MultiPolygon":f=c.arcs.map(l);break;default:return null}return{type:h,coordinates:f}}return u(e)}var qs=typeof self<"u"?self:{};function W0(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=qs,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function _t(t,e){t=t.split(".");for(var n,i=qs;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Rr(){throw Error("Invalid UTF8")}function Tp(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var ru,NM,Ho=void 0,FM=typeof TextDecoder<"u",OM=typeof TextEncoder<"u";function X0(t){if(OM)t=(NM||(NM=new TextEncoder)).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var bp=W0(748402147,!0),BM=W0(1904398745,!1);function wp(){var t=qs.navigator;return t&&(t=t.userAgent)?t:""}function Yl(t){return Yl[" "](t),t}Yl[" "]=function(){};var $0={},Ra=null;function kM(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return function(s,a){function o(u){for(;l<s.length;){let c=s.charAt(l++),h=Ra[c];if(h!=null)return h;if(!/^[\s\xa0]*$/.test(c))throw Error("Unknown base64 encoding at char: "+c)}return u}q0();for(var l=0;;){let u=o(-1),c=o(0),h=o(64),f=o(64);if(f===64&&u===-1)break;a(u<<2|c>>4),h!=64&&(a(c<<4&240|h>>2),f!=64&&a(h<<6&192|f))}}(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function q0(){if(!Ra){Ra={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));$0[n]=i;for(let r=0;r<i.length;r++){let s=i[r];Ra[s]===void 0&&(Ra[s]=r)}}}}var zM=typeof Uint8Array<"u",j0=!(wp().indexOf("Trident")!=-1||wp().indexOf("MSIE")!=-1)&&typeof btoa=="function",Rp=/[-_.]/g,GM={"-":"+",_:"/",".":"="};function HM(t){return GM[t]||""}function Y0(t){if(!j0)return kM(t);t=Rp.test(t)?t.replace(Rp,HM):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function bh(t){return zM&&t!=null&&t instanceof Uint8Array}var js={};function wh(t){K0(js);var e=t.h;return(e=e==null||bh(e)?e:typeof e=="string"?Y0(e):null)==null?e:t.h=e}var VM,hi=class{j(){return new Uint8Array(wh(this)||0)}constructor(t,e){if(K0(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Yr(){return VM||(VM=new hi(null,js))}function K0(t){if(t!==js)throw Error("illegal external caller")}function Z0(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var WM=void 0;function Wa(t){return Z0(t=Error(t),"warning"),t}function Ys(t,e){if(t!=null){var n=WM??(WM={}),i=n[t]||0;i>=e||(n[t]=i+1,Z0(t=Error(),"incident"),function(r){qs.setTimeout(()=>{throw r},0)}(t))}}function Qr(){return typeof BigInt=="function"}var ia=typeof Symbol=="function"&&typeof Symbol()=="symbol";function qi(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var gr,XM=qi("jas",void 0,!0),Cp=qi(void 0,"0di"),Sa=qi(void 0,"1oa"),fi=qi(void 0,Symbol()),$M=qi(void 0,"0ub"),qM=qi(void 0,"0ubs"),$u=qi(void 0,"0ubsb"),jM=qi(void 0,"0actk"),J0=qi("m_m","Oa",!0),Q0={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},eg=Object.defineProperties,fe=ia?XM:"Fa",Lp=[];function Qa(t,e){ia||fe in t||eg(t,Q0),t[fe]|=e}function Ot(t,e){ia||fe in t||eg(t,Q0),t[fe]=e}function ra(t){return Qa(t,34),t}function Xa(t){return Qa(t,8192),t}function Rh(t,e){return 2&e&&(t|=2),1|t}Ot(Lp,7),gr=Object.freeze(Lp);var tg={};function Ks(t){return t!=null&&t[J0]===tg}function hn(t,e){return e===void 0?t.j!==Kr&&!!(2&t.B[fe]):!!(2&e)&&t.j!==Kr}var Kr={};function Kl(t,e){if(t!=null){if(typeof t=="string")t=t?new hi(t,js):Yr();else if(!(t instanceof hi))if(bh(t))t=t.length?new hi(new Uint8Array(t),js):Yr();else{if(!e)throw Error();t=void 0}}return t}class Pp{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}}function ng(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}var YM={};function _r(t){return 128&t?YM:void 0}function Zl(t){return t.Na=!0,t}var KM=Zl(t=>typeof t=="number"),Dp=Zl(t=>typeof t=="string"),ZM=Zl(t=>typeof t=="boolean"),Jl=typeof qs.BigInt=="function"&&typeof qs.BigInt(0)=="bigint";function Tt(t){var e=t;if(Dp(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(KM(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Jl?BigInt(t):t=ZM(t)?t?"1":"0":Dp(t)?t.trim()||"0":String(t)}var qu=Zl(t=>Jl?t>=QM&&t<=ty:t[0]==="-"?Ip(t,JM):Ip(t,ey)),JM=Number.MIN_SAFE_INTEGER.toString(),QM=Jl?BigInt(Number.MIN_SAFE_INTEGER):void 0,ey=Number.MAX_SAFE_INTEGER.toString(),ty=Jl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Ip(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var ig,ny=typeof Uint8Array.prototype.slice=="function";function es(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?Lh(r,t,e,n):e.call(n,r,t)}function Ch(t){var e=ig||(ig=new DataView(new ArrayBuffer(8)));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function rg(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Zr(t,e)}function iy(t,e){return Tt(Qr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Zr(t,e))}function ry(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=rg(t,e))=="number"?n?-t:t:n?"-"+t:t}function sg(t,e){return Qr()?Tt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Tt(Ql(t,e))}function Zr(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Qr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Up(n)+Up(t));return n}function Up(t){return t=String(t),"0000000".slice(t.length)+t}function Ql(t,e){return 2147483648&e?Qr()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+Lh(t,e,Zr):Zr(t,e)}function ts(t,e,n){if(t.length<16)return es(Number(t),e,n);if(Qr())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)s*=1e6,(r=1e6*r+Number(t.slice(o,l)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?Lh(r,s,e,n):e.call(n,r,s)}function Lh(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Jn(t){return Array.prototype.slice.call(t)}function ag(t){return function(e,n=`unexpected value ${e}!`){throw Error(n)}(t,"Unknown format requested type for int64")}var zr=typeof BigInt=="function"?BigInt.asIntN:void 0,Ca=typeof BigInt=="function"?BigInt.asUintN:void 0,Qn=Number.isSafeInteger,eo=Number.isFinite,vr=Math.trunc,sy=Tt(0);function ju(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Tn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Ml(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var ay=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function sa(t){switch(typeof t){case"bigint":return!0;case"number":return eo(t);case"string":return ay.test(t);default:return!1}}function Hi(t){if(t!=null){if(!eo(t))throw Wa("enum");t|=0}return t}function ns(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return eo(t)?0|t:void 0}function og(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return eo(t)?t>>>0:void 0}function lg(t,e){if(e??(e=1024),!sa(t))throw Wa("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return yl(t);case"bigint":return String(zr(64,t));default:return Yu(t)}case 1024:switch(n){case"string":return fg(t);case"bigint":return Tt(zr(64,t));default:return Tt(Qn(t)?t:Yu(t))}case 0:switch(n){case"string":return yl(t);case"bigint":return Tt(zr(64,t));default:return Ph(t)}default:return ag(e)}}function su(t){return t==null?t:lg(t)}function cg(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function ug(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Ph(t){return t=vr(t),Qn(t)?t:es(t,ry)}function hg(t){return(t=vr(t))>=0&&Qn(t)?t:es(t,rg)}function Yu(t){return t=vr(t),Qn(t)?String(t):es(t,Ql)}function Np(t){return(t=vr(t))>=0&&Qn(t)?String(t):es(t,Zr)}function yl(t){var e=vr(Number(t));return Qn(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),ug(t)?t:ts(t,Ql))}function fg(t){var e=vr(Number(t));return Qn(e)?Tt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Qr()?Tt(zr(64,BigInt(t))):Tt(ug(t)?t:ts(t,Ql)))}function Ku(t){var e=vr(Number(t));return Qn(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),cg(t)?t:ts(t,Zr))}function Al(t){var e=typeof t;return t==null?t:e==="bigint"?Tt(zr(64,t)):sa(t)?e==="string"?fg(t):Tt(Qn(t)?t:Yu(t)):void 0}function Dh(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Tt(zr(64,t));if(sa(t)){if(e==="string")return yl(t);if(e==="number")return Ph(t)}}function dg(t){if(t==null||typeof t=="string"||t instanceof hi)return t}function pg(t){if(typeof t!="string")throw Error();return t}function Bi(t){if(t!=null&&typeof t!="string")throw Error();return t}function Kt(t){return t==null||typeof t=="string"?t:void 0}function Ih(t,e,n,i){return Ks(t)?t:Array.isArray(t)?((i=(n=0|t[fe])|32&i|2&i)!==n&&Ot(t,i),new e(t)):(n?2&i?((t=e[Cp])||(ra((t=new e).B),t=e[Cp]=t),e=t):e=new e:e=void 0,e)}function oy(t,e,n){return e?lg(t,1024):Al(t)??(n?sy:void 0)}function ly(t){return t}var cy={},uy=function(){try{return Yl(new class extends Map{constructor(){super()}}),!1}catch{return!0}}();class au{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}}var hy=uy?(Object.setPrototypeOf(au.prototype,Map.prototype),Object.defineProperties(au.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),au):class extends Map{constructor(){super()}};function Fp(t){return t}function ou(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var fy,Wi=class extends hy{constructor(t,e,n=Fp,i=Fp){super(),this.N=0|t[fe],this.P=e,this.aa=n,this.pa=this.P?dy:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return Xa(Array.from(super.entries(),t))}clear(){ou(this),super.clear()}delete(t){return ou(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new Pp(t,py,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new Pp(t,Wi.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return ou(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function dy(t,e,n,i,r,s){return t=Ih(t,i,n,s),r&&(t=Nh(t)),t}function py(t){return[t,this.get(t)]}function Op(){return fy||(fy=new Wi(ra([]),void 0,void 0,void 0,cy))}function ec(t){return fi?t[fi]:void 0}function Tl(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Wi.prototype.toJSON=void 0;var my,gy,Zu=class{};function _y(t,e){e<100||Ys(qM,1)}function tc(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=fi;!r&&ia&&a&&(s=t[a])&&Tl(s,_y),a=[];var o=t.length;s=4294967295;var l=!1,u=!!(64&e),c=u?128&e?0:-1:void 0;if(!(1&e)){var h=o&&t[o-1];h!=null&&typeof h=="object"&&h.constructor===Object?s=--o:h=void 0,!u||128&e||r||(l=!0,s=ly(s-c,c,t,h,void 0)+c)}e=void 0;for(var f=0;f<o;f++){let p=t[f];if(p!=null&&(p=n(p,i))!=null)if(u&&f>=s){let g=f-c;(e??(e={}))[g]=p}else a[f]=p}if(h)for(let p in h){if((o=h[p])==null||(o=n(o,i))==null)continue;let g;f=+p,u&&!Number.isNaN(f)&&(g=f+c)<s?a[g]=o:(e??(e={}))[p]=o}return e&&(l?a.push(e):a[s]=e),r&&(n=fi)&&(t=ec(t))&&t instanceof Zu&&(a[n]=function(p){var g=new Zu;return Tl(p,(_,m,d)=>{g[m]=Jn(d)}),g.h=p.h,g}(t)),a}function vy(t){return t[0]=$a(t[0]),t[1]=$a(t[1]),t}function $a(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return qu(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[fe];return t.length===0&&1&e?void 0:tc(t,e,$a)}if(Ks(t))return mg(t);if(t instanceof hi){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(j0){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),q0(),n=$0[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let u=0,c=0;for(;u<e.length-2;u+=3){var s=e[u],a=e[u+1],o=e[u+2],l=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[c++]=l+s+a+o}switch(l=0,o=r,e.length-u){case 2:o=n[(15&(l=e[u+1]))<<2]||r;case 1:e=e[u],i[c]=n[e>>2]+n[(3&e)<<4|l>>4]+o+r}e=i.join("")}t=t.h=e}return t}return t instanceof Wi?t=t.size!==0?t.da(vy):void 0:void 0}return t}function mg(t){return tc(t=t.B,0|t[fe],$a)}function Gr(t,e){return gg(t,e[0],e[1])}function gg(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[fe],bp&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&function(){if(bp)throw Error("carr");Ys(jM,5)}(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&Ot(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(n[s+e]=l[o],delete l[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return Ot(t,64|r|i),t}function xy(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[fe];return t.length===0&&1&n?void 0:Bp(t,n,e)}if(Ks(t))return kp(t);if(t instanceof Wi){if(2&(e=t.N))return t;if(!t.size)return;if(n=ra(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:Ks(r)?kp(r):Array.isArray(r)?Bp(r,0|r[fe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof hi?t:void 0}function Bp(t,e,n){return 2&e||(!n||4096&e||16&e?t=aa(t,e,!1,n&&!(16&e)):(Qa(t,34),4&e&&Object.freeze(t))),t}function Uh(t,e,n){return t=new t.constructor(e),n&&(t.j=Kr),t.o=Kr,t}function kp(t){var e=t.B,n=0|e[fe];return hn(t,n)?t:Fh(t,e,n)?Uh(t,e):aa(e,n)}function _g(t){var e=t.B,n=0|e[fe];return Fh(t,e,n)?Uh(t,e,!0):new t.constructor(aa(e,n,!1))}function aa(t,e,n,i){return i??(i=!!(34&e)),t=tc(t,e,xy,i),i=32,n&&(i|=2),Ot(t,e=16769217&e|i),t}function Nh(t){var e=t.B,n=0|e[fe];return hn(t,n)?Fh(t,e,n)?Uh(t,e,!0):new t.constructor(aa(e,n,!1)):t}function oa(t){if(t.j!==Kr)return!1;var e=t.B;return Qa(e=aa(e,0|e[fe]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function is(t){if(!oa(t)&&hn(t,0|t.B[fe]))throw Error()}function xr(t,e){e===void 0&&(e=0|t[fe]),32&e&&!(4096&e)&&Ot(t,4096|e)}function Fh(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Ot(e,2|n),t.j=Kr,!0)}var vg=Tt(0),nr={};function xt(t,e,n,i){if((e=di(t.B,e,void 0,i))!==null||n&&t.o!==Kr)return e}function di(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function Ie(t,e,n,i){is(t);var r=t.B;return Ft(r,0|r[fe],e,n,i),t}function Ft(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??(e=0|t[fe]))>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function xg(t,e){return Ks(t=di(t.B,e))||Array.isArray(t)}function Sg(t,e,n){return xg(t,e=Ag(t,n)===e?e:-1)}function Nr(t,e,n,i,r){var s=t.B,a=0|s[fe];i=i&&i!==4?i!==1&&(t?hn(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&oa(t)&&(a=0|(s=t.B)[fe]);var o=(t=Oh(s,e))===gr?7:0|t[fe],l=Rh(o,a),u=!(4&l);if(u){let c=0,h=0;for(;c<t.length;c++){let f=n(t[c]);f!=null&&(t[h++]=f)}h<c&&(t.length=h),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(Ot(t,l),2&l&&Object.freeze(t)),Eg(t,l,s,a,e,i,u,r)}function Eg(t,e,n,i,r,s,a,o){var l=e,u=Zs(e);return u&&s===2&&(t=Jn(t),l=0,e=Hr(e,i),i=Ft(n,i,r,t),u=!1),u||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Ot(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&Ot(t,e))),2&e||!(4096&e||16&e)||xr(n,i),t}function Oh(t,e,n){return t=di(t,e,n),Array.isArray(t)?t:gr}function Zs(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Mg(t){return Kl(t,!0)}function yg(t){t=Jn(t);for(let e=0;e<t.length;e++){let n=t[e]=Jn(t[e]);Array.isArray(n[1])&&(n[1]=ra(n[1]))}return Xa(t)}function Us(t,e,n,i){is(t),Ft(t=t.B,0|t[fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Sr(t,e,n){if(2&e)throw Error();var i=_r(e),r=Oh(t,n,i),s=r===gr?7:0|r[fe],a=Rh(s,e);return(2&a||Zs(a)||16&a)&&(a===s||Zs(a)||Ot(r,a),r=Jn(r),s=0,a=Hr(a,e),Ft(t,e,n,r,i)),(a&=-1549)!==s&&Ot(r,a),r}function Ag(t,e){return kh(Bh(t=t.B),t,void 0,e)}function Bh(t){if(ia)return t[Sa]??(t[Sa]=new Map);if(Sa in t)return t[Sa];var e=new Map;return Object.defineProperty(t,Sa,{value:e}),e}function Tg(t,e,n,i,r){var s=Bh(t),a=kh(s,t,e,n,r);return a!==i&&(a&&(e=Ft(t,e,a,void 0,r)),s.set(n,i)),e}function kh(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];di(e,o,r)!=null&&(s!==0&&(n=Ft(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function zh(t,e,n){var i=0|t[fe],r=_r(i),s=di(t,n,r);if(Ks(s)){if(!hn(s))return oa(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&ra(a));if(a){let o=0|a[fe];2&o&&(a=aa(a,o))}return(a=Gr(a,e))!==s&&Ft(t,i,n,a,r),a}function Sy(t,e,n,i,r){var s=!1;if(i=function(a,o,l,u){return di(a,o,l,u)}(t,i,r,a=>{var o=Ih(a,n,!1,e);return s=o!==a&&o!=null,o}),i!=null)return s&&!hn(i)&&xr(t,e),i}function it(t,e,n,i){var r=t.B,s=0|r[fe];if((e=Sy(r,s,e,n,i))==null)return e;if(!hn(t,s=0|r[fe])){let a=Nh(e);a!==e&&(oa(t)&&(s=0|(r=t.B)[fe]),xr(r,s=Ft(r,s,n,e=a,i)))}return e}function bg(t,e,n,i,r,s,a,o){s=s&&s!==4?s!==1&&(t?hn(t,n):2&n)?1:s:4,a=!!a||s===3;var l=!!o&&!(t?hn(t,n):2&n);(s===2||l)&&t&&oa(t)&&(n=0|(e=t.B)[fe]);var u=(t=Oh(e,r))===gr?7:0|t[fe],c=Rh(u,n);if(o=!(4&c)){var h=t,f=n;let p=!!(2&c);p&&(f|=2);let g=!p,_=!0,m=0,d=0;for(;m<h.length;m++){let S=Ih(h[m],i,!1,f);if(S instanceof i){if(!p){let v=hn(S);g&&(g=!v),_&&(_=v)}h[d++]=S}}d<m&&(h.length=d),c|=4,c=_?-4097&c:4096|c,c=g?8|c:-9&c}if(c!==u&&(Ot(t,c),2&c&&Object.freeze(t)),l&&!(8&c||!t.length&&(s===1||s===4&&(2&c||!(16&c)&&32&n)))){for(Zs(c)&&(t=Jn(t),c=Hr(c,n),n=Ft(e,n,r,t)),i=t,l=c,u=0;u<i.length;u++)(h=i[u])!==(c=Nh(h))&&(i[u]=c);l|=8,Ot(t,c=l=i.length?4096|l:-4097&l)}return Eg(t,c,e,n,r,s,o,a)}function rs(t,e,n){var i=t.B;return bg(t,i,0|i[fe],e,n,void 0,!1,!0)}function wg(t){return t==null&&(t=void 0),t}function Me(t,e,n,i,r){return Ie(t,n,i=wg(i),r),i&&!hn(i)&&xr(t.B),t}function ki(t,e,n,i){e:{var r=i=wg(i);is(t);let s=t.B,a=0|s[fe];if(r==null){let o=Bh(s);if(kh(o,s,a,n)!==e)break e;o.set(n,0)}else a=Tg(s,a,n,e);Ft(s,a,e,r)}return i&&!hn(i)&&xr(t.B),t}function Ju(t,e,n){is(t);var i=t.B,r=0|i[fe];if(n==null)Ft(i,r,e);else{var s=n===gr?7:0|n[fe],a=s,o=Zs(s),l=o||Object.isFrozen(n),u=!0,c=!0;for(let f=0;f<n.length;f++){var h=n[f];o||(h=hn(h),u&&(u=!h),c&&(c=h))}o||(s=u?13:5,s=c?-4097&s:4096|s),l&&s===a||(n=Jn(n),a=0,s=Hr(s,r)),s!==a&&Ot(n,s),r=Ft(i,r,e,n),2&s||!(4096&s||16&s)||xr(i,r)}return t}function Hr(t,e){return-273&(2&e?2|t:-3&t)}function bl(t,e,n,i){is(t);var r=t.B;t=bg(t,r,0|r[fe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===gr?7:0|t[fe],(i=hn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Ot(t,n),i||xr(r)}function kn(t,e,n){return ns(xt(t,e,n))}function un(t,e){return xt(t,e,void 0,Tn)??0}function Qu(t,e,n,i){return it(t,e,n=Ag(t,i)===n?n:-1,void 0)}function ei(t,e,n){if(n!=null){if(typeof n!="number"||!eo(n))throw Wa("int32");n|=0}Ie(t,e,n)}function Qo(t,e,n){return Ie(t,e,n==null?n:function(i){if(s??(s=1024),!sa(i))throw Wa("uint64");var r=typeof i;switch(s){case 512:switch(r){case"string":return Ku(i);case"bigint":return String(Ca(64,i));default:return Np(i)}case 1024:switch(r){case"string":var s=vr(Number(i));return Qn(s)&&s>=0?i=Tt(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Qr()?Tt(Ca(64,BigInt(i))):Tt(cg(i)?i:ts(i,Zr))),i;case"bigint":return Tt(Ca(64,i));default:return Tt(i>=0&&Qn(i)?i:Np(i))}case 0:switch(r){case"string":return Ku(i);case"bigint":return Tt(Ca(64,i));default:return hg(i)}default:return ag(s)}}(n))}function Se(t,e,n){Ie(t,e,n==null?n:ju(n))}function Gn(t,e,n){Us(t,e,Bi(n),"")}function wl(t,e,n){{is(t);let a=t.B,o=0|a[fe];if(n==null)Ft(a,o,e);else{var i=t=n===gr?7:0|n[fe],r=Zs(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=Jn(n),i=0,t=Hr(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let l=n[r],u=pg(l);Object.is(l,u)||(s&&(n=Jn(n),i=0,t=Hr(t,o),s=!1),n[r]=u)}t!==i&&(s&&(n=Jn(n),t=Hr(t,o)),Ot(n,t)),Ft(a,o,e,n)}}}function nc(t,e,n){is(t),Nr(t,e,Kt,2,!0).push(pg(n))}var bs=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function ic(t,e){if(typeof t=="string")return new bs(Y0(t),e);if(Array.isArray(t))return new bs(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new bs(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new bs(t,!1);if(t.constructor===hi)return e=wh(t)||new Uint8Array(0),new bs(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new bs(t,!1);throw Error()}function Gh(t,e){var n=0,i=0,r=0,s=t.j,a=t.h;do{var o=s[a++];n|=(127&o)<<r,r+=7}while(r<32&&128&o);if(r>32)for(i|=(127&o)>>4,r=3;r<32&&128&o;r+=7)i|=(127&(o=s[a++]))<<r;if(Vr(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function Hh(t){for(var e=0,n=t.h,i=n+10,r=t.j;n<i;){let s=r[n++];if(e|=s,!(128&s))return Vr(t,n),!!(127&e)}throw Error()}function Xi(t){return Rg(t,!1)}function Rg(t,e){var n=t.j,i=t.h,r=n[i++],s=127&r;if(128&r&&(s|=(127&(r=n[i++]))<<7,128&r&&(s|=(127&(r=n[i++]))<<14,128&r&&(s|=(127&(r=n[i++]))<<21,128&r)))){if(s|=(r=n[i++])<<28,e){if(240&r)throw Error()}else if(128&r&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Vr(t,i),s}function pi(t){return Xi(t)>>>0}function Rl(t){return Gh(t,sg)}function eh(t){var e=t.j,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],Vr(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function Cl(t){var e=eh(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function Ey(t){return Xi(t)}function Vr(t,e){if(t.h=e,e>t.i)throw Error()}function Cg(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function Lg(t,e){if(e==0)return Yr();var n=Cg(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):ny?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Yr():new hi(n,js)}var My=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:r=!1}={}){this.fa=i,this.oa=r,t&&(t=ic(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},zp=[],Js=0;function Pg(t,e,n,i){if(Ll.length){let r=Ll.pop();return r.C(i),r.h.init(t,e,n,i),r}return new yy(t,e,n,i)}function Dg(t){t.h.clear(),t.i=-1,t.j=-1,Ll.length<100&&Ll.push(t)}function Ig(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=BM?Rg(t.h,!0)>>>0:pi(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function el(t){try{switch(t.j){case 0:t.j!=0?el(t):Hh(t.h);break;case 1:var e=t.h;Vr(e,e.h+8);break;case 2:if(t.j!=2)el(t);else{var n=pi(t.h),i=t.h;Vr(i,i.h+n)}break;case 5:var r=t.h;Vr(r,r.h+4);break;case 3:Ug();let s=t.i;try{for(;;){if(!Ig(t))throw Error();if(t.j==4){if(t.i!=s)throw Error();break}el(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Js>0&&Js--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function Ug(){if(Js>=100)throw new SyntaxError;Js++}function to(t,e,n){var i=t.h.i,r=pi(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.i=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.i=i,e}function Vh(t){var e=pi(t.h),n=Cg(t=t.h,e);if(t=t.j,FM){var i,r=t;(i=ru)||(i=ru=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(Ho===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ho=!0}catch{Ho=!1}}throw!Ho&&(ru=void 0),o}}else{e=(s=n)+e,n=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?Rr():(o=t[s++],a<194||(192&o)!=128?(s--,Rr()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?Rr():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,Rr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?Rr():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,Rr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Rr(),n.length>=8192&&(l=Tp(l,n),n.length=0)}s=Tp(l,n)}return s}function Wh(t){var e=pi(t.h);return Lg(t.h,e)}function no(t,e,n){var i=pi(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var yy=class{constructor(t,e,n,i){if(zp.length){let r=zp.pop();r.init(t,e,n,i),t=r}else t=new My(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},Ll=[];function Ay(t,e){return new Pl(t,e)}function Ty(t,e){return new Dl(t,e)}function by(t){return new Pl(4294967295&t,Math.floor(t/4294967296))}var wy,Pl=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function Ry(t){return new Dl(4294967295&t,Math.floor(t/4294967296))}var Cy,Gp,Hp,Vp,lu,Wp,Ea,Vo,Dl=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function Ng(t,e,n){return typeof BigInt64Array<"u"?(Ea||(Ea=new BigInt64Array(1),Vo=new Uint32Array(Ea.buffer),Ea[0]=BigInt(1),Wp=Vo[0]===1),Ea[0]=t,new e(Vo[t=Wp?0:1],Vo[1-t])):(lu||(Gp=BigInt(Number.MIN_SAFE_INTEGER),Hp=BigInt(Number.MAX_SAFE_INTEGER),Vp=BigInt(4294967295),lu=BigInt(32)),t>=Gp&&t<=Hp?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Vp),Number(t>>lu))))}function mr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function qa(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function la(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function io(t,e){if(e>=0)la(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var Ly=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function Fg(t,e){mr(this,t,e)}function Py(t,e){var n=e>>31;mr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Qs(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function fn(t,e,n){la(t.h,8*e+n)}function Xh(t,e){return fn(t,e,2),e=t.h.end(),Qs(t,e),e.push(t.j),e}function $h(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function Og(t,e,n){if(n!=null)switch(fn(t,e,0),typeof n){case"number":es(n,Fg,t.h);break;case"bigint":e=Ng(n,Dl,Ry),mr(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?ts(n,Ty):null:Cy||(Cy=new Dl(0,0)),mr(t.h,e.j,e.h)}}function ro(t,e,n){fn(t,e,2),la(t.h,n.length),Qs(t,t.h.end()),Qs(t,n)}function Il(t,e,n,i){n!=null&&(e=Xh(t,e),i(n,t),$h(t,e))}var Dy=class{constructor(){this.i=[],this.j=0,this.h=new Ly}};function Vn(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var qh=Vn(),Bg=Vn(),jh=Vn(),rc=Vn(),Yh=Vn(),sc=Vn(),Iy=Vn(),Uy=Vn(),ac=Vn(),Ny=Vn(),oc=Vn(),Kh=Vn();function ji(t,e,n){var i=t.B;fi&&fi in i&&(i=i[fi])&&delete i[e.h],i=_r(0|t.B[fe]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var ce=class{constructor(t,e){this.B=gg(t,e,void 0,2048)}toJSON(){return mg(this)}v(){var r;var t=CA,e=this.B,n=t.h,i=fi;return ia&&i&&((r=e[i])==null?void 0:r[n])!=null&&Ys($M,3),e=_r(0|this.B[fe]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};ce.prototype[J0]=tg,ce.prototype.toString=function(){return this.B.toString()};var ca=class{constructor(t,e,n){this.h=t,this.j=e,t=qh,this.i=!!t&&n===t||!1}};function lc(t,e){return new ca(t,e,qh)}function kg(t,e,n,i,r){Il(t,n,Vg(e,i),r)}var zg,Gg,Fy=lc(function(t,e,n,i,r){return t.j===2&&(to(t,zh(e,i,n),r),!0)},kg),Oy=lc(function(t,e,n,i,r){return t.j===2&&(to(t,zh(e,i,n),r),!0)},kg),cc=Symbol(),uc=Symbol(),th=Symbol(),Xp=Symbol(),$p=Symbol();function ss(t,e,n,i){var r=i[t];if(r)return r;(r={}).Ca=i,r.ba=function(h){switch(typeof h){case"boolean":return my||(my=[0,void 0,!0]);case"number":return h>0?void 0:h===0?gy||(gy=[0,void 0]):[-h,void 0];case"string":return[0,h];case"object":return h}}(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,zg??(zg=s),Gg??(Gg=i[a+1]),s=i[a+=2]));for(var o={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=i[++a]}for(l=1;s!==void 0;){let h;typeof s=="number"&&(l+=s,s=i[++a]);var u=void 0;if(s instanceof ca?h=s:(h=Fy,a--),h==null?void 0:h.i){s=i[++a],u=i;var c=a;typeof s=="function"&&(s=s(),u[c]=s),u=s}for(c=l+1,typeof(s=i[++a])=="number"&&s<0&&(c-=s,s=i[++a]);l<c;l++){let f=o[l];u?n(r,l,h,u,f):e(r,l,h,f)}}return i[t]=r}function Hg(t){return Array.isArray(t)?t[0]instanceof ca?t:[Oy,t]:[t,void 0]}function Vg(t,e){return t instanceof ce?t.B:Array.isArray(t)?Gr(t,e):void 0}function Zh(t,e,n,i){var r=n.h;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function Jh(t,e,n,i,r){var s,a,o=n.h;t[e]=(l,u,c)=>o(l,u,c,a||(a=ss(uc,Zh,Jh,i).ba),s||(s=Qh(i)),r)}function Qh(t){var e=t[th];if(e!=null)return e;var n=ss(uc,Zh,Jh,t);return e=n.va?(i,r)=>zg(i,r,n):(i,r)=>{e:{Ug();try{for(;Ig(r)&&r.j!=4;){let f=r.i,p=n[f];if(p==null){let g=n.extensions;if(g){let _=g[f];if(_){let m=ky(_);m!=null&&(p=n[f]=m)}}}if(p==null||!p(r,i,f)){var s=r;let g=s.o;if(el(s),s.ua)var a=void 0;else{let _=s.h.h-g;s.h.h=g,a=Lg(s.h,_)}s=void 0;var o=i,l=f,u=a;u&&((s=o[fi]??(o[fi]=new Zu))[l]??(s[l]=[])).push(u)}}let h=ec(i);h&&(h.h=n.Ca[$p]);var c=!0;break e}catch(h){throw h instanceof RangeError?new SyntaxError:h}finally{Js>0&&Js--}c=void 0}return c},t[th]=e,t[$p]=By.bind(t),e}function By(t,e,n,i){var r=this[uc],s=this[th],a=Gr(void 0,r.ba),o=ec(t);if(o){var l=!1,u=r.extensions;if(u){if(r=(c,h,f)=>{if(f.length!==0)if(u[h])for(let p of f){c=Pg(p);try{l=!0,s(a,c)}finally{Dg(c)}}else i==null||i(t,h,f)},e==null)Tl(o,r);else if(o!=null){let c=o[e];c&&r(o,e,c)}if(l){let c=0|t[fe];if(2&c&&2048&c&&!(n!=null&&n.Qa))throw Error();let h=_r(c),f=(p,g)=>{if(di(t,p,h)!=null){if((n==null?void 0:n.Pa)===1)return;throw Error()}g!=null&&(c=Ft(t,c,p,g,h)),delete o[p]};e==null?ng(a,0|a[fe],(p,g)=>{f(p,g)}):f(e,di(a,e,h))}}}}function ky(t){var e=(t=Hg(t))[0].h;if(t=t[1]){let n=Qh(t),i=ss(uc,Zh,Jh,t).ba;return(r,s,a)=>e(r,s,a,i,n)}return e}function hc(t,e,n){t[e]=n.j}function fc(t,e,n,i){var r,s,a=n.j;t[e]=(o,l,u)=>a(o,l,u,s||(s=ss(cc,hc,fc,i).ba),r||(r=Wg(i)))}function Wg(t){var e=t[Xp];if(!e){let n=ss(cc,hc,fc,t);e=(i,r)=>Xg(i,r,n),t[Xp]=e}return e}function Xg(t,e,n){ng(t,0|t[fe],(i,r)=>{if(r!=null){var s=function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var u=(l=Hg(l))[0].j;if(l=l[1]){let c=Wg(l),h=ss(cc,hc,fc,l).ba;l=a.va?Gg(h,c):(f,p,g)=>u(f,p,g,h,c)}else l=u;return a[o]=l}}(n,i);s?s(e,r,i):i<500||Ys($u,3)}}),(t=ec(t))&&Tl(t,(i,r,s)=>{for(Qs(e,e.h.end()),i=0;i<s.length;i++)Qs(e,wh(s[i])||new Uint8Array(0))})}var zy=Tt(0);function Yi(t,e,n){if(Array.isArray(e)){var i=0|e[fe];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&Ot(e,t),n&&2&t&&Object.freeze(e),e}}var $g=(t,e)=>{var n=new Dy;Xg(t.B,n,ss(cc,hc,fc,e)),Qs(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.i=[t],t};function Ut(t,e,n){return new ca(t,e,n)}function Ki(t,e,n){return new ca(t,e,n)}function Wt(t,e,n){Ft(t,0|t[fe],e,n,_r(0|t[fe]))}var Gy=lc(function(t,e,n,i,r){if(t.j!==2)return!1;if(t=Jn(t=to(t,Gr([void 0,void 0],i),r)),r=_r(i=0|e[fe]),2&i)throw Error();var s=di(e,n,r);if(s instanceof Wi)2&s.N?((s=s.da()).push(t),Ft(e,i,n,s,r)):s.Ka(t);else if(Array.isArray(s)){var a=0|s[fe];8192&a||Ot(s,a|=8192),2&a&&Ft(e,i,n,s=yg(s),r),s.push(t)}else Ft(e,i,n,Xa([t]),r);return!0},function(t,e,n,i,r){if(e instanceof Wi)e.forEach((s,a)=>{Il(t,n,Gr([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&Il(t,n,Gr(a,i),r)}Xa(e)}});function qg(t,e,n){(e=Tn(e))!=null&&(fn(t,n,5),qa(t.h,Ch(e)))}function ef(t,e,n){(e=Dh(e))!=null&&Og(t,n,e)}function jg(t,e,n){(e=ns(e))!=null&&e!=null&&(fn(t,n,0),io(t.h,e))}function Yg(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(fn(t,n,0),t.h.h.push(e?1:0))}function Kg(t,e,n){(e=Kt(e))!=null&&ro(t,n,X0(e))}function Zg(t,e,n,i,r){Il(t,n,Vg(e,i),r)}function tf(t,e,n){(e=dg(e))!=null&&ro(t,n,ic(e,!0).buffer)}function Jg(t,e,n){(e=og(e))!=null&&e!=null&&(fn(t,n,0),la(t.h,e))}function Qg(t,e,n){(e=ns(e))!=null&&(e=parseInt(e,10),fn(t,n,0),io(t.h,e))}function e_(t,e,n){return(t.j===5||t.j===2)&&(e=Sr(e,0|e[fe],n),t.j==2?no(t,Cl,e):e.push(Cl(t.h)),!0)}function t_(t,e,n){return t.j===0&&(Wt(e,n,Rl(t.h)),!0)}function n_(t,e,n){return(t.j===0||t.j===2)&&(e=Sr(e,0|e[fe],n),t.j==2?no(t,Xi,e):e.push(Xi(t.h)),!0)}function i_(t,e,n){return t.j===2&&(Wt(e,n,(t=Wh(t))===Yr()?void 0:t),!0)}var qp=Ut(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=eh(i);var r=eh(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,Wt(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Tn(e))!=null&&(fn(t,n,1),t=t.h,(n=ig||(ig=new DataView(new ArrayBuffer(8)))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),qa(t,e),qa(t,n))},Ny),wt=Ut(function(t,e,n){return t.j===5&&(Wt(e,n,Cl(t.h)),!0)},qg,ac),Hy=Ki(e_,function(t,e,n){if((e=Yi(Tn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(fn(i,r,5),qa(i.h,Ch(s)))}},ac),nf=Ki(e_,function(t,e,n){if((e=Yi(Tn,e,!0))!=null&&e.length)for(fn(t,n,2),la(t.h,4*e.length),n=0;n<e.length;n++)qa(t.h,Ch(e[n]))},ac),Vy=Ut(function(t,e,n){return t.j===5&&(Wt(e,n,(t=Cl(t.h))===0?void 0:t),!0)},qg,ac),Ma=Ut(function(t,e,n){return t_(t,e,n)},ef,sc),gt=Ut(function(t,e,n){return t_(t,e,n)},ef,sc),Wy=Ki(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=Sr(e,0|e[fe],n),t.j==2?no(t,Rl,e):e.push(Rl(t.h)),t=!0),t},function(t,e,n){if((e=Yi(Dh,e,!1))!=null)for(let i=0;i<e.length;i++)Og(t,n,e[i])},sc),tl=Ut(function(t,e,n){return t.j!==0?e=!1:(Wt(e,n,(t=Rl(t.h))===zy?void 0:t),e=!0),e},ef,sc),Ul=Ut(function(t,e,n){return t.j!==0?t=!1:(Wt(e,n,Gh(t.h,iy)),t=!0),t},function(t,e,n){if(e=function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return Tt(Ca(64,i));if(sa(i)){if(r==="string")return Ku(i);if(r==="number")return hg(i)}}(e),e!=null&&e!=null)switch(fn(t,n,0),typeof e){case"number":es(e,Fg,t.h);break;case"bigint":n=Ng(e,Pl,by),mr(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?ts(e,Ay):null:wy||(wy=new Pl(0,0)),mr(t.h,n.j,n.h)}},Iy),Xe=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,Xi(t.h)),!0)},jg,rc),jp=Ki(n_,function(t,e,n){if((e=Yi(ns,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(fn(i,r,0),io(i.h,s))}},rc),ua=Ki(n_,function(t,e,n){if((e=Yi(ns,e,!0))!=null&&e.length){n=Xh(t,n);for(let i=0;i<e.length;i++)io(t.h,e[i]);$h(t,n)}},rc),Fr=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,(t=Xi(t.h))===0?void 0:t),!0)},jg,rc),Te=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,Hh(t.h)),!0)},Yg,Bg),Wr=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,(t=Hh(t.h))===!1?void 0:t),!0)},Yg,Bg),zt=Ki(function(t,e,n){return t.j===2&&(t=Vh(t),Sr(e,0|e[fe],n).push(t),!0)},function(t,e,n){if((e=Yi(Kt,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ro(i,r,X0(s))}},jh),Ii=Ut(function(t,e,n){return t.j===2&&(Wt(e,n,(t=Vh(t))===""?void 0:t),!0)},Kg,jh),ne=Ut(function(t,e,n){return t.j===2&&(Wt(e,n,Vh(t)),!0)},Kg,jh),vt=function(t,e,n=qh){return new ca(t,e,n)}(function(t,e,n,i,r){return t.j===2&&(i=Gr(void 0,i),Sr(e,0|e[fe],n).push(i),to(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)Zg(t,e[s],n,i,r);1&(t=0|e[fe])||Ot(e,1|t)}}),Qe=lc(function(t,e,n,i,r,s){if(t.j!==2)return!1;var a=0|e[fe];return Tg(e,a,s,n,_r(a)),to(t,e=zh(e,i,n),r),!0},Zg),Os=Ut(function(t,e,n){return t.j===2&&(Wt(e,n,Wh(t)),!0)},tf,oc),r_=Ki(function(t,e,n){return t.j===2&&(t=Wh(t),Sr(e,0|e[fe],n).push(t),!0)},function(t,e,n){if((e=Yi(dg,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ro(i,r,ic(s,!0).buffer)}},oc),s_=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,pi(t.h)),!0)},Jg,Yh),Xy=Ki(function(t,e,n){return(t.j===0||t.j===2)&&(e=Sr(e,0|e[fe],n),t.j==2?no(t,pi,e):e.push(pi(t.h)),!0)},function(t,e,n){if((e=Yi(og,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(fn(i,r,0),la(i.h,s))}},Yh),$y=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,(t=pi(t.h))===0?void 0:t),!0)},Jg,Yh),he=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,Xi(t.h)),!0)},Qg,Kh),nl=Ut(function(t,e,n){return t.j===0&&(Wt(e,n,(t=Xi(t.h))===0?void 0:t),!0)},Qg,Kh),qy=Ut(function(t,e,n){return t.j!==0?t=!1:(Wt(e,n,function(i){return Gh(i,(r,s)=>{var a=-(1&r);return sg(r=(r>>>1|s<<31)^a,s>>>1^a)})}(t.h)),t=!0),t},function(t,e,n){if((e=Dh(e))!=null&&e!=null)switch(fn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),mr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),mr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:ts(e,Py,t.h)}},Uy);class jy{constructor(e,n){this.h=e,this.j=n,this.i=it,this.o=Me,this.defaultValue=void 0}register(){Yl(this)}}function mi(t,e){return new jy(t,e)}function Er(t,e){return(n,i)=>{e:{let s={oa:!0};i&&Object.assign(s,i),n=Pg(n,void 0,void 0,s);try{let a=new t,o=a.B;Qh(e)(o,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Dg(n)}r=void 0}return r}}function rf(t){return e=>$g(e,t)}function dc(t){return function(){return $g(this,t)}}var Yy=[0,Os,r_,Te,ne],Ky=[0,Ii,[0,nl,[0,tl,Fr],nl,-1,[0,he],nl,-1],Ut(i_,tf,oc)],cu,Yp=class extends ce{constructor(t){super(t)}},Kp=[0,Ii,Ut(i_,function(t,e,n){if(e!=null){if(e instanceof ce){let i=e.Ra;return void(i?(e=i(e),e!=null&&ro(t,n,ic(e,!0).buffer)):Ys($u,3))}if(Array.isArray(e))return void Ys($u,3)}tf(t,e,n)},oc)],Zy=[0,1,[0,12,Xe,10,Te],[0,7,[0,Xe,-1]]],Zp=globalThis.trustedTypes,Jy=class{constructor(t){this.h=t}toString(){return this.h+""}};function Jp(t){var e;return cu===void 0&&(cu=function(){var n=null;if(!Zp)return n;try{let i=r=>r;n=Zp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n}()),t=(e=cu)?e.createScriptURL(t):t,new Jy(t)}function Qy(t,...e){if(e.length===0)return Jp(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Jp(n)}var a_=[0,Xe,he,Te,-1,ua,he,-1,Te,-1],o_=[0,he,-1,Te],l_=class extends ce{constructor(t){super(t)}},c_=[0,Te,ne,Te,he,-1,Ki(function(t,e,n){return(t.j===0||t.j===2)&&(e=Sr(e,0|e[fe],n),t.j==2?no(t,Ey,e):e.push(Xi(t.h)),!0)},function(t,e,n){if((e=Yi(ns,e,!0))!=null&&e.length){n=Xh(t,n);for(let i=0;i<e.length;i++)io(t.h,e[i]);$h(t,n)}},Kh),ne,-1,[0,Te,-1],he,Te,-1,o_],eA=class extends ce{constructor(t){super(t)}},tA=class extends ce{constructor(t){super(t)}},u_=class extends ce{constructor(t){super(t)}h(){return xg(this,9)}},h_=[0,3,Te,-1,2,[0,[2],Xe,Qe,[0,s_]],[0,he,Te,he,Te,he,4,[0,Te,ne,-1,Te,Xe,-1,Te],he,Te,-4,he,zt,Te,zt,Te,-1,Xe,Te,-3,[0,Te,Xe],[0,ne,Xe,-1],[0,Te],[0,Te,-1],[0,Te,Xe,-1]],[0,[3,4],ne,-1,Qe,[0,Xe,he],Qe,[0,he,-2]],[0],ne,Te],f_=[0,ne,-2],Qp=class extends ce{constructor(t){super(t)}},d_=[0],nA=class extends ce{constructor(t){super(t)}},p_=[0,Xe,Te,1,Te,-4],ti=class extends ce{constructor(t){super(t,2)}},Gt={};Gt[336783863]=[0,ne,Te,-1,Xe,[0,[1,2,3,4,5,6,7,8,9],Qe,d_,Qe,c_,Qe,f_,Qe,p_,Qe,a_,Qe,[0,ne,-2],Qe,[0,ne,he],Qe,h_,Qe,o_],[0,ne],Te,[0,[1,3],[2,4],Qe,[0,ua],-1,Qe,[0,zt],-1,vt,[0,ne,-1]],ne];var em=[0,tl,-1,Wr,-3,tl,ua,Ii,Fr,tl,-1,Wr,Fr,Wr,-2,Ii];function Pt(t,e){nc(t,3,e)}function nt(t,e){nc(t,4,e)}var bn=class extends ce{constructor(t){super(t,500)}C(t){return Me(this,0,7,t)}},Ua=[-1,{}],tm=[0,ne,1,Ua],nm=[0,ne,zt,Ua];function ni(t,e){bl(t,1,bn,e)}function Bt(t,e){nc(t,10,e)}function ut(t,e){nc(t,15,e)}var Wn=class extends ce{constructor(t){super(t,500)}C(t){return Me(this,0,1001,t)}},m_=[-500,vt,[-500,Ii,-1,zt,-3,[-2,Gt,Te],vt,Kp,Fr,-1,tm,nm,vt,[0,Ii,Wr],Ii,em,Fr,zt,987,zt],4,vt,[-500,ne,-1,[-1,{}],998,ne],vt,[-500,ne,zt,-1,[-2,{},Te],997,zt,-1],Fr,vt,[-500,ne,zt,Ua,998,zt],zt,Fr,tm,nm,vt,[0,Ii,-1,Ua],zt,-2,em,Ii,-1,Wr,[0,Wr,$y],978,Ua,vt,Kp];Wn.prototype.h=dc(m_);var iA=Er(Wn,m_),rA=class extends ce{constructor(t){super(t)}},g_=class extends ce{constructor(t){super(t)}h(){return rs(this,rA,1)}},__=[0,vt,[0,Xe,wt,ne,-1]],pc=Er(g_,__),sA=class extends ce{constructor(t){super(t)}},aA=class extends ce{constructor(t){super(t)}},uu=class extends ce{constructor(t){super(t)}i(){return it(this,sA,2)}h(){return rs(this,aA,5)}},v_=Er(class extends ce{constructor(t){super(t)}},[0,zt,ua,nf,[0,he,[0,Xe,-3],[0,wt,-3],[0,Xe,-1,[0,vt,[0,Xe,-2]]],vt,[0,wt,-1,ne,wt]],ne,-1,gt,vt,[0,Xe,wt],zt,gt]),oA=class extends ce{constructor(t){super(t)}},Bs=Er(class extends ce{constructor(t){super(t)}},[0,vt,[0,wt,-4]]),lA=class extends ce{constructor(t){super(t)}},so=Er(class extends ce{constructor(t){super(t)}},[0,vt,[0,wt,-4]]),cA=class extends ce{constructor(t){super(t)}},uA=[0,Xe,-1,nf,he],x_=class extends ce{constructor(t){super(t)}};x_.prototype.h=dc([0,wt,-4,gt]);var hA=class extends ce{constructor(t){super(t)}},fA=Er(class extends ce{constructor(t){super(t)}},[0,vt,[0,1,Xe,ne,__],gt]),dA=class extends ce{constructor(t){super(t)}},pA=class extends ce{constructor(t){super(t)}h(){var t=xt(this,1,void 0,Mg);return t??Yr()}},mA=class extends ce{constructor(t){super(t)}},il=[1,2],gA=Er(class extends ce{constructor(t){super(t)}},[0,vt,[0,il,Qe,[0,nf],Qe,[0,Os],Xe,ne],gt]),sf=class extends ce{constructor(t){super(t)}},S_=[0,ne,Xe,wt,zt,-1],im=class extends ce{constructor(t){super(t)}},_A=[0,Te,-1],Nl=class extends ce{constructor(t){super(t)}h(){return Sg(this,2,zi)}i(){return Qu(this,u_,6,zi)}},zi=[1,2,3,4,5,6],Fl=class extends ce{constructor(t){super(t)}h(){return xt(this,1,void 0,Mg)!=null}i(){return Kt(xt(this,2))!=null}},Dt=class extends ce{constructor(t){super(t)}},E_=[0,Os,ne,[0,Xe,gt,-1],[0,Ul,gt]],It=[0,E_,Te,[0,zi,Qe,p_,Qe,c_,Qe,a_,Qe,d_,Qe,f_,Qe,h_],he],vA=rf(It),mc=class extends ce{constructor(t){super(t)}},af=[0,It,wt,-1,Xe],xA=mi(502141897,mc);Gt[502141897]=af;var SA=Er(class extends ce{constructor(t){super(t)}},[0,[0,he,-1,Hy,Xy],uA]),M_=class extends ce{constructor(t){super(t)}},y_=class extends ce{constructor(t){super(t)}},nh=[0,It,wt,[0,It],Te],EA=mi(508968150,y_);Gt[508968150]=[0,It,af,nh,wt,[0,[0,E_]]],Gt[508968149]=nh;var ws=class extends ce{constructor(t){super(t)}i(){return it(this,sf,2)}h(){Ie(this,2)}},A_=[0,It,S_];Gt[478825465]=A_;var MA=class extends ce{constructor(t){super(t)}},T_=class extends ce{constructor(t){super(t)}},of=class extends ce{constructor(t){super(t)}},lf=class extends ce{constructor(t){super(t)}},b_=class extends ce{constructor(t){super(t)}},rm=[0,It,[0,It],A_,-1],w_=[0,It,wt,Xe],cf=[0,It,wt],R_=[0,It,w_,cf,wt],yA=mi(479097054,b_);Gt[479097054]=[0,It,R_,rm],Gt[463370452]=rm,Gt[464864288]=w_;var AA=mi(462713202,lf);Gt[462713202]=R_,Gt[474472470]=cf;var TA=class extends ce{constructor(t){super(t)}},C_=class extends ce{constructor(t){super(t)}},L_=class extends ce{constructor(t){super(t)}},P_=class extends ce{constructor(t){super(t)}},uf=[0,It,wt,-1,Xe],ih=[0,It,wt,Te];P_.prototype.h=dc([0,It,cf,[0,It],af,nh,uf,ih]);var D_=class extends ce{constructor(t){super(t)}},bA=mi(456383383,D_);Gt[456383383]=[0,It,S_];var I_=class extends ce{constructor(t){super(t)}},wA=mi(476348187,I_);Gt[476348187]=[0,It,_A];var RA=class extends ce{constructor(t){super(t)}},sm=class extends ce{constructor(t){super(t)}},U_=[0,he,-1],CA=mi(458105876,class extends ce{constructor(t){super(t)}h(){var t=this.B,e=0|t[fe],n=hn(this,e);return t=function(i,r,s,a){var o=sm;!a&&oa(i)&&(s=0|(r=i.B)[fe]);var l=di(r,2);if(i=!1,l==null){if(a)return Op();l=[]}else if(l.constructor===Wi){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[fe]):l=[];if(a){if(!l.length)return Op();i||(i=!0,ra(l))}else i&&(i=!1,Xa(l),l=yg(l));return!i&&32&s&&Qa(l,32),s=Ft(r,s,2,a=new Wi(l,o,oy,void 0)),i||xr(r,s),a}(this,t,e,n),!n&&sm&&(t.Da=!0),t}});Gt[458105876]=[0,U_,Gy,[!0,gt,[0,ne,-1,zt]],[0,ua,Te,he],Te];var N_=class extends ce{constructor(t){super(t)}},LA=mi(458105758,N_);Gt[458105758]=[0,It,ne,U_];var PA=class extends ce{constructor(t){super(t)}},DA=class extends ce{constructor(t){super(t)}},IA=class extends ce{constructor(t){super(t)}},UA=rf([0,vt,[0,nl,vt,[0,Vy,-1],Wr]]),F_=class extends ce{constructor(t){super(t)}},NA=mi(443442058,F_);Gt[443442058]=[0,It,ne,Xe,wt,zt,-1,Te,wt],Gt[514774813]=uf;var O_=class extends ce{constructor(t){super(t)}},FA=mi(516587230,O_);function rh(t,e){return e=e?_g(e):new sf,t.displayNamesLocale!==void 0?Ie(e,1,Bi(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Ie(e,1),t.maxResults!==void 0?ei(e,2,t.maxResults):"maxResults"in t&&Ie(e,2),t.scoreThreshold!==void 0?Se(e,3,t.scoreThreshold):"scoreThreshold"in t&&Ie(e,3),t.categoryAllowlist!==void 0?wl(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Ie(e,4),t.categoryDenylist!==void 0?wl(e,5,t.categoryDenylist):"categoryDenylist"in t&&Ie(e,5),e}function B_(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function hf(t,e=-1,n=""){return{categories:t.map(i=>({index:kn(i,1)??0??-1,score:un(i,2)??0,categoryName:Kt(xt(i,3))??""??"",displayName:Kt(xt(i,4))??""??""})),headIndex:e,headName:n}}function OA(t){var e={classifications:rs(t,hA,1).map(n=>{var i;return hf(((i=it(n,g_,4))==null?void 0:i.h())??[],kn(n,2)??0,Kt(xt(n,3))??"")})};return function(n){return n==null?n:typeof n=="bigint"?(qu(n)?n=Number(n):(n=zr(64,n),n=qu(n)?Number(n):String(n)),n):sa(n)?typeof n=="number"?Ph(n):yl(n):void 0}(xt(t,2,void 0,Al))!=null&&(e.timestampMs=B_(xt(t,2,void 0,Al)??vg)),e}function k_(t){var a,o;var e=Nr(t,3,Tn),n=Nr(t,2,ns),i=Nr(t,1,Kt),r=Nr(t,9,Kt),s={categories:[],keypoints:[]};for(let l=0;l<e.length;l++)s.categories.push({score:e[l],index:n[l]??-1,categoryName:i[l]??"",displayName:r[l]??""});if((e=(a=it(t,uu,4))==null?void 0:a.i())&&(s.boundingBox={originX:kn(e,1,nr)??0,originY:kn(e,2,nr)??0,width:kn(e,3,nr)??0,height:kn(e,4,nr)??0,angle:0}),(o=it(t,uu,4))==null?void 0:o.h().length)for(let l of it(t,uu,4).h())s.keypoints.push({x:xt(l,1,nr,Tn)??0,y:xt(l,2,nr,Tn)??0,score:xt(l,4,nr,Tn)??0,label:Kt(xt(l,3,nr))??""});return s}function ao(t){var e=[];for(let n of rs(t,lA,1))t={x:un(n,1)??0,y:un(n,2)??0,z:un(n,3)??0,visibility:un(n,4)??0},xt(n,5,void 0,Tn)!=null&&(t.presence=un(n,5)??0),e.push(t);return e}function ks(t){var e=[];for(let n of rs(t,oA,1))t={x:un(n,1)??0,y:un(n,2)??0,z:un(n,3)??0,visibility:un(n,4)??0},xt(n,5,void 0,Tn)!=null&&(t.presence=un(n,5)??0),e.push(t);return e}function am(t){return Array.from(t,e=>e>127?e-256:e)}function om(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}Gt[516587230]=[0,It,uf,ih,wt],Gt[518928384]=ih;function Ls(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),r=e==null;return e=r?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...r?{crossOriginStorage:"*"}:{}})}function Xr(t,e=!1){return Ls("vision",t,e)}var Dr=class{};async function zs(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:r}=t;return{O:i??await n(),value:r}}function lm(t){return Ie(new sh,1,Hi(t))}Dr.forMaskTracker=function(t,e=!1){return Ls("mask_tracker",t??Qy``,e)},Dr.forVisionTasks=Xr,Dr.forTextTasks=function(t,e=!1){return Ls("text",t,e)},Dr.forRetrievalTasks=function(t,e=!1){return Ls("retrieval",t,e)},Dr.forDecisionTasks=function(t,e=!1){return Ls("decision",t,e)},Dr.forAudioTasks=function(t,e=!1){return Ls("audio",t,e)};var sh=class extends ce{constructor(t){super(t)}},BA=class extends ce{constructor(t){super(t)}},cm=[0,he,2,Ul,-2,gt,vt,[0,he,gt]],kA=class extends ce{constructor(t){super(t)}},zA=class extends ce{constructor(t){super(t)}};function ah(t,e){return Ie(t,1,Hi(e))}function oh(t,e){return Ie(t,2,Hi(e))}var lh=class extends ce{constructor(t){super(t)}},Ol=[3,4,5,6,7],GA=class extends ce{constructor(t){super(t)}},z_=class extends ce{constructor(t){super(t)}};z_.prototype.h=dc([0,[0,he,ne,-3,he],[0,Ol,he,-1,Qe,[0,he,ne,Ul],Qe,cm,Qe,[0,1,cm],Qe,[0,he],Qe,[0,he,ne,Ul]]]);var HA=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0}(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.na>0?setTimeout(()=>{r.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&r?r.signal:null});a.ok?e==null||e(await a.text()):n==null||n(a.status)}catch(a){(a==null?void 0:a.name)==="AbortError"?n==null||n(408):n==null||n(0)}finally{clearTimeout(s)}}},VA=class extends ce{constructor(t){super(t,38)}},um=[-4,{},Zy,he,Ky],hm=[0,ne,he,1,ne,-1,he,1,he,1,gt],fm=[0,he,ne,-2],dm=[0,ne,he],pm=[0,ne,he],mm=[0,Te,-3],gm=[0,he,ne,-1,gt,Xe,-1,ne,-5,vt,[0,ne,-4],-1,Te,[0,Te,-3],he],WA=class extends ce{constructor(t){super(t,19)}},XA=rf([-19,{},[0,he,1,[0,ne,-6,gt,Xe,ne,-1,gt],1,[0,ne,1,ne,-5],ne,-1,[0,he,ne,-8],[0,ne,-3],[0,ne,he,ne,-2],[0,ne,-1,he,ne,-1,he,ne,-1,[0,vt,[0,ne,-1],Te,ne,-5],[0,he,Te,Xe,-2]],gt,[0,ne,-3,gt,Xe,ne,-1],[0,he,ne,-1],[0,ne,-9],[0,ne,-6,he,ne,1,ne,Te,he,-1,Te,ne,-2,he,ne,he,ne,Xe,-1],1,[0,he],1,[0,ne,-4],1,hm,[0,[1,2,3,4,5,6],Qe,hm,Qe,dm,Qe,pm,Qe,[0,he],Qe,gm,Qe,fm],dm,pm,gm,[0,[0,he,ne,-1,gt,Xe,-1,ne,-4,vt,[0,ne,-4],-1,1,mm],[0,he,ne,-1,gt,Xe,-1,ne,-4,mm]],fm,[0,ne,[0,Xe,-3,he],he,-2,[0,Xe,-1],Te],4,[0,ne,he,ne,-1,gt,he,ne,-1,he,Xe,-1]],he,vt,[-38,{},Ma,ne,vt,[0,ne,-1],Os,1,Os,[0,zt,-1,jp,Wy,-1],ne,[0,Xe,ne,-1],Te,Xe,gt,ne,-1,qy,Yy,Ma,Os,he,jp,gt,-1,[0,he,-1],ne,Te,ne,ua,ne,-1,qp,1,qp,um,Te,[0,he,[0,wt,Xe,-2],[0,wt]],[0,he,gt],ne],Ma,r_,ne,-1,Ma,he,-1,[0,Te,-1,he,Te],[0,gt,-1,ne],[0,Ma,Te,gt],gt,1,s_,1,um]),$A=class{constructor(t){this.j=[],this.o=new HA,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e==null||e("net-send-failed");else if(this.j.length===0)t==null||t();else{var n=this.j;this.j=[],n=function(i){var r=new WA;return Ju(r=Ie(r,2,Hi(1786)),3,i)}(n),n=XA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t==null||t()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e==null||e("net-send-failed",i)})}}};class _m{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}}function ch(t,e){var n=new z_;n=Me(n,0,1,t.A),n=Me(n,0,2,e),e=Ie(e=new VA,6,Kl(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function vm(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=oh(ah(new lh,t.D),1);n=G_(t,n),ch(t,i=ki(i,4,Ol,n)),t.i=e}function G_(t,e){var n=new BA;return t=Ie(n,1,Hi(t.F)),t=Qo(t=Ie(t,7,su(e.S)),5,e.T),t=Qo(t,6,e.Z),e.W>0&&Qo(t,4,e.Y/e.W),e.V!==0&&(n=Ie(n=lm(3),2,su(e.V)),bl(t,8,sh,n)),e.X!==0&&(e=Ie(n=lm(4),2,su(e.X)),bl(t,8,sh,e)),t}var qA=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new _m,this.i=new _m,this.m=new $A(n),this.D=function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}}(t),this.F=function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}}(e),t=new GA,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=Ie(t,1,Hi(e)),t=Ie(t,2,Bi("")),t=Ie(t,3,Bi("")),t=Ie(t,4,Bi("1.5.0")),t=Ie(t,5,Bi("")),this.A=Ie(t,6,Hi(function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4}()))}ja(){var t=new zA;t=Qo(t=Ie(t,1,Hi(this.F)),3,performance.now()-this.u),ch(this,t=ki(oh(ah(new lh,this.D),0),3,Ol,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),vm(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};vm(this,t);var e=new kA;e=Me(e,0,2,t=G_(this,t)),ch(this,e=ki(t=oh(ah(new lh,this.D),2),5,Ol,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function jA(t,e,n){return new qA(t,e,n)}function H_(){var t;try{let e=(t=globalThis.navigator)==null?void 0:t.crossOriginStorage;if(e&&typeof e.getFileHandle=="function")return e}catch{}}function Na(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function V_(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function hu(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function YA(t,e,n,i,r){if(t=await async function(s,a,o,l){try{var u=await s.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(c){if((s=Na(c))==="TypeError"||s==="SyntaxError")throw c;return void(s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,c))}if(u&&typeof u.createWritable=="function")try{return await u.createWritable()}catch(c){Na(c)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,c)}}(t,e,n,i)){i=!1;try{await t.write(V_(r)),i=!0,await t.close()}catch(s){if(i||typeof t.abort!="function"||await t.abort(s).catch(()=>{}),(r=Na(s))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,s)}}}async function W_(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var r=H_();if(!r)return hu(t,i);var s=await async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(u){if((a=Na(u))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw u;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,u),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(u){return(a=Na(u))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,u),{status:"unavailable"})}}(r,e);return s.status==="unavailable"?hu(t,i):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(i=await hu(t,i),await YA(r,t,e,n,i),i)}function ff(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")}(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function xm(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function df(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function ge(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function X_(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=df(e);return!t.i||i===t.l.canvas.width&&r===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=r),[i,r]}function Sm(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.l.stringToNewUTF8(e[r]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.l._free(r);t.l._free(e)}function si(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function rr(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var $_=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:ff()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,r){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),ge(this,i||"input_audio",s=>{ge(this,r=r||"audio_header",a=>{this.l._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){si(this,"__graph_config__",e=>{t(e)}),ge(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.j!==s&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(s),this.j=s),this.l.HEAPF32.set(t,this.h/4),ge(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){ge(this,e,i=>{var[r,s]=X_(this,t,i);this.l._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){ge(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){ge(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){ge(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){ge(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){ge(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){ge(this,e,i=>{ge(this,t,r=>{this.l._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){ge(this,e,i=>{Sm(this,Object.keys(t),r=>{Sm(this,Object.values(t),s=>{this.l._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){ge(this,n,r=>{ge(this,e,s=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,s,r,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){ge(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(r,s);this.l._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(r,s);this.l._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(r,s);this.l._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(r,s);this.l._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(r,s);this.l._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){ge(this,e,i=>{var r=this.l._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)ge(this,s,a=>{this.l._addStringVectorEntry(r,a)});this.l._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){ge(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){ge(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){ge(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){ge(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){ge(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){ge(this,e,n=>{ge(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){ge(this,n,i=>{ge(this,e,r=>{var s=this.l._malloc(t.length);this.l.HEAPU8.set(t,s),this.l._addProtoToInputSidePacket(s,t.length,r,i),this.l._free(s)})})}addBoolVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(i,r);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(i,r);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(i,r);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(i,r);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(i,r);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){ge(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)ge(this,r,s=>{this.l._addStringVectorEntry(i,s)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){si(this,t,e),ge(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){rr(this,t,e),ge(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){si(this,t,e),ge(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){rr(this,t,e),ge(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),si(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),ge(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},KA=async(t,e,n,i,r)=>{if(e&&await xm(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var s,a=!1,o=!1;try{let c=self.ModuleFactory.wasmHash;if(n&&(await xm(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let h=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,r&&r.crossOriginStorage!==void 0&&r.crossOriginStorage!==!1&&!r.instantiateWasm&&!(l!=null&&l.instantiateWasm)){let p=r,g=typeof p.locateFile=="function"?_=>p.locateFile(_):void 0;(s=await async function(_){var m=_.scope===!1?void 0:_.scope;if(m!==void 0&&H_()){if(_.wasmHash){var d=function(C,w){var b=C==null?void 0:C.split(/[?#]/)[0],I=b==null?void 0:b.slice(b.lastIndexOf("/")+1),x=I&&/\.m?js$/.test(I)?I.replace(/\.m?js$/,".wasm"):"module.wasm";return w?w(x):C&&b!==void 0?(C=C.slice(b.length),I&&/\.m?js$/.test(I)?`${b.replace(/\.m?js$/,".wasm")}${C}`:`${b.slice(0,b.lastIndexOf("/")+1)}${x}${C}`):x}(_.La,_.locateFile);_=await W_(d,_.wasmHash,m,"Failed to fetch Wasm binary:");var S,v=await WebAssembly.compile(V_(_)),M=!1;return(_=new Promise((C,w)=>{S=w})).catch(()=>{}),{instantiateWasm:(C,w)=>{var b=v;return M||!b||(async()=>{try{let I=await WebAssembly.instantiate(b,C);M||w(I,b)}catch(I){M||(S==null||S(I))}finally{v=S=void 0}})(),{}},Ea:_,cancel(){M=!0,v=S=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}}({scope:r.crossOriginStorage,wasmHash:c,La:e==null?void 0:e.toString(),locateFile:g}))&&(r={...p,...g?{locateFile:g}:{},instantiateWasm:s.instantiateWasm})}l&&r&&(l.locateFile=r.locateFile,r.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=r.mainScriptUrlOrBlob),r.instantiateWasm&&(l.instantiateWasm=r.instantiateWasm));let f=h(l??r);var u=s?await Promise.race([f,s.Ea]):await f}finally{s==null||s.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(u,i)};function q_(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function j_(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var ZA=q_(j_($_)),JA=class extends ZA{};async function QA(t,e,n,i){return function(r,s){s=s.runningMode??"";var a=r.h.ha();r.j=jA(r.D(),s,a)}(t=await KA(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function rl(t,e,n,i){return QA(t,e,n,i)}function Wo(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),uh(t,`/${n}`)}function uh(t,e){var n=it(t.baseOptions,Fl,1)||new Fl;typeof e=="string"?(Ie(n,2,Bi(e)),Ie(n,1)):e instanceof Uint8Array&&(Ie(n,1,Kl(e,!1)),Ie(n,2)),Me(t.baseOptions,0,1,n)}function Em(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function me(t,e){t.H=Math.max(t.H,e)}function pf(t,e){t.F=new bn,Gn(t.F,2,"PassThroughCalculator"),Pt(t.F,"free_memory"),nt(t.F,"free_memory_unused_out"),Bt(e,"free_memory"),ni(e,t.F)}function Bl(t,e){Pt(t.F,e),nt(t.F,e+"_unused_out")}function mf(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var kl=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){var s,a,o,l,u,c;if((s=t.baseOptions)!=null&&s.modelAssetBuffer&&((a=t.baseOptions)!=null&&a.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var r=t.baseOptions?function(h){var f=h.crossOriginStorage===!1?void 0:h.crossOriginStorage;if(h.modelAssetSha256!==void 0){if(typeof h.modelAssetSha256!="string"||h.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var p=h.modelAssetSha256.toLowerCase()}var g=!!h.modelAssetPath;if(h=!!h.modelAssetBuffer,p!==void 0&&!g)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(f!==void 0){if(h)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!g)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(p===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:p,scope:f}}(t.baseOptions):{};if(e){let h=t.baseOptions||{};if(!((o=it(this.baseOptions,Fl,1))!=null&&o.h()||(l=it(this.baseOptions,Fl,1))!=null&&l.i()||(u=t.baseOptions)!=null&&u.modelAssetBuffer||(c=t.baseOptions)!=null&&c.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(p,g,_=!1){var m=it(p.baseOptions,Nl,3);if(!m){var d=m=new Nl,S=new Qp;ki(d,4,zi,S)}"delegate"in g&&(g.delegate==="GPU"?(g=m,d=new l_,ki(g,2,zi,d)):(g=m,d=new Qp,ki(g,4,zi,d))),_&&(_=m.i(),g=m.h()||(_==null?void 0:_.h())===!0,_=new u_,g?Me(_,0,9,g=new tA):Me(_,0,8,g=new eA),ki(m,6,zi,_)),Me(p.baseOptions,0,3,m)})(this,h,i);let f=n?"model.litertlm":"model.dat";if(h.modelAssetPath)return r.scope!==void 0&&r.wa!==void 0?W_(h.modelAssetPath.toString(),r.wa,r.scope).then(p=>{Wo(this,p,f),this.o(),this.J()}):fetch(h.modelAssetPath.toString()).then(p=>{if(p.ok)return p.arrayBuffer();throw Error(`Failed to fetch model: ${h.modelAssetPath} (${p.status})`)}).then(p=>{Wo(this,new Uint8Array(p),f),this.o(),this.J()});if(h.modelAssetBuffer instanceof Uint8Array)n?Wo(this,h.modelAssetBuffer,f):uh(this,h.modelAssetBuffer);else if(h.modelAssetBuffer)return async function(p){for(var g=[],_=0;;){let{done:m,value:d}=await p.read();if(m)break;g.push(d),_+=d.length}if(g.length===0)return new Uint8Array(0);if(g.length===1)return g[0];p=new Uint8Array(_),_=0;for(let m of g)p.set(m,_),_+=m.length;return p}(h.modelAssetBuffer).then(p=>{n?Wo(this,p,f):uh(this,p),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=iA(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){var n;this.h.attachErrorListener((i,r)=>{this.K.push(Error(r))}),this.h.Ha(),this.h.setGraph(t,e),(n=this.j)==null||n.ja(),this.F=void 0,this.H=0,Em(this)}finishProcessing(t){this.h.finishProcessing(),Em(this),this.j&&t!==void 0&&this.j.ma(t)}close(){var t,e;this.F=void 0,(t=this.j)==null||t.ia(),(e=this.j)==null||e.close(),this.h.closeGraph()}};kl.prototype.close=kl.prototype.close;function fr(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}class eT{constructor(e,n,i,r){this.h=e,this.j=n,this.o=i,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}}function Mm(t,e,n){var i=t.h;if(n=fr(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function ym(t,e){var n=t.h,i=fr(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=fr(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=fr(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new eT(n,i,r,s)}function gf(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function tT(t,e,n,i){return gf(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=ym(t,!0)),n=t.m):(t.F||(t.F=ym(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function Y_(t,e,n){return gf(t,e),t=fr(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function K_(t,e,n){gf(t,e),t.D||(t.D=fr(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function nT(t){var e;(e=t.h)==null||e.bindFramebuffer(t.h.FRAMEBUFFER,null)}var _f=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=fr(t.createProgram(),"Failed to create WebGL program"),this.U=Mm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=Mm(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}};function Ui(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function hh(t){var e=Ui(t,1);if(!e){if(e=Ui(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=ea(t);var n=vf(t);if(K_(n,i,Z_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Z_(t){var e=Ui(t,2);if(!e){let n=ea(t);e=Q_(t);let i=hh(t),r=J_(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),fh(t)}return e}function ea(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=fr(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function J_(t){if(t=ea(t),!Xo)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Xo=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Xo=t.R16F}return Xo}function vf(t){return t.o||(t.o=new _f),t.o}function Q_(t){var e=ea(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ui(t,2);return n||(n=Y_(vf(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function fh(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Xo,kt=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=r,this.width=s,this.height=a,this.m&&--Am===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!Ui(this,0)}H(){return!!Ui(this,1)}D(){return!!Ui(this,2)}A(){return(e=Ui(t=this,0))||(e=hh(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return hh(this)}j(){return Z_(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=ea(this),r=vf(this);i.activeTexture(i.TEXTURE1),n=Y_(r,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=J_(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),K_(r,i,n),tT(r,i,!1,()=>{Q_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),fh(this)}),nT(r),fh(this)}}t.push(n)}return new kt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&ea(this).deleteTexture(Ui(this,2)),Am=-1}};kt.prototype.close=kt.prototype.close,kt.prototype.clone=kt.prototype.F,kt.prototype.getAsWebGLTexture=kt.prototype.j,kt.prototype.getAsFloat32Array=kt.prototype.u,kt.prototype.getAsUint8Array=kt.prototype.A,kt.prototype.hasWebGLTexture=kt.prototype.D,kt.prototype.hasFloat32Array=kt.prototype.H,kt.prototype.hasUint8Array=kt.prototype.J;var Am=250;function ii(...t){return t.map(([e,n])=>({start:e,end:n}))}var Tm,iT=j_((Tm=q_($_),class extends Tm{get qa(){return this.l}Ba(t,e,n){ge(this,e,i=>{var[r,s]=X_(this,t,i);this.qa._addBoundTextureAsImageToStream(i,r,s,n)})}sa(t,e){si(this,t,e),ge(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){rr(this,t,e),ge(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),gi=class extends iT{};async function xf(t,e,n){return rl(t,n.canvas??(ff()?void 0:document.createElement("canvas")),e,n)}async function _i(t,e,n){var{O:i,value:r}=await zs(e,n,()=>Xr());return xf(t,i,r)}async function vi(t,e,n){var{O:i,value:r}=await zs(e,n,()=>Xr());return xf(t,i,{baseOptions:{modelAssetBuffer:r}})}async function xi(t,e,n){var{O:i,value:r}=await zs(e,n,()=>Xr());return xf(t,i,{baseOptions:{modelAssetPath:r}})}function e1(t,e,n,i){var s;if(t.j&&i!==void 0){var r=it(t.baseOptions,Nl,3);r!=null&&r.h()||(s=r==null?void 0:r.i())!=null&&s.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(r=new x_,n==null?void 0:n.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let a=n.regionOfInterest;if(a.left>=a.right||a.top>=a.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(a.left<0||a.top<0||a.right>1||a.bottom>1)throw Error("Expected RectF values to be in [0,1].");Se(r,1,(a.left+a.right)/2),Se(r,2,(a.top+a.bottom)/2),Se(r,4,a.right-a.left),Se(r,3,a.bottom-a.top)}else Se(r,1,.5),Se(r,2,.5),Se(r,4,1),Se(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Se(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){let[a,o]=df(e);n=un(r,4)*a/o,Se(r,4,un(r,3)*o/a),Se(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function Si(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");e1(t,e,n,t.H+1)}function Ei(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");e1(t,e,n,i)}function zl(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new kt([r],n,!1,t.h.l.canvas,t.U,s,e),i?t.F():t}var Hn=class extends kl{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new _f,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",Ie(this.baseOptions,2,Ml(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};Hn.prototype.close=Hn.prototype.close;var Cn=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},Me(t=this.i=new mc,0,1,e=new Dt),Se(this.i,2,.5),Se(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Se(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Se(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},Si(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Ei(this,t,n,e),this.m}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect_in"),ut(t,"detections");var e=new ti;ji(e,xA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect_in"),nt(n,"DETECTIONS:detections"),n.C(e),ni(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=v_(s),this.m.detections.push(k_(i));me(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Cn.prototype.detectForVideo=Cn.prototype.A,Cn.prototype.detect=Cn.prototype.u,Cn.prototype.setOptions=Cn.prototype.C,Cn.createFromModelPath=function(t,e){return xi(Cn,t,e)},Cn.createFromModelBuffer=function(t,e){return vi(Cn,t,e)},Cn.createFromOptions=function(t,e){return _i(Cn,t,e)};var Sf=ii([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Ef=ii([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Mf=ii([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),t1=ii([474,475],[475,476],[476,477],[477,474]),yf=ii([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Af=ii([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),n1=ii([469,470],[470,471],[471,472],[472,469]),Tf=ii([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),i1=[...Sf,...Ef,...Mf,...yf,...Af,...Tf],r1=ii([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function bm(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var tt=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Me(t=this.i=new y_,0,1,e=new Dt),this.A=new M_,Me(this.i,0,3,this.A),this.u=new mc,Me(this.i,0,2,this.u),ei(this.u,4,1),Se(this.u,2,.5),Se(this.A,2,.5),Se(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return"numFaces"in t&&ei(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Se(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Se(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Se(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return bm(this),Si(this,t,e),this.m}I(t,e,n){return bm(this),Ei(this,t,n,e),this.m}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect"),ut(t,"face_landmarks");var e=new ti;ji(e,EA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),ni(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=so(s),this.m.faceLandmarks.push(ao(i));me(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{me(this,i)}),this.outputFaceBlendshapes&&(ut(t,"blendshapes"),nt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=pc(s),this.m.faceBlendshapes.push(hf(i.h()??[]));me(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{me(this,i)})),this.outputFacialTransformationMatrixes&&(ut(t,"face_geometry"),nt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=it(i=SA(s),cA,2))&&this.m.facialTransformationMatrixes.push({rows:kn(i,1)??0??0,columns:kn(i,2)??0??0,data:Nr(i,3,Tn).slice()??[]});me(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{me(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};tt.prototype.detectForVideo=tt.prototype.I,tt.prototype.detect=tt.prototype.G,tt.prototype.setOptions=tt.prototype.C,tt.createFromModelPath=function(t,e){return xi(tt,t,e)},tt.createFromModelBuffer=function(t,e){return vi(tt,t,e)},tt.createFromOptions=function(t,e){return _i(tt,t,e)},tt.FACE_LANDMARKS_LIPS=Sf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",tt.FACE_LANDMARKS_LIPS),tt.FACE_LANDMARKS_LEFT_EYE=Ef,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",tt.FACE_LANDMARKS_LEFT_EYE),tt.FACE_LANDMARKS_LEFT_EYEBROW=Mf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",tt.FACE_LANDMARKS_LEFT_EYEBROW),tt.FACE_LANDMARKS_LEFT_IRIS=t1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",tt.FACE_LANDMARKS_LEFT_IRIS),tt.FACE_LANDMARKS_RIGHT_EYE=yf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",tt.FACE_LANDMARKS_RIGHT_EYE),tt.FACE_LANDMARKS_RIGHT_EYEBROW=Af,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",tt.FACE_LANDMARKS_RIGHT_EYEBROW),tt.FACE_LANDMARKS_RIGHT_IRIS=n1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",tt.FACE_LANDMARKS_RIGHT_IRIS),tt.FACE_LANDMARKS_FACE_OVAL=Tf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",tt.FACE_LANDMARKS_FACE_OVAL),tt.FACE_LANDMARKS_CONTOURS=i1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",tt.FACE_LANDMARKS_CONTOURS),tt.FACE_LANDMARKS_TESSELATION=r1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",tt.FACE_LANDMARKS_TESSELATION);var bf=ii([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function wm(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Rm(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Cm(t,e=!0){var n=[];for(let r of t){var i=pc(r);t=[];for(let s of i.h())i=e&&kn(s,1)!=null?kn(s,1)??0:-1,t.push({score:un(s,2)??0,index:i,categoryName:Kt(xt(s,3))??""??"",displayName:Kt(xt(s,4))??""??""});n.push(t)}return n}var dn=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Me(t=this.m=new b_,0,1,e=new Dt),this.A=new lf,Me(this.m,0,2,this.A),this.G=new of,Me(this.A,0,3,this.G),this.u=new T_,Me(this.A,0,2,this.u),this.i=new MA,Me(this.m,0,3,this.i),ei(this.u,3,1),Se(this.u,2,.5),Se(this.A,4,.5),Se(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return it(this.m,Dt,1)}set baseOptions(t){Me(this.m,0,1,t)}C(t){var r,s,a,o;if("numHands"in t&&ei(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Se(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Se(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Se(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new ws,n=e,i=rh(t.cannedGesturesClassifierOptions,(r=it(this.i,ws,3))==null?void 0:r.i());Me(n,0,2,i),Me(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&((s=it(this.i,ws,3))==null||s.h());return t.customGesturesClassifierOptions?(Me(n=e=new ws,0,2,i=rh(t.customGesturesClassifierOptions,(a=it(this.i,ws,4))==null?void 0:a.i())),Me(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&((o=it(this.i,ws,4))==null||o.h()),this.v(t)}I(t,e){return wm(this),Si(this,t,e),Rm(this)}M(t,e,n){return wm(this),Ei(this,t,n,e),Rm(this)}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect"),ut(t,"hand_gestures"),ut(t,"hand_landmarks"),ut(t,"world_hand_landmarks"),ut(t,"handedness");var e=new ti;ji(e,yA,this.m);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"HAND_GESTURES:hand_gestures"),nt(n,"LANDMARKS:hand_landmarks"),nt(n,"WORLD_LANDMARKS:world_hand_landmarks"),nt(n,"HANDEDNESS:handedness"),n.C(e),ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=so(s),this.landmarks.push(ao(i));me(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{me(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Bs(s),this.worldLandmarks.push(ks(i));me(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{me(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...Cm(i,!1)),me(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{me(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...Cm(i)),me(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function Lm(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}dn.prototype.recognizeForVideo=dn.prototype.M,dn.prototype.recognize=dn.prototype.I,dn.prototype.setOptions=dn.prototype.C,dn.createFromModelPath=function(t,e){return xi(dn,t,e)},dn.createFromModelBuffer=function(t,e){return vi(dn,t,e)},dn.createFromOptions=function(t,e){return _i(dn,t,e)},dn.HAND_CONNECTIONS=bf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",dn.HAND_CONNECTIONS);var an=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Me(t=this.i=new lf,0,1,e=new Dt),this.u=new of,Me(this.i,0,3,this.u),this.m=new T_,Me(this.i,0,2,this.m),ei(this.m,3,1),Se(this.m,2,.5),Se(this.u,2,.5),Se(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return"numHands"in t&&ei(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Se(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Se(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Se(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Si(this,t,e),Lm(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ei(this,t,n,e),Lm(this)}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect"),ut(t,"hand_landmarks"),ut(t,"world_hand_landmarks"),ut(t,"handedness");var e=new ti;ji(e,AA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"LANDMARKS:hand_landmarks"),nt(n,"WORLD_LANDMARKS:world_hand_landmarks"),nt(n,"HANDEDNESS:handedness"),n.C(e),ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=so(s),this.landmarks.push(ao(i));me(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{me(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Bs(s),this.worldLandmarks.push(ks(i));me(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{me(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,o=[];for(let l of i){i=pc(l);let u=[];for(let c of i.h())u.push({score:un(c,2)??0,index:kn(c,1)??0??-1,categoryName:Kt(xt(c,3))??""??"",displayName:Kt(xt(c,4))??""??""});o.push(u)}a.call(s,...o),me(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};an.prototype.detectForVideo=an.prototype.G,an.prototype.detect=an.prototype.A,an.prototype.setOptions=an.prototype.C,an.createFromModelPath=function(t,e){return xi(an,t,e)},an.createFromModelBuffer=function(t,e){return vi(an,t,e)},an.createFromOptions=function(t,e){return _i(an,t,e)},an.HAND_CONNECTIONS=bf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",an.HAND_CONNECTIONS);var s1=ii([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Pm(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Dm(t){try{if(!t.G)return t.i;t.G(t.i)}finally{mf(t)}}function $o(t,e){t=so(t),e.push(ao(t))}var Ze=class extends Hn{constructor(t,e){super(new gi(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Me(t=this.m=new P_,0,1,e=new Dt),this.M=new of,Me(this.m,0,2,this.M),this.ya=new TA,Me(this.m,0,3,this.ya),this.u=new mc,Me(this.m,0,4,this.u),this.I=new M_,Me(this.m,0,5,this.I),this.A=new C_,Me(this.m,0,6,this.A),this.R=new L_,Me(this.m,0,7,this.R),Se(this.u,2,.5),Se(this.u,3,.3),Se(this.I,2,.5),Se(this.A,2,.5),Se(this.A,3,.3),Se(this.R,2,.5),Se(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return it(this.m,Dt,1)}set baseOptions(t){Me(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Se(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Se(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Se(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Se(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Se(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Se(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Se(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,Pm(this),Si(this,t,i),Dm(this)}xa(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,Pm(this),Ei(this,t,r,e),Dm(this)}o(){var t=new Wn;Bt(t,"input_frames_image"),ut(t,"pose_landmarks"),ut(t,"pose_world_landmarks"),ut(t,"face_landmarks"),ut(t,"left_hand_landmarks"),ut(t,"left_hand_world_landmarks"),ut(t,"right_hand_landmarks"),ut(t,"right_hand_world_landmarks");var e=new ti,n=new Yp;Gn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),function(r,s){if(s!=null)if(Array.isArray(s))Ie(r,2,tc(s,0,$a));else{if(!(typeof s=="string"||s instanceof hi||bh(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Us(r,2,Kl(s,!1),Yr())}}(n,this.m.h());var i=new bn;Gn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),bl(i,8,Yp,n),Pt(i,"IMAGE:input_frames_image"),nt(i,"POSE_LANDMARKS:pose_landmarks"),nt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),nt(i,"FACE_LANDMARKS:face_landmarks"),nt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),nt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),nt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),nt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),ni(t,i),pf(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{$o(r,this.i.poseLandmarks),me(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{me(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=Bs(r),a.push(ks(r)),me(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{me(this,r)}),this.outputPoseSegmentationMasks&&(nt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Bl(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[zl(this,r,!0,!this.G)],me(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],me(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{$o(r,this.i.faceLandmarks),me(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{me(this,r)}),this.outputFaceBlendshapes&&(ut(t,"extra_blendshapes"),nt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=pc(r),a.push(hf(r.h()??[]))),me(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{me(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{$o(r,this.i.leftHandLandmarks),me(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{me(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=Bs(r),a.push(ks(r)),me(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{me(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{$o(r,this.i.rightHandLandmarks),me(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{me(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=Bs(r),a.push(ks(r)),me(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{me(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ze.prototype.detectForVideo=Ze.prototype.xa,Ze.prototype.detect=Ze.prototype.ea,Ze.prototype.setOptions=Ze.prototype.C,Ze.createFromModelPath=function(t,e){return xi(Ze,t,e)},Ze.createFromModelBuffer=function(t,e){return vi(Ze,t,e)},Ze.createFromOptions=function(t,e){return _i(Ze,t,e)},Ze.HAND_CONNECTIONS=bf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",Ze.HAND_CONNECTIONS),Ze.POSE_CONNECTIONS=s1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",Ze.POSE_CONNECTIONS),Ze.FACE_LANDMARKS_LIPS=Sf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",Ze.FACE_LANDMARKS_LIPS),Ze.FACE_LANDMARKS_LEFT_EYE=Ef,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",Ze.FACE_LANDMARKS_LEFT_EYE),Ze.FACE_LANDMARKS_LEFT_EYEBROW=Mf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Ze.FACE_LANDMARKS_LEFT_EYEBROW),Ze.FACE_LANDMARKS_LEFT_IRIS=t1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",Ze.FACE_LANDMARKS_LEFT_IRIS),Ze.FACE_LANDMARKS_RIGHT_EYE=yf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",Ze.FACE_LANDMARKS_RIGHT_EYE),Ze.FACE_LANDMARKS_RIGHT_EYEBROW=Af,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Ze.FACE_LANDMARKS_RIGHT_EYEBROW),Ze.FACE_LANDMARKS_RIGHT_IRIS=n1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Ze.FACE_LANDMARKS_RIGHT_IRIS),Ze.FACE_LANDMARKS_FACE_OVAL=Tf,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",Ze.FACE_LANDMARKS_FACE_OVAL),Ze.FACE_LANDMARKS_CONTOURS=i1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",Ze.FACE_LANDMARKS_CONTOURS),Ze.FACE_LANDMARKS_TESSELATION=r1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",Ze.FACE_LANDMARKS_TESSELATION);var Ln=class extends Hn{constructor(t,e){super(new gi(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},Me(t=this.i=new D_,0,1,e=new Dt)}D(){return"ImageClassifier"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return Me(this.i,0,2,rh(t,it(this.i,sf,2))),this.v(t)}u(t,e){return this.m={classifications:[]},Si(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},Ei(this,t,n,e),this.m}o(){var t=new Wn;Bt(t,"input_image"),Bt(t,"norm_rect"),ut(t,"classifications");var e=new ti;ji(e,bA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pt(n,"IMAGE:input_image"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"CLASSIFICATIONS:classifications"),n.C(e),ni(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=OA(fA(i)),me(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ln.prototype.classifyForVideo=Ln.prototype.A,Ln.prototype.classify=Ln.prototype.u,Ln.prototype.setOptions=Ln.prototype.C,Ln.createFromModelPath=function(t,e){return xi(Ln,t,e)},Ln.createFromModelBuffer=function(t,e){return vi(Ln,t,e)},Ln.createFromOptions=function(t,e){return _i(Ln,t,e)};var yn=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!0),this.i=new I_,this.embeddings={embeddings:[]},Me(t=this.i,0,1,e=new Dt)}D(){return"ImageEmbedder"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){var e=this.i,n=it(this.i,im,2);return n=n?_g(n):new im,t.l2Normalize!==void 0?Ie(n,1,Ml(t.l2Normalize)):"l2Normalize"in t&&Ie(n,1),t.quantize!==void 0?Ie(n,2,Ml(t.quantize)):"quantize"in t&&Ie(n,2),Me(e,0,2,n),this.v(t)}m(t,e){return Si(this,t,e),this.embeddings}u(t,e,n){return Ei(this,t,n,e),this.embeddings}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect"),ut(t,"embeddings_out");var e=new ti;ji(e,wA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"EMBEDDINGS:embeddings_out"),n.C(e),ni(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=gA(i),this.embeddings=function(s){return{embeddings:rs(s,mA,1).map(a=>{var l,u;var o={headIndex:kn(a,3)??0??-1,headName:Kt(xt(a,4))??""??""};if(Sg(a,1,il))a=Nr(a=Qu(a,dA,1,il),1,Tn),o.floatEmbedding=a.slice();else{let c=new Uint8Array(0);o.quantizedEmbedding=((u=(l=Qu(a,pA,2,il))==null?void 0:l.h())==null?void 0:u.j())??c}return o}),timestampMs:B_(xt(s,2,void 0,Al)??vg)}}(i),me(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};yn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=om(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=om(am(t.quantizedEmbedding),am(e.quantizedEmbedding))}return t},yn.prototype.embedForVideo=yn.prototype.u,yn.prototype.embed=yn.prototype.m,yn.prototype.setOptions=yn.prototype.C,yn.createFromModelPath=function(t,e){return xi(yn,t,e)},yn.createFromModelBuffer=function(t,e){return vi(yn,t,e)},yn.createFromOptions=function(t,e){return _i(yn,t,e)};var dh=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){var t,e;(t=this.confidenceMasks)==null||t.forEach(n=>{n.close()}),(e=this.categoryMask)==null||e.close()}};function rT(t){var n,i;var e=function(r){return rs(r,bn,1)}(t.ga()).filter(r=>(Kt(xt(r,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(((i=(n=it(e[0],ti,7))==null?void 0:n.v())==null?void 0:i.h())??new Map).forEach((r,s)=>{t.u[Number(s)]=Kt(xt(r,1))??""})}function Im(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Um(t){try{let e=new dh(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{mf(t)}}dh.prototype.close=dh.prototype.close;var pn=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new N_,this.I=new RA,Me(this.i,0,3,this.I),Me(t=this.i,0,1,e=new Dt)}D(){return"ImageSegmenter"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Ie(this.i,2,Bi(t.displayNamesLocale)):"displayNamesLocale"in t&&Ie(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){rT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,Im(this),Si(this,t,i),Um(this)}G(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,Im(this),Ei(this,t,r,e),Um(this)}A(){return this.u}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect");var e=new ti;ji(e,LA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),n.C(e),ni(t,n),pf(this,t),this.outputConfidenceMasks&&(ut(t,"confidence_masks"),nt(n,"CONFIDENCE_MASKS:confidence_masks"),Bl(this,"confidence_masks"),this.h.ta("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>zl(this,s,!0,!this.m)),me(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],me(this,i)})),this.outputCategoryMask&&(ut(t,"category_mask"),nt(n,"CATEGORY_MASK:category_mask"),Bl(this,"category_mask"),this.h.sa("category_mask",(i,r)=>{this.categoryMask=zl(this,i,!1,!this.m),me(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,me(this,i)})),ut(t,"quality_scores"),nt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,me(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};pn.prototype.getLabels=pn.prototype.A,pn.prototype.segmentForVideo=pn.prototype.G,pn.prototype.segment=pn.prototype.segment,pn.prototype.setOptions=pn.prototype.C,pn.createFromModelPath=function(t,e){return xi(pn,t,e)},pn.createFromModelBuffer=function(t,e){return vi(pn,t,e)},pn.createFromOptions=function(t,e){return _i(pn,t,e)};var sT={0:0,1:1,2:2,3:3};function fu(){return ff()?void 0:document.createElement("canvas")}var mn=class extends kl{constructor(t,e){super(new JA(t,e)),this.u=new _f,this.delegate="CPU",this.i=0,this.baseOptions=new Dt,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){var e;return this.delegate=((e=t.baseOptions)==null?void 0:e.delegate)??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=df(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=function({Ga:s,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(s%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);if((s/=a*o)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s}({Ga:t.length,width:e,height:n});var r=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,r),this.m=r,!this.l._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){var l;if(this.i===0)throw Error("Segmenter is not initialized.");var e=function(u){u=u.map(({isCompleted:h,brushMode:f,point:p})=>{f=sT[f]??0,p=p.map(({x:_,y:m})=>{var d=new PA;return Us(d,1,_==null?_:ju(_),0),Us(d,2,m==null?m:ju(m),0),d});var g=new DA;return Us(g,3,Ml(h),!1),Us(g,1,Hi(f),0),Ju(g,2,p),g});var c=new IA;return Ju(c,1,u),UA(c)}(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,r=n+8,s=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(s=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");(l=this.j)==null||l.ma(a);let u=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,s,this.l.HEAPU32[r/4]/4);let h=new Float32Array(o);if(o=u*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new kt([h],!0,!1,this.h.l.canvas??void 0,this.u,u,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),s!==0&&this.l._free(s)}}o(){var n,i;this.i!==0&&((n=this.j)==null||n.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new Nl;if(this.delegate==="GPU"){var e=new l_;ki(t,2,zi,e)}else ei(e=new nA,1,4),ki(t,1,zi,e);if(Me(this.baseOptions,0,3,t),t=vA(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");(i=this.j)==null||i.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};mn.prototype.close=mn.prototype.close,mn.prototype.segment=mn.prototype.segment,mn.prototype.setImage=mn.prototype.G,mn.prototype.setOptions=mn.prototype.C,mn.createFromModelPath=async function(t,e){var{O:n,value:i}=await zs(t,e,()=>Xr());return rl(mn,fu(),n,{baseOptions:{modelAssetPath:i}})},mn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await zs(t,e,()=>Xr());return rl(mn,fu(),n,{baseOptions:{modelAssetBuffer:i}})},mn.createFromOptions=async function(t,e){var{O:n,value:i}=await zs(t,e,()=>Xr());return t=i.canvas??fu(),rl(mn,t,n,i)};var Pn=class extends Hn{constructor(t,e){super(new gi(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Me(t=this.i=new F_,0,1,e=new Dt)}D(){return"ObjectDetector"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Ie(this.i,2,Bi(t.displayNamesLocale)):"displayNamesLocale"in t&&Ie(this.i,2),t.maxResults!==void 0?ei(this.i,3,t.maxResults):"maxResults"in t&&Ie(this.i,3),t.scoreThreshold!==void 0?Se(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&Ie(this.i,4),t.categoryAllowlist!==void 0?wl(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&Ie(this.i,5),t.categoryDenylist!==void 0?wl(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&Ie(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},Si(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Ei(this,t,n,e),this.m}o(){var t=new Wn;Bt(t,"input_frame_gpu"),Bt(t,"norm_rect"),ut(t,"detections");var e=new ti;ji(e,NA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pt(n,"IMAGE:input_frame_gpu"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"DETECTIONS:detections"),n.C(e),ni(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=v_(s),this.m.detections.push(k_(i));me(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{me(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Pn.prototype.detectForVideo=Pn.prototype.A,Pn.prototype.detect=Pn.prototype.u,Pn.prototype.setOptions=Pn.prototype.C,Pn.createFromModelPath=function(t,e){return xi(Pn,t,e)},Pn.createFromModelBuffer=function(t,e){return vi(Pn,t,e)},Pn.createFromOptions=function(t,e){return _i(Pn,t,e)};var ph=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){var t;(t=this.segmentationMasks)==null||t.forEach(e=>{e.close()})}};function Nm(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Fm(t){try{let e=new ph(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{mf(t)}}ph.prototype.close=ph.prototype.close;var gn=class extends Hn{constructor(t,e){super(new gi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Me(t=this.i=new O_,0,1,e=new Dt),this.A=new L_,Me(this.i,0,3,this.A),this.m=new C_,Me(this.i,0,2,this.m),ei(this.m,4,1),Se(this.m,2,.5),Se(this.A,2,.5),Se(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return it(this.i,Dt,1)}set baseOptions(t){Me(this.i,0,1,t)}C(t){return"numPoses"in t&&ei(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Se(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Se(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Se(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,Nm(this),Si(this,t,i),Fm(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Nm(this),Ei(this,t,r,e),Fm(this)}o(){var t=new Wn;Bt(t,"image_in"),Bt(t,"norm_rect"),ut(t,"normalized_landmarks"),ut(t,"world_landmarks"),ut(t,"segmentation_masks");var e=new ti;ji(e,FA,this.i);var n=new bn;Gn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pt(n,"IMAGE:image_in"),Pt(n,"NORM_RECT:norm_rect"),nt(n,"NORM_LANDMARKS:normalized_landmarks"),nt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),ni(t,n),pf(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=so(s),this.landmarks.push(ao(i));me(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],me(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=Bs(s),this.worldLandmarks.push(ks(i));me(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],me(this,i)}),this.outputSegmentationMasks&&(nt(n,"SEGMENTATION_MASK:segmentation_masks"),Bl(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>zl(this,s,!0,!this.u)),me(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],me(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};gn.prototype.detectForVideo=gn.prototype.I,gn.prototype.detect=gn.prototype.G,gn.prototype.setOptions=gn.prototype.C,gn.createFromModelPath=function(t,e){return xi(gn,t,e)},gn.createFromModelBuffer=function(t,e){return vi(gn,t,e)},gn.createFromOptions=function(t,e){return _i(gn,t,e)},gn.POSE_CONNECTIONS=s1,_t("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",gn.POSE_CONNECTIONS);const aT="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm",oT="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",Rs={left:.2,right:.8,top:.15,bottom:.75},lT=1.25,cT=1.45,du=.35,pu=0,uT=[[8,5],[12,9],[16,13],[20,17]];async function hT(t,e){const n=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:"user"},audio:!1});t.srcObject=n,await t.play();const i=await Dr.forVisionTasks(aT),r=await an.createFromOptions(i,{baseOptions:{modelAssetPath:oT,delegate:"GPU"},runningMode:"VIDEO",numHands:1});let s=!0,a=!1,o=.5,l=.5,u=0,c=-1;const h=()=>(t.videoWidth||640)/(t.videoHeight||480);function f(){if(s){if(t.readyState>=2&&t.currentTime!==c){c=t.currentTime;const p=r.detectForVideo(t,performance.now()),g=p.landmarks&&p.landmarks[0];if(!g)e(null);else{const _=h(),m=(b,I)=>Math.hypot((b.x-I.x)*_,b.y-I.y),d=1-(g[0].x+g[5].x+g[17].x)/3,S=(g[0].y+g[5].y+g[17].y)/3,v=Om((d-Rs.left)/(Rs.right-Rs.left)),M=Om((S-Rs.top)/(Rs.bottom-Rs.top)),C=m(g[pu],g[9]),w=uT.map(([b,I])=>m(g[b],g[pu])/Math.max(m(g[I],g[pu]),1e-6)).reduce((b,I)=>b+I,0)/4;a=a?w<cT:w<lT,o+=(v-o)*du,l+=(M-l)*du,u+=(C-u)*du,e({x:o,y:l,size:u,fist:a})}}requestAnimationFrame(f)}}return f(),()=>{s=!1,n.getTracks().forEach(p=>p.stop()),r.close()}}const Om=t=>Math.max(0,Math.min(1,t)),oo=document.getElementById("c"),a1=document.getElementById("status"),gc=new y0({canvas:oo,antialias:!0});gc.setPixelRatio(Math.min(devicePixelRatio,2));const wf=new BE,lr=new Un(30,1,.1,50);lr.position.set(0,.35,4.6);lr.lookAt(0,0,0);const ja=2048,_c=1024,vc=document.createElement("canvas");vc.width=ja;vc.height=_c;const ha=vc.getContext("2d");ha.fillStyle="#000";ha.fillRect(0,0,ja,_c);const fT=CM().scale(ja/(2*Math.PI)).translate([ja/2,_c/2]);ha.beginPath();_M(fT,ha)(IM(window.LAND,window.LAND.objects.land));ha.fillStyle="#fff";ha.fill();const xc=document.createElement("canvas");xc.width=ja;xc.height=_c;const o1=xc.getContext("2d");o1.filter="blur(3px)";o1.drawImage(vc,0,0);const l1=new b0(xc);l1.flipY=!1;const Gl=6,sl=Array.from({length:Gl},()=>new bt),Rf=Array.from({length:6},()=>new bt),sr={uLand:{value:l1},uTime:{value:0},uPulls:{value:sl},uStorms:{value:Rf},uStir:{value:new bt},uGather:{value:new bt},uWave:{value:new bt(0,0,1,99)},uWavePower:{value:0}},Bm=`
  uniform sampler2D uLand; uniform float uTime;
  uniform vec4 uPulls[${Gl}]; uniform vec4 uStorms[6];
  uniform vec4 uStir; uniform vec4 uGather; uniform vec4 uWave; uniform float uWavePower;
  const float PI = 3.14159265;
  vec2 llUv(vec3 d){ return vec2(0.5 + atan(-d.z, d.x) / (2.0*PI), 0.5 - asin(clamp(d.y,-1.0,1.0)) / PI); }
  float land(vec3 d){ return texture2D(uLand, llUv(d)).r; }
  float tide(vec3 d){ float h=0.0; for(int i=0;i<${Gl};i++){ float c=dot(d,uPulls[i].xyz); h+=uPulls[i].w*(1.5*c*c-0.5);} return h; }
  float storm(vec3 d){ float s=0.0; for(int i=0;i<6;i++){ float c=dot(d,uStorms[i].xyz); s+=uStorms[i].w*smoothstep(0.965,1.0,c);} return clamp(s,0.0,1.0); }
  float hash(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm(vec3 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5;} return s; }
`,Cf=new Oi(new yh(1,48),new pr({uniforms:sr,vertexShader:Bm+`
    varying vec3 vDir; varying vec3 vWorld; varying vec3 vN;
    void main(){
      vec3 d = normalize(position); vDir = d;
      vec3 wd = normalize(mat3(modelMatrix) * d);
      float sea = 1.0 - smoothstep(0.3, 0.6, land(d));
      vec4 wp = modelMatrix * vec4(d * (1.0 + sea * 0.02 * tide(wd)), 1.0);
      vWorld = wp.xyz; vN = wd;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,fragmentShader:Bm+`
    varying vec3 vDir; varying vec3 vWorld; varying vec3 vN;
    void main(){
      vec3 V = normalize(cameraPosition - vWorld);
      vec3 wN = normalize(vN);
      float rim = pow(1.0 - max(dot(wN, V), 0.0), 3.0);
      vec3 d = vDir; vec3 wd = wN;
      float L = land(d), t = tide(wd), s = storm(d);
      // plankton drifting on slow swirling currents
      vec3 q = d * 2.2;
      vec3 warp = vec3(fbm(q + vec3(0.0, uTime*0.04, 0.0)), fbm(q + vec3(5.2, 1.3, uTime*0.035)), fbm(q + vec3(uTime*0.03, 9.1, 2.7))) - 0.5;
      vec3 p = (d + warp * 0.12) * 95.0 + vec3(uTime*0.6, uTime*0.25, -uTime*0.4);
      vec3 cell = floor(p);
      float r = hash(cell);
      vec3 c = fract(p) - 0.5 - (vec3(hash(cell+1.3), hash(cell+2.7), hash(cell+4.1)) - 0.5) * 0.6;
      float dot1 = smoothstep(0.45, 0.0, length(c));
      float tw = 0.5 + 0.5*sin(uTime*(1.0+3.0*r) + r*40.0);
      float swell = 0.5 + 0.5*sin(dot(d, normalize(vec3(0.6,0.2,0.75))) * 18.0 - uTime*0.9 + fbm(d*3.0)*6.0);
      float swell2 = 0.5 + 0.5*sin(dot(d, normalize(vec3(-0.5,0.4,0.3))) * 11.0 - uTime*0.6);
      float energy = 0.3 + 0.55*swell*swell2 + 2.3*smoothstep(0.0, 1.2, t) + 1.6*s*(0.5+0.5*sin(uTime*3.0 + r*20.0));
      // stirring: plankton lights up where the hand passes (real bioluminescence does this)
      float aStir = acos(clamp(dot(wd, uStir.xyz), -1.0, 1.0));
      energy += uStir.w * 6.0 * exp(-aStir*aStir*30.0) * (0.6 + 0.4*sin(uTime*9.0 + r*30.0));
      // gathering under the fist: brighter and denser
      float aG = acos(clamp(dot(wd, uGather.xyz), -1.0, 1.0));
      float gath = uGather.w * exp(-aG*aG*14.0);
      energy += gath * 2.2;
      // the wave of light after opening the fist, travelling round the world
      float aW = acos(clamp(dot(wd, uWave.xyz), -1.0, 1.0));
      float front = uWave.w * 1.1;
      float wave = exp(-pow((aW - front) * 9.0, 2.0)) * exp(-uWave.w * 0.35) * uWavePower;
      energy += wave * 3.5;
      float sea = 1.0 - smoothstep(0.4, 0.55, L);
      vec3 glow = mix(vec3(0.1,0.55,0.75), vec3(0.55,1.0,0.9), smoothstep(0.4,1.0,t) + wave*0.6);
      vec3 col = vec3(0.004, 0.01, 0.015);
      col += glow * 2.6 * dot1 * step(0.6 - 0.45*clamp(energy,0.0,1.0), r) * (0.35+0.65*tw) * energy * sea;
      col += glow * (0.03 + 0.24 * smoothstep(0.1, 1.2, t) + 0.25*wave + 0.12*gath) * sea;
      float coast = smoothstep(0.3,0.5,L) * (1.0 - smoothstep(0.5,0.7,L));
      col += vec3(0.2,0.5,0.55) * coast * (0.08 + 0.5*smoothstep(0.3,1.2,t) + 0.8*wave);
      col += vec3(0.1,0.35,0.45) * rim * 0.18;
      gl_FragColor = vec4(col, 1.0);
    }`}));Cf.rotation.x=.35;wf.add(Cf);const Hl=document.createElement("canvas");Hl.width=Hl.height=128;const lo=Hl.getContext("2d");lo.strokeStyle="rgba(216,195,154,0.9)";lo.lineWidth=3;lo.beginPath();lo.arc(64,64,50,0,Math.PI*2);lo.stroke();const Fa=new zE(new A0({map:new b0(Hl),transparent:!0,depthTest:!1,blending:vu}));Fa.scale.set(.16,.16,1);wf.add(Fa);const st={present:!1,x:.5,y:.5,size:0,fist:!1,source:"none"},mu=new GE,km=new $e,dT=new $l(new N,1),qo=new N,en=new N(0,0,1);function pT(t,e,n){return km.set(t*2-1,-(e*2-1)),mu.setFromCamera(km,lr),mu.ray.intersectSphere(dT,qo)||mu.ray.closestPointToPoint(new N,qo),n.copy(qo).normalize()}let Lf=!1,Vl=!1;oo.addEventListener("contextmenu",t=>t.preventDefault());oo.addEventListener("pointerdown",t=>{t.button===2?Vl=!0:Lf=!0,c1(t)});oo.addEventListener("pointermove",c1);addEventListener("pointerup",t=>{t.button===2?Vl=!1:Lf=!1});function c1(t){if(st.source==="camera")return;const e=oo.getBoundingClientRect();st.x=(t.clientX-e.left)/e.width,st.y=(t.clientY-e.top)/e.height,st.source="mouse"}const Cr=document.getElementById("cam");let jo=null;Cr.onclick=async()=>{if(jo){jo(),jo=null,Cr.classList.remove("on"),Cr.textContent="Start camera",st.source="none",st.present=!1;return}Cr.textContent="Starting…";try{jo=await hT(document.getElementById("video"),t=>{st.source="camera",st.present=!!t,t&&(st.x=t.x,st.y=t.y,st.size=t.size,st.fist=t.fist)}),Cr.classList.add("on"),Cr.textContent="Camera on"}catch(t){console.error(t),Cr.textContent="Camera failed",a1.textContent="No camera (or no permission). The mouse still works."}};let zm=7;const Ni=()=>(zm=zm*16807%2147483647)/2147483647,mT=Rf.map(()=>({lat:(Ni()-.5)*1.6,lon:Ni()*6.28,vlon:(Ni()-.3)*.05,life:Ni()*40,max:25+Ni()*40})),Gm=[0,1].map(t=>({az:t*Math.PI+.5,v:(t?-1:1)*.12,s:0,ph:Ni()*10}));let La=!0;const gu=document.getElementById("crowd");gu.onclick=()=>{La=!La,gu.classList.toggle("on",La),gu.textContent=La?"Visitors: auto":"Visitors: off"};function u1(){gc.setSize(innerWidth,innerHeight,!1),lr.aspect=innerWidth/innerHeight,lr.fov=lr.aspect<.8?46:30,lr.updateProjectionMatrix()}addEventListener("resize",u1);u1();let Yo=0,Ci=0,jn=0,Hm=!1,_u=0;const Vm=new N(0,0,1),ir=new N;function h1(t){Yo+=t,sr.uTime.value=Yo,Cf.rotation.y+=t*.03;const e=st.source==="camera"?st.present:Lf||Vl,n=st.source==="camera"?st.present&&st.fist:Vl;st.source!=="none"&&pT(st.x,st.y,en);const i=e&&!n?st.source==="camera"?_d.clamp((st.size-.08)/.14,.15,1)*1.3:1.2:0;Ci+=(i-Ci)*Math.min(1,t*(i>Ci?1.4:.8)),sl[0].set(en.x,en.y,en.z,Ci);const r=en.angleTo(Vm)/Math.max(t,.001);Vm.copy(en),_u+=(_d.clamp((r-.4)/3,0,1)*(st.source==="none"?0:1)-_u)*Math.min(1,t*6),sr.uStir.value.set(en.x,en.y,en.z,_u),n&&(jn=Math.min(1,jn+t/2.2)),Hm&&!n&&jn>.25&&(sr.uWave.value.set(en.x,en.y,en.z,0),sr.uWavePower.value=.4+jn),n||(jn=Math.max(0,jn-t*1.5)),Hm=n,sr.uGather.value.set(en.x,en.y,en.z,jn),sr.uWave.value.w+=t,Fa.position.copy(en).multiplyScalar(1.03),Fa.material.opacity=st.source==="none"?0:st.source==="camera"&&!st.present?.15:.35+.5*Math.max(Ci,jn);const s=.12+.1*(n?1-jn*.6:Ci);Fa.scale.set(s,s,1),mT.forEach((l,u)=>{l.life+=t,l.lon+=l.vlon*t,l.life>l.max&&(l.life=0,l.lat=(Ni()-.5)*1.6,l.lon=Ni()*6.28,l.max=25+Ni()*40),Rf[u].set(Math.cos(l.lat)*Math.cos(l.lon),Math.sin(l.lat),-Math.cos(l.lat)*Math.sin(l.lon),Math.sin(Math.PI*l.life/l.max))});const a=Ci>.05||jn>.05;Gm.forEach((l,u)=>{l.az+=l.v*t,l.ph+=t*.25;const c=La&&!a?Math.max(0,Math.sin(l.ph))*.9:0;l.s+=(c-l.s)*Math.min(1,t*.7),ir.set(Math.sin(l.az)*.95,.3,Math.cos(l.az)*.95),sl[1+u].set(ir.x,ir.y,ir.z,l.s)});const o=Math.min(1,Ci+Gm.reduce((l,u)=>l+u.s,0));ir.set(Math.sin(Yo*.12)*.95,.3,Math.cos(Yo*.12)*.95),sl[Gl-1].set(ir.x,ir.y,ir.z,.95*(1-o)+.15),st.source==="camera"&&(a1.textContent=st.present?n?`Fist · gathering ${Math.round(jn*100)}%`:`Open hand · pull ${Math.round(Ci/1.3*100)}%`:"Hold up a hand"),gc.render(wf,lr)}let Wm=performance.now();window.__drift={frame:h1,hand:st,U:sr};/still/.test(location.search)||gc.setAnimationLoop(t=>{const e=Math.min((t-Wm)/1e3,.1);Wm=t,h1(e)});
