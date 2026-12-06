/* Local browser bundle. Rebuild from motion.js with esbuild --bundle --format=iife --target=es2018 --minify --outfile=assets/signal-runtime.js. */
(()=>{var br=[[-1.68,.32,.92],[1.72,.32,.92]],Ja=[[.22,.32,2.32],[-.78,.32,2.04]],Fh=[.92,1.52,.84],zh=[[1,.04],[.36,.36],[.04,1]],Bh=[[.84,.16,.04],[.03,.16,.84]],Vh=.6,zi=[["Reach","\u63A5\u8FD1",.82],["Descend","\u4E0B\u964D",.62],["Grasp","\u5939\u7D27",.46],["Lift","\u62AC\u8D77",.78],["Transfer","\u642C\u8FD0",1.28],["Lower","\u843D\u4E0B",.67],["Release","\u677E\u5F00",.47],["Retract","\u6536\u56DE",.7]];function Xr(e,t){let i=zh.map(o=>o[e]),r=i.indexOf(Math.max(...i));t&&(i[r]=0);let a=Bh.map(o=>o.reduce((s,l,h)=>s+l*i[h],0)),n=a.indexOf(Math.max(...a));return{input:e,hidden:i,scores:a,dominant:r,muted:t,output:a[n]>=Vh?n:null}}var Hh=(e,t,i)=>e.map((r,a)=>r+(t[a]-r)*i),ys=(e,t)=>[e[0],t,e[2]],Gh=e=>e*e*(3-2*e),Wr=class{constructor(t=0){this.start(t)}start(t){this.target=t,this.objects=br.map(i=>[...i]),this.turns=[0,0],this.tip=[...Fh],this.twist=0,this.gap=.87,this.reverse=!1,this.cycles=0,this.begin()}begin(){this.phase=0,this.elapsed=0,this.held=!1,this.startTip=[...this.tip],this.startTwist=this.twist,this.source=[...this.objects[this.target]],this.destination=[...(this.reverse?br:Ja)[this.target]],this.sourceTwist=this.turns[this.target],this.destTwist=this.reverse?0:.52}sample(){let t=Gh(Math.min(1,this.elapsed/zi[this.phase][2])),i=ys(this.source,1.45),r=ys(this.destination,1.45),a=[[this.startTip,i,.87,.87,this.startTwist,this.sourceTwist],[i,this.source,.87,.87,this.sourceTwist,this.sourceTwist],[this.source,this.source,.87,.52,this.sourceTwist,this.sourceTwist],[this.source,i,.52,.52,this.sourceTwist,this.sourceTwist],[i,r,.52,.52,this.sourceTwist,this.destTwist],[r,this.destination,.52,.52,this.destTwist,this.destTwist],[this.destination,this.destination,.52,.87,this.destTwist,this.destTwist],[this.destination,r,.87,.87,this.destTwist,this.destTwist]],[n,o,s,l,h,c]=a[this.phase];this.tip=Hh(n,o,t),this.gap=s+(l-s)*t,this.twist=h+(c-h)*t,this.phase===4&&(this.tip[1]+=.48*Math.sin(Math.PI*t),this.tip[2]+=.16*Math.sin(Math.PI*t)),this.held=this.phase>=3&&this.phase<=5,this.held&&(this.objects[this.target]=[...this.tip],this.turns[this.target]=this.twist),this.phase===6&&(this.objects[this.target]=[...this.destination],this.turns[this.target]=this.destTwist)}advance(t,i){if(i.output!==null)for(i.output!==this.target&&this.start(i.output);t>1e-8;){let r=zi[this.phase][2],a=Math.min(t,r-this.elapsed);this.elapsed+=a,t-=a,this.sample(),this.elapsed>=r-1e-8&&(this.phase===zi.length-1?(this.reverse=!this.reverse,this.cycles++,this.begin()):(this.phase++,this.elapsed=0),this.sample())}}step(t){this.advance(zi[this.phase][2]-this.elapsed,t)}};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kh=0,Ss=1,Wh=2,ll=1,Jn=2,$t=3,gi=0,Mt=1,kt=2,pi=0,or=1,Es=2,Ts=3,bs=4,Xh=5,Ci=100,jh=101,qh=102,As=103,ws=104,Yh=200,Jh=201,Kh=202,Zh=203,Dn=204,On=205,Qh=206,$h=207,ec=208,tc=209,ic=210,rc=211,ac=212,nc=213,sc=214,oc=0,lc=1,hc=2,Sa=3,cc=4,uc=5,dc=6,pc=7,Kn=0,fc=1,mc=2,fi=0,gc=1,_c=2,vc=3,xc=4,Mc=5,yc=6,hl=300,ur=301,dr=302,Fn=303,zn=304,La=306,Bn=1e3,Ot=1001,Vn=1002,_t=1003,Rs=1004,Ar=1005,xt=1006,Ka=1007,Pi=1008,mi=1009,Sc=1010,Ec=1011,Zn=1012,cl=1013,di=1014,ei=1015,Ir=1016,ul=1017,dl=1018,Ui=1020,Tc=1021,Ft=1023,bc=1024,Ac=1025,Ni=1026,pr=1027,wc=1028,pl=1029,Rc=1030,fl=1031,ml=1033,Za=33776,Qa=33777,$a=33778,en=33779,Cs=35840,Ls=35841,Ps=35842,Us=35843,gl=36196,Ns=37492,Is=37496,Ds=37808,Os=37809,Fs=37810,zs=37811,Bs=37812,Vs=37813,Hs=37814,Gs=37815,ks=37816,Ws=37817,Xs=37818,js=37819,qs=37820,Ys=37821,tn=36492,Js=36494,Ks=36495,Cc=36283,Zs=36284,Qs=36285,$s=36286,Ea=2300,Ta=2301,rn=2302,eo=2400,to=2401,io=2402,_l=3e3,Ii=3001,Lc=3200,Pc=3201,vl=0,Uc=1,Lt="",ht="srgb",ii="srgb-linear",Qn="display-p3",Pa="display-p3-linear",ba="linear",Je="srgb",Aa="rec709",wa="p3",Bi=7680,ro=519,Nc=512,Ic=513,Dc=514,xl=515,Oc=516,Fc=517,zc=518,Bc=519,ao=35044,no="300 es",Hn=1035,ti=2e3,Ra=2001,mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],an=Math.PI/180,Gn=180/Math.PI;function gr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(pt[e&255]+pt[e>>8&255]+pt[e>>16&255]+pt[e>>24&255]+"-"+pt[t&255]+pt[t>>8&255]+"-"+pt[t>>16&15|64]+pt[t>>24&255]+"-"+pt[i&63|128]+pt[i>>8&255]+"-"+pt[i>>16&255]+pt[i>>24&255]+pt[r&255]+pt[r>>8&255]+pt[r>>16&255]+pt[r>>24&255]).toLowerCase()}function mt(e,t,i){return Math.max(t,Math.min(i,e))}function Vc(e,t){return(e%t+t)%t}function nn(e,t,i){return(1-i)*e+i*t}function so(e){return(e&e-1)===0&&e!==0}function kn(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function wr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function vt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var _e=class Ml{constructor(t=0,i=0){Ml.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(mt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,o=this.y-t.y;return this.x=n*r-o*a+t.x,this.y=n*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class yl{constructor(t,i,r,a,n,o,s,l,h){yl.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h)}set(t,i,r,a,n,o,s,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=s,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],m=r[5],g=r[8],v=a[0],f=a[3],p=a[6],E=a[1],y=a[4],R=a[7],D=a[2],w=a[5],L=a[8];return n[0]=o*v+s*E+l*D,n[3]=o*f+s*y+l*w,n[6]=o*p+s*R+l*L,n[1]=h*v+c*E+u*D,n[4]=h*f+c*y+u*w,n[7]=h*p+c*R+u*L,n[2]=d*v+m*E+g*D,n[5]=d*f+m*y+g*w,n[8]=d*p+m*R+g*L,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8];return i*o*c-i*s*h-r*n*c+r*s*l+a*n*h-a*o*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],u=c*o-s*h,d=s*l-c*n,m=h*n-o*l,g=i*u+r*d+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(s*r-a*o)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-s*i)*v,t[6]=m*v,t[7]=(r*l-h*i)*v,t[8]=(o*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,o,s){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*o+h*s)+o+t,-a*h,a*l,-a*(-h*o+l*s)+s+i,0,0,1),this}scale(t,i){return this.premultiply(sn.makeScale(t,i)),this}rotate(t){return this.premultiply(sn.makeRotation(-t)),this}translate(t,i){return this.premultiply(sn.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sn=new Ve;function Sl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ca(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hc(){let e=Ca("canvas");return e.style.display="block",e}var oo={};function lr(e){e in oo||(oo[e]=!0,console.warn(e))}var lo=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ho=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[ii]:{transfer:ba,primaries:Aa,toReference:e=>e,fromReference:e=>e},[ht]:{transfer:Je,primaries:Aa,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Pa]:{transfer:ba,primaries:wa,toReference:e=>e.applyMatrix3(ho),fromReference:e=>e.applyMatrix3(lo)},[Qn]:{transfer:Je,primaries:wa,toReference:e=>e.convertSRGBToLinear().applyMatrix3(ho),fromReference:e=>e.applyMatrix3(lo).convertLinearToSRGB()}},Gc=new Set([ii,Pa]),je={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Gc.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;let r=jr[t].toReference,a=jr[i].fromReference;return a(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return jr[e].primaries},getTransfer:function(e){return e===Lt?ba:jr[e].transfer}};function hr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function on(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vi,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=Ca("canvas")),Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=hr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kc=0,Tl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(ln(r[n].image)):a.push(ln(r[n]))}else a=ln(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ln(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?El.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wc=0,Xt=class xa extends mr{constructor(t=xa.DEFAULT_IMAGE,i=xa.DEFAULT_MAPPING,r=Ot,a=Ot,n=xt,o=Pi,s=Ft,l=mi,h=xa.DEFAULT_ANISOTROPY,c=Lt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=gr(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Ii?ht:Lt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case Ot:t.x=t.x<0?0:1;break;case Vn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case Ot:t.y=t.y<0?0:1;break;case Vn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ht?Ii:_l}set encoding(t){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ii?ht:Lt}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=hl;Xt.DEFAULT_ANISOTROPY=1;var ct=class bl{constructor(t=0,i=0,r=0,a=1){bl.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,o=t.elements,s=o[0],l=o[4],h=o[8],c=o[1],u=o[5],d=o[9],m=o[2],g=o[6],v=o[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(d+g)<.1&&Math.abs(s+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(s+1)/2,E=(u+1)/2,y=(v+1)/2,R=(l+c)/4,D=(h+m)/4,w=(d+g)/4;return p>E&&p>y?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=R/r,n=D/r):E>y?E<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),r=R/a,n=w/a):y<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(y),r=D/n,a=w/n),this.set(r,a,n,i),this}let f=Math.sqrt((g-d)*(g-d)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(h-m)/f,this.z=(c-l)/f,this.w=Math.acos((s+u+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends mr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ii?ht:Lt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Xt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Tl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Al=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=Ot,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jc=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=Ot,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_r=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,o){let s=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],m=a[n+2],g=a[n+3];if(o===0){e[t+0]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(c!==g||s!==u||l!==d||h!==m){let v=1-o,f=s*u+l*d+h*m+c*g,p=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let R=Math.sqrt(E),D=Math.atan2(R,f*p);v=Math.sin(v*D)/R,o=Math.sin(o*D)/R}let y=o*p;if(s=s*v+u*y,l=l*v+d*y,h=h*v+m*y,c=c*v+g*y,v===1-o){let R=1/Math.sqrt(s*s+l*l+h*h+c*c);s*=R,l*=R,h*=R,c*=R}}e[t]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let o=i[r],s=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],m=a[n+3];return e[t]=o*m+h*c+s*d-l*u,e[t+1]=s*m+h*u+l*c-o*d,e[t+2]=l*m+h*d+o*u-s*c,e[t+3]=h*m-o*c-s*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,o=Math.cos,s=Math.sin,l=o(i/2),h=o(r/2),c=o(a/2),u=s(i/2),d=s(r/2),m=s(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"YXZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"ZXY":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"ZYX":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"YZX":this._x=u*h*c+l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c-u*d*m;break;case"XZY":this._x=u*h*c-l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10],u=i+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-s)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(h-s)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(s+h)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(s+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=t._x,s=t._y,l=t._z,h=t._w;return this._x=i*h+n*o+r*l-a*s,this._y=r*h+n*s+a*o-i*l,this._z=a*h+n*l+i*s-r*o,this._w=n*h-i*o-r*s-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,o=n*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let s=1-o*o;if(s<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(s),h=Math.atan2(l,o),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class wl{constructor(t=0,i=0,r=0){wl.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(co.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(co.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,o=t.y,s=t.z,l=t.w,h=2*(o*a-s*r),c=2*(s*i-n*a),u=2*(n*r-o*i);return this.x=i+l*h+o*u-s*c,this.y=r+l*c+s*h-n*u,this.z=a+l*u+n*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,o=i.x,s=i.y,l=i.z;return this.x=a*l-n*s,this.y=n*o-r*l,this.z=r*s-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return hn.copy(this).projectOnVector(t),this.sub(hn)}reflect(t){return this.sub(hn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(mt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new U,co=new _r,Oi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ut.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ut.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ut.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Ut):Ut.fromBufferAttribute(a,n),Ut.applyMatrix4(e.matrixWorld),this.expandByPoint(Ut);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ut),Ut.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Yr.subVectors(this.max,Rr),Hi.subVectors(e.a,Rr),Gi.subVectors(e.b,Rr),ki.subVectors(e.c,Rr),si.subVectors(Gi,Hi),oi.subVectors(ki,Gi),Ei.subVectors(Hi,ki);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-Ei.z,Ei.y,si.z,0,-si.x,oi.z,0,-oi.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-oi.y,oi.x,0,-Ei.y,Ei.x,0];return!cn(t,Hi,Gi,ki,Yr)||(t=[1,0,0,0,1,0,0,0,1],!cn(t,Hi,Gi,ki,Yr))?!1:(Jr.crossVectors(si,oi),t=[Jr.x,Jr.y,Jr.z],cn(t,Hi,Gi,ki,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ut).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ut).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yt=[new U,new U,new U,new U,new U,new U,new U,new U],Ut=new U,qr=new Oi,Hi=new U,Gi=new U,ki=new U,si=new U,oi=new U,Ei=new U,Rr=new U,Yr=new U,Jr=new U,Ti=new U;function cn(e,t,i,r,a){for(let n=0,o=e.length-3;n<=o;n+=3){Ti.fromArray(e,n);let s=a.x*Math.abs(Ti.x)+a.y*Math.abs(Ti.y)+a.z*Math.abs(Ti.z),l=t.dot(Ti),h=i.dot(Ti),c=r.dot(Ti);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>s)return!1}return!0}var qc=new Oi,Cr=new U,un=new U,Ua=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qc.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Cr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(un.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(un)),this.expandByPoint(Cr.copy(e.center).sub(un))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jt=new U,dn=new U,Kr=new U,li=new U,pn=new U,Zr=new U,fn=new U,Rl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jt.copy(this.origin).addScaledVector(this.direction,t),Jt.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){dn.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(dn);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Kr),o=li.dot(this.direction),s=-li.dot(Kr),l=li.lengthSq(),h=Math.abs(1-n*n),c,u,d,m;if(h>0)if(c=n*s-o,u=n*o-s,m=a*h,c>=0)if(u>=-m)if(u<=m){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*o)+u*(n*c+u+2*s)+l}else u=a,c=Math.max(0,-(n*u+o)),d=-c*c+u*(u+2*s)+l;else u=-a,c=Math.max(0,-(n*u+o)),d=-c*c+u*(u+2*s)+l;else u<=-m?(c=Math.max(0,-(-n*a+o)),u=c>0?-a:Math.min(Math.max(-a,-s),a),d=-c*c+u*(u+2*s)+l):u<=m?(c=0,u=Math.min(Math.max(-a,-s),a),d=u*(u+2*s)+l):(c=Math.max(0,-(n*a+o)),u=c>0?a:Math.min(Math.max(-a,-s),a),d=-c*c+u*(u+2*s)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+o)),d=-c*c+u*(u+2*s)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(dn).addScaledVector(Kr,u),d}intersectSphere(e,t){Jt.subVectors(e.center,this.origin);let i=Jt.dot(this.direction),r=Jt.dot(Jt)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,s=i+n;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,o,s,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(o=(e.min.z-u.z)*c,s=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,s=(e.min.z-u.z)*c),i>s||o>r)||((o>i||i!==i)&&(i=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jt)!==null}intersectTriangle(e,t,i,r,a){pn.subVectors(t,e),Zr.subVectors(i,e),fn.crossVectors(pn,Zr);let n=this.direction.dot(fn),o;if(n>0){if(r)return null;o=1}else if(n<0)o=-1,n=-n;else return null;li.subVectors(this.origin,e);let s=o*this.direction.dot(Zr.crossVectors(li,Zr));if(s<0)return null;let l=o*this.direction.dot(pn.cross(li));if(l<0||s+l>n)return null;let h=-o*li.dot(fn);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class Wn{constructor(t,i,r,a,n,o,s,l,h,c,u,d,m,g,v,f){Wn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h,c,u,d,m,g,v,f)}set(t,i,r,a,n,o,s,l,h,c,u,d,m,g,v,f){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=o,p[9]=s,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wn().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Wi.setFromMatrixColumn(t,0).length(),n=1/Wi.setFromMatrixColumn(t,1).length(),o=1/Wi.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=o*c,m=o*u,g=s*c,v=s*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=m+g*h,i[5]=d-v*h,i[9]=-s*l,i[2]=v-d*h,i[6]=g+m*h,i[10]=o*l}else if(t.order==="YXZ"){let d=l*c,m=l*u,g=h*c,v=h*u;i[0]=d+v*s,i[4]=g*s-m,i[8]=o*h,i[1]=o*u,i[5]=o*c,i[9]=-s,i[2]=m*s-g,i[6]=v+d*s,i[10]=o*l}else if(t.order==="ZXY"){let d=l*c,m=l*u,g=h*c,v=h*u;i[0]=d-v*s,i[4]=-o*u,i[8]=g+m*s,i[1]=m+g*s,i[5]=o*c,i[9]=v-d*s,i[2]=-o*h,i[6]=s,i[10]=o*l}else if(t.order==="ZYX"){let d=o*c,m=o*u,g=s*c,v=s*u;i[0]=l*c,i[4]=g*h-m,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=m*h-g,i[2]=-h,i[6]=s*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*h,g=s*l,v=s*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+m,i[1]=u,i[5]=o*c,i[9]=-s*c,i[2]=-h*c,i[6]=m*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,m=o*h,g=s*l,v=s*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=o*c,i[9]=m*u-g,i[2]=g*u-m,i[6]=s*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yc,t,Jc)}lookAt(t,i,r){let a=this.elements;return Et.subVectors(t,i),Et.lengthSq()===0&&(Et.z=1),Et.normalize(),hi.crossVectors(r,Et),hi.lengthSq()===0&&(Math.abs(r.z)===1?Et.x+=1e-4:Et.z+=1e-4,Et.normalize(),hi.crossVectors(r,Et)),hi.normalize(),Qr.crossVectors(Et,hi),a[0]=hi.x,a[4]=Qr.x,a[8]=Et.x,a[1]=hi.y,a[5]=Qr.y,a[9]=Et.y,a[2]=hi.z,a[6]=Qr.z,a[10]=Et.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],m=r[13],g=r[2],v=r[6],f=r[10],p=r[14],E=r[3],y=r[7],R=r[11],D=r[15],w=a[0],L=a[4],ee=a[8],ie=a[12],x=a[1],b=a[5],G=a[9],se=a[13],C=a[2],k=a[6],V=a[10],ne=a[14],te=a[3],K=a[7],ae=a[11],ce=a[15];return n[0]=o*w+s*x+l*C+h*te,n[4]=o*L+s*b+l*k+h*K,n[8]=o*ee+s*G+l*V+h*ae,n[12]=o*ie+s*se+l*ne+h*ce,n[1]=c*w+u*x+d*C+m*te,n[5]=c*L+u*b+d*k+m*K,n[9]=c*ee+u*G+d*V+m*ae,n[13]=c*ie+u*se+d*ne+m*ce,n[2]=g*w+v*x+f*C+p*te,n[6]=g*L+v*b+f*k+p*K,n[10]=g*ee+v*G+f*V+p*ae,n[14]=g*ie+v*se+f*ne+p*ce,n[3]=E*w+y*x+R*C+D*te,n[7]=E*L+y*b+R*k+D*K,n[11]=E*ee+y*G+R*V+D*ae,n[15]=E*ie+y*se+R*ne+D*ce,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],o=t[1],s=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],f=t[11],p=t[15];return g*(+n*l*u-a*h*u-n*s*d+r*h*d+a*s*m-r*l*m)+v*(+i*l*m-i*h*d+n*o*d-a*o*m+a*h*c-n*l*c)+f*(+i*h*u-i*s*m-n*o*u+r*o*m+n*s*c-r*h*c)+p*(-a*s*c-i*l*u+i*s*d+a*o*u-r*o*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],f=t[14],p=t[15],E=u*f*h-v*d*h+v*l*m-s*f*m-u*l*p+s*d*p,y=g*d*h-c*f*h-g*l*m+o*f*m+c*l*p-o*d*p,R=c*v*h-g*u*h+g*s*m-o*v*m-c*s*p+o*u*p,D=g*u*l-c*v*l-g*s*d+o*v*d+c*s*f-o*u*f,w=i*E+r*y+a*R+n*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return t[0]=E*L,t[1]=(v*d*n-u*f*n-v*a*m+r*f*m+u*a*p-r*d*p)*L,t[2]=(s*f*n-v*l*n+v*a*h-r*f*h-s*a*p+r*l*p)*L,t[3]=(u*l*n-s*d*n-u*a*h+r*d*h+s*a*m-r*l*m)*L,t[4]=y*L,t[5]=(c*f*n-g*d*n+g*a*m-i*f*m-c*a*p+i*d*p)*L,t[6]=(g*l*n-o*f*n-g*a*h+i*f*h+o*a*p-i*l*p)*L,t[7]=(o*d*n-c*l*n+c*a*h-i*d*h-o*a*m+i*l*m)*L,t[8]=R*L,t[9]=(g*u*n-c*v*n-g*r*m+i*v*m+c*r*p-i*u*p)*L,t[10]=(o*v*n-g*s*n+g*r*h-i*v*h-o*r*p+i*s*p)*L,t[11]=(c*s*n-o*u*n-c*r*h+i*u*h+o*r*m-i*s*m)*L,t[12]=D*L,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*f+i*u*f)*L,t[14]=(g*s*a-o*v*a-g*r*l+i*v*l+o*r*f-i*s*f)*L,t[15]=(o*u*a-c*s*a+c*r*l-i*u*l-o*r*d+i*s*d)*L,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=t.x,s=t.y,l=t.z,h=n*o,c=n*s;return this.set(h*o+r,h*s-a*l,h*l+a*s,0,h*s+a*l,c*s+r,c*l-a*o,0,h*l-a*s,c*l+a*o,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,o){return this.set(1,r,n,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,o=i._y,s=i._z,l=i._w,h=n+n,c=o+o,u=s+s,d=n*h,m=n*c,g=n*u,v=o*c,f=o*u,p=s*u,E=l*h,y=l*c,R=l*u,D=r.x,w=r.y,L=r.z;return a[0]=(1-(v+p))*D,a[1]=(m+R)*D,a[2]=(g-y)*D,a[3]=0,a[4]=(m-R)*w,a[5]=(1-(d+p))*w,a[6]=(f+E)*w,a[7]=0,a[8]=(g+y)*L,a[9]=(f-E)*L,a[10]=(1-(d+v))*L,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Wi.set(a[0],a[1],a[2]).length(),o=Wi.set(a[4],a[5],a[6]).length(),s=Wi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Nt.copy(this);let l=1/n,h=1/o,c=1/s;return Nt.elements[0]*=l,Nt.elements[1]*=l,Nt.elements[2]*=l,Nt.elements[4]*=h,Nt.elements[5]*=h,Nt.elements[6]*=h,Nt.elements[8]*=c,Nt.elements[9]*=c,Nt.elements[10]*=c,i.setFromRotationMatrix(Nt),r.x=n,r.y=o,r.z=s,this}makePerspective(t,i,r,a,n,o,s=ti){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),m,g;if(s===ti)m=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(s===Ra)m=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,o,s=ti){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(o-n),d=(i+t)*h,m=(r+a)*c,g,v;if(s===ti)g=(o+n)*u,v=-2*u;else if(s===Ra)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Wi=new U,Nt=new Qe,Yc=new U(0,0,0),Jc=new U(1,1,1),hi=new U,Qr=new U,Et=new U,uo=new Qe,po=new _r,Cl=class Ll{constructor(t=0,i=0,r=0,a=Ll.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],o=a[4],s=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uo,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return po.setFromEuler(this),this.setFromQuaternion(po,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cl.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kc=0,fo=new U,Xi=new _r,Kt=new Qe,$r=new U,Lr=new U,Zc=new U,Qc=new _r,mo=new U(1,0,0),go=new U(0,1,0),_o=new U(0,0,1),$c={type:"added"},eu={type:"removed"},yt=class Ma extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ma.DEFAULT_UP.clone();let t=new U,i=new Cl,r=new _r,a=new U(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ve}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Ma.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ma.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Xi.setFromAxisAngle(t,i),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,i){return Xi.setFromAxisAngle(t,i),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(mo,t)}rotateY(t){return this.rotateOnAxis(go,t)}rotateZ(t){return this.rotateOnAxis(_o,t)}translateOnAxis(t,i){return fo.copy(t).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(mo,t)}translateY(t){return this.translateOnAxis(go,t)}translateZ(t){return this.translateOnAxis(_o,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?$r.copy(t):$r.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Lr,$r,this.up):Kt.lookAt($r,Lr,this.up),this.quaternion.setFromRotationMatrix(Kt),a&&(Kt.extractRotation(a.matrixWorld),Xi.setFromRotationMatrix(Kt),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($c)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(eu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kt),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Zc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Qc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++){let n=i[r];(n.matrixWorldAutoUpdate===!0||t===!0)&&n.updateMatrixWorld(t)}}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){let a=this.children;for(let n=0,o=a.length;n<o;n++){let s=a[n];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(n(t.materials,this.material[l]));a.material=s}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(t.animations,l))}}if(i){let s=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=a,r;function o(s){let l=[];for(let h in s){let c=s[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=new U,Zt=new U,mn=new U,Qt=new U,ji=new U,qi=new U,vo=new U,gn=new U,_n=new U,vn=new U,ea=class tr{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),It.subVectors(t,i),a.cross(It);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){It.subVectors(a,i),Zt.subVectors(r,i),mn.subVectors(t,i);let o=It.dot(It),s=It.dot(Zt),l=It.dot(mn),h=Zt.dot(Zt),c=Zt.dot(mn),u=o*h-s*s;if(u===0)return n.set(0,0,0),null;let d=1/u,m=(h*l-s*c)*d,g=(o*c-s*l)*d;return n.set(1-m-g,g,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(t,i,r,a,n,o,s,l){return this.getBarycoord(t,i,r,a,Qt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Qt.x),l.addScaledVector(o,Qt.y),l.addScaledVector(s,Qt.z),l)}static isFrontFacing(t,i,r,a){return It.subVectors(r,i),Zt.subVectors(t,i),It.cross(Zt).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return It.subVectors(this.c,this.b),Zt.subVectors(this.a,this.b),It.cross(Zt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return tr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return tr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return tr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,o,s;ji.subVectors(a,r),qi.subVectors(n,r),gn.subVectors(t,r);let l=ji.dot(gn),h=qi.dot(gn);if(l<=0&&h<=0)return i.copy(r);_n.subVectors(t,a);let c=ji.dot(_n),u=qi.dot(_n);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),i.copy(r).addScaledVector(ji,o);vn.subVectors(t,n);let m=ji.dot(vn),g=qi.dot(vn);if(g>=0&&m<=g)return i.copy(n);let v=m*h-l*g;if(v<=0&&h>=0&&g<=0)return s=h/(h-g),i.copy(r).addScaledVector(qi,s);let f=c*g-m*u;if(f<=0&&u-c>=0&&m-g>=0)return vo.subVectors(n,a),s=(u-c)/(u-c+(m-g)),i.copy(a).addScaledVector(vo,s);let p=1/(f+v+d);return o=v*p,s=d*p,i.copy(r).addScaledVector(ji,o).addScaledVector(qi,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},ta={h:0,s:0,l:0};function xn(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=je.workingColorSpace){if(e=Vc(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=xn(n,a,e+1/3),this.g=xn(n,a,e),this.b=xn(n,a,e-1/3)}return je.toWorkingColorSpace(this,r),this}setStyle(e,t=ht){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let i=Ul[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return je.fromWorkingColorSpace(ft.copy(this),e),Math.round(mt(ft.r*255,0,255))*65536+Math.round(mt(ft.g*255,0,255))*256+Math.round(mt(ft.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(ft.copy(this),t);let i=ft.r,r=ft.g,a=ft.b,n=Math.max(i,r,a),o=Math.min(i,r,a),s,l,h=(o+n)/2;if(o===n)s=0,l=0;else{let c=n-o;switch(l=h<=.5?c/(n+o):c/(2-n-o),n){case i:s=(r-a)/c+(r<a?6:0);break;case r:s=(a-i)/c+2;break;case a:s=(i-r)/c+4;break}s/=6}return e.h=s,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(ft.copy(this),t),e.r=ft.r,e.g=ft.g,e.b=ft.b,e}getStyle(e=ht){je.fromWorkingColorSpace(ft.copy(this),e);let t=ft.r,i=ft.g,r=ft.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(ta);let i=nn(ci.h,ta.h,t),r=nn(ci.s,ta.s,t),a=nn(ci.l,ta.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ft=new Pe;Pe.NAMES=Ul;var tu=0,vr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=or,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dn,this.blendDst=On,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dn&&(i.blendSrc=this.blendSrc),this.blendDst!==On&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ro&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nl=class extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},it=new U,ia=new _e,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ao,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return lr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)it.fromBufferAttribute(this,t),it.applyMatrix3(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)it.fromBufferAttribute(this,t),it.applyMatrix4(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)it.fromBufferAttribute(this,t),it.applyNormalMatrix(e),this.setXYZ(t,it.x,it.y,it.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)it.fromBufferAttribute(this,t),it.transformDirection(e),this.setXYZ(t,it.x,it.y,it.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),a=vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ao&&(e.usage=this.usage),e}},Il=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Dl=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},rt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},iu=0,Ct=new Qe,Mn=new yt,Yi=new U,Tt=new Oi,Pr=new Oi,lt=new U,Pt=class Ol extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sl(t)?Dl:Il)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ve().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ct.makeRotationFromQuaternion(t),this.applyMatrix4(Ct),this}rotateX(t){return Ct.makeRotationX(t),this.applyMatrix4(Ct),this}rotateY(t){return Ct.makeRotationY(t),this.applyMatrix4(Ct),this}rotateZ(t){return Ct.makeRotationZ(t),this.applyMatrix4(Ct),this}translate(t,i,r){return Ct.makeTranslation(t,i,r),this.applyMatrix4(Ct),this}scale(t,i,r){return Ct.makeScale(t,i,r),this.applyMatrix4(Ct),this}lookAt(t){return Mn.lookAt(t),Mn.updateMatrix(),this.applyMatrix4(Mn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let i=[];for(let r=0,a=t.length;r<a;r++){let n=t[r];i.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new rt(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Tt.setFromBufferAttribute(n),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,Tt.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,Tt.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(Tt.min),this.boundingBox.expandByPoint(Tt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ua);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(t){let r=this.boundingSphere.center;if(Tt.setFromBufferAttribute(t),i)for(let n=0,o=i.length;n<o;n++){let s=i[n];Pr.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(Tt.min,Pr.min),Tt.expandByPoint(lt),lt.addVectors(Tt.max,Pr.max),Tt.expandByPoint(lt)):(Tt.expandByPoint(Pr.min),Tt.expandByPoint(Pr.max))}Tt.getCenter(r);let a=0;for(let n=0,o=t.count;n<o;n++)lt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(lt));if(i)for(let n=0,o=i.length;n<o;n++){let s=i[n],l=this.morphTargetsRelative;for(let h=0,c=s.count;h<c;h++)lt.fromBufferAttribute(s,h),l&&(Yi.fromBufferAttribute(t,h),lt.add(Yi)),a=Math.max(a,r.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.array,a=i.position.array,n=i.normal.array,o=i.uv.array,s=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*s),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let x=0;x<s;x++)h[x]=new U,c[x]=new U;let u=new U,d=new U,m=new U,g=new _e,v=new _e,f=new _e,p=new U,E=new U;function y(x,b,G){u.fromArray(a,x*3),d.fromArray(a,b*3),m.fromArray(a,G*3),g.fromArray(o,x*2),v.fromArray(o,b*2),f.fromArray(o,G*2),d.sub(u),m.sub(u),v.sub(g),f.sub(g);let se=1/(v.x*f.y-f.x*v.y);isFinite(se)&&(p.copy(d).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(se),E.copy(m).multiplyScalar(v.x).addScaledVector(d,-f.x).multiplyScalar(se),h[x].add(p),h[b].add(p),h[G].add(p),c[x].add(E),c[b].add(E),c[G].add(E))}let R=this.groups;R.length===0&&(R=[{start:0,count:r.length}]);for(let x=0,b=R.length;x<b;++x){let G=R[x],se=G.start,C=G.count;for(let k=se,V=se+C;k<V;k+=3)y(r[k+0],r[k+1],r[k+2])}let D=new U,w=new U,L=new U,ee=new U;function ie(x){L.fromArray(n,x*3),ee.copy(L);let b=h[x];D.copy(b),D.sub(L.multiplyScalar(L.dot(b))).normalize(),w.crossVectors(ee,b);let G=w.dot(c[x])<0?-1:1;l[x*4]=D.x,l[x*4+1]=D.y,l[x*4+2]=D.z,l[x*4+3]=G}for(let x=0,b=R.length;x<b;++x){let G=R[x],se=G.start,C=G.count;for(let k=se,V=se+C;k<V;k+=3)ie(r[k+0]),ie(r[k+1]),ie(r[k+2])}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Wt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,m=r.count;d<m;d++)r.setXYZ(d,0,0,0);let a=new U,n=new U,o=new U,s=new U,l=new U,h=new U,c=new U,u=new U;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),o.fromBufferAttribute(i,f),c.subVectors(o,n),u.subVectors(a,n),c.cross(u),s.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,f),s.add(c),l.add(c),h.add(c),r.setXYZ(g,s.x,s.y,s.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,m=i.count;d<m;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),c.subVectors(o,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)lt.fromBufferAttribute(t,i),lt.normalize(),t.setXYZ(i,lt.x,lt.y,lt.z)}toNonIndexed(){function t(s,l){let h=s.array,c=s.itemSize,u=s.normalized,d=new h.constructor(l.length*c),m=0,g=0;for(let v=0,f=l.length;v<f;v++){s.isInterleavedBufferAttribute?m=l[v]*s.data.stride+s.offset:m=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[m++]}return new Wt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ol,r=this.index.array,a=this.attributes;for(let s in a){let l=a[s],h=t(l,r);i.setAttribute(s,h)}let n=this.morphAttributes;for(let s in n){let l=[],h=n[s];for(let c=0,u=h.length;c<u;c++){let d=h[c],m=t(d,r);l.push(m)}i.morphAttributes[s]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let h=o[s];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xo=new Qe,bi=new Rl,ra=new Ua,Mo=new U,Ji=new U,Ki=new U,Zi=new U,yn=new U,aa=new U,na=new _e,sa=new _e,oa=new _e,yo=new U,So=new U,Eo=new U,la=new U,ha=new U,zt=class extends yt{constructor(e=new Pt,t=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){aa.set(0,0,0);for(let s=0,l=a.length;s<l;s++){let h=o[s],c=a[s];h!==0&&(yn.fromBufferAttribute(c,e),n?aa.addScaledVector(yn,h):aa.addScaledVector(yn.sub(t),h))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(a),bi.copy(e.ray).recast(e.near),!(ra.containsPoint(bi.origin)===!1&&(bi.intersectSphere(ra,Mo)===null||bi.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(xo.copy(a).invert(),bi.copy(e.ray).applyMatrix4(xo),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(n))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=n[v.materialIndex],p=Math.max(v.start,d.start),E=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let y=p,R=E;y<R;y+=3){let D=o.getX(y),w=o.getX(y+1),L=o.getX(y+2);r=ca(this,f,e,i,l,h,c,D,w,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=o.getX(v),E=o.getX(v+1),y=o.getX(v+2);r=ca(this,n,e,i,l,h,c,p,E,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=n[v.materialIndex],p=Math.max(v.start,d.start),E=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let y=p,R=E;y<R;y+=3){let D=y,w=y+1,L=y+2;r=ca(this,f,e,i,l,h,c,D,w,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=v,E=v+1,y=v+2;r=ca(this,n,e,i,l,h,c,p,E,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function ru(e,t,i,r,a,n,o,s){let l;if(t.side===Mt?l=r.intersectTriangle(o,n,a,!0,s):l=r.intersectTriangle(a,n,o,t.side===gi,s),l===null)return null;ha.copy(s),ha.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(ha);return h<i.near||h>i.far?null:{distance:h,point:ha.clone(),object:e}}function ca(e,t,i,r,a,n,o,s,l,h){e.getVertexPosition(s,Ji),e.getVertexPosition(l,Ki),e.getVertexPosition(h,Zi);let c=ru(e,t,i,r,Ji,Ki,Zi,la);if(c){a&&(na.fromBufferAttribute(a,s),sa.fromBufferAttribute(a,l),oa.fromBufferAttribute(a,h),c.uv=ea.getInterpolation(la,Ji,Ki,Zi,na,sa,oa,new _e)),n&&(na.fromBufferAttribute(n,s),sa.fromBufferAttribute(n,l),oa.fromBufferAttribute(n,h),c.uv1=ea.getInterpolation(la,Ji,Ki,Zi,na,sa,oa,new _e),c.uv2=c.uv1),o&&(yo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,l),Eo.fromBufferAttribute(o,h),c.normal=ea.getInterpolation(la,Ji,Ki,Zi,yo,So,Eo,new U),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:s,b:l,c:h,normal:new U,materialIndex:0};ea.getNormal(Ji,Ki,Zi,u.normal),c.face=u}return c}var xr=class Fl extends Pt{constructor(t=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,m=0;g("z","y","x",-1,-1,r,i,t,o,n,0),g("z","y","x",1,-1,r,i,-t,o,n,1),g("x","z","y",1,1,t,r,i,a,o,2),g("x","z","y",1,-1,t,r,-i,a,o,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2));function g(v,f,p,E,y,R,D,w,L,ee,ie){let x=R/L,b=D/ee,G=R/2,se=D/2,C=w/2,k=L+1,V=ee+1,ne=0,te=0,K=new U;for(let ae=0;ae<V;ae++){let ce=ae*b-se;for(let Me=0;Me<k;Me++){let X=Me*x-G;K[v]=X*E,K[f]=ce*y,K[p]=C,h.push(K.x,K.y,K.z),K[v]=0,K[f]=0,K[p]=w>0?1:-1,c.push(K.x,K.y,K.z),u.push(Me/L),u.push(1-ae/ee),ne+=1}}for(let ae=0;ae<ee;ae++)for(let ce=0;ce<L;ce++){let Me=d+ce+k*ae,X=d+ce+k*(ae+1),oe=d+(ce+1)+k*(ae+1),ge=d+(ce+1)+k*ae;l.push(Me,X,ge),l.push(X,oe,ge),te+=6}s.addGroup(m,te,ie),m+=te,d+=ne}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function gt(e){let t={};for(let i=0;i<e.length;i++){let r=fr(e[i]);for(let a in r)t[a]=r[a]}return t}function au(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function zl(e){return e.getRenderTarget()===null?e.outputColorSpace:je.workingColorSpace}var nu={clone:fr,merge:gt},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$n=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new U,To=new _e,bo=new _e,Dt=class extends $n{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gn*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,To,bo),t.subVectors(bo,To)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/s,t-=n.offsetY*i/l,r*=n.width/s,i*=n.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,$i=1,lu=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dt(Qi,$i,e,t);r.layers=this.layers,this.add(r);let a=new Dt(Qi,$i,e,t);a.layers=this.layers,this.add(a);let n=new Dt(Qi,$i,e,t);n.layers=this.layers,this.add(n);let o=new Dt(Qi,$i,e,t);o.layers=this.layers,this.add(o);let s=new Dt(Qi,$i,e,t);s.layers=this.layers,this.add(s);let l=new Dt(Qi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,o,s]=t;for(let l of t)this.remove(l);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,s),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Bl=class extends Xt{constructor(e,t,i,r,a,n,o,s,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,i,r,a,n,o,s,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ii?ht:Lt),this.texture=new Bl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xr(5,5,5),a=new _i({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mt,blending:pi});a.uniforms.tEquirect.value=t;let n=new zt(r,a),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=xt),new lu(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Sn=new U,cu=new U,uu=new Ve,wi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sn.subVectors(i,t).cross(cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sn),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uu.getNormalMatrix(e),r=this.coplanarPoint(Sn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Ua,ua=new U,Na=class{constructor(e=new wi,t=new wi,i=new wi,r=new wi,a=new wi,n=new wi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){let i=this.planes,r=e.elements,a=r[0],n=r[1],o=r[2],s=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],m=r[9],g=r[10],v=r[11],f=r[12],p=r[13],E=r[14],y=r[15];if(i[0].setComponents(s-a,u-l,v-d,y-f).normalize(),i[1].setComponents(s+a,u+l,v+d,y+f).normalize(),i[2].setComponents(s+n,u+h,v+m,y+p).normalize(),i[3].setComponents(s-n,u-h,v-m,y-p).normalize(),i[4].setComponents(s-o,u-c,v-g,y-E).normalize(),t===ti)i[5].setComponents(s+o,u+c,v+g,y+E).normalize();else if(t===Ra)i[5].setComponents(o,c,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vl(){let e=null,t=!1,i=null,r=null;function a(n,o){i(n,o),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function du(e,t){let i=t.isWebGL2,r=new WeakMap;function a(h,c){let u=h.array,d=h.usage,m=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),h.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(i)v=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:m}}function n(h,c,u){let d=c.array,m=c._updateRange,g=c.updateRanges;if(e.bindBuffer(u,h),m.count===-1&&g.length===0&&e.bufferSubData(u,0,d),g.length!==0){for(let v=0,f=g.length;v<f;v++){let p=g[v];i?e.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):e.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}m.count!==-1&&(i?e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=r.get(h);c&&(e.deleteBuffer(c.buffer),r.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=r.get(h);(!d||d.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=r.get(h);if(u===void 0)r.set(h,a(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,h,c),u.version=h.version}}return{get:o,remove:s,update:l}}var Hl=class Gl extends Pt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,o=i/2,s=Math.floor(r),l=Math.floor(a),h=s+1,c=l+1,u=t/s,d=i/l,m=[],g=[],v=[],f=[];for(let p=0;p<c;p++){let E=p*d-o;for(let y=0;y<h;y++){let R=y*u-n;g.push(R,-E,0),v.push(0,0,1),f.push(y/s),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<s;E++){let y=E+h*p,R=E+h*(p+1),D=E+1+h*(p+1),w=E+1+h*p;m.push(y,R,w),m.push(R,D,w)}this.setIndex(m),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.width,t.height,t.widthSegments,t.heightSegments)}},pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yu=`#ifdef USE_BATCHING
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
#endif`,Su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Au=`#ifdef USE_IRIDESCENCE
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
#endif`,wu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ou=`#define PI 3.141592653589793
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
} // validated`,Fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`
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
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nd=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,dd=`struct PhysicalMaterial {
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
}`,pd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wd=`#ifdef USE_MORPHNORMALS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Mp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Bp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:pu,alphahash_pars_fragment:fu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:vu,aomap_fragment:xu,aomap_pars_fragment:Mu,batching_pars_vertex:yu,batching_vertex:Su,begin_vertex:Eu,beginnormal_vertex:Tu,bsdfs:bu,iridescence_fragment:Au,bumpmap_pars_fragment:wu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Cu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Pu,color_fragment:Uu,color_pars_fragment:Nu,color_pars_vertex:Iu,color_vertex:Du,common:Ou,cube_uv_reflection_fragment:Fu,defaultnormal_vertex:zu,displacementmap_pars_vertex:Bu,displacementmap_vertex:Vu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Gu,colorspace_fragment:ku,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:ju,envmap_pars_fragment:qu,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:sd,envmap_vertex:Ju,fog_vertex:Ku,fog_pars_vertex:Zu,fog_fragment:Qu,fog_pars_fragment:$u,gradientmap_pars_fragment:ed,lightmap_fragment:td,lightmap_pars_fragment:id,lights_lambert_fragment:rd,lights_lambert_pars_fragment:ad,lights_pars_begin:nd,lights_toon_fragment:od,lights_toon_pars_fragment:ld,lights_phong_fragment:hd,lights_phong_pars_fragment:cd,lights_physical_fragment:ud,lights_physical_pars_fragment:dd,lights_fragment_begin:pd,lights_fragment_maps:fd,lights_fragment_end:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:xd,map_fragment:Md,map_pars_fragment:yd,map_particle_fragment:Sd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:bd,morphcolor_vertex:Ad,morphnormal_vertex:wd,morphtarget_pars_vertex:Rd,morphtarget_vertex:Cd,normal_fragment_begin:Ld,normal_fragment_maps:Pd,normal_pars_fragment:Ud,normal_pars_vertex:Nd,normal_vertex:Id,normalmap_pars_fragment:Dd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Bd,opaque_fragment:Vd,packing:Hd,premultiplied_alpha_fragment:Gd,project_vertex:kd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Jd,shadowmap_vertex:Kd,shadowmask_pars_fragment:Zd,skinbase_vertex:Qd,skinning_pars_vertex:$d,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:ip,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:np,transmission_fragment:sp,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:hp,uv_vertex:cp,worldpos_vertex:up,background_vert:dp,background_frag:pp,backgroundCube_vert:fp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:vp,depth_frag:xp,distanceRGBA_vert:Mp,distanceRGBA_frag:yp,equirect_vert:Sp,equirect_frag:Ep,linedashed_vert:Tp,linedashed_frag:bp,meshbasic_vert:Ap,meshbasic_frag:wp,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Lp,meshmatcap_frag:Pp,meshnormal_vert:Up,meshnormal_frag:Np,meshphong_vert:Ip,meshphong_frag:Dp,meshphysical_vert:Op,meshphysical_frag:Fp,meshtoon_vert:zp,meshtoon_frag:Bp,points_vert:Vp,points_frag:Hp,shadow_vert:Gp,shadow_frag:kp,sprite_vert:Wp,sprite_frag:Xp},ve={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Gt={basic:{uniforms:gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:gt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:gt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:gt([ve.points,ve.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:gt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:gt([ve.common,ve.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:gt([ve.sprite,ve.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:gt([ve.common,ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:gt([ve.lights,ve.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Gt.physical={uniforms:gt([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var da={r:0,b:0,g:0};function jp(e,t,i,r,a,n,o){let s=new Pe(0),l=n===!0?0:1,h,c,u=null,d=0,m=null;function g(f,p){let E=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?i:t).get(y)),y===null?v(s,l):y&&y.isColor&&(v(y,1),E=!0);let R=e.xr.getEnvironmentBlendMode();R==="additive"?r.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),y&&(y.isCubeTexture||y.mapping===La)?(c===void 0&&(c=new zt(new xr(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:fr(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=je.getTransfer(y.colorSpace)!==Je,(u!==y||d!==y.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,m=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new zt(new Hl(2,2),new _i({name:"BackgroundMaterial",uniforms:fr(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=je.getTransfer(y.colorSpace)!==Je,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,m=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null))}function v(f,p){f.getRGB(da,zl(e)),r.buffers.color.setClear(da.r,da.g,da.b,p,o)}return{getClearColor:function(){return s},setClearColor:function(f,p=1){s.set(f),l=p,v(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,v(s,l)},render:g}}function qp(e,t,i,r){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),n=r.isWebGL2?null:t.get("OES_vertex_array_object"),o=r.isWebGL2||n!==null,s={},l=f(null),h=l,c=!1;function u(C,k,V,ne,te){let K=!1;if(o){let ae=v(ne,V,k);h!==ae&&(h=ae,m(h.object)),K=p(C,ne,V,te),K&&E(C,ne,V,te)}else{let ae=k.wireframe===!0;(h.geometry!==ne.id||h.program!==V.id||h.wireframe!==ae)&&(h.geometry=ne.id,h.program=V.id,h.wireframe=ae,K=!0)}te!==null&&i.update(te,e.ELEMENT_ARRAY_BUFFER),(K||c)&&(c=!1,ee(C,k,V,ne),te!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(te).buffer))}function d(){return r.isWebGL2?e.createVertexArray():n.createVertexArrayOES()}function m(C){return r.isWebGL2?e.bindVertexArray(C):n.bindVertexArrayOES(C)}function g(C){return r.isWebGL2?e.deleteVertexArray(C):n.deleteVertexArrayOES(C)}function v(C,k,V){let ne=V.wireframe===!0,te=s[C.id];te===void 0&&(te={},s[C.id]=te);let K=te[k.id];K===void 0&&(K={},te[k.id]=K);let ae=K[ne];return ae===void 0&&(ae=f(d()),K[ne]=ae),ae}function f(C){let k=[],V=[],ne=[];for(let te=0;te<a;te++)k[te]=0,V[te]=0,ne[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:ne,object:C,attributes:{},index:null}}function p(C,k,V,ne){let te=h.attributes,K=k.attributes,ae=0,ce=V.getAttributes();for(let Me in ce)if(ce[Me].location>=0){let X=te[Me],oe=K[Me];if(oe===void 0&&(Me==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),Me==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),X===void 0||X.attribute!==oe||oe&&X.data!==oe.data)return!0;ae++}return h.attributesNum!==ae||h.index!==ne}function E(C,k,V,ne){let te={},K=k.attributes,ae=0,ce=V.getAttributes();for(let Me in ce)if(ce[Me].location>=0){let X=K[Me];X===void 0&&(Me==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),Me==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let oe={};oe.attribute=X,X&&X.data&&(oe.data=X.data),te[Me]=oe,ae++}h.attributes=te,h.attributesNum=ae,h.index=ne}function y(){let C=h.newAttributes;for(let k=0,V=C.length;k<V;k++)C[k]=0}function R(C){D(C,0)}function D(C,k){let V=h.newAttributes,ne=h.enabledAttributes,te=h.attributeDivisors;V[C]=1,ne[C]===0&&(e.enableVertexAttribArray(C),ne[C]=1),te[C]!==k&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,k),te[C]=k)}function w(){let C=h.newAttributes,k=h.enabledAttributes;for(let V=0,ne=k.length;V<ne;V++)k[V]!==C[V]&&(e.disableVertexAttribArray(V),k[V]=0)}function L(C,k,V,ne,te,K,ae){ae===!0?e.vertexAttribIPointer(C,k,V,te,K):e.vertexAttribPointer(C,k,V,ne,te,K)}function ee(C,k,V,ne){if(r.isWebGL2===!1&&(C.isInstancedMesh||ne.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let te=ne.attributes,K=V.getAttributes(),ae=k.defaultAttributeValues;for(let ce in K){let Me=K[ce];if(Me.location>=0){let X=te[ce];if(X===void 0&&(ce==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),ce==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let oe=X.normalized,ge=X.itemSize,Ee=i.get(X);if(Ee===void 0)continue;let I=Ee.buffer,q=Ee.type,j=Ee.bytesPerElement,Z=r.isWebGL2===!0&&(q===e.INT||q===e.UNSIGNED_INT||X.gpuType===cl);if(X.isInterleavedBufferAttribute){let M=X.data,F=M.stride,N=X.offset;if(M.isInstancedInterleavedBuffer){for(let O=0;O<Me.locationSize;O++)D(Me.location+O,M.meshPerAttribute);C.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let O=0;O<Me.locationSize;O++)R(Me.location+O);e.bindBuffer(e.ARRAY_BUFFER,I);for(let O=0;O<Me.locationSize;O++)L(Me.location+O,ge/Me.locationSize,q,oe,F*j,(N+ge/Me.locationSize*O)*j,Z)}else{if(X.isInstancedBufferAttribute){for(let M=0;M<Me.locationSize;M++)D(Me.location+M,X.meshPerAttribute);C.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let M=0;M<Me.locationSize;M++)R(Me.location+M);e.bindBuffer(e.ARRAY_BUFFER,I);for(let M=0;M<Me.locationSize;M++)L(Me.location+M,ge/Me.locationSize,q,oe,ge*j,ge/Me.locationSize*M*j,Z)}}else if(ae!==void 0){let oe=ae[ce];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(Me.location,oe);break;case 3:e.vertexAttrib3fv(Me.location,oe);break;case 4:e.vertexAttrib4fv(Me.location,oe);break;default:e.vertexAttrib1fv(Me.location,oe)}}}}w()}function ie(){G();for(let C in s){let k=s[C];for(let V in k){let ne=k[V];for(let te in ne)g(ne[te].object),delete ne[te];delete k[V]}delete s[C]}}function x(C){if(s[C.id]===void 0)return;let k=s[C.id];for(let V in k){let ne=k[V];for(let te in ne)g(ne[te].object),delete ne[te];delete k[V]}delete s[C.id]}function b(C){for(let k in s){let V=s[k];if(V[C.id]===void 0)continue;let ne=V[C.id];for(let te in ne)g(ne[te].object),delete ne[te];delete V[C.id]}}function G(){se(),c=!0,h!==l&&(h=l,m(h.object))}function se(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:G,resetDefaultState:se,dispose:ie,releaseStatesOfGeometry:x,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:R,disableUnusedAttributes:w}}function Yp(e,t,i,r){let a=r.isWebGL2,n;function o(c){n=c}function s(c,u){e.drawArrays(n,c,u),i.update(u,n,1)}function l(c,u,d){if(d===0)return;let m,g;if(a)m=e,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](n,c,u,d),i.update(u,n,d)}function h(c,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(c[g],u[g]);else{m.multiDrawArraysWEBGL(n,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];i.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=l,this.renderMultiDraw=h}function Jp(e,t,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",s=i.precision!==void 0?i.precision:"highp",l=n(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let h=o||t.has("WEBGL_draw_buffers"),c=i.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),f=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,R=o||t.has("OES_texture_float"),D=y&&R,w=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:n,precision:s,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:f,maxVaryings:p,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:R,floatVertexTextures:D,maxSamples:w}}function Kp(e){let t=this,i=null,r=0,a=!1,n=!1,o=new wi,s=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||r!==0||a;return a=d,r=u.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=e.get(u);if(!a||g===null||g.length===0||n&&!f)n?c(null):h();else{let E=n?0:r,y=E*4,R=p.clippingState||null;l.value=R,R=c(g,d,y,m);for(let D=0;D!==y;++D)R[D]=i[D];p.clippingState=R,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,m,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let p=m+v*4,E=d.matrixWorldInverse;s.getNormalMatrix(E),(f===null||f.length<p)&&(f=new Float32Array(p));for(let y=0,R=m;y!==v;++y,R+=4)o.copy(u[y]).applyMatrix4(E,s),o.normal.toArray(f,R),f[R+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Zp(e){let t=new WeakMap;function i(o,s){return s===Fn?o.mapping=ur:s===zn&&(o.mapping=dr),o}function r(o){if(o&&o.isTexture){let s=o.mapping;if(s===Fn||s===zn)if(t.has(o)){let l=t.get(o).texture;return i(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new hu(l.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",a),i(h.texture,o.mapping)}else return null}}return o}function a(o){let s=o.target;s.removeEventListener("dispose",a);let l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Ia=class extends $n{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=h*this.view.offsetY,s=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rr=4,Ao=[.125,.215,.35,.446,.526,.582],Li=20,En=new Ia,wo=new Pe,Tn=null,bn=0,An=0,Ri=(1+Math.sqrt(5))/2,er=1/Ri,Ro=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Ri,er),new U(0,Ri,-er),new U(er,0,Ri),new U(-er,0,Ri),new U(Ri,er,0),new U(-Ri,er,0)],Co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Tn=this._renderer.getRenderTarget(),bn=this._renderer.getActiveCubeFace(),An=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tn,bn,An),e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tn=this._renderer.getRenderTarget(),bn=this._renderer.getActiveCubeFace(),An=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Ir,format:Ft,colorSpace:ii,depthBuffer:!1},r=Lo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lo(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(a)),this._blurMaterial=$p(a,e,t)}return r}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,En)}_sceneToCubeUV(e,t,i,r){let a=new Dt(90,1,t,i),n=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,l=s.autoClear,h=s.toneMapping;s.getClearColor(wo),s.toneMapping=fi,s.autoClear=!1;let c=new Nl({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),u=new zt(new xr,c),d=!1,m=e.background;m?m.isColor&&(c.color.copy(m),e.background=null,d=!0):(c.color.copy(wo),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(o[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,o[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,o[g]));let f=this._cubeSize;pa(r,v*f,g>2?f:0,f,f),s.setRenderTarget(r),d&&s.render(u,a),s.render(e,a)}u.geometry.dispose(),u.material.dispose(),s.toneMapping=h,s.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ur||e.mapping===dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Po());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new zt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let s=this._cubeSize;pa(t,0,0,3*s,2*s),i.setRenderTarget(t),i.render(n,En)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),n=Ro[(r-1)%Ro.length];this._blur(e,r-1,r,a,n)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,o){let s=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new zt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Li-1),g=a/m,v=isFinite(a)?1+Math.floor(h*g):Li;v>Li&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Li}`);let f=[],p=0;for(let w=0;w<Li;++w){let L=w/g,ee=Math.exp(-L*L/2);f.push(ee),w===0?p+=ee:w<v&&(p+=2*ee)}for(let w=0;w<f.length;w++)f[w]=f[w]/p;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=n==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-i;let y=this._sizeLods[r],R=3*y*(r>E-rr?r-E+rr:0),D=4*(this._cubeSize-y);pa(t,R,D,3*y,2*y),s.setRenderTarget(t),s.render(c,En)}};function Qp(e){let t=[],i=[],r=[],a=e,n=e-rr+1+Ao.length;for(let o=0;o<n;o++){let s=Math.pow(2,a);i.push(s);let l=1/s;o>e-rr?l=Ao[o-e+rr-1]:o===0&&(l=0),r.push(l);let h=1/(s-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,v=3,f=2,p=1,E=new Float32Array(v*g*m),y=new Float32Array(f*g*m),R=new Float32Array(p*g*m);for(let w=0;w<m;w++){let L=w%3*2/3-1,ee=w>2?0:-1,ie=[L,ee,0,L+2/3,ee,0,L+2/3,ee+1,0,L,ee,0,L+2/3,ee+1,0,L,ee+1,0];E.set(ie,v*g*w),y.set(d,f*g*w);let x=[w,w,w,w,w,w];R.set(x,p*g*w)}let D=new Pt;D.setAttribute("position",new Wt(E,v)),D.setAttribute("uv",new Wt(y,f)),D.setAttribute("faceIndex",new Wt(R,p)),t.push(D),a>rr&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Lo(e,t,i){let r=new Di(e,t,i);return r.texture.mapping=La,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function pa(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function $p(e,t,i){let r=new Float32Array(Li),a=new U(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:es(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Po(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:es(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Uo(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:es(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function es(){return`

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
	`}function ef(e){let t=new WeakMap,i=null;function r(s){if(s&&s.isTexture){let l=s.mapping,h=l===Fn||l===zn,c=l===ur||l===dr;if(h||c)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let u=t.get(s);return i===null&&(i=new Co(e)),u=h?i.fromEquirectangular(s,u):i.fromCubemap(s,u),t.set(s,u),u.texture}else{if(t.has(s))return t.get(s).texture;{let u=s.image;if(h&&u&&u.height>0||c&&u&&a(u)){i===null&&(i=new Co(e));let d=h?i.fromEquirectangular(s):i.fromCubemap(s);return t.set(s,d),s.addEventListener("dispose",n),d.texture}else return null}}}return s}function a(s){let l=0,h=6;for(let c=0;c<h;c++)s[c]!==void 0&&l++;return l===h}function n(s){let l=s.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:o}}function tf(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){let a=i(r);return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function rf(e,t,i,r){let a={},n=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let f=0,p=v.length;f<p;f++)t.remove(v[f])}d.removeEventListener("dispose",o),delete a[d.id];let m=n.get(d);m&&(t.remove(m),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function s(u,d){return a[d.id]===!0||(d.addEventListener("dispose",o),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let f=0,p=v.length;f<p;f++)t.update(v[f],e.ARRAY_BUFFER)}}function h(u){let d=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let E=m.array;v=m.version;for(let y=0,R=E.length;y<R;y+=3){let D=E[y+0],w=E[y+1],L=E[y+2];d.push(D,w,w,L,L,D)}}else if(g!==void 0){let E=g.array;v=g.version;for(let y=0,R=E.length/3-1;y<R;y+=3){let D=y+0,w=y+1,L=y+2;d.push(D,w,w,L,L,D)}}else return;let f=new(Sl(d)?Dl:Il)(d,1);f.version=v;let p=n.get(u);p&&t.remove(p),n.set(u,f)}function c(u){let d=n.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return n.get(u)}return{get:s,update:l,getWireframeAttribute:c}}function af(e,t,i,r){let a=r.isWebGL2,n;function o(m){n=m}let s,l;function h(m){s=m.type,l=m.bytesPerElement}function c(m,g){e.drawElements(n,g,s,m*l),i.update(g,n,1)}function u(m,g,v){if(v===0)return;let f,p;if(a)f=e,p="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](n,g,s,m*l,v),i.update(g,n,v)}function d(m,g,v){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<v;p++)this.render(m[p]/l,g[p]);else{f.multiDrawElementsWEBGL(n,g,0,s,m,0,v);let p=0;for(let E=0;E<v;E++)p+=g[E];i.update(p,n,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function nf(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=s*(n/3);break;case e.LINES:i.lines+=s*(n/2);break;case e.LINE_STRIP:i.lines+=s*(n-1);break;case e.LINE_LOOP:i.lines+=s*n;break;case e.POINTS:i.points+=s*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function sf(e,t){return e[0]-t[0]}function of(e,t){return Math.abs(t[1])-Math.abs(e[1])}function lf(e,t,i){let r={},a=new Float32Array(8),n=new WeakMap,o=new ct,s=[];for(let h=0;h<8;h++)s[h]=[h,0];function l(h,c,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0,v=n.get(c);if(v===void 0||v.count!==g){let E=function(){se.dispose(),n.delete(c),c.removeEventListener("dispose",E)};v!==void 0&&v.texture.dispose();let y=c.morphAttributes.position!==void 0,R=c.morphAttributes.normal!==void 0,D=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],L=c.morphAttributes.normal||[],ee=c.morphAttributes.color||[],ie=0;y===!0&&(ie=1),R===!0&&(ie=2),D===!0&&(ie=3);let x=c.attributes.position.count*ie,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let G=new Float32Array(x*b*4*g),se=new Al(G,x,b,g);se.type=ei,se.needsUpdate=!0;let C=ie*4;for(let k=0;k<g;k++){let V=w[k],ne=L[k],te=ee[k],K=x*b*4*k;for(let ae=0;ae<V.count;ae++){let ce=ae*C;y===!0&&(o.fromBufferAttribute(V,ae),G[K+ce+0]=o.x,G[K+ce+1]=o.y,G[K+ce+2]=o.z,G[K+ce+3]=0),R===!0&&(o.fromBufferAttribute(ne,ae),G[K+ce+4]=o.x,G[K+ce+5]=o.y,G[K+ce+6]=o.z,G[K+ce+7]=0),D===!0&&(o.fromBufferAttribute(te,ae),G[K+ce+8]=o.x,G[K+ce+9]=o.y,G[K+ce+10]=o.z,G[K+ce+11]=te.itemSize===4?o.w:1)}}v={count:g,texture:se,size:new _e(x,b)},n.set(c,v),c.addEventListener("dispose",E)}let f=0;for(let E=0;E<d.length;E++)f+=d[E];let p=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(e,"morphTargetBaseInfluence",p),u.getUniforms().setValue(e,"morphTargetInfluences",d),u.getUniforms().setValue(e,"morphTargetsTexture",v.texture,i),u.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,g=r[c.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];r[c.id]=g}for(let y=0;y<m;y++){let R=g[y];R[0]=y,R[1]=d[y]}g.sort(of);for(let y=0;y<8;y++)y<m&&g[y][1]?(s[y][0]=g[y][0],s[y][1]=g[y][1]):(s[y][0]=Number.MAX_SAFE_INTEGER,s[y][1]=0);s.sort(sf);let v=c.morphAttributes.position,f=c.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let R=s[y],D=R[0],w=R[1];D!==Number.MAX_SAFE_INTEGER&&w?(v&&c.getAttribute("morphTarget"+y)!==v[D]&&c.setAttribute("morphTarget"+y,v[D]),f&&c.getAttribute("morphNormal"+y)!==f[D]&&c.setAttribute("morphNormal"+y,f[D]),a[y]=w,p+=w):(v&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),f&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),a[y]=0)}let E=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",E),u.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function hf(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function o(){a=new WeakMap}function s(l){let h=l.target;h.removeEventListener("dispose",s),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:o}}var kl=class extends Xt{constructor(e,t,i,r,a,n,o,s,l,h){if(h=h!==void 0?h:Ni,h!==Ni&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ni&&(i=di),i===void 0&&h===pr&&(i=Ui),super(null,r,a,n,o,s,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_t,this.minFilter=s!==void 0?s:_t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wl=new Xt,Xl=new kl(1,1);Xl.compareFunction=xl;var jl=new Al,ql=new jc,Yl=new Bl,No=[],Io=[],Do=new Float32Array(16),Oo=new Float32Array(9),Fo=new Float32Array(4);function Mr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=No[a];if(n===void 0&&(n=new Float32Array(a),No[a]=n),t!==0){r.toArray(n,0);for(let o=1,s=0;o!==t;++o)s+=i,e[o].toArray(n,s)}return n}function nt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function st(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Da(e,t){let i=Io[t];i===void 0&&(i=new Int32Array(t),Io[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function cf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function uf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(nt(i,t))return;e.uniform2fv(this.addr,t),st(i,t)}}function df(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(nt(i,t))return;e.uniform3fv(this.addr,t),st(i,t)}}function pf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(nt(i,t))return;e.uniform4fv(this.addr,t),st(i,t)}}function ff(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(nt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),st(i,t)}else{if(nt(i,r))return;Fo.set(r),e.uniformMatrix2fv(this.addr,!1,Fo),st(i,r)}}function mf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(nt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),st(i,t)}else{if(nt(i,r))return;Oo.set(r),e.uniformMatrix3fv(this.addr,!1,Oo),st(i,r)}}function gf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(nt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),st(i,t)}else{if(nt(i,r))return;Do.set(r),e.uniformMatrix4fv(this.addr,!1,Do),st(i,r)}}function _f(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function vf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(nt(i,t))return;e.uniform2iv(this.addr,t),st(i,t)}}function xf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(nt(i,t))return;e.uniform3iv(this.addr,t),st(i,t)}}function Mf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(nt(i,t))return;e.uniform4iv(this.addr,t),st(i,t)}}function yf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Sf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(nt(i,t))return;e.uniform2uiv(this.addr,t),st(i,t)}}function Ef(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(nt(i,t))return;e.uniform3uiv(this.addr,t),st(i,t)}}function Tf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(nt(i,t))return;e.uniform4uiv(this.addr,t),st(i,t)}}function bf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n=this.type===e.SAMPLER_2D_SHADOW?Xl:Wl;i.setTexture2D(t||n,a)}function Af(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ql,a)}function wf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Yl,a)}function Rf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||jl,a)}function Cf(e){switch(e){case 5126:return cf;case 35664:return uf;case 35665:return df;case 35666:return pf;case 35674:return ff;case 35675:return mf;case 35676:return gf;case 5124:case 35670:return _f;case 35667:case 35671:return vf;case 35668:case 35672:return xf;case 35669:case 35673:return Mf;case 5125:return yf;case 36294:return Sf;case 36295:return Ef;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return wf;case 36289:case 36303:case 36311:case 36292:return Rf}}function Lf(e,t){e.uniform1fv(this.addr,t)}function Pf(e,t){let i=Mr(t,this.size,2);e.uniform2fv(this.addr,i)}function Uf(e,t){let i=Mr(t,this.size,3);e.uniform3fv(this.addr,i)}function Nf(e,t){let i=Mr(t,this.size,4);e.uniform4fv(this.addr,i)}function If(e,t){let i=Mr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Df(e,t){let i=Mr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Of(e,t){let i=Mr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Ff(e,t){e.uniform1iv(this.addr,t)}function zf(e,t){e.uniform2iv(this.addr,t)}function Bf(e,t){e.uniform3iv(this.addr,t)}function Vf(e,t){e.uniform4iv(this.addr,t)}function Hf(e,t){e.uniform1uiv(this.addr,t)}function Gf(e,t){e.uniform2uiv(this.addr,t)}function kf(e,t){e.uniform3uiv(this.addr,t)}function Wf(e,t){e.uniform4uiv(this.addr,t)}function Xf(e,t,i){let r=this.cache,a=t.length,n=Da(i,a);nt(r,n)||(e.uniform1iv(this.addr,n),st(r,n));for(let o=0;o!==a;++o)i.setTexture2D(t[o]||Wl,n[o])}function jf(e,t,i){let r=this.cache,a=t.length,n=Da(i,a);nt(r,n)||(e.uniform1iv(this.addr,n),st(r,n));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||ql,n[o])}function qf(e,t,i){let r=this.cache,a=t.length,n=Da(i,a);nt(r,n)||(e.uniform1iv(this.addr,n),st(r,n));for(let o=0;o!==a;++o)i.setTextureCube(t[o]||Yl,n[o])}function Yf(e,t,i){let r=this.cache,a=t.length,n=Da(i,a);nt(r,n)||(e.uniform1iv(this.addr,n),st(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||jl,n[o])}function Jf(e){switch(e){case 5126:return Lf;case 35664:return Pf;case 35665:return Uf;case 35666:return Nf;case 35674:return If;case 35675:return Df;case 35676:return Of;case 5124:case 35670:return Ff;case 35667:case 35671:return zf;case 35668:case 35672:return Bf;case 35669:case 35673:return Vf;case 5125:return Hf;case 36294:return Gf;case 36295:return kf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return qf;case 36289:case 36303:case 36311:case 36292:return Yf}}var Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cf(t.type)}},Zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jf(t.type)}},Qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},wn=/(\w+)(\])?(\[|\.)?/g;function zo(e,t){e.seq.push(t),e.map[t.id]=t}function $f(e,t,i){let r=e.name,a=r.length;for(wn.lastIndex=0;;){let n=wn.exec(r),o=wn.lastIndex,s=n[1],l=n[2]==="]",h=n[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===a){zo(i,h===void 0?new Kf(s,e,t):new Zf(s,e,t));break}else{let c=i.map[s];c===void 0&&(c=new Qf(s),zo(i,c)),i=c}}}var ya=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);$f(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let o=t[a],s=i[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Bo(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var em=37297,tm=0;function im(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let o=a;o<n;o++){let s=o+1;r.push(`${s===t?">":" "} ${s}: ${i[o]}`)}return r.join(`
`)}function rm(e){let t=je.getPrimaries(je.workingColorSpace),i=je.getPrimaries(e),r;switch(t===i?r="":t===wa&&i===Aa?r="LinearDisplayP3ToLinearSRGB":t===Aa&&i===wa&&(r="LinearSRGBToLinearDisplayP3"),e){case ii:case Pa:return[r,"LinearTransferOETF"];case ht:case Qn:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function Vo(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+im(e.getShaderSource(t),o)}else return a}function am(e,t){let i=rm(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function nm(e,t){let i;switch(t){case gc:i="Linear";break;case _c:i="Reinhard";break;case vc:i="OptimizedCineon";break;case xc:i="ACESFilmic";break;case yc:i="AgX";break;case Mc:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function sm(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.alphaToCoverage||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ar).join(`
`)}function om(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function lm(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function hm(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),o=n.name,s=1;n.type===e.FLOAT_MAT2&&(s=2),n.type===e.FLOAT_MAT3&&(s=3),n.type===e.FLOAT_MAT4&&(s=4),i[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:s}}return i}function ar(e){return e!==""}function Ho(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Go(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xn(e){return e.replace(cm,dm)}var um=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dm(e,t){let i=De[t];if(i===void 0){let r=um.get(t);if(r!==void 0)i=De[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Xn(i)}var pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ko(e){return e.replace(pm,fm)}function fm(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Wo(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	`;return e.isWebGL2&&(t+=`precision ${e.precision} sampler3D;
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
		`),e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mm(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Jn?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===$t&&(t="SHADOWMAP_TYPE_VSM"),t}function gm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ur:case dr:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _m(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===dr&&(t="ENVMAP_MODE_REFRACTION"),t}function vm(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Kn:t="ENVMAP_BLENDING_MULTIPLY";break;case fc:t="ENVMAP_BLENDING_MIX";break;case mc:t="ENVMAP_BLENDING_ADD";break}return t}function xm(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Mm(e,t,i,r){let a=e.getContext(),n=i.defines,o=i.vertexShader,s=i.fragmentShader,l=mm(i),h=gm(i),c=_m(i),u=vm(i),d=xm(i),m=i.isWebGL2?"":sm(i),g=om(i),v=lm(n),f=a.createProgram(),p,E,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ar).join(`
`),p.length>0&&(p+=`
`),E=[m,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ar).join(`
`),E.length>0&&(E+=`
`)):(p=[Wo(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),E=[m,Wo(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fi?"#define TONE_MAPPING":"",i.toneMapping!==fi?De.tonemapping_pars_fragment:"",i.toneMapping!==fi?nm("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,am("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ar).join(`
`)),o=Xn(o),o=Ho(o,i),o=Go(o,i),s=Xn(s),s=Ho(s,i),s=Go(s,i),o=ko(o),s=ko(s),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,E=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===no?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===no?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let R=y+p+o,D=y+E+s,w=Bo(a,a.VERTEX_SHADER,R),L=Bo(a,a.FRAGMENT_SHADER,D);a.attachShader(f,w),a.attachShader(f,L),i.index0AttributeName!==void 0?a.bindAttribLocation(f,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function ee(G){if(e.debug.checkShaderErrors){let se=a.getProgramInfoLog(f).trim(),C=a.getShaderInfoLog(w).trim(),k=a.getShaderInfoLog(L).trim(),V=!0,ne=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,w,L);else{let te=Vo(a,w,"vertex"),K=Vo(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+se+`
`+te+`
`+K)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(C===""||k==="")&&(ne=!1);ne&&(G.diagnostics={runnable:V,programLog:se,vertexShader:{log:C,prefix:p},fragmentShader:{log:k,prefix:E}})}a.deleteShader(w),a.deleteShader(L),ie=new ya(a,f),x=hm(a,f)}let ie;this.getUniforms=function(){return ie===void 0&&ee(this),ie};let x;this.getAttributes=function(){return x===void 0&&ee(this),x};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(f,em)),b},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=tm++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=L,this}var ym=0,Sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Em(e),t.set(e,i)),i}},Em=class{constructor(e){this.id=ym++,this.code=e,this.usedTimes=0}};function Tm(e,t,i,r,a,n,o){let s=new Pl,l=new Sm,h=new Set,c=[],u=a.isWebGL2,d=a.logarithmicDepthBuffer,m=a.vertexTextures,g=a.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return h.add(x),x===0?"uv":`uv${x}`}function p(x,b,G,se,C){let k=se.fog,V=C.geometry,ne=x.isMeshStandardMaterial?se.environment:null,te=(x.isMeshStandardMaterial?i:t).get(x.envMap||ne),K=te&&te.mapping===La?te.image.height:null,ae=v[x.type];x.precision!==null&&(g=a.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=ce!==void 0?ce.length:0,X=0;V.morphAttributes.position!==void 0&&(X=1),V.morphAttributes.normal!==void 0&&(X=2),V.morphAttributes.color!==void 0&&(X=3);let oe,ge,Ee,I;if(ae){let Ke=Gt[ae];oe=Ke.vertexShader,ge=Ke.fragmentShader}else oe=x.vertexShader,ge=x.fragmentShader,l.update(x),Ee=l.getVertexShaderID(x),I=l.getFragmentShaderID(x);let q=e.getRenderTarget(),j=C.isInstancedMesh===!0,Z=C.isBatchedMesh===!0,M=!!x.map,F=!!x.matcap,N=!!te,O=!!x.aoMap,B=!!x.lightMap,le=!!x.bumpMap,ue=!!x.normalMap,re=!!x.displacementMap,S=!!x.emissiveMap,_=!!x.metalnessMap,P=!!x.roughnessMap,H=x.anisotropy>0,W=x.clearcoat>0,$=x.iridescence>0,me=x.sheen>0,pe=x.transmission>0,ye=H&&!!x.anisotropyMap,Se=W&&!!x.clearcoatMap,Ae=W&&!!x.clearcoatNormalMap,he=W&&!!x.clearcoatRoughnessMap,Xe=$&&!!x.iridescenceMap,Ue=$&&!!x.iridescenceThicknessMap,Ie=me&&!!x.sheenColorMap,Te=me&&!!x.sheenRoughnessMap,be=!!x.specularMap,He=!!x.specularColorMap,qe=!!x.specularIntensityMap,Oe=pe&&!!x.transmissionMap,$e=pe&&!!x.thicknessMap,Ye=!!x.gradientMap,A=!!x.alphaMap,fe=x.alphaTest>0,de=!!x.alphaHash,Le=!!x.extensions,Re=fi;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Re=e.toneMapping);let We={isWebGL2:u,shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:ge,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:I,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Z,instancing:j,instancingColor:j&&C.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:q===null?e.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ii,alphaToCoverage:!!x.alphaToCoverage,map:M,matcap:F,envMap:N,envMapMode:N&&te.mapping,envMapCubeUVHeight:K,aoMap:O,lightMap:B,bumpMap:le,normalMap:ue,displacementMap:m&&re,emissiveMap:S,normalMapObjectSpace:ue&&x.normalMapType===Uc,normalMapTangentSpace:ue&&x.normalMapType===vl,metalnessMap:_,roughnessMap:P,anisotropy:H,anisotropyMap:ye,clearcoat:W,clearcoatMap:Se,clearcoatNormalMap:Ae,clearcoatRoughnessMap:he,iridescence:$,iridescenceMap:Xe,iridescenceThicknessMap:Ue,sheen:me,sheenColorMap:Ie,sheenRoughnessMap:Te,specularMap:be,specularColorMap:He,specularIntensityMap:qe,transmission:pe,transmissionMap:Oe,thicknessMap:$e,gradientMap:Ye,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:A,alphaTest:fe,alphaHash:de,combine:x.combine,mapUv:M&&f(x.map.channel),aoMapUv:O&&f(x.aoMap.channel),lightMapUv:B&&f(x.lightMap.channel),bumpMapUv:le&&f(x.bumpMap.channel),normalMapUv:ue&&f(x.normalMap.channel),displacementMapUv:re&&f(x.displacementMap.channel),emissiveMapUv:S&&f(x.emissiveMap.channel),metalnessMapUv:_&&f(x.metalnessMap.channel),roughnessMapUv:P&&f(x.roughnessMap.channel),anisotropyMapUv:ye&&f(x.anisotropyMap.channel),clearcoatMapUv:Se&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Te&&f(x.sheenRoughnessMap.channel),specularMapUv:be&&f(x.specularMap.channel),specularColorMapUv:He&&f(x.specularColorMap.channel),specularIntensityMapUv:qe&&f(x.specularIntensityMap.channel),transmissionMapUv:Oe&&f(x.transmissionMap.channel),thicknessMapUv:$e&&f(x.thicknessMap.channel),alphaMapUv:A&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||H),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(M||A),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:C.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:X,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&G.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,useLegacyLights:e._useLegacyLights,decodeVideoTexture:M&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===Mt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:Le&&x.extensions.derivatives===!0,extensionFragDepth:Le&&x.extensions.fragDepth===!0,extensionDrawBuffers:Le&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:Le&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Le&&x.extensions.multiDraw===!0&&r.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=h.has(1),We.vertexUv2s=h.has(2),We.vertexUv3s=h.has(3),h.clear(),We}function E(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let G in x.defines)b.push(G),b.push(x.defines[G]);return x.isRawShaderMaterial===!1&&(y(b,x),R(b,x),b.push(e.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function R(x,b){s.disableAll(),b.isWebGL2&&s.enable(0),b.supportsVertexTextures&&s.enable(1),b.instancing&&s.enable(2),b.instancingColor&&s.enable(3),b.matcap&&s.enable(4),b.envMap&&s.enable(5),b.normalMapObjectSpace&&s.enable(6),b.normalMapTangentSpace&&s.enable(7),b.clearcoat&&s.enable(8),b.iridescence&&s.enable(9),b.alphaTest&&s.enable(10),b.vertexColors&&s.enable(11),b.vertexAlphas&&s.enable(12),b.vertexUv1s&&s.enable(13),b.vertexUv2s&&s.enable(14),b.vertexUv3s&&s.enable(15),b.vertexTangents&&s.enable(16),b.anisotropy&&s.enable(17),b.alphaHash&&s.enable(18),b.batching&&s.enable(19),x.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.skinning&&s.enable(4),b.morphTargets&&s.enable(5),b.morphNormals&&s.enable(6),b.morphColors&&s.enable(7),b.premultipliedAlpha&&s.enable(8),b.shadowMapEnabled&&s.enable(9),b.useLegacyLights&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.alphaToCoverage&&s.enable(20),x.push(s.mask)}function D(x){let b=v[x.type],G;if(b){let se=Gt[b];G=nu.clone(se.uniforms)}else G=x.uniforms;return G}function w(x,b){let G;for(let se=0,C=c.length;se<C;se++){let k=c[se];if(k.cacheKey===b){G=k,++G.usedTimes;break}}return G===void 0&&(G=new Mm(e,b,x,n),c.push(G)),G}function L(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),x.destroy()}}function ee(x){l.remove(x)}function ie(){l.dispose()}return{getParameters:p,getProgramCacheKey:E,getUniforms:D,acquireProgram:w,releaseProgram:L,releaseShaderCache:ee,programs:c,dispose:ie}}function bm(){let e=new WeakMap;function t(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function i(n){e.delete(n)}function r(n,o,s){e.get(n)[o]=s}function a(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:a}}function Am(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Xo(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function jo(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function o(u,d,m,g,v,f){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=f),t++,p}function s(u,d,m,g,v,f){let p=o(u,d,m,g,v,f);m.transmission>0?r.push(p):m.transparent===!0?a.push(p):i.push(p)}function l(u,d,m,g,v,f){let p=o(u,d,m,g,v,f);m.transmission>0?r.unshift(p):m.transparent===!0?a.unshift(p):i.unshift(p)}function h(u,d){i.length>1&&i.sort(u||Am),r.length>1&&r.sort(d||Xo),a.length>1&&a.sort(d||Xo)}function c(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:s,unshift:l,finish:c,sort:h}}function wm(){let e=new WeakMap;function t(r,a){let n=e.get(r),o;return n===void 0?(o=new jo,e.set(r,[o])):a>=n.length?(o=new jo,n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Rm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new U,color:new Pe};break;case"SpotLight":i={position:new U,direction:new U,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":i={color:new Pe,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=i,i}}}function Cm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Lm=0;function Pm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Um(e,t){let i=new Rm,r=Cm(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new U);let n=new U,o=new Qe,s=new Qe;function l(c,u){let d=0,m=0,g=0;for(let G=0;G<9;G++)a.probe[G].set(0,0,0);let v=0,f=0,p=0,E=0,y=0,R=0,D=0,w=0,L=0,ee=0,ie=0;c.sort(Pm);let x=u===!0?Math.PI:1;for(let G=0,se=c.length;G<se;G++){let C=c[G],k=C.color,V=C.intensity,ne=C.distance,te=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=k.r*V*x,m+=k.g*V*x,g+=k.b*V*x;else if(C.isLightProbe){for(let K=0;K<9;K++)a.probe[K].addScaledVector(C.sh.coefficients[K],V);ie++}else if(C.isDirectionalLight){let K=i.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*x),C.castShadow){let ae=C.shadow,ce=r.get(C);ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,a.directionalShadow[v]=ce,a.directionalShadowMap[v]=te,a.directionalShadowMatrix[v]=C.shadow.matrix,R++}a.directional[v]=K,v++}else if(C.isSpotLight){let K=i.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(k).multiplyScalar(V*x),K.distance=ne,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,a.spot[p]=K;let ae=C.shadow;if(C.map&&(a.spotLightMap[L]=C.map,L++,ae.updateMatrices(C),C.castShadow&&ee++),a.spotLightMatrix[p]=ae.matrix,C.castShadow){let ce=r.get(C);ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,a.spotShadow[p]=ce,a.spotShadowMap[p]=te,w++}p++}else if(C.isRectAreaLight){let K=i.get(C);K.color.copy(k).multiplyScalar(V),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),a.rectArea[E]=K,E++}else if(C.isPointLight){let K=i.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*x),K.distance=C.distance,K.decay=C.decay,C.castShadow){let ae=C.shadow,ce=r.get(C);ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,ce.shadowCameraNear=ae.camera.near,ce.shadowCameraFar=ae.camera.far,a.pointShadow[f]=ce,a.pointShadowMap[f]=te,a.pointShadowMatrix[f]=C.shadow.matrix,D++}a.point[f]=K,f++}else if(C.isHemisphereLight){let K=i.get(C);K.skyColor.copy(C.color).multiplyScalar(V*x),K.groundColor.copy(C.groundColor).multiplyScalar(V*x),a.hemi[y]=K,y++}}E>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ve.LTC_FLOAT_1,a.rectAreaLTC2=ve.LTC_FLOAT_2):(a.rectAreaLTC1=ve.LTC_HALF_1,a.rectAreaLTC2=ve.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ve.LTC_FLOAT_1,a.rectAreaLTC2=ve.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=ve.LTC_HALF_1,a.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=m,a.ambient[2]=g;let b=a.hash;(b.directionalLength!==v||b.pointLength!==f||b.spotLength!==p||b.rectAreaLength!==E||b.hemiLength!==y||b.numDirectionalShadows!==R||b.numPointShadows!==D||b.numSpotShadows!==w||b.numSpotMaps!==L||b.numLightProbes!==ie)&&(a.directional.length=v,a.spot.length=p,a.rectArea.length=E,a.point.length=f,a.hemi.length=y,a.directionalShadow.length=R,a.directionalShadowMap.length=R,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=w,a.spotShadowMap.length=w,a.directionalShadowMatrix.length=R,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=w+L-ee,a.spotLightMap.length=L,a.numSpotLightShadowsWithMaps=ee,a.numLightProbes=ie,b.directionalLength=v,b.pointLength=f,b.spotLength=p,b.rectAreaLength=E,b.hemiLength=y,b.numDirectionalShadows=R,b.numPointShadows=D,b.numSpotShadows=w,b.numSpotMaps=L,b.numLightProbes=ie,a.version=Lm++)}function h(c,u){let d=0,m=0,g=0,v=0,f=0,p=u.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let R=c[E];if(R.isDirectionalLight){let D=a.directional[d];D.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(n),D.direction.transformDirection(p),d++}else if(R.isSpotLight){let D=a.spot[g];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(n),D.direction.transformDirection(p),g++}else if(R.isRectAreaLight){let D=a.rectArea[v];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(p),s.identity(),o.copy(R.matrixWorld),o.premultiply(p),s.extractRotation(o),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(s),D.halfHeight.applyMatrix4(s),v++}else if(R.isPointLight){let D=a.point[m];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(p),m++}else if(R.isHemisphereLight){let D=a.hemi[f];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(p),f++}}}return{setup:l,setupView:h,state:a}}function qo(e,t){let i=new Um(e,t),r=[],a=[];function n(){r.length=0,a.length=0}function o(c){r.push(c)}function s(c){a.push(c)}function l(c){i.setup(r,c)}function h(c){i.setupView(r,c)}return{init:n,state:{lightsArray:r,shadowsArray:a,lights:i},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:s}}function Nm(e,t){let i=new WeakMap;function r(n,o=0){let s=i.get(n),l;return s===void 0?(l=new qo(e,t),i.set(n,[l])):o>=s.length?(l=new qo(e,t),s.push(l)):l=s[o],l}function a(){i=new WeakMap}return{get:r,dispose:a}}var Im=class extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dm=class extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`;function zm(e,t,i){let r=new Na,a=new _e,n=new _e,o=new ct,s=new Im({depthPacking:Pc}),l=new Dm,h={},c=i.maxTextureSize,u={[gi]:Mt,[Mt]:gi,[kt]:kt},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Om,fragmentShader:Fm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let p=this.type;this.render=function(w,L,ee){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let ie=e.getRenderTarget(),x=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),G=e.state;G.setBlending(pi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let se=p!==$t&&this.type===$t,C=p===$t&&this.type!==$t;for(let k=0,V=w.length;k<V;k++){let ne=w[k],te=ne.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;a.copy(te.mapSize);let K=te.getFrameExtents();if(a.multiply(K),n.copy(te.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/K.x),a.x=n.x*K.x,te.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/K.y),a.y=n.y*K.y,te.mapSize.y=n.y)),te.map===null||se===!0||C===!0){let ce=this.type!==$t?{minFilter:_t,magFilter:_t}:{};te.map!==null&&te.map.dispose(),te.map=new Di(a.x,a.y,ce),te.map.texture.name=ne.name+".shadowMap",te.camera.updateProjectionMatrix()}e.setRenderTarget(te.map),e.clear();let ae=te.getViewportCount();for(let ce=0;ce<ae;ce++){let Me=te.getViewport(ce);o.set(n.x*Me.x,n.y*Me.y,n.x*Me.z,n.y*Me.w),G.viewport(o),te.updateMatrices(ne,ce),r=te.getFrustum(),R(L,ee,te.camera,ne,this.type)}te.isPointLightShadow!==!0&&this.type===$t&&E(te,ee),te.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(ie,x,b)};function E(w,L){let ee=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Di(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(L,null,ee,d,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(L,null,ee,m,v,null)}function y(w,L,ee,ie){let x=null,b=ee.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)x=b;else if(x=ee.isPointLight===!0?l:s,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let G=x.uuid,se=L.uuid,C=h[G];C===void 0&&(C={},h[G]=C);let k=C[se];k===void 0&&(k=x.clone(),C[se]=k,L.addEventListener("dispose",D)),x=k}if(x.visible=L.visible,x.wireframe=L.wireframe,ie===$t?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:u[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,ee.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let G=e.properties.get(x);G.light=ee}return x}function R(w,L,ee,ie,x){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===$t)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld);let G=t.update(w),se=w.material;if(Array.isArray(se)){let C=G.groups;for(let k=0,V=C.length;k<V;k++){let ne=C[k],te=se[ne.materialIndex];if(te&&te.visible){let K=y(w,te,ie,x);w.onBeforeShadow(e,w,L,ee,G,K,ne),e.renderBufferDirect(ee,null,G,K,w,ne),w.onAfterShadow(e,w,L,ee,G,K,ne)}}}else if(se.visible){let C=y(w,se,ie,x);w.onBeforeShadow(e,w,L,ee,G,C,null),e.renderBufferDirect(ee,null,G,C,w,null),w.onAfterShadow(e,w,L,ee,G,C,null)}}let b=w.children;for(let G=0,se=b.length;G<se;G++)R(b[G],L,ee,ie,x)}function D(w){w.target.removeEventListener("dispose",D);for(let L in h){let ee=h[L],ie=w.target.uuid;ie in ee&&(ee[ie].dispose(),delete ee[ie])}}}function Bm(e,t,i){let r=i.isWebGL2;function a(){let A=!1,fe=new ct,de=null,Le=new ct(0,0,0,0);return{setMask:function(Re){de!==Re&&!A&&(e.colorMask(Re,Re,Re,Re),de=Re)},setLocked:function(Re){A=Re},setClear:function(Re,We,Ke,ot,At){At===!0&&(Re*=ot,We*=ot,Ke*=ot),fe.set(Re,We,Ke,ot),Le.equals(fe)===!1&&(e.clearColor(Re,We,Ke,ot),Le.copy(fe))},reset:function(){A=!1,de=null,Le.set(-1,0,0,0)}}}function n(){let A=!1,fe=null,de=null,Le=null;return{setTest:function(Re){Re?j(e.DEPTH_TEST):Z(e.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!A&&(e.depthMask(Re),fe=Re)},setFunc:function(Re){if(de!==Re){switch(Re){case oc:e.depthFunc(e.NEVER);break;case lc:e.depthFunc(e.ALWAYS);break;case hc:e.depthFunc(e.LESS);break;case Sa:e.depthFunc(e.LEQUAL);break;case cc:e.depthFunc(e.EQUAL);break;case uc:e.depthFunc(e.GEQUAL);break;case dc:e.depthFunc(e.GREATER);break;case pc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=Re}},setLocked:function(Re){A=Re},setClear:function(Re){Le!==Re&&(e.clearDepth(Re),Le=Re)},reset:function(){A=!1,fe=null,de=null,Le=null}}}function o(){let A=!1,fe=null,de=null,Le=null,Re=null,We=null,Ke=null,ot=null,At=null;return{setTest:function(ke){A||(ke?j(e.STENCIL_TEST):Z(e.STENCIL_TEST))},setMask:function(ke){fe!==ke&&!A&&(e.stencilMask(ke),fe=ke)},setFunc:function(ke,Vt,Ht){(de!==ke||Le!==Vt||Re!==Ht)&&(e.stencilFunc(ke,Vt,Ht),de=ke,Le=Vt,Re=Ht)},setOp:function(ke,Vt,Ht){(We!==ke||Ke!==Vt||ot!==Ht)&&(e.stencilOp(ke,Vt,Ht),We=ke,Ke=Vt,ot=Ht)},setLocked:function(ke){A=ke},setClear:function(ke){At!==ke&&(e.clearStencil(ke),At=ke)},reset:function(){A=!1,fe=null,de=null,Le=null,Re=null,We=null,Ke=null,ot=null,At=null}}}let s=new a,l=new n,h=new o,c=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,v=[],f=null,p=!1,E=null,y=null,R=null,D=null,w=null,L=null,ee=null,ie=new Pe(0,0,0),x=0,b=!1,G=null,se=null,C=null,k=null,V=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,K=0,ae=e.getParameter(e.VERSION);ae.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ae)[1]),te=K>=1):ae.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),te=K>=2);let ce=null,Me={},X=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),ge=new ct().fromArray(X),Ee=new ct().fromArray(oe);function I(A,fe,de,Le){let Re=new Uint8Array(4),We=e.createTexture();e.bindTexture(A,We),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ke=0;Ke<de;Ke++)r&&(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)?e.texImage3D(fe,0,e.RGBA,1,1,Le,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(fe+Ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return We}let q={};q[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(q[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),l.setClear(1),h.setClear(0),j(e.DEPTH_TEST),l.setFunc(Sa),re(!1),S(Ss),j(e.CULL_FACE),le(pi);function j(A){d[A]!==!0&&(e.enable(A),d[A]=!0)}function Z(A){d[A]!==!1&&(e.disable(A),d[A]=!1)}function M(A,fe){return m[A]!==fe?(e.bindFramebuffer(A,fe),m[A]=fe,r&&(A===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=fe),A===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=fe)),!0):!1}function F(A,fe){let de=v,Le=!1;if(A)if(de=g.get(fe),de===void 0&&(de=[],g.set(fe,de)),A.isWebGLMultipleRenderTargets){let Re=A.texture;if(de.length!==Re.length||de[0]!==e.COLOR_ATTACHMENT0){for(let We=0,Ke=Re.length;We<Ke;We++)de[We]=e.COLOR_ATTACHMENT0+We;de.length=Re.length,Le=!0}}else de[0]!==e.COLOR_ATTACHMENT0&&(de[0]=e.COLOR_ATTACHMENT0,Le=!0);else de[0]!==e.BACK&&(de[0]=e.BACK,Le=!0);Le&&(i.isWebGL2?e.drawBuffers(de):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(de))}function N(A){return f!==A?(e.useProgram(A),f=A,!0):!1}let O={[Ci]:e.FUNC_ADD,[jh]:e.FUNC_SUBTRACT,[qh]:e.FUNC_REVERSE_SUBTRACT};if(r)O[As]=e.MIN,O[ws]=e.MAX;else{let A=t.get("EXT_blend_minmax");A!==null&&(O[As]=A.MIN_EXT,O[ws]=A.MAX_EXT)}let B={[Yh]:e.ZERO,[Jh]:e.ONE,[Kh]:e.SRC_COLOR,[Dn]:e.SRC_ALPHA,[ic]:e.SRC_ALPHA_SATURATE,[ec]:e.DST_COLOR,[Qh]:e.DST_ALPHA,[Zh]:e.ONE_MINUS_SRC_COLOR,[On]:e.ONE_MINUS_SRC_ALPHA,[tc]:e.ONE_MINUS_DST_COLOR,[$h]:e.ONE_MINUS_DST_ALPHA,[rc]:e.CONSTANT_COLOR,[ac]:e.ONE_MINUS_CONSTANT_COLOR,[nc]:e.CONSTANT_ALPHA,[sc]:e.ONE_MINUS_CONSTANT_ALPHA};function le(A,fe,de,Le,Re,We,Ke,ot,At,ke){if(A===pi){p===!0&&(Z(e.BLEND),p=!1);return}if(p===!1&&(j(e.BLEND),p=!0),A!==Xh){if(A!==E||ke!==b){if((y!==Ci||w!==Ci)&&(e.blendEquation(e.FUNC_ADD),y=Ci,w=Ci),ke)switch(A){case or:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Es:e.blendFunc(e.ONE,e.ONE);break;case Ts:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bs:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case or:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Es:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ts:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bs:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}R=null,D=null,L=null,ee=null,ie.set(0,0,0),x=0,E=A,b=ke}return}Re=Re||fe,We=We||de,Ke=Ke||Le,(fe!==y||Re!==w)&&(e.blendEquationSeparate(O[fe],O[Re]),y=fe,w=Re),(de!==R||Le!==D||We!==L||Ke!==ee)&&(e.blendFuncSeparate(B[de],B[Le],B[We],B[Ke]),R=de,D=Le,L=We,ee=Ke),(ot.equals(ie)===!1||At!==x)&&(e.blendColor(ot.r,ot.g,ot.b,At),ie.copy(ot),x=At),E=A,b=!1}function ue(A,fe){A.side===kt?Z(e.CULL_FACE):j(e.CULL_FACE);let de=A.side===Mt;fe&&(de=!de),re(de),A.blending===or&&A.transparent===!1?le(pi):le(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),l.setFunc(A.depthFunc),l.setTest(A.depthTest),l.setMask(A.depthWrite),s.setMask(A.colorWrite);let Le=A.stencilWrite;h.setTest(Le),Le&&(h.setMask(A.stencilWriteMask),h.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),h.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),P(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):Z(e.SAMPLE_ALPHA_TO_COVERAGE)}function re(A){G!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),G=A)}function S(A){A!==kh?(j(e.CULL_FACE),A!==se&&(A===Ss?e.cullFace(e.BACK):A===Wh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Z(e.CULL_FACE),se=A}function _(A){A!==C&&(te&&e.lineWidth(A),C=A)}function P(A,fe,de){A?(j(e.POLYGON_OFFSET_FILL),(k!==fe||V!==de)&&(e.polygonOffset(fe,de),k=fe,V=de)):Z(e.POLYGON_OFFSET_FILL)}function H(A){A?j(e.SCISSOR_TEST):Z(e.SCISSOR_TEST)}function W(A){A===void 0&&(A=e.TEXTURE0+ne-1),ce!==A&&(e.activeTexture(A),ce=A)}function $(A,fe,de){de===void 0&&(ce===null?de=e.TEXTURE0+ne-1:de=ce);let Le=Me[de];Le===void 0&&(Le={type:void 0,texture:void 0},Me[de]=Le),(Le.type!==A||Le.texture!==fe)&&(ce!==de&&(e.activeTexture(de),ce=de),e.bindTexture(A,fe||q[A]),Le.type=A,Le.texture=fe)}function me(){let A=Me[ce];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function pe(){try{e.compressedTexImage2D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ye(){try{e.compressedTexImage3D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ae(){try{e.texSubImage3D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function he(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Xe(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ue(){try{e.texStorage2D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ie(){try{e.texStorage3D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Te(){try{e.texImage2D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function be(){try{e.texImage3D.apply(e,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function He(A){ge.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),ge.copy(A))}function qe(A){Ee.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),Ee.copy(A))}function Oe(A,fe){let de=u.get(fe);de===void 0&&(de=new WeakMap,u.set(fe,de));let Le=de.get(A);Le===void 0&&(Le=e.getUniformBlockIndex(fe,A.name),de.set(A,Le))}function $e(A,fe){let de=u.get(fe).get(A);c.get(fe)!==de&&(e.uniformBlockBinding(fe,de,A.__bindingPointIndex),c.set(fe,de))}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},ce=null,Me={},m={},g=new WeakMap,v=[],f=null,p=!1,E=null,y=null,R=null,D=null,w=null,L=null,ee=null,ie=new Pe(0,0,0),x=0,b=!1,G=null,se=null,C=null,k=null,V=null,ge.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),s.reset(),l.reset(),h.reset()}return{buffers:{color:s,depth:l,stencil:h},enable:j,disable:Z,bindFramebuffer:M,drawBuffers:F,useProgram:N,setBlending:le,setMaterial:ue,setFlipSided:re,setCullFace:S,setLineWidth:_,setPolygonOffset:P,setScissorTest:H,activeTexture:W,bindTexture:$,unbindTexture:me,compressedTexImage2D:pe,compressedTexImage3D:ye,texImage2D:Te,texImage3D:be,updateUBOMapping:Oe,uniformBlockBinding:$e,texStorage2D:Ue,texStorage3D:Ie,texSubImage2D:Se,texSubImage3D:Ae,compressedTexSubImage2D:he,compressedTexSubImage3D:Xe,scissor:He,viewport:qe,reset:Ye}}function Vm(e,t,i,r,a,n,o){let s=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function g(S,_){return m?new OffscreenCanvas(S,_):Ca("canvas")}function v(S,_,P,H){let W=1;if((S.width>H||S.height>H)&&(W=H/Math.max(S.width,S.height)),W<1||_===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let $=_?kn:Math.floor,me=$(W*S.width),pe=$(W*S.height);u===void 0&&(u=g(me,pe));let ye=P?g(me,pe):u;return ye.width=me,ye.height=pe,ye.getContext("2d").drawImage(S,0,0,me,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+me+"x"+pe+")."),ye}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function f(S){return so(S.width)&&so(S.height)}function p(S){return s?!1:S.wrapS!==Ot||S.wrapT!==Ot||S.minFilter!==_t&&S.minFilter!==xt}function E(S,_){return S.generateMipmaps&&_&&S.minFilter!==_t&&S.minFilter!==xt}function y(S){e.generateMipmap(S)}function R(S,_,P,H,W=!1){if(s===!1)return _;if(S!==null){if(e[S]!==void 0)return e[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let $=_;if(_===e.RED&&(P===e.FLOAT&&($=e.R32F),P===e.HALF_FLOAT&&($=e.R16F),P===e.UNSIGNED_BYTE&&($=e.R8)),_===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&($=e.R8UI),P===e.UNSIGNED_SHORT&&($=e.R16UI),P===e.UNSIGNED_INT&&($=e.R32UI),P===e.BYTE&&($=e.R8I),P===e.SHORT&&($=e.R16I),P===e.INT&&($=e.R32I)),_===e.RG&&(P===e.FLOAT&&($=e.RG32F),P===e.HALF_FLOAT&&($=e.RG16F),P===e.UNSIGNED_BYTE&&($=e.RG8)),_===e.RGBA){let me=W?ba:je.getTransfer(H);P===e.FLOAT&&($=e.RGBA32F),P===e.HALF_FLOAT&&($=e.RGBA16F),P===e.UNSIGNED_BYTE&&($=me===Je?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function D(S,_,P){return E(S,P)===!0||S.isFramebufferTexture&&S.minFilter!==_t&&S.minFilter!==xt?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function w(S){return S===_t||S===Rs||S===Ar?e.NEAREST:e.LINEAR}function L(S){let _=S.target;_.removeEventListener("dispose",L),ie(_),_.isVideoTexture&&c.delete(_)}function ee(S){let _=S.target;_.removeEventListener("dispose",ee),b(_)}function ie(S){let _=r.get(S);if(_.__webglInit===void 0)return;let P=S.source,H=d.get(P);if(H){let W=H[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&x(S),Object.keys(H).length===0&&d.delete(P)}r.remove(S)}function x(S){let _=r.get(S);e.deleteTexture(_.__webglTexture);let P=S.source,H=d.get(P);delete H[_.__cacheKey],o.memory.textures--}function b(S){let _=S.texture,P=r.get(S),H=r.get(_);if(H.__webglTexture!==void 0&&(e.deleteTexture(H.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(P.__webglFramebuffer[W]))for(let $=0;$<P.__webglFramebuffer[W].length;$++)e.deleteFramebuffer(P.__webglFramebuffer[W][$]);else e.deleteFramebuffer(P.__webglFramebuffer[W]);P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer[W])}else{if(Array.isArray(P.__webglFramebuffer))for(let W=0;W<P.__webglFramebuffer.length;W++)e.deleteFramebuffer(P.__webglFramebuffer[W]);else e.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&e.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let W=0;W<P.__webglColorRenderbuffer.length;W++)P.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(P.__webglColorRenderbuffer[W]);P.__webglDepthRenderbuffer&&e.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let W=0,$=_.length;W<$;W++){let me=r.get(_[W]);me.__webglTexture&&(e.deleteTexture(me.__webglTexture),o.memory.textures--),r.remove(_[W])}r.remove(_),r.remove(S)}let G=0;function se(){G=0}function C(){let S=G;return S>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),G+=1,S}function k(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function V(S,_){let P=r.get(S);if(S.isVideoTexture&&ue(S),S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){let H=S.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(P,S,_);return}}i.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+_)}function ne(S,_){let P=r.get(S);if(S.version>0&&P.__version!==S.version){ge(P,S,_);return}i.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+_)}function te(S,_){let P=r.get(S);if(S.version>0&&P.__version!==S.version){ge(P,S,_);return}i.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+_)}function K(S,_){let P=r.get(S);if(S.version>0&&P.__version!==S.version){Ee(P,S,_);return}i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+_)}let ae={[Bn]:e.REPEAT,[Ot]:e.CLAMP_TO_EDGE,[Vn]:e.MIRRORED_REPEAT},ce={[_t]:e.NEAREST,[Rs]:e.NEAREST_MIPMAP_NEAREST,[Ar]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[Ka]:e.LINEAR_MIPMAP_NEAREST,[Pi]:e.LINEAR_MIPMAP_LINEAR},Me={[Nc]:e.NEVER,[Bc]:e.ALWAYS,[Ic]:e.LESS,[xl]:e.LEQUAL,[Dc]:e.EQUAL,[zc]:e.GEQUAL,[Oc]:e.GREATER,[Fc]:e.NOTEQUAL};function X(S,_,P){if(_.type===ei&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===xt||_.magFilter===Ka||_.magFilter===Ar||_.magFilter===Pi||_.minFilter===xt||_.minFilter===Ka||_.minFilter===Ar||_.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),P?(e.texParameteri(S,e.TEXTURE_WRAP_S,ae[_.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,ae[_.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,ae[_.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,ce[_.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,ce[_.minFilter])):(e.texParameteri(S,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(S,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(_.wrapS!==Ot||_.wrapT!==Ot)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(S,e.TEXTURE_MAG_FILTER,w(_.magFilter)),e.texParameteri(S,e.TEXTURE_MIN_FILTER,w(_.minFilter)),_.minFilter!==_t&&_.minFilter!==xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,Me[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let H=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===_t||_.minFilter!==Ar&&_.minFilter!==Pi||_.type===ei&&t.has("OES_texture_float_linear")===!1||s===!1&&_.type===Ir&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||r.get(_).__currentAnisotropy)&&(e.texParameterf(S,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),r.get(_).__currentAnisotropy=_.anisotropy)}}function oe(S,_){let P=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",L));let H=_.source,W=d.get(H);W===void 0&&(W={},d.set(H,W));let $=k(_);if($!==S.__cacheKey){W[$]===void 0&&(W[$]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),W[$].usedTimes++;let me=W[S.__cacheKey];me!==void 0&&(W[S.__cacheKey].usedTimes--,me.usedTimes===0&&x(_)),S.__cacheKey=$,S.__webglTexture=W[$].texture}return P}function ge(S,_,P){let H=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(H=e.TEXTURE_3D);let W=oe(S,_),$=_.source;i.bindTexture(H,S.__webglTexture,e.TEXTURE0+P);let me=r.get($);if($.version!==me.__version||W===!0){i.activeTexture(e.TEXTURE0+P);let pe=je.getPrimaries(je.workingColorSpace),ye=_.colorSpace===Lt?null:je.getPrimaries(_.colorSpace),Se=_.colorSpace===Lt||pe===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ae=p(_)&&f(_.image)===!1,he=v(_.image,Ae,!1,a.maxTextureSize);he=re(_,he);let Xe=f(he)||s,Ue=n.convert(_.format,_.colorSpace),Ie=n.convert(_.type),Te=R(_.internalFormat,Ue,Ie,_.colorSpace,_.isVideoTexture);X(H,_,Xe);let be,He=_.mipmaps,qe=s&&_.isVideoTexture!==!0&&Te!==gl,Oe=me.__version===void 0||W===!0,$e=$.dataReady,Ye=D(_,he,Xe);if(_.isDepthTexture)Te=e.DEPTH_COMPONENT,s?_.type===ei?Te=e.DEPTH_COMPONENT32F:_.type===di?Te=e.DEPTH_COMPONENT24:_.type===Ui?Te=e.DEPTH24_STENCIL8:Te=e.DEPTH_COMPONENT16:_.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Ni&&Te===e.DEPTH_COMPONENT&&_.type!==Zn&&_.type!==di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=di,Ie=n.convert(_.type)),_.format===pr&&Te===e.DEPTH_COMPONENT&&(Te=e.DEPTH_STENCIL,_.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Ui,Ie=n.convert(_.type))),Oe&&(qe?i.texStorage2D(e.TEXTURE_2D,1,Te,he.width,he.height):i.texImage2D(e.TEXTURE_2D,0,Te,he.width,he.height,0,Ue,Ie,null));else if(_.isDataTexture)if(He.length>0&&Xe){qe&&Oe&&i.texStorage2D(e.TEXTURE_2D,Ye,Te,He[0].width,He[0].height);for(let A=0,fe=He.length;A<fe;A++)be=He[A],qe?$e&&i.texSubImage2D(e.TEXTURE_2D,A,0,0,be.width,be.height,Ue,Ie,be.data):i.texImage2D(e.TEXTURE_2D,A,Te,be.width,be.height,0,Ue,Ie,be.data);_.generateMipmaps=!1}else qe?(Oe&&i.texStorage2D(e.TEXTURE_2D,Ye,Te,he.width,he.height),$e&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Ue,Ie,he.data)):i.texImage2D(e.TEXTURE_2D,0,Te,he.width,he.height,0,Ue,Ie,he.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){qe&&Oe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,Te,He[0].width,He[0].height,he.depth);for(let A=0,fe=He.length;A<fe;A++)be=He[A],_.format!==Ft?Ue!==null?qe?$e&&i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,A,0,0,0,be.width,be.height,he.depth,Ue,be.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,A,Te,be.width,be.height,he.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?$e&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,A,0,0,0,be.width,be.height,he.depth,Ue,Ie,be.data):i.texImage3D(e.TEXTURE_2D_ARRAY,A,Te,be.width,be.height,he.depth,0,Ue,Ie,be.data)}else{qe&&Oe&&i.texStorage2D(e.TEXTURE_2D,Ye,Te,He[0].width,He[0].height);for(let A=0,fe=He.length;A<fe;A++)be=He[A],_.format!==Ft?Ue!==null?qe?$e&&i.compressedTexSubImage2D(e.TEXTURE_2D,A,0,0,be.width,be.height,Ue,be.data):i.compressedTexImage2D(e.TEXTURE_2D,A,Te,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?$e&&i.texSubImage2D(e.TEXTURE_2D,A,0,0,be.width,be.height,Ue,Ie,be.data):i.texImage2D(e.TEXTURE_2D,A,Te,be.width,be.height,0,Ue,Ie,be.data)}else if(_.isDataArrayTexture)qe?(Oe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,Te,he.width,he.height,he.depth),$e&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ue,Ie,he.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,he.width,he.height,he.depth,0,Ue,Ie,he.data);else if(_.isData3DTexture)qe?(Oe&&i.texStorage3D(e.TEXTURE_3D,Ye,Te,he.width,he.height,he.depth),$e&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ue,Ie,he.data)):i.texImage3D(e.TEXTURE_3D,0,Te,he.width,he.height,he.depth,0,Ue,Ie,he.data);else if(_.isFramebufferTexture){if(Oe)if(qe)i.texStorage2D(e.TEXTURE_2D,Ye,Te,he.width,he.height);else{let A=he.width,fe=he.height;for(let de=0;de<Ye;de++)i.texImage2D(e.TEXTURE_2D,de,Te,A,fe,0,Ue,Ie,null),A>>=1,fe>>=1}}else if(He.length>0&&Xe){qe&&Oe&&i.texStorage2D(e.TEXTURE_2D,Ye,Te,He[0].width,He[0].height);for(let A=0,fe=He.length;A<fe;A++)be=He[A],qe?$e&&i.texSubImage2D(e.TEXTURE_2D,A,0,0,Ue,Ie,be):i.texImage2D(e.TEXTURE_2D,A,Te,Ue,Ie,be);_.generateMipmaps=!1}else qe?(Oe&&i.texStorage2D(e.TEXTURE_2D,Ye,Te,he.width,he.height),$e&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue,Ie,he)):i.texImage2D(e.TEXTURE_2D,0,Te,Ue,Ie,he);E(_,Xe)&&y(H),me.__version=$.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Ee(S,_,P){if(_.image.length!==6)return;let H=oe(S,_),W=_.source;i.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+P);let $=r.get(W);if(W.version!==$.__version||H===!0){i.activeTexture(e.TEXTURE0+P);let me=je.getPrimaries(je.workingColorSpace),pe=_.colorSpace===Lt?null:je.getPrimaries(_.colorSpace),ye=_.colorSpace===Lt||me===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,Ae=_.image[0]&&_.image[0].isDataTexture,he=[];for(let A=0;A<6;A++)!Se&&!Ae?he[A]=v(_.image[A],!1,!0,a.maxCubemapSize):he[A]=Ae?_.image[A].image:_.image[A],he[A]=re(_,he[A]);let Xe=he[0],Ue=f(Xe)||s,Ie=n.convert(_.format,_.colorSpace),Te=n.convert(_.type),be=R(_.internalFormat,Ie,Te,_.colorSpace),He=s&&_.isVideoTexture!==!0,qe=$.__version===void 0||H===!0,Oe=W.dataReady,$e=D(_,Xe,Ue);X(e.TEXTURE_CUBE_MAP,_,Ue);let Ye;if(Se){He&&qe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,be,Xe.width,Xe.height);for(let A=0;A<6;A++){Ye=he[A].mipmaps;for(let fe=0;fe<Ye.length;fe++){let de=Ye[fe];_.format!==Ft?Ie!==null?He?Oe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe,0,0,de.width,de.height,Ie,de.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe,be,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe,0,0,de.width,de.height,Ie,Te,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe,be,de.width,de.height,0,Ie,Te,de.data)}}}else{Ye=_.mipmaps,He&&qe&&(Ye.length>0&&$e++,i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,be,he[0].width,he[0].height));for(let A=0;A<6;A++)if(Ae){He?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,he[A].width,he[A].height,Ie,Te,he[A].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,be,he[A].width,he[A].height,0,Ie,Te,he[A].data);for(let fe=0;fe<Ye.length;fe++){let de=Ye[fe].image[A].image;He?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe+1,0,0,de.width,de.height,Ie,Te,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe+1,be,de.width,de.height,0,Ie,Te,de.data)}}else{He?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,Ie,Te,he[A]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,be,Ie,Te,he[A]);for(let fe=0;fe<Ye.length;fe++){let de=Ye[fe];He?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe+1,0,0,Ie,Te,de.image[A]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe+1,be,Ie,Te,de.image[A])}}}E(_,Ue)&&y(e.TEXTURE_CUBE_MAP),$.__version=W.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function I(S,_,P,H,W,$){let me=n.convert(P.format,P.colorSpace),pe=n.convert(P.type),ye=R(P.internalFormat,me,pe,P.colorSpace);if(!r.get(_).__hasExternalTextures){let Se=Math.max(1,_.width>>$),Ae=Math.max(1,_.height>>$);W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?i.texImage3D(W,$,ye,Se,Ae,_.depth,0,me,pe,null):i.texImage2D(W,$,ye,Se,Ae,0,me,pe,null)}i.bindFramebuffer(e.FRAMEBUFFER,S),le(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,W,r.get(P).__webglTexture,0,B(_)):(W===e.TEXTURE_2D||W>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,W,r.get(P).__webglTexture,$),i.bindFramebuffer(e.FRAMEBUFFER,null)}function q(S,_,P){if(e.bindRenderbuffer(e.RENDERBUFFER,S),_.depthBuffer&&!_.stencilBuffer){let H=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(P||le(_)){let W=_.depthTexture;W&&W.isDepthTexture&&(W.type===ei?H=e.DEPTH_COMPONENT32F:W.type===di&&(H=e.DEPTH_COMPONENT24));let $=B(_);le(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$,H,_.width,_.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,$,H,_.width,_.height)}else e.renderbufferStorage(e.RENDERBUFFER,H,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S)}else if(_.depthBuffer&&_.stencilBuffer){let H=B(_);P&&le(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,H,e.DEPTH24_STENCIL8,_.width,_.height):le(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H,e.DEPTH24_STENCIL8,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,S)}else{let H=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let W=0;W<H.length;W++){let $=H[W],me=n.convert($.format,$.colorSpace),pe=n.convert($.type),ye=R($.internalFormat,me,pe,$.colorSpace),Se=B(_);P&&le(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,ye,_.width,_.height):le(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se,ye,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,ye,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function j(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let P=r.get(_.depthTexture).__webglTexture,H=B(_);if(_.depthTexture.format===Ni)le(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,P,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,P,0);else if(_.depthTexture.format===pr)le(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,P,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,P,0);else throw new Error("Unknown depthTexture format")}function Z(S){let _=r.get(S),P=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");j(_.__webglFramebuffer,S)}else if(P){_.__webglDepthbuffer=[];for(let H=0;H<6;H++)i.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[H]),_.__webglDepthbuffer[H]=e.createRenderbuffer(),q(_.__webglDepthbuffer[H],S,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=e.createRenderbuffer(),q(_.__webglDepthbuffer,S,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function M(S,_,P){let H=r.get(S);_!==void 0&&I(H.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Z(S)}function F(S){let _=S.texture,P=r.get(S),H=r.get(_);S.addEventListener("dispose",ee),S.isWebGLMultipleRenderTargets!==!0&&(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=_.version,o.memory.textures++);let W=S.isWebGLCubeRenderTarget===!0,$=S.isWebGLMultipleRenderTargets===!0,me=f(S)||s;if(W){P.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(s&&_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer[pe]=[];for(let ye=0;ye<_.mipmaps.length;ye++)P.__webglFramebuffer[pe][ye]=e.createFramebuffer()}else P.__webglFramebuffer[pe]=e.createFramebuffer()}else{if(s&&_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)P.__webglFramebuffer[pe]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if($)if(a.drawBuffers){let pe=S.texture;for(let ye=0,Se=pe.length;ye<Se;ye++){let Ae=r.get(pe[ye]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&S.samples>0&&le(S)===!1){let pe=$?_:[_];P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let Se=pe[ye];P.__webglColorRenderbuffer[ye]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[ye]);let Ae=n.convert(Se.format,Se.colorSpace),he=n.convert(Se.type),Xe=R(Se.internalFormat,Ae,he,Se.colorSpace,S.isXRRenderTarget===!0),Ue=B(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,Xe,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,P.__webglColorRenderbuffer[ye])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),q(P.__webglDepthRenderbuffer,S,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),X(e.TEXTURE_CUBE_MAP,_,me);for(let pe=0;pe<6;pe++)if(s&&_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)I(P.__webglFramebuffer[pe][ye],S,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else I(P.__webglFramebuffer[pe],S,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);E(_,me)&&y(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if($){let pe=S.texture;for(let ye=0,Se=pe.length;ye<Se;ye++){let Ae=pe[ye],he=r.get(Ae);i.bindTexture(e.TEXTURE_2D,he.__webglTexture),X(e.TEXTURE_2D,Ae,me),I(P.__webglFramebuffer,S,Ae,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,0),E(Ae,me)&&y(e.TEXTURE_2D)}i.unbindTexture()}else{let pe=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(s?pe=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(pe,H.__webglTexture),X(pe,_,me),s&&_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)I(P.__webglFramebuffer[ye],S,_,e.COLOR_ATTACHMENT0,pe,ye);else I(P.__webglFramebuffer,S,_,e.COLOR_ATTACHMENT0,pe,0);E(_,me)&&y(pe),i.unbindTexture()}S.depthBuffer&&Z(S)}function N(S){let _=f(S)||s,P=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let H=0,W=P.length;H<W;H++){let $=P[H];if(E($,_)){let me=S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,pe=r.get($).__webglTexture;i.bindTexture(me,pe),y(me),i.unbindTexture()}}}function O(S){if(s&&S.samples>0&&le(S)===!1){let _=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],P=S.width,H=S.height,W=e.COLOR_BUFFER_BIT,$=[],me=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(S),ye=S.isWebGLMultipleRenderTargets===!0;if(ye)for(let Se=0;Se<_.length;Se++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){$.push(e.COLOR_ATTACHMENT0+Se),S.depthBuffer&&$.push(me);let Ae=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(Ae===!1&&(S.depthBuffer&&(W|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&(W|=e.STENCIL_BUFFER_BIT)),ye&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]),Ae===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[me]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[me])),ye){let he=r.get(_[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}e.blitFramebuffer(0,0,P,H,0,0,P,H,W,e.NEAREST),h&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ye)for(let Se=0;Se<_.length;Se++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let Ae=r.get(_[Se]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,Ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function B(S){return Math.min(a.maxSamples,S.samples)}function le(S){let _=r.get(S);return s&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ue(S){let _=o.render.frame;c.get(S)!==_&&(c.set(S,_),S.update())}function re(S,_){let P=S.colorSpace,H=S.format,W=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Hn||P!==ii&&P!==Lt&&(je.getTransfer(P)===Je?s===!1?t.has("EXT_sRGB")===!0&&H===Ft?(S.format=Hn,S.minFilter=xt,S.generateMipmaps=!1):_=El.sRGBToLinear(_):(H!==Ft||W!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),_}this.allocateTextureUnit=C,this.resetTextureUnits=se,this.setTexture2D=V,this.setTexture2DArray=ne,this.setTexture3D=te,this.setTextureCube=K,this.rebindTextures=M,this.setupRenderTarget=F,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=I,this.useMultisampledRTT=le}function Hm(e,t,i){let r=i.isWebGL2;function a(n,o=Lt){let s,l=je.getTransfer(o);if(n===mi)return e.UNSIGNED_BYTE;if(n===ul)return e.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return e.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return e.BYTE;if(n===Ec)return e.SHORT;if(n===Zn)return e.UNSIGNED_SHORT;if(n===cl)return e.INT;if(n===di)return e.UNSIGNED_INT;if(n===ei)return e.FLOAT;if(n===Ir)return r?e.HALF_FLOAT:(s=t.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(n===Tc)return e.ALPHA;if(n===Ft)return e.RGBA;if(n===bc)return e.LUMINANCE;if(n===Ac)return e.LUMINANCE_ALPHA;if(n===Ni)return e.DEPTH_COMPONENT;if(n===pr)return e.DEPTH_STENCIL;if(n===Hn)return s=t.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(n===wc)return e.RED;if(n===pl)return e.RED_INTEGER;if(n===Rc)return e.RG;if(n===fl)return e.RG_INTEGER;if(n===ml)return e.RGBA_INTEGER;if(n===Za||n===Qa||n===$a||n===en)if(l===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===en)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===en)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cs||n===Ls||n===Ps||n===Us)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ls)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ps)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Us)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl)return s=t.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Ns||n===Is)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ns)return l===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Is)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ds||n===Os||n===Fs||n===zs||n===Bs||n===Vs||n===Hs||n===Gs||n===ks||n===Ws||n===Xs||n===js||n===qs||n===Ys)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ds)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Os)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ks)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ws)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===js)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qs)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ys)return l===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tn||n===Js||n===Ks)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===tn)return l===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Js)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ks)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Zs||n===Qs||n===$s)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===tn)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zs)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$s)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?r?e.UNSIGNED_INT_24_8:(s=t.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):e[n]!==void 0?e[n]:null}return{convert:a}}var Gm=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nr=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,r=new _i({extensions:{fragDepth:!0},vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new zt(new Hl(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},qm=class extends mr{constructor(e,t){super();let i=this,r=null,a=1,n=null,o="local-floor",s=1,l=null,h=null,c=null,u=null,d=null,m=null,g=new jm,v=t.getContextAttributes(),f=null,p=null,E=[],y=[],R=new _e,D=null,w=new Dt;w.layers.enable(1),w.viewport=new ct;let L=new Dt;L.layers.enable(2),L.viewport=new ct;let ee=[w,L],ie=new Gm;ie.layers.enable(1),ie.layers.enable(2);let x=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=E[X];return oe===void 0&&(oe=new Rn,E[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=E[X];return oe===void 0&&(oe=new Rn,E[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=E[X];return oe===void 0&&(oe=new Rn,E[X]=oe),oe.getHandSpace()};function G(X){let oe=y.indexOf(X.inputSource);if(oe===-1)return;let ge=E[oe];ge!==void 0&&(ge.update(X.inputSource,X.frame,l||n),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function se(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",se),r.removeEventListener("inputsourceschange",C);for(let X=0;X<E.length;X++){let oe=y[X];oe!==null&&(y[X]=null,E[X].disconnect(oe))}x=null,b=null,g.reset(),e.setRenderTarget(f),d=null,u=null,c=null,r=null,p=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",se),r.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:r.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Di(d.framebufferWidth,d.framebufferHeight,{format:Ft,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,ge=null,Ee=null;v.depth&&(Ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?pr:Ni,ge=v.stencil?Ui:di);let I={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(I),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Di(u.textureWidth,u.textureHeight,{format:Ft,type:mi,depthTexture:new kl(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let q=e.properties.get(p);q.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function C(X){for(let oe=0;oe<X.removed.length;oe++){let ge=X.removed[oe],Ee=y.indexOf(ge);Ee>=0&&(y[Ee]=null,E[Ee].disconnect(ge))}for(let oe=0;oe<X.added.length;oe++){let ge=X.added[oe],Ee=y.indexOf(ge);if(Ee===-1){for(let q=0;q<E.length;q++)if(q>=y.length){y.push(ge),Ee=q;break}else if(y[q]===null){y[q]=ge,Ee=q;break}if(Ee===-1)break}let I=E[Ee];I&&I.connect(ge)}}let k=new U,V=new U;function ne(X,oe,ge){k.setFromMatrixPosition(oe.matrixWorld),V.setFromMatrixPosition(ge.matrixWorld);let Ee=k.distanceTo(V),I=oe.projectionMatrix.elements,q=ge.projectionMatrix.elements,j=I[14]/(I[10]-1),Z=I[14]/(I[10]+1),M=(I[9]+1)/I[5],F=(I[9]-1)/I[5],N=(I[8]-1)/I[0],O=(q[8]+1)/q[0],B=j*N,le=j*O,ue=Ee/(-N+O),re=ue*-N;oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(ue),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let S=j+ue,_=Z+ue,P=B-re,H=le+(Ee-re),W=M*Z/_*S,$=F*Z/_*S;X.projectionMatrix.makePerspective(P,H,W,$,S,_),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function te(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;g.texture!==null&&(X.near=g.depthNear,X.far=g.depthFar),ie.near=L.near=w.near=X.near,ie.far=L.far=w.far=X.far,(x!==ie.near||b!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),x=ie.near,b=ie.far,w.near=x,w.far=b,L.near=x,L.far=b,w.updateProjectionMatrix(),L.updateProjectionMatrix(),X.updateProjectionMatrix());let oe=X.parent,ge=ie.cameras;te(ie,oe);for(let Ee=0;Ee<ge.length;Ee++)te(ge[Ee],oe);ge.length===2?ne(ie,w,L):ie.projectionMatrix.copy(w.projectionMatrix),K(X,ie,oe)};function K(X,oe,ge){ge===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gn*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(u===null&&d===null))return s},this.setFoveation=function(X){s=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null};let ae=null;function ce(X,oe){if(h=oe.getViewerPose(l||n),m=oe,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let Ee=!1;ge.length!==ie.cameras.length&&(ie.cameras.length=0,Ee=!0);for(let q=0;q<ge.length;q++){let j=ge[q],Z=null;if(d!==null)Z=d.getViewport(j);else{let F=c.getViewSubImage(u,j);Z=F.viewport,q===0&&(e.setRenderTargetTextures(p,F.colorTexture,u.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(p))}let M=ee[q];M===void 0&&(M=new Dt,M.layers.enable(q),M.viewport=new ct,ee[q]=M),M.matrix.fromArray(j.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(j.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(Z.x,Z.y,Z.width,Z.height),q===0&&(ie.matrix.copy(M.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),Ee===!0&&ie.cameras.push(M)}let I=r.enabledFeatures;if(I&&I.includes("depth-sensing")){let q=c.getDepthInformation(ge[0]);q&&q.isValid&&q.texture&&g.init(e,q,r.renderState)}}for(let ge=0;ge<E.length;ge++){let Ee=y[ge],I=E[ge];Ee!==null&&I!==void 0&&I.update(Ee,oe,l||n)}g.render(e,ie),ae&&ae(X,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Me=new Vl;Me.setAnimationLoop(ce),this.setAnimationLoop=function(X){ae=X},this.dispose=function(){}}};function Ym(e,t){function i(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function r(f,p){p.color.getRGB(f.fogColor.value,zl(e)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function a(f,p,E,y,R){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(f,p):p.isMeshToonMaterial?(n(f,p),u(f,p)):p.isMeshPhongMaterial?(n(f,p),c(f,p)):p.isMeshStandardMaterial?(n(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,R)):p.isMeshMatcapMaterial?(n(f,p),g(f,p)):p.isMeshDepthMaterial?n(f,p):p.isMeshDistanceMaterial?(n(f,p),v(f,p)):p.isMeshNormalMaterial?n(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&s(f,p)):p.isPointsMaterial?l(f,p,E,y):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,i(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Mt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,i(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Mt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,i(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,i(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let E=t.get(p).envMap;if(E&&(f.envMap.value=E,f.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;let y=e._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*y,i(p.lightMap,f.lightMapTransform)}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform))}function s(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,E,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*E,f.scale.value=y*.5,p.map&&(f.map.value=p.map,i(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,f.roughnessMapTransform)),t.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,E){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mt&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let E=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Jm(e,t,i,r){let a={},n={},o=[],s=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,y){let R=y.program;r.uniformBlockBinding(E,R)}function h(E,y){let R=a[E.id];R===void 0&&(g(E),R=c(E),a[E.id]=R,E.addEventListener("dispose",f));let D=y.program;r.updateUBOMapping(E,D);let w=t.render.frame;n[E.id]!==w&&(d(E),n[E.id]=w)}function c(E){let y=u();E.__bindingPointIndex=y;let R=e.createBuffer(),D=E.__size,w=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,D,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,R),R}function u(){for(let E=0;E<s;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=a[E.id],R=E.uniforms,D=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let w=0,L=R.length;w<L;w++){let ee=Array.isArray(R[w])?R[w]:[R[w]];for(let ie=0,x=ee.length;ie<x;ie++){let b=ee[ie];if(m(b,w,ie,D)===!0){let G=b.__offset,se=Array.isArray(b.value)?b.value:[b.value],C=0;for(let k=0;k<se.length;k++){let V=se[k],ne=v(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,G+C,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,C),C+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,y,R,D){let w=E.value,L=y+"_"+R;if(D[L]===void 0)return typeof w=="number"||typeof w=="boolean"?D[L]=w:D[L]=w.clone(),!0;{let ee=D[L];if(typeof w=="number"||typeof w=="boolean"){if(ee!==w)return D[L]=w,!0}else if(ee.equals(w)===!1)return ee.copy(w),!0}return!1}function g(E){let y=E.uniforms,R=0,D=16;for(let L=0,ee=y.length;L<ee;L++){let ie=Array.isArray(y[L])?y[L]:[y[L]];for(let x=0,b=ie.length;x<b;x++){let G=ie[x],se=Array.isArray(G.value)?G.value:[G.value];for(let C=0,k=se.length;C<k;C++){let V=se[C],ne=v(V),te=R%D;te!==0&&D-te<ne.boundary&&(R+=D-te),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=R,R+=ne.storage}}}let w=R%D;return w>0&&(R+=D-w),E.__size=R,E.__cache={},this}function v(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function f(E){let y=E.target;y.removeEventListener("dispose",f);let R=o.indexOf(y.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(a[y.id]),delete a[y.id],delete n[y.id]}function p(){for(let E in a)e.deleteBuffer(a[E]);o=[],a={},n={}}return{bind:l,update:h,dispose:p}}var ts=class{constructor(e={}){let{canvas:t=Hc(),context:i=null,depth:r=!0,stencil:a=!0,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=n;let d=new Uint32Array(4),m=new Int32Array(4),g=null,v=null,f=[],p=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this._useLegacyLights=!1,this.toneMapping=fi,this.toneMappingExposure=1;let E=this,y=!1,R=0,D=0,w=null,L=-1,ee=null,ie=new ct,x=new ct,b=null,G=new Pe(0),se=0,C=t.width,k=t.height,V=1,ne=null,te=null,K=new ct(0,0,C,k),ae=new ct(0,0,C,k),ce=!1,Me=new Na,X=!1,oe=!1,ge=null,Ee=new Qe,I=new _e,q=new U,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return w===null?V:1}let M=i;function F(T,z){for(let J=0;J<T.length;J++){let Q=T[J],Y=t.getContext(Q,z);if(Y!==null)return Y}return null}try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",A,!1),M===null){let z=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&z.shift(),M=F(z,T),M===null)throw F(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&M instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),M.getShaderPrecisionFormat===void 0&&(M.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let N,O,B,le,ue,re,S,_,P,H,W,$,me,pe,ye,Se,Ae,he,Xe,Ue,Ie,Te,be,He;function qe(){N=new tf(M),O=new Jp(M,N,e),N.init(O),Te=new Hm(M,N,O),B=new Bm(M,N,O),le=new nf(M),ue=new bm,re=new Vm(M,N,B,ue,O,Te,le),S=new Zp(E),_=new ef(E),P=new du(M,O),be=new qp(M,N,P,O),H=new rf(M,P,le,be),W=new hf(M,H,P,le),Xe=new lf(M,O,re),Se=new Kp(ue),$=new Tm(E,S,_,N,O,be,Se),me=new Ym(E,ue),pe=new wm,ye=new Nm(N,O),he=new jp(E,S,_,B,W,u,s),Ae=new zm(E,W,O),He=new Jm(M,le,O,B),Ue=new Yp(M,N,le,O),Ie=new af(M,N,le,O),le.programs=$.programs,E.capabilities=O,E.extensions=N,E.properties=ue,E.renderLists=pe,E.shadowMap=Ae,E.state=B,E.info=le}qe();let Oe=new qm(E,M);this.xr=Oe,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let T=N.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=N.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(C,k,!1))},this.getSize=function(T){return T.set(C,k)},this.setSize=function(T,z,J=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=T,k=z,t.width=Math.floor(T*V),t.height=Math.floor(z*V),J===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(C*V,k*V).floor()},this.setDrawingBufferSize=function(T,z,J){C=T,k=z,V=J,t.width=Math.floor(T*J),t.height=Math.floor(z*J),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,z,J,Q){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,z,J,Q),B.viewport(ie.copy(K).multiplyScalar(V).floor())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,z,J,Q){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,z,J,Q),B.scissor(x.copy(ae).multiplyScalar(V).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){B.setScissorTest(ce=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(T=!0,z=!0,J=!0){let Q=0;if(T){let Y=!1;if(w!==null){let xe=w.texture.format;Y=xe===ml||xe===fl||xe===pl}if(Y){let xe=w.texture.type,we=xe===mi||xe===di||xe===Zn||xe===Ui||xe===ul||xe===dl,Ce=he.getClearColor(),Ne=he.getClearAlpha(),Ge=Ce.r,Fe=Ce.g,ze=Ce.b;we?(d[0]=Ge,d[1]=Fe,d[2]=ze,d[3]=Ne,M.clearBufferuiv(M.COLOR,0,d)):(m[0]=Ge,m[1]=Fe,m[2]=ze,m[3]=Ne,M.clearBufferiv(M.COLOR,0,m))}else Q|=M.COLOR_BUFFER_BIT}z&&(Q|=M.DEPTH_BUFFER_BIT),J&&(Q|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",A,!1),pe.dispose(),ye.dispose(),ue.dispose(),S.dispose(),_.dispose(),W.dispose(),be.dispose(),He.dispose(),$.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",ot),Oe.removeEventListener("sessionend",At),ge&&(ge.dispose(),ge=null),ke.stop()};function $e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=le.autoReset,z=Ae.enabled,J=Ae.autoUpdate,Q=Ae.needsUpdate,Y=Ae.type;qe(),le.autoReset=T,Ae.enabled=z,Ae.autoUpdate=J,Ae.needsUpdate=Q,Ae.type=Y}function A(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let z=T.target;z.removeEventListener("dispose",fe),de(z)}function de(T){Le(T),ue.remove(T)}function Le(T){let z=ue.get(T).programs;z!==void 0&&(z.forEach(function(J){$.releaseProgram(J)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,J,Q,Y,xe){z===null&&(z=j);let we=Y.isMesh&&Y.matrixWorld.determinant()<0,Ce=Nh(T,z,J,Q,Y);B.setMaterial(Q,we);let Ne=J.index,Ge=1;if(Q.wireframe===!0){if(Ne=H.getWireframeAttribute(J),Ne===void 0)return;Ge=2}let Fe=J.drawRange,ze=J.attributes.position,ut=Fe.start*Ge,at=(Fe.start+Fe.count)*Ge;xe!==null&&(ut=Math.max(ut,xe.start*Ge),at=Math.min(at,(xe.start+xe.count)*Ge)),Ne!==null?(ut=Math.max(ut,0),at=Math.min(at,Ne.count)):ze!=null&&(ut=Math.max(ut,0),at=Math.min(at,ze.count));let wt=at-ut;if(wt<0||wt===1/0)return;be.setup(Y,Q,Ce,J,Ne);let qt,tt=Ue;if(Ne!==null&&(qt=P.get(Ne),tt=Ie,tt.setIndex(qt)),Y.isMesh)Q.wireframe===!0?(B.setLineWidth(Q.wireframeLinewidth*Z()),tt.setMode(M.LINES)):tt.setMode(M.TRIANGLES);else if(Y.isLine){let Be=Q.linewidth;Be===void 0&&(Be=1),B.setLineWidth(Be*Z()),Y.isLineSegments?tt.setMode(M.LINES):Y.isLineLoop?tt.setMode(M.LINE_LOOP):tt.setMode(M.LINE_STRIP)}else Y.isPoints?tt.setMode(M.POINTS):Y.isSprite&&tt.setMode(M.TRIANGLES);if(Y.isBatchedMesh)tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)tt.renderInstances(ut,wt,Y.count);else if(J.isInstancedBufferGeometry){let Be=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Wa=Math.min(J.instanceCount,Be);tt.renderInstances(ut,wt,Wa)}else tt.render(ut,wt)};function Re(T,z,J){T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=Mt,T.needsUpdate=!0,kr(T,z,J),T.side=gi,T.needsUpdate=!0,kr(T,z,J),T.side=kt):kr(T,z,J)}this.compile=function(T,z,J=null){J===null&&(J=T),v=ye.get(J),v.init(),p.push(v),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(E._useLegacyLights);let Q=new Set;return T.traverse(function(Y){let xe=Y.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){let Ce=xe[we];Re(Ce,J,Y),Q.add(Ce)}else Re(xe,J,Y),Q.add(xe)}),p.pop(),v=null,Q},this.compileAsync=function(T,z,J=null){let Q=this.compile(T,z,J);return new Promise(Y=>{function xe(){if(Q.forEach(function(we){ue.get(we).currentProgram.isReady()&&Q.delete(we)}),Q.size===0){Y(T);return}setTimeout(xe,10)}N.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let We=null;function Ke(T){We&&We(T)}function ot(){ke.stop()}function At(){ke.start()}let ke=new Vl;ke.setAnimationLoop(Ke),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(T){We=T,Oe.setAnimationLoop(T),T===null?ke.stop():ke.start()},Oe.addEventListener("sessionstart",ot),Oe.addEventListener("sessionend",At),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(z),z=Oe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,z,w),v=ye.get(T,p.length),v.init(),p.push(v),Ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Me.setFromProjectionMatrix(Ee),oe=this.localClippingEnabled,X=Se.init(this.clippingPlanes,oe),g=pe.get(T,f.length),g.init(),f.push(g),Vt(T,z,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(ne,te),this.info.render.frame++,X===!0&&Se.beginShadows();let J=v.state.shadowsArray;if(Ae.render(J,T,z),X===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1)&&he.render(g,T),v.setupLights(E._useLegacyLights),z.isArrayCamera){let Q=z.cameras;for(let Y=0,xe=Q.length;Y<xe;Y++){let we=Q[Y];Ht(g,T,we,we.viewport)}}else Ht(g,T,z);w!==null&&(re.updateMultisampleRenderTarget(w),re.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(E,T,z),be.resetDefaultState(),L=-1,ee=null,p.pop(),p.length>0?v=p[p.length-1]:v=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function Vt(T,z,J,Q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Me.intersectsSprite(T)){Q&&q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ee);let xe=W.update(T),we=T.material;we.visible&&g.push(T,xe,we,J,q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Me.intersectsObject(T))){let xe=W.update(T),we=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),q.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),q.copy(xe.boundingSphere.center)),q.applyMatrix4(T.matrixWorld).applyMatrix4(Ee)),Array.isArray(we)){let Ce=xe.groups;for(let Ne=0,Ge=Ce.length;Ne<Ge;Ne++){let Fe=Ce[Ne],ze=we[Fe.materialIndex];ze&&ze.visible&&g.push(T,xe,ze,J,q.z,Fe)}}else we.visible&&g.push(T,xe,we,J,q.z,null)}}let Y=T.children;for(let xe=0,we=Y.length;xe<we;xe++)Vt(Y[xe],z,J,Q)}function Ht(T,z,J,Q){let Y=T.opaque,xe=T.transmissive,we=T.transparent;v.setupLightsView(J),X===!0&&Se.setGlobalState(E.clippingPlanes,J),xe.length>0&&Uh(Y,xe,z,J),Q&&B.viewport(ie.copy(Q)),Y.length>0&&Gr(Y,z,J),xe.length>0&&Gr(xe,z,J),we.length>0&&Gr(we,z,J),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Uh(T,z,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Y=O.isWebGL2;ge===null&&(ge=new Di(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")?Ir:mi,minFilter:Pi,samples:Y?4:0})),E.getDrawingBufferSize(I),Y?ge.setSize(I.x,I.y):ge.setSize(kn(I.x),kn(I.y));let xe=E.getRenderTarget();E.setRenderTarget(ge),E.getClearColor(G),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear();let we=E.toneMapping;E.toneMapping=fi,Gr(T,J,Q),re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge);let Ce=!1;for(let Ne=0,Ge=z.length;Ne<Ge;Ne++){let Fe=z[Ne],ze=Fe.object,ut=Fe.geometry,at=Fe.material,wt=Fe.group;if(at.side===kt&&ze.layers.test(Q.layers)){let qt=at.side;at.side=Mt,at.needsUpdate=!0,gs(ze,J,Q,ut,at,wt),at.side=qt,at.needsUpdate=!0,Ce=!0}}Ce===!0&&(re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge)),E.setRenderTarget(xe),E.setClearColor(G,se),E.toneMapping=we}function Gr(T,z,J){let Q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,xe=T.length;Y<xe;Y++){let we=T[Y],Ce=we.object,Ne=we.geometry,Ge=Q===null?we.material:Q,Fe=we.group;Ce.layers.test(J.layers)&&gs(Ce,z,J,Ne,Ge,Fe)}}function gs(T,z,J,Q,Y,xe){T.onBeforeRender(E,z,J,Q,Y,xe),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(E,z,J,Q,T,xe),Y.transparent===!0&&Y.side===kt&&Y.forceSinglePass===!1?(Y.side=Mt,Y.needsUpdate=!0,E.renderBufferDirect(J,z,Q,Y,T,xe),Y.side=gi,Y.needsUpdate=!0,E.renderBufferDirect(J,z,Q,Y,T,xe),Y.side=kt):E.renderBufferDirect(J,z,Q,Y,T,xe),T.onAfterRender(E,z,J,Q,Y,xe)}function kr(T,z,J){z.isScene!==!0&&(z=j);let Q=ue.get(T),Y=v.state.lights,xe=v.state.shadowsArray,we=Y.state.version,Ce=$.getParameters(T,Y.state,xe,z,J),Ne=$.getProgramCacheKey(Ce),Ge=Q.programs;Q.environment=T.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(T.isMeshStandardMaterial?_:S).get(T.envMap||Q.environment),Ge===void 0&&(T.addEventListener("dispose",fe),Ge=new Map,Q.programs=Ge);let Fe=Ge.get(Ne);if(Fe!==void 0){if(Q.currentProgram===Fe&&Q.lightsStateVersion===we)return vs(T,Ce),Fe}else Ce.uniforms=$.getUniforms(T),T.onBuild(J,Ce,E),T.onBeforeCompile(Ce,E),Fe=$.acquireProgram(Ce,Ne),Ge.set(Ne,Fe),Q.uniforms=Ce.uniforms;let ze=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=Se.uniform),vs(T,Ce),Q.needsLights=Dh(T),Q.lightsStateVersion=we,Q.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=Fe,Q.uniformsList=null,Fe}function _s(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ya.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function vs(T,z){let J=ue.get(T);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Nh(T,z,J,Q,Y){z.isScene!==!0&&(z=j),re.resetTextureUnits();let xe=z.fog,we=Q.isMeshStandardMaterial?z.environment:null,Ce=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ii,Ne=(Q.isMeshStandardMaterial?_:S).get(Q.envMap||we),Ge=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Fe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!J.morphAttributes.position,ut=!!J.morphAttributes.normal,at=!!J.morphAttributes.color,wt=fi;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(wt=E.toneMapping);let qt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,tt=qt!==void 0?qt.length:0,Be=ue.get(Q),Wa=v.state.lights;if(X===!0&&(oe===!0||T!==ee)){let Rt=T===ee&&Q.id===L;Se.setState(Q,T,Rt)}let Xa=!1;Q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Wa.state.version||Be.outputColorSpace!==Ce||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Be.envMap!==Ne||Q.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Se.numPlanes||Be.numIntersection!==Se.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==Fe||Be.morphTargets!==ze||Be.morphNormals!==ut||Be.morphColors!==at||Be.toneMapping!==wt||O.isWebGL2===!0&&Be.morphTargetsCount!==tt)&&(Xa=!0):(Xa=!0,Be.__version=Q.version);let yi=Be.currentProgram;Xa===!0&&(yi=kr(Q,z,Y));let xs=!1,Tr=!1,ja=!1,dt=yi.getUniforms(),Si=Be.uniforms;if(B.useProgram(yi.program)&&(xs=!0,Tr=!0,ja=!0),Q.id!==L&&(L=Q.id,Tr=!0),xs||ee!==T){dt.setValue(M,"projectionMatrix",T.projectionMatrix),dt.setValue(M,"viewMatrix",T.matrixWorldInverse);let Rt=dt.map.cameraPosition;Rt!==void 0&&Rt.setValue(M,q.setFromMatrixPosition(T.matrixWorld)),O.logarithmicDepthBuffer&&dt.setValue(M,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue(M,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,Tr=!0,ja=!0)}if(Y.isSkinnedMesh){dt.setOptional(M,Y,"bindMatrix"),dt.setOptional(M,Y,"bindMatrixInverse");let Rt=Y.skeleton;Rt&&(O.floatVertexTextures?(Rt.boneTexture===null&&Rt.computeBoneTexture(),dt.setValue(M,"boneTexture",Rt.boneTexture,re)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(dt.setOptional(M,Y,"batchingTexture"),dt.setValue(M,"batchingTexture",Y._matricesTexture,re));let qa=J.morphAttributes;if((qa.position!==void 0||qa.normal!==void 0||qa.color!==void 0&&O.isWebGL2===!0)&&Xe.update(Y,J,yi),(Tr||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,dt.setValue(M,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Si.envMap.value=Ne,Si.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Tr&&(dt.setValue(M,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&Ih(Si,ja),xe&&Q.fog===!0&&me.refreshFogUniforms(Si,xe),me.refreshMaterialUniforms(Si,Q,V,k,ge),ya.upload(M,_s(Be),Si,re)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ya.upload(M,_s(Be),Si,re),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue(M,"center",Y.center),dt.setValue(M,"modelViewMatrix",Y.modelViewMatrix),dt.setValue(M,"normalMatrix",Y.normalMatrix),dt.setValue(M,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Rt=Q.uniformsGroups;for(let Ya=0,Oh=Rt.length;Ya<Oh;Ya++)if(O.isWebGL2){let Ms=Rt[Ya];He.update(Ms,yi),He.bind(Ms,yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return yi}function Ih(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Dh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,z,J){ue.get(T.texture).__webglTexture=z,ue.get(T.depthTexture).__webglTexture=J;let Q=ue.get(T);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,z){let J=ue.get(T);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,J=0){w=T,R=z,D=J;let Q=!0,Y=null,xe=!1,we=!1;if(T){let Ce=ue.get(T);Ce.__useDefaultFramebuffer!==void 0?(B.bindFramebuffer(M.FRAMEBUFFER,null),Q=!1):Ce.__webglFramebuffer===void 0?re.setupRenderTarget(T):Ce.__hasExternalTextures&&re.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);let Ge=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?Y=Ge[z][J]:Y=Ge[z],xe=!0):O.isWebGL2&&T.samples>0&&re.useMultisampledRTT(T)===!1?Y=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[J]:Y=Ge,ie.copy(T.viewport),x.copy(T.scissor),b=T.scissorTest}else ie.copy(K).multiplyScalar(V).floor(),x.copy(ae).multiplyScalar(V).floor(),b=ce;if(B.bindFramebuffer(M.FRAMEBUFFER,Y)&&O.drawBuffers&&Q&&B.drawBuffers(T,Y),B.viewport(ie),B.scissor(x),B.setScissorTest(b),xe){let Ce=ue.get(T.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,J)}else if(we){let Ce=ue.get(T.texture),Ne=z||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ce.__webglTexture,J||0,Ne)}L=-1},this.readRenderTargetPixels=function(T,z,J,Q,Y,xe,we){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){B.bindFramebuffer(M.FRAMEBUFFER,Ce);try{let Ne=T.texture,Ge=Ne.format,Fe=Ne.type;if(Ge!==Ft&&Te.convert(Ge)!==M.getParameter(M.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ze=Fe===Ir&&(N.has("EXT_color_buffer_half_float")||O.isWebGL2&&N.has("EXT_color_buffer_float"));if(Fe!==mi&&Te.convert(Fe)!==M.getParameter(M.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===ei&&(O.isWebGL2||N.has("OES_texture_float")||N.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Q&&J>=0&&J<=T.height-Y&&M.readPixels(z,J,Q,Y,Te.convert(Ge),Te.convert(Fe),xe)}finally{let Ne=w!==null?ue.get(w).__webglFramebuffer:null;B.bindFramebuffer(M.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(T,z,J=0){let Q=Math.pow(2,-J),Y=Math.floor(z.image.width*Q),xe=Math.floor(z.image.height*Q);re.setTexture2D(z,0),M.copyTexSubImage2D(M.TEXTURE_2D,J,0,0,T.x,T.y,Y,xe),B.unbindTexture()},this.copyTextureToTexture=function(T,z,J,Q=0){let Y=z.image.width,xe=z.image.height,we=Te.convert(J.format),Ce=Te.convert(J.type);re.setTexture2D(J,0),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,J.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,J.unpackAlignment),z.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Q,T.x,T.y,Y,xe,we,Ce,z.image.data):z.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Q,T.x,T.y,z.mipmaps[0].width,z.mipmaps[0].height,we,z.mipmaps[0].data):M.texSubImage2D(M.TEXTURE_2D,Q,T.x,T.y,we,Ce,z.image),Q===0&&J.generateMipmaps&&M.generateMipmap(M.TEXTURE_2D),B.unbindTexture()},this.copyTextureToTexture3D=function(T,z,J,Q,Y=0){if(E.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xe=T.max.x-T.min.x+1,we=T.max.y-T.min.y+1,Ce=T.max.z-T.min.z+1,Ne=Te.convert(Q.format),Ge=Te.convert(Q.type),Fe;if(Q.isData3DTexture)re.setTexture3D(Q,0),Fe=M.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)re.setTexture2DArray(Q,0),Fe=M.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Q.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,Q.unpackAlignment);let ze=M.getParameter(M.UNPACK_ROW_LENGTH),ut=M.getParameter(M.UNPACK_IMAGE_HEIGHT),at=M.getParameter(M.UNPACK_SKIP_PIXELS),wt=M.getParameter(M.UNPACK_SKIP_ROWS),qt=M.getParameter(M.UNPACK_SKIP_IMAGES),tt=J.isCompressedTexture?J.mipmaps[Y]:J.image;M.pixelStorei(M.UNPACK_ROW_LENGTH,tt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,tt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,T.min.x),M.pixelStorei(M.UNPACK_SKIP_ROWS,T.min.y),M.pixelStorei(M.UNPACK_SKIP_IMAGES,T.min.z),J.isDataTexture||J.isData3DTexture?M.texSubImage3D(Fe,Y,z.x,z.y,z.z,xe,we,Ce,Ne,Ge,tt.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),M.compressedTexSubImage3D(Fe,Y,z.x,z.y,z.z,xe,we,Ce,Ne,tt.data)):M.texSubImage3D(Fe,Y,z.x,z.y,z.z,xe,we,Ce,Ne,Ge,tt),M.pixelStorei(M.UNPACK_ROW_LENGTH,ze),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ut),M.pixelStorei(M.UNPACK_SKIP_PIXELS,at),M.pixelStorei(M.UNPACK_SKIP_ROWS,wt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,qt),Y===0&&Q.generateMipmaps&&M.generateMipmap(Fe),B.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),B.unbindTexture()},this.resetState=function(){R=0,D=0,w=null,B.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Qn?"display-p3":"srgb",t.unpackColorSpace=je.workingColorSpace===Pa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ht?Ii:_l}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ii?ht:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Km=class extends ts{};Km.prototype.isWebGL1Renderer=!0;var Jl=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Oa=class extends vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new U,Jo=new U,Ko=new Qe,Cn=new Rl,fa=new Ua,Zm=class extends yt{constructor(e=new Pt,t=new Oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Yo.fromBufferAttribute(t,r-1),Jo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Yo.distanceTo(Jo);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),fa.radius+=a,e.ray.intersectsSphere(fa)===!1)return;Ko.copy(r).invert(),Cn.copy(e.ray).applyMatrix4(Ko);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=new U,h=new U,c=new U,u=new U,d=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){let v=Math.max(0,n.start),f=Math.min(m.count,n.start+n.count);for(let p=v,E=f-1;p<E;p+=d){let y=m.getX(p),R=m.getX(p+1);if(l.fromBufferAttribute(g,y),h.fromBufferAttribute(g,R),Cn.distanceSqToSegment(l,h,u,c)>s)continue;u.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(u);D<e.near||D>e.far||t.push({distance:D,point:c.clone().applyMatrix4(this.matrixWorld),index:p,face:null,faceIndex:null,object:this})}}else{let v=Math.max(0,n.start),f=Math.min(g.count,n.start+n.count);for(let p=v,E=f-1;p<E;p+=d){if(l.fromBufferAttribute(g,p),h.fromBufferAttribute(g,p+1),Cn.distanceSqToSegment(l,h,u,c)>s)continue;u.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:c.clone().applyMatrix4(this.matrixWorld),index:p,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}},Zo=new U,Qo=new U,is=class extends Zm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Zo.fromBufferAttribute(t,r),Qo.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Zo.distanceTo(Qo);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let o=0,s=a-1,l;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),l=i[r]-n,l<0)o=r+1;else if(l>0)s=r-1;else{s=r;break}if(r=s,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),o=t||(a.isVector2?new _e:new U);return o.copy(n).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],n=[],o=new U,s=new Qe;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(mt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(s.makeRotationAxis(o,m))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(mt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(s.makeRotationAxis(r[m],d*m)),n[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rs=class extends jt{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let i=t||new _e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=s-this.aX,d=l-this.aY;s=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(s,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qm=class extends rs{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function as(){let e=0,t=0,i=0,r=0;function a(n,o,s,l){e=n,t=s,i=-3*n+3*o-2*s-l,r=2*n-2*o+s+l}return{initCatmullRom:function(n,o,s,l,h){a(o,s,h*(s-n),h*(l-o))},initNonuniformCatmullRom:function(n,o,s,l,h,c,u){let d=(o-n)/h-(s-n)/(h+c)+(s-o)/c,m=(s-o)/c-(l-o)/(c+u)+(l-s)/u;d*=c,m*=c,a(o,s,d,m)},calc:function(n){let o=n*n,s=o*n;return e+t*n+i*o+r*s}}}var ma=new U,Ln=new as,Pn=new as,Un=new as,$m=class extends jt{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,o=Math.floor(n),s=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:s===0&&o===a-1&&(o=a-2,s=1);let l,h;this.closed||o>0?l=r[(o-1)%a]:(ma.subVectors(r[0],r[1]).add(r[0]),l=ma);let c=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(ma.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),Ln.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,m,g,v),Pn.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,m,g,v),Un.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,m,g,v)}else this.curveType==="catmullrom"&&(Ln.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Pn.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Un.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(Ln.calc(s),Pn.calc(s),Un.calc(s)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $o(e,t,i,r,a){let n=(r-t)*.5,o=(a-i)*.5,s=e*e,l=e*s;return(2*i-2*r+n+o)*l+(-3*i+3*r-2*n-o)*s+n*e+i}function eg(e,t){let i=1-e;return i*i*t}function tg(e,t){return 2*(1-e)*e*t}function ig(e,t){return e*e*t}function Ur(e,t,i,r){return eg(e,t)+tg(e,i)+ig(e,r)}function rg(e,t){let i=1-e;return i*i*i*t}function ag(e,t){let i=1-e;return 3*i*i*e*t}function ng(e,t){return 3*(1-e)*e*e*t}function sg(e,t){return e*e*e*t}function Nr(e,t,i,r,a){return rg(e,t)+ag(e,i)+ng(e,r)+sg(e,a)}var Kl=class extends jt{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){let i=t,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Nr(e,r.x,a.x,n.x,o.x),Nr(e,r.y,a.y,n.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},og=class extends jt{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Nr(e,r.x,a.x,n.x,o.x),Nr(e,r.y,a.y,n.y,o.y),Nr(e,r.z,a.z,n.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends jt{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lg=class extends jt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends jt{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Ur(e,r.x,a.x,n.x),Ur(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hg=class extends jt{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Ur(e,r.x,a.x,n.x),Ur(e,r.y,a.y,n.y),Ur(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),o=a-n,s=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set($o(o,s.x,l.x,h.x,c.x),$o(o,s.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},jn=Object.freeze({__proto__:null,ArcCurve:Qm,CatmullRomCurve3:$m,CubicBezierCurve:Kl,CubicBezierCurve3:og,EllipseCurve:rs,LineCurve:Zl,LineCurve3:lg,QuadraticBezierCurve:Ql,QuadraticBezierCurve3:hg,SplineCurve:$l}),cg=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,o=this.curves[a],s=o.getLength(),l=s===0?0:1-n/s;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],o=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,s=n.getPoints(o);for(let l=0;l<s.length;l++){let h=s[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new jn[r.type]().fromJSON(r))}return this}},el=class extends cg{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zl(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ql(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let o=new Kl(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $l(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,o,s){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,o,s),this}absellipse(e,t,i,r,a,n,o,s){let l=new rs(e,t,i,r,a,n,o,s);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},eh=class th extends Pt{constructor(t=1,i=1,r=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],m=[],g=0,v=[],f=r/2,p=0;E(),o===!1&&(t>0&&y(!0),i>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(m,2));function E(){let R=new U,D=new U,w=0,L=(i-t)/r;for(let ee=0;ee<=n;ee++){let ie=[],x=ee/n,b=x*(i-t)+t;for(let G=0;G<=a;G++){let se=G/a,C=se*l+s,k=Math.sin(C),V=Math.cos(C);D.x=b*k,D.y=-x*r+f,D.z=b*V,u.push(D.x,D.y,D.z),R.set(k,L,V).normalize(),d.push(R.x,R.y,R.z),m.push(se,1-x),ie.push(g++)}v.push(ie)}for(let ee=0;ee<a;ee++)for(let ie=0;ie<n;ie++){let x=v[ie][ee],b=v[ie+1][ee],G=v[ie+1][ee+1],se=v[ie][ee+1];c.push(x,b,se),c.push(b,G,se),w+=6}h.addGroup(p,w,0),p+=w}function y(R){let D=g,w=new _e,L=new U,ee=0,ie=R===!0?t:i,x=R===!0?1:-1;for(let G=1;G<=a;G++)u.push(0,f*x,0),d.push(0,x,0),m.push(.5,.5),g++;let b=g;for(let G=0;G<=a;G++){let se=G/a*l+s,C=Math.cos(se),k=Math.sin(se);L.x=ie*k,L.y=f*x,L.z=ie*C,u.push(L.x,L.y,L.z),d.push(0,x,0),w.x=C*.5+.5,w.y=k*.5*x+.5,m.push(w.x,w.y),g++}for(let G=0;G<a;G++){let se=D+G,C=b+G;R===!0?c.push(C,C+1,se):c.push(C+1,C,se),ee+=3}h.addGroup(p,ee,R===!0?1:2),p+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new th(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class extends el{constructor(e){super(e),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new el().fromJSON(r))}return this}},ug={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=ih(e,0,a,i,!0),o=[];if(!n||n.next===n.prev)return o;let s,l,h,c,u,d,m;if(r&&(n=gg(e,t,n,i)),e.length>80*i){s=h=e[0],l=c=e[1];for(let g=i;g<a;g+=i)u=e[g],d=e[g+1],u<s&&(s=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);m=Math.max(h-s,c-l),m=m!==0?32767/m:0}return Dr(n,o,i,s,l,m,0),o}};function ih(e,t,i,r,a){let n,o;if(a===wg(e,t,i,r)>0)for(n=t;n<i;n+=r)o=tl(n,e[n],e[n+1],o);else for(n=i-r;n>=t;n-=r)o=tl(n,e[n],e[n+1],o);return o&&Fa(o,o.next)&&(Fr(o),o=o.next),o}function Fi(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Fa(i,i.next)||Ze(i.prev,i,i.next)===0)){if(Fr(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Dr(e,t,i,r,a,n,o){if(!e)return;!o&&n&&yg(e,r,a,n);let s=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?pg(e,r,a,n):dg(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),Fr(e),e=h.next,s=h.next;continue}if(e=h,e===s){o?o===1?(e=fg(Fi(e),t,i),Dr(e,t,i,r,a,n,2)):o===2&&mg(e,t,i,r,a,n):Dr(Fi(e),t,i,r,a,n,1);break}}}function dg(e){let t=e.prev,i=e,r=e.next;if(Ze(t,i,r)>=0)return!1;let a=t.x,n=i.x,o=r.x,s=t.y,l=i.y,h=r.y,c=a<n?a<o?a:o:n<o?n:o,u=s<l?s<h?s:h:l<h?l:h,d=a>n?a>o?a:o:n>o?n:o,m=s>l?s>h?s:h:l>h?l:h,g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=m&&sr(a,s,n,l,o,h,g.x,g.y)&&Ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pg(e,t,i,r){let a=e.prev,n=e,o=e.next;if(Ze(a,n,o)>=0)return!1;let s=a.x,l=n.x,h=o.x,c=a.y,u=n.y,d=o.y,m=s<l?s<h?s:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=s>l?s>h?s:h:l>h?l:h,f=c>u?c>d?c:d:u>d?u:d,p=qn(m,g,t,i,r),E=qn(v,f,t,i,r),y=e.prevZ,R=e.nextZ;for(;y&&y.z>=p&&R&&R.z<=E;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==o&&sr(s,c,l,u,h,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0||(y=y.prevZ,R.x>=m&&R.x<=v&&R.y>=g&&R.y<=f&&R!==a&&R!==o&&sr(s,c,l,u,h,d,R.x,R.y)&&Ze(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==o&&sr(s,c,l,u,h,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;R&&R.z<=E;){if(R.x>=m&&R.x<=v&&R.y>=g&&R.y<=f&&R!==a&&R!==o&&sr(s,c,l,u,h,d,R.x,R.y)&&Ze(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function fg(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!Fa(a,n)&&rh(a,r,r.next,n)&&Or(a,n)&&Or(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),Fr(r),Fr(r.next),r=e=n),r=r.next}while(r!==e);return Fi(r)}function mg(e,t,i,r,a,n){let o=e;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&Tg(o,s)){let l=ah(o,s);o=Fi(o,o.next),l=Fi(l,l.next),Dr(o,t,i,r,a,n,0),Dr(l,t,i,r,a,n,0);return}s=s.next}o=o.next}while(o!==e)}function gg(e,t,i,r){let a=[],n,o,s,l,h;for(n=0,o=t.length;n<o;n++)s=t[n]*r,l=n<o-1?t[n+1]*r:e.length,h=ih(e,s,l,r,!1),h===h.next&&(h.steiner=!0),a.push(Eg(h));for(a.sort(_g),n=0;n<a.length;n++)i=vg(a[n],i);return i}function _g(e,t){return e.x-t.x}function vg(e,t){let i=xg(e,t);if(!i)return t;let r=ah(i,e);return Fi(r,r.next),Fi(i,i.next)}function xg(e,t){let i=t,r=-1/0,a,n=e.x,o=e.y;do{if(o<=i.y&&o>=i.next.y&&i.next.y!==i.y){let d=i.x+(o-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let s=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&sr(o<h?n:r,o,l,h,o<h?r:n,o,i.x,i.y)&&(u=Math.abs(o-i.y)/(n-i.x),Or(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&Mg(a,i)))&&(a=i,c=u)),i=i.next;while(i!==s);return a}function Mg(e,t){return Ze(e.prev,e,t.prev)<0&&Ze(t.next,e,e.next)<0}function yg(e,t,i,r){let a=e;do a.z===0&&(a.z=qn(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Sg(a)}function Sg(e){let t,i,r,a,n,o,s,l,h=1;do{for(i=e,e=null,n=null,o=0;i;){for(o++,r=i,s=0,t=0;t<h&&(s++,r=r.nextZ,!!r);t++);for(l=h;s>0||l>0&&r;)s!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,s--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(o>1);return e}function qn(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Eg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function sr(e,t,i,r,a,n,o,s){return(a-o)*(t-s)>=(e-o)*(n-s)&&(e-o)*(r-s)>=(i-o)*(t-s)&&(i-o)*(n-s)>=(a-o)*(r-s)}function Tg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bg(e,t)&&(Or(e,t)&&Or(t,e)&&Ag(e,t)&&(Ze(e.prev,e,t.prev)||Ze(e,t.prev,t))||Fa(e,t)&&Ze(e.prev,e,e.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Fa(e,t){return e.x===t.x&&e.y===t.y}function rh(e,t,i,r){let a=_a(Ze(e,t,i)),n=_a(Ze(e,t,r)),o=_a(Ze(i,r,e)),s=_a(Ze(i,r,t));return!!(a!==n&&o!==s||a===0&&ga(e,i,t)||n===0&&ga(e,r,t)||o===0&&ga(i,e,r)||s===0&&ga(i,t,r))}function ga(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function _a(e){return e>0?1:e<0?-1:0}function bg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&rh(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Or(e,t){return Ze(e.prev,e,e.next)<0?Ze(e,t,e.next)>=0&&Ze(e,e.prev,t)>=0:Ze(e,t,e.prev)<0||Ze(e,e.next,t)<0}function Ag(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function ah(e,t){let i=new Yn(e.i,e.x,e.y),r=new Yn(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function tl(e,t,i,r){let a=new Yn(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Fr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Yn(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wg(e,t,i,r){let a=0;for(let n=t,o=i-r;n<i;n+=r)a+=(e[o]-e[n])*(e[n+1]+e[o+1]),o=n;return a}var Nn=class nh{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return nh.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];il(t),rl(r,t);let o=t.length;i.forEach(il);for(let l=0;l<i.length;l++)a.push(o),o+=i[l].length,rl(r,i[l]);let s=ug.triangulate(r,a);for(let l=0;l<s.length;l+=3)n.push(s.slice(l,l+3));return n}};function il(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var sh=class oh extends Pt{constructor(t=new ns([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let s=0,l=t.length;s<l;s++){let h=t[s];o(h)}this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(n,2)),this.computeVertexNormals();function o(s){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:m-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,E=i.UVGenerator!==void 0?i.UVGenerator:Rg,y,R=!1,D,w,L,ee;p&&(y=p.getSpacedPoints(c),R=!0,d=!1,D=p.computeFrenetFrames(c,!1),w=new U,L=new U,ee=new U),d||(f=0,m=0,g=0,v=0);let ie=s.extractPoints(h),x=ie.shape,b=ie.holes;if(!Nn.isClockWise(x)){x=x.reverse();for(let M=0,F=b.length;M<F;M++){let N=b[M];Nn.isClockWise(N)&&(b[M]=N.reverse())}}let G=Nn.triangulateShape(x,b),se=x;for(let M=0,F=b.length;M<F;M++){let N=b[M];x=x.concat(N)}function C(M,F,N){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),M.clone().addScaledVector(F,N)}let k=x.length,V=G.length;function ne(M,F,N){let O,B,le,ue=M.x-F.x,re=M.y-F.y,S=N.x-M.x,_=N.y-M.y,P=ue*ue+re*re,H=ue*_-re*S;if(Math.abs(H)>Number.EPSILON){let W=Math.sqrt(P),$=Math.sqrt(S*S+_*_),me=F.x-re/W,pe=F.y+ue/W,ye=N.x-_/$,Se=N.y+S/$,Ae=((ye-me)*_-(Se-pe)*S)/(ue*_-re*S);O=me+ue*Ae-M.x,B=pe+re*Ae-M.y;let he=O*O+B*B;if(he<=2)return new _e(O,B);le=Math.sqrt(he/2)}else{let W=!1;ue>Number.EPSILON?S>Number.EPSILON&&(W=!0):ue<-Number.EPSILON?S<-Number.EPSILON&&(W=!0):Math.sign(re)===Math.sign(_)&&(W=!0),W?(O=-re,B=ue,le=Math.sqrt(P)):(O=ue,B=re,le=Math.sqrt(P/2))}return new _e(O/le,B/le)}let te=[];for(let M=0,F=se.length,N=F-1,O=M+1;M<F;M++,N++,O++)N===F&&(N=0),O===F&&(O=0),te[M]=ne(se[M],se[N],se[O]);let K=[],ae,ce=te.concat();for(let M=0,F=b.length;M<F;M++){let N=b[M];ae=[];for(let O=0,B=N.length,le=B-1,ue=O+1;O<B;O++,le++,ue++)le===B&&(le=0),ue===B&&(ue=0),ae[O]=ne(N[O],N[le],N[ue]);K.push(ae),ce=ce.concat(ae)}for(let M=0;M<f;M++){let F=M/f,N=m*Math.cos(F*Math.PI/2),O=g*Math.sin(F*Math.PI/2)+v;for(let B=0,le=se.length;B<le;B++){let ue=C(se[B],te[B],O);Ee(ue.x,ue.y,-N)}for(let B=0,le=b.length;B<le;B++){let ue=b[B];ae=K[B];for(let re=0,S=ue.length;re<S;re++){let _=C(ue[re],ae[re],O);Ee(_.x,_.y,-N)}}}let Me=g+v;for(let M=0;M<k;M++){let F=d?C(x[M],ce[M],Me):x[M];R?(L.copy(D.normals[0]).multiplyScalar(F.x),w.copy(D.binormals[0]).multiplyScalar(F.y),ee.copy(y[0]).add(L).add(w),Ee(ee.x,ee.y,ee.z)):Ee(F.x,F.y,0)}for(let M=1;M<=c;M++)for(let F=0;F<k;F++){let N=d?C(x[F],ce[F],Me):x[F];R?(L.copy(D.normals[M]).multiplyScalar(N.x),w.copy(D.binormals[M]).multiplyScalar(N.y),ee.copy(y[M]).add(L).add(w),Ee(ee.x,ee.y,ee.z)):Ee(N.x,N.y,u/c*M)}for(let M=f-1;M>=0;M--){let F=M/f,N=m*Math.cos(F*Math.PI/2),O=g*Math.sin(F*Math.PI/2)+v;for(let B=0,le=se.length;B<le;B++){let ue=C(se[B],te[B],O);Ee(ue.x,ue.y,u+N)}for(let B=0,le=b.length;B<le;B++){let ue=b[B];ae=K[B];for(let re=0,S=ue.length;re<S;re++){let _=C(ue[re],ae[re],O);R?Ee(_.x,_.y+y[c-1].y,y[c-1].x+N):Ee(_.x,_.y,u+N)}}}X(),oe();function X(){let M=a.length/3;if(d){let F=0,N=k*F;for(let O=0;O<V;O++){let B=G[O];I(B[2]+N,B[1]+N,B[0]+N)}F=c+f*2,N=k*F;for(let O=0;O<V;O++){let B=G[O];I(B[0]+N,B[1]+N,B[2]+N)}}else{for(let F=0;F<V;F++){let N=G[F];I(N[2],N[1],N[0])}for(let F=0;F<V;F++){let N=G[F];I(N[0]+k*c,N[1]+k*c,N[2]+k*c)}}r.addGroup(M,a.length/3-M,0)}function oe(){let M=a.length/3,F=0;ge(se,F),F+=se.length;for(let N=0,O=b.length;N<O;N++){let B=b[N];ge(B,F),F+=B.length}r.addGroup(M,a.length/3-M,1)}function ge(M,F){let N=M.length;for(;--N>=0;){let O=N,B=N-1;B<0&&(B=M.length-1);for(let le=0,ue=c+f*2;le<ue;le++){let re=k*le,S=k*(le+1),_=F+O+re,P=F+B+re,H=F+B+S,W=F+O+S;q(_,P,H,W)}}}function Ee(M,F,N){l.push(M),l.push(F),l.push(N)}function I(M,F,N){j(M),j(F),j(N);let O=a.length/3,B=E.generateTopUV(r,a,O-3,O-2,O-1);Z(B[0]),Z(B[1]),Z(B[2])}function q(M,F,N,O){j(M),j(F),j(O),j(F),j(N),j(O);let B=a.length/3,le=E.generateSideWallUV(r,a,B-6,B-3,B-2,B-1);Z(le[0]),Z(le[1]),Z(le[3]),Z(le[1]),Z(le[2]),Z(le[3])}function j(M){a.push(l[M*3+0]),a.push(l[M*3+1]),a.push(l[M*3+2])}function Z(M){n.push(M.x),n.push(M.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Cg(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,o=t.shapes.length;n<o;n++){let s=i[t.shapes[n]];r.push(s)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new jn[a.type]().fromJSON(a)),new oh(r,t.options)}},Rg={generateTopUV:function(e,t,i,r,a){let n=t[i*3],o=t[i*3+1],s=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new _e(n,o),new _e(s,l),new _e(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let o=t[i*3],s=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],m=t[a*3+1],g=t[a*3+2],v=t[n*3],f=t[n*3+1],p=t[n*3+2];return Math.abs(s-c)<Math.abs(o-h)?[new _e(o,1-l),new _e(h,1-u),new _e(d,1-g),new _e(v,1-p)]:[new _e(s,1-l),new _e(c,1-u),new _e(m,1-g),new _e(f,1-p)]}};function Cg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var lh=class hh extends Pt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let o=[],s=[],l=[],h=[],c=new U,u=new U,d=new U;for(let m=0;m<=r;m++)for(let g=0;g<=a;g++){let v=g/a*n,f=m/r*Math.PI*2;u.x=(t+i*Math.cos(f))*Math.cos(v),u.y=(t+i*Math.cos(f))*Math.sin(v),u.z=i*Math.sin(f),s.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(m/r)}for(let m=1;m<=r;m++)for(let g=1;g<=a;g++){let v=(a+1)*m+g-1,f=(a+1)*(m-1)+g-1,p=(a+1)*(m-1)+g,E=(a+1)*m+g;o.push(v,f,E),o.push(f,p,E)}this.setIndex(o),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ch=class extends vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function va(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Lg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var za=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let s=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===s)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pg=class extends za{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eo,endingEnd:eo}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,o=r[a],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case to:a=e,o=2*t-i;break;case io:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(s===void 0)switch(this.getSettings_().endingEnd){case to:n=e,s=2*i-t;break;case io:n=1,s=i+r[1]-r[0];break;default:n=e-1,s=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),g=m*m,v=g*m,f=-u*v+2*u*g-u*m,p=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*m+1,E=(-1-d)*v+(1.5+d)*g+.5*m,y=d*v-d*g;for(let R=0;R!==o;++R)a[R]=f*n[h+R]+p*n[l+R]+E*n[s+R]+y*n[c+R];return a}},Ug=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==o;++u)a[u]=n[l+u]*c+n[s+u]*h;return a}},Ng=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case rn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return rn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let s=i[o];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(n!==null&&n>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,n),e=!1;break}n=s}if(r!==void 0&&Lg(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===rn,a=e.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)s=!0;else{let c=o*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let g=t[c+m];if(g!==t[u+m]||g!==t[d+m]){s=!0;break}}}if(s){if(o!==n){e[n]=e[o];let c=o*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,s=n*i,l=0;l!==i;++l)t[s+l]=t[o+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Ta;var zr=class extends ri{};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ea;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ig=class extends ri{};Ig.prototype.ValueTypeName="color";var Dg=class extends ri{};Dg.prototype.ValueTypeName="number";var Og=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)_r.slerpFlat(a,0,n,l-o,n,l,s);return a}},ss=class extends ri{InterpolantFactoryMethodLinear(e){return new Og(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.DefaultInterpolation=Ta;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends ri{};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Ea;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Fg=class extends ri{};Fg.prototype.ValueTypeName="vector";var zg=class{constructor(e,t,i){let r=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,o),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],m=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Bg=new zg,Vg=class{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vg.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},uh=class extends os{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},In=new Qe,al=new U,nl=new U,Hg=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;al.setFromMatrixPosition(e.matrixWorld),t.position.copy(al),nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nl),t.updateMatrixWorld(),In.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(In),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(In)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gg=class extends Hg{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dh=class extends os{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},hs="\\[\\]\\.:\\/",kg=new RegExp("["+hs+"]","g"),cs="[^"+hs+"]",Wg="[^"+hs.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",cs),jg=/(WCOD+)?/.source.replace("WCOD",Wg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cs),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cs),Jg=new RegExp("^"+Xg+jg+qg+Yg+"$"),Kg=["material","materials","bones","map"],Zg=class{constructor(e,t,i){let r=i||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},et=class ir{constructor(t,i,r){this.path=i,this.parsedPath=r||ir.parseTrackName(i),this.node=ir.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ir.Composite(t,i,r):new ir(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(t){let i=Jg.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Kg.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===i||s.uuid===i)return s;let l=r(s.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ir.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[a];if(o===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=Zg;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1),sl=new _e,ol=class{constructor(e=new _e(1/0,1/0),t=new _e(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=sl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sl).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var Qg=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},ph=class{constructor(){this.id=0,this.v1=new cr,this.v2=new cr,this.v3=new cr,this.normalModel=new U,this.vertexNormalsModel=[new U,new U,new U],this.vertexNormalsLength=0,this.color=new Pe,this.material=null,this.uvs=[new _e,new _e,new _e],this.z=0,this.renderOrder=0}},cr=class{constructor(){this.position=new U,this.positionWorld=new U,this.positionScreen=new ct,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},fh=class{constructor(){this.id=0,this.v1=new cr,this.v2=new cr,this.vertexColors=[new Pe,new Pe],this.material=null,this.z=0,this.renderOrder=0}},mh=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new _e,this.material=null,this.renderOrder=0}},$g=class{constructor(){let e,t,i=0,r,a,n=0,o,s,l=0,h,c,u=0,d,m,g=0,v,f={objects:[],lights:[],elements:[]},p=new U,E=new ct,y=new Oi(new U(-1,-1,-1),new U(1,1,1)),R=new Oi,D=new Array(3),w=new Qe,L=new Qe,ee=new Qe,ie=new Na,x=[],b=[],G=[],se=[],C=[];function k(){let I=[],q=[],j=[],Z=null,M=new Ve;function F(H){Z=H,M.getNormalMatrix(Z.matrixWorld),I.length=0,q.length=0,j.length=0}function N(H){let W=H.position,$=H.positionWorld,me=H.positionScreen;$.copy(W).applyMatrix4(v),me.copy($).applyMatrix4(L);let pe=1/me.w;me.x*=pe,me.y*=pe,me.z*=pe,H.visible=me.x>=-1&&me.x<=1&&me.y>=-1&&me.y<=1&&me.z>=-1&&me.z<=1}function O(H,W,$){r=ce(),r.position.set(H,W,$),N(r)}function B(H,W,$){I.push(H,W,$)}function le(H,W,$){q.push(H,W,$)}function ue(H,W){j.push(H,W)}function re(H,W,$){return H.visible===!0||W.visible===!0||$.visible===!0?!0:(D[0]=H.positionScreen,D[1]=W.positionScreen,D[2]=$.positionScreen,y.intersectsBox(R.setFromPoints(D)))}function S(H,W,$){return($.positionScreen.x-H.positionScreen.x)*(W.positionScreen.y-H.positionScreen.y)-($.positionScreen.y-H.positionScreen.y)*(W.positionScreen.x-H.positionScreen.x)<0}function _(H,W){let $=b[H],me=b[W];$.positionScreen.copy($.position).applyMatrix4(ee),me.positionScreen.copy(me.position).applyMatrix4(ee),Ee($.positionScreen,me.positionScreen)===!0&&($.positionScreen.multiplyScalar(1/$.positionScreen.w),me.positionScreen.multiplyScalar(1/me.positionScreen.w),h=X(),h.id=Z.id,h.v1.copy($),h.v2.copy(me),h.z=Math.max($.positionScreen.z,me.positionScreen.z),h.renderOrder=Z.renderOrder,h.material=Z.material,Z.material.vertexColors&&(h.vertexColors[0].fromArray(q,H*3),h.vertexColors[1].fromArray(q,W*3)),f.elements.push(h))}function P(H,W,$,me){let pe=b[H],ye=b[W],Se=b[$];if(re(pe,ye,Se)!==!1&&(me.side===kt||S(pe,ye,Se)===!0)){o=Me(),o.id=Z.id,o.v1.copy(pe),o.v2.copy(ye),o.v3.copy(Se),o.z=(pe.positionScreen.z+ye.positionScreen.z+Se.positionScreen.z)/3,o.renderOrder=Z.renderOrder,p.subVectors(Se.position,ye.position),E.subVectors(pe.position,ye.position),p.cross(E),o.normalModel.copy(p),o.normalModel.applyMatrix3(M).normalize();for(let Ae=0;Ae<3;Ae++){let he=o.vertexNormalsModel[Ae];he.fromArray(I,arguments[Ae]*3),he.applyMatrix3(M).normalize(),o.uvs[Ae].fromArray(j,arguments[Ae]*2)}o.vertexNormalsLength=3,o.material=me,me.vertexColors&&o.color.fromArray(q,H*3),f.elements.push(o)}}return{setObject:F,projectVertex:N,checkTriangleVisibility:re,checkBackfaceCulling:S,pushVertex:O,pushNormal:B,pushColor:le,pushUv:ue,pushLine:_,pushTriangle:P}}let V=new k;function ne(I){if(I.visible===!1)return;if(I.isLight)f.lights.push(I);else if(I.isMesh||I.isLine||I.isPoints){if(I.material.visible===!1||I.frustumCulled===!0&&ie.intersectsObject(I)===!1)return;te(I)}else if(I.isSprite){if(I.material.visible===!1||I.frustumCulled===!0&&ie.intersectsSprite(I)===!1)return;te(I)}let q=I.children;for(let j=0,Z=q.length;j<Z;j++)ne(q[j])}function te(I){e=ae(),e.id=I.id,e.object=I,p.setFromMatrixPosition(I.matrixWorld),p.applyMatrix4(L),e.z=p.z,e.renderOrder=I.renderOrder,f.objects.push(e)}this.projectScene=function(I,q,j,Z){s=0,c=0,m=0,f.elements.length=0,I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),w.copy(q.matrixWorldInverse),L.multiplyMatrices(q.projectionMatrix,w),ie.setFromProjectionMatrix(L),t=0,f.objects.length=0,f.lights.length=0,ne(I),j===!0&&f.objects.sort(ge);let M=f.objects;for(let F=0,N=M.length;F<N;F++){let O=M[F].object,B=O.geometry;if(V.setObject(O),v=O.matrixWorld,a=0,O.isMesh){let le=O.material,ue=Array.isArray(le),re=B.attributes,S=B.groups;if(re.position===void 0)continue;let _=re.position.array;for(let P=0,H=_.length;P<H;P+=3){let W=_[P],$=_[P+1],me=_[P+2],pe=B.morphAttributes.position;if(pe!==void 0){let ye=B.morphTargetsRelative,Se=O.morphTargetInfluences;for(let Ae=0,he=pe.length;Ae<he;Ae++){let Xe=Se[Ae];if(Xe===0)continue;let Ue=pe[Ae];ye?(W+=Ue.getX(P/3)*Xe,$+=Ue.getY(P/3)*Xe,me+=Ue.getZ(P/3)*Xe):(W+=(Ue.getX(P/3)-_[P])*Xe,$+=(Ue.getY(P/3)-_[P+1])*Xe,me+=(Ue.getZ(P/3)-_[P+2])*Xe)}}V.pushVertex(W,$,me)}if(re.normal!==void 0){let P=re.normal.array;for(let H=0,W=P.length;H<W;H+=3)V.pushNormal(P[H],P[H+1],P[H+2])}if(re.color!==void 0){let P=re.color.array;for(let H=0,W=P.length;H<W;H+=3)V.pushColor(P[H],P[H+1],P[H+2])}if(re.uv!==void 0){let P=re.uv.array;for(let H=0,W=P.length;H<W;H+=2)V.pushUv(P[H],P[H+1])}if(B.index!==null){let P=B.index.array;if(S.length>0)for(let H=0;H<S.length;H++){let W=S[H];if(le=ue===!0?O.material[W.materialIndex]:O.material,le!==void 0)for(let $=W.start,me=W.start+W.count;$<me;$+=3)V.pushTriangle(P[$],P[$+1],P[$+2],le)}else for(let H=0,W=P.length;H<W;H+=3)V.pushTriangle(P[H],P[H+1],P[H+2],le)}else if(S.length>0)for(let P=0;P<S.length;P++){let H=S[P];if(le=ue===!0?O.material[H.materialIndex]:O.material,le!==void 0)for(let W=H.start,$=H.start+H.count;W<$;W+=3)V.pushTriangle(W,W+1,W+2,le)}else for(let P=0,H=_.length/3;P<H;P+=3)V.pushTriangle(P,P+1,P+2,le)}else if(O.isLine){ee.multiplyMatrices(L,v);let le=B.attributes;if(le.position!==void 0){let ue=le.position.array;for(let re=0,S=ue.length;re<S;re+=3)V.pushVertex(ue[re],ue[re+1],ue[re+2]);if(le.color!==void 0){let re=le.color.array;for(let S=0,_=re.length;S<_;S+=3)V.pushColor(re[S],re[S+1],re[S+2])}if(B.index!==null){let re=B.index.array;for(let S=0,_=re.length;S<_;S+=2)V.pushLine(re[S],re[S+1])}else{let re=O.isLineSegments?2:1;for(let S=0,_=ue.length/3-1;S<_;S+=re)V.pushLine(S,S+1)}}}else if(O.isPoints){ee.multiplyMatrices(L,v);let le=B.attributes;if(le.position!==void 0){let ue=le.position.array;for(let re=0,S=ue.length;re<S;re+=3)E.set(ue[re],ue[re+1],ue[re+2],1),E.applyMatrix4(ee),K(E,O,q)}}else O.isSprite&&(O.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,O.matrixWorld),E.set(v.elements[12],v.elements[13],v.elements[14],1),E.applyMatrix4(L),K(E,O,q))}return Z===!0&&f.elements.sort(ge),f};function K(I,q,j){let Z=1/I.w;I.z*=Z,I.z>=-1&&I.z<=1&&(d=oe(),d.id=q.id,d.x=I.x*Z,d.y=I.y*Z,d.z=I.z,d.renderOrder=q.renderOrder,d.object=q,d.rotation=q.rotation,d.scale.x=q.scale.x*Math.abs(d.x-(I.x+j.projectionMatrix.elements[0])/(I.w+j.projectionMatrix.elements[12])),d.scale.y=q.scale.y*Math.abs(d.y-(I.y+j.projectionMatrix.elements[5])/(I.w+j.projectionMatrix.elements[13])),d.material=q.material,f.elements.push(d))}function ae(){if(t===i){let I=new Qg;return x.push(I),i++,t++,I}return x[t++]}function ce(){if(a===n){let I=new cr;return b.push(I),n++,a++,I}return b[a++]}function Me(){if(s===l){let I=new ph;return G.push(I),l++,s++,I}return G[s++]}function X(){if(c===u){let I=new fh;return se.push(I),u++,c++,I}return se[c++]}function oe(){if(m===g){let I=new mh;return C.push(I),g++,m++,I}return C[m++]}function ge(I,q){return I.renderOrder!==q.renderOrder?I.renderOrder-q.renderOrder:I.z!==q.z?q.z-I.z:I.id!==q.id?I.id-q.id:0}function Ee(I,q){let j=0,Z=1,M=I.z+I.w,F=q.z+q.w,N=-I.z+I.w,O=-q.z+q.w;return M>=0&&F>=0&&N>=0&&O>=0?!0:M<0&&F<0||N<0&&O<0?!1:(M<0?j=Math.max(j,M/(M-F)):F<0&&(Z=Math.min(Z,M/(M-F))),N<0?j=Math.max(j,N/(N-O)):O<0&&(Z=Math.min(Z,N/(N-O))),Z<j?!1:(I.lerp(q,j),q.lerp(I,1-Z),!0))}}},gh=class{constructor(){let e,t,i,r,a,n,o,s,l,h,c,u=0,d=null,m=1,g,v,f=this,p=new ol,E=new ol,y=new Pe,R=new Pe,D=new Pe,w=new Pe,L=new Pe,ee=new Pe,ie=new U,x=new U,b=new U,G=new Ve,se=new Qe,C=new Qe,k=[],V=new $g,ne=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=ne,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=ht,this.info={render:{vertices:0,faces:0}},this.setQuality=function(j){switch(j){case"high":m=1;break;case"low":m=0;break}},this.setClearColor=function(j){ee.set(j)},this.setPixelRatio=function(){},this.setSize=function(j,Z){r=j,a=Z,n=r/2,o=a/2,ne.setAttribute("viewBox",-n+" "+-o+" "+r+" "+a),ne.setAttribute("width",r),ne.setAttribute("height",a),p.min.set(-n,-o),p.max.set(n,o)},this.getSize=function(){return{width:r,height:a}},this.setPrecision=function(j){d=j};function te(){for(u=0;ne.childNodes.length>0;)ne.removeChild(ne.childNodes[0])}function K(j){return d!==null?j.toFixed(d):j}this.clear=function(){te(),ne.style.backgroundColor=ee.getStyle(f.outputColorSpace)},this.render=function(j,Z){if(!(Z instanceof $n)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let M=j.background;M&&M.isColor?(te(),ne.style.backgroundColor=M.getStyle(f.outputColorSpace)):this.autoClear===!0&&this.clear(),f.info.render.vertices=0,f.info.render.faces=0,se.copy(Z.matrixWorldInverse),C.multiplyMatrices(Z.projectionMatrix,se),e=V.projectScene(j,Z,this.sortObjects,this.sortElements),t=e.elements,i=e.lights,G.getNormalMatrix(Z.matrixWorldInverse),ae(i),g="",v="";for(let F=0,N=t.length;F<N;F++){let O=t[F],B=O.material;if(!(B===void 0||B.opacity===0)){if(E.makeEmpty(),O instanceof mh)s=O,s.x*=n,s.y*=-o,Me(s,O,B);else if(O instanceof fh)s=O.v1,l=O.v2,s.positionScreen.x*=n,s.positionScreen.y*=-o,l.positionScreen.x*=n,l.positionScreen.y*=-o,E.setFromPoints([s.positionScreen,l.positionScreen]),p.intersectsBox(E)===!0&&X(s,l,B);else if(O instanceof ph){if(s=O.v1,l=O.v2,h=O.v3,s.positionScreen.z<-1||s.positionScreen.z>1||l.positionScreen.z<-1||l.positionScreen.z>1||h.positionScreen.z<-1||h.positionScreen.z>1)continue;s.positionScreen.x*=n,s.positionScreen.y*=-o,l.positionScreen.x*=n,l.positionScreen.y*=-o,h.positionScreen.x*=n,h.positionScreen.y*=-o,this.overdraw>0&&(ge(s.positionScreen,l.positionScreen,this.overdraw),ge(l.positionScreen,h.positionScreen,this.overdraw),ge(h.positionScreen,s.positionScreen,this.overdraw)),E.setFromPoints([s.positionScreen,l.positionScreen,h.positionScreen]),p.intersectsBox(E)===!0&&oe(s,l,h,O,B)}}}I(),j.traverseVisible(function(F){if(F.isSVGObject){if(ie.setFromMatrixPosition(F.matrixWorld),ie.applyMatrix4(C),ie.z<-1||ie.z>1)return;let N=ie.x*n,O=-ie.y*o,B=F.node;B.setAttribute("transform","translate("+N+","+O+")"),ne.appendChild(B)}})};function ae(j){D.setRGB(0,0,0),w.setRGB(0,0,0),L.setRGB(0,0,0);for(let Z=0,M=j.length;Z<M;Z++){let F=j[Z],N=F.color;F.isAmbientLight?(D.r+=N.r,D.g+=N.g,D.b+=N.b):F.isDirectionalLight?(w.r+=N.r,w.g+=N.g,w.b+=N.b):F.isPointLight&&(L.r+=N.r,L.g+=N.g,L.b+=N.b)}}function ce(j,Z,M,F){for(let N=0,O=j.length;N<O;N++){let B=j[N],le=B.color;if(B.isDirectionalLight){let ue=ie.setFromMatrixPosition(B.matrixWorld).normalize(),re=M.dot(ue);if(re<=0)continue;re*=B.intensity,F.r+=le.r*re,F.g+=le.g*re,F.b+=le.b*re}else if(B.isPointLight){let ue=ie.setFromMatrixPosition(B.matrixWorld),re=M.dot(ie.subVectors(ue,Z).normalize());if(re<=0||(re*=B.distance==0?1:1-Math.min(Z.distanceTo(ue)/B.distance,1),re==0))continue;re*=B.intensity,F.r+=le.r*re,F.g+=le.g*re,F.b+=le.b*re}}}function Me(j,Z,M){let F=Z.scale.x*n,N=Z.scale.y*o;M.isPointsMaterial&&(F*=M.size,N*=M.size);let O="M"+K(j.x-F*.5)+","+K(j.y-N*.5)+"h"+K(F)+"v"+K(N)+"h"+K(-F)+"z",B="";(M.isSpriteMaterial||M.isPointsMaterial)&&(B="fill:"+M.color.getStyle(f.outputColorSpace)+";fill-opacity:"+M.opacity),Ee(B,O)}function X(j,Z,M){let F="M"+K(j.positionScreen.x)+","+K(j.positionScreen.y)+"L"+K(Z.positionScreen.x)+","+K(Z.positionScreen.y);if(M.isLineBasicMaterial){let N="fill:none;stroke:"+M.color.getStyle(f.outputColorSpace)+";stroke-opacity:"+M.opacity+";stroke-width:"+M.linewidth+";stroke-linecap:"+M.linecap;M.isLineDashedMaterial&&(N=N+";stroke-dasharray:"+M.dashSize+","+M.gapSize),Ee(N,F)}}function oe(j,Z,M,F,N){f.info.render.vertices+=3,f.info.render.faces++;let O="M"+K(j.positionScreen.x)+","+K(j.positionScreen.y)+"L"+K(Z.positionScreen.x)+","+K(Z.positionScreen.y)+"L"+K(M.positionScreen.x)+","+K(M.positionScreen.y)+"z",B="";N.isMeshBasicMaterial?(y.copy(N.color),N.vertexColors&&y.multiply(F.color)):N.isMeshLambertMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial?(R.copy(N.color),N.vertexColors&&R.multiply(F.color),y.copy(D),x.copy(j.positionWorld).add(Z.positionWorld).add(M.positionWorld).divideScalar(3),ce(i,x,F.normalModel,y),y.multiply(R).add(N.emissive)):N.isMeshNormalMaterial&&(b.copy(F.normalModel).applyMatrix3(G).normalize(),y.setRGB(b.x,b.y,b.z).multiplyScalar(.5).addScalar(.5)),N.wireframe?B="fill:none;stroke:"+y.getStyle(f.outputColorSpace)+";stroke-opacity:"+N.opacity+";stroke-width:"+N.wireframeLinewidth+";stroke-linecap:"+N.wireframeLinecap+";stroke-linejoin:"+N.wireframeLinejoin:B="fill:"+y.getStyle(f.outputColorSpace)+";fill-opacity:"+N.opacity,Ee(B,O)}function ge(j,Z,M){let F=Z.x-j.x,N=Z.y-j.y,O=F*F+N*N;if(O===0)return;let B=M/Math.sqrt(O);F*=B,N*=B,Z.x+=F,Z.y+=N,j.x-=F,j.y-=N}function Ee(j,Z){v===j?g+=Z:(I(),v=j,g=Z)}function I(){g&&(c=q(u++),c.setAttribute("d",g),c.setAttribute("style",v),ne.appendChild(c)),g="",v=""}function q(j){return k[j]==null&&(k[j]=document.createElementNS("http://www.w3.org/2000/svg","path"),m==0&&k[j].setAttribute("shape-rendering","crispEdges")),k[j]}}};var _h=-.18,vh=-.6,xh=1,t_=.66,vi=1.83,Vr=1.61,i_=new U(0,1,0),Mh=(e,t,i)=>Math.min(i,Math.max(t,e));function yh(e){let t=new Jl;t.background=new Pe(1381653);let i=new Ia(-3,3,2,-2,.01,60);i.position.set(4,3.65,10),i.lookAt(-.15,1.42,.63);let r;try{r=new ts({antialias:!0,alpha:!1,powerPreference:"low-power"}),r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.shadowMap.enabled=!0,r.shadowMap.type=Jn}catch(I){r=new gh,r.setQuality("low")}e.append(r.domElement),r.domElement.setAttribute("aria-hidden","true");let a=!!r.isWebGLRenderer,n=a?28:12,o=(I,q=38)=>new ch({color:I,specular:5592405,shininess:q}),s=o(15000804),l=o(8816262),h=o(3421236),c=o(1513239,9),u=o(11382189,85),d=o(10263708,18),m=o(6645093,14),g=o(2631720,8),v=o(1184274);function f(I,q,j,Z=0,M=0,F=0){let N=new zt(q,j);return N.position.set(Z,M,F),N.castShadow=a,N.receiveShadow=a,I.add(N),N}function p(I,q,j,Z,M,F,N,O){return f(I,new xr(M,F,N),O,q,j,Z)}function E(I,q,j,Z,M,F,N,O,B=n){return f(I,new eh(M,F,N,B),O,q,j,Z)}function y(I,q,j,Z,M,F,N){let O=E(I,q,j,Z,M,M,F,N);return O.rotation.x=Math.PI/2,O}function R(I,q,j,Z,M){let F=new U(...q),N=new U(...j),O=N.clone().sub(F),B=E(I,0,0,0,Z,Z,O.length(),M,10);return B.position.copy(F).addScaledVector(O,.5),B.quaternion.setFromUnitVectors(i_,O.normalize()),B}function D(I,q=0,j=0,Z=0){let M=new nr;return M.position.set(q,j,Z),I.add(M),M}function w(I,q,j,Z,M){let F=new ns;F.moveTo(0,j),F.lineTo(q,Z),F.absarc(q,0,Z,Math.PI/2,-Math.PI/2,!0),F.lineTo(0,-j),F.absarc(0,0,j,-Math.PI/2,Math.PI/2,!0);let N=new sh(F,{depth:M,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:1,curveSegments:a?8:3});N.translate(0,0,-M/2),f(I,N,s);for(let O of[-1,1]){let B=O*(M/2+.045);R(I,[q*.19,.035,B],[q*.78,.035,B],.032,l);for(let le of[.22,.71])y(I,q*le,-.055,B,.032,.028,h)}R(I,[.11,-j-.03,-M*.37],[q*.6,-Z-.09,-M*.37],.083,h),R(I,[q*.55,-Z-.09,-M*.37],[q-.05,-Z-.035,-M*.37],.042,u)}function L(I,q,j,Z){y(I,q,0,0,j,Z,h);for(let M of[-1,1]){let F=M*(Z/2+.01);y(I,q,0,F,j*.83,.045,l),y(I,q,0,F+M*.035,j*.58,.048,h),y(I,q,0,F+M*.065,j*.24,.048,u);for(let N=0;N<4;N++){let O=N*Math.PI/2+Math.PI/4;y(I,q+Math.cos(O)*j*.7,Math.sin(O)*j*.7,F+M*.04,j*.065,.034,c)}}}t.add(new dh(16777215,.7),new uh(16777215,4210752,1.3));let ee=new ls(16777215,2.5);ee.position.set(-3.5,7,4.5),t.add(ee),ee.castShadow=a,ee.shadow.mapSize.set(512,512),Object.assign(ee.shadow.camera,{left:-4,right:4,top:4,bottom:-4}),ee.shadow.normalBias=.025;let ie=new ls(16777215,1.35);ie.position.set(3,4,-3),t.add(ie),p(t,0,-.2,.58,5.65,.34,4.35,h),p(t,0,-.041,.58,5.67,.07,4.37,g);let x=[];for(let I=-2.5;I<=2.5;I+=.5)x.push(I,.002,-1.53,I,.002,2.7);for(let I=-1.5;I<=2.51;I+=.5)x.push(-2.8,.002,I,2.8,.002,I);let b=new Pt;b.setAttribute("position",new rt(x,3)),t.add(new is(b,new Oa({color:4868682})));let G=[];for(let[I,q]of[...br,...Ja].entries()){let[j,,Z]=q,M=p(t,j,.018,Z,.86,.035,.86,l);if(p(t,j,.041,Z,.78,.02,.78,v),G.push(M),I>=2)for(let F=0;F<3;F++)p(t,j-.19+F*.18,.059,Z+.28,.1,.012,.025,u)}let se=D(t,_h,0,vh);p(se,0,.094,0,1.15,.18,1.06,h);for(let I of[-.44,.44])for(let q of[-.4,.4])E(se,I,.2,q,.061,.064,.065,u,6);E(se,0,.28,0,.49,.55,.2,l),E(se,0,.43,0,.44,.49,.14,s),E(se,0,.525,0,.42,.44,.07,h);let C=D(se);E(C,0,.63,0,.34,.42,.15,s),p(C,0,.79,0,.54,.35,.61,l);let k=D(C,0,xh,0);w(k,vi,.255,.192,.37),L(k,0,.33,.68);let V=D(k,vi,0,0);w(V,Vr,.207,.125,.29),L(V,0,.235,.52),p(V,-.22,.015,-.015,.49,.32,.4,h);let ne=D(V,Vr,0,0);L(ne,0,.15,.37);let te=D(ne);E(te,0,-.16,0,.136,.157,.23,u),E(te,0,-.258,0,.16,.16,.052,h),p(te,0,-.34,0,.84,.14,.33,l),p(te,0,-.415,0,.73,.055,.22,h);let K=[-1,1].map(I=>{let q=D(te);return p(q,0,-.54,0,.075,.3,.205,s),p(q,-I*.035,-.65,0,.075,.14,.205,c),q}),ae=[f(t,new xr(.52,.52,.52),d),E(t,0,0,0,.266,.266,.52,m)];p(ae[0],0,-.095,0,.524,.061,.524,h),E(ae[1],0,-.095,0,.269,.269,.061,h),p(ae[0],0,.267,0,.32,.013,.055,h),p(ae[0],-.12,.267,.068,.055,.013,.15,h);let ce=f(ae[1],new lh(.15,.015,5,20),h,0,.267,0);ce.rotation.x=-Math.PI/2;let Me=br.map(()=>{let I=[];for(let Z of[-1,1])for(let M of[-1,1]){let F=Z*.43,N=M*.43;I.push(F,.075,N,F-Z*.14,.075,N,F,.075,N,F,.075,N-M*.14)}let q=new Pt;q.setAttribute("position",new rt(I,3));let j=new is(q,new Oa({color:16777215}));return t.add(j),j}),X=0,oe=0;function ge(){let I=Math.max(1,e.clientWidth),q=Math.max(1,e.clientHeight);if(I===X&&q===oe)return;X=I,oe=q,r.setSize(I,q);let j=I/q,Z=Math.max(1.96,2.94/j);i.left=-Z*j,i.right=Z*j,i.top=Z,i.bottom=-Z,i.updateProjectionMatrix()}function Ee(I){ge();let[q,j,Z]=I.tip,M=q-_h,F=Z-vh,N=Math.hypot(M,F),O=j+t_-xh,B=Mh(Math.hypot(N,O),Math.abs(vi-Vr)+.001,vi+Vr-.001),le=Math.atan2(O,N)+Math.acos(Mh((vi**2+B**2-Vr**2)/(2*vi*B),-1,1)),ue=Math.atan2(O-vi*Math.sin(le),N-vi*Math.cos(le));C.rotation.y=-Math.atan2(F,M),k.rotation.z=le,V.rotation.z=ue-le,ne.rotation.z=-ue,te.rotation.y=I.twist-C.rotation.y,K.forEach((re,S)=>{re.position.x=(S?1:-1)*(I.gap/2+.074)}),ae.forEach((re,S)=>{re.position.fromArray(I.objects[S]),re.rotation.y=I.turns[S],re.material=S===I.target?d:m,Me[S].visible=S===I.target,Me[S].position.set(I.objects[S][0],0,I.objects[S][2])}),G.forEach((re,S)=>{re.material=S%2===I.target?l:h}),r.render(t,i)}return{render:Ee}}var xi=document.querySelector(".control-lab"),Er=document.getElementById("live-demo"),Sr=document.getElementById("recorded-demo"),r_=document.getElementById("demo-video"),ni=new Wr,a_=yh(document.getElementById("arm-viewport")),Ba=document.getElementById("circuit"),Eh=[...xi.querySelectorAll("[data-target]")],ds=document.getElementById("mute"),ps=document.getElementById("step"),n_=document.getElementById("phase-label"),s_=[...xi.querySelectorAll(".phase-track span")],Th=["H1","H2","H3"],Bt=0,St=!1,bt=Xr(0,!1),Sh="",yr=0,Hr=0,Ga=.25,bh=!0;function ai(e,t,i=Ba){let r=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[a,n]of Object.entries(t))r.setAttribute(a,n);return i.append(r),r}var Ha=[[[23,46],[23,123]],[[116,23],[116,85],[116,147]],[[207,46],[207,123]]],Ah=[];for(let e=0;e<2;e++)for(let[t,[i,r]]of Ha[e].entries())for(let[a,[n,o]]of Ha[e+1].entries()){let s="M "+(i+14)+" "+r+" C "+(i+42)+" "+r+", "+(n-42)+" "+o+", "+(n-14)+" "+o;Ah.push({column:e,i:t,j:a,path:ai("path",{d:s,class:"edge"})})}var o_=Ha[2].map(([e,t])=>ai("path",{d:"M "+(e+15)+" "+t+" H 231",class:"edge"})),wh=[];for(let[e,t]of Ha.entries())for(let[i,[r,a]]of t.entries()){let n=ai("g",{transform:"translate("+r+" "+a+")",class:"node"});ai("circle",{r:14.5,class:"node-shell"},n),e===1?ai("text",{x:0,y:4.2,"text-anchor":"middle",class:"node-id"},n).textContent=Th[i]:i===0?ai("path",{d:"m0-7 7 4v7l-7 4-7-4v-7zm0 8v7m-7-11 7 4 7-4",class:"node-icon"},n):(ai("ellipse",{cx:0,cy:-4,rx:6.5,ry:3,class:"node-icon"},n),ai("path",{d:"M-6.5-4v8a6.5 3 0 0 0 13 0v-8",class:"node-icon"},n)),wh.push({column:e,id:i,node:n})}var Rh=[0,1,2].map(()=>ai("circle",{r:3.6,class:"pulse-bead"})),Va=[];function fs(){Va=[];for(let e of Ah){let t=e.column===0&&e.i===Bt&&e.j===bt.dominant,i=e.column===1&&e.i===bt.dominant&&e.j===Bt,r=(t||i)&&!St;e.path.setAttribute("class",r?"edge hot":t||i?"edge cut":"edge"),r&&Va.push(e.path)}for(let e of Va)Ba.append(e);o_.forEach((e,t)=>e.setAttribute("class",t===bt.output?"edge hot":"edge"));for(let e of wh){let t=e.column===1?e.id===bt.dominant:e.id===Bt,i=St&&t&&e.column>0;e.node.setAttribute("class","node"+(i?" blocked":t?" firing":"")),Ba.append(e.node)}for(let e of Rh)Ba.append(e)}function ms(){let e=document.documentElement.lang==="zh-CN",t=e?["\u65B9\u5757","\u5706\u67F1"]:["Cube","Cylinder"],i=Th[bt.dominant];document.getElementById("path-label").textContent=t[Bt]+" \u2192 "+i+" \u2192 "+(St?e?"\u4FDD\u6301":"Hold":e?"\u6293\u53D6":"Pick"),document.getElementById("arm-target").textContent=t[Bt],document.getElementById("score-label").textContent=(e?"\u8F93\u51FA ":"Output ")+bt.scores[Bt].toFixed(2)+(e?"  /  \u9608\u503C 0.60":"  /  gate 0.60"),ds.textContent=St?e?"\u6062\u590D "+i:"Restore "+i:e?"\u5173\u95ED "+i:"Mute "+i,ds.setAttribute("aria-pressed",String(St));for(let o of Eh)o.setAttribute("aria-pressed",String(Number(o.dataset.target)===Bt));let r=document.documentElement.dataset.motion==="on";ps.hidden=r,ps.disabled=St,xi.dataset.muted=String(St);let a=bt.output===null?e?"\u4FDD\u6301\u59FF\u6001":"Holding position":zi[ni.phase][e?1:0];a!==Sh&&(n_.textContent=a,Sh=a);let n=ni.phase<=3?0:ni.phase===4?1:2;for(let[o,s]of s_.entries())s.classList.toggle("current",o===n)}function ka(){Rh.forEach((e,t)=>{if(e.style.display=St?"none":"",St)return;let i=(Ga+t/3)%1*2,r=Va[Math.floor(i)];if(!r)return;let a=r.getPointAtLength(i%1*r.getTotalLength());e.setAttribute("cx",a.x),e.setAttribute("cy",a.y)}),a_.render(ni)}function Ch(){return!Er.hidden&&bh&&!document.hidden&&document.documentElement.dataset.motion==="on"&&bt.output!==null}function Lh(e){if(Hr=0,!!Ch()){if(!yr||e-yr>=32){let t=yr?Math.min((e-yr)/1e3,.1):0;yr=e,Ga+=t*.85;let i=ni.phase;ni.advance(t,bt),ni.phase!==i&&ms(),ka()}Hr=requestAnimationFrame(Lh)}}function Mi(){cancelAnimationFrame(Hr),yr=0,!Er.hidden&&(ms(),ka(),Ch()&&(Hr=requestAnimationFrame(Lh)))}for(let e of Eh)e.addEventListener("click",()=>{let t=Number(e.dataset.target);t!==Bt&&(Bt=t,St=!1,bt=Xr(Bt,St),ni.start(bt.output),Ga=.25,fs(),Mi())});ds.addEventListener("click",()=>{St=!St,bt=Xr(Bt,St),fs(),Mi()});ps.addEventListener("click",()=>{ni.step(bt),Ga+=.16,ms(),ka()});document.addEventListener("portfolio:motion",Mi);document.addEventListener("visibilitychange",Mi);"ResizeObserver"in window?new ResizeObserver(()=>{Er.hidden||ka()}).observe(document.getElementById("arm-viewport")):window.addEventListener("resize",Mi);"IntersectionObserver"in window&&new IntersectionObserver(e=>{bh=e[0].isIntersecting,Mi()}).observe(xi);function Ph(){cancelAnimationFrame(Hr),Er.hidden=!0,delete xi.dataset.ready,Sr.open=!0}Sr.addEventListener("toggle",()=>{xi.dataset.ready==="true"&&(Er.hidden=Sr.open,xi.classList.toggle("watching",Sr.open),Sr.open||r_.pause(),Mi())});var us=document.querySelector("#arm-viewport canvas");us==null||us.addEventListener("webglcontextlost",Ph,{once:!0});try{fs(),Er.hidden=!1,Mi(),xi.dataset.ready="true",Sr.open=!1}catch(e){Ph()}})();
