var fy=Object.defineProperty;var ho=(n,e)=>{for(var t in e)fy(n,t,{get:e[t],enumerable:!0})};var Ri=Uint8Array,uo=Uint16Array,dy=Int32Array,rg=new Ri([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ag=new Ri([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),py=new Ri([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),og=function(n,e){for(var t=new uo(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new dy(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},lg=og(rg,2),cg=lg.b,my=lg.r;cg[28]=258,my[258]=28;var hg=og(ag,0),gy=hg.b,wT=hg.r,vd=new uo(32768);for(Mt=0;Mt<32768;++Mt)cr=(Mt&43690)>>1|(Mt&21845)<<1,cr=(cr&52428)>>2|(cr&13107)<<2,cr=(cr&61680)>>4|(cr&3855)<<4,vd[Mt]=((cr&65280)>>8|(cr&255)<<8)>>1;var cr,Mt,El=(function(n,e,t){for(var i=n.length,s=0,r=new uo(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new uo(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new uo(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=e-n[s],d=a[n[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)o[vd[d]>>l]=c}else for(o=new uo(i),s=0;s<i;++s)n[s]&&(o[s]=vd[a[n[s]-1]++]>>15-n[s]);return o}),Al=new Ri(288);for(Mt=0;Mt<144;++Mt)Al[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Al[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Al[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Al[Mt]=8;var Mt,ug=new Ri(32);for(Mt=0;Mt<32;++Mt)ug[Mt]=5;var Mt;var vy=El(Al,9,1);var xy=El(ug,5,1),md=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ds=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},gd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},yy=function(n){return(n+7)/8|0},_y=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ri(n.subarray(e,t))};var by=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ps=function(n,e,t){var i=new Error(e||by[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ps),!t)throw i;return i},wy=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,d=e.p||0,u=e.b||0,f=e.l,p=e.d,v=e.m,g=e.n;if(!s||h&&!f)return o?new Ri(0):t.subarray(0,e.b||0);o&&(t=new Ri(s*3));var m=function(Ee){var it=t.length;if(Ee>it){var fn=new Ri(Math.max(it*2,Ee));fn.set(t),t=fn}};do{if(!f){h=ds(n,d,1);var x=ds(n,d+1,3);if(d+=3,x)if(x==1)f=vy,p=xy,v=9,g=5;else if(x==2){var S=ds(n,d,31)+257,T=ds(n,d+10,15)+4,w=S+ds(n,d+5,31)+1;d+=14;for(var A=new Ri(w),C=new Ri(19),I=0;I<T;++I)C[py[I]]=ds(n,d+I*3,7);d+=T*3;for(var k=md(C),U=(1<<k)-1,L=El(C,k,1),I=0;I<w;){var G=L[ds(n,d,U)];d+=G&15;var _=G>>4;if(_<16)A[I++]=_;else{var W=0,Y=0;for(_==16?(Y=3+ds(n,d,3),d+=2,W=A[I-1]):_==17?(Y=3+ds(n,d,7),d+=3):_==18&&(Y=11+ds(n,d,127),d+=7);Y--;)A[I++]=W}}var ne=A.subarray(0,S),J=A.subarray(S);v=md(ne),g=md(J),f=El(ne,v,1),p=El(J,g,1)}else ps(1);else{var _=yy(d)+4,y=n[_-4]|n[_-3]<<8,b=_+y;if(b>s){l&&ps(0);break}c&&m(u+y),t.set(n.subarray(_,Math.min(b,_+t.length-u)),u),e.b=u+=y,e.p=d=b*8,e.f=h;continue}if(d>a){l&&ps(0);break}}c&&m(u+131072);for(var ee=(1<<v)-1,ae=(1<<g)-1,Ue=d;;Ue=d){var W=f[gd(n,d)&ee],Ae=W>>4;if(d+=W&15,d>a){l&&ps(0);break}if(W||ps(2),Ae<256)t[u++]=Ae;else if(Ae==256){Ue=d,f=null;break}else{var Lt=Ae-254;if(Ae>264){var I=Ae-257,rt=rg[I];Lt=ds(n,d,(1<<rt)-1)+cg[I],d+=rt}var mt=p[gd(n,d)&ae],$=mt>>4;mt||ps(3),d+=mt&15;var J=gy[$];if($>3){var rt=ag[$];J+=gd(n,d)&(1<<rt)-1,d+=rt}if(d>a){l&&ps(0);break}c&&m(u+131072);var se=u+Lt;if(u<J){var Re=r-J,je=Math.min(J,se);for(Re+u<0&&ps(3);u<je;++u)t[u]=i[Re+u]}for(;u<se;++u)t[u]=t[u-J]}}e.l=f,e.p=Ue,e.b=u,e.f=h,f&&(h=1,e.m=v,e.d=p,e.n=g)}while(!h&&(c||u<t.length));return u!=t.length&&o?_y(t,0,u):t.subarray(0,u)};var My=new Ri(0);var Sy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ps(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Ty=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function fg(n,e){var t=Sy(n),i=n.length-t-8,s=Ty(n);return(i<0||s>i*1032)&&ps(6,"invalid gzip data"),wy(n.subarray(t,-8),{i:2},e&&e.out||new Ri(s),e&&e.dictionary)}var Ey=typeof TextDecoder<"u"&&new TextDecoder,Ay=0;try{Ey.decode(My,{stream:!0}),Ay=1}catch{}var Ng=0,Kd=1,Fg=2;var Ql=1,Og=2,Lo=3,$i=0,Wn=1,Gt=2,Ws=0,ko=1,ec=2,$d=3,jd=4,fu=5;var ka=100,Bg=101,Hg=102,Gg=103,Vg=104,du=200,tc=201,Wg=202,qg=203,nc=204,ic=205,Xg=206,Yg=207,Zg=208,Jg=209,Kg=210,$g=211,jg=212,Qg=213,e1=214,Rh=0,Ch=1,Ih=2,Yr=3,Ph=4,Lh=5,kh=6,zh=7,Qd=0,t1=1,n1=2,Di=0,ep=1,tp=2,np=3,ip=4,sp=5,rp=6,ap=7;var op=300,ta=301,za=302,pu=303,mu=304,sc=306,gr=1e3,gi=1001,Dh=1002,ln=1003,i1=1004;var rc=1005;var Xt=1006,gu=1007;var vi=1008;var Yt=1009,lp=1010,cp=1011,zo=1012,vu=1013,Ui=1014,Qn=1015,Ni=1016,xu=1017,yu=1018,Do=1020,hp=35902,up=35899,fp=1021,dp=1022,Nn=1023,Yi=1026,na=1027,ac=1028,_u=1029,qs=1030,bu=1031;var wu=1033,oc=33776,lc=33777,cc=33778,hc=33779,Mu=35840,Su=35841,Tu=35842,Eu=35843,Au=36196,Ru=37492,Cu=37496,Iu=37488,Pu=37489,uc=37490,Lu=37491,ku=37808,zu=37809,Uo=37810,Du=37811,No=37812,Uu=37813,Nu=37814,Fo=37815,Fu=37816,Ou=37817,Bu=37818,Hu=37819,Gu=37820,Vu=37821,Wu=36492,qu=36494,Xu=36495,Yu=36283,Zu=36284,fc=36285,Ju=36286;var zl=2300,Uh=2301,Eh=2302,Vd=2303,Wd=2400,qd=2401,Xd=2402;var s1=3200;var pp=0,r1=1,ji="",Pi="srgb",Ra="srgb-linear",Dl="linear",At="srgb";var Ah=7680;var a1=519,o1=512,l1=513,c1=514,Oo=515,h1=516,u1=517,Ku=518,f1=519,mp=35044,Fi=35048;var Xs="300 es",ys=2e3,Ul=2001;function Ry(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d1(){let n=Nl("canvas");return n.style.display="block",n}var dg={},Ao=null;function Fl(...n){let e="THREE."+n.shift();Ao?Ao("log",e,...n):console.log(e,...n)}function p1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=p1(n);let e="THREE."+n.shift();if(Ao)Ao("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=p1(n);let e="THREE."+n.shift();if(Ao)Ao("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Aa(...n){let e=n.join(" ");e in dg||(dg[e]=!0,Ze(...n))}function m1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var g1={[Rh]:Ch,[Ih]:kh,[Ph]:zh,[Yr]:Lh,[Ch]:Rh,[kh]:Ih,[zh]:Ph,[Lh]:Yr},Bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xd=Math.PI/180,Nh=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Iy(n,e){return(n%e+e)%e}function yd(n,e,t){return(1-t)*n+t*e}function Os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var bp=class bp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bp.prototype.isVector2=!0;var Pe=bp,Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wp=class wp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wp.prototype.isVector3=!0;var z=wp,_d=new z,pg=new Pn,Mp=class Mp{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],y=s[7],b=s[2],S=s[5],T=s[8];return r[0]=a*v+o*x+l*b,r[3]=a*g+o*_+l*S,r[6]=a*m+o*y+l*T,r[1]=c*v+h*x+d*b,r[4]=c*g+h*_+d*S,r[7]=c*m+h*y+d*T,r[2]=u*v+f*x+p*b,r[5]=u*g+f*_+p*S,r[8]=u*m+f*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bd.makeScale(e,t)),this}rotate(e){return Aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bd.makeRotation(-e)),this}translate(e,t){return Aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mp.prototype.isMatrix3=!0;var Ke=Mp,bd=new Ke,mg=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gg=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Py(){let n={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Eo(s.r),s.g=Eo(s.g),s.b=Eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Aa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Aa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ra]:{primaries:e,whitePoint:i,transfer:Dl,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:i,transfer:At,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),n}var pt=Py();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,Fh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fo===void 0&&(fo=Nl("canvas")),fo.width=e.width,fo.height=e.height;let s=fo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ly=0,Ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wd(s[a].image)):r.push(wd(s[a]))}else r=wd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var ky=0,Md=new z,Vn=class n extends Bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=Xt,a=vi,o=Nn,l=Yt,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=Xr(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=op;Vn.DEFAULT_ANISOTROPY=1;var Sp=class Sp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,b=(m+1)/2,S=(h+u)/4,T=(d+v)/4,w=(p+g)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=w/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sp.prototype.isVector4=!0;var _t=Sp,Oh=class extends Bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Vn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Oh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uu=class uu{constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,p,v,g)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/po.setFromMatrixColumn(e,0).length(),r=1/po.setFromMatrixColumn(e,1).length(),a=1/po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zy,e,Dy)}lookAt(e,t,i){let s=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Br.crossVectors(i,Ci),Br.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Br.crossVectors(i,Ci)),Br.normalize(),rh.crossVectors(Ci,Br),s[0]=Br.x,s[4]=rh.x,s[8]=Ci.x,s[1]=Br.y,s[5]=rh.y,s[9]=Ci.y,s[2]=Br.z,s[6]=rh.z,s[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],y=i[11],b=i[15],S=s[0],T=s[4],w=s[8],A=s[12],C=s[1],I=s[5],k=s[9],U=s[13],L=s[2],G=s[6],W=s[10],Y=s[14],ne=s[3],J=s[7],ee=s[11],ae=s[15];return r[0]=a*S+o*C+l*L+c*ne,r[4]=a*T+o*I+l*G+c*J,r[8]=a*w+o*k+l*W+c*ee,r[12]=a*A+o*U+l*Y+c*ae,r[1]=h*S+d*C+u*L+f*ne,r[5]=h*T+d*I+u*G+f*J,r[9]=h*w+d*k+u*W+f*ee,r[13]=h*A+d*U+u*Y+f*ae,r[2]=p*S+v*C+g*L+m*ne,r[6]=p*T+v*I+g*G+m*J,r[10]=p*w+v*k+g*W+m*ee,r[14]=p*A+v*U+g*Y+m*ae,r[3]=x*S+_*C+y*L+b*ne,r[7]=x*T+_*I+y*G+b*J,r[11]=x*w+_*k+y*W+b*ee,r[15]=x*A+_*U+y*Y+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],x=l*f-c*u,_=o*f-c*d,y=o*u-l*d,b=a*f-c*h,S=a*u-l*h,T=a*d-o*h;return t*(v*x-g*_+m*y)-i*(p*x-g*b+m*S)+s*(p*_-v*b+m*T)-r*(p*y-v*S+g*T)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],x=t*o-i*a,_=t*l-s*a,y=t*c-r*a,b=i*l-s*o,S=i*c-r*o,T=s*c-r*l,w=h*v-d*p,A=h*g-u*p,C=h*m-f*p,I=d*g-u*v,k=d*m-f*v,U=u*m-f*g,L=x*U-_*k+y*I+b*C-S*A+T*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*U-l*k+c*I)*G,e[1]=(s*k-i*U-r*I)*G,e[2]=(v*T-g*S+m*b)*G,e[3]=(u*S-d*T-f*b)*G,e[4]=(l*C-a*U-c*A)*G,e[5]=(t*U-s*C+r*A)*G,e[6]=(g*y-p*T-m*_)*G,e[7]=(h*T-u*y+f*_)*G,e[8]=(a*k-o*C+c*w)*G,e[9]=(i*C-t*k-r*w)*G,e[10]=(p*S-v*y+m*x)*G,e[11]=(d*y-h*S-f*x)*G,e[12]=(o*A-a*I-l*w)*G,e[13]=(t*I-i*A+s*w)*G,e[14]=(v*_-p*b-g*x)*G,e[15]=(h*b-d*_+u*x)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,g=a*d,m=o*d,x=l*c,_=l*h,y=l*d,b=i.x,S=i.y,T=i.z;return s[0]=(1-(v+m))*b,s[1]=(f+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+_)*T,s[9]=(g-x)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=po.set(s[0],s[1],s[2]).length(),o=po.set(s[4],s[5],s[6]).length(),l=po.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ms.copy(this);let c=1/a,h=1/o,d=1/l;return ms.elements[0]*=c,ms.elements[1]*=c,ms.elements[2]*=c,ms.elements[4]*=h,ms.elements[5]*=h,ms.elements[6]*=h,ms.elements[8]*=d,ms.elements[9]*=d,ms.elements[10]*=d,t.setFromRotationMatrix(ms),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ys,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ys)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ul)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ys,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ys)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ul)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};uu.prototype.isMatrix4=!0;var gt=uu,po=new z,ms=new gt,zy=new z(0,0,0),Dy=new z(1,1,1),Br=new z,rh=new z,Ci=new z,vg=new gt,xg=new Pn,_s=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xg.setFromEuler(this),this.setFromQuaternion(xg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var Ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uy=0,yg=new z,mo=new Pn,hr=new gt,ah=new z,Rl=new z,Ny=new z,Fy=new Pn,_g=new z(1,0,0),bg=new z(0,1,0),wg=new z(0,0,1),Mg={type:"added"},Oy={type:"removed"},go={type:"childadded",child:null},Sd={type:"childremoved",child:null},Li=class n extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new _s,i=new Pn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ke}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(bg,e)}rotateZ(e){return this.rotateOnAxis(wg,e)}translateOnAxis(e,t){return yg.copy(e).applyQuaternion(this.quaternion),this.position.add(yg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(bg,e)}translateZ(e){return this.translateOnAxis(wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ah.copy(e):ah.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(Rl,ah,this.up):hr.lookAt(ah,Rl,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(hr),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mg),go.child=e,this.dispatchEvent(go),go.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oy),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mg),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,e,Ny),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,Fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Li.DEFAULT_UP=new z(0,1,0);Li.DEFAULT_MATRIX_AUTO_UPDATE=!0;Li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ea=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},By={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ea,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ea,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ea,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(By)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ea;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},v1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},oh={h:0,s:0,l:0};function Td(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Iy(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Td(a,r,e+1/3),this.g=Td(a,r,e),this.b=Td(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pi){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){let i=v1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return pt.workingToColorSpace($n.copy(this),e),Math.round(ct($n.r*255,0,255))*65536+Math.round(ct($n.g*255,0,255))*256+Math.round(ct($n.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Pi){pt.workingToColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(oh);let i=yd(Hr.h,oh.h,t),s=yd(Hr.s,oh.s,t),r=yd(Hr.l,oh.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new xt;xt.NAMES=v1;var bs=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=new z,ur=new z,Ed=new z,fr=new z,vo=new z,xo=new z,Sg=new z,Ad=new z,Rd=new z,Cd=new z,Id=new _t,Pd=new _t,Ld=new _t,qr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gs.subVectors(e,t),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gs.subVectors(s,t),ur.subVectors(i,t),Ed.subVectors(e,t);let a=gs.dot(gs),o=gs.dot(ur),l=gs.dot(Ed),c=ur.dot(ur),h=ur.dot(Ed),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fr.x),l.addScaledVector(a,fr.y),l.addScaledVector(o,fr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Id.setScalar(0),Pd.setScalar(0),Ld.setScalar(0),Id.fromBufferAttribute(e,t),Pd.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Id,r.x),a.addScaledVector(Pd,r.y),a.addScaledVector(Ld,r.z),a}static isFrontFacing(e,t,i,s){return gs.subVectors(i,t),ur.subVectors(e,t),gs.cross(ur).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gs.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),gs.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;vo.subVectors(s,i),xo.subVectors(r,i),Ad.subVectors(e,i);let l=vo.dot(Ad),c=xo.dot(Ad);if(l<=0&&c<=0)return t.copy(i);Rd.subVectors(e,s);let h=vo.dot(Rd),d=xo.dot(Rd);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(vo,a);Cd.subVectors(e,r);let f=vo.dot(Cd),p=xo.dot(Cd);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(xo,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Sg.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Sg,o);let m=1/(g+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(vo,a).addScaledVector(xo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hs=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vs):vs.fromBufferAttribute(r,a),vs.applyMatrix4(e.matrixWorld),this.expandByPoint(vs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lh.copy(i.boundingBox)),lh.applyMatrix4(e.matrixWorld),this.union(lh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vs),vs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cl),ch.subVectors(this.max,Cl),yo.subVectors(e.a,Cl),_o.subVectors(e.b,Cl),bo.subVectors(e.c,Cl),Gr.subVectors(_o,yo),Vr.subVectors(bo,_o),wa.subVectors(yo,bo);let t=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-wa.z,wa.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,wa.z,0,-wa.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-wa.y,wa.x,0];return!kd(t,yo,_o,bo,ch)||(t=[1,0,0,0,1,0,0,0,1],!kd(t,yo,_o,bo,ch))?!1:(hh.crossVectors(Gr,Vr),t=[hh.x,hh.y,hh.z],kd(t,yo,_o,bo,ch))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new z,new z,new z,new z,new z,new z,new z,new z],vs=new z,lh=new Hs,yo=new z,_o=new z,bo=new z,Gr=new z,Vr=new z,wa=new z,Cl=new z,ch=new z,hh=new z,Ma=new z;function kd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ma.fromArray(n,r);let o=s.x*Math.abs(Ma.x)+s.y*Math.abs(Ma.y)+s.z*Math.abs(Ma.z),l=e.dot(Ma),c=t.dot(Ma),h=i.dot(Ma);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mn=new z,uh=new Pe,Hy=0,Ft=class extends Bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mp,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uh.fromBufferAttribute(this,t),uh.applyMatrix3(e),this.setXY(t,uh.x,uh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Os(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Os(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Os(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Hl=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gy=new Hs,Il=new z,zd=new z,ws=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Il.subVectors(e,this.center);let t=Il.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Il,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Il.copy(e.center).add(zd)),this.expandByPoint(Il.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vy=0,Xi=new gt,Dd=new Li,wo=new z,Ii=new Hs,Pl=new Hs,Un=new z,wt=class n extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ry(e)?Hl:Bl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pl.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(Ii.min,Pl.min),Ii.expandByPoint(Un),Un.addVectors(Ii.max,Pl.max),Ii.expandByPoint(Un)):(Ii.expandByPoint(Pl.min),Ii.expandByPoint(Pl.max))}Ii.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(wo.fromBufferAttribute(e,c),Un.add(wo)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new z,l[w]=new z;let c=new z,h=new z,d=new z,u=new Pe,f=new Pe,p=new Pe,v=new z,g=new z;function m(w,A,C){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),u.fromBufferAttribute(r,w),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),o[w].add(v),o[A].add(v),o[C].add(v),l[w].add(g),l[A].add(g),l[C].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let w=0,A=x.length;w<A;++w){let C=x[w],I=C.start,k=C.count;for(let U=I,L=I+k;U<L;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new z,y=new z,b=new z,S=new z;function T(w){b.fromBufferAttribute(s,w),S.copy(b);let A=o[w];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),y.crossVectors(S,A);let I=y.dot(l[w])<0?-1:1;a.setXYZW(w,_.x,_.y,_.z,I)}for(let w=0,A=x.length;w<A;++w){let C=x[w],I=C.start,k=C.count;for(let U=I,L=I+k;U<L;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ft(u,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mp,this.updateRanges=[],this.version=0,this.uuid=Xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},si=new z,Zi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Os(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Os(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Os(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Os(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ud=new z,Wy=new z,qy=new Ke,xs=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ud.subVectors(i,t).cross(Wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ud),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qy.getNormalMatrix(e),s=this.coplanarPoint(Ud).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xy=0,Zr=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=ko,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ka,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ah,this.stencilZFail=Ah,this.stencilZPass=Ah,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pr=new z,Nd=new z,fh=new z,dh=new z,Gl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nd.copy(e).add(t).multiplyScalar(.5),fh.copy(t).sub(e).normalize(),dh.copy(this.origin).sub(Nd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fh),o=dh.dot(this.direction),l=-dh.dot(fh),c=dh.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nd).addScaledVector(fh,u),f}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),s=pr.dot(pr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,x=i.y-a.y,_=i.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),T,w,A,C,I,k,U,L,G,W,Y,ne;if(y>=b&&y>=S?(A=l,k=d,G=p,ne=m,l>=0?(T=c,w=h,C=u,I=f,U=v,L=g,W=x,Y=_):(T=h,w=c,C=f,I=u,U=g,L=v,W=_,Y=x)):b>=S?(A=c,k=u,G=v,ne=x,c>=0?(T=h,w=l,C=f,I=d,U=g,L=p,W=_,Y=m):(T=l,w=h,C=d,I=f,U=p,L=g,W=m,Y=_)):(A=h,k=f,G=g,ne=_,h>=0?(T=l,w=c,C=d,I=u,U=p,L=v,W=m,Y=x):(T=c,w=l,C=u,I=d,U=v,L=p,W=x,Y=m)),A===0)return null;let J=T/A,ee=w/A,ae=1/A,Ue=C-J*k,Ae=I-ee*k,Lt=U-J*G,rt=L-ee*G,mt=W-J*ne,$=Y-ee*ne,se=mt*rt-$*Lt,Re=Ue*$-Ae*mt,je=Lt*Ae-rt*Ue;if(s){if(se<0||Re<0||je<0)return null}else if((se<0||Re<0||je<0)&&(se>0||Re>0||je>0))return null;let Ee=se+Re+je;if(Ee===0)return null;let it=ae*(se*k+Re*G+je*ne);return(Ee>0?it<0:it>0)?null:this.at(it/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vl=class extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tg=new gt,Sa=new Gl,ph=new ws,Eg=new z,mh=new z,gh=new z,vh=new z,Fd=new z,xh=new z,Ag=new z,yh=new z,ot=class extends Li{constructor(e=new wt,t=new Vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Fd.fromBufferAttribute(d,e),a?xh.addScaledVector(Fd,h):xh.addScaledVector(Fd.sub(t),h))}t.add(xh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ph.copy(i.boundingSphere),ph.applyMatrix4(r),Sa.copy(e.ray).recast(e.near),!(ph.containsPoint(Sa.origin)===!1&&(Sa.intersectSphere(ph,Eg)===null||Sa.origin.distanceToSquared(Eg)>(e.far-e.near)**2))&&(Tg.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(Tg),!(i.boundingBox!==null&&Sa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=_;y<b;y+=3){let S=o.getX(y),T=o.getX(y+1),w=o.getX(y+2);s=_h(this,m,e,i,c,h,d,S,T,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=_h(this,a,e,i,c,h,d,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=_;y<b;y+=3){let S=y,T=y+1,w=y+2;s=_h(this,m,e,i,c,h,d,S,T,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,y=g+2;s=_h(this,a,e,i,c,h,d,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yy(n,e,t,i,s,r,a,o){let l;if(e.side===Wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;yh.copy(o),yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yh);return c<t.near||c>t.far?null:{distance:c,point:yh.clone(),object:n}}function _h(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,mh),n.getVertexPosition(l,gh),n.getVertexPosition(c,vh);let h=Yy(n,e,t,i,mh,gh,vh,Ag);if(h){let d=new z;qr.getBarycoord(Ag,mh,gh,vh,d),s&&(h.uv=qr.getInterpolatedAttribute(s,o,l,c,d,new Pe)),r&&(h.uv1=qr.getInterpolatedAttribute(r,o,l,c,d,new Pe)),a&&(h.normal=qr.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};qr.getNormal(mh,gh,vh,u.normal),h.face=u,h.barycoord=d}return h}var Jr=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ln,h=ln,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ta=new ws,Zy=new Pe(.5,.5),bh=new z,Ia=class{constructor(e=new xs,t=new xs,i=new xs,s=new xs,r=new xs,a=new xs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ys,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-p,b-x).normalize(),s[1].setComponents(c+a,f+h,m+p,b+x).normalize(),s[2].setComponents(c+o,f+d,m+v,b+_).normalize(),s[3].setComponents(c-o,f-d,m-v,b-_).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,f-u,m-g,b-y).normalize();else if(s[4].setComponents(c-l,f-u,m-g,b-y).normalize(),t===ys)s[5].setComponents(c+l,f+u,m+g,b+y).normalize();else if(t===Ul)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ta)}intersectsSprite(e){Ta.center.set(0,0,0);let t=Zy.distanceTo(e.center);return Ta.radius=.7071067811865476+t,Ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ta)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bh.x=s.normal.x>0?e.max.x:e.min.x,bh.y=s.normal.y>0?e.max.y:e.min.y,bh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hh=class extends Zr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rg=new gt,Yd=new Gl,wh=new ws,Mh=new z,Kr=class extends Li{constructor(e=new wt,t=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wh.copy(i.boundingSphere),wh.applyMatrix4(s),wh.radius+=r,e.ray.intersectsSphere(wh)===!1)return;Rg.copy(s).invert(),Yd.copy(e.ray).applyMatrix4(Rg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let g=c.getX(p);Mh.fromBufferAttribute(d,g),Cg(Mh,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Mh.fromBufferAttribute(d,p),Cg(Mh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cg(n,e,t,i,s,r,a){let o=Yd.distanceSqToPoint(n);if(o<t){let l=new z;Yd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Io=class extends Vn{constructor(e,t,i,s,r,a,o,l,c,h,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Wl=class extends Io{constructor(e,t,i,s,r,a){super(e,t,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=gi,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends Vn{constructor(e=[],t=ta,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends Vn{constructor(e,t,i=Ui,s,r,a,o=ln,l=ln,c,h=Yi,d=1){if(h!==Yi&&h!==na)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gh=class extends Gs{constructor(e,t=Ui,i=ta,s,r,a=ln,o=ln,l,c=Yi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xl=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$r=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2));function p(v,g,m,x,_,y,b,S,T,w,A){let C=y/T,I=b/w,k=y/2,U=b/2,L=S/2,G=T+1,W=w+1,Y=0,ne=0,J=new z;for(let ee=0;ee<W;ee++){let ae=ee*I-U;for(let Ue=0;Ue<G;Ue++){let Ae=Ue*C-k;J[v]=Ae*x,J[g]=ae*_,J[m]=L,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),d.push(Ue/T),d.push(1-ee/w),Y+=1}}for(let ee=0;ee<w;ee++)for(let ae=0;ae<T;ae++){let Ue=u+ae+G*ee,Ae=u+ae+G*(ee+1),Lt=u+(ae+1)+G*(ee+1),rt=u+(ae+1)+G*ee;l.push(Ue,Ae,rt),l.push(Ae,Lt,rt),ne+=6}o.addGroup(f,ne,A),f+=ne,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ji=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=i/2,m=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function x(){let y=new z,b=new z,S=0,T=(t-e)/i;for(let w=0;w<=r;w++){let A=[],C=w/r,I=C*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,L=U*l+o,G=Math.sin(L),W=Math.cos(L);b.x=I*G,b.y=-C*i+g,b.z=I*W,d.push(b.x,b.y,b.z),y.set(G,T,W).normalize(),u.push(y.x,y.y,y.z),f.push(U,1-C),A.push(p++)}v.push(A)}for(let w=0;w<s;w++)for(let A=0;A<r;A++){let C=v[A][w],I=v[A+1][w],k=v[A+1][w+1],U=v[A][w+1];(e>0||A!==0)&&(h.push(C,I,U),S+=3),(t>0||A!==r-1)&&(h.push(I,k,U),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let b=p,S=new Pe,T=new z,w=0,A=y===!0?e:t,C=y===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),p++;let I=p;for(let k=0;k<=s;k++){let L=k/s*l+o,G=Math.cos(L),W=Math.sin(L);T.x=A*W,T.y=g*C,T.z=A*G,d.push(T.x,T.y,T.z),u.push(0,C,0),S.x=G*.5+.5,S.y=W*.5*C+.5,f.push(S.x,S.y),p++}for(let k=0;k<s;k++){let U=b+k,L=I+k;y===!0?h.push(L,L+1,U):h.push(L+1,L,U),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class n extends Ji{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vh=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new z,y=new z,b=new z;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],y),f(t[S+2],b),l(_,y,b,x)}function l(x,_,y,b){let S=b+1,T=[];for(let w=0;w<=S;w++){T[w]=[];let A=x.clone().lerp(y,w/S),C=_.clone().lerp(y,w/S),I=S-w;for(let k=0;k<=I;k++)k===0&&w===S?T[w][k]=A:T[w][k]=A.clone().lerp(C,k/I)}for(let w=0;w<S;w++)for(let A=0;A<2*(S-w)-1;A++){let C=Math.floor(A/2);A%2===0?(u(T[w][C+1]),u(T[w+1][C]),u(T[w][C])):(u(T[w][C+1]),u(T[w+1][C+1]),u(T[w+1][C]))}}function c(x){let _=new z;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new z;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;a.push(y,1-b)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],b=a[x+4],S=Math.max(_,y,b),T=Math.min(_,y,b);S>.9&&T<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let x=new z,_=new z,y=new z,b=new z,S=new Pe,T=new Pe,w=new Pe;for(let A=0,C=0;A<r.length;A+=9,C+=6){x.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(a[C+0],a[C+1]),T.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),b.copy(x).add(_).add(y).divideScalar(3);let I=g(b);v(S,C+0,x,I),v(T,C+2,_,I),v(w,C+4,y,I)}}function v(x,_,y,b){b<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new gt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yl=class extends Ki{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wh=class extends Yl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ig=new z,Pg=new z,Od=new gp,Bd=new gp,Hd=new gp,Po=class extends Ki{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pg.subVectors(s[0],s[1]).add(s[0]),c=Pg);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ig.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ig),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Od.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Bd.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),Hd.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Od.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Bd.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Hd.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Od.calc(l),Bd.calc(l),Hd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Jy(n,e){let t=1-n;return t*t*e}function Ky(n,e){return 2*(1-n)*n*e}function $y(n,e){return n*n*e}function Ll(n,e,t,i){return Jy(n,e)+Ky(n,t)+$y(n,i)}function jy(n,e){let t=1-n;return t*t*t*e}function Qy(n,e){let t=1-n;return 3*t*t*n*e}function e2(n,e){return 3*(1-n)*n*n*e}function t2(n,e){return n*n*n*e}function kl(n,e,t,i,s){return jy(n,e)+Qy(n,t)+e2(n,i)+t2(n,s)}var qh=class extends Ki{constructor(e=new Pe,t=new Pe,i=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(kl(e,s.x,r.x,a.x,o.x),kl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xh=class extends Ki{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(kl(e,s.x,r.x,a.x,o.x),kl(e,s.y,r.y,a.y,o.y),kl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yh=class extends Ki{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zh=class extends Ki{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jh=class extends Ki{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ll(e,s.x,r.x,a.x),Ll(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends Ki{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ll(e,s.x,r.x,a.x),Ll(e,s.y,r.y,a.y),Ll(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kh=class extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Lg(o,l.x,c.x,h.x,d.x),Lg(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},n2=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Po,CubicBezierCurve:qh,CubicBezierCurve3:Xh,EllipseCurve:Yl,LineCurve:Yh,LineCurve3:Zh,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:Zl,SplineCurve:Kh});var Pa=class n extends Vh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jl=class n extends wt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new z,u=new Pe,f=new z,p=new z,v=new z,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){let _=i+x*h*s,y=Math.sin(_),b=Math.cos(_);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*b,a.push(d.x,d.y,d.z),u.x=x/t,u.y=S/(e.length-1),o.push(u.x,u.y);let T=l[3*S+0]*y,w=l[3*S+1],A=l[3*S+0]*b;c.push(T,w,A)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,b=y,S=y+e.length,T=y+e.length+1,w=y+1;r.push(b,S,w),r.push(T,w,S)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ts=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*u-a;for(let _=0;_<c;_++){let y=_*d-r;p.push(y,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,y=x+c*(m+1),b=x+1+c*(m+1),S=x+1+c*m;f.push(_,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Kl=class n extends wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new z,p=new Pe;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let x=m+g,_=x,y=x+i+1,b=x+i+2,S=x+1;o.push(_,y,S),o.push(y,b,S)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vr=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=a+_*o,b=e*Math.cos(y),S=Math.sqrt(e*e-b*b),T=0;m===0&&a===0?T=.5/t:m===i&&l===Math.PI&&(T=-.5/t);for(let w=0;w<=t;w++){let A=w/t,C=s+A*r;d.x=-S*Math.cos(C),d.y=b,d.z=S*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+T,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let _=h[m][x+1],y=h[m][x],b=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(_,y,S),(m!==i-1||l<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,p=new z;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,_=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var $l=class n extends wt{constructor(e=new Zl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Pe,h=new z,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),m()}function g(_){h=e.getPointAt(_/t,h);let y=a.normals[_],b=a.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,w=Math.sin(T),A=-Math.cos(T);l.x=A*y.x+w*b.x,l.y=A*y.y+w*b.y,l.z=A*y.z+w*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),T=(s+1)*_+y,w=(s+1)*(_-1)+y;p.push(b,S,w),p.push(S,T,w)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new n2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Da(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(kg(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(kg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=Da(n[t]);for(let s in i)e[s]=i[s]}return e}function kg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function i2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var x1={clone:Da,merge:ei},s2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s2,this.fragmentShader=r2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Da(e.uniforms),this.uniformsGroups=i2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Es=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $h=class extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jh=class extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var jr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qh=class extends jr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qd:r=e,o=2*t-i;break;case Xd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:a=e,l=2*i-t;break;case Xd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+x*a[c+b]+_*a[l+b]+y*a[d+b];return r}},eu=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},tu=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nu=class extends jr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(s-t),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*u+p*2,x=d[m],_=d[m+1],y=e*u+p*2,b=h[y],S=h[y+1],T=o2(i,t,x,b,s);r[p]=y1(T,v,_,S,g)}return r}};function y1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function a2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function o2(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=y1(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=a2(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Gd(e.settings)&&(i.settings={inTangents:Mo(e.settings.inTangents,Array),outTangents:Mo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zl:t=this.InterpolantFactoryMethodDiscrete;break;case Uh:t=this.InterpolantFactoryMethodLinear;break;case Eh:t=this.InterpolantFactoryMethodSmooth;break;case Vd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zl;case this.InterpolantFactoryMethodLinear:return Uh;case this.InterpolantFactoryMethodSmooth:return Eh;case this.InterpolantFactoryMethodBezier:return Vd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Gd(this.settings)&&(zg(this.settings.inTangents,e),zg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Eh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Gd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Uh;var Qr=class extends zi{constructor(e,t,i){super(e,t,i)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=zl;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};iu.prototype.ValueTypeName="color";var su=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};su.prototype.ValueTypeName="number";var ru=class extends jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},jl=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName="quaternion";jl.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends zi{constructor(e,t,i){super(e,t,i)}};ea.prototype.ValueTypeName="string";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=zl;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};au.prototype.ValueTypeName="vector";var ou=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_1=new ou,lu=class{constructor(e){this.manager=e!==void 0?e:_1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sh=new z,Th=new Pn,Fs=new z,La=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ys,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,Th,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Th,Fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sh,Th,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Th,Fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wr=new z,Dg=new Pe,Ug=new Pe,jn=class extends La{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nh*2*Math.atan(Math.tan(xd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Ug),t.subVectors(Ug,Dg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vs=class extends La{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ri=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var So=-90,To=1,cu=class extends Li{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(So,To,e,t);s.layers=this.layers,this.add(s);let r=new jn(So,To,e,t);r.layers=this.layers,this.add(r);let a=new jn(So,To,e,t);a.layers=this.layers,this.add(a);let o=new jn(So,To,e,t);o.layers=this.layers,this.add(o);let l=new jn(So,To,e,t);l.layers=this.layers,this.add(l);let c=new jn(So,To,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ys)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hu=class extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xp="\\[\\]\\.:\\/",l2=new RegExp("["+xp+"]","g"),yp="[^"+xp+"]",c2="[^"+xp.replace("\\.","")+"]",h2=/((?:WC+[\/:])*)/.source.replace("WC",yp),u2=/(WCOD+)?/.source.replace("WCOD",c2),f2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yp),d2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yp),p2=new RegExp("^"+h2+u2+f2+d2+"$"),m2=["material","materials","bones","map"],Zd=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l2,"")}static parseTrackName(e){let t=p2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Zd;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ST=new Float32Array(1);var Tp=class Tp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Tp.prototype.isMatrix2=!0;var Jd=Tp;function _p(n,e,t,i){let s=g2(i);switch(t){case fp:return n*e;case ac:return n*e/s.components*s.byteLength;case _u:return n*e/s.components*s.byteLength;case qs:return n*e*2/s.components*s.byteLength;case bu:return n*e*2/s.components*s.byteLength;case dp:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case wu:return n*e*4/s.components*s.byteLength;case oc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:case Eu:return Math.max(n,16)*Math.max(e,8)/4;case Mu:case Tu:return Math.max(n,8)*Math.max(e,8)/2;case Au:case Ru:case Iu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cu:case uc:case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wu:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fc:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g2(n){switch(n){case Yt:case lp:return{byteLength:1,components:1};case zo:case cp:case Ni:return{byteLength:2,components:1};case xu:case yu:return{byteLength:2,components:4};case Ui:case vu:case Qn:return{byteLength:4,components:1};case hp:case up:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function G1(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function x2(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var y2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_2=`#ifdef USE_ALPHAHASH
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
#endif`,b2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T2=`#ifdef USE_AOMAP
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
#endif`,E2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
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
#endif`,R2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L2=`#ifdef USE_IRIDESCENCE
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
#endif`,k2=`#ifdef USE_BUMPMAP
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
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G2=`#define PI 3.141592653589793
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
} // validated`,V2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W2=`vec3 transformedNormal = objectNormal;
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
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J2="gl_FragColor = linearToOutputTexel( gl_FragColor );",K2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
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
#endif`,j2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q2=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ENVMAP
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,v_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sb=`float getShadowMask() {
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
}`,rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,db=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_b=`uniform sampler2D t2D;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`#include <common>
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
}`,Eb=`#if DEPTH_PACKING == 3200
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
}`,Ab=`#define DISTANCE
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
}`,Rb=`#define DISTANCE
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,zb=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Ub=`#define LAMBERT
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
}`,Nb=`#define MATCAP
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
}`,Fb=`#define MATCAP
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
}`,Ob=`#define NORMAL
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
}`,Bb=`#define NORMAL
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
}`,Hb=`#define PHONG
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
}`,Gb=`#define PHONG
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
}`,Vb=`#define STANDARD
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
}`,Wb=`#define STANDARD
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
}`,qb=`#define TOON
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
}`,Xb=`#define TOON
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
}`,Yb=`uniform float size;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Kb=`uniform vec3 color;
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
}`,$b=`uniform float rotation;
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
}`,jb=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:y2,alphahash_pars_fragment:_2,alphamap_fragment:b2,alphamap_pars_fragment:w2,alphatest_fragment:M2,alphatest_pars_fragment:S2,aomap_fragment:T2,aomap_pars_fragment:E2,batching_pars_vertex:A2,batching_vertex:R2,begin_vertex:C2,beginnormal_vertex:I2,bsdfs:P2,iridescence_fragment:L2,bumpmap_pars_fragment:k2,clipping_planes_fragment:z2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:U2,clipping_planes_vertex:N2,color_fragment:F2,color_pars_fragment:O2,color_pars_vertex:B2,color_vertex:H2,common:G2,cube_uv_reflection_fragment:V2,defaultnormal_vertex:W2,displacementmap_pars_vertex:q2,displacementmap_vertex:X2,emissivemap_fragment:Y2,emissivemap_pars_fragment:Z2,colorspace_fragment:J2,colorspace_pars_fragment:K2,envmap_fragment:$2,envmap_common_pars_fragment:j2,envmap_pars_fragment:Q2,envmap_pars_vertex:e_,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:f_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:v_,lights_fragment_begin:x_,lights_fragment_maps:y_,lights_fragment_end:__,lightprobes_pars_fragment:b_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:M_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:T_,map_fragment:E_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:k_,morphnormal_vertex:z_,morphtarget_pars_vertex:D_,morphtarget_vertex:U_,normal_fragment_begin:N_,normal_fragment_maps:F_,normal_pars_fragment:O_,normal_pars_vertex:B_,normal_vertex:H_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:J_,project_vertex:K_,dithering_fragment:$_,dithering_pars_fragment:j_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:eb,shadowmap_pars_fragment:tb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:sb,skinbase_vertex:rb,skinning_pars_vertex:ab,skinning_vertex:ob,skinnormal_vertex:lb,specularmap_fragment:cb,specularmap_pars_fragment:hb,tonemapping_fragment:ub,tonemapping_pars_fragment:fb,transmission_fragment:db,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:vb,worldpos_vertex:xb,background_vert:yb,background_frag:_b,backgroundCube_vert:bb,backgroundCube_frag:wb,cube_vert:Mb,cube_frag:Sb,depth_vert:Tb,depth_frag:Eb,distance_vert:Ab,distance_frag:Rb,equirect_vert:Cb,equirect_frag:Ib,linedashed_vert:Pb,linedashed_frag:Lb,meshbasic_vert:kb,meshbasic_frag:zb,meshlambert_vert:Db,meshlambert_frag:Ub,meshmatcap_vert:Nb,meshmatcap_frag:Fb,meshnormal_vert:Ob,meshnormal_frag:Bb,meshphong_vert:Hb,meshphong_frag:Gb,meshphysical_vert:Vb,meshphysical_frag:Wb,meshtoon_vert:qb,meshtoon_frag:Xb,points_vert:Yb,points_frag:Zb,shadow_vert:Jb,shadow_frag:Kb,sprite_vert:$b,sprite_frag:jb},_e={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Zs={basic:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ei([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ei([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new xt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ei([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ei([_e.points,_e.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ei([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ei([_e.common,_e.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ei([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ei([_e.sprite,_e.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:ei([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:ei([_e.lights,_e.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Zs.physical={uniforms:ei([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var $u={r:0,b:0,g:0},Qb=new gt,V1=new Ke;V1.set(-1,0,0,0,1,0,0,0,1);function ew(n,e,t,i,s,r){let a=new xt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function p(x){let _=!1,y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,_){let y=f(_);y&&(y.isCubeTexture||y.mapping===sc)?(c===void 0&&(c=new ot(new $r(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Da(Zs.backgroundCube.uniforms),vertexShader:Zs.backgroundCube.vertexShader,fragmentShader:Zs.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V1),c.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ot(new Ts(2,2),new ki({name:"BackgroundMaterial",uniforms:Da(Zs.background.uniforms),vertexShader:Zs.background.vertexShader,fragmentShader:Zs.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB($u,vp(n)),t.buffers.color.setClear($u.r,$u.g,$u.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:v,dispose:m}}function tw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,k,U,L,G){let W=!1,Y=d(I,L,U,k);r!==Y&&(r=Y,c(r.object)),W=f(I,L,U,G),W&&p(I,L,U,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(I,k,U,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,k,U,L){let G=L.wireframe===!0,W=i[k.id];W===void 0&&(W={},i[k.id]=W);let Y=I.isInstancedMesh===!0?I.id:0,ne=W[Y];ne===void 0&&(ne={},W[Y]=ne);let J=ne[U.id];J===void 0&&(J={},ne[U.id]=J);let ee=J[G];return ee===void 0&&(ee=u(l()),J[G]=ee),ee}function u(I){let k=[],U=[],L=[];for(let G=0;G<t;G++)k[G]=0,U[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,k,U,L){let G=r.attributes,W=k.attributes,Y=0,ne=U.getAttributes();for(let J in ne)if(ne[J].location>=0){let ae=G[J],Ue=W[J];if(Ue===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Ue=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Ue=I.instanceColor)),ae===void 0||ae.attribute!==Ue||Ue&&ae.data!==Ue.data)return!0;Y++}return r.attributesNum!==Y||r.index!==L}function p(I,k,U,L){let G={},W=k.attributes,Y=0,ne=U.getAttributes();for(let J in ne)if(ne[J].location>=0){let ae=W[J];ae===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));let Ue={};Ue.attribute=ae,ae&&ae.data&&(Ue.data=ae.data),G[J]=Ue,Y++}r.attributes=G,r.attributesNum=Y,r.index=L}function v(){let I=r.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function g(I){m(I,0)}function m(I,k){let U=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;U[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),G[I]!==k&&(n.vertexAttribDivisor(I,k),G[I]=k)}function x(){let I=r.newAttributes,k=r.enabledAttributes;for(let U=0,L=k.length;U<L;U++)k[U]!==I[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function _(I,k,U,L,G,W,Y){Y===!0?n.vertexAttribIPointer(I,k,U,G,W):n.vertexAttribPointer(I,k,U,L,G,W)}function y(I,k,U,L){v();let G=L.attributes,W=U.getAttributes(),Y=k.defaultAttributeValues;for(let ne in W){let J=W[ne];if(J.location>=0){let ee=G[ne];if(ee===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let ae=ee.normalized,Ue=ee.itemSize,Ae=e.get(ee);if(Ae===void 0)continue;let Lt=Ae.buffer,rt=Ae.type,mt=Ae.bytesPerElement,$=rt===n.INT||rt===n.UNSIGNED_INT||ee.gpuType===vu;if(ee.isInterleavedBufferAttribute){let se=ee.data,Re=se.stride,je=ee.offset;if(se.isInstancedInterleavedBuffer){for(let Ee=0;Ee<J.locationSize;Ee++)m(J.location+Ee,se.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)g(J.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Ee=0;Ee<J.locationSize;Ee++)_(J.location+Ee,Ue/J.locationSize,rt,ae,Re*mt,(je+Ue/J.locationSize*Ee)*mt,$)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<J.locationSize;se++)m(J.location+se,ee.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<J.locationSize;se++)g(J.location+se);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let se=0;se<J.locationSize;se++)_(J.location+se,Ue/J.locationSize,rt,ae,Ue*mt,Ue/J.locationSize*se*mt,$)}}else if(Y!==void 0){let ae=Y[ne];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(J.location,ae);break;case 3:n.vertexAttrib3fv(J.location,ae);break;case 4:n.vertexAttrib4fv(J.location,ae);break;default:n.vertexAttrib1fv(J.location,ae)}}}}x()}function b(){A();for(let I in i){let k=i[I];for(let U in k){let L=k[U];for(let G in L){let W=L[G];for(let Y in W)h(W[Y].object),delete W[Y];delete L[G]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let U in k){let L=k[U];for(let G in L){let W=L[G];for(let Y in W)h(W[Y].object),delete W[Y];delete L[G]}}delete i[I.id]}function T(I){for(let k in i){let U=i[k];for(let L in U){let G=U[L];if(G[I.id]===void 0)continue;let W=G[I.id];for(let Y in W)h(W[Y].object),delete W[Y];delete G[I.id]}}}function w(I){for(let k in i){let U=i[k],L=I.isInstancedMesh===!0?I.id:0,G=U[L];if(G!==void 0){for(let W in G){let Y=G[W];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete G[W]}delete U[L],Object.keys(U).length===0&&delete i[k]}}}function A(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function nw(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Nn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let w=T===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Yt&&T!==Qn&&!w&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:b,samples:S}}function sw(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xs,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,y=m.clippingState||null;l.value=y,y=h(p,u,_,f);for(let b=0;b!==_;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ho=4,rw=6,aw=20,ow=256,dc=new Vs,b1=new xt,Ep=null,Ap=0,Rp=0,Cp=!1,lw=new z,Ua=new z,Qu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=lw}=r;Ep=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ep,Ap,Rp),this._renderer.xr.enabled=Cp,e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ta||e.mapping===za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ep=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Ni,format:Nn,colorSpace:Ra,depthBuffer:!1},s=w1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w1(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=cw(r)),this._blurMaterial=uw(r,e,t),this._ggxMaterial=hw(r,e,t)}return s}_compileMaterial(e){let t=new ot(new wt,e);this._renderer.compile(t,dc)}_sceneToCubeUV(e,t,i,s,r){let l=new jn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(b1),d.toneMapping=Di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ot(new $r,new Vl({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,m=!0):(g.color.copy(b1),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;Bo(s,y*b,_>2?b:0,b,b),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ta||e.mapping===za;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=S1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M1());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Bo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,dc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:p}=this,v=this._sizeLods[i],g=3*v*(i>p-Ho?i-p+Ho:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,Bo(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(o,dc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Bo(e,g,m,3*v,2*v),s.setRenderTarget(e),s.render(o,dc)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Ho?s-this._lodMax+Ho:0),u=4*(this._cubeSize-h);Bo(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(l,dc)}};function cw(n){let e=[],t=[],i=n,s=n-Ho+1+rw;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,p=new Float32Array(f*u*d),v=new Float32Array(f*u*d);for(let m=0;m<d;m++){let x=m%3*2/3-1,_=m>2?0:-1,y=[x,_,0,x+2/3,_,0,x+2/3,_+1,0,x,_,0,x+2/3,_+1,0,x,_+1,0];p.set(y,f*u*m);for(let b=0;b<u;b++){let S=h[b*2]*2-1,T=h[b*2+1]*2-1;m===0?Ua.set(1,T,S):m===1?Ua.set(-S,1,-T):m===2?Ua.set(-S,T,1):m===3?Ua.set(-1,T,-S):m===4?Ua.set(-S,-1,T):Ua.set(S,T,-1),Ua.toArray(v,(m*u+b)*f)}}let g=new wt;g.setAttribute("position",new Ft(p,f)),g.setAttribute("outputDirection",new Ft(v,f)),t.push(new ot(g,null)),i>Ho&&i--}return{lodMeshes:t,sizeLods:e}}function w1(n,e,t){let i=new mn(n,e,t);return i.texture.mapping=sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function hw(n,e,t){return new ki({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ow,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function uw(n,e,t){return new ki({name:"SphericalGaussianBlur",defines:{SAMPLES:aw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function M1(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function S1(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function nf(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ef=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ql(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:Da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Ws});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=Xt),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function fw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===pu||f===mu)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ef(p.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,p=f===pu||f===mu,v=f===ta||f===za;if(p||v){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Qu(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Qu(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===pu?u.mapping=ta:f===mu&&(u.mapping=za),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function dw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Aa("WebGLRenderer: "+i+" extension not supported."),s}}}function pw(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,v=0;if(p===void 0)return;if(f!==null){let x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){let b=x[_+0],S=x[_+1],T=x[_+2];u.push(b,S,S,T,T,b)}}else{let x=p.array;v=p.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let b=_+0,S=_+1,T=_+2;u.push(b,S,S,T,T,b)}}let g=new(p.count>=65535?Hl:Bl)(u,1);g.version=v;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function mw(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vw(n,e,t){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*d),T=new Ca(S,y,b,d);T.type=Qn,T.needsUpdate=!0;let w=_*4;for(let C=0;C<d;C++){let I=g[C],k=m[C],U=x[C],L=y*b*4*C;for(let G=0;G<I.count;G++){let W=G*w;f===!0&&(s.fromBufferAttribute(I,G),S[L+W+0]=s.x,S[L+W+1]=s.y,S[L+W+2]=s.z,S[L+W+3]=0),p===!0&&(s.fromBufferAttribute(k,G),S[L+W+4]=s.x,S[L+W+5]=s.y,S[L+W+6]=s.z,S[L+W+7]=0),v===!0&&(s.fromBufferAttribute(U,G),S[L+W+8]=s.x,S[L+W+9]=s.y,S[L+W+10]=s.z,S[L+W+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Pe(y,b)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function xw(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var yw={[ep]:"LINEAR_TONE_MAPPING",[tp]:"REINHARD_TONE_MAPPING",[np]:"CINEON_TONE_MAPPING",[ip]:"ACES_FILMIC_TONE_MAPPING",[rp]:"AGX_TONE_MAPPING",[ap]:"NEUTRAL_TONE_MAPPING",[sp]:"CUSTOM_TONE_MAPPING"};function _w(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new wt;c.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new Es({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(c,h),u=new Vs(-1,1,1,-1,0,1),f=null,p=null,v=!1,g,m=null,x=[],_=!1;this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let S=0;S<x.length;S++){let T=x[S];T.setSize&&T.setSize(y,b)}},this.setEffects=function(y){x=y,_=x.length>0&&x[0].isRenderPass===!0;let b=a.width,S=a.height;x.length>0&&o===null&&(o=new mn(b,S,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new mn(b,S,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<x.length;T++){let w=x[T];w.setSize&&w.setSize(b,S)}},this.begin=function(y,b){if(v||y.toneMapping===Di&&x.length===0)return!1;if(m=b,b!==null){let S=b.width,T=b.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Di,!0},this.hasRenderPass=function(){return _},this.end=function(y,b){y.toneMapping=g,v=!0;let S=a,T=o;for(let w=0;w<x.length;w++){let A=x[w];A.enabled!==!1&&(A.render(y,T,S,b),A.needsSwap!==!1&&(S=T,T=T===o?l:o))}if(f!==y.outputColorSpace||p!==y.toneMapping){f=y.outputColorSpace,p=y.toneMapping,h.defines={},pt.getTransfer(f)===At&&(h.defines.SRGB_TRANSFER="");let w=yw[p];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(m),y.render(d,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var W1=new Vn,Lp=new Gs(1,1),q1=new Ca,X1=new Bh,Y1=new ql,T1=[],E1=[],A1=new Float32Array(16),R1=new Float32Array(9),C1=new Float32Array(4);function Vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=T1[s];if(r===void 0&&(r=new Float32Array(s),T1[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sf(n,e){let t=E1[e];t===void 0&&(t=new Int32Array(e),E1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function Tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(Ln(t,i))return;C1.set(i),n.uniformMatrix2fv(this.addr,!1,C1),kn(t,i)}}function Ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(Ln(t,i))return;R1.set(i),n.uniformMatrix3fv(this.addr,!1,R1),kn(t,i)}}function Aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(Ln(t,i))return;A1.set(i),n.uniformMatrix4fv(this.addr,!1,A1),kn(t,i)}}function Rw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function Lw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function Uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lp.compareFunction=t.isReversedDepthBuffer()?Ku:Oo,r=Lp):r=W1,t.setTexture2D(e||r,s)}function Nw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||X1,s)}function Fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Y1,s)}function Ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||q1,s)}function Bw(n){switch(n){case 5126:return bw;case 35664:return ww;case 35665:return Mw;case 35666:return Sw;case 35674:return Tw;case 35675:return Ew;case 35676:return Aw;case 5124:case 35670:return Rw;case 35667:case 35671:return Cw;case 35668:case 35672:return Iw;case 35669:case 35673:return Pw;case 5125:return Lw;case 36294:return kw;case 36295:return zw;case 36296:return Dw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Ow}}function Hw(n,e){n.uniform1fv(this.addr,e)}function Gw(n,e){let t=Vo(e,this.size,2);n.uniform2fv(this.addr,t)}function Vw(n,e){let t=Vo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ww(n,e){let t=Vo(e,this.size,4);n.uniform4fv(this.addr,t)}function qw(n,e){let t=Vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xw(n,e){let t=Vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yw(n,e){let t=Vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zw(n,e){n.uniform1iv(this.addr,e)}function Jw(n,e){n.uniform2iv(this.addr,e)}function Kw(n,e){n.uniform3iv(this.addr,e)}function $w(n,e){n.uniform4iv(this.addr,e)}function jw(n,e){n.uniform1uiv(this.addr,e)}function Qw(n,e){n.uniform2uiv(this.addr,e)}function eM(n,e){n.uniform3uiv(this.addr,e)}function tM(n,e){n.uniform4uiv(this.addr,e)}function nM(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lp:a=W1;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iM(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||X1,r[a])}function sM(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Y1,r[a])}function rM(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||q1,r[a])}function aM(n){switch(n){case 5126:return Hw;case 35664:return Gw;case 35665:return Vw;case 35666:return Ww;case 35674:return qw;case 35675:return Xw;case 35676:return Yw;case 5124:case 35670:return Zw;case 35667:case 35671:return Jw;case 35668:case 35672:return Kw;case 35669:case 35673:return $w;case 5125:return jw;case 36294:return Qw;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}var kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bw(t.type)}},zp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},Dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ip=/(\w+)(\])?(\[|\.)?/g;function I1(n,e){n.seq.push(e),n.map[e.id]=e}function oM(n,e,t){let i=n.name,s=i.length;for(Ip.lastIndex=0;;){let r=Ip.exec(i),a=Ip.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){I1(t,c===void 0?new kp(o,n,e):new zp(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Dp(o),I1(t,d)),t=d}}}var Go=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);oM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function P1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lM=37297,cM=0;function hM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var L1=new Ke;function uM(n){pt._getMatrix(L1,pt.workingColorSpace,n);let e=`mat3( ${L1.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Dl:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function k1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hM(n.getShaderSource(e),o)}else return r}function fM(n,e){let t=uM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var dM={[ep]:"Linear",[tp]:"Reinhard",[np]:"Cineon",[ip]:"ACESFilmic",[rp]:"AgX",[ap]:"Neutral",[sp]:"Custom"};function pM(n,e){let t=dM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new z;function mM(){pt.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function vM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mc(n){return n!==""}function z1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function D1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(n){return n.replace(yM,bM)}var _M=new Map;function bM(n,e){let t=lt[e];if(t===void 0){let i=_M.get(e);if(i!==void 0)t=lt[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Up(t)}var wM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U1(n){return n.replace(wM,MM)}function MM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var SM={[Ql]:"SHADOWMAP_TYPE_PCF",[Lo]:"SHADOWMAP_TYPE_VSM"};function TM(n){return SM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EM={[ta]:"ENVMAP_TYPE_CUBE",[za]:"ENVMAP_TYPE_CUBE",[sc]:"ENVMAP_TYPE_CUBE_UV"};function AM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":EM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var RM={[za]:"ENVMAP_MODE_REFRACTION"};function CM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IM={[Qd]:"ENVMAP_BLENDING_MULTIPLY",[t1]:"ENVMAP_BLENDING_MIX",[n1]:"ENVMAP_BLENDING_ADD"};function PM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":IM[n.combine]||"ENVMAP_BLENDING_NONE"}function LM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=TM(t),c=AM(t),h=CM(t),d=PM(t),u=LM(t),f=gM(t),p=vM(r),v=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mc).join(`
`),m.length>0&&(m+=`
`)):(g=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),m=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?lt.tonemapping_pars_fragment:"",t.toneMapping!==Di?pM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,fM("linearToOutputTexel",t.outputColorSpace),mM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mc).join(`
`)),a=Up(a),a=z1(a,t),a=D1(a,t),o=Up(o),o=z1(o,t),o=D1(o,t),a=U1(a),o=U1(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Xs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+a,y=x+m+o,b=P1(s,s.VERTEX_SHADER,_),S=P1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",G=k.trim(),W=U.trim(),Y=L.trim(),ne=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,S);else{let ee=k1(s,b,"vertex"),ae=k1(s,S,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+ee+`
`+ae)}else G!==""?Ze("WebGLProgram: Program Info Log:",G):(W===""||Y==="")&&(J=!1);J&&(I.diagnostics={runnable:ne,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(b),s.deleteShader(S),w=new Go(s,v),A=xM(s,v)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,lM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}var zM=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fp(e),t.set(e,i)),i}},Fp=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function DM(n){return n===qs||n===uc||n===fc}function UM(n,e,t,i,s,r){let a=new Ol,o=new Np,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w){return l.add(w),w===0?"uv":`uv${w}`}function v(w,A,C,I,k,U){let L=I.fog,G=k.geometry,W=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,Y=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,ne=e.get(w.envMap||W,Y),J=ne&&ne.mapping===sc?ne.image.height:null,ee=f[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&Ze("WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ue=ae!==void 0?ae.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let Lt,rt,mt,$;if(ee){let Wt=Zs[ee];Lt=Wt.vertexShader,rt=Wt.fragmentShader}else{Lt=w.vertexShader,rt=w.fragmentShader;let Wt=o.getVertexShaderStage(w),Tt=o.getFragmentShaderStage(w);o.update(w,Wt,Tt),mt=Wt.id,$=Tt.id}let se=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),je=k.isInstancedMesh===!0,Ee=k.isBatchedMesh===!0,it=!!w.map,fn=!!w.matcap,ut=!!ne,bt=!!w.aoMap,Vt=!!w.lightMap,dt=!!w.bumpMap&&w.wireframe===!1,nn=!!w.normalMap,Dn=!!w.displacementMap,mi=!!w.emissiveMap,on=!!w.metalnessMap,bn=!!w.roughnessMap,B=w.anisotropy>0,Zn=w.clearcoat>0,kt=w.dispersion>0,P=w.retroreflectivity>0,E=w.iridescence>0,V=w.sheen>0,Z=w.transmission>0,j=B&&!!w.anisotropyMap,fe=Zn&&!!w.clearcoatMap,de=Zn&&!!w.clearcoatNormalMap,Q=Zn&&!!w.clearcoatRoughnessMap,ie=E&&!!w.iridescenceMap,pe=E&&!!w.iridescenceThicknessMap,Be=V&&!!w.sheenColorMap,ye=V&&!!w.sheenRoughnessMap,me=!!w.specularMap,He=!!w.specularColorMap,Ye=!!w.specularIntensityMap,tt=Z&&!!w.transmissionMap,O=Z&&!!w.thicknessMap,ge=!!w.gradientMap,te=!!w.alphaMap,ve=w.alphaTest>0,Se=!!w.alphaHash,oe=!!w.extensions,Ve=Di;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Fe={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:rt,defines:w.defines,customVertexShaderID:mt,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&k._colorsTexture!==null,instancing:je,instancingColor:je&&k.instanceColor!==null,instancingMorph:je&&k.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:fn,envMap:ut,envMapMode:ut&&ne.mapping,envMapCubeUVHeight:J,aoMap:bt,lightMap:Vt,bumpMap:dt,normalMap:nn,displacementMap:Dn,emissiveMap:mi,normalMapObjectSpace:nn&&w.normalMapType===r1,normalMapTangentSpace:nn&&w.normalMapType===pp,packedNormalMap:nn&&w.normalMapType===pp&&DM(w.normalMap.format),metalnessMap:on,roughnessMap:bn,anisotropy:B,anisotropyMap:j,clearcoat:Zn,clearcoatMap:fe,clearcoatNormalMap:de,clearcoatRoughnessMap:Q,dispersion:kt,retroreflection:P,iridescence:E,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:V,sheenColorMap:Be,sheenRoughnessMap:ye,specularMap:me,specularColorMap:He,specularIntensityMap:Ye,transmission:Z,transmissionMap:tt,thicknessMap:O,gradientMap:ge,opaque:w.transparent===!1&&w.blending===ko&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:Se,combine:w.combine,mapUv:it&&p(w.map.channel),aoMapUv:bt&&p(w.aoMap.channel),lightMapUv:Vt&&p(w.lightMap.channel),bumpMapUv:dt&&p(w.bumpMap.channel),normalMapUv:nn&&p(w.normalMap.channel),displacementMapUv:Dn&&p(w.displacementMap.channel),emissiveMapUv:mi&&p(w.emissiveMap.channel),metalnessMapUv:on&&p(w.metalnessMap.channel),roughnessMapUv:bn&&p(w.roughnessMap.channel),anisotropyMapUv:j&&p(w.anisotropyMap.channel),clearcoatMapUv:fe&&p(w.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&p(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(w.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&p(w.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(w.sheenRoughnessMap.channel),specularMapUv:me&&p(w.specularMap.channel),specularColorMapUv:He&&p(w.specularColorMap.channel),specularIntensityMapUv:Ye&&p(w.specularIntensityMap.channel),transmissionMapUv:tt&&p(w.transmissionMap.channel),thicknessMapUv:O&&p(w.thicknessMap.channel),alphaMapUv:te&&p(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nn||B),vertexNormals:!!G.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(it||te),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||G.attributes.normal===void 0&&nn===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Ae,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===At,decodeVideoTextureEmissive:mi&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===At,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Gt,flipSided:w.side===Wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:oe&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&w.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function g(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)A.push(C),A.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(m(A,w),x(A,w),A.push(n.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function m(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numSunLights),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numSunLightShadows),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function x(w,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),w.push(a.mask)}function _(w){let A=f[w.type],C;if(A){let I=Zs[A];C=x1.clone(I.uniforms)}else C=w.uniforms;return C}function y(w,A){let C=h.get(A);return C!==void 0?++C.usedTimes:(C=new kM(n,A,w,s),c.push(C),h.set(A,C)),C}function b(w){if(--w.usedTimes===0){let A=c.indexOf(w);c[A]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function S(w){o.remove(w)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:T}}function NM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function FM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function F1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function O1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),e++,x}function l(u,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(u,f,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,f,p,v,g,m){let x=o(u,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||FM),i.length>1&&i.sort(f||F1),s.length>1&&s.sort(f||F1)}function d(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function OM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new O1,n.set(i,[a])):s>=r.length?(a=new O1,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function BM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new xt};break;case"SpotLight":t={position:new z,direction:new z,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function HM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var GM=0;function VM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function WM(n){let e=new BM,t=HM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new gt,a=new gt;function o(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,_=0,y=0,b=0,S=0,T=0,w=0,A=0,C=0;c.sort(VM);for(let k=0,U=c.length;k<U;k++){let L=c[k],G=L.color,W=L.intensity,Y=L.distance,ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qs?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*W,d+=G.g*W,u+=G.b*W;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],W);C++}else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,ae=t.get(L);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[p]=ae,i.sunShadowMap[p]=ne;let Ue=ee.getViewportCount();for(let Ae=0;Ae<Ue;Ae++)i.sunShadowMatrix[v+Ae]=ee.getMatrix(Ae),i.sunShadowCascade[v+Ae]=ee._cascadeData[Ae];v+=Ue,p++}i.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,ae=t.get(L);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=L.shadow.matrix,b++}i.directional[g]=J,g++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(G).multiplyScalar(W),J.distance=Y,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[x]=J;let ee=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,ee.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=ee.matrix,L.castShadow){let ae=t.get(L);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.spotShadow[x]=ae,i.spotShadowMap[x]=ne,T++}x++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(G).multiplyScalar(W),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=J,_++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let ee=L.shadow,ae=t.get(L);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,ae.shadowCameraNear=ee.camera.near,ae.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=ne,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=J,m++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(W),J.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[y]=J,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==T||I.numSpotMaps!==w||I.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=x,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=T,I.numSpotMaps=w,I.numLightProbes=C,i.version=GM++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function B1(n){let e=new WM(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function qM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new B1(n),e.set(s,[o])):r>=a.length?(o=new B1(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],JM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],H1=new gt,pc=new z,Pp=new z;function KM(n,e,t){let i=new Ia,s=new Pe,r=new Pe,a=new _t,o=new $h,l=new jh,c={},h=t.maxTextureSize,d={[$i]:Wn,[Wn]:$i,[Gt]:Gt},u=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:XM,fragmentShader:YM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let m=this.type;this.render=function(S,T,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Og&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ql);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ws),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=m!==this.type;U&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=S.length;L<G;L++){let W=S[L],Y=W.shadow;if(Y===void 0){Ze("WebGLShadowMap:",W,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ne=Y.getFrameExtents();s.multiply(ne),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,Y.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Lo){if(W.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mn(s.x,s.y,{format:qs,type:Ni,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),Y.map.texture.name=W.name+".shadowMap",Y.map.depthTexture=new Gs(s.x,s.y,Qn),Y.map.depthTexture.name=W.name+".shadowMapDepth",Y.map.depthTexture.format=Yi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln}else W.isPointLight?(Y.map=new ef(s.x),Y.map.depthTexture=new Gh(s.x,Ui)):(Y.map=new mn(s.x,s.y),Y.map.depthTexture=new Gs(s.x,s.y,Ui)),Y.map.depthTexture.name=W.name+".shadowMap",Y.map.depthTexture.format=Yi,this.type===Ql?(Y.map.depthTexture.compareFunction=J?Ku:Oo,Y.map.depthTexture.minFilter=Xt,Y.map.depthTexture.magFilter=Xt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ee=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();W.isPointLight!==!0&&Y.updateMatrices(W,w);for(let ae=0;ae<ee;ae++){let Ue=Y.getCamera(ae);if(W.isPointLight){let Ae=Y.camera,Lt=Y.matrix,rt=W.distance||Ae.far;rt!==Ae.far&&(Ae.far=rt,Ae.updateProjectionMatrix()),pc.setFromMatrixPosition(W.matrixWorld),Ae.position.copy(pc),Pp.copy(Ae.position),Pp.add(ZM[ae]),Ae.up.copy(JM[ae]),Ae.lookAt(Pp),Ae.updateMatrixWorld(),Lt.makeTranslation(-pc.x,-pc.y,-pc.z),H1.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(H1,Ae.coordinateSystem,Ae.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(Y.map),n.clear());let Ae=Y.getViewport(ae);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),k.viewport(a)}i=Y.getFrustum(ae),y(T,w,Ue,W,this.type)}Y.isPointLightShadow!==!0&&this.type===Lo&&x(Y,w),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,C,I)};function x(S,T){let w=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:qs,type:Ni}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,w,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,w,f,v,null)}function _(S,T,w,A){let C=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let k=C.uuid,U=T.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let G=L[U];G===void 0&&(G=C.clone(),L[U]=G,T.addEventListener("dispose",b)),C=G}if(C.visible=T.visible,C.wireframe=T.wireframe,A===Lo?C.side=T.shadowSide!==null?T.shadowSide:T.side:C.side=T.shadowSide!==null?T.shadowSide:d[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=w}return C}function y(S,T,w,A,C){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Lo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let U=e.update(S),L=S.material;if(Array.isArray(L)){let G=U.groups;for(let W=0,Y=G.length;W<Y;W++){let ne=G[W],J=L[ne.materialIndex];if(J&&J.visible){let ee=_(S,J,A,C);S.onBeforeShadow(n,S,T,w,U,ee,ne),n.renderBufferDirect(w,null,U,ee,S,ne),S.onAfterShadow(n,S,T,w,U,ee,ne)}}}else if(L.visible){let G=_(S,L,A,C);S.onBeforeShadow(n,S,T,w,U,G,null),n.renderBufferDirect(w,null,U,G,S,null),S.onAfterShadow(n,S,T,w,U,G,null)}}let k=S.children;for(let U=0,L=k.length;U<L;U++)y(k[U],T,w,A,C)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let A=c[w],C=S.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function $M(n,e){function t(){let O=!1,ge=new _t,te=null,ve=new _t(0,0,0,0);return{setMask:function(Se){te!==Se&&!O&&(n.colorMask(Se,Se,Se,Se),te=Se)},setLocked:function(Se){O=Se},setClear:function(Se,oe,Ve,Fe,Wt){Wt===!0&&(Se*=Fe,oe*=Fe,Ve*=Fe),ge.set(Se,oe,Ve,Fe),ve.equals(ge)===!1&&(n.clearColor(Se,oe,Ve,Fe),ve.copy(ge))},reset:function(){O=!1,te=null,ve.set(-1,0,0,0)}}}function i(){let O=!1,ge=!1,te=null,ve=null,Se=null;return{setReversed:function(oe){if(ge!==oe){let Ve=e.get("EXT_clip_control");oe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ge=oe;let Fe=Se;Se=null,this.setClear(Fe)}},getReversed:function(){return ge},setTest:function(oe){oe?se(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(oe){te!==oe&&!O&&(n.depthMask(oe),te=oe)},setFunc:function(oe){if(ge&&(oe=g1[oe]),ve!==oe){switch(oe){case Rh:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Ih:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Ph:n.depthFunc(n.EQUAL);break;case Lh:n.depthFunc(n.GEQUAL);break;case kh:n.depthFunc(n.GREATER);break;case zh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=oe}},setLocked:function(oe){O=oe},setClear:function(oe){Se!==oe&&(Se=oe,ge&&(oe=1-oe),n.clearDepth(oe))},reset:function(){O=!1,te=null,ve=null,Se=null,ge=!1}}}function s(){let O=!1,ge=null,te=null,ve=null,Se=null,oe=null,Ve=null,Fe=null,Wt=null;return{setTest:function(Tt){O||(Tt?se(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Tt){ge!==Tt&&!O&&(n.stencilMask(Tt),ge=Tt)},setFunc:function(Tt,fs,Us){(te!==Tt||ve!==fs||Se!==Us)&&(n.stencilFunc(Tt,fs,Us),te=Tt,ve=fs,Se=Us)},setOp:function(Tt,fs,Us){(oe!==Tt||Ve!==fs||Fe!==Us)&&(n.stencilOp(Tt,fs,Us),oe=Tt,Ve=fs,Fe=Us)},setLocked:function(Tt){O=Tt},setClear:function(Tt){Wt!==Tt&&(n.clearStencil(Tt),Wt=Tt)},reset:function(){O=!1,ge=null,te=null,ve=null,Se=null,oe=null,Ve=null,Fe=null,Wt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,b=null,S=null,T=null,w=new xt(0,0,0),A=0,C=!1,I=null,k=null,U=null,L=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ne=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=ne>=1):J.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=ne>=2);let ee=null,ae={},Ue=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),Lt=new _t().fromArray(Ue),rt=new _t().fromArray(Ae);function mt(O,ge,te,ve){let Se=new Uint8Array(4),oe=n.createTexture();n.bindTexture(O,oe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<te;Ve++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ge+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return oe}let $={};$[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Yr),dt(!1),nn(Kd),se(n.CULL_FACE),bt(Ws);function se(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Re(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function je(O,ge){return u[O]!==ge?(n.bindFramebuffer(O,ge),u[O]=ge,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ee(O,ge){let te=p,ve=!1;if(O){te=f.get(ge),te===void 0&&(te=[],f.set(ge,te));let Se=O.textures;if(te.length!==Se.length||te[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ve=Se.length;oe<Ve;oe++)te[oe]=n.COLOR_ATTACHMENT0+oe;te.length=Se.length,ve=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ve=!0);ve&&n.drawBuffers(te)}function it(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let fn={[ka]:n.FUNC_ADD,[Bg]:n.FUNC_SUBTRACT,[Hg]:n.FUNC_REVERSE_SUBTRACT};fn[Gg]=n.MIN,fn[Vg]=n.MAX;let ut={[du]:n.ZERO,[tc]:n.ONE,[Wg]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[Kg]:n.SRC_ALPHA_SATURATE,[Zg]:n.DST_COLOR,[Xg]:n.DST_ALPHA,[qg]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[Jg]:n.ONE_MINUS_DST_COLOR,[Yg]:n.ONE_MINUS_DST_ALPHA,[$g]:n.CONSTANT_COLOR,[jg]:n.ONE_MINUS_CONSTANT_COLOR,[Qg]:n.CONSTANT_ALPHA,[e1]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(O,ge,te,ve,Se,oe,Ve,Fe,Wt,Tt){if(O===Ws){g===!0&&(Re(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),O!==fu){if(O!==m||Tt!==C){if((x!==ka||b!==ka)&&(n.blendEquation(n.FUNC_ADD),x=ka,b=ka),Tt)switch(O){case ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFunc(n.ONE,n.ONE);break;case $d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",O);break}else switch(O){case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $d:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jd:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",O);break}_=null,y=null,S=null,T=null,w.set(0,0,0),A=0,m=O,C=Tt}return}Se=Se||ge,oe=oe||te,Ve=Ve||ve,(ge!==x||Se!==b)&&(n.blendEquationSeparate(fn[ge],fn[Se]),x=ge,b=Se),(te!==_||ve!==y||oe!==S||Ve!==T)&&(n.blendFuncSeparate(ut[te],ut[ve],ut[oe],ut[Ve]),_=te,y=ve,S=oe,T=Ve),(Fe.equals(w)===!1||Wt!==A)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Wt),w.copy(Fe),A=Wt),m=O,C=!1}function Vt(O,ge){O.side===Gt?Re(n.CULL_FACE):se(n.CULL_FACE);let te=O.side===Wn;ge&&(te=!te),dt(te),O.blending===ko&&O.transparent===!1?bt(Ws):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ve=O.stencilWrite;o.setTest(ve),ve&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),mi(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function nn(O){O!==Ng?(se(n.CULL_FACE),O!==k&&(O===Kd?n.cullFace(n.BACK):O===Fg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),k=O}function Dn(O){O!==U&&(Y&&n.lineWidth(O),U=O)}function mi(O,ge,te){O?(se(n.POLYGON_OFFSET_FILL),(L!==ge||G!==te)&&(L=ge,G=te,a.getReversed()&&(ge=-ge),n.polygonOffset(ge,te))):Re(n.POLYGON_OFFSET_FILL)}function on(O){O?se(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function bn(O){O===void 0&&(O=n.TEXTURE0+W-1),ee!==O&&(n.activeTexture(O),ee=O)}function B(O,ge,te){te===void 0&&(ee===null?te=n.TEXTURE0+W-1:te=ee);let ve=ae[te];ve===void 0&&(ve={type:void 0,texture:void 0},ae[te]=ve),(ve.type!==O||ve.texture!==ge)&&(ee!==te&&(n.activeTexture(te),ee=te),n.bindTexture(O,ge||$[O]),ve.type=O,ve.texture=ge)}function Zn(){let O=ae[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function kt(){try{n.compressedTexImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function E(){try{n.texSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function V(){try{n.texSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function fe(){try{n.texStorage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function de(){try{n.texStorage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function Q(){try{n.texImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function ie(){try{n.texImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function pe(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function Be(O,ge){d[O]!==ge&&(n.pixelStorei(O,ge),d[O]=ge)}function ye(O){Lt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Lt.copy(O))}function me(O){rt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function He(O,ge){let te=c.get(ge);te===void 0&&(te=new WeakMap,c.set(ge,te));let ve=te.get(O);ve===void 0&&(ve=n.getUniformBlockIndex(ge,O.name),te.set(O,ve))}function Ye(O,ge){let ve=c.get(ge).get(O);l.get(ge)!==ve&&(n.uniformBlockBinding(ge,ve,O.__bindingPointIndex),l.set(ge,ve))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,ae={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,b=null,S=null,T=null,w=new xt(0,0,0),A=0,C=!1,I=null,k=null,U=null,L=null,G=null,Lt.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Re,bindFramebuffer:je,drawBuffers:Ee,useProgram:it,setBlending:bt,setMaterial:Vt,setFlipSided:dt,setCullFace:nn,setLineWidth:Dn,setPolygonOffset:mi,setScissorTest:on,activeTexture:bn,bindTexture:B,unbindTexture:Zn,compressedTexImage2D:kt,compressedTexImage3D:P,texImage2D:Q,texImage3D:ie,pixelStorei:Be,getParameter:pe,updateUBOMapping:He,uniformBlockBinding:Ye,texStorage2D:fe,texStorage3D:de,texSubImage2D:E,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:j,scissor:ye,viewport:me,reset:tt}}function jM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return p?new OffscreenCanvas(P,E):Nl("canvas")}function g(P,E,V){let Z=1,j=kt(P);if((j.width>V||j.height>V)&&(Z=V/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let fe=Math.floor(Z*j.width),de=Math.floor(Z*j.height);u===void 0&&(u=v(fe,de));let Q=E?v(fe,de):u;return Q.width=fe,Q.height=de,Q.getContext("2d").drawImage(P,0,0,fe,de),Ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+fe+"x"+de+")."),Q}else return"data"in P&&Ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,E,V,Z,j,fe=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let de;Z&&(de=e.get("EXT_texture_norm16"),de||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),V===n.SHORT&&de&&(Q=de.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),E===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),V===n.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),V===n.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let ie=fe?Dl:pt.getTransfer(j);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=ie===At?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),V===n.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(P,E){let V;return P?E===null||E===Ui||E===Do?V=n.DEPTH24_STENCIL8:E===Qn?V=n.DEPTH32F_STENCIL8:E===zo&&(V=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===Do?V=n.DEPTH_COMPONENT24:E===Qn?V=n.DEPTH_COMPONENT32F:E===zo&&(V=n.DEPTH_COMPONENT16),V}function S(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==Xt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){let E=P.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function w(P){let E=P.target;E.removeEventListener("dispose",w),I(E)}function A(P){let E=i.get(P);if(E.__webglInit===void 0)return;let V=P.source,Z=f.get(V);if(Z){let j=Z[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(P),Object.keys(Z).length===0&&f.delete(V)}i.remove(P)}function C(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let V=P.source,Z=f.get(V);delete Z[E.__cacheKey],a.memory.textures--}function I(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let j=0;j<E.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(E.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let Z=0,j=V.length;Z<j;Z++){let fe=i.get(V[Z]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(V[Z])}i.remove(P)}let k=0;function U(){k=0}function L(){return k}function G(P){k=P}function W(){let P=k;return P>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function Y(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ne(P,E){let V=i.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let Z=P.image;if(Z===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function J(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Re(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function ee(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Re(V,P,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function ae(P,E){let V=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&V.__version!==P.version){je(V,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let Ue={[gr]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Dh]:n.MIRRORED_REPEAT},Ae={[ln]:n.NEAREST,[i1]:n.NEAREST_MIPMAP_NEAREST,[rc]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[gu]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Lt={[o1]:n.NEVER,[f1]:n.ALWAYS,[l1]:n.LESS,[Oo]:n.LEQUAL,[c1]:n.EQUAL,[Ku]:n.GEQUAL,[h1]:n.GREATER,[u1]:n.NOTEQUAL};function rt(P,E){if(E.type===Qn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Xt||E.magFilter===gu||E.magFilter===rc||E.magFilter===vi||E.minFilter===Xt||E.minFilter===gu||E.minFilter===rc||E.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ue[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ue[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ue[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ae[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ae[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==rc&&E.minFilter!==vi||E.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function mt(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));let Z=E.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let fe=Y(E);if(fe!==P.__cacheKey){j[fe]===void 0&&(j[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[fe].usedTimes++;let de=j[P.__cacheKey];de!==void 0&&(j[P.__cacheKey].usedTimes--,de.usedTimes===0&&C(E)),P.__cacheKey=fe,P.__webglTexture=j[fe].texture}return V}function $(P,E,V){return Math.floor(Math.floor(P/V)/E)}function se(P,E,V,Z){let fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,Z,E.data);else{fe.sort((Be,ye)=>Be.start-ye.start);let de=0;for(let Be=1;Be<fe.length;Be++){let ye=fe[de],me=fe[Be],He=ye.start+ye.count,Ye=$(me.start,E.width,4),tt=$(ye.start,E.width,4);me.start<=He+1&&Ye===tt&&$(me.start+me.count-1,E.width,4)===Ye?ye.count=Math.max(ye.count,me.start+me.count-ye.start):(++de,fe[de]=me)}fe.length=de+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Be=0,ye=fe.length;Be<ye;Be++){let me=fe[Be],He=Math.floor(me.start/4),Ye=Math.ceil(me.count/4),tt=He%E.width,O=Math.floor(He/E.width),ge=Ye,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,tt,O,ge,te,V,Z,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Re(P,E,V){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);let j=mt(P,E),fe=E.source;t.bindTexture(Z,P.__webglTexture,n.TEXTURE0+V);let de=i.get(fe);if(fe.version!==de.__version||j===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let te=pt.getPrimaries(pt.workingColorSpace),ve=E.colorSpace===ji?null:pt.getPrimaries(E.colorSpace),Se=E.colorSpace===ji||te===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ie=g(E.image,!1,s.maxTextureSize);ie=Zn(E,ie);let pe=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),ye=y(E.internalFormat,pe,Be,E.normalized,E.colorSpace,E.isVideoTexture);rt(Z,E);let me,He=E.mipmaps,Ye=E.isVideoTexture!==!0,tt=de.__version===void 0||j===!0,O=fe.dataReady,ge=S(E,ie);if(E.isDepthTexture)ye=b(E.format===na,E.type),tt&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,ye,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,ye,ie.width,ie.height,0,pe,Be,null));else if(E.isDataTexture)if(He.length>0){Ye&&tt&&t.texStorage2D(n.TEXTURE_2D,ge,ye,He[0].width,He[0].height);for(let te=0,ve=He.length;te<ve;te++)me=He[te],Ye?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,pe,Be,me.data):t.texImage2D(n.TEXTURE_2D,te,ye,me.width,me.height,0,pe,Be,me.data);E.generateMipmaps=!1}else Ye?(tt&&t.texStorage2D(n.TEXTURE_2D,ge,ye,ie.width,ie.height),O&&se(E,ie,pe,Be)):t.texImage2D(n.TEXTURE_2D,0,ye,ie.width,ie.height,0,pe,Be,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ye&&tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,ye,He[0].width,He[0].height,ie.depth);for(let te=0,ve=He.length;te<ve;te++)if(me=He[te],E.format!==Nn)if(pe!==null)if(Ye){if(O)if(E.layerUpdates.size>0){let Se=_p(me.width,me.height,E.format,E.type);for(let oe of E.layerUpdates){let Ve=me.data.subarray(oe*Se/me.data.BYTES_PER_ELEMENT,(oe+1)*Se/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,oe,me.width,me.height,1,pe,Ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ie.depth,pe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,ye,me.width,me.height,ie.depth,0,me.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ie.depth,pe,Be,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,ye,me.width,me.height,ie.depth,0,pe,Be,me.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ye&&tt&&t.texStorage2D(n.TEXTURE_2D,ge,ye,He[0].width,He[0].height);for(let te=0,ve=He.length;te<ve;te++)me=He[te],E.format!==Nn?pe!==null?Ye?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,te,ye,me.width,me.height,0,me.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,pe,Be,me.data):t.texImage2D(n.TEXTURE_2D,te,ye,me.width,me.height,0,pe,Be,me.data)}else if(E.isDataArrayTexture)if(Ye){if(tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,ye,ie.width,ie.height,ie.depth),O)if(E.layerUpdates.size>0){let te=_p(ie.width,ie.height,E.format,E.type);for(let ve of E.layerUpdates){let Se=ie.data.subarray(ve*te/ie.data.BYTES_PER_ELEMENT,(ve+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,ie.width,ie.height,1,pe,Be,Se)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,Be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ye,ie.width,ie.height,ie.depth,0,pe,Be,ie.data);else if(E.isData3DTexture)Ye?(tt&&t.texStorage3D(n.TEXTURE_3D,ge,ye,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,Be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,ye,ie.width,ie.height,ie.depth,0,pe,Be,ie.data);else if(E.isFramebufferTexture){if(tt)if(Ye)t.texStorage2D(n.TEXTURE_2D,ge,ye,ie.width,ie.height);else{let te=ie.width,ve=ie.height;for(let Se=0;Se<ge;Se++)t.texImage2D(n.TEXTURE_2D,Se,ye,te,ve,0,pe,Be,null),te>>=1,ve>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ie.parentNode!==te){te.appendChild(ie),d.add(E),te.onpaint=ve=>{let Se=ve.changedElements;for(let oe of d)Se.includes(oe.image)&&(oe.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let Se=n.RGBA,oe=n.RGBA,Ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Se,oe,Ve,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ye&&tt){let te=kt(He[0]);t.texStorage2D(n.TEXTURE_2D,ge,ye,te.width,te.height)}for(let te=0,ve=He.length;te<ve;te++)me=He[te],Ye?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,pe,Be,me):t.texImage2D(n.TEXTURE_2D,te,ye,pe,Be,me);E.generateMipmaps=!1}else if(Ye){if(tt){let te=kt(ie);t.texStorage2D(n.TEXTURE_2D,ge,ye,te.width,te.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Be,ie)}else t.texImage2D(n.TEXTURE_2D,0,ye,pe,Be,ie);m(E)&&x(Z),de.__version=fe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function je(P,E,V){if(E.image.length!==6)return;let Z=mt(P,E),j=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let fe=i.get(j);if(j.version!==fe.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);let de=pt.getPrimaries(pt.workingColorSpace),Q=E.colorSpace===ji?null:pt.getPrimaries(E.colorSpace),ie=E.colorSpace===ji||de===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,Be=E.image[0]&&E.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!pe&&!Be?ye[oe]=g(E.image[oe],!0,s.maxCubemapSize):ye[oe]=Be?E.image[oe].image:E.image[oe],ye[oe]=Zn(E,ye[oe]);let me=ye[0],He=r.convert(E.format,E.colorSpace),Ye=r.convert(E.type),tt=y(E.internalFormat,He,Ye,E.normalized,E.colorSpace),O=E.isVideoTexture!==!0,ge=fe.__version===void 0||Z===!0,te=j.dataReady,ve=S(E,me);rt(n.TEXTURE_CUBE_MAP,E);let Se;if(pe){O&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,tt,me.width,me.height);for(let oe=0;oe<6;oe++){Se=ye[oe].mipmaps;for(let Ve=0;Ve<Se.length;Ve++){let Fe=Se[Ve];E.format!==Nn?He!==null?O?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve,0,0,Fe.width,Fe.height,He,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve,tt,Fe.width,Fe.height,0,Fe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve,0,0,Fe.width,Fe.height,He,Ye,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve,tt,Fe.width,Fe.height,0,He,Ye,Fe.data)}}}else{if(Se=E.mipmaps,O&&ge){Se.length>0&&ve++;let oe=kt(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,tt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Be){O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,He,Ye,ye[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,ye[oe].width,ye[oe].height,0,He,Ye,ye[oe].data);for(let Ve=0;Ve<Se.length;Ve++){let Wt=Se[Ve].image[oe].image;O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve+1,0,0,Wt.width,Wt.height,He,Ye,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve+1,tt,Wt.width,Wt.height,0,He,Ye,Wt.data)}}else{O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,He,Ye,ye[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,He,Ye,ye[oe]);for(let Ve=0;Ve<Se.length;Ve++){let Fe=Se[Ve];O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve+1,0,0,He,Ye,Fe.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve+1,tt,He,Ye,Fe.image[oe])}}}m(E)&&x(n.TEXTURE_CUBE_MAP),fe.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ee(P,E,V,Z,j,fe){let de=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ie=y(V.internalFormat,de,Q,V.normalized,V.colorSpace),pe=i.get(E),Be=i.get(V);if(Be.__renderTarget=E,!pe.__hasExternalTextures){let ye=Math.max(1,E.width>>fe),me=Math.max(1,E.height>>fe);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,fe,ie,ye,me,E.depth,0,de,Q,null):t.texImage2D(j,fe,ie,ye,me,0,de,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),bn(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,Be.__webglTexture,0,on(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,Be.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let Z=E.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,fe=b(E.stencilBuffer,j),de=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bn(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,on(E),fe,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,on(E),fe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,P)}else{let Z=E.textures;for(let j=0;j<Z.length;j++){let fe=Z[j],de=r.convert(fe.format,fe.colorSpace),Q=r.convert(fe.type),ie=y(fe.internalFormat,de,Q,fe.normalized,fe.colorSpace);bn(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,on(E),ie,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,on(E),ie,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ie,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fn(P,E,V){let Z=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);if(j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z){if(j.__webglInit===void 0&&(j.__webglInit=!0,E.depthTexture.addEventListener("dispose",T)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),rt(n.TEXTURE_CUBE_MAP,E.depthTexture);let pe=r.convert(E.depthTexture.format),Be=r.convert(E.depthTexture.type),ye;E.depthTexture.format===Yi?ye=n.DEPTH_COMPONENT24:E.depthTexture.format===na&&(ye=n.DEPTH24_STENCIL8);for(let me=0;me<6;me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ye,E.width,E.height,0,pe,Be,null)}}else ne(E.depthTexture,0);let fe=j.__webglTexture,de=on(E),Q=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ie=E.depthTexture.format===na?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Yi)bn(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Q,fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Q,fe,0);else if(E.depthTexture.format===na)bn(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Q,fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){let E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=Z}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)fn(E.__webglFramebuffer[Z],P,Z);else{let Z=P.texture.mipmaps;Z&&Z.length>0?fn(E.__webglFramebuffer[0],P,0):fn(E.__webglFramebuffer,P,0)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),it(E.__webglDepthbuffer[Z],P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,fe)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),it(E.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,fe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(P,E,V){let Z=i.get(P);E!==void 0&&Ee(Z.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ut(P)}function Vt(P){let E=P.texture,V=i.get(P),Z=i.get(E);P.addEventListener("dispose",w);let j=P.textures,fe=P.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,a.memory.textures++),fe){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ie=0;ie<E.mipmaps.length;ie++)V.__webglFramebuffer[Q][ie]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(de)for(let Q=0,ie=j.length;Q<ie;Q++){let pe=i.get(j[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&bn(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let ie=j[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let pe=r.convert(ie.format,ie.colorSpace),Be=r.convert(ie.type),ye=y(ie.internalFormat,pe,Be,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),me=on(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ye,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),it(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),rt(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)Ee(V.__webglFramebuffer[Q][ie],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else Ee(V.__webglFramebuffer[Q],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(E)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let Q=0,ie=j.length;Q<ie;Q++){let pe=j[Q],Be=i.get(pe),ye=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,Be.__webglTexture),rt(ye,pe),Ee(V.__webglFramebuffer,P,pe,n.COLOR_ATTACHMENT0+Q,ye,0),m(pe)&&x(ye)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,Z.__webglTexture),rt(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)Ee(V.__webglFramebuffer[ie],P,E,n.COLOR_ATTACHMENT0,Q,ie);else Ee(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Q,0);m(E)&&x(Q),t.unbindTexture()}P.depthBuffer&&ut(P)}function dt(P){let E=P.textures;for(let V=0,Z=E.length;V<Z;V++){let j=E[V];if(m(j)){let fe=_(P),de=i.get(j).__webglTexture;t.bindTexture(fe,de),x(fe),t.unbindTexture()}}}let nn=[],Dn=[];function mi(P){if(P.samples>0){if(bn(P)===!1){let E=P.textures,V=P.width,Z=P.height,j=n.COLOR_BUFFER_BIT,fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(P),Q=E.length>1;if(Q)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let ie=P.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);let Be=i.get(E[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,j,n.NEAREST),l===!0&&(nn.length=0,Dn.length=0,nn.push(n.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(nn.push(fe),Dn.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);let Be=i.get(E[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function on(P){return Math.min(s.maxSamples,P.samples)}function bn(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function B(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Zn(P,E){let V=P.colorSpace,Z=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ra&&V!==ji&&(pt.getTransfer(V)===At?(Z!==Nn||j!==Yt)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",V)),E}function kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=G,this.setTexture2D=ne,this.setTexture2DArray=J,this.setTexture3D=ee,this.setTextureCube=ae,this.rebindTextures=bt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=mi,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=bn,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function QM(n,e){function t(i,s=ji){let r,a=pt.getTransfer(s);if(i===Yt)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===up)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lp)return n.BYTE;if(i===cp)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===vu)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===dp)return n.RGB;if(i===Nn)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===na)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===_u)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===wu)return n.RGBA_INTEGER;if(i===oc||i===lc||i===cc||i===hc)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mu||i===Su||i===Tu||i===Eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Au||i===Ru||i===Cu||i===Iu||i===Pu||i===uc||i===Lu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Au||i===Ru)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Iu)return r.COMPRESSED_R11_EAC;if(i===Pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uc)return r.COMPRESSED_RG11_EAC;if(i===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ku||i===zu||i===Uo||i===Du||i===No||i===Uu||i===Nu||i===Fo||i===Fu||i===Ou||i===Bu||i===Hu||i===Gu||i===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ku)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ou)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wu||i===qu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wu)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Zu||i===fc||i===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var eS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`,Op=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ki({vertexShader:eS,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bp=class extends Bs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Op,m={},x=t.getContextAttributes(),_=null,y=null,b=[],S=[],T=new Pe,w=null,A=null,C=new jn;C.viewport=new _t;let I=new jn;I.viewport=new _t;let k=[C,I],U=new hu,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=b[$];return se===void 0&&(se=new Co,b[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=b[$];return se===void 0&&(se=new Co,b[$]=se),se.getGripSpace()},this.getHand=function($){let se=b[$];return se===void 0&&(se=new Co,b[$]=se),se.getHandSpace()};function W($){let se=S.indexOf($.inputSource);if(se===-1)return;let Re=b[se];Re!==void 0&&(Re.update($.inputSource,$.frame,c||a),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ne);for(let $=0;$<b.length;$++){let se=S[$];se!==null&&(S[$]=null,b[$].disconnect(se))}L=null,G=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,y=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),A!==null){let $=A.camera;$.fov=A.fov,$.zoom=A.zoom,$.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,je=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?na:Yi,je=x.stencil?Do:Ui);let it={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(it),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new mn(u.textureWidth,u.textureHeight,{format:Nn,type:Yt,depthTexture:new Gs(u.textureWidth,u.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne($){for(let se=0;se<$.removed.length;se++){let Re=$.removed[se],je=S.indexOf(Re);je>=0&&(S[je]=null,b[je].disconnect(Re))}for(let se=0;se<$.added.length;se++){let Re=$.added[se],je=S.indexOf(Re);if(je===-1){for(let it=0;it<b.length;it++)if(it>=S.length){S.push(Re),je=it;break}else if(S[it]===null){S[it]=Re,je=it;break}if(je===-1)break}let Ee=b[je];Ee&&Ee.connect(Re)}}let J=new z,ee=new z;function ae($,se,Re){J.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(Re.matrixWorld);let je=J.distanceTo(ee),Ee=se.projectionMatrix.elements,it=Re.projectionMatrix.elements,fn=Ee[14]/(Ee[10]-1),ut=Ee[14]/(Ee[10]+1),bt=(Ee[9]+1)/Ee[5],Vt=(Ee[9]-1)/Ee[5],dt=(Ee[8]-1)/Ee[0],nn=(it[8]+1)/it[0],Dn=fn*dt,mi=fn*nn,on=je/(-dt+nn),bn=on*-dt;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(bn),$.translateZ(on),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let B=fn+on,Zn=ut+on,kt=Dn-bn,P=mi+(je-bn),E=bt*ut/Zn*B,V=Vt*ut/Zn*B;$.projectionMatrix.makePerspective(kt,P,E,V,B,Zn),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ue($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Re=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),U.near=I.near=C.near=se,U.far=I.far=C.far=Re,(L!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,G=U.far),U.layers.mask=$.layers.mask|6,C.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let je=$.parent,Ee=U.cameras;Ue(U,je);for(let it=0;it<Ee.length;it++)Ue(Ee[it],je);Ee.length===2?ae(U,C,I):U.projectionMatrix.copy(C.projectionMatrix),A===null&&$.isPerspectiveCamera&&(A={camera:$,fov:$.fov,zoom:$.zoom}),Ae($,U,je)};function Ae($,se,Re){Re===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return m[$]};let Lt=null;function rt($,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let je=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,je=!0);for(let ut=0;ut<Re.length;ut++){let bt=Re[ut],Vt=null;if(f!==null)Vt=f.getViewport(bt);else{let nn=d.getViewSubImage(u,bt);Vt=nn.viewport,ut===0&&(e.setRenderTargetTextures(y,nn.colorTexture,nn.depthStencilTexture),e.setRenderTarget(y))}let dt=k[ut];dt===void 0&&(dt=new jn,dt.layers.enable(ut),dt.viewport=new _t,k[ut]=dt),dt.matrix.fromArray(bt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(bt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),ut===0&&(U.matrix.copy(dt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),je===!0&&U.cameras.push(dt)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let ut=d.getDepthInformation(Re[0]);ut&&ut.isValid&&ut.texture&&g.init(ut,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let ut=0;ut<Re.length;ut++){let bt=Re[ut].camera;if(bt){let Vt=m[bt];Vt||(Vt=new Xl,m[bt]=Vt);let dt=d.getCameraImage(bt);Vt.sourceTexture=dt}}}}for(let Re=0;Re<b.length;Re++){let je=S[Re],Ee=b[Re];je!==null&&Ee!==void 0&&Ee.update(je,se,c||a)}Lt&&Lt($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let mt=new G1;mt.setAnimationLoop(rt),this.setAnimationLoop=function($){Lt=$},this.dispose=function(){}}},nS=new gt,Z1=new Ke;Z1.set(-1,0,0,0,1,0,0,0,1);function iS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,vp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Z1),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sS(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let S=b.program;i.uniformBlockBinding(y,S)}function c(y,b){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",x));let T=b.program;i.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let b=d();y.__bindingPointIndex=b;let S=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],S=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=S.length;w<A;w++){let C=S[w];if(Array.isArray(C))for(let I=0,k=C.length;I<k;I++)f(C[I],w,I,T);else f(C,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,S,T){if(v(y,b,S,T)===!0){let w=y.__offset,A=y.value;if(Array.isArray(A)){let C=0;for(let I=0;I<A.length;I++){let k=A[I],U=m(k);p(k,y.__data,C),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function p(y,b,S){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,S)}function v(y,b,S,T){let w=y.value,A=b+"_"+S;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:ArrayBuffer.isView(w)?T[A]=w.slice():T[A]=w.clone(),!0;{let C=T[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function g(y){let b=y.uniforms,S=0,T=16;for(let A=0,C=b.length;A<C;A++){let I=Array.isArray(b[A])?b[A]:[b[A]];for(let k=0,U=I.length;k<U;k++){let L=I[k],G=Array.isArray(L.value)?L.value:[L.value];for(let W=0,Y=G.length;W<Y;W++){let ne=G[W],J=m(ne),ee=S%T,ae=ee%J.boundary,Ue=ee+ae;S+=ae,Ue!==0&&T-Ue<J.storage&&(S+=T-Ue),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=J.storage}}}let w=S%T;return w>0&&(S+=T-w),y.__size=S,y.__cache={},this}function m(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),b}function x(y){let b=y.target;b.removeEventListener("dispose",x);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:_}}var rS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ys=null;function aS(){return Ys===null&&(Ys=new Jr(rS,16,16,qs,Ni),Ys.name="DFG_LUT",Ys.minFilter=Xt,Ys.magFilter=Xt,Ys.wrapS=gi,Ys.wrapT=gi,Ys.generateMipmaps=!1,Ys.needsUpdate=!0),Ys}var tf=class{constructor(e={}){let{canvas:t=d1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([wu,bu,_u]),m=new Set([Yt,Ui,zo,Do,xu,yu]),x=new Uint32Array(4),_=new Int32Array(4),y=new z,b=null,S=null,T=[],w=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,k=null,U=null,L=null,G=null;this._outputColorSpace=Pi;let W=0,Y=0,ne=null,J=-1,ee=null,ae=new _t,Ue=new _t,Ae=null,Lt=new xt(0),rt=0,mt=t.width,$=t.height,se=1,Re=null,je=null,Ee=new _t(0,0,mt,$),it=new _t(0,0,mt,$),fn=!1,ut=new Ia,bt=!1,Vt=!1,dt=new gt,nn=new z,Dn=new _t,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function bn(){return ne===null?se:1}let B=i;function Zn(R,F){return t.getContext(R,F)}let kt,P,E,V,Z,j,fe,de,Q,ie,pe,Be,ye,me,He,Ye,tt,O,ge,te,ve,Se,oe;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Wt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",fs,!1),B===null){let F="webgl2";if(B=Zn(F,R),B===null)throw Zn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(R){throw t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",fs,!1),Je("WebGLRenderer: "+R.message),R}function Ve(){kt=new dw(B),kt.init(),ve=new QM(B,kt),P=new iw(B,kt,e,ve),E=new $M(B,kt),P.reversedDepthBuffer&&u&&E.buffers.depth.setReversed(!0),U=B.createFramebuffer(),L=B.createFramebuffer(),G=B.createFramebuffer(),V=new gw(B),Z=new NM,j=new jM(B,kt,E,Z,P,ve,V),fe=new fw(C),de=new x2(B),Se=new tw(B,de),Q=new pw(B,de,V,Se),ie=new xw(B,Q,de,Se,V),O=new vw(B,P,j),He=new sw(Z),pe=new UM(C,fe,kt,P,Se,He),Be=new iS(C,Z),ye=new OM,me=new qM(kt),tt=new ew(C,fe,E,ie,p,l),Ye=new KM(C,ie,P),oe=new sS(B,V,P,E),ge=new nw(B,kt,V),te=new mw(B,kt,V),V.programs=pe.programs,C.capabilities=P,C.extensions=kt,C.properties=Z,C.renderLists=ye,C.shadowMap=Ye,C.state=E,C.info=V}v!==Yt&&(A=new _w(v,t.width,t.height,o,s,r));let Fe=new Bp(C,B);this.xr=Fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(mt,$,!1))},this.getSize=function(R){return R.set(mt,$)},this.setSize=function(R,F,K=!0){if(Fe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=R,$=F,t.width=Math.floor(R*se),t.height=Math.floor(F*se),K===!0&&(t.style.width=R+"px",t.style.height=F+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(mt*se,$*se).floor()},this.setDrawingBufferSize=function(R,F,K){mt=R,$=F,se=K,t.width=Math.floor(R*K),t.height=Math.floor(F*K),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(v===Yt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy(Ee)},this.setViewport=function(R,F,K,q){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,F,K,q),E.viewport(ae.copy(Ee).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,F,K,q){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,F,K,q),E.scissor(Ue.copy(it).multiplyScalar(se).round())},this.getScissorTest=function(){return fn},this.setScissorTest=function(R){E.setScissorTest(fn=R)},this.setOpaqueSort=function(R){Re=R},this.setTransparentSort=function(R){je=R},this.getClearColor=function(R){return R.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,K=!0){let q=0;if(R){let X=!1;if(ne!==null){let Me=ne.texture.format;X=g.has(Me)}if(X){let Me=ne.texture.type,Ie=m.has(Me),be=tt.getClearColor(),Le=tt.getClearAlpha(),Oe=be.r,at=be.g,ft=be.b;Ie?(x[0]=Oe,x[1]=at,x[2]=ft,x[3]=Le,B.clearBufferuiv(B.COLOR,0,x)):(_[0]=Oe,_[1]=at,_[2]=ft,_[3]=Le,B.clearBufferiv(B.COLOR,0,_))}else q|=B.COLOR_BUFFER_BIT}F&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",fs,!1),tt.dispose(),ye.dispose(),me.dispose(),Z.dispose(),fe.dispose(),ie.dispose(),Se.dispose(),oe.dispose(),pe.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",K0),Fe.removeEventListener("sessionend",$0),ba.stop()};function Wt(R){R.preventDefault(),Fl("WebGLRenderer: Context Lost."),I=!0}function Tt(){Fl("WebGLRenderer: Context Restored."),I=!1;let R=V.autoReset,F=Ye.enabled,K=Ye.autoUpdate,q=Ye.needsUpdate,X=Ye.type;Ve(),V.autoReset=R,Ye.enabled=F,Ye.autoUpdate=K,Ye.needsUpdate=q,Ye.type=X}function fs(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Us(R){let F=R.target;F.removeEventListener("dispose",Us),ry(F)}function ry(R){ay(R),Z.remove(R)}function ay(R){let F=Z.get(R).programs;F!==void 0&&(F.forEach(function(K){pe.releaseProgram(K)}),R.isShaderMaterial&&pe.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,K,q,X,Me){F===null&&(F=mi);let Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=cy(R,F,K,q,X);E.setMaterial(q,Ie);let Le=K.index,Oe=1;if(q.wireframe===!0){if(Le=Q.getWireframeAttribute(K),Le===void 0)return;Oe=2}let at=K.drawRange,ft=K.attributes.position,ke=at.start*Oe,Et=(at.start+at.count)*Oe;Me!==null&&(ke=Math.max(ke,Me.start*Oe),Et=Math.min(Et,(Me.start+Me.count)*Oe)),Le!==null?(ke=Math.max(ke,0),Et=Math.min(Et,Le.count)):ft!=null&&(ke=Math.max(ke,0),Et=Math.min(Et,ft.count));let wn=Et-ke;if(wn<0||wn===1/0)return;Se.setup(X,q,be,K,Le);let Kt,Ht=ge;if(Le!==null&&(Kt=de.get(Le),Ht=te,Ht.setIndex(Kt)),X.isMesh)q.wireframe===!0?(E.setLineWidth(q.wireframeLinewidth*bn()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if(X.isLine){let Jn=q.linewidth;Jn===void 0&&(Jn=1),E.setLineWidth(Jn*bn()),X.isLineSegments?Ht.setMode(B.LINES):X.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else X.isPoints?Ht.setMode(B.POINTS):X.isSprite&&Ht.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Jn=X._multiDrawStarts,Ce=X._multiDrawCounts,ii=X._multiDrawCount,yt=Le?de.get(Le).bytesPerElement:1,qi=Z.get(q).currentProgram.getUniforms();for(let Ns=0;Ns<ii;Ns++)qi.setValue(B,"_gl_DrawID",Ns),Ht.render(Jn[Ns]/yt,Ce[Ns])}else if(X.isInstancedMesh)Ht.renderInstances(ke,wn,X.count);else if(K.isInstancedBufferGeometry){let Jn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,Jn);Ht.renderInstances(ke,wn,Ce)}else Ht.render(ke,wn)};function J0(R,F,K,q){k!==null&&R.isNodeMaterial&&k.setObject(q,R),bt===!0&&He.setState(R,K,!1),R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,sh(R,F,q),R.side=$i,R.needsUpdate=!0,sh(R,F,q),R.side=Gt):sh(R,F,q)}this.compile=function(R,F,K=null){K===null&&(K=R),k!==null&&k.renderStart(R,F,K),S=me.get(K),S.init(F),w.push(S),K.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),R!==K&&R.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Vt=this.localClippingEnabled,bt=He.init(this.clippingPlanes,Vt),bt===!0&&He.setGlobalState(this.clippingPlanes,F),k!==null&&Ye.render(S.state.shadowsArray,K,F);let q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let be=Me[Ie];J0(be,K,F,X),q.add(be)}else J0(Me,K,F,X),q.add(Me)}),S=w.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(R,F,K=null){let q=this.compile(R,F,K);return new Promise(X=>{function Me(){if(q.forEach(function(Ie){let Le=Z.get(Ie).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Ie)}),q.size===0){X(R);return}setTimeout(Me,10)}kt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let dd=null;function oy(R){dd&&dd(R)}function K0(){ba.stop()}function $0(){ba.start()}let ba=new G1;ba.setAnimationLoop(oy),typeof self<"u"&&ba.setContext(self),this.setAnimationLoop=function(R){dd=R,Fe.setAnimationLoop(R),R===null?ba.stop():ba.start()},Fe.addEventListener("sessionstart",K0),Fe.addEventListener("sessionend",$0),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(R,F);let K=Fe.enabled===!0&&Fe.isPresenting===!0,q=A!==null&&(ne===null||K)&&A.begin(C,ne);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(F),F=Fe.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,F,ne),S=me.get(R,w.length),S.init(F),S.state.textureUnits=j.getTextureUnits(),w.push(S),dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ut.setFromProjectionMatrix(dt,ys,F.reversedDepth),Vt=this.localClippingEnabled,bt=He.init(this.clippingPlanes,Vt),b=ye.get(R,T.length),b.init(),T.push(b),Fe.enabled===!0&&Fe.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&pd(Ie,F,-1/0,C.sortObjects)}pd(R,F,0,C.sortObjects),b.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(Re,je),on=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,on&&tt.addToRenderList(b,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),bt===!0&&He.beginShadows();let X=S.state.shadowsArray;if(Ye.render(X,R,F),bt===!0&&He.endShadows(),(q&&A.hasRenderPass())===!1){let Ie=b.opaque,be=b.transmissive;if(S.setupLights(),F.isArrayCamera){let Le=F.cameras;if(be.length>0)for(let Oe=0,at=Le.length;Oe<at;Oe++){let ft=Le[Oe];Q0(Ie,be,R,ft)}on&&tt.render(R);for(let Oe=0,at=Le.length;Oe<at;Oe++){let ft=Le[Oe];j0(b,R,ft,ft.viewport)}}else be.length>0&&Q0(Ie,be,R,F),on&&tt.render(R),j0(b,R,F)}ne!==null&&Y===0&&(j.updateMultisampleRenderTarget(ne),j.updateRenderTargetMipmap(ne)),q&&A.end(C),R.isScene===!0&&R.onAfterRender(C,R,F),Se.resetDefaultState(),J=-1,ee=null,w.pop(),w.length>0?(S=w[w.length-1],j.setTextureUnits(S.state.textureUnits),bt===!0&&He.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,k!==null&&k.renderEnd()};function pd(R,F,K,q){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLightProbeGrid)S.pushLightProbeGrid(R);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ut)){q&&Dn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let Ie=ie.update(R),be=R.material;be.visible&&b.push(R,Ie,be,K,Dn.z,null,F)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ut))){let Ie=ie.update(R),be=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dn.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Dn.copy(Ie.boundingSphere.center)),Dn.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(be)){let Le=Ie.groups;for(let Oe=0,at=Le.length;Oe<at;Oe++){let ft=Le[Oe],ke=be[ft.materialIndex];ke&&ke.visible&&b.push(R,Ie,ke,K,Dn.z,ft,F)}}else be.visible&&b.push(R,Ie,be,K,Dn.z,null,F)}}let Me=R.children;for(let Ie=0,be=Me.length;Ie<be;Ie++)pd(Me[Ie],F,K,q)}function j0(R,F,K,q){let{opaque:X,transmissive:Me,transparent:Ie}=R;S.setupLightsView(K),bt===!0&&He.setGlobalState(C.clippingPlanes,K),q&&E.viewport(ae.copy(q)),X.length>0&&ih(X,F,K),Me.length>0&&ih(Me,F,K),Ie.length>0&&ih(Ie,F,K),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Q0(R,F,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let ke=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:ke?Ni:Yt,minFilter:vi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Me=S.state.transmissionRenderTarget[q.id],Ie=q.viewport||ae;Me.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Le=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(Lt),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),on&&tt.render(K);let at=C.toneMapping;C.toneMapping=Di;let ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),bt===!0&&He.setGlobalState(C.clippingPlanes,q),ih(R,K,q),j.updateMultisampleRenderTarget(Me),j.updateRenderTargetMipmap(Me),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Et=0,wn=F.length;Et<wn;Et++){let Kt=F[Et],{object:Ht,geometry:Jn,material:Ce,group:ii}=Kt;if(Ce.side===Gt&&Ht.layers.test(q.layers)){let yt=Ce.side;Ce.side=Wn,Ce.needsUpdate=!0,eg(Ht,K,q,Jn,Ce,ii),Ce.side=yt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(j.updateMultisampleRenderTarget(Me),j.updateRenderTargetMipmap(Me))}C.setRenderTarget(be,Le,Oe),C.setClearColor(Lt,rt),ft!==void 0&&(q.viewport=ft),C.toneMapping=at}function ih(R,F,K){let q=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Me=R.length;X<Me;X++){let Ie=R[X],{object:be,geometry:Le,group:Oe}=Ie,at=Ie.material;at.allowOverride===!0&&q!==null&&(at=q),be.layers.test(K.layers)&&eg(be,F,K,Le,at,Oe)}}function eg(R,F,K,q,X,Me){k!==null&&X.isNodeMaterial&&k.setObject(R,X),R.onBeforeRender(C,F,K,q,X,Me),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(C,F,K,q,R,Me),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=Wn,X.needsUpdate=!0,C.renderBufferDirect(K,F,q,X,R,Me),X.side=$i,X.needsUpdate=!0,C.renderBufferDirect(K,F,q,X,R,Me),X.side=Gt):C.renderBufferDirect(K,F,q,X,R,Me),R.onAfterRender(C,F,K,q,X,Me)}function sh(R,F,K){F.isScene!==!0&&(F=mi);let q=Z.get(R),X=S.state.lights,Me=S.state.shadowsArray,Ie=X.state.version,be=pe.getParameters(R,X.state,Me,F,K,S.state.lightProbeGridArray),Le=pe.getProgramCacheKey(be),Oe=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=fe.get(R.envMap||q.environment,at),q.envMapRotation=q.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",Us),Oe=new Map,q.programs=Oe);let ft=Oe.get(Le);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Ie)return ng(R,be),ft}else be.uniforms=pe.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,K,be),R.onBeforeCompile(be,C),ft=pe.acquireProgram(be,Le),Oe.set(Le,ft),q.uniforms=be.uniforms;let ke=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=He.uniform),ng(R,be),q.needsLights=uy(R),q.lightsStateVersion=Ie,q.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),q.lightProbeGrid=S.state.lightProbeGridArray.length>0,q.currentProgram=ft,q.uniformsList=null,ft}function tg(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Go.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function ng(R,F){let K=Z.get(R);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function ly(R,F){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let K=0,q=R.length;K<q;K++){let X=R[K];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function cy(R,F,K,q,X){F.isScene!==!0&&(F=mi),j.resetTextureUnits();let Me=F.fog,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,be=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:pt.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=fe.get(q.envMap||Ie,Le),at=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ft=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!K.morphAttributes.position,Et=!!K.morphAttributes.normal,wn=!!K.morphAttributes.color,Kt=Di;q.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Kt=C.toneMapping);let Ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Jn=Ht!==void 0?Ht.length:0,Ce=Z.get(q),ii=S.state.lights;if(bt===!0&&(Vt===!0||R!==ee)){let qt=R===ee&&q.id===J;He.setState(q,R,qt)}let yt=!1;q.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==ii.state.version||Ce.outputColorSpace!==be||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Oe||q.fog===!0&&Ce.fog!==Me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==He.numPlanes||Ce.numIntersection!==He.numIntersection)||Ce.vertexAlphas!==at||Ce.vertexTangents!==ft||Ce.morphTargets!==ke||Ce.morphNormals!==Et||Ce.morphColors!==wn||Ce.toneMapping!==Kt||Ce.morphTargetsCount!==Jn||!!Ce.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Ce.__version=q.version);let qi=Ce.currentProgram;yt===!0&&(qi=sh(q,F,X),k&&q.isNodeMaterial&&k.onUpdateProgram(q,qi,Ce));let Ns=!1,Nr=!1,lo=!1,Ut=qi.getUniforms(),pn=Ce.uniforms;if(E.useProgram(qi.program)&&(Ns=!0,Nr=!0,lo=!0),q.id!==J&&(J=q.id,Nr=!0),Ce.needsLights){let qt=ly(S.state.lightProbeGridArray,X);Ce.lightProbeGrid!==qt&&(Ce.lightProbeGrid=qt,Nr=!0)}if(Ns||ee!==R){E.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ut.setValue(B,"projectionMatrix",R.projectionMatrix),Ut.setValue(B,"viewMatrix",R.matrixWorldInverse);let Or=Ut.map.cameraPosition;Or!==void 0&&Or.setValue(B,nn.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&Ut.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ut.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),ee!==R&&(ee=R,Nr=!0,lo=!0)}if(Ce.needsLights&&(ii.state.sunShadowMap.length>0&&Ut.setValue(B,"sunShadowMap",ii.state.sunShadowMap,j),ii.state.directionalShadowMap.length>0&&Ut.setValue(B,"directionalShadowMap",ii.state.directionalShadowMap,j),ii.state.spotShadowMap.length>0&&Ut.setValue(B,"spotShadowMap",ii.state.spotShadowMap,j),ii.state.pointShadowMap.length>0&&Ut.setValue(B,"pointShadowMap",ii.state.pointShadowMap,j)),X.isSkinnedMesh){Ut.setOptional(B,X,"bindMatrix"),Ut.setOptional(B,X,"bindMatrixInverse");let qt=X.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Ut.setValue(B,"boneTexture",qt.boneTexture,j))}X.isBatchedMesh&&(Ut.setOptional(B,X,"batchingTexture"),Ut.setValue(B,"batchingTexture",X._matricesTexture,j),Ut.setOptional(B,X,"batchingIdTexture"),Ut.setValue(B,"batchingIdTexture",X._indirectTexture,j),Ut.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Ut.setValue(B,"batchingColorTexture",X._colorsTexture,j));let Fr=K.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&O.update(X,K,qi),(Nr||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,Ut.setValue(B,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(pn.envMapIntensity.value=F.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=aS()),Nr){if(Ut.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&hy(pn,lo),Me&&q.fog===!0&&Be.refreshFogUniforms(pn,Me),Be.refreshMaterialUniforms(pn,q,se,$,S.state.transmissionRenderTarget[R.id]),Ce.needsLights&&Ce.lightProbeGrid){let qt=Ce.lightProbeGrid;pn.probesSH.value=qt.texture,pn.probesMin.value.copy(qt.boundingBox.min),pn.probesMax.value.copy(qt.boundingBox.max),pn.probesResolution.value.copy(qt.resolution)}Go.upload(B,tg(Ce),pn,j)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Go.upload(B,tg(Ce),pn,j),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ut.setValue(B,"center",X.center),Ut.setValue(B,"modelViewMatrix",X.modelViewMatrix),Ut.setValue(B,"normalMatrix",X.normalMatrix),Ut.setValue(B,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let qt=q.uniformsGroups;for(let Or=0,co=qt.length;Or<co;Or++){let sg=qt[Or];oe.update(sg,qi),oe.bind(sg,qi)}}return qi}function hy(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function uy(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(R,F,K){let q=Z.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Z.get(R.texture).__webglTexture=F,Z.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let K=Z.get(R);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,K=0){ne=R,W=F,Y=K;let q=null,X=!1,Me=!1;if(R){let be=Z.get(R);if(be.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),ae.copy(R.viewport),Ue.copy(R.scissor),Ae=R.scissorTest,E.viewport(ae),E.scissor(Ue),E.setScissorTest(Ae),J=-1;return}else if(be.__webglFramebuffer===void 0)j.setupRenderTarget(R);else if(be.__hasExternalTextures)j.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let at=R.depthTexture;if(be.__boundDepthTexture!==at){if(at!==null&&Z.has(at)&&(R.width!==at.image.width||R.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let Oe=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?q=Oe[F][K]:q=Oe[F],X=!0):R.samples>0&&j.useMultisampledRTT(R)===!1?q=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[K]:q=Oe,ae.copy(R.viewport),Ue.copy(R.scissor),Ae=R.scissorTest}else ae.copy(Ee).multiplyScalar(se).floor(),Ue.copy(it).multiplyScalar(se).floor(),Ae=fn;if(K!==0&&(q=U),E.bindFramebuffer(B.FRAMEBUFFER,q)&&E.drawBuffers(R,q),E.viewport(ae),E.scissor(Ue),E.setScissorTest(Ae),X){let be=Z.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,K)}else if(Me){let be=F;for(let Le=0;Le<R.textures.length;Le++){let Oe=Z.get(R.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,K,be)}}else if(R!==null&&K!==0){let be=Z.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,K)}J=-1};function ig(R){let F=Z.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=P.textureFormatReadable(R.format),F.__typeReadable=P.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,K,q,X,Me,Ie,be=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le){E.bindFramebuffer(B.FRAMEBUFFER,Le);try{let Oe=R.textures[be],at=Oe.format,ft=Oe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let ke=ig(Oe);if(ke.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-q&&K>=0&&K<=R.height-X&&B.readPixels(F,K,q,X,ve.convert(at),ve.convert(ft),Me)}finally{let Oe=ne!==null?Z.get(ne).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,F,K,q,X,Me,Ie,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le)if(F>=0&&F<=R.width-q&&K>=0&&K<=R.height-X){E.bindFramebuffer(B.FRAMEBUFFER,Le);let Oe=R.textures[be],at=Oe.format,ft=Oe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let ke=ig(Oe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(F,K,q,X,ve.convert(at),ve.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let wn=ne!==null?Z.get(ne).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,wn);let Kt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await m1(B,Kt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Et),B.deleteSync(Kt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,K=0){let q=Math.pow(2,-K),X=Math.floor(R.image.width*q),Me=Math.floor(R.image.height*q),Ie=F!==null?F.x:0,be=F!==null?F.y:0;j.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ie,be,X,Me),E.unbindTexture()},this.copyTextureToTexture=function(R,F,K=null,q=null,X=0,Me=0){let Ie,be,Le,Oe,at,ft,ke,Et,wn,Kt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(K!==null)Ie=K.max.x-K.min.x,be=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,at=K.min.y,ft=K.isBox3?K.min.z:0;else{let pn=Math.pow(2,-X);Ie=Math.floor(Kt.width*pn),be=Math.floor(Kt.height*pn),R.isDataArrayTexture?Le=Kt.depth:R.isData3DTexture?Le=Math.floor(Kt.depth*pn):Le=1,Oe=0,at=0,ft=0}q!==null?(ke=q.x,Et=q.y,wn=q.z):(ke=0,Et=0,wn=0);let Ht=ve.convert(F.format),Jn=ve.convert(F.type),Ce;F.isData3DTexture?(j.setTexture3D(F,0),Ce=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(j.setTexture2DArray(F,0),Ce=B.TEXTURE_2D_ARRAY):(j.setTexture2D(F,0),Ce=B.TEXTURE_2D),E.activeTexture(B.TEXTURE0),E.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),E.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),E.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=E.getParameter(B.UNPACK_ROW_LENGTH),yt=E.getParameter(B.UNPACK_IMAGE_HEIGHT),qi=E.getParameter(B.UNPACK_SKIP_PIXELS),Ns=E.getParameter(B.UNPACK_SKIP_ROWS),Nr=E.getParameter(B.UNPACK_SKIP_IMAGES);E.pixelStorei(B.UNPACK_ROW_LENGTH,Kt.width),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Kt.height),E.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),E.pixelStorei(B.UNPACK_SKIP_ROWS,at),E.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let lo=R.isDataArrayTexture||R.isData3DTexture,Ut=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let pn=Z.get(R),Fr=Z.get(F),qt=Z.get(pn.__renderTarget),Or=Z.get(Fr.__renderTarget);E.bindFramebuffer(B.READ_FRAMEBUFFER,qt.__webglFramebuffer),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,Or.__webglFramebuffer);for(let co=0;co<Le;co++)lo&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(R).__webglTexture,X,ft+co),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(F).__webglTexture,Me,wn+co)),B.blitFramebuffer(Oe,at,Ie,be,ke,Et,Ie,be,B.DEPTH_BUFFER_BIT,B.NEAREST);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Z.has(R)){let pn=Z.get(R),Fr=Z.get(F);E.bindFramebuffer(B.READ_FRAMEBUFFER,L),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let qt=0;qt<Le;qt++)lo?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pn.__webglTexture,X,ft+qt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pn.__webglTexture,X),Ut?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fr.__webglTexture,Me,wn+qt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fr.__webglTexture,Me),X!==0?B.blitFramebuffer(Oe,at,Ie,be,ke,Et,Ie,be,B.COLOR_BUFFER_BIT,B.NEAREST):Ut?B.copyTexSubImage3D(Ce,Me,ke,Et,wn+qt,Oe,at,Ie,be):B.copyTexSubImage2D(Ce,Me,ke,Et,Oe,at,Ie,be);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ut?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ce,Me,ke,Et,wn,Ie,be,Le,Ht,Jn,Kt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ce,Me,ke,Et,wn,Ie,be,Le,Ht,Kt.data):B.texSubImage3D(Ce,Me,ke,Et,wn,Ie,be,Le,Ht,Jn,Kt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,ke,Et,Ie,be,Ht,Jn,Kt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,ke,Et,Kt.width,Kt.height,Ht,Kt.data):B.texSubImage2D(B.TEXTURE_2D,Me,ke,Et,Ie,be,Ht,Jn,Kt);E.pixelStorei(B.UNPACK_ROW_LENGTH,ii),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),E.pixelStorei(B.UNPACK_SKIP_PIXELS,qi),E.pixelStorei(B.UNPACK_SKIP_ROWS,Ns),E.pixelStorei(B.UNPACK_SKIP_IMAGES,Nr),Me===0&&F.generateMipmaps&&B.generateMipmap(Ce),E.unbindTexture()},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&j.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?j.setTextureCube(R,0):R.isData3DTexture?j.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?j.setTexture2DArray(R,0):j.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){W=0,Y=0,ne=null,E.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var xn=1025,J1=2,Fa=1024,xi=40,ze=(n,e=0,t=1)=>n<e?e:n>t?t:n,Te=(n,e,t)=>n+(e-n)*t,jt=(n,e,t)=>{let i=ze((t-n)/(e-n));return i*i*(3-2*i)},Ne=(n,e,t,i)=>Math.hypot(n-t,e-i),Zt=n=>((n+Math.PI)%6.283185+6.283185)%6.283185-Math.PI;function zt(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Rt=matchMedia("(pointer:coarse)").matches,Wo=[{name:"Light",lite:1,scale:.72,tex:512,near:40,full:0,far:900,lod:88,grass:3400,gT:42,gN:[3e3,13],shadow:1024,sR:26,hdr:0,msaa:0,normal:0,rocks:110},{name:"Rich",scale:1,tex:1024,near:80,full:22,far:1500,lod:140,grass:15e3,gT:68,gN:[15e3,21],shadow:2048,sR:48,hdr:1,msaa:4,normal:1,rocks:220},{name:"Ultra",scale:1.25,tex:1024,near:125,full:42,far:2100,lod:200,grass:4e4,gT:100,gN:[36e3,30],shadow:3072,sR:70,hdr:1,msaa:4,normal:1,rocks:340}],Q1={hand:1,rs:.8,near:104,full:32,far:1900,lod:175,grass:27e3,gT:84,gN:[25e3,25],shadow:2048,sR:58,rocks:290},ev={rs:.72,near:78,full:17,far:1500,lod:140,grass:15e3,gT:68,gN:[15e3,21],shadow:1536,sR:46,rocks:220};function tv(n){let e=n.getExtension("WEBGL_debug_renderer_info"),t=(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):"")+"";if(/apple/i.test(t))return 2;if(/intel/i.test(t)&&!/arc/i.test(t))return/iris|xe|uhd 7/i.test(t)?1:0;if(/nvidia|geforce|radeon rx|arc/i.test(t))return 2;if(/swiftshader|llvmpipe|basic render/i.test(t))return 0;if(Rt){let i=t.match(/adreno[^\d]*(\d)(\d\d)/i),s=t.match(/mali-g(\d+)/i);if(i)return+i[1]>6||i[1]==="6"&&+i[2]>=40?1:0;if(s)return+s[1]>=100||+s[1]>=76?1:0;if(/powervr|mali/i.test(t))return 0}return 1}var rf="a/",af="?v=87b2e792f3",lf=0,K1=0,nv=()=>{},iv=n=>nv=n,Gp=n=>{K1+=n,nv(K1/Math.max(lf,1))},$1=new Set(["cast.bin","trees.bin","an_man.bin"]);async function yr(n,e=1){lf+=e;let t;if($1.has(n)&&typeof DecompressionStream=="function")try{let i=await fetch(rf+n.replace(".bin",".gz.bin")+af);i.ok&&(t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{}if(!t){let i=$1.has(n),s=await fetch(rf+(i?n.replace(".bin",".gz.bin"):n)+af);if(!s.ok)throw Error(n);t=await s.arrayBuffer(),i&&(t=fg(new Uint8Array(t)).buffer)}return Gp(e),t}async function qo(n){lf+=.1;let e=await fetch(rf+n+af);if(!e.ok)throw Error(n);let t=await e.json();return Gp(.1),t}function of(n,e=.5){return lf+=e,new Promise((t,i)=>{let s=new Image;s.onload=()=>{Gp(e),t(s)},s.onerror=()=>i(Error(n)),s.src=rf+n+af})}function Vp(n,e=n.width,t=n.height){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});s.drawImage(n,0,0,e,t);let r=s.getImageData(0,0,e,t).data;return i.width=i.height=1,r}var sv=(n,e)=>(n.minFilter=e.mip===!1?Xt:vi,n.magFilter=Xt,n.generateMipmaps=e.mip!==!1,n.wrapS=n.wrapT=e.clamp?gi:gr,n.anisotropy=e.an||1,n.colorSpace=ji,n.flipY=!!e.flip,e.keep||(n.onUpdate=()=>{n.onUpdate=null;let t=n.image;t&&(n.image={width:t.width,height:t.height,depth:t.depth,data:null},t.close?t.close():t.src!==void 0&&(t.src="data:image/gif;base64,R0lGODlhAQABAAAAACw="))}),n.needsUpdate=!0,n),Na=null,gc=-1,oS=new Set(["leaves","imp","tn_r","tn_p",..."p_leaf p_moss p_ochre p_plum p_rag p_river p_soot r_bark r_blue r_frost r_green r_iron r_rag r_rust r_slate".split(" ").map(n=>"tx_"+n),..."gobsneak gobbow gobbrute gobqueen grumbold troll".split(" ").map(n=>"h_"+n)]),j1={},rv=(n,e)=>{Na=n,gc=e&&n.getContext().getExtension("WEBGL_compressed_texture_astc")?1:-1},av=()=>gc;function lS(n,e,t,i,s){let r=s?"a":"f";if(j1[r])return!0;let a=new mn(t,1,{depthBuffer:!1}),o=new Es({glslVersion:Xs,depthTest:!1,depthWrite:!1,uniforms:{t:{value:n}},vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;precision highp ${s?"sampler2DArray":"sampler2D"};uniform ${s?"sampler2DArray":"sampler2D"} t;out vec4 o;void main(){o=textureLod(t,${s?"vec3(.5,.5,floor(gl_FragCoord.x))":"vec2(.5)"},${i-1}.);}`}),l=new bs,c=new ot(new Ts(2,2),o);c.frustumCulled=!1,l.add(c);let h=new Uint8Array(t*4),d=Na.getRenderTarget();Na.setRenderTarget(a),Na.render(l,new La),Na.readRenderTargetPixels(a,0,0,t,1,h),Na.setRenderTarget(d),a.dispose(),o.dispose(),c.geometry.dispose();let u=!0;for(let f=0;f<t*4;f++)Math.abs(h[f]-e[f])>14&&(u=!1);return j1[r]=u}async function ov(n,e={}){if(gc<1)return null;try{let t=await yr(n+".astc.bin",e.w||.5),i=new Uint32Array(t,0,8),[s,r,a,o,l,c,h]=i;if(s!==1129599809)throw Error("header");let d=new Uint8Array(t,32,c*4),u=[],f=32+c*4;for(let g=0;g<h;g++){let m=Math.max(1,o>>g),x=Math.max(1,l>>g),_=Math.ceil(m/r)*Math.ceil(x/a)*16*c;u.push({data:new Uint8Array(t,f,_),width:m,height:x}),f+=_}let p={5:Uo,6:No,8:Fo}[r],v=e.arr?new Wl(u,o,l,c,p,Yt):new Io(u,o,l,p,Yt);if(v.minFilter=vi,v.magFilter=Xt,v.generateMipmaps=!1,v.wrapS=v.wrapT=e.clamp?gi:gr,v.anisotropy=e.an||1,v.colorSpace=ji,v.needsUpdate=!0,Na.initTexture(v),!lS(v,d,c,h,e.arr))throw v.dispose(),Error("this chip reads packed pictures differently");return v.mipmaps=u.map(g=>({width:g.width,height:g.height,data:null})),v}catch(t){return console.info("Using ordinary pictures:",n,t.message),gc=-1,null}}var Xo=async(n,e,t,i={})=>await ov(n,{...i,arr:1,w:1.5})||cS(e,t,i),As=async(n,e={})=>{let t=n.split(".")[0];if(gc>0&&oS.has(t)){let s=await ov(t,e);if(s)return s}let i=await of(n,e.w);if(e.half&&window.createImageBitmap)try{i=await createImageBitmap(i,{resizeWidth:i.width>>1,resizeHeight:i.height>>1,resizeQuality:"medium",premultiplyAlpha:"none"})}catch{}return sv(new Vn(i),e)};async function cS(n,e,t={}){let i=await Promise.all(n.map(r=>of(r,.4))),s=new Uint8Array(e*e*4*n.length);return i.forEach((r,a)=>s.set(Vp(r,e,e),a*e*e*4)),sv(new Ca(s,e,e,n.length),t)}var Sn=()=>new z,Js=()=>new _t,we={uT:{value:0},uSun:{value:Sn()},uSunC:{value:Sn()},uSh:{value:[Sn(),Sn(),Sn(),Sn()]},uLW:{value:Sn()},uSky:{value:null},uLight:{value:null},uMacro:{value:null},uSplat:{value:null},uHT:{value:null},uTN:{value:null},uFog:{value:new _t(42e-5,.012,60,1)},uExp:{value:1},uKey:{value:Sn().set(0,1,0)},uKeyC:{value:Sn()},uGrade:{value:Sn().set(1,1,1)},uNight:{value:0},uChain:{value:[Js(),Js(),Js(),Js()]},uP:{value:Sn()},uShM:{value:new gt},uSh2:{value:Js()},uShadow:{value:null},uLamp:{value:[Js(),Js(),Js(),Js()]},uLampC:{value:[Sn(),Sn(),Sn(),Sn()]},uBuild:{value:Js().set(1,1,1,1)},uHz:{value:[Sn(),Sn(),Sn(),Sn(),Sn()]}},Hp=`precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;precision highp sampler2D;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 cameraPosition;
uniform float uT,uExp,uNight;uniform vec3 uSun,uSunC,uP,uGrade;uniform vec3 uSh[4];uniform vec3 uLW;uniform sampler2D uSky,uLight,uMacro,uHT,uTN;uniform vec4 uFog,uSh2,uBuild;uniform vec4 uChain[4];uniform mat4 uShM;uniform vec4 uLamp[4];uniform vec3 uLampC[4];uniform vec3 uHz[5];
#define sat(x) clamp(x,0.,1.)
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec2 wuv(vec2 p){return (p+1024.)/2048.;}
float hAt(vec2 p){vec2 g=clamp((p+1024.)*.5,0.,1023.999);ivec2 i=ivec2(g);vec2 f=fract(g);float a=texelFetch(uHT,i,0).r,b=texelFetch(uHT,i+ivec2(1,0),0).r,c=texelFetch(uHT,i+ivec2(0,1),0).r,d=texelFetch(uHT,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec3 nAt(vec2 p){vec2 t=textureLod(uTN,(p+1025.)/2050.,0.).rg*2.-1.;return vec3(t.x,sqrt(max(0.,1.-dot(t,t))),t.y);}
// how hard winter grips this spot, after any chains have broken
float thaw(vec2 p){float k=1.,z=vn(p*.02);for(int i=0;i<4;i++){vec4 c=uChain[i];float e=clamp(c.w*.3,2.,60.);k*=smoothstep(c.w-e,c.w+e*.2,distance(p,c.xy)+z*e*.8);}return k;}
float cold(vec2 p,float w){return w*thaw(p);}
vec3 amb(vec3 n){return max(uSh[0]+uSh[1]*n.x+uSh[2]*n.y+uSh[3]*n.z,0.)*3.14159;}
vec3 skyL(vec3 d,float l){float e=asin(clamp(d.y,.0,1.))/1.5707963;vec3 c=textureLod(uSky,vec2(atan(d.z,d.x)/6.2831853+step(d.z,0.)*0.,sqrt(e)),l).rgb;return c*c*6.;}
// distance haze takes its colour from the real sky behind it
#ifdef LITE
vec4 haze(vec3 wp){vec3 d=wp-cameraPosition;float L=length(d);vec3 v=d/max(L,.01);float k=uFog.y*d.y;float m=exp(-uFog.y*max(cameraPosition.y-uFog.z,-20.))*(abs(k)>.001?(1.-exp(-clamp(k,-20.,20.)))/k:1.);float a=1.-exp(-L*uFog.x*uFog.w*(1.+7.*m));vec3 c=uHz[0]+uHz[1]*v.x+uHz[2]*v.z+uHz[3]*(v.x*v.x-v.z*v.z)+uHz[4]*(2.*v.x*v.z);return vec4(max(c,0.),sat(a)*smoothstep(4.,30.,L));}
#else
vec4 haze(vec3 wp){vec3 d=wp-cameraPosition;float L=length(d);vec3 v=d/max(L,.01);float b=uFog.y,y0=cameraPosition.y-uFog.z,k=b*d.y;float m=exp(-b*max(y0,-20.))*(abs(k)>.001?(1.-exp(-clamp(k,-20.,20.)))/k:1.);float a=1.-exp(-L*uFog.x*uFog.w-L*m*uFog.x*7.*uFog.w);vec3 c=skyL(vec3(v.x,max(v.y,.0)+.035,v.z),5.);return vec4(c,sat(a)*smoothstep(4.,30.,L));}
#endif
vec3 lamps(vec3 p,vec3 n){vec3 r=vec3(0);for(int i=0;i<4;i++){vec3 d=uLamp[i].xyz-p;float l2=dot(d,d),R=uLamp[i].w;if(l2<R*R){float l=sqrt(l2);r+=uLampC[i]*(.25+.75*max(dot(n,d/max(l,.01)),0.))*pow(1.-l/R,2.)/(1.+l2*.06);}}return r;}
`,hS=Hp+`uniform sampler2DShadow uShadow;out vec4 oC;
vec3 tone(vec3 c){c*=uExp;c=c*uGrade;vec3 x=max(c-.004,0.);c=(x*(6.2*x+.5))/(x*(6.2*x+1.7)+.06);float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,1.12);}
#ifdef HDR
#define OUT(c) oC=vec4(max(c,0.),2.+1./gl_FragCoord.w) // alpha carries how far away everything is, plus 2. Below 1 it is the soft edge of a leaf
#else
#define OUT(c) oC=vec4(tone(c),1.)
#endif
float shad(vec3 p,vec3 n){vec4 q=uShM*vec4(p+n*.07,1.);vec2 e=abs(q.xy-.5);float f=smoothstep(.5,.42,max(e.x,e.y));if(f<=0.)return 1.;float s=0.;
#ifdef SOFT
 float t=1.3/uSh2.x;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*t;s+=texture(uShadow,vec3(q.xy+o,q.z-.0006));}s*=.25;
#else
 s=texture(uShadow,vec3(q.xy,q.z-.0008));
#endif
 return mix(1.,s,f);}
float bay(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
`,lv={},cv=n=>lv=n,uS=new Set;function sn(n,e,t={}){let i=new Es({glslVersion:Xs,uniforms:{...we,...t.u},defines:{...lv,...t.d},vertexShader:Hp+n,fragmentShader:(t.plain?Hp+"out vec4 oC;":hS)+e,side:t.side??$i,transparent:!!t.tr,depthWrite:t.dw??!t.tr,alphaToCoverage:!!t.a2c});return t.tr&&(i.blending=fu,i.blendSrc=nc,i.blendDst=t.add?tc:ic,i.blendSrcAlpha=du,i.blendDstAlpha=tc),i.name=t.name||"",uS.add(i),i}var Fn={H:null,cover:null,macro:null,light:null};function re(n,e){let t=Fn.H,i=ze((n+Fa)/J1,0,xn-1.001),s=ze((e+Fa)/J1,0,xn-1.001),r=i|0,a=s|0,o=i-r,l=s-a,c=a*xn+r,h=t[c]+(t[c+1]-t[c])*o,d=t[c+xn]+(t[c+xn+1]-t[c+xn])*o;return h+(d-h)*l}var Wp=(n,e,t,i,s)=>n[((ze((i+Fa)/2048,0,.9999)*e|0)*e+(ze((t+Fa)/2048,0,.9999)*e|0))*4+s]/255,cf=(n,e,t)=>Wp(Fn.cover,1024,n,e,t),fS=(n,e,t)=>Wp(Fn.macro,1024,n,e,t),Ks=(n,e,t)=>Wp(Fn.light,2048,n,e,t);function Qi(n,e){let t=fS(n,e,2);for(let i of we.uChain.value){let s=ze(i.w*.3,2,60);t*=jt(i.w-s*.85,i.w+s*.3,Ne(n,e,i.x,i.y))}return t}async function hv(n){let[e,t]=await Promise.all([yr("height.bin",2),of("cover.jpg",1.5)]),i=new Uint16Array(e),s=Fn.H=new Float32Array(xn*xn);for(let d=0;d<i.length;d++)s[d]=i[d]/100-20;let r=(d,u,f,p,v={})=>{let g=new Jr(d,u,u,p,f);return g.minFilter=v.near?ln:v.mip?vi:Xt,g.magFilter=v.near?ln:Xt,g.generateMipmaps=!!v.mip,g.anisotropy=v.mip?2:1,g.needsUpdate=!0,g};we.uHT.value=r(s,xn,Qn,ac,{near:1});let a=new Uint8Array(xn*xn*2);for(let d=0;d<xn;d++)for(let u=0;u<xn;u++){let f=d*xn+u,p=s[u?f-1:f]-s[u<xn-1?f+1:f],v=s[d?f-xn:f]-s[d<xn-1?f+xn:f],g=Math.hypot(p,4,v);a[f*2]=(p/g*.5+.5)*255+.5,a[f*2+1]=(v/g*.5+.5)*255+.5}let o=r(a,xn,Yt,qs,{mip:1});o.unpackAlignment=1,we.uTN.value=o;let l=document.createElement("canvas"),c=l.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"}),h=(d,u,f,p,v,g)=>{l.width=l.height=p,c.drawImage(d,u,f,p,p,0,0,p,p);let m=c.getImageData(0,0,p,p).data;for(let x=0,_=g;x<m.length;x+=4,_+=4)v[_]=m[x]};Fn.cover=new Uint8Array(1024*1024*4),Fn.macro=new Uint8Array(1024*1024*4),Fn.light=new Uint8Array(2048*2048*4);for(let d=0;d<4;d++)h(t,d*1024,0,1024,Fn.cover,d),h(t,d*1024,1024,1024,Fn.macro,d);t.src="data:image/gif;base64,R0lGODlhAQABAAAAACw=";for(let d=0;d<4;d++){let u=await of(`light${d}.jpg`,.6);h(u,0,0,2048,Fn.light,d),u.src="data:image/gif;base64,R0lGODlhAQABAAAAACw="}l.width=l.height=1,we.uSplat.value=r(Fn.cover,1024,Yt,Nn,{mip:1}),we.uMacro.value=r(Fn.macro,1024,Yt,Nn,{mip:1}),we.uLight.value=r(Fn.light,2048,Yt,Nn,{mip:1})}var jc={};ho(jc,{HE:()=>cs,P:()=>M,S:()=>D,adopt:()=>td,aimOff:()=>Zc,aimOn:()=>Yc,ally:()=>Vc,attack:()=>Vi,begin:()=>_l,bench:()=>ad,boot:()=>N0,dodge:()=>gl,draw:()=>ml,drink:()=>Xc,ember:()=>vl,foe:()=>Rn,fromCode:()=>S0,goLight:()=>U0,goalPos:()=>yl,hearths:()=>T0,hero:()=>Qf,hour:()=>Wi,hurtFoe:()=>io,hurtMe:()=>qc,joy:()=>Pr,jump:()=>Kc,keep:()=>Dr,key:()=>Si,lockOn:()=>$c,look:()=>Hc,mode:()=>he,noView:()=>Ex,now:()=>sd,perf:()=>nt,put:()=>kr,resize:()=>Ei,resume:()=>k0,save:()=>Dt,saved:()=>bl,setBlock:()=>Ds,setMode:()=>so,setPace:()=>L0,setRun:()=>D0,setTheme:()=>ld,setZoom:()=>z0,step:()=>pl,taleCode:()=>M0,talk:()=>Pt,tapAt:()=>id,toTitle:()=>od,turn:()=>wl,use:()=>zr,view:()=>zs,whistle:()=>xl,wish:()=>Jc});var hf=class{constructor(e={}){Object.assign(this,{scale:.82,lo:.56,keep:.74,max:1,lock:0,canLock:!0,wish:"auto",lean:0,n:0,t:0,bad:0,good:0,pin:0,nope:0,tr:null,fps:0},e),this.set(this.wish)}set(e){this.wish=e,this.lock=e==="sharp"&&this.canLock?1:0,this.bad=this.good=0,this.tr=null,this.pin=this.nope=0}get gap(){return this.lock?28.5:12.5}frame(e,t){if(e>.19)return this.n=this.t=0,null;if(this.n++,this.t+=e,this.t<1.3)return null;let i=this.fps=this.n/this.t;return this.n=this.t=0,this.judge(i,t)}judge(e,t){let i=this.lock?30:60,s=i*(this.lock?.915:.87),r=i*.965,a=this.tr,o=l=>(this.scale=Math.min(this.max,Math.max(this.lo,l)),{scale:this.scale});if(a)return this.tr=null,this.bad=this.good=0,a.dir<0?e<a.f*1.06?(this.pin=t+4e4,!this.lock&&e>26&&e<34&&this.canLock&&(this.lock=1),o(a.s)):null:e<s?(this.nope=t+6e4,o(a.s)):null;if(e<s)return this.good=0,++this.bad<2?null:(this.bad=0,!this.lock&&this.canLock&&this.wish!=="smooth"&&this.scale*.9<this.keep?(this.lock=1,o(this.max)):this.scale>this.lo+.005&&this.pin<t?(this.tr={dir:-1,f:e,s:this.scale},o(this.scale*Math.max(.8,Math.min(.92,Math.sqrt(e/i)+.02)))):this.lean<3?(this.lean++,{lean:this.lean}):!this.lock&&this.canLock?(this.lock=1,o(Math.min(this.max,this.scale*1.25))):null);if(this.bad=0,e>=r&&this.scale<this.max-.005&&this.nope<t){if(++this.good>=(this.lock?4:5))return this.good=0,this.tr={dir:1,f:e,s:this.scale},o(this.scale*1.09)}else this.good=0;return null}};var Yp=null,uf=!1,Zp="",qp=0,uv=null,dS=!1,Xp=(n,e)=>Promise.race([n,new Promise((t,i)=>setTimeout(()=>i(Error("too slow")),e))]);async function fv(){if(typeof window.claude?.use!="function")return null;try{let[n,e]=await Xp(Promise.all([window.claude.use("user"),window.claude.use("db")]),2e4);if(!n||!e)return null;let t=await Xp(n.id(),1e4);if(!t)return null;let i=e.doc(`data/users/${t}/tale`),s=await Xp(i.get(),12e3);if(!s.exists&&s.metadata?.fromCache||(Yp=i,dS=!0,!s.exists))return null;let r=s.data();return!r||typeof r.tale!="string"?null:(Zp=r.tale,{at:+r.at||0,tale:JSON.parse(r.tale),on:r.on||""})}catch(n){return console.info("Saving in this browser only:",n.message),null}}function Oa(n,e=!1){if(!Yp)return;let t=JSON.stringify({...n,opt:void 0}),i=Date.now();if(t===Zp)return;if(uf||!e&&i-qp<15e3){clearTimeout(uv),uv=setTimeout(()=>Oa(n),uf?1500:Math.max(500,15e3-(i-qp)));return}uf=!0,qp=i;let s={v:1,at:n.at||i,tale:t,on:matchMedia("(pointer:coarse)").matches?"phone":"computer"};Yp.set(s).then(()=>{Zp=t},r=>console.info("Could not save to your account just now:",r.message)).finally(()=>{uf=!1})}var Mf={};ho(Mf,{MOOD:()=>jp,SUN:()=>bc,T:()=>ue,build:()=>am,cast:()=>br,casters:()=>nm,eye:()=>wc,frustum:()=>wf,hours:()=>Ga,lake:()=>yf,meadow:()=>Ko,river:()=>_f,riverPts:()=>wr,rocks:()=>es,scene:()=>$e,setHour:()=>sm,shadowPass:()=>rm,shadowScene:()=>tm,skyTick:()=>bf,stat:()=>xf,time:()=>ai,trees:()=>yi,update:()=>om,waterAt:()=>ts});var $e=new bs,tm=new bs;$e.matrixWorldAutoUpdate=!0;var ue=Wo[1],Oi=(n,e,t)=>new z(n,e,t);var nm=[];function br(n,e,t={}){let i=sn(e,t.fs||"void main(){oC=vec4(1.);}",{plain:1,side:t.side??Gt,u:n.material.uniforms,d:{DEPTH:1,...t.d}}),s=new ot(n.geometry,i);return s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.userData.of=n,tm.add(s),nm.push(s),s}var _r=32,pS=6,$s,Zo,Ha,ia=[],mS=`in vec3 position;in vec4 aT;out vec3 vP;out vec4 vHz;uniform vec4 uRg[6];
#ifdef LITE
out vec3 vLm;out float vK;
#endif

void main(){float s=aT.z/32.;vec2 g=position.xz;int l=int(aT.w);vec2 w=aT.xy+g*s;float h=hAt(w);float d=distance(vec3(w.x,h,w.y),cameraPosition);float k=sat((d-uRg[l].x)/(uRg[l].y-uRg[l].x));
 vec2 fr=fract(g*.5)*2.;g-=fr*k;w=aT.xy+g*s;h=hAt(w);vP=vec3(w.x,h-position.y*(2.+s*3.),w.y);vHz=haze(vP);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
#ifdef LITE
 vK=thaw(vP.xz);vLm=lamps(vP,vec3(0.,1.,0.));
#endif
}`,gS=`in vec3 vP;in vec4 vHz;in vec3 vLm;in float vK;uniform sampler2D uSplat;uniform sampler2DArray uGA,uGN;uniform vec3 uAvg[6];uniform float uPx;
void main(){vec2 uv=wuv(vP.xz);vec4 sp=texture(uSplat,uv),mc=texture(uMacro,uv),li=texture(uLight,uv);vec2 tn=texture(uTN,(vP.xz+1025.)/2050.).rg*2.-1.;vec3 N0=vec3(tn.x,sqrt(max(.02,1.-dot(tn,tn))),tn.y);
 float D=distance(vP,cameraPosition),W=mc.z*vK;vec4 w=sat((sp-.5)*2.1+.5)*smoothstep(.02,.12,sp);float m=max(max(w.x,w.y),max(w.z,w.w));float L=m==w.x?2.:m==w.y?1.:m==w.z?3.:4.;bool rk=L==2.&&m>.3;
 vec2 q=rk?(abs(N0.x)>abs(N0.z)?vP.zy:vP.xy)*vec2(1.,-1.):vP.xz;float s=rk?.115:L==1.?.36:L==3.?.40:.30;float ld=log2(max(D*uPx,.001));
 vec3 gA=uAvg[0],nm=vec3(.5);if(D<150.){vec3 g1=textureLod(uGA,vec3(vP.xz*.31,0.),ld-1.69).rgb;gA=mix(g1*g1,gA,smoothstep(85.,150.,D));float ls=m>.45?L:0.,ss2=m>.45?s:.31;vec2 qs=m>.45?q:vP.xz;nm=mix(textureLod(uGN,vec3(qs*ss2,ls),ld+log2(ss2)).rgb,nm,smoothstep(85.,150.,D));}float hb=nm.z;
 float gl=dot(gA,vec3(.3,.55,.15));float dry=smoothstep(.02,.42,W+mc.r*.22-.10);vec3 a=mix(gA*vec3(.72,.92,.62),gl*mix(vec3(1.42,1.06,.56),vec3(1.25,.92,.60),mc.a),dry);
 if(m>.02){vec3 b=uAvg[int(L)];if(D<150.){vec3 b1=textureLod(uGA,vec3(q*s,L),ld+log2(s)).rgb;b=mix(b1*b1,b,smoothstep(85.,150.,D));}if(rk){vec3 f=textureLod(uGA,vec3(q*.023,2.),ld-5.4).rgb;b=mix(b,uAvg[2],sat(D*.012))*mix(vec3(1.),f*f/max(uAvg[2],vec3(.02)),.8);}a=mix(a,b,smoothstep(.30,.62,m+(hb-.5)*.35));}
 a*=.70+.55*mc.r;float lk=step(distance(vP.xz,vec2(480.,230.)),300.),wetB=smoothstep(40.55,39.9,vP.y)*lk;a*=1.-.5*wetB;
 float sn=W*1.75-.62+(N0.y-.86)*1.7-w.x*.25+(mc.a-.5)*.9-(hb-.5)*.5-sp.z*.42-sp.y*.18+(1.-li.a)*-.35;float sc=smoothstep(0.,.20,sn)*(1.-wetB);a=mix(a,vec3(.80,.86,.93),sc);
 if(uBuild.x<.999){float k=sat(uBuild.x*1.6-mc.r*.6);float g0=1.-smoothstep(0.,fwidth(vP.y*.1)*1.4,.5-abs(fract(vP.y*.1)-.5));a=mix(mix(vec3(.30,.27,.23),vec3(.62,.40,.16),g0*.55),a,k);sc*=k;}
 vec3 Nn=normalize(N0+vec3(nm.x*2.-1.,0.,nm.y*2.-1.)*(1.-sc*.75)*smoothstep(90.,20.,D));float sv=dot(li.rgb,uLW);vec4 sq=uShM*vec4(vP+N0*.07,1.);vec2 e2=abs(sq.xy-.5);if(max(e2.x,e2.y)<.5)sv=min(smoothstep(.04,.62,sv),mix(1.,texture(uShadow,vec3(sq.xy,sq.z-.0008)),smoothstep(.5,.42,max(e2.x,e2.y))));
 vec3 c=a*(uSunC*sv*max(dot(Nn,uSun),0.)+amb(Nn)*(li.a*.92+.08)+vLm);OUT(mix(c,vHz.rgb,vHz.a));}`,vS=`in vec3 vP;in vec4 vHz;uniform sampler2D uSplat;uniform sampler2DArray uGA,uGN;uniform vec3 uAvg[6];
const float SC[6]=float[6](.31,.36,.115,.40,.30,.13);
void lay(int i,float w,vec2 p,vec2 dx,vec2 dy,float nr,inout vec3 a,inout vec3 n,inout float hb,inout float tw){if(w<.012)return;vec3 c=uAvg[i];float h=.5;vec2 t=vec2(0);
 if(nr>0.){float s=SC[i];vec3 u=vec3(p*s,float(i));vec3 q=textureGrad(uGA,u,dx*s,dy*s).rgb;c=mix(c,q*q,nr);vec3 m=textureGrad(uGN,u,dx*s,dy*s).rgb;t=(m.xy*2.-1.)*nr;h=mix(.5,m.z,nr);}
 float k=pow(w,1.4)*(.18+h);k*=k;a+=c*k;n+=vec3(t.x,0.,t.y)*k;hb+=h*k;tw+=k;}
void main(){vec2 uv=wuv(vP.xz);vec4 sp=texture(uSplat,uv),mc=texture(uMacro,uv),li=texture(uLight,uv);vec2 tn=texture(uTN,(vP.xz+1025.)/2050.).rg*2.-1.;vec3 N0=vec3(tn.x,sqrt(max(.02,1.-dot(tn,tn))),tn.y);
 float D=distance(vP,cameraPosition),nr=1.-smoothstep(NEARD*.55,NEARD,D);vec2 dx=dFdx(vP.xz),dy=dFdy(vP.xz);
 float br=vn(vP.xz*.35)*.6+vn(vP.xz*1.7)*.4;vec4 w=sat((sp-.5+(br-.5)*.55)*2.4+.5);w*=smoothstep(.02,.12,sp);float gr=sat(1.-w.x-w.y-w.z-w.w);
 vec3 a=vec3(0),n=vec3(0);float hb=0.,tw=1e-4;
 lay(0,gr,vP.xz,dx,dy,nr,a,n,hb,tw);lay(1,w.y,vP.xz,dx,dy,nr,a,n,hb,tw);lay(3,w.z,vP.xz,dx,dy,nr,a,n,hb,tw);lay(4,w.w,vP.xz,dx,dy,nr,a,n,hb,tw);
 vec3 gA=a/tw;float W=cold(vP.xz,mc.z);
 // turf turns to straw in the cold and green again in the thaw
 float gl=dot(gA,vec3(.3,.55,.15));vec3 straw=gl*mix(vec3(1.42,1.06,.56),vec3(1.25,.92,.60),mc.a);vec3 lush=gA*vec3(.72,.92,.62);float dry=smoothstep(.02,.42,W+mc.r*.22-.10);a=mix(a,mix(lush,straw,dry)*tw,sat(gr*1.6)*.93);
 if(w.x>.012){vec2 rp=abs(N0.x)>abs(N0.z)?vec2(vP.z,-vP.y):vec2(vP.x,-vP.y);vec2 rx=dFdx(rp),ry=dFdy(rp);vec3 ra=vec3(0),rn=vec3(0);float rh=0.,rt=1e-4;lay(2,1.,rp,abs(rx)+0.*rx,ry,max(nr,.0),ra,rn,rh,rt);ra/=rt;{vec2 r2=rp*.023+vn(rp*.011)*.3;vec3 q=textureGrad(uGA,vec3(r2,2.),rx*.023,ry*.023).rgb,m=textureGrad(uGN,vec3(r2,2.),rx*.023,ry*.023).rgb;float fk=1.-nr*.55;ra*=mix(vec3(1.),q*q/max(uAvg[2],vec3(.02)),fk*.9);rn+=vec3(m.x*2.-1.,0.,m.y*2.-1.)*fk*1.5*rt;}ra*=.80+.36*vn(vec2(vP.y*.15+vn(rp*.035)*6.,rp.x*.006));
  float mos=smoothstep(.45,.8,vn(vP.xz*.11+7.))*smoothstep(.35,.75,N0.y)*(1.-W);ra=mix(ra,vec3(.045,.06,.018),mos*.75);float k=pow(w.x,1.4)*(.3+rh/rt);k*=k*1.3;a+=ra*k;n+=(rn/rt)*k;hb+=rh/rt*k;tw+=k;}
 a/=tw;n/=tw;hb/=tw;a*=.66+.62*(mc.r*.45+vn(vP.xz*.045)*.35+vn(vP.xz*.21)*.2);
 float wetB=smoothstep(LAKEH+.55,LAKEH-.1,vP.y)*step(distance(vP.xz,vec2(480.,230.)),300.);a*=1.-.5*wetB;
 // snow settles on whatever faces up, first in the hollows
 float sn=W*1.75-.62+(N0.y-.86)*1.7-w.x*.25+(vn(vP.xz*.07)-.5)*.75+(vn(vP.xz*.9)-.5)*.22*nr-(hb-.5)*.55*nr-sp.z*.42-sp.y*.18+(1.-li.a)*-.35;float sc=smoothstep(0.,.20,sn)*(1.-wetB);
 if(sc>.01){vec3 sa=vec3(.80,.86,.93);vec2 st=vec2(0);if(nr>0.){vec3 m=textureGrad(uGN,vec3(vP.xz*.13,5.),dx*.13,dy*.13).rgb;st=(m.xy*2.-1.)*nr;sa*=.92+.1*m.z;}a=mix(a,sa,sc);n=mix(n,vec3(st.x,0.,st.y)*.7,sc);}
 if(uBuild.x<.999){float k=smoothstep(0.,1.,uBuild.x*1.6-vn(vP.xz*.02)*.6);float ln=abs(fract(vP.y*.1)-.5);float gl0=1.-smoothstep(0.,fwidth(vP.y*.1)*1.4,.5-ln);vec3 cl=mix(vec3(.30,.27,.23),vec3(.62,.40,.16),gl0*.55);a=mix(cl,a,k);n*=k;sc*=k;}
 vec3 Nn=normalize(N0+n*vec3(1.05,0.,1.05));
 float bv=dot(li.rgb,uLW);float sv=bv;
#ifdef SHADOWS
 float rt2=shad(vP,N0);sv=min(mix(bv,smoothstep(.04,.62,bv),1.-smoothstep(SRAD*.55,SRAD*.9,D)),mix(1.,rt2,.94));
#endif
 float nl=dot(Nn,uSun);vec3 c=a*(uSunC*sv*max(nl,0.)+amb(Nn)*(li.a*.92+.08)+lamps(vP,Nn));
 vec3 vd=normalize(cameraPosition-vP);float sp2=pow(max(dot(Nn,normalize(vd+uSun)),0.),mix(28.,90.,wetB))*(sc*.10+wetB*.5+.012);c+=uSunC*sv*sp2;
 if(sc>.3&&nr>.2){float gl2=step(.9965,h1(floor(vP.xz*46.)+floor(vd.xz*9.)));c+=gl2*sv*uSunC*.8*sc*nr;}
 OUT(mix(c,vHz.rgb,vHz.a));}`;async function xS(){let n=[],e=[];for(let l=-1;l<=_r+1;l++)for(let c=-1;c<=_r+1;c++)n.push(ze(c,0,_r),c<0||l<0||c>_r||l>_r?1:0,ze(l,0,_r));let t=_r+3;for(let l=0;l<_r+2;l++)for(let c=0;c<_r+2;c++){let h=l*t+c;e.push(h,h+t,h+1,h+1,h+t,h+t+1)}Zo=new ri,Zo.setAttribute("position",new qe(n,3)),Zo.setIndex(e),Ha=new gn(new Float32Array(4*700),4),Ha.setUsage(Fi),Zo.setAttribute("aT",Ha);for(let l=0;l<pS;l++){let c=32>>l,h=new Float32Array(c*c*2);for(let d=0;d<c;d++)for(let u=0;u<c;u++){let f=1e9,p=-1e9;if(l){let v=ia[l-1];for(let[g,m]of[[0,0],[1,0],[0,1],[1,1]]){let x=((d*2+m)*c*2+u*2+g)*2;f=Math.min(f,v[x]),p=Math.max(p,v[x+1])}}else for(let v=d*32;v<=d*32+32;v++)for(let g=u*32;g<=u*32+32;g++){let m=Fn.H[v*xn+g];m<f&&(f=m),m>p&&(p=m)}h[(d*c+u)*2]=f,h[(d*c+u)*2+1]=p}ia.push(h)}let i=["g0","g1","g2","g3","g4","g5"],[s,r]=await Promise.all([Xo("gc",i.map(l=>l+"_c.jpg"),ue.tex,{an:ue.hdr?4:2}),Xo("gn",i.map(l=>l+"_n.jpg"),ue.tex,{an:ue.hdr?4:1})]),a=s.isCompressedTexture||!s.image.data?[[.3232,.3025,.121],[.2334,.1772,.122],[.322,.2926,.2495],[.1924,.1407,.1033],[.1121,.1143,.1144],[.7647,.8149,.8865]].map(l=>Oi(...l)):i.map((l,c)=>{let h=s.image.data,d=ue.tex*ue.tex*4,u=0,f=0,p=0,v=0;for(let g=c*d;g<(c+1)*d;g+=964)u+=(h[g]/255)**2,f+=(h[g+1]/255)**2,p+=(h[g+2]/255)**2,v++;return Oi(u/v,f/v,p/v)}),o=sn(mS,ue.lite?gS:vS,{u:{uPx:{value:1},uRg:{value:[...Array(6)].map(()=>new _t)},uGA:{value:s},uGN:{value:r},uAvg:{value:a}},d:{NEARD:ue.near.toFixed(1),LAKEH:xi.toFixed(1),SRAD:ue.sR.toFixed(1),SHADOWS:1},name:"terrain"});$s=new ot(Zo,o),$s.frustumCulled=!1,$s.renderOrder=2,$s.userData.k="ground",$e.add($s)}var _c=new Ia,pv=new gt,ff=new Hs;function yS(n){ue.lite&&($s.material.uniforms.uPx.value=ue.tex*2*Math.tan(n.fov*Math.PI/360)/Math.max(200,ue.px||500)*1.15);let e=$s.material.uniforms.uRg.value;for(let a=0;a<6;a++){let o=ue.lod*2**a;e[a].set(o*.72,o*.98,0,0)}let t=0,i=Ha.array,s=n.position,r=(a,o,l)=>{let c=64<<a,h=32>>a,d=(l*h+o)*2,u=o*c-Fa,f=l*c-Fa;if(ff.min.set(u,ia[a][d]-4,f),ff.max.set(u+c,ia[a][d+1]+1,f+c),!_c.intersectsBox(ff))return;let p=ff.distanceToPoint(s);if(!(p>ue.far+400)){if(a&&p<ue.lod*2**(a-1)){r(a-1,o*2,l*2),r(a-1,o*2+1,l*2),r(a-1,o*2,l*2+1),r(a-1,o*2+1,l*2+1);return}t<700&&(i[t*4]=u,i[t*4+1]=f,i[t*4+2]=c,i[t*4+3]=a,t++)}};return r(5,0,0),Zo.instanceCount=t,Ha.clearUpdateRanges(),Ha.addUpdateRange(0,t*4),Ha.needsUpdate=!0,t}var yi={n:0,x:null,start:new Uint32Array(1025)},pf=[],Jo,sa,yv=`uniform sampler2D uSplat;
vec3 leafCol(float l,float wood,float up,vec3 tA,vec3 tG,float W,float ever,float sd){float green=ever>.5?1.:smoothstep(.34,.06,W);vec3 t=mix(tA,tG,green);vec3 c=t*(.16+1.5*l*l+.25*l);c=mix(c,vec3(.11,.085,.06)*(.4+l*1.2),wood);return c;}
float snowOn(float W,float up,float sd){return smoothstep(.42,.86,up*.62+W*.92-.36+sd*.10);}
vec3 autumn(float k,float s){int i=int(k*7.99);vec3 a=i==0?vec3(.50,.155,.035):i==1?vec3(.66,.30,.05):i==2?vec3(.78,.47,.085):i==3?vec3(.36,.075,.035):i==4?vec3(.55,.215,.045):i==5?vec3(.44,.34,.085):i==6?vec3(.72,.38,.06):vec3(.30,.27,.075);return a*(.85+.3*s);}
`,df=`in vec3 position;in float aAO;in vec4 aN;in vec2 uv;in vec4 aI;in vec4 aJ;uniform float uHt,uKind,uWind;out vec2 vU;
#ifndef DEPTH
out vec3 vC;out vec3 vS;out vec4 vHz;out float vF;
#endif
`+yv+`void main(){vec3 p=position*uHt/16000.*aI.w*smoothstep(0.,.45,uBuild.y*1.45-fract(aJ.w*7.3));float c=aJ.x,s=aJ.y;p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);float hh=p.y/(uHt*aI.w);float gu=.5+.5*sin(uT*.35+aI.x*.02+aI.z*.013);float sw=(sin(uT*1.1+aJ.w*40.)*.6+sin(uT*2.3+aJ.w*70.)*.25)*hh*hh*(.10+.34*gu)*uWind;p.x+=sw;p.z+=sw*.6;
#ifdef LEAF
 p.y+=sin(uT*(2.6+gu)+position.x*.01+position.z*.013)*.045*uWind*(.5+gu);p.x+=sin(uT*3.1+position.y*.01)*.03*uWind;
#endif
 vec3 w=aI.xyz+p;vU=uv/2048.;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#ifndef DEPTH
 vec3 n=normalize(aN.xyz);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);vec4 li=textureLod(uLight,wuv(aI.xz),1.5);float W=cold(aI.xz,textureLod(uMacro,wuv(aI.xz),1.).z);float ao=aAO/32000.;float sv=sat(dot(li.rgb,uLW)*.75+hh*.75*smoothstep(-.05,.2,uSun.y)+.05);
 vec3 vd=normalize(w-cameraPosition);float nl=dot(n,uSun);
#ifdef LEAF
 float ever=step(6.5,uKind)*step(uKind,9.5);vec3 tA=uKind>4.5&&uKind<6.5?vec3(.86,.54,.075)*(.8+.4*aJ.w):autumn(aJ.z,aJ.w);vec3 tG=ever>.5?mix(vec3(.105,.165,.075),vec3(.075,.14,.095),aJ.w):mix(vec3(.20,.33,.055),vec3(.13,.25,.045),aJ.z);
 float green=ever>.5?1.:smoothstep(.34,.06,W);tG=mix(tG,mix(vec3(.98,.60,.68),vec3(1.,.86,.86),fract(aJ.w*3.7)),1.-smoothstep(41.,45.,distance(aI.xz,vec2(120.,-884.))));vC=mix(tA,tG,green)*(.8+.35*aJ.w);float tr=pow(max(dot(vd,uSun),0.),3.)*.9+.22;
 vS=uSunC*sv*(max(nl*.72+.28,0.)*ao+tr*ao*ao*.75*(1.-ever*.6))+amb(n)*(ao*.92+.04)*(.35+.65*li.a);vS+=lamps(w,n)*ao;vF=smoothstep(.42,.86,sat(aN.w)*.62+W*.92-.36+aJ.w*.10);
#else
 vC=vec3(1.);vS=uSunC*sv*max(nl,0.)*ao+amb(n)*ao*(.4+.6*li.a)+lamps(w,n);vF=smoothstep(.5,.95,sat(n.y*.55+dot(n.xz,vec2(-.55,-.6))*.5)+W*.8-.35);
#endif
 vHz=haze(w);
#endif
}`,_S=`in vec2 vU;in vec3 vC;in vec3 vS;in vec4 vHz;in float vF;uniform sampler2D uLeaf;void main(){vec4 t=texture(uLeaf,vU);
#ifdef A2C
 float a=sat((t.a-.42)/max(fwidth(t.a),.0001)+.5);if(a<.05)discard;
#else
 if(t.a<.40)discard;
#endif
 vec3 c=vC*(.14+1.45*t.r*t.r+.3*t.r);c=mix(c,vec3(.10,.075,.05)*(.4+t.r),t.g);c=mix(c,vec3(.80,.86,.93)*(.6+.4*t.r),vF*(1.-t.g*.5));c*=vS;c=mix(c,vHz.rgb,vHz.a);OUT(c);
#ifdef A2C
 if(a<.97)oC.a=a;
#endif
}`,bS="in vec2 vU;in vec3 vC;in vec3 vS;in vec4 vHz;in float vF;uniform sampler2D uBark;void main(){vec3 t=texture(uBark,vU).rgb;t*=t;t=mix(t*1.05,vec3(.8,.86,.93),vF*.85);vec3 c=t*vS;OUT(mix(c,vHz.rgb,vHz.a));}",wS="in vec3 position;in float aId;uniform highp sampler2D uInst;uniform vec4 uKd[14];uniform float uR0;out vec2 vU;out vec3 vC;out vec3 vS;out vec4 vHz;flat out vec2 vW;"+yv+`
void main(){int id=int(aId);ivec2 q=ivec2((id&255)*2,id>>8);vec4 a=texelFetch(uInst,q,0),b=texelFetch(uInst,q+ivec2(1,0),0);int k=int(b.x);vec4 kd=uKd[k];float s=kd.x*a.w*smoothstep(0.,.45,uBuild.y*1.45-fract(b.w*7.3));vec3 tc=vec3(cameraPosition.x-a.x,0.,cameraPosition.z-a.z);float D=length(tc);tc/=max(D,.01);vec3 rt=vec3(tc.z,0.,-tc.x);
 float gu=.5+.5*sin(uT*.35+a.x*.02+a.z*.013);vec3 w=a.xyz+rt*position.x*s+vec3(0.,position.y*s-.02*s,0.);w.xz+=(sin(uT*1.1+b.w*40.)*.6)*position.y*position.y*(.1+.34*gu);
 float fd=smoothstep(uR0-7.,uR0,D);if(fd<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}vW.y=fd;
 int cell=k*4+int(b.w*3.99);vec2 cu=vec2(position.x+.5,position.y);if(fract(b.w*17.)>.5)cu.x=1.-cu.x;vU=(vec2(float(cell&7),float(cell>>3))+vec2(cu.x*.984+.008,1.-(cu.y*.984+.008)))/vec2(8.,7.);
 vec4 li=textureLod(uLight,wuv(a.xz),2.);float W=cold(a.xz,textureLod(uMacro,wuv(a.xz),1.).z);float hh=position.y;float sv=sat(dot(li.rgb,uLW)*.7+hh*.8*smoothstep(-.05,.2,uSun.y)+.04);
 vec3 n=normalize(rt*position.x*1.5+tc*.75+vec3(0.,(hh-.42)*1.25,0.));vec3 vd=normalize(w-cameraPosition);float ever=step(6.5,float(k))*step(float(k),9.5);vec3 tA=k==5||k==6?vec3(.86,.54,.075)*(.8+.4*b.w):autumn(b.z,b.w);vec3 tG=ever>.5?mix(vec3(.105,.165,.075),vec3(.075,.14,.095),b.w):mix(vec3(.20,.33,.055),vec3(.13,.25,.045),b.z);
 float green=ever>.5?1.:smoothstep(.34,.06,W);tG=mix(tG,mix(vec3(.98,.60,.68),vec3(1.,.86,.86),fract(b.w*3.7)),1.-smoothstep(41.,45.,distance(a.xz,vec2(120.,-884.))));vC=mix(tA,tG,green)*(.8+.35*b.w);float tr=pow(max(dot(vd,uSun),0.),3.)*.75+.18;vS=uSunC*sv*(max(dot(n,uSun)*.72+.28,0.)+tr*.6*(1.-ever*.6))+amb(n)*.9*(.35+.65*li.a);vW.x=W*.92+b.w*.10;vHz=haze(w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,MS=`in vec2 vU;in vec3 vC;in vec3 vS;in vec4 vHz;flat in vec2 vW;uniform sampler2D uImp;void main(){vec4 t=texture(uImp,vU);
#ifdef A2C
 float a=sat((t.a-.36)/max(fwidth(t.a),.0001)+.5);if(a<.05)discard;
#else
 if(t.a<.36)discard;
#endif
 if(vW.y<.99&&vn(vU*vec2(8.,7.)*34.)*.84+.08>vW.y)discard;vec3 c=vC*(.10+1.75*t.r*t.r+.25*t.r);c=mix(c,vec3(.12,.095,.07)*(.3+1.3*t.r),t.g);float s=smoothstep(.42,.86,t.b*.75+vW.x-.36)*(1.-t.g*.6);c=mix(c,vec3(.80,.86,.93)*(.35+.65*sqrt(t.r)),s);c*=vS*(.45+.75*t.r);c=mix(c,vHz.rgb,vHz.a);OUT(c);
#ifdef A2C
 if(a<.97)oC.a=a;
#endif
}`;function mv(n,e){let t=e[1],i=new ri,s=new Int16Array(n,e[0],t*8),r=new Int8Array(n,e[0],t*16),a=new Ms(s,8),o=new Ms(r,16);return i.setAttribute("position",new Zi(a,3,0)),i.setAttribute("aAO",new Zi(a,1,3)),i.setAttribute("aN",new Zi(o,4,8,!0)),i.setAttribute("uv",new Zi(a,2,6)),i.setIndex(new Ft(new Uint16Array(n,e[2],e[3]),1)),i}async function SS(){let[n,e,t,i,s,...r]=await Promise.all([yr("trees.bin",3),qo("trees.json"),yr("forest.bin"),As("leaves.webp",{clamp:1,an:2}),As("imp.webp",{clamp:1}),...[0,1,2,3].map(b=>As(`k${b}_c.jpg`,{an:2}))]),a=new Uint16Array(t);{let b=[[-448,330,25.5],[-568,368,19.5],[-546,360,9],[-306,494,6],[-84,645,7],[146,-676,18]],S=[];for(let w=0;w<a.length;w+=6){let A=a[w]/31.9-1024,C=a[w+2]/31.9-1024;b.some(I=>Ne(A,C,I[0],I[1])<I[2])||S.push(w)}let T=new Uint16Array(S.length*6);S.forEach((w,A)=>T.set(a.subarray(w,w+6),A*6)),a=T}let o=[[-462,317,1.95,0],[-431,320,1.75,0],[-449,350,1.85,0],[-478,318,1.35,0],[-424,342,1.25,1],[-470,350,1.2,0]],l=zt(77);for(let b=0;b<11;b++){let S=b/11*6.283+.28,T=25+l()*10;o.push([120+Math.sin(S)*T,-884+Math.cos(S)*T*.86,.44+l()*.16,[5,0,1][b%3]])}let c=yi.n=a.length/6+o.length,h=new Uint16Array(c*6),d=b=>ze(a[b*6+2]/31.9/64|0,0,31)*32+ze(a[b*6]/31.9/64|0,0,31);{let b=0,S=o.map(([w,A,C,I])=>({c:ze((A+1024)/64|0,0,31)*32+ze((w+1024)/64|0,0,31),d:[(w+1024)*31.9,(re(w,A)+19.9)*100,(A+1024)*31.9,C*4e3,l()*62e3,I]})).sort((w,A)=>w.c-A.c),T=0;for(let w=0;w<a.length/6;w++){for(;T<S.length&&S[T].c<=d(w);)h.set(S[T++].d,6*b++);h.set(a.subarray(w*6,w*6+6),6*b++)}for(;T<S.length;)h.set(S[T++].d,6*b++)}let u=yi.x=new Float32Array(c*8),f=zt(5),p=Math.ceil(c/256),v=new Float32Array(512*p*4),g=0;for(let b=0;b<c;b++){let S=b*8,T=h[b*6]/31.9-1024,w=h[b*6+1]/100-20,A=h[b*6+2]/31.9-1024,C=h[b*6+3]/4e3,I=h[b*6+4]/1e4,k=h[b*6+5];u.set([T,w,A,C,k,I,ze(f()*.55+.45*(.5+.5*Math.sin(T*.011+A*.017+2*Math.sin(A*.006)))),f()],S);let U=(b&255)*8+(b>>8)*2048;v.set([T,w,A,C,k,I,u[S+6],u[S+7]],U);let L=ze((A+1024)/64|0,0,31)*32+ze((T+1024)/64|0,0,31);for(;g<=L;)yi.start[g++]=b}for(;g<=1024;)yi.start[g++]=c;let m=new Jr(v,512,p,Nn,Qn);m.minFilter=m.magFilter=ln,m.needsUpdate=!0;let x={uLeaf:{value:i},uWind:{value:1}},_=ue.hdr?{A2C:1}:{};e.forEach((b,S)=>{let T={ht:b.ht,lod:[]};if(b.lod.forEach((w,A)=>{if(A===2?!ue.lite&&!ue.hand:!A&&!ue.full){T.lod.push({n:0,cap:0,g:[],ms:[]});return}let C=A?420:60,I=new gn(new Float32Array(C*4),4),k=new gn(new Float32Array(C*4),4);I.setUsage(Fi),k.setUsage(Fi);let U={I,J:k,n:0,cap:C,g:[]};for(let L of["b","l"])if(w[L]){let G=mv(n,w[L]);G.setAttribute("aI",I),G.setAttribute("aJ",k),G.instanceCount=0;let W={uHt:{value:b.ht},uKind:{value:S},uWind:x.uWind,uBark:{value:r[b.bark]},uLeaf:x.uLeaf},Y=L==="l"?sn(df,_S,{u:W,side:Gt,d:{LEAF:1,..._},a2c:!!ue.hdr}):sn(df,bS,{u:W}),ne=new ot(G,Y);ne.frustumCulled=!1,ne.renderOrder=L==="l"?1.5:1,ne.userData.k=L==="l"?"leaves":"bark",$e.add(ne),U.g.push(G),ne.visible=!1,(U.ms||(U.ms=[])).push(ne),ue.lite&&A===2&&U.ms.push(br(ne,df,{d:L==="l"?{LEAF:1}:{},fs:L==="l"?"in vec2 vU;uniform sampler2D uLeaf;void main(){if(texture(uLeaf,vU).a<.4)discard;oC=vec4(1.);}":void 0}))}T.lod.push(U)}),ue.hdr){let w=b.lod[ue.hand?2:1],A=300,C=new gn(new Float32Array(A*4),4),I=new gn(new Float32Array(A*4),4);C.setUsage(Fi),I.setUsage(Fi),T.sh={I:C,J:I,n:0,cap:A,g:[],ms:[]};for(let k of["b","l"])if(w[k]){let U=mv(n,w[k]);U.setAttribute("aI",C),U.setAttribute("aJ",I),U.instanceCount=0;let L=new ot(U,{uniforms:{...we,uHt:{value:b.ht},uKind:{value:S},uWind:x.uWind,uBark:{value:r[b.bark]},uLeaf:x.uLeaf}});T.sh.g.push(U),T.sh.ms.push(L,br(L,df,{d:k==="l"?{LEAF:1}:{},fs:k==="l"?"in vec2 vU;uniform sampler2D uLeaf;void main(){if(texture(uLeaf,vU).a<.4)discard;oC=vec4(1.);}":void 0}))}}pf.push(T)});let y=new ri;y.setAttribute("position",new qe([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setIndex([0,1,2,0,2,3]),sa=new gn(new Uint16Array(c),1),sa.setUsage(Fi),sa.gpuType=Qn,y.setAttribute("aId",sa),Jo=new ot(y,sn(wS,MS,{u:{uInst:{value:m},uImp:{value:s},uR0:{value:ue.near},uKd:{value:e.map(b=>new _t(b.span,b.ht,0,0))}},side:Gt,d:_,a2c:!!ue.hdr})),Jo.frustumCulled=!1,Jo.renderOrder=3,Jo.userData.k="far trees",$e.add(Jo)}var Yo=new ws,xf={tiles:0,imp:0,near:0},Jp=Oi(0,0,0),gv=(n,e,t)=>{if(n.n>=n.cap)return 0;let i=n.n++*4,s=n.I.array,r=n.J.array;return s[i]=e[t],s[i+1]=e[t+1],s[i+2]=e[t+2],s[i+3]=e[t+3],r[i]=Math.cos(e[t+5]),r[i+1]=Math.sin(e[t+5]),r[i+2]=e[t+6],r[i+3]=e[t+7],1};function TS(n){let e=n.position,t=yi.x,i=ue.near,s=ue.full,r=ue.hand?40:1e4,a=ue.hdr,o=0,l=0,c=0;a&&(n.getWorldDirection(Jp),o=e.x+Jp.x*ue.sR*.45,l=e.z+Jp.z*ue.sR*.45,c=(ue.sR+9)*(ue.sR+9));for(let p of pf){for(let v of p.lod)v.n=0;p.sh&&(p.sh.n=0)}let h=0,d=0,u=sa.array,f=[];for(let p=0;p<32;p++)for(let v=0;v<32;v++){let g=p*32+v,m=yi.start[g],x=yi.start[g+1];if(m===x)continue;let _=v*64-992,y=p*64-992,b=Math.hypot(_-e.x,y-e.z);if(b>ue.far)continue;Yo.center.set(_,(ia[0][g*2]+ia[0][g*2+1])*.5+9,y),Yo.radius=50+(ia[0][g*2+1]-ia[0][g*2])*.5;let S=_c.intersectsSphere(Yo);!S&&b>ue.sR+50||f.push([b,m,x,S])}f.sort((p,v)=>p[0]-v[0]);for(let[p,v,g,m]of f)if(p-46<i)for(let x=v;x<g;x++){let _=x*8,y=t[_]-e.x,b=t[_+2]-e.z,S=Math.sqrt(y*y+b*b);if(S<i){let T=pf[t[_+4]];if(a){let w=t[_]-o,A=t[_+2]-l;if(w*w+A*A<c&&gv(T.sh,t,_),!m)continue;let C=T.ht*t[_+3];if(Yo.center.set(t[_],t[_+1]+C*.5,t[_+2]),Yo.radius=C*.66,S>C&&!_c.intersectsSphere(Yo))continue}d+=gv(T.lod[S<s?0:a?S<r?1:2:S<9?1:2],t,_)}S>i-7&&m&&(u[h++]=x)}else if(m)for(let x=v;x<g;x++)u[h++]=x;for(let p of pf)for(let v of p.sh?[...p.lod,p.sh]:p.lod){for(let g of v.g)g.instanceCount=v.n;for(let g of v.ms)g.visible=v.n>0;if(v.n)for(let g of[v.I,v.J])g.clearUpdateRanges(),g.addUpdateRange(0,v.n*4),g.needsUpdate=!0}Jo.geometry.instanceCount=h,sa.clearUpdateRanges(),sa.addUpdateRange(0,h),sa.needsUpdate=!0,xf.imp=h,xf.near=d}var es={n:0,x:null,start:new Uint32Array(1025)},mf=[],vv="in vec3 position;in vec3 normal;in vec4 aI;in vec4 aJ;out vec3 vP,vN,vO;out vec4 vHz;void main(){vec3 p=position*aI.w,n=normal;float c=aJ.x,s=aJ.y;p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);vO=position*aI.w;vP=aI.xyz+p;vN=n;vHz=haze(vP);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",ES=`in vec3 vP,vN,vO;in vec4 vHz;uniform sampler2DArray uGA,uGN;void main(){vec3 n=normalize(vN),a=abs(n);vec2 u=a.y>a.x&&a.y>a.z?vO.xz:a.x>a.z?vO.zy:vO.xy;vec3 t=texture(uGA,vec3(u*.34,2.)).rgb,m=texture(uGN,vec3(u*.34,2.)).rgb;t*=t;vec2 q=m.xy*2.-1.;n=normalize(n+(a.y>a.x&&a.y>a.z?vec3(q.x,0,q.y):a.x>a.z?vec3(0,q.y,q.x):vec3(q.x,q.y,0))*.8);
 vec2 uv=wuv(vP.xz);vec4 li=texture(uLight,uv);float W=cold(vP.xz,texture(uMacro,uv).z);float gy=vP.y-hAt(vP.xz);t*=.75+.5*vn(vO.xz*1.3+vO.y);float mo=smoothstep(.35,.8,n.y+vn(vO.xz*2.)*.5-.25)*(1.-W*.8);t=mix(t,vec3(.06,.075,.02)*(.6+m.z),mo*.8);t=mix(t,vec3(.80,.86,.93),smoothstep(.45,.75,n.y*.7+W*.75-.28+(m.z-.5)*.2));float sv=min(smoothstep(.02,.6,dot(li.rgb,uLW)),shad(vP,vN));float ao=(li.a*.8+.2)*smoothstep(-.25,.7,gy);vec3 c=t*(uSunC*sv*max(dot(n,uSun),0.)+amb(n)*ao+lamps(vP,n));OUT(mix(c,vHz.rgb,vHz.a));}`;async function AS(){let n=new Uint16Array(await yr("rocks.bin",.3)),e=es.n=n.length/6,t=es.x=new Float32Array(e*6),i=0;for(let s=0;s<e;s++){let r=n[s*6]/31.9-1024,a=n[s*6+2]/31.9-1024,o=Math.hypot(re(r+3,a)-re(r-3,a),re(r,a+3)-re(r,a-3))/6;t.set([r,n[s*6+1]/100-20,a,o>.95?0:n[s*6+3]/4e3,n[s*6+4]/1e4,n[s*6+5]],s*6);let l=ze((a+1024)/64|0,0,31)*32+ze((r+1024)/64|0,0,31);for(;i<=l;)es.start[i++]=s}for(;i<=1024;)es.start[i++]=e;for(let s=0;s<4;s++){let r=new Pa(1,ue.hdr?5:3),a=r.attributes.position,o=zt(s*91+7),l=[...Array(11)].map(()=>[Oi(o()*2-1,o()*1.6-.6,o()*2-1).normalize(),.52+o()*.3]),c=[1+o()*.5,.62+o()*.35,.8+o()*.4],h=Oi(0,0,0);for(let y=0;y<a.count;y++){h.fromBufferAttribute(a,y);for(let[S,T]of l){let w=h.dot(S)-T;w>0&&h.addScaledVector(S,-w*.92)}let b=1+.05*Math.sin(h.x*9+s)*Math.sin(h.y*11+s*2)*Math.sin(h.z*8);a.setXYZ(y,h.x*c[0]*b,h.y*c[1]*b,h.z*c[2]*b)}let d=new Map,u=[],f=[];for(let y=0;y<a.count;y++){let b=[a.getX(y),a.getY(y),a.getZ(y)].map(T=>Math.round(T*500)).join(),S=d.get(b);S===void 0&&(S=u.length/3,d.set(b,S),u.push(a.getX(y),a.getY(y),a.getZ(y))),f.push(S)}let p=new ri;p.setAttribute("position",new qe(u,3)),p.setIndex(f),p.computeVertexNormals();let v=300,g=new gn(new Float32Array(v*4),4),m=new gn(new Float32Array(v*4),4);p.setAttribute("aI",g),p.setAttribute("aJ",m),p.instanceCount=0;let x=new ot(p,sn(vv,ES,{u:{uGA:$s.material.uniforms.uGA,uGN:$s.material.uniforms.uGN}}));x.frustumCulled=!1,x.renderOrder=.5,x.userData.k="rocks",$e.add(x);let _=br(x,vv.replace(/out vec4 vHz;/,"").replace(/vHz=haze\(vP\);/,""));mf.push({g:p,I:g,J:m,n:0,cap:v,ms:[x,_]})}}function RS(n){let e=n.position,t=es.x,i=ue.rocks;for(let s of mf)s.n=0;for(let s=0;s<32;s++)for(let r=0;r<32;r++){let a=s*32+r,o=es.start[a],l=es.start[a+1];if(!(o===l||Math.hypot(r*64-992-e.x,s*64-992-e.z)>i+46))for(let c=o;c<l;c++){let h=c*6;if(Math.hypot(t[h]-e.x,t[h+2]-e.z)>i*Math.min(1,.35+t[h+3]*.4))continue;let u=mf[t[h+5]&3];if(u.n>=u.cap)continue;let f=u.n++*4;u.I.array.set([t[h],t[h+1],t[h+2],t[h+3]],f),u.J.array[f]=Math.cos(t[h+4]),u.J.array[f+1]=Math.sin(t[h+4])}}for(let s of mf)s.g.instanceCount=s.n,s.ms.forEach(r=>r.visible=s.n>0),s.I.needsUpdate=s.J.needsUpdate=!0}var im=[],CS=`in vec3 position;in vec4 aO;in float aB;
#ifdef FROND
in float aU;out vec3 vF;
#endif
out vec3 vC;out vec4 vHz;uniform sampler2D uSplat;uniform float uTS,uNr;
void main(){vec2 w=aO.xy*uTS;w+=floor((uP.xz-w)/uTS+.5)*uTS;vec4 sp=textureLod(uSplat,wuv(w),0.),mc=textureLod(uMacro,wuv(w),0.);float D=distance(w,uP.xz);
#ifdef LITE
 float cl=mc.a;
#else
 float cl=vn(w*.09)*.7+vn(w*.41)*.3;
#endif

#ifdef FERN
 float den=smoothstep(.12,.5,sp.y)*(1.-sp.z*2.)*smoothstep(.42,.6,cl)*(1.-sp.x*2.);
#else
 float den=(1.-sp.x*1.8-sp.z*2.6-sp.w*1.6-sp.y*.82)*(.35+cl*1.1);
#endif
 if(aO.w>den){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 gn=nAt(w);float gy=hAt(w);den*=step(gy<LAKEH+.35&&distance(w,vec2(480.,230.))<300.?1.:0.,.5);float W=cold(w,mc.z);
 float sc=step(aO.w,den)*(1.-smoothstep(uTS*.36,uTS*.5,D));
#ifdef FARG
 sc*=smoothstep(uNr*.30,uNr*.46,D);
#endif
if(sc<=0.||uBuild.z<=.01){gl_Position=vec4(2.,2.,2.,1.);return;}
 float r2=fract(aO.w*57.31);
#ifdef FROND
 vF=vec3(aU,aB,r2+floor(position.x*37.+position.z*53.)*0.);
#endif
 float hgt=(.55+.75*r2)*(.6+cl*.9)*mix(1.12,.62,smoothstep(.3,.8,W))*uBuild.z;float an=aO.z*6.283,c=cos(an),s=sin(an);vec3 p=position;float t=aB;p.xz=mat2(c,s,-s,c)*p.xz;p.xz*=1.+.25*r2;p.y*=hgt;
 float gu=vn(w*.045+uT*vec2(.55,.32));vec2 wi=vec2(sin(uT*1.9+w.x*.35+w.y*.2),cos(uT*1.5+w.y*.33))*(.03+.05*gu)+vec2(.16,.10)*gu*gu;vec2 aw=w-uP.xz;float pd=length(aw);wi+=aw/max(pd,.1)*(1.-smoothstep(.15,1.05,pd))*.55;p.xz+=wi*t*t;p.y-=dot(wi,wi)*.4*t;p.xz-=gn.xz*0.;
 vec3 q=vec3(w.x,gy-.03,w.y)+p;vec4 li=textureLod(uLight,wuv(w),0.);float bv=dot(li.rgb,uLW);
#ifdef FERN
 vec3 cA=mix(vec3(.30,.15,.045),vec3(.34,.22,.07),r2),cG=vec3(.075,.17,.03);
#else
 vec3 cA=mix(vec3(.40,.285,.115),vec3(.29,.215,.095),r2),cG=mix(vec3(.13,.205,.035),vec3(.19,.24,.05),r2);
#endif
 float dry=smoothstep(.02,.42,W+mc.r*.22-.10);vec3 a=mix(cG,cA,dry)*(.28+1.05*t);a=mix(a,vec3(.72,.79,.88),smoothstep(.45,.95,W+t*.25)*.75);vec3 n=normalize(gn+vec3(sin(an)*.35,.25,cos(an)*.35));vec3 vd=normalize(q-cameraPosition);
 float sv=smoothstep(.04,.62,bv);
#ifdef RTS
 vec4 sq=uShM*vec4(q,1.);sv*=texture(uShadowV,vec3(sq.xy,sq.z-.001));
#endif
 float tr=pow(max(dot(vd,uSun),0.),4.)*1.1*t;vC=a*(uSunC*sv*(max(dot(n,uSun)*.7+.3,0.)+tr)+amb(vec3(0.,1.,0.))*(li.a*.85+.1)*(.45+.55*t)+lamps(q,vec3(0.,1.,0.)));vHz=haze(q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,IS=`in vec3 vC,vF;in vec4 vHz;void main(){float y=vF.y,x=vF.x,ax=abs(x),L=min(smoothstep(-.02,.22,y),1.)*pow(max(1.-y,0.),.62)*1.02+.015;float s=y*17.-ax*1.9+(x>0.?.5:0.),i=floor(s),f=fract(s)-.5,r=ax/L;
 float wd=.50*sqrt(max(1.-r*r,0.))*(.80+.20*cos(ax*62.+i*2.))*smoothstep(1.02,.8,r);float e=max(wd-abs(f+.10*r*r),0.),aa=max(fwidth(s),.02);float st=(.022*(1.2-y)-ax)/max(fwidth(x),.002);float a=max(sat((wd-abs(f+.10*r*r))/aa+.5)*step(r,1.),sat(st+.5));
#ifdef A2C
 if(a<.08)discard;
#else
 if(a<.5)discard;
#endif
 float h=fract(sin(i*12.9+(x>0.?3.7:0.)+vF.z*91.)*4375.5);vec3 c=vC*(.80+.42*h)*(.72+.55*sat(f+.62))*(1.-.35*smoothstep(.07,.0,abs(f+.10*r*r))*step(.05,ax));c=mix(c,vC*vec3(1.25,.72,.42),smoothstep(.72,1.,r)*h*.8);if(st>0.)c=vC*vec3(.75,.55,.35);OUT(mix(c,vHz.rgb,vHz.a));
#ifdef A2C
 if(a<.97)oC.a=a;
#endif
}`,PS="in vec3 vC;in vec4 vHz;void main(){OUT(mix(vC,vHz.rgb,vHz.a));}";function LS(){let n=zt(3),e=(r,a,o,l)=>{let c=new ri;c.setAttribute("position",new qe(r.p,3)),c.setAttribute("aB",new qe(r.b,1)),c.setIndex(r.i),r.u&&c.setAttribute("aU",new qe(r.u,1));let h=new Float32Array(a*4);for(let f=0;f<a;f++)h.set([n(),n(),n(),n()],f*4);let d=new gn(h.slice(),4);d.setUsage(Fi),c.setAttribute("aO",d),c.instanceCount=a;let u=new ot(c,sn(CS,l.FROND?IS:PS,{u:{uTS:{value:o},uNr:{value:ue.gN[1]}},side:Gt,a2c:!!l.A2C,d:{LAKEH:"40.",...l}}));return u.frustumCulled=!1,u.renderOrder=.8,u.userData.full=u.userData.use=a,u.userData.src=h,u.userData.TS=o,u.userData.near=l.FARG?ue.gN[1]*.28:0,im.push(u),u.userData.k="grass",$e.add(u),u},t=(r,a,o,l,c,h,d,u)=>{let f=Math.cos(l+1.57),p=Math.sin(l+1.57),v=r.p.length/3;for(let m=0;m<=u;m++){let x=m/u,_=a+Math.cos(l)*d*x*x*(.35+.65*x),y=o+Math.sin(l)*d*x*x*(.35+.65*x),b=c*(x-.1*x*x*x),S=h*(1-x*x*.92)*(m===u?0:1);m<u?(r.p.push(_-f*S,b,y-p*S,_+f*S,b,y+p*S),r.b.push(x,x)):(r.p.push(_,b,y),r.b.push(1))}for(let m=0;m<u-1;m++){let x=v+m*2;r.i.push(x,x+1,x+2,x+1,x+3,x+2)}let g=v+(u-1)*2;r.i.push(g,g+1,g+2)},i=(r,a,o,l,c)=>{let h={p:[],b:[],i:[]};for(let d=0;d<r;d++){let u=d/r*6.28+n()*1.6;t(h,(n()-.5)*a,(n()-.5)*a,u,o*(.55+n()*.75),l*(.75+n()*.5),.06+n()*n()*.26,c)}return h};if(e(i(ue.hdr?9:6,.34,.36,ue.hdr?.0062:.0095,ue.hdr?3:2),ue.gN[0],ue.gN[1],{}),e(i(ue.hdr?7:5,.62,.42,ue.hdr?.013:.02,2),ue.grass,ue.gT,{FARG:1}),ue.hdr){let r={p:[],b:[],u:[],i:[]},a=8,o=6;for(let l=0;l<a;l++){let c=l/a*6.28+n()*.5,h=.66+n()*.3,d=.5+n()*.24,u=.85+n()*.5,f=Math.cos(c),p=Math.sin(c),v=r.p.length/3;for(let g=0;g<=o;g++){let m=g/o,x=h*(m*(.55+.45*m)),_=d*(Math.sin(Math.min(m*1.75,2.4))*.98)*(1-.1*m)-u*.16*m*m,y=.165*(1-.35*m);for(let b of[-1,1])r.p.push(f*x-p*y*b,_+.012-Math.abs(b)*.03*m,p*x+f*y*b),r.b.push(m),r.u.push(b)}for(let g=0;g<o;g++){let m=v+g*2;r.i.push(m,m+1,m+2,m+1,m+3,m+2)}}e(r,ue.grass/13|0,ue.gT*1.25,{FERN:1,FROND:1,A2C:1});return}let s={p:[],b:[],i:[]};for(let r=0;r<7;r++){let a=r/7*6.28+n()*.4,o=.62+n()*.25;for(let l=1;l<8;l++){let c=l/8,h=Math.cos(a)*o*c,d=Math.sin(a)*o*c,u=.62*Math.sin(c*2.5)*.72,f=.17*Math.sin(c*2.9+.25),p=-Math.sin(a),v=Math.cos(a);for(let g of[-1,1]){let m=s.p.length/3,x=.045;s.p.push(h-Math.cos(a)*x,u,d-Math.sin(a)*x,h+Math.cos(a)*x,u+.01,d+Math.sin(a)*x,h+p*g*f+Math.cos(a)*.05,u-.05,d+v*g*f+Math.sin(a)*.05),s.b.push(.3+c*.5,.3+c*.5,.75+c*.25),s.i.push(m,m+1,m+2)}}}e(s,ue.grass/14|0,ue.gT*1.25,{FERN:1})}var Ko=n=>{for(let e of im)e.userData.use=e.userData.full*n|0};function kS(n){let e=n.matrixWorld.elements,t=-e[8],i=-e[10],s=Math.hypot(t,i)||1,r=t/s,a=i/s,o=we.uP.value.x,l=we.uP.value.z,c=n.position.x,h=n.position.z,d=Math.tan(n.fov*Math.PI/360)*Math.max(n.aspect,1)*1.12+.06,u=Math.abs(e[9])>.75;for(let f of im){let p=f.userData,v=p.src,g=f.geometry.attributes.aO,m=g.array,x=p.TS,_=x*x*.25,y=p.near*p.near,b=0;for(let S=0;S<p.use;S++){let T=S*4,w=v[T]*x,A=v[T+1]*x;w+=Math.floor((o-w)/x+.5)*x,A+=Math.floor((l-A)/x+.5)*x;let C=w-o,I=A-l,k=C*C+I*I;if(k>_||k<y)continue;let U=w-c,L=A-h,G=U*r+L*a;if(!u&&(G<-1||Math.abs(U*a-L*r)>G*d+1.6))continue;let W=b++*4;m[W]=v[T],m[W+1]=v[T+1],m[W+2]=v[T+2],m[W+3]=v[T+3]}f.geometry.instanceCount=b,f.visible=b>0&&we.uBuild.value.z>.01,g.clearUpdateRanges(),g.addUpdateRange(0,b*4),g.needsUpdate=!0}}var yf,_f,wr=[],zS=`in vec3 vP;in vec2 vR;in vec4 vHz;uniform sampler2DArray uGN;uniform float uFlow;
vec2 rip(vec2 p,float s){vec3 a=texture(uGN,vec3(p*s+uT*vec2(.021,.013)*(1.+uFlow*2.),5.)).rgb,b=texture(uGN,vec3(p.yx*s*1.7-uT*vec2(.017,.026)*(1.+uFlow*2.),5.)).rgb;return (a.xy+b.xy-1.);}
void main(){vec3 v=vP-cameraPosition;float D=length(v);v/=D;float dp=vP.y-hAt(vP.xz);if(uFlow<.5&&dp<-.25)discard;vec4 li=texture(uLight,wuv(vP.xz));float W=cold(vP.xz,texture(uMacro,wuv(vP.xz)).z);
 vec2 fl=uFlow>.5?vec2(vR.y-uT*.9,vR.x):vP.xz;vec2 r=rip(uFlow>.5?vec2(vR.x,vR.y-uT*1.1):vP.xz,.09)+rip(uFlow>.5?vec2(vR.x,vR.y-uT*1.7):vP.xz,.31)*.7;float k=(uFlow>.5?.55:.24)/(1.+D*.012);
 // winter lays ice from the shore inward
 float ic=uFlow>.5?0.:smoothstep(.30,.62,W+.32*(vn(vP.xz*.035)-.5)+.25*smoothstep(4.,.5,dp));float crack=0.;if(ic>.01){float e=1.;vec2 q=vP.xz*.11+vn(vP.xz*.05)*1.5;vec2 c=floor(q);float m1=9.,m2=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=c+vec2(i,j);vec2 h=o+vec2(h1(o),h1(o+7.7));float dd=distance(q,h);if(dd<m1){m2=m1;m1=dd;}else m2=min(m2,dd);}crack=smoothstep(.035,.0,m2-m1);}
 vec3 n=normalize(vec3(r.x*k*(1.-ic*.93),1.,r.y*k*(1.-ic*.93)));vec3 rf=reflect(v,n);rf.y=abs(rf.y)+.01;float F=.025+.975*pow(1.-max(dot(-v,n),0.),5.);
 float sv=dot(li.rgb,uLW)*shad(vP,vec3(0.,1.,0.));vec3 up=amb(vec3(0.,1.,0.));vec3 deep=mix(vec3(.10,.115,.075),vec3(.010,.034,.040),1.-exp(-max(dp,0.)*.55));vec3 c=deep*(up*.75+uSunC*sv*.35);
 vec3 sk=skyL(rf,1.5);float hor=smoothstep(.0,.16,rf.y);sk=mix(sk*vec3(.20,.24,.24),sk,max(hor,uFlow*.4));c=mix(c,sk,F);
 vec3 H=normalize(uSun-v);c+=uSunC*sv*pow(max(dot(n,H),0.),mix(420.,60.,ic))*mix(3.2,.12,ic);
 float fo=0.;if(uFlow>.5){float e=abs(vR.x);fo=smoothstep(.55,.95,e+vn(vec2(vR.x*5.,vR.y*.8-uT*1.6))*.55-.2)*.5+smoothstep(.66,.86,vn(vec2(vR.x*7.,vR.y*.55-uT*2.1)))*.32;}else fo=smoothstep(.34,.02,dp+.10*sin(uT*.9+vn(vP.xz*.6)*7.))*smoothstep(.30,.7,vn(vP.xz*1.9+uT*.12))*.75;
 c=mix(c,(up*.8+uSunC*sv*.6)*vec3(.80,.86,.88),fo*(1.-ic));
 if(ic>0.){float sn=smoothstep(.38,.72,vn(vP.xz*.06+3.)*.65+vn(vP.xz*.5)*.35);vec3 ia=mix(vec3(.17,.30,.34),vec3(.70,.78,.85),sn*.85+crack*.3);vec3 l=ia*(uSunC*sv*max(uSun.y,0.)+up*(li.a*.8+.2));l=mix(l,sk,F*.7*(1.-sn*.8)+.05);l*=1.-crack*.28*(1.-sn);c=mix(c,l,ic);}
 float al=uFlow>.5?smoothstep(1.,.78,abs(vR.x))*(.86):sat(.34+dp*.75+F+ic);if(uFlow<.5)al*=smoothstep(-.12,.10,dp);OUT(mix(c,vHz.rgb,vHz.a));oC.a=sat(al);}`,DS="in vec3 position;in vec2 uv;out vec3 vP;out vec2 vR;out vec4 vHz;void main(){vP=position;vR=uv;vHz=haze(vP);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}";function US(n){let e=f=>({uGN:$s.material.uniforms.uGN,uFlow:{value:f}}),t=[],i=[],s=[];for(let f=0;f<=26;f++)for(let p=0;p<=26;p++)if(t.push(480-560/2+p/26*560,xi,230-560/2+f/26*560),i.push(0,0),p<26&&f<26){let v=f*27+p;s.push(v,v+26+1,v+1,v+1,v+26+1,v+26+2)}let o=(f,p,v,g)=>{let m=new wt;m.setAttribute("position",new qe(f,3)),m.setAttribute("uv",new qe(p,2)),m.setIndex(v);let x=new ot(m,sn(DS,zS,{u:e(g),tr:1,side:Gt,d:{SHADOWS:1}}));return x.renderOrder=6,x.frustumCulled=!1,x.userData.k="water",$e.add(x),x};yf=o(t,i,s,0);let l=n.river,c=[],h=[],d=[],u=0;for(let f=0;f<l.length;f+=3){let p=l[f],v=l[f+1],g=l[f+2];wr.push([p,v,g]);let m=Math.max(0,f-3),x=Math.min(l.length-3,f+3),_=l[x]-l[m],y=l[x+1]-l[m+1],b=Math.hypot(_,y)||1;_/=b,y/=b,f&&(u+=Math.hypot(p-l[f-3],v-l[f-2]));for(let S=0;S<5;S++){let T=S/2-1;c.push(p-y*T*9.5,g-.42,v+_*T*9.5),h.push(T,u*.16)}if(f){let S=f/3*5;for(let T=0;T<4;T++)d.push(S+T-5,S+T,S+T-4,S+T-4,S+T,S+T+1)}}_f=o(c,h,d,1)}function ts(n,e){if(Ne(n,e,480,230)<290&&re(n,e)<xi)return xi;let t=1e9,i=-1e9;for(let s=0;s<wr.length;s+=1){let r=wr[s],a=(r[0]-n)**2+(r[1]-e)**2;a<t&&(t=a,i=r[2]-.42)}return t<90&&re(n,e)<i?i:-1e9}var Ga={},gf,Kp,_v,yc,Ba,$p,NS=["dawn","day","dusk","night"],xv=`float sn(vec2 p,float N){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,N),b=mod(i.x+1.,N);return mix(mix(h1(vec2(a,i.y)),h1(vec2(b,i.y)),f.x),mix(h1(vec2(a,i.y+1.)),h1(vec2(b,i.y+1.)),f.x),f.y);}
vec2 billow(vec2 u){float a=sn(u*vec2(150.,38.),150.),b=sn(u*vec2(150.,38.)+vec2(0.,61.),150.),c=sn(u*vec2(430.,120.)+vec2(0.,9.),430.),d=sn(u*vec2(430.,120.)+vec2(0.,171.),430.);return((vec2(a,b)-.5)*vec2(.0046,.020)+(vec2(c,d)-.5)*vec2(.0020,.0085))*(1.-.8*uNight)*smoothstep(.0,.25,u.y);}
`,bc={dawn:Oi(.9,.22,.25).normalize(),day:Oi(-.55,.62,.42).normalize(),dusk:Oi(-.93,.17,-.1).normalize(),night:Oi(-.55,.62,.42).normalize()},jp={dawn:{sun:[4.4,2.8,1.5],e:.66,g:[1.03,1,.97],lw:[1,0,0],fog:1.45},day:{sun:[4.6,3.95,3.2],e:.6,g:[1.02,1,.985],lw:[0,1,0],fog:.8},dusk:{sun:[5.2,2.45,.95],e:.7,g:[1.05,.99,.95],lw:[0,0,1],fog:1.1},night:{sun:[.42,.56,.86],e:.42,g:[.92,1,1.13],lw:[0,1,0],fog:1}};async function FS(n){if($p=n.sky,await Promise.all(NS.map(async e=>{Ga[e]=await As(`sky_${e}.jpg`,{mip:!1}),xc[e]=Qp(Ga[e].image)})),gf=new mn(2048,512,{type:Yt,generateMipmaps:!0,minFilter:vi,magFilter:Xt,depthBuffer:!1}),gf.texture.wrapS=gr,we.uSky.value=gf.texture,_v=new Vs(-1,1,1,-1,0,1),Kp=new bs,yc=new Es({glslVersion:Xs,depthTest:!1,uniforms:{a:{value:null},b:{value:null},k:{value:0}},vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;uniform sampler2D a,b;uniform float k;out vec4 o;void main(){vec2 u=vec2(v.x,1.-v.y);o=vec4(mix(texture(a,u).rgb,texture(b,u).rgb,k),1.);}"}),Kp.add(new ot(new Ts(2,2),yc)),ue.lite){let e=new wt,t=[],i=[],s=64,r=18;for(let o=0;o<=r;o++)for(let l=0;l<=s;l++){let c=o?(o-1)/(r-1):-.35,h=Math.sign(c)*c*c*1.5707963,d=l/s*6.2831853;if(t.push(Math.cos(h)*Math.cos(d),Math.sin(h),Math.cos(h)*Math.sin(d),l/s,Math.max(c,0)),l<s&&o<r){let u=o*(s+1)+l;i.push(u,u+s+1,u+1,u+1,u+s+1,u+s+2)}}let a=new Ms(new Float32Array(t),5);e.setAttribute("position",new Zi(a,3,0)),e.setAttribute("uv",new Zi(a,2,3)),e.setIndex(i),Ba=new ot(e,sn("in vec3 position;in vec2 uv;out vec3 vD;out vec2 vU;out vec3 vH;void main(){vD=position;vU=uv;vH=haze(cameraPosition+vec3(position.x,.03,position.z)*400.).rgb;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*10.,1.);gl_Position=p.xyww;}",xv+"in vec3 vD;in vec2 vU;in vec3 vH;void main(){vec3 d=normalize(vD);vec3 c=texture(uSky,vU+billow(vU)).rgb;c=c*c*6.;float s=dot(d,uSun);if(s>.98){c+=uSunC*(1.-uNight)*(smoothstep(.99985,.99996,s)*14.+pow(max(s,0.),900.)*.9);if(uNight>.01){float m=smoothstep(.99955,.99968,s);c=mix(c,vec3(1.6,1.7,1.9),m*uNight)+uNight*vec3(.35,.42,.6)*pow(max(s,0.),260.)*.35;}}if(uNight>.01&&d.y>.02){vec2 sp=vec2(vU.x*620.,vU.y*vU.y*260.);vec2 id=floor(sp);float r=h1(id);if(r>.955){vec2 o=fract(sp)-.5;c+=uNight*smoothstep(.955,1.,r)*smoothstep(.16,.0,length(o))*smoothstep(.02,.2,d.y)*1.6;}}c=mix(vH,c,smoothstep(-.005,.07,d.y));OUT(c);}",{side:Gt,dw:!1}))}else Ba=new ot(new vr(10,48,24),sn("in vec3 position;out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",xv+`in vec3 vD;void main(){vec3 d=normalize(vD);float e=asin(clamp(d.y,0.,1.))/1.5707963;float az=atan(d.z,d.x)/6.2831853;vec2 u=vec2(az,sqrt(e));vec2 gx=vec2(dFdx(fract(az)),dFdx(u.y)),gy=vec2(dFdy(fract(az)),dFdy(u.y));if(abs(gx.x)>.5||abs(gy.x)>.5){gx=vec2(.001);gy=vec2(.001);}vec3 c=textureGrad(uSky,u+billow(u),gx,gy).rgb;c=c*c*6.;
 float s=dot(d,uSun);float day=1.-uNight;c+=uSunC*day*(smoothstep(.99985,.99996,s)*14.*step(.0,d.y)+pow(max(s,0.),900.)*.9);if(uNight>.01){float m=smoothstep(.99955,.99968,s);vec2 q=(d.xz-uSun.xz)*60.;c=mix(c,vec3(1.9,2.,2.2)*(.72+.4*vn(q*2.2+4.)),m*uNight);c+=uNight*vec3(.35,.42,.6)*pow(max(s,0.),260.)*.35;vec2 sp=vec2(az*620.,e*260.)*vec2(max(cos(e*1.5708),.08),1.);sp.x=floor(az*620.)+fract(az*620.);vec2 id=floor(sp);float r=h1(id);vec2 o=fract(sp)-.5-(vec2(h1(id+3.),h1(id+9.))-.5)*.6;c+=uNight*smoothstep(.955,1.,r)*smoothstep(.12,.0,length(o))*smoothstep(.02,.2,d.y)*(1.3+.7*sin(uT*2.+r*900.))*1.1;}
 vec3 hz=skyL(vec3(d.x,.035,d.z),5.);c=mix(hz,c,smoothstep(-.005,.07,d.y));OUT(c);
#ifdef HDR
 oC.a=9002.;
#endif
}`,{side:Wn,dw:!1}));Ba.material.depthFunc=Yr,Ba.frustumCulled=!1,Ba.renderOrder=5,Ba.userData.k="sky",$e.add(Ba)}var ai={from:"dawn",to:"dawn",k:1,speed:.12,auto:!1},vf=!0;function sm(n,e){ai.to===n&&!e||(ai.k<1&&(e=e||!1),ai.from=e?n:ai.to,ai.to=n,ai.k=e?1:0,vf=!0)}var vc=(n,e,t,i)=>i.set(Te(n[0],e[0],t),Te(n[1],e[1],t),Te(n[2],e[2],t)),wc={k:1},xc={};function Qp(n){let i=Vp(n,96,24),s=[...Array(5)].map(()=>[0,0,0]),r=Math.round(24*(1-.149)-.5);for(let a=0;a<96;a++){let o=(a+.5)/96*6.28318,l=Math.cos(o),c=Math.sin(o),h=[1,2*l,2*c,2*Math.cos(2*o),2*Math.sin(2*o)];for(let d=0;d<3;d++){let u=((i[(r*96+a)*4+d]+i[((r-1)*96+a)*4+d])/510)**2*6;for(let f=0;f<5;f++)s[f][d]+=u*h[f]/96}}return s}function bf(n,e){if(ai.k<1&&(ai.k=Math.min(1,ai.k+e*ai.speed),vf=!0),!vf)return;vf=ai.k<1;let t=ai.from,i=ai.to,s=jt(0,1,ai.k),r=jp[t],a=jp[i];yc.uniforms.a.value=Ga[t],yc.uniforms.b.value=Ga[i],yc.uniforms.k.value=s;let o=n.getRenderTarget();n.setRenderTarget(gf),n.render(Kp,_v),n.setRenderTarget(o),we.uSun.value.copy(bc[t]).lerp(bc[i],s).normalize(),vc(r.sun,a.sun,s,we.uSunC.value);let l=t!==i?1-.55*Math.sin(s*Math.PI):1;we.uSunC.value.multiplyScalar(l),vc(r.g,a.g,s,we.uGrade.value),wc.base=Te(r.e,a.e,s),vc(r.lw,a.lw,s,we.uLW.value),we.uNight.value=Te(t==="night"?1:0,i==="night"?1:0,s),we.uFog.value.w=Te(r.fog,a.fog,s);for(let c=0;c<4;c++)vc($p[t].sh[c],$p[i].sh[c],s,we.uSh.value[c]);if(ue.lite){let c=xc[t]||(xc[t]=Qp(Ga[t].image)),h=xc[i]||(xc[i]=Qp(Ga[i].image));for(let d=0;d<5;d++)vc(c[d],h[d],s,we.uHz.value[d])}}var em,On=new Vs(-1,1,1,-1,1,400);function OS(){let n=ue.shadow;em=new mn(n,n,{depthBuffer:!0});let e=em.depthTexture=new Gs(n,n,Ui);e.format=Yi,e.compareFunction=Oo,e.minFilter=e.magFilter=Xt,we.uShadow.value=e,we.uSh2.value.set(n,ue.sR,0,0)}var BS=new gt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),HS=Oi(0,1,0);function rm(n,e){let t=ue.sR,i=we.uSun.value;On.left=On.bottom=-t,On.right=On.top=t,On.position.copy(e).addScaledVector(i,190),On.up.copy(Math.abs(i.y)>.95?Oi(1,0,0):HS),On.lookAt(e),On.updateMatrixWorld(),On.updateProjectionMatrix();let s=Oi(e.x,e.y,e.z).project(On),r=2/ue.shadow,a=Oi(0,0,0).project(On),o=a.x%r,l=a.y%r;On.projectionMatrix.elements[12]-=o,On.projectionMatrix.elements[13]-=l,On.projectionMatrixInverse.copy(On.projectionMatrix).invert(),we.uShM.value.multiplyMatrices(BS,On.projectionMatrix).multiply(On.matrixWorldInverse);for(let h of nm){let d=h.userData.of;d&&(h.matrixWorld.copy(d.matrixWorld),h.userData.own||(h.visible=h.visible&&!0))}let c=n.getRenderTarget();n.setRenderTarget(em),n.clear(!0,!0,!1),n.render(tm,On),n.setRenderTarget(c)}async function am(n){ue=n,await hv(n);let e=await qo("land.json");return OS(),await xS(),await Promise.all([SS(),AS(),FS(e)]),LS(),US(e),yi.roads=e.roads,e}function om(n){n.updateMatrixWorld(),pv.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),_c.setFromProjectionMatrix(pv),xf.tiles=yS(n),TS(n),RS(n),kS(n)}var wf=_c;var Pf={};ho(Pf,{Actor:()=>li,GRIP:()=>Rs,Kit:()=>Xe,MX:()=>H,PVS:()=>$S,PX:()=>Mc,RIG:()=>Va,actors:()=>Qs,gear:()=>ci,info:()=>QS,kinds:()=>jS,loadPeople:()=>vm,preload:()=>aa,propMat:()=>oa,setLod:()=>If,sweep:()=>xm,trial:()=>jo});var Jt=(n,e,t)=>new z(n,e,t),Va={man:null,horse:null,fox:null},$o,Cf={},Wa={},bv={},um={},Rv={wolf:"fox",stag:"horse",elk:"horse"},Rf=`in vec3 position;in float aM;in vec4 aN;in vec2 uv;in vec4 aJ;in vec4 aW;in vec4 aC;uniform vec4 uB[BONES3];uniform vec3 uSway;uniform float uBig;
#ifndef DEPTH
out vec3 vP,vN,vO;out vec4 vC;out vec4 vHz;
#ifdef LITE
out vec3 vL;
#endif
#endif
out vec2 vU;flat out int vM;
void main(){vec3 p=position/8000.;vU=uv/8192.;vM=int(aM+.5);vec4 a=vec4(0),b=vec4(0),c=vec4(0);for(int i=0;i<4;i++){float w=aW[i];int k=int(aJ[i]+.5)*3;a+=uB[k]*w;b+=uB[k+1]*w;c+=uB[k+2]*w;}vec4 q=vec4(p,1.);vec3 s=vec3(dot(a,q),dot(b,q),dot(c,q));vec3 n=aN.xyz;n=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));
 if(vM==7||vM==13){float t=vM==13?max(vU.y,0.)*.42:vU.y;s+=uSway*t*t*1.15+vec3(sin(uT*2.3+vU.x*5.+t*3.),.0,cos(uT*1.9+vU.x*7.+t*4.))*.035*t*(1.+length(uSway)*2.);}
 vec4 w=modelMatrix*vec4(s,1.);
#ifndef DEPTH
 vP=w.xyz;vN=mat3(modelMatrix)*n;vO=p;vC=aC;vHz=haze(vP);
#ifdef LITE
 vL=lamps(vP,normalize(vN));
#endif
#endif
 vec4 e=viewMatrix*w;
#ifndef DEPTH
 if(vM==14)e.xyz*=1.-.026/max(-e.z,.5); // sewn bands always sit on top of the cloth
#endif
 gl_Position=projectionMatrix*e;}`,wv=`in vec3 vP,vN,vO;in vec4 vC,vHz;in vec2 vU;flat in int vM;uniform sampler2D uHead,uTx,uTn;uniform vec3 uSkin,uCape,uTint;uniform vec4 uFx;uniform vec2 uVis;uniform float uBig;
vec3 bump(vec3 N,vec3 m){vec3 dp=dFdx(vP),dq=dFdy(vP);vec2 du=dFdx(vU),dv=dFdy(vU);vec3 r1=cross(dq,N),r2=cross(N,dp);vec3 t=r1*du.x+r2*dv.x,b=r1*du.y+r2*dv.y;float k=inversesqrt(max(dot(t,t),dot(b,b))+1e-12);return normalize(t*k*m.x+b*k*m.y+N*m.z);}
uniform sampler2D uLash;uniform vec3 uKey,uKeyC;
// woven cloth: q counts threads. Each thread is a little different, and the pattern melts away before it can shimmer
float hs(float n){return fract(sin(n*127.1)*43758.5453);}
float weave(vec2 q){vec2 w=fwidth(q);float f=smoothstep(1.05,.32,max(w.x,w.y));if(f<=0.)return 1.;vec2 i=floor(q),g=fract(q)-.5;bool o=mod(i.x+i.y,2.)>.5;float b=o?.18-g.x*g.x*1.5:.18-g.y*g.y*1.5;return 1.+f*(b*.9+((o?hs(i.x):hs(i.y+91.))-.5)*.30);}
// eyelashes have their own sharp strip, shared by every face
vec2 lashAt(){vec2 s=vec2(textureSize(uHead,0));return(vU*vec2(2048.,2048.*s.y/s.x)-vec2(1664.,576.))/vec2(128.,64.);}
bool isLash(vec2 q){return q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.;}
void main(){float soft=1.;vec3 n=normalize(vN);vec3 vd=normalize(cameraPosition-vP);if(vM!=3&&vM!=6&&dot(n,vd)<-.25)n=-n;
 if(uFx.y>0.){float d=vn(vO.xy*22.+vO.z*17.)*.7+vn(vO.zy*60.)*.3;if(d<uFx.y*1.15-.08)discard;}
 vec3 a;float ro=.85,me=0.,sk=0.,ao=vC.a;
 if(vM==0){a=texture(uTx,vU).rgb;a*=a;vec3 m=texture(uTn,vU).rgb;me=smoothstep(.42,.30,m.b);ro=mix(m.b,.34,me);
#ifdef NORMALS
  {vec2 q=vU*vec2(1150.),fw=fwidth(q);float fd=smoothstep(1.1,.35,max(fw.x,fw.y))*(1.-me);float cl=smoothstep(.72,.86,m.b);float gr=vn(q*.55)-.5;a*=mix(1.+fd*gr*.9,weave(vU*1900.),cl);n=bump(n,vec3((m.xy*2.-1.)*vec2(1.15,-1.15)+fd*vec2(vn(q*.55+3.)-.5,gr)*(1.-cl*.72),1.));}
#endif
 }else if(vM==1||vM==2){vec4 t=texture(uHead,vU);a=t.rgb*t.rgb;sk=1.;ro=.50;
#ifdef NORMALS
  vec2 e=1./vec2(textureSize(uHead,0));float hx=texture(uHead,vU+vec2(e.x,0.)).a,hy=texture(uHead,vU+vec2(0.,e.y)).a;n=bump(n,vec3((t.a-hx)*uBig,(t.a-hy)*uBig,1.));ro=.46+.16*smoothstep(.4,.6,t.a);
#endif
 }
 else if(vM==3){vec4 t=texture(uHead,vU);
#ifdef STRAND
 vec2 lq=lashAt();if(isLash(lq)&&uBig<900.){soft=min(texture(uLash,lq).r*1.15,1.)*.86;t.rgb=vec3(.16,.13,.115);if(soft<.03)discard;}else{if(t.a>=.36||t.a<.02)discard;soft=t.a/.36;}
#elif defined(NORMALS)
 if(t.a<.36||isLash(lashAt()))discard;
#else
 if(t.a<.36)discard;
#endif
a=t.rgb*t.rgb*(.62+.6*smoothstep(-.2,.9,n.y));ro=.62;}
 else if(vM==6){vec4 t=texture(uHead,vU);
#ifdef STRAND
 if(t.a>=.36||t.a<.02)discard;soft=t.a/.36;
#else
 if(t.a<.36)discard;
#endif
a=t.rgb*t.rgb;if(uFx.w>.5)a=vC.rgb*vC.rgb*(.45+1.5*t.g);ro=.9;}
 else if(vM==4){a=texture(uHead,vU).rgb;a*=a;ro=.06;}
 else if(vM==5){float w=vn(vO.xy*34.)*.5+vn(vO.zy*90.)*.5;float ol=1.-vC.r*vC.r;vec2 d1=vec2(vn(vO.xy*26.+vO.z*19.),vn(vO.yz*26.+7.))-.5;n=normalize(n+vec3(d1.x,d1.y,d1.x*d1.y)*(.16+.5*ol));a=vec3(.20,.203,.21)*(.50+.75*w);float ru=smoothstep(.60-.42*ol,.86-.34*ol,vn(vO.xy*13.+3.+vO.z*9.)*.45+vn(vO.yz*41.)*.3+vn(vO.xy*120.+vO.z*90.)*.25);a=mix(a,vec3(.115,.052,.024)*(.6+.8*w),ru*.9);me=1.-ru*.92;ro=.36+.3*w+ru*.4;}
 else if(vM==7){float w=.88*weave(vec2(vO.x-vO.z*.6,vO.y)*430.);a=uCape*uCape*w*(.62+.5*vn(vU*vec2(7.,9.)))*(1.-.35*smoothstep(.75,1.,vU.y));ro=.95;}
 else if(vM==8){float f=pow(1.-abs(dot(n,vd)),2.);a=mix(vec3(.32,.52,.62),vec3(.80,.92,.98),f);ro=.12;}
 else if(vM==9){a=(uFx.w>.5?vC.rgb*vC.rgb:vec3(.13,.075,.04))*(.65+.7*vn(vec2(vU.x*9.,vU.y*2.)));ro=.6;}
 else if(vM==10){a=vec3(.62,.42,.13);me=1.;ro=.28;}
 else if(vM==13){float w=.90*weave(vec2(abs(n.x)>.7?vO.z:vO.x,vO.y)*460.);a=vC.rgb*vC.rgb*w*(.70+.45*vn(vec2(vU.x*9.,vO.y*3.)))*(.9+.2*vn(vO.xy*60.));ro=.95;}
 else if(vM==14){a=texture(uHead,vU).rgb;a*=a*(.80+.32*vn(vO.xy*55.))*weave(vec2(vO.x+vO.z*.4,vO.y)*520.);ro=.92;}
 else if(vM==15){vec2 g=vU*vec2(150.,150.);g.x+=.5*mod(floor(g.y),2.);vec2 q=fract(g)-.5;float r=length(q);float k=smoothstep(.50,.42,r)*smoothstep(.17,.27,r);a=vec3(.24,.24,.25)*(.10+1.15*k)*(.75+.5*vn(vO.xy*24.));n=normalize(n+(vec3(q.x,-q.y,0.))*k*.9);me=.9;ro=.40;ao*=.45+.55*k;}
 else if(vM==16){float w=vn(vO.xy*70.+vO.z*50.),cr=smoothstep(.06,.0,abs(vn(vO.xy*21.+vO.z*17.)-.5));a=vC.rgb*vC.rgb*(.72+.42*w)*(1.-cr*.45);ro=.48;}
 else if(vM==17){a=vec3(0.);}
 else if(vM==18){float w=vn(vO.xy*46.+vO.z*31.)*.6+vn(vO.zy*130.)*.4;a=vC.rgb*vC.rgb*(.55+.75*w);ro=.52+.2*w;n=normalize(n+vec3(w-.5,vn(vO.yx*46.+9.)-.5,0.)*.35);}
 else if(vM==19){float w=vn(vO.xy*18.+vO.z*13.)*.4+vn(vO.zy*52.+vO.x*40.)*.3+vn(vO.xz*130.+vO.y*90.)*.3;float cr=smoothstep(.05,.0,abs(vn(vO.xy*30.+vO.z*22.)-.5));a=vC.rgb*vC.rgb*(.45+1.05*w)*(1.-.5*cr);ro=.92;vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,n)<0.)fn=-fn;n=normalize(mix(n,fn,.55)+vec3(w-.5,vn(vO.yx*64.+5.)-.5,vn(vO.zx*70.)-.5)*.8);}
 else if(vM==12){a=vC.rgb*vC.rgb*.6;ro=.05;}
 else{vec3 q=abs(cross(dFdx(vO),dFdy(vO)));q=pow(q/max(max(q.x,q.y),max(q.z,1e-12)),vec3(3.));q/=q.x+q.y+q.z;float al=dot(vO.zy,vec2(.45,.89)),ac=dot(vO.zy,vec2(.89,-.45));float h=vn(vec2(ac*150.,al*17.))*q.x+vn(vec2(vO.x*150.,vO.z*17.))*q.y+vn(vec2(vO.x*150.,vO.y*17.))*q.z,h2=vn(vec2(ac*52.,al*9.)+7.)*q.x+vn(vec2(vO.x*52.,vO.z*9.)+7.)*q.y+vn(vec2(vO.x*52.,vO.y*9.)+7.)*q.z;a=vC.rgb*vC.rgb*(.50+.55*h+.50*h2)*(.85+.3*vn(vO.zy*9.));ro=.92;}
 if(vM==0||vM==13||vM==14||vM==18){float md=smoothstep(.62,.05,vO.y)*(.35+.9*vn(vO.xz*9.+vO.y*13.))*.62;a=mix(a,vec3(.075,.055,.038)*(.7+.6*vn(vO.xy*40.)),clamp(md,0.,.8));me*=1.-md;}
 a*=uTint;float nl=dot(n,uSun);float sh=shad(vP,normalize(vN))*uVis.x*mix(1.,ao,.6);vec3 aoc=mix(vec3(ao),pow(vec3(ao+.001),vec3(.82,1.,1.06)),sk);
 vec3 df=sk>.5?max(vec3(nl*.80+.20,nl*.88+.12,nl*.92+.08),0.):vec3(max(nl,0.));if(vM==3||vM==6)df=vec3(max(nl*.7+.3,0.));
 vec3 am=amb(n)*(uVis.y*.8+.2)*(.72+.28*n.y)*aoc;vec3 h=normalize(vd+uSun);float nh=max(dot(n,h),0.),F=.04+.96*pow(1.-max(dot(n,vd),0.),5.);float g=2./(ro*ro*ro*ro+.0004)-2.;float sp=min(pow(nh,g)*(g+2.)*.125,18.);
 vec3 c=a*(1.-me*.85)*(uSunC*sh*df+am+lamps(vP,n)*(.4+.6*ao));
#ifdef NORMALS
 if(vM==3){vec3 dp=dFdx(vP),dq=dFdy(vP);vec2 du=dFdx(vU),dv=dFdy(vU);vec3 st=normalize(dq*du.x-dp*dv.x+1e-9);float th=dot(st,h),sp1=pow(max(1.-th*th,0.),55.);c+=(uSunC*sh*max(nl*.6+.4,0.)*sp1*.20+am*.05)*(a*3.+.015);}
#endif
vec3 sc=mix(vec3(.04),a*2.1,me);c+=uSunC*sh*max(nl,0.)*sp*mix(sc*(vM==3||vM==6?.35:1.),sc,me);
 {float nk=dot(n,uKey);c+=uKeyC*(a*(1.-me*.85)*max(nk*.72+.28,0.)*(.3+.7*ao)+max(nk,0.)*min(pow(max(dot(n,normalize(vd+uKey)),0.),g)*(g+2.)*.125,14.)*sc*(vM==3||vM==6?.3:.8));} // a film light on whoever is being filmed

#ifdef NORMALS
 vec3 rf=skyL(reflect(-vd,n)+vec3(0,.02,0),lerpL(ro));c+=rf*mix(vec3(F),a*2.+F,me)*(1.-ro*.8)*(uVis.y*.75+.1)*smoothstep(-.6,.5,reflect(-vd,n).y)*ao*(vM==3||vM==6?.2:1.);
#else
 c+=amb(reflect(-vd,n))*mix(vec3(F*.5),a*1.8,me)*(1.-ro*.6)*uVis.y;
#endif
 float rm=pow(1.-max(dot(n,vd),0.),3.);c+=amb(n)*a*rm*.9*ao;if(vM==12)c+=amb(vec3(0.,1.,0.))*1.7*smoothstep(.950,.982,dot(n,normalize(vd+vec3(.2,1.,.14))));if(vM==17)c=vC.rgb*vC.rgb*(3.2+.9*sin(uT*3.+vO.y*9.));c+=uFx.x*vec3(1.,.35,.2)*(.25+rm);if(uFx.z>0.)c+=uFx.z*(vM==4?vec3(1.3,2.6,3.4):vec3(.03,.06,.08)*rm*4.);
 if(uFx.y>0.){float d=vn(vO.xy*22.+vO.z*17.)*.7+vn(vO.zy*60.)*.3;c+=smoothstep(.10,.0,d-uFx.y*1.15+.08)*vec3(.7,1.1,1.4);}
 OUT(mix(c,vHz.rgb,vHz.a));
#ifdef STRAND
 oC.a=soft;
#endif
}`.replace("lerpL(ro)","ro*7."),GS=`in vec3 vP,vN,vO,vL;in vec4 vC,vHz;in vec2 vU;flat in int vM;uniform sampler2D uHead,uTx;uniform vec3 uCape,uTint;uniform vec4 uFx;uniform vec2 uVis;
void main(){vec4 t=texture(uHead,vU);vec3 o=texture(uTx,vU).rgb;bool hair=vM==3||vM==6;if(hair&&t.a<.36)discard;float q1=vn(vO.xy*31.+vO.z*23.),q2=vn(vO.zy*vec2(84.,77.)+vO.x*40.);if(uFx.y>0.&&q1*.7+q2*.3<uFx.y*1.15-.08)discard;
 vec3 n=normalize(vN),vd=normalize(cameraPosition-vP);if(!hair&&dot(n,vd)<-.25)n=-n;vec3 cc=vC.rgb*vC.rgb,tt=t.rgb*t.rgb,a=cc*(.66+.42*q1+.16*q2);float ro=.95,me=0.,ao=vC.a;bool sk=vM==1||vM==2;
 if(vM==0){a=o*o;}
 else if(sk){a=tt;ro=.56;}
 else if(vM==3){a=tt*(.62+.6*smoothstep(-.2,.9,n.y));ro=.62;}
 else if(vM==4){a=tt;ro=.12;}
 else if(vM==5){float ol=1.-vC.r*vC.r,ru=smoothstep(.66-.40*ol,.98-.34*ol,q1*.6+q2*.4);a=mix(vec3(.150,.154,.166)*(.72+.42*q1),vec3(.105,.050,.025)*(.7+.6*q2),ru*.85);me=1.-ru*.92;ro=.46+.1*q1+ru*.4;}
 else if(vM==6){a=uFx.w>.5?cc*(.45+1.5*t.g):tt;ro=.9;}
 else if(vM==7){a=uCape*uCape*(.62+.5*q1)*(1.-.35*smoothstep(.75,1.,vU.y));}
 else if(vM==8){float f=1.-abs(dot(n,vd));a=mix(vec3(.32,.52,.62),vec3(.80,.92,.98),f*f);ro=.2;}
 else if(vM==9){a=(uFx.w>.5?cc:vec3(.13,.075,.04))*(.65+.7*q1);ro=.6;}
 else if(vM==10){a=vec3(.62,.42,.13);me=1.;ro=.35;}
 else if(vM==12){a=cc*.6;ro=.12;}
 else if(vM==14){a=tt*(.80+.32*q1);}
 else if(vM==15){a=vec3(.20,.20,.21)*(.35+1.2*q2);me=.7;ro=.45;ao*=.5+.5*q2;}
 else if(vM==16){ro=.5;}
 else if(vM==19){a=cc*(.45+.65*q1+.45*q2);}
 if(vM==0||vM==13||vM==14||vM==18){float md=clamp(smoothstep(.62,.05,vO.y)*(.35+.9*q1)*.62,0.,.8);a=mix(a,vec3(.075,.055,.038)*(.7+.6*q2),md);}
 a*=uTint;float nl=dot(n,uSun),sh=shad(vP,n)*uVis.x*mix(1.,ao,.6);vec3 A=amb(n),df=sk?max(vec3(nl*.80+.20,nl*.88+.12,nl*.92+.08),0.):vec3(max(hair?nl*.7+.3:nl,0.)),aoc=sk?vec3(sqrt(ao)*.4+ao*.6,ao,ao*.95):vec3(ao);
 vec3 c=a*(1.-me*.85)*(uSunC*sh*df+A*(uVis.y*.8+.2)*(.72+.28*n.y)*aoc+vL*(.4+.6*ao));
 vec3 h=normalize(vd+uSun);float r4=ro*ro;float g=2./(r4*r4+.0004)-2.,rm=1.-max(dot(n,vd),0.);rm*=rm*rm;c+=uSunC*sh*max(nl,0.)*min(pow(max(dot(n,h),0.),g)*(g+2.)*.125,8.)*mix(vec3(hair?.014:.04),a*2.1,me);c+=A*(a*(me*1.2*(1.-ro*.6)*(.55+.45*n.y)*uVis.y+rm*.9*ao)+rm*.03*uVis.y);if(vM==12)c+=amb(vec3(0.,1.,0.))*1.7*smoothstep(.950,.982,dot(n,normalize(vd+vec3(.2,1.,.14))));
 if(vM==17)c=cc*(3.2+.9*sin(uT*3.+vO.y*9.));c+=uFx.x*vec3(1.,.35,.2)*(.25+rm);if(uFx.z>0.)c+=uFx.z*(vM==4?vec3(1.3,2.6,3.4):vec3(.03,.06,.08)*rm*4.);if(uFx.y>0.)c+=smoothstep(.10,.0,q1*.7+q2*.3-uFx.y*1.15+.08)*vec3(.7,1.1,1.4);
 OUT(mix(c,vHz.rgb,vHz.a));}`,VS="in vec2 vU;flat in int vM;uniform sampler2D uHead;void main(){if(vM==3||vM==6)discard;oC=vec4(1.);}",fm=null;function WS(n,e,t,i,s,r){let a=new Uint16Array(e,i,s),o=new Int16Array(e,t.v[0],t.v[1]*14),l=g=>{let m=o[a[g]*14+3];return m===3||m===6},c=0;for(let g=r;g<s;g+=3)l(g)&&(c+=3);let h=i===t.i[0][0]&&c>0,d=new Uint16Array(s+(h?c:0)),u=new Uint16Array(s-c);d.set(a),u.set(a.subarray(0,r));let f=s,p=r;for(let g=r;g<s;g+=3)l(g)?h&&(d[f++]=a[g],d[f++]=a[g+1],d[f++]=a[g+2]):(u[p++]=a[g],u[p++]=a[g+1],u[p++]=a[g+2]);let v=new wt;for(let g in n.attributes)v.setAttribute(g,n.attributes[g]);v.setIndex(new Ft(u,1)),n.userData.cast=v,h&&(n.setIndex(new Ft(d,1)),n.addGroup(s,c,2))}async function vm(){let[n,e,...t]=await Promise.all([yr("cast.bin",4),qo("cast.json"),...["man","horse","fox"].flatMap(s=>[yr(`an_${s}.bin`,.6),qo(`an_${s}.json`)])]);$o=e,["man","horse","fox"].forEach((s,r)=>{let a=t[r*2+1];Va[s]={...a,B:a.bones.length,buf:t[r*2],ix:Object.fromEntries(a.bones.map((o,l)=>[o,l]))};for(let o in a.clips){let[l,c]=a.clips[o];a.clips[o]={F:c,len:(c-1)/a.fps,q:new Int16Array(t[r*2],l,c*a.bones.length*4),p:new Int16Array(t[r*2],l+c*a.bones.length*8,c*3)}}}),Va.man.parent.push(5,5),Va.man.bones.push("jaw","lids"),Va.man.ix.jaw=22,Va.man.ix.lids=23;for(let s in e){let r=e[s],a=new Ms(new Int16Array(n,r.v[0],r.v[1]*14),14),o=new Ms(new Int8Array(n,r.v[0],r.v[1]*28),28),l=new Ms(new Uint8Array(n,r.v[0],r.v[1]*28),28),c=(h,d,u,f)=>new Zi(h,d,u,f);Cf[s]=r.i.map(([h,d,u])=>{let f=new wt;return f.setAttribute("position",c(a,3,0)),f.setAttribute("aM",c(a,1,3)),f.setAttribute("aN",c(o,4,8,!0)),f.setAttribute("uv",c(a,2,6)),f.setAttribute("aJ",c(l,4,16)),f.setAttribute("aW",c(l,4,20,!0)),f.setAttribute("aC",c(l,4,24,!0)),f.setIndex(new Ft(new Uint16Array(n,h,d),1)),f.addGroup(0,u,0),d>u&&f.addGroup(u,d-u,1),ue.hdr&&WS(f,n,r,h,d,u),f})}ue.hdr&&(fm=await As("lash.jpg",{clamp:1,an:4}));let i=ue.tex<1024?.5:1;um.r=await As("tn_r.jpg",{an:2}),um.p=await As("tn_p.jpg",{an:2})}var Sf={},dm={},qS=0,pm=new Set(["gobsneak","gobbow","gobbrute","gobqueen","grumbold","troll"]),Cv=async n=>(dm[n]=++qS,Wa[n]?Wa[n]:Sf[n]||(Sf[n]=As(`h_${n}.webp`,{clamp:1,an:2,w:.15,half:ue.tex<1024&&pm.has(n)}).then(e=>(Wa[n]=e,delete Sf[n],e),e=>{throw delete Sf[n],e})));function xm(n=12){let e=new Set(["husk"]);for(let i of Qs)e.add(i.rn==="man"?i.kind:"husk");let t=0;for(let i in Wa)t+=pm.has(i)&&ue.tex>=1024?2:1;for(let i of Object.keys(Wa).filter(s=>!e.has(s)).sort((s,r)=>dm[s]-dm[r])){if(t<=n)break;t-=pm.has(i)?2:1;let s=Wa[i];delete Wa[i],s.image?.close?.(),s.dispose()}return t}var Iv=async n=>bv[n]||(bv[n]=await As(`tx_${n}.jpg`,{an:2,w:.15})),aa=async n=>{await Promise.all(n.map(async e=>{await Cv(Rv[e]?"husk":e),$o[e].tx&&await Iv($o[e].tx)}))},mm=(n,e,t,i,s,r,a)=>{let o=n[e]*t[i]+n[e+1]*t[i+1]+n[e+2]*t[i+2]+n[e+3]*t[i+3],l=o<0?-s:s,c=1-s,h=n[e]*c+t[i]*l,d=n[e+1]*c+t[i+1]*l,u=n[e+2]*c+t[i+2]*l,f=n[e+3]*c+t[i+3]*l;o=1/(Math.sqrt(h*h+d*d+u*u+f*f)||1),r[a]=h*o,r[a+1]=d*o,r[a+2]=u*o,r[a+3]=f*o};function lm(n,e,t,i,s,r){let a=n.B,o=e.len||.001;t=i?(t%o+o)%o:ze(t,0,o);let l=t*n.fps,c=Math.min(l|0,e.F-1),h=Math.min(c+1,e.F-1),d=l-c,u=e.q,f=c*a*4,p=h*a*4;for(let v=0;v<a*4;v+=4)mm(u,f+v,u,p+v,d,s,v);for(let v=0;v<3;v++)r[v]=(e.p[c*3+v]+(e.p[h*3+v]-e.p[c*3+v])*d)/1e3}var XS=new Set(["spine_01","spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),Mv=new Float32Array(160),cm=new Float32Array(3),Sv=new Float32Array(160),Qs=new Set,gm=1,If=n=>{gm=n},Tf;function jo(n){for(let e of Qs)n===1?(e.g0=e.mesh.geometry,e.mesh.geometry=Cf[e.kind][2]):n===2?(e.m0=e.mesh.material,Tf=Tf||{},e.mesh.material=Tf[e.N]||(Tf[e.N]=sn(Rf,"void main(){oC=vec4(.4,.4,.4,1.);}",{u:e.u,d:{BONES3:e.N*3},side:Gt,name:"actor"}))):n===-1?e.mesh.geometry=e.g0:n===-2&&(e.mesh.material=e.m0)}var li=class{constructor(e,t={}){this.kind=e;let i=this.m=$o[e],s=this.rn=Rv[e]||"man",r=this.r=Va[s];this.N=r.bones.length,this.rest=new Float32Array(this.N*3),r.bones.forEach((l,c)=>this.rest.set(i.rest[l]||i.rest[r.bones[Math.max(0,r.parent[c])]],c*3)),this.headY=s==="man"?this.rest[16]+.075:1.35,this.lq=new Float32Array(this.N*4);for(let l=0;l<this.N;l++)this.lq[l*4+3]=1;this.wq=new Float32Array(this.N*4),this.wp=new Float32Array(this.N*3),this.hp=new Float32Array(3),this.pos=Jt(0,0,0),this.yaw=0,this.scale=t.scale||1,this.fine=t.fine||1,this.A={c:null,t:0,s:1,loop:!0,k:1},this.P=null,this.L=null,this.fx=new _t(0,0,t.glow||0,s==="man"?0:1),this.sway=Jt(0,0,0),this.prev=Jt(0,0,0),this.look=null,this.ly=0,this.lp=0,this.talk=0,this.blink=Math.random()*4,this.lean=0,this.B=[];for(let l=0;l<this.N*3;l++)this.B.push(new _t);this.vis=new Pe(1,1),this.u={uB:{value:this.B},uSway:{value:this.sway},uHead:{value:null},uTx:{value:null},uTn:{value:um[(i.tx||"r")[0]]},uSkin:{value:Jt(...i.skin||[1,1,1])},uCape:{value:Jt(...t.cape||[.3,.12,.09])},uTint:{value:Jt(...t.tint||[1,1,1])},uFx:{value:this.fx},uVis:{value:this.vis},uBig:{value:t.bump??7},...fm?{uLash:{value:fm}}:{}};let a={BONES3:this.N*3,...ue.normal?{NORMALS:1}:{}},o=l=>sn(Rf,ue.lite?GS:wv,{u:this.u,d:a,side:l,name:"actor"});this.mesh=new ot(Cf[e][0],[o($i),o(Gt),...ue.hdr?[sn(Rf,wv,{u:this.u,d:{...a,STRAND:1},side:Gt,tr:1,name:"actor"})]:[]]),this.mesh.userData.k="people",this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=0,this.sh=br(this.mesh,Rf,{fs:VS,d:{BONES3:this.N*3}}),this.sh.userData.own=1,this.mesh.visible=this.sh.visible=!1,this.gear={},Cv(s==="man"?e:"husk").then(l=>{this.u.uHead.value=l,this.ok1=1}),i.tx?Iv(i.tx).then(l=>{this.u.uTx.value=l,this.ok2=1}):this.ok2=1,this.shown=!0,this.play(t.idle||(s==="man"?"idle-a":"idle")),$e.add(this.mesh),Qs.add(this)}play(e,t={}){let i=this.r.clips[e];return i?this.A.n===e&&!t.again&&this.A.loop===(t.loop??!0)?(this.A.s=t.speed??this.A.s,i.len):(this.P=this.A.c?{...this.A}:null,this.A={n:e,c:i,t:t.at||0,s:t.speed??1,loop:t.loop??!0,k:t.fade===0?1:0,f:t.fade??.18},i.len/(t.speed??1)):(console.warn("no clip",e),0)}over(e,t={}){let i=this.r.clips[e];return i?(this.L={n:e,c:i,t:t.at||0,s:t.speed??1,loop:!!t.loop,k:0,hold:!!t.hold,f:t.fade??.12},i.len/(t.speed??1)):0}unover(){this.L&&(this.L.out=1)}place(e,t,i){return this.pos.set(e,i??re(e,t),t),this.prev.copy(this.pos),this.sway.set(0,0,0),this}headAt(e){return this.mesh.visible&&this.moved?this.bone((this.rn==="man","head"),e,this.rn==="man"?YS:void 0):e.set(this.pos.x,this.pos.y+(this.rn==="man"?this.headY:1)*this.scale,this.pos.z)}bone(e,t,i){let s=this.r.ix[e],r=this.wq,a=s*4;return ns.set(r[a],r[a+1],r[a+2],r[a+3]),t.set(this.wp[s*3],this.wp[s*3+1],this.wp[s*3+2]),i&&t.add(_i.copy(i).applyQuaternion(ns)),t.applyMatrix4(this.mesh.matrixWorld)}hold(e,t,i,s){if(this.gear[e]&&($e.remove(this.gear[e].g),this.gear[e].s&&(this.gear[e].s.visible=!1)),!t){delete this.gear[e];return}t.matrixAutoUpdate=!1,t.frustumCulled=!1,$e.add(t),this.gear[e]={g:t,b:this.r.ix[i],m:s}}dispose(){if(!this.gone){this.gone=1,$e.remove(this.mesh),this.sh.parent?.remove(this.sh);for(let e in this.gear)$e.remove(this.gear[e].g);Qs.delete(this)}}update(e,t,i){let s=this.A,r=this.r,a=r.B;s.t+=e*s.s;let o=this.pos.x-t.x,l=this.pos.z-t.z,c=this.D=Math.hypot(o,l),h=ue.hdr?260:150,d=this.shown&&this.ok1&&this.ok2&&c<h*this.scale;d&&(hm.center.set(this.pos.x,this.pos.y+1.1*this.scale,this.pos.z),hm.radius=2.4*this.scale);let u=d&&i.intersectsSphere(hm);this.mesh.visible=u,this.sh.visible=d&&c<ue.sR+4;for(let _ in this.gear)this.gear[_].g.visible=u;if(!u&&!this.sh.visible){this.prev.copy(this.pos),s.k<1&&(s.k=1);return}let f=this.mesh.geometry=Cf[this.kind][this.near=c<(ue.lite?3.2:ue.full>30?15:8.5)*this.scale*this.fine*gm?0:c<(ue.lite?7.6:ue.full>30?55:30)*this.scale*this.fine*gm?1:2];this.sh.geometry=f.userData.cast||f,this.skip=(this.skip||0)+1;let p=c>70?3:c>34?2:1;if(this.skip%p===0||!this.warm){if(this.warm=1,lm(r,s.c,s.t,s.loop,this.lq,this.hp),this.P&&s.k<1){s.k=Math.min(1,s.k+e*p/Math.max(s.f,.01)),this.P.t+=e*p*this.P.s,lm(r,this.P.c,this.P.t,this.P.loop,Mv,cm);let y=jt(0,1,s.k);for(let b=0;b<a*4;b+=4)mm(Mv,b,this.lq,b,y,this.lq,b);for(let b=0;b<3;b++)this.hp[b]=Te(cm[b],this.hp[b],y);s.k>=1&&(this.P=null)}else s.k=1;let _=this.L;if(_&&(_.t+=e*p*_.s,_.out||!_.loop&&!_.hold&&_.t>_.c.len-.16?(_.k-=e*p/.16,_.k<=0&&(this.L=null)):_.k=Math.min(1,_.k+e*p/_.f),this.L)){lm(r,_.c,_.t,_.loop,Sv,cm);let y=ze(_.k);for(let b=0;b<a;b++)XS.has(r.bones[b])&&mm(this.lq,b*4,Sv,b*4,y,this.lq,b*4)}if(this.rn==="man"){let y=0,b=0;if(this.look){let w=this.look.x-this.pos.x,A=this.look.z-this.pos.z,C=this.look.y-(this.pos.y+this.headY*this.scale);y=ze(Zt(Math.atan2(w,A)-this.yaw),-1.1,1.1),b=ze(-Math.atan2(C,Math.hypot(w,A)),-.5,.5),Math.abs(Zt(Math.atan2(w,A)-this.yaw))>1.9&&(y=0)}this.ly=Te(this.ly,y,Math.min(1,e*p*5)),this.lp=Te(this.lp,b,Math.min(1,e*p*5)),this.turn(5,this.ly*.62,this.lp*.7),this.turn(4,this.ly*.28,this.lp*.3),this.aim&&this.turn(2,0,this.aim),this.blink-=e*p,this.blink<0&&(this.blink=2+Math.random()*4);let S=this.talk>0?.1+.13*Math.abs(Math.sin(we.uT.value*11+this.yaw)*Math.sin(we.uT.value*5.3)):0,T=88;this.lq[T]=Math.sin(S/2),this.lq[T+1]=this.lq[T+2]=0,this.lq[T+3]=Math.cos(S/2),this.lq[T+4]=this.lq[T+5]=this.lq[T+6]=0,this.lq[T+7]=1}this.fk(),this.moved=1}this.talk>0&&(this.talk-=e);let v=Math.min(1,e*7);_i.copy(this.prev).sub(this.pos).divideScalar(Math.max(e,.004)),_i.lengthSq()>900&&_i.set(0,0,0),_i.applyAxisAngle(JS,-this.yaw).multiplyScalar(.075),_i.y=Math.min(_i.y*.6,.35)+Math.min(.18,Math.hypot(_i.x,_i.z)*.35);let g=.05+.05*Math.sin(we.uT.value*.7);_i.x+=g*.5,_i.clampLength(0,.62),this.sway.lerp(_i,v),this.prev.copy(this.pos);let m=this.mesh.matrixWorld;Ef.set(0,this.yaw,this.lean,"YXZ"),ns.setFromEuler(Ef),m.compose(this.pos,ns,_i.setScalar(this.scale)),this.mesh.matrix.copy(m);let x=Ks(this.pos.x,this.pos.z,0)*we.uLW.value.x+Ks(this.pos.x,this.pos.z,1)*we.uLW.value.y+Ks(this.pos.x,this.pos.z,2)*we.uLW.value.z;this.vis.x+=(jt(.03,.5,x)-this.vis.x)*Math.min(1,e*4),this.vis.y+=(Ks(this.pos.x,this.pos.z,3)-this.vis.y)*Math.min(1,e*4),this.fx.x>0&&(this.fx.x=Math.max(0,this.fx.x-e*4));for(let _ in this.gear){let y=this.gear[_],b=y.b;ns.set(this.wq[b*4],this.wq[b*4+1],this.wq[b*4+2],this.wq[b*4+3]),Ev.compose(_i.set(this.wp[b*3],this.wp[b*3+1],this.wp[b*3+2]),ns,ZS),y.g.matrixWorld.multiplyMatrices(m,Ev).multiply(y.m),y.g.matrix.copy(y.g.matrixWorld)}}turn(e,t,i){let s=this.lq,r=e*4;ns.set(s[r],s[r+1],s[r+2],s[r+3]),Ef.set(i,t,0,"YXZ"),Tv.setFromEuler(Ef),ns.premultiply(Tv),s[r]=ns.x,s[r+1]=ns.y,s[r+2]=ns.z,s[r+3]=ns.w}fk(){let e=this.lq,t=this.wq,i=this.wp,s=this.rest,r=this.r.parent;for(let a=0;a<this.N;a++){let o=r[a],l=a*4,c=a*3,h=e[l],d=e[l+1],u=e[l+2],f=e[l+3];if(o<0){t[l]=h,t[l+1]=d,t[l+2]=u,t[l+3]=f;let U=s[1]/.95;i[0]=s[0]+this.hp[0]*U,i[1]=s[1]+this.hp[1]*U,i[2]=s[2]+this.hp[2]*U}else{let U=o*4,L=t[U],G=t[U+1],W=t[U+2],Y=t[U+3];t[l]=Y*h+L*f+G*u-W*d,t[l+1]=Y*d-L*u+G*f+W*h,t[l+2]=Y*u+L*d-G*h+W*f,t[l+3]=Y*f-L*h-G*d-W*u;let ne=s[c]-s[o*3],J=s[c+1]-s[o*3+1],ee=s[c+2]-s[o*3+2],ae=2*(G*ee-W*J),Ue=2*(W*ne-L*ee),Ae=2*(L*J-G*ne);i[c]=i[o*3]+ne+Y*ae+G*Ae-W*Ue,i[c+1]=i[o*3+1]+J+Y*Ue+W*ae-L*Ae,i[c+2]=i[o*3+2]+ee+Y*Ae+L*Ue-G*ae}if(a===23){let U=this.blink<.13?Math.sin(this.blink/.13*Math.PI):0;i[c+1]-=U*.0085}h=t[l],d=t[l+1],u=t[l+2],f=t[l+3];let p=h*h,v=d*d,g=u*u,m=1-2*(v+g),x=2*(h*d-f*u),_=2*(h*u+f*d),y=2*(h*d+f*u),b=1-2*(p+g),S=2*(d*u-f*h),T=2*(h*u-f*d),w=2*(d*u+f*h),A=1-2*(p+v),C=s[c],I=s[c+1],k=s[c+2];this.B[c].set(m,x,_,i[c]-(m*C+x*I+_*k)),this.B[c+1].set(y,b,S,i[c+1]-(y*C+b*I+S*k)),this.B[c+2].set(T,w,A,i[c+2]-(T*C+w*I+A*k))}}},YS=Jt(0,.075,.03),ns=new Pn,Tv=new Pn,Ef=new _s,_i=Jt(0,0,0),Ev=new gt,ZS=Jt(1,1,1),hm=new ws,JS=Jt(0,1,0),ym=`in vec3 position,normal;in vec4 aK;
#ifdef INST
in vec4 aI;in vec4 aJ2;
#endif
#ifndef DEPTH
out vec3 vP,vN,vO;out vec4 vK;out vec4 vHz;
#endif
void main(){vec3 p=position,n=normal;
#ifdef INST
 p*=aI.w;float c=aJ2.x,s=aJ2.y;p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);p+=aI.xyz;vec4 w=vec4(p,1.);
#else
 vec4 w=modelMatrix*vec4(p,1.);n=normalize(mat3(modelMatrix)*n);
#endif
#ifndef DEPTH
 vP=w.xyz;vN=n;vO=position;vK=aK;vHz=haze(vP);
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`,KS=`in vec3 vP,vN,vO;in vec4 vK,vHz;uniform vec4 uPx;void main(){vec3 n=normalize(vN),vd=normalize(cameraPosition-vP);if(dot(n,vd)<0.)n=-n;int k=int(vK.w+.5);vec3 a=vK.rgb*vK.rgb;vec4 li=texture(uLight,wuv(vP.xz));float me=0.,ro=.85;float q=vn(vO.xy*31.+vO.z*17.);
 if(k==1){me=1.;ro=.24+.25*q;a*=.75+.4*q;}else if(k==3)a*=.55+.75*vn(vec2(vO.x*60.+vO.z*50.,vO.y*7.));else if(k==4)ro=.1;else if(k==0)a*=.72+.45*q;
 float sh=shad(vP,n)*smoothstep(.02,.5,dot(li.rgb,uLW)),nl=max(dot(n,uSun),0.);float W=cold(vP.xz,texture(uMacro,wuv(vP.xz)).z)*uPx.y;if(k!=2)a=mix(a,vec3(.78,.84,.91),smoothstep(.55,.85,n.y*.7+W*.8-.3+(q-.5)*.2));
 vec3 c=a*(1.-me*.8)*(uSunC*sh*nl+amb(n)*(li.a*.85+.15)+lamps(vP,n));vec3 h=normalize(vd+uSun);float g=2./(ro*ro*ro*ro+.0004)-2.;c+=uSunC*sh*nl*min(pow(max(dot(n,h),0.),g)*(g+2.)*.125,20.)*mix(vec3(.04),a*1.9,me);c+=amb(reflect(-vd,n))*a*me*1.5;if(k==2)c=a*(3.2+.6*sin(uT*9.+vO.y*4.))*uPx.z;if(k==4){float f=pow(1.-abs(dot(n,vd)),2.);c+=f*amb(n)*.8;}
 c+=uPx.x*vec3(.5,.9,1.2)*pow(1.-max(dot(n,vd),0.),2.);OUT(mix(c,vHz.rgb,vHz.a));}`,Mc=()=>({uPx:{value:new _t(0,1,1,0)}}),oa=(n={})=>sn(ym,KS,{u:n.u||Mc(),side:Gt,d:n.inst?{INST:1}:{}}),$S=ym,Xe=class{constructor(){this.p=[],this.n=[],this.k=[],this.i=[]}raw(e,t,i,s,r=0,a){let o=this.p.length/3,l=Jt(0,0,0),c=a?new Ke().getNormalMatrix(a):null;for(let h=0;h<e.length;h+=3)l.set(e[h],e[h+1],e[h+2]),a&&l.applyMatrix4(a),this.p.push(l.x,l.y,l.z),l.set(t[h],t[h+1],t[h+2]),c&&l.applyMatrix3(c).normalize(),this.n.push(l.x,l.y,l.z),this.k.push(...typeof s=="function"?s(e[h],e[h+1],e[h+2]):s,r);for(let h of i)this.i.push(o+h);return this}geo(e,t,i,s){let r=e.attributes.position.array,a=e.attributes.normal.array;return this.raw(r,a,e.index?e.index.array:[...Array(r.length/3).keys()],t,i,s)}box(e,t,i,s,r,a){return this.geo(new $r(e,t,i),s,r,a)}cyl(e,t,i,s,r,a,o=10){return this.geo(new Ji(e,t,i,o),s,r,a)}ball(e,t,i,s,r=12){return this.geo(new vr(e,r,r*.7|0),t,i,s)}lathe(e,t,i,s,r=16){return this.geo(new Jl(e.map(a=>new Pe(a[0],a[1])),r),t,i,s)}tube(e,t,i,s,r,a=7){return this.geo(new $l(new Po(e.map(o=>Jt(...o))),e.length*4,t,a),i,s,r)}blade(e,t,i,s,r,a,o=.18){let l=[],c=[];for(let p=0;p<=9;p++){let v=p/9,g=t*(v>1-o?Math.sqrt(Math.max(0,(1-v)/o)):1-.18*v),m=e*v;l.push([-g,0,m],[0,i*(1-.4*v),m],[g,0,m],[0,-i*(1-.4*v),m])}let d=[],u=[],f=[];for(let p=0;p<9;p++)for(let v=0;v<4;v++){let g=l[p*4+v],m=l[p*4+(v+1)%4],x=l[p*4+4+v],_=l[p*4+4+(v+1)%4],y=Jt(...g),b=Jt(...m).sub(y).cross(Jt(...x).sub(y)).normalize().negate(),S=d.length/3;for(let T of[g,m,_,x])d.push(...T),u.push(b.x,b.y,b.z);f.push(S,S+1,S+2,S,S+2,S+3)}return this.raw(d,u,f,s,r,a)}build(){let e=new wt;return e.setAttribute("position",new qe(this.p,3)),e.setAttribute("normal",new qe(this.n,3)),e.setAttribute("aK",new qe(this.k,4)),e.setIndex(this.i),e.computeBoundingSphere(),e}mesh(e={}){let t=Mc(),i=new ot(this.build(),oa({u:t}));return i.userData.px=t.uPx.value,e.cast!==!1&&(i.userData.sh=br(i,ym)),i.renderOrder=.2,i}},H=(n=0,e=0,t=0,i=0,s=0,r=0,a=1)=>new gt().compose(Jt(n,e,t),new Pn().setFromEuler(new _s(i,s,r)),Array.isArray(a)?Jt(...a):Jt(a,a,a)),oi=[.8,.82,.86],Tn=[.36,.35,.36],js=[.46,.3,.18],Af=[.36,.22,.14],ra=[.78,.6,.3],Av=[.72,.9,.98],ci={sword(){return new Xe().blade(.88,.026,.0055,oi,1,H(0,0,.1)).box(.21,.026,.03,ra,1,H(0,0,.095)).cyl(.013,.015,.19,Af,0,H(0,0,-.005,1.571),8).ball(.024,ra,1,H(0,0,-.115)).mesh()},maul(){return new Xe().cyl(.019,.022,1.75,js,3,H(0,0,.42,1.571),9).box(.2,.13,.13,Tn,1,H(0,0,1.22)).box(.05,.15,.15,ra,1,H(.085,0,1.22)).box(.05,.15,.15,ra,1,H(-.085,0,1.22)).blade(.52,.085,.014,js,3,H(0,0,-.5,0,3.1416),.35).mesh()},bow(){let n=new Xe,e=[];for(let t=-6;t<=6;t++){let i=t/6;e.push([0,i*.72,.17*(1-i*i)-.02+(Math.abs(i)>.85?.05*(Math.abs(i)-.85)/.15:0)])}return n.tube(e,.0125,js,3).cyl(.017,.017,.13,Af,0,H(0,0,.15)),n.mesh()},arrow(){return new Xe().cyl(.005,.005,.78,js,3,H(0,0,.39,1.571),5).blade(.07,.014,.004,oi,1,H(0,0,.77),.9).box(.05,.002,.1,[.85,.82,.75],0,H(0,0,.05)).box(.002,.05,.1,[.62,.2,.12],0,H(0,0,.05)).mesh({cast:!1})},axe(){return new Xe().cyl(.017,.02,.92,js,3,H(0,0,.26,1.571),8).geo(new Ji(.17,.17,.02,18,1,!1,-.8,1.6),Tn,1,H(0,0,.62,0,0,0,[1,1,1])).box(.07,.05,.07,Tn,1,H(0,0,.64)).mesh()},spear(){return new Xe().cyl(.016,.018,2.2,js,3,H(0,0,.45,1.571),8).blade(.34,.036,.01,oi,1,H(0,0,1.52),.75).mesh()},rimeblade(){return new Xe().blade(.8,.033,.01,Av,4,H(0,0,.1),.5).box(.18,.03,.03,Tn,1,H(0,0,.09)).cyl(.014,.016,.18,Tn,0,H(0,0,0,1.571),8).mesh()},greataxe(){let n=new Xe().cyl(.026,.03,1.9,Tn,1,H(0,0,.4,1.571),9);for(let e of[1,-1])n.geo(new Ji(.36,.36,.03,22,1,!1,-.85,1.7),oi,1,H(0,0,1.02,0,e>0?0:3.1416,0,[1,1,1]));return n.blade(.3,.04,.02,Av,4,H(0,0,1.32),.9),n.mesh()},hammer(){return new Xe().cyl(.022,.025,1.05,Tn,1,H(0,0,.32,1.571),9).box(.17,.17,.34,Tn,1,H(0,0,.86,0,1.571)).box(.175,.175,.05,[1,.45,.12],2,H(.17,0,.86,0,1.571)).mesh()},sceptre(){let n=new Xe().cyl(.017,.022,1.95,[.35,.42,.22],3,H(0,0,.42,1.571),9).blade(.52,.045,.014,oi,1,H(0,0,1.36),.7),e=zt(4);for(let t=0;t<26;t++){let i=t*2.4,s=.55+t*.03;n.ball(.026+.012*e(),t%3?[.97,.72,.8]:[.99,.93,.8],0,H(Math.cos(i)*.035,Math.sin(i)*.035,s+.25),7)}for(let t=0;t<20;t++){let i=t*2.1;n.box(.07,.004,.03,[.45,.62,.22],0,H(Math.cos(i)*.045,Math.sin(i)*.045,.45+t*.045,0,i,i))}return n.mesh()},shield(){return new Xe().geo(new vr(.62,22,8,0,6.284,0,.62),[.34,.12,.09],3,H(0,-.52,0,0,0,0,[.98,1,.98])).geo(new vn(.355,.018,8,26),Tn,1,H(0,-.02,0,1.571)).ball(.065,ra,1,H(0,.1,0)).mesh()},dagger(){let n=new Xe().blade(.36,.024,.007,Tn,1,H(0,0,.07),.45).cyl(.013,.015,.13,Af,0,H(0,0,0,1.571),7);return n.box(.1,.022,.022,[.42,.3,.2],3,H(0,0,.068)),n.mesh()},cudgel(){let n=new Xe,e=zt(11),t=[.36,.27,.18];n.geo(new Ji(.105,.036,1.15,11,6),t,3,H(0,0,.44,1.571));for(let i=0;i<9;i++){let s=e()*6.28,r=.55+e()*.42,a=.055+.045*(r-.1);n.geo(new Ss(.012,.1,6),oi,1,new gt().compose(Jt(Math.cos(s)*a,Math.sin(s)*a,r),new Pn().setFromUnitVectors(Jt(0,1,0),Jt(Math.cos(s),Math.sin(s),.15).normalize()),Jt(1,1,1)))}for(let i of[.42,.86])n.geo(new vn(i>.5?.098:.072,.012,6,16),Tn,1,H(0,0,i));return n.mesh()},trunk(){let n=new Xe,e=zt(29);n.geo(new Ji(.15,.045,1.3,12,8),(t,i,s)=>{let r=.55+.45*Math.sin(Math.atan2(t,s)*9+i*4);return[.33*r+.06,.26*r+.05,.18*r+.04]},3,H(0,0,.46,1.571));for(let t=0;t<11;t++){let i=e()*6.28,s=.25+e()*.85,r=.1+e()*.13;n.geo(new Ji(.008,.024,r,6),[.3,.23,.16],3,new gt().compose(Jt(Math.cos(i)*(.06+s*.08),Math.sin(i)*(.06+s*.08),s),new Pn().setFromUnitVectors(Jt(0,1,0),Jt(Math.cos(i),Math.sin(i),.5).normalize()),Jt(1,1,1)))}return n.ball(.085,[.24,.34,.1],0,H(.09,.06,.92,0,0,0,[1,.6,1.4]),9).ball(.06,[.28,.36,.12],0,H(-.08,.05,.62,0,0,0,[1,.6,1.6]),8),n.mesh()},halberd(){let n=new Xe().cyl(.016,.019,2.1,js,3,H(0,0,.45,1.571),8).blade(.36,.022,.01,oi,1,H(0,0,1.5),.85);return n.geo(new Ji(.2,.2,.014,16,1,!1,-.75,1.5),oi,1,H(-.02,0,1.36)).geo(new Ss(.03,.2,4),oi,1,H(-.13,0,1.36,0,0,1.571)).cyl(.026,.026,.2,Tn,1,H(0,0,1.38,1.571),8),n.mesh()},kite(n=[.12,.22,.46],e=[.84,.7,.36]){let t=new Xe,i=[],s=[],r=[],a=12,o=12;for(let c=0;c<=o;c++)for(let h=0;h<=a;h++){let d=c/o,u=h/a*2-1,f=.31*(d<.42?Math.sqrt(Math.max(0,1-((.42-d)/.46)**2)):Math.cos((d-.42)/.58*1.5)),p=u*f,v=.1-u*u*.075*(f/.31)-0,g=.44-d*1.02;if(i.push(p,v,g),s.push(u*.45,.9,0),c<o&&h<a){let m=c*(a+1)+h;r.push(m,m+1,m+a+1,m+1,m+a+2,m+a+1)}}let l=(c,h,d)=>{if(Math.abs(c)>.265||d>.405)return e;let f=Math.abs(Math.abs(c)-(.03+(d>.02?(d-.02)*.42:0)))<.013&&d>-.02&&d<.34,p=Math.abs(c)<.016&&d<.02&&d>-.34,v=d>.1&&d<.32&&Math.abs(Math.abs(c)-.13-(d-.1)*.25)<.011;return f||p||v?e:n};return t.raw(i,s,r,l,0).raw(i.map((c,h)=>h%3===1?c-.018:c),s.map((c,h)=>(h%3===1,-c)),[...r].reverse(),[.3,.21,.13],3).geo(new vr(.05,12,8),oi,1,H(0,.1,.08,0,0,0,[1,.6,1])),t.mesh()},staff(){let n=new Xe,e=zt(17),t=[];for(let i=0;i<=9;i++){let s=i/9;t.push([Math.sin(s*9)*.016,Math.cos(s*7)*.014,-.78+s*1.72])}n.tube(t,.0185,[.42,.29,.17],3,void 0,8);for(let i=0;i<5;i++){let s=i*1.257,r=(a,o)=>[Math.cos(s+a)*o,Math.sin(s+a)*o];n.tube([[...r(0,.012),.9],[...r(.4,.06),.99],[...r(.9,.076),1.1],[...r(1.5,.048),1.2],[...r(2.1,.01),1.25]],.0095,[.38,.26,.15],3,void 0,6)}n.ball(.044,[1,.52,.14],2,H(0,0,1.08,0,0,0,[1,1,1.25]),12),n.ball(.022,[.3,.42,.14],0,H(.03,.02,.72),7).ball(.018,[.62,.22,.14],0,H(-.022,.024,.55,0,0,0,[1,.6,1]),7);for(let i=0;i<3;i++){let s=(i-1)*.035;n.tube([[s,0,.9],[s*1.4,-.05,.86],[s*1.5,-.12,.84]],.002,Af,0,void 0,4).ball(.011,[[.35,.55,.52],[.75,.62,.3],[.5,.36,.5]][i],i===1?1:0,H(s*1.5,-.13,.84),7)}return n.mesh()},choir(){let n=new Xe,e=[.7,.66,.54];n.cyl(.016,.02,1.9,[.2,.17,.18],3,H(0,0,.3,1.571),8);for(let t of[1,-1]){n.tube([[0,0,1.2],[t*.09,.02,1.3],[t*.17,0,1.46],[t*.15,-.03,1.64],[t*.08,-.02,1.78]],.0125,e,0,void 0,6).tube([[t*.13,.01,1.38],[t*.24,.05,1.44],[t*.28,.06,1.56]],.008,e,0,void 0,5).tube([[t*.17,0,1.54],[t*.25,-.04,1.64]],.006,e,0,void 0,5);for(let i=0;i<3;i++){let s=t*(.09+.055*i),r=1.3+.11*i;n.tube([[s,0,r],[s,-.1-.02*i,r-.01]],.0018,Tn,1,void 0,4).lathe([[0,.02],[.01,.015],[.016,-.012],[.022,-.02],[0,-.016]],ra,1,H(s,-.12-.02*i,r-.01),9)}}return n.ball(.038,[.42,1,.92],2,H(0,0,1.4,0,0,0,[1,1,1.4]),10),n.mesh()},fork(){let n=new Xe().cyl(.019,.022,1.55,js,3,H(0,0,.34,1.571),8).cyl(.03,.03,.11,ra,1,H(0,0,1.11,1.571),9);n.geo(new vn(.115,.0105,7,18,3.1416),oi,1,H(0,0,1.285,1.571,0,0).multiply(H(0,0,0,0,0,3.1416)));for(let e of[-.115,0,.115]){let t=e?.23:.4;n.cyl(.0085,.0105,t,oi,1,H(e,0,(e?1.285:1.16)+t/2,1.571),7).geo(new Ss(.0105,.075,7),oi,1,H(e,0,(e?1.285:1.16)+t+.036,1.571))}return n.ball(.07,ra,1,H(0,0,-.5,0,0,0,[1,.45,1.25]),12),n.mesh()},ladle(){return new Xe().cyl(.009,.011,.62,js,3,H(0,0,.2,1.571),7).ball(.055,[.62,.48,.3],3,H(0,-.012,.54,0,0,0,[1,.7,1.1]),11).mesh()},trowel(){return new Xe().cyl(.013,.015,.14,js,3,H(0,0,0,1.571),8).blade(.2,.04,.006,oi,1,H(0,0,.09),.9).mesh()},flame(n=[.35,1,.82]){return new Xe().ball(.05,n,2,H(0,.02,.03,0,0,0,[1,1.5,1]),10).ball(.026,[.9,1,.95],2,H(0,.015,.03,0,0,0,[1,1.6,1]),8).ball(.018,n,2,H(.035,.07,.02),6).ball(.014,n,2,H(-.03,.09,.04),6).mesh({cast:!1})},pan(){return new Xe().cyl(.15,.13,.035,Tn,1,H(0,0,.3),18).geo(new vn(.15,.009,6,22),oi,1,H(0,.018,.3,1.571)).box(.026,.012,.26,Tn,1,H(0,0,.05)).mesh()},lantern(){return new Xe().cyl(.055,.065,.02,Tn,1,H(0,-.18,0)).cyl(.02,.06,.05,Tn,1,H(0,.01,0)).ball(.032,[1,.62,.22],2,H(0,-.1,0,0,0,0,[1,1.5,1])).tube([[.055,-.17,0],[.06,-.09,0],[.045,-.01,0]],.005,Tn,1).tube([[-.055,-.17,0],[-.06,-.09,0],[-.045,-.01,0]],.005,Tn,1).tube([[0,.03,0],[0,.1,0]],.005,Tn,1).mesh({cast:!1})}},Rs={r:H(-.085,-.028,.012),l:H(.085,-.028,.012),shield:H(.04,-.02,-.03,.2,0,-1.45),back:H(-.1,.02,-.17,0,0,0),hipl:H(.17,-.03,-.04,2.4,.15,0),bow:H(.085,-.03,0,0,0,0)},jS=()=>Object.keys($o),QS=n=>$o[n];var zf={};ho(zf,{Arch:()=>is,addBox:()=>En,addDeck:()=>Rc,addRound:()=>vt,boxes:()=>Uv,buildPlaces:()=>Am,chains:()=>ca,deckAt:()=>Cc,decks:()=>Fv,fires:()=>el,ground:()=>Xa,house:()=>Bv,lampTick:()=>Rm,lamps:()=>a3,lights:()=>ti,nearBuilt:()=>tl,placesTick:()=>Cm,rounds:()=>Nv,show:()=>kf,smoke:()=>Sr,spots:()=>ht});var wm=(n,e,t)=>new z(n,e,t),Mr=2,e3=3,t3=0,n3=5;var zn=[-448,330],la=[-568,368],qa=[-306,494];var i3=[146,-676];function bm(n,e,t,i,s,r,a={}){let o=[],c=(d,u)=>wm(...e(d,u)),h=n.p.length/3;for(let d=0;d<=i;d++)for(let u=0;u<=t;u++){let f=u/t,p=d/i,v=c(f,p),g=c(f+.001,p).sub(c(f-.001,p)),m=c(f,Math.min(1,p+.001)).sub(c(f,Math.max(0,p-.001))),x=g.cross(m).normalize();a.flip&&x.negate();let _=v.clone().applyMatrix4(n.m),y=x.transformDirection(n.m);n.p.push(_.x,_.y,_.z),n.n.push(y.x,y.y,y.z);let b=a.uv?a.uv(f,p,v):[v.y*r,f*(a.w||6)*r];n.u.push(b[0],b[1]),n.l.push(s,a.ao?a.ao(f,p,v):1,0)}for(let d=0;d<i;d++)for(let u=0;u<t;u++){let f=h+d*(t+1)+u,p=f+t+1;a.flip?n.i.push(f,p,f+1,f+1,p,p+1):n.i.push(f,f+1,p,f+1,p+1,p)}return n}var Pv=(n,e)=>{let t=e*(n.length-1),i=Math.min(n.length-2,t|0),s=t-i,r=n[i],a=n[i+1],o=n[Math.max(0,i-1)],l=n[Math.min(n.length-1,i+2)],c=h=>{let d=(a[h]-o[h])/2,u=(l[h]-r[h])/2,f=s*s,p=f*s;return(2*p-3*f+1)*r[h]+(p-2*f+s)*d+(-2*p+3*f)*a[h]+(p-f)*u};return[c(0),c(1)]};function Sc(n,e,t,i,s,r,a,o,l){let c=Xa(i,s,a*.7,a*.7,r)-.05,h=zt(l);n.at(i,c,s,r);let d=[[a*.74,-.6],[a*.84,0],[a*.97,o*.18],[a,o*.38],[a*.96,o*.58],[a*.88,o*.7]],u=[[a*.9,o*.6],[a*1.2,o*.565],[a*1.27,o*.63],[a*1.22,o*.76],[a*1.02,o*.92],[a*.66,o*1.05],[a*.28,o*1.12],[.1,o*1.15]];bm(n,(_,y)=>{let[b,S]=Pv(d,y),T=_*6.28319,w=b*(1+.018*Math.sin(T*16));return[Math.sin(T)*w,S,Math.cos(T)*w]},ue.lite?20:34,ue.lite?6:9,Mr,.42,{w:a*6.28,ao:(_,y)=>.55+.45*jt(0,.4,y)*(1-.45*jt(.8,1,y))}),bm(n,(_,y)=>{let[b,S]=Pv(u,y),T=_*6.28319,w=1+.03*Math.sin(T*11+y*9)*(1-y)+.022*Math.sin(y*34);return[Math.sin(T)*b*w,S,Math.cos(T)*b*w]},ue.lite?22:34,ue.lite?9:15,e3,.42,{w:a*7,ao:(_,y)=>y<.1?.35:.8+.2*y}),n.door(0,a*.97,.86,1.36,0);for(let _ of[-1,1])n.window(Math.sin(_*1.02)*a*.985,o*.24,Math.cos(_*1.02)*a*.985,.52,.56,_*1.02);n.window(Math.sin(2.7)*a*.985,o*.26,Math.cos(2.7)*a*.985,.46,.5,2.7);let f=n.w(0,0),p=.28+.2*h(),v=r+h()*6.28,g=Math.sin(v)*p,m=Math.cos(v)*p;e.tube([[f.x-t.x,c+o*1.1-t.y,f.z-t.z],[f.x-t.x+g*.4,c+o*1.1+.55-t.y,f.z-t.z+m*.4],[f.x-t.x+g*1.6,c+o*1.1+1.05-t.y,f.z-t.z+m*1.6]],.17,[.33,.24,.16],3,void 0,10),Sr.push(wm(f.x+g*1.7,c+o*1.1+1.25,f.z+m*1.7));let x=n.w(.75,a+.5);ti.push({x:x.x,y:c+1.5,z:x.z,r:7,c:[2.4,1.15,.38]}),vt(i,s,a+.12,c-2,c+o*1.15)}function _m(n,e,t,i,s,r,a,o,l){let c=Xa(i,s,a,a,r)-.15,h=zt(l),d=5+l%3,u=h()*6;n.at(i,c,s,r);let f=(x,_)=>{let y=Math.exp(-Math.max(0,_)/1.05),b=Math.min(1,Math.abs(((x+Math.PI)%6.28319+6.28319)%6.28319-Math.PI)/.42);return a*(1-.42*jt(0,o,_)+y*(.1+.62*Math.pow(.5+.5*Math.sin(x*d+u),2.2)*jt(.35,1,b))+.035*Math.sin(x*19+_*1.4)+.05*Math.sin(x*7-_*.8+u))};bm(n,(x,_)=>{let y=x*6.28319,b=-.6+_*(o+.6),S=f(y,b);return[Math.sin(y)*S+.18*Math.sin(b*.5+u)*jt(1,o,b),b,Math.cos(y)*S+.12*Math.sin(b*.7)*jt(1,o,b)]},ue.lite?34:64,ue.lite?10:20,Mr,.3,{w:a*8,ao:(x,_)=>{let y=x*6.28319;return(.4+.6*jt(0,.25,_))*(.7+.3*Math.pow(.5+.5*Math.sin(y*d+u),.7))}});let p=f(0,.6);n.door(0,p-.03,.98,1.52,0),n.window(0,2.35,f(0,2.6)-.02,.62,.7,0);for(let x of[-1,1])n.window(Math.sin(x*.95)*(f(x*.95,1.7)-.02),1.45,Math.cos(x*.95)*(f(x*.95,1.7)-.02),.5,.56,x*.95);let v=3.35,g=n.m.clone();for(let x=0;x<7;x++){let _=-.62+x*.207,y=f(_,v);n.m=g.clone().multiply(H(Math.sin(_)*(y+.42),v,Math.cos(_)*(y+.42),0,_,0)),n.box(0,0,0,.42,.08,.95,Mr,.5,{bot:1}),n.beam([0,.05,.42],[0,.72,.42],.035)}n.m=g;for(let x=0;x<6;x++){let _=-.62+x*.207,y=_+.207,b=f(_,v)+.84,S=f(y,v)+.84;n.beam([Math.sin(_)*b,v+.74,Math.cos(_)*b],[Math.sin(y)*S,v+.74,Math.cos(y)*S],.032)}n.window(0,v+.35,f(0,v+.6)-.02,.6,.95,0);let m=n.w(0,0);for(let x=0;x<(ue.lite?5:11);x++){let _=1.3+h()*3.7,y=.5+h()*(o*.62),b=f(_,y),S=wm(Math.sin(_)*b,y,Math.cos(_)*b).applyMatrix4(n.m),T=.16+.2*h();e.ball(T,x%3?[.8,.52,.24]:[.9,.74,.48],0,H(S.x-t.x,S.y-t.y,S.z-t.z,0,r+_,0,[1.15,.3,.9]),11)}ti.push({x:m.x+Math.sin(r)*(p+1.1),y:c+1.9,z:m.z+Math.cos(r)*(p+1.1),r:9,c:[2.7,1.3,.42]}),vt(i,s,a*1.12,c-2,c+o)}function s3(n,e,t,i,s,r,a,o){let l=zt(o),c=ue.lite;n.lathe(c?[[r*.28,-.2],[r*.17,s*.55],[r*.2,s*.86]]:[[r*.3,-.2],[r*.24,s*.2],[r*.17,s*.55],[r*.2,s*.86],[0,s*.88]],[.86,.8,.66],0,H(e,t,i),c?7:12),n.lathe([[r*.18,s*.8],[r*.72,s*.84],[r,s*.8],[r*1.02,s*.86],[r*.86,s*1.04],[r*.52,s*1.18],[0,s*1.24]],a,0,H(e,t,i,(l()-.5)*.14,0,(l()-.5)*.14),c?13:20);for(let h=0;h<(c?5:9);h++){let d=l()*6.28,u=.2+l()*.62;n.ball(r*(.05+.05*l()),[.95,.92,.82],0,H(e+Math.sin(d)*r*u,t+s*(1.25-.32*u*u),i+Math.cos(d)*r*u,0,0,0,[1,.4,1]),c?5:7)}for(let h=0;h<(c?0:14);h++){let d=h/14*6.28;n.box(.012,s*.1,r*.62,[.72,.62,.46],0,H(e+Math.sin(d)*r*.52,t+s*.83,i+Math.cos(d)*r*.52,0,d,0))}}function Tc(n,e,t,i,s,r){let a=[];for(let o=0;o<=12;o++){let l=o/12;a.push([Te(e[0],t[0],l),Te(e[1],t[1],l)-Math.sin(l*Math.PI)*s,Te(e[2],t[2],l)])}n.tube(a,.012,[.26,.2,.13],0,void 0,4);for(let o=1;o<=i;o++){let l=o/(i+1),c=Te(e[0],t[0],l),h=Te(e[1],t[1],l)-Math.sin(l*Math.PI)*s,d=Te(e[2],t[2],l);n.box(.006,.13,.006,[.2,.15,.1],0,H(c,h-.06,d)).ball(.058,r[o%r.length],2,H(c,h-.17,d,0,0,0,[1,1.35,1]),ue.lite?5:8),ue.lite||n.ball(.045,[.36,.26,.15],0,H(c,h-.1,d,0,0,0,[1,.5,1]),7)}}var Qo=(n,e)=>{let t=n.mesh();return t.position.set(e.x,e.y,e.z),$e.add(t),t},Ec=null;function Lv(n){{let[e,t]=zn,i=re(e,t),s={x:e,y:i,z:t},r=new is,a=new Xe,o=zt(404);_m(r,a,s,e-14,t-13,.8,2.5,8.6,41),_m(r,a,s,e+17,t-10,-1.05,2.15,7.6,52),_m(r,a,s,e-1,t+20,Math.PI-.1,2.3,8,67),Sc(r,a,s,e-18,t+5,1.65,1.75,3.1,7),Sc(r,a,s,e+3,t-18,.1,1.95,3.4,8),Sc(r,a,s,e+18.5,t+6,-1.9,1.65,2.9,9),Sc(r,a,s,e-11.5,t+15.5,2.35,1.55,2.8,10),Sc(r,a,s,e+11.5,t+15.5,-2.5,1.7,3,11),r.at(e+6.4,re(e+6.4,t+3.6),t+3.6,.55),r.box(0,.56,0,1,.09,6.2,Mr,.5,{bot:1});for(let f of[-1,1])for(let p of[-2.6,0,2.6])r.beam([f*.36,0,p],[f*.3,.56,p],.055);for(let f of[-1,1]){r.box(f*.98,.3,0,.36,.07,5.8,Mr,.5,{bot:1});for(let p of[-2.4,2.4])r.beam([f*.98,0,p],[f*.98,.3,p],.05)}En(e+6.4,t+3.6,1.15,3.1,.55,i-1,i+.8);let l=(f,p)=>{let v=r.w(f,p);return[v.x-e,v.y-i+.66,v.z-t]};for(let f=0;f<13;f++){let p=-2.8+f*.46,v=f%2?.28:-.28,[g,m,x]=l(v,p);f%4===2?a.lathe([[.07,0],[.13,.03],[.15,.09],[.13,.09],[0,.05]],[.6,.44,.26],3,H(g,m,x),12).ball(.1,[.72,.3,.14],0,H(g,m+.07,x,0,0,0,[1,.4,1]),8):f%4===0?a.cyl(.045,.04,.1,[.52,.4,.26],3,H(g,m+.05,x),9):f%4===1?a.ball(.1,[.72,.5,.26],0,H(g,m+.05,x,0,f,0,[1.5,.7,.9]),10):a.cyl(.012,.014,.16,[.94,.9,.78],0,H(g,m+.08,x),7).ball(.018,[1,.66,.24],2,H(g,m+.19,x,0,0,0,[1,1.8,1]),6)}let c=[[.62,.16,.1],[.72,.36,.12],[.6,.18,.11],[.5,.3,.17]];[[-7,-9,1.5,.95],[-8.6,-8,.9,.6],[-5.6,-11,.65,.42],[11,-7,1.25,.8],[12.6,-5.4,.7,.46],[-13,9.4,1.05,.72],[7.6,11.6,1.35,.9],[9.4,10.6,.7,.45],[-4,14,.8,.5],[14.4,1,.6,.38],[-15,-3,1.6,1],[-16.6,-1.2,.8,.52],[1.4,-9.6,.5,.42],[-1.3,-10,.46,.4]].forEach(([f,p,v,g],m)=>{let x=re(e+f,t+p)-i;s3(a,f,x,p,v,g,c[m%4],m+3),v>.9&&vt(e+f,t+p,g*.34,i-1,i+v*.8),v>1.2&&ti.push({x:e+f,y:i+v*.62,z:t+p,r:5,c:[1.5,.75,.28]})});let h=[[1,.66,.24],[1,.44,.16],[.95,.82,.36]];Tc(a,[-12.4,4.4,-10.8],[2.6,3.7,-16],7,1,h),Tc(a,[4.6,3.8,-16.4],[15.2,4.3,-9],6,.9,h),Tc(a,[-12.4,4.5,-10.6],[-1,4.2,17.8],9,1.8,h),Tc(a,[15.4,4.4,-8.4],[.6,4.2,17.8],9,1.8,h),Tc(a,[-16.6,3.2,4.8],[-1.4,4.2,18],6,1.1,h);let d=-7.2,u=-1.2;{let f=(p,v)=>re(e+p,t+v)-i;for(let p of[-1,1]){let v=-13.2+p*1.45,g=22.6+p*.9;a.tube([[v,f(v,g)-.3,g],[v+.05*p,1,g],[v-p*.35,2,g-p*.2],[-13.2+p*.18,2.75,22.6+p*.1],[-13.2-p*.6,3.15,22.6-p*.35]],.15,[.36,.27,.18],3,void 0,9)}a.box(.004,.3,.004,[.2,.15,.1],0,H(-13.2,2.55,22.6)).ball(.13,[1,.64,.24],2,H(-13.2,2.3,22.6,0,0,0,[1,1.3,1]),10).ball(.1,[.4,.28,.16],0,H(-13.2,2.44,22.6,0,0,0,[1,.5,1]),9),ti.push({x:e-13.2,y:i+2.2,z:t+22.6,r:9,c:[2.4,1.15,.4]}),vt(e-14.65,t+21.7,.2,i-1,i+2),vt(e-11.75,t+23.5,.2,i-1,i+2)}for(let f=0;f<4;f++)for(let p=0;p<8;p++){let v=-9.6+p*.55+f%2*.2,g=5.2+f*.8,m=re(e+v,t+g)-i;a.ball(.1+.03*o(),f%2?[.3,.44,.16]:[.38,.48,.18],0,H(v,m+.06,g,0,0,0,[1,.7,1]),7),f%2&&a.ball(.05,[.8,.36,.12],0,H(v,m+.02,g+.08),6)}for(let[f,p]of[[8.2,-3.2],[8.9,-3.7],[-10.6,-6.2]]){let v=re(e+f,t+p)-i;a.lathe([[.18,0],[.25,.1],[.27,.26],[.24,.27],[0,.16]],[.6,.45,.26],3,H(f,v,p),12);for(let g=0;g<8;g++){let m=g*2.4;a.ball(.06,g%2?[.5,.32,.16]:[.62,.42,.2],0,H(f+Math.sin(m)*.11,v+.24+.03*(g%3),p+Math.cos(m)*.11,0,0,0,[1,1.2,1]),7)}}for(let f=0;f<8;f++){let p=f/8*6.283+.2,v=Math.sin(p)*2.2-1,g=Math.cos(p)*2.2-2,m=re(e+v,t+g)-i;a.cyl(.26,.29,.36,[.46,.33,.2],3,H(v,m+.16,g),11).cyl(.255,.255,.012,[.7,.55,.35],3,H(v,m+.345,g),11)}r.at(e+1.8,re(e+1.8,t-7.4),t-7.4),r.drum(0,-.4,0,1.15,.95,t3,{n:18,s:.5}),r.drum(0,.55,0,.8,.28,n3,{n:18,s:.5}),vt(e+1.8,t-7.4,1.2,i-1,i+.8),ht.stand=[e+1.8,re(e+1.8,t-7.4)+.83,t-7.4];for(let f=0;f<5;f++){let p=f/5*6.283;a.tube([[1.8+Math.sin(p)*.72,.8,-7.4+Math.cos(p)*.72],[1.8+Math.sin(p)*.62,1.12,-7.4+Math.cos(p)*.62],[1.8+Math.sin(p+.3)*.34,1.22,-7.4+Math.cos(p+.3)*.34]],.035,[.36,.27,.18],3,void 0,6)}r.mesh(n),Qo(a,s)}{let[e,t]=la,i=re(e,t),s={x:e,y:i,z:t},r=new is,a=new Xe,o=zt(77),l=(d,u)=>re(e+d,t+u)-i;r.at(0,0,0);for(let d=0;d<74;d++){let u=d/74*6.283;if(Math.abs(Math.atan2(Math.sin(u-1.95),Math.cos(u-1.95)))<.2)continue;let f=16.6+.5*Math.sin(u*7),p=e+Math.sin(u)*f,v=t+Math.cos(u)*f,g=1.9+o()*1.3,m=re(p,v),x=.18+o()*.22,_=(o()-.5)*.3;if(r.beam([p,m-.5,v],[p+Math.sin(u)*x+Math.cos(u)*_,m+g,v+Math.cos(u)*x-Math.sin(u)*_],.075+.04*o()),d%3===0&&vt(p,v,.62,m-1,m+g),d%5===0){let y=p-e+Math.sin(u)*x,b=v-t+Math.cos(u)*x,S=m-i+g;d%2?a.cyl(.17,.14,.05,[.36,.35,.36],1,H(y,S-.25,b,1.2,u,0),14).box(.03,.02,.3,[.36,.35,.36],1,H(y,S-.05,b,1.2,u,0)):a.lathe([[.16,0],[.19,.1],[.18,.22],[.17,.22],[0,.03]],[.52,.44,.3],1,H(y,S+.18,b,3.1,0,.2),12)}}let c=[[.46,.33,.22],[.38,.29,.2],[.52,.42,.29],[.33,.3,.22],[.44,.24,.17]],h=(d,u,f,p,v,g)=>{let m=zt(g),x=11,_=l(d,u),y=[],b=[],S=[],T=[];for(let A=0;A<=x;A++)for(let C=0;C<=6;C++){let I=.34+A/x*5.62,k=C/6,U=p*(1-k*.93)*(1-.1*Math.sin(k*3.14))*(1+.05*Math.sin(A*2.7+g));if(y.push(Math.sin(I)*U,v*k-.05,Math.cos(I)*U),b.push(Math.sin(I)*.8,.55,Math.cos(I)*.8),A<x&&C<6){let L=A*7+C;S.push(L,L+7,L+1,L+1,L+7,L+8)}}let w=H(d,_,u,0,f,0);a.raw(y,b,S,(A,C,I)=>{let k=Math.atan2(A,I),U=c[Math.abs(Math.floor(k*2.2+g)*7+Math.floor(C*1.4)*3)%5],L=.75+.4*Math.abs(Math.sin(k*9+C*3));return[U[0]*L,U[1]*L,U[2]*L]},0,w);for(let A=0;A<7;A++){let C=.34+A/6*5.62;a.tube([[Math.sin(C)*p*1.02,-.1,Math.cos(C)*p*1.02],[0,v*.97,0],[-Math.sin(C)*p*.18,v*1.16,-Math.cos(C)*p*.18]],.035,[.4,.3,.19],3,w,5)}vt(e+d,t+u,p*.8,i-1,i+v)};h(-8.6,-8.2,.8,2.7,3.3,3),h(3.4,-11.6,-.2,2.4,3,5),h(-11.8,3.4,1.9,2.5,3.1,8),h(-4.6,11.6,2.8,2.6,3.2,12),r.at(e-7.6,re(e-7.6,t-1.2),t-1.2,1.75),r.box(0,0,0,3.4,.55,2.6,Mr,.5),r.box(0,.55,-.55,1.8,.65,1.2,Mr,.5),r.box(0,1.2,-1.05,1.9,2.2,.22,Mr,.5);for(let d of[-1,1])r.box(d*.98,1.1,-.45,.22,.62,1.3,Mr,.5);En(e-7.6,t-1.2,1.8,1.4,1.75,i-1,i+.9);{let d=r.m.clone().premultiply(H(-e,-i,-t));for(let u=0;u<21;u++){let f=-1.25+u*.125,p=.55+.28*(u*7%3),v=[Math.sin(f),Math.cos(f)],g=d.clone(),m=v[0]*.95,x=3.05+v[1]*.35-.3;if(a.tube([[m,x,-1],[m+v[0]*p,x+v[1]*p,-1.05]],.013,u%3?[.8,.82,.86]:[.78,.6,.3],1,g,5),u%4===1)for(let _ of[-1,0,1])a.tube([[m+v[0]*p+_*.035,x+v[1]*p,-1.05],[m+v[0]*(p+.13)+_*.035,x+v[1]*(p+.13),-1.05]],.007,[.8,.82,.86],1,g,4);else a.ball(.062,u%3?[.8,.82,.86]:[.78,.6,.3],1,g.clone().multiply(H(m+v[0]*(p+.05),x+v[1]*(p+.05),-1.05,0,0,-f,[.8,1.25,.35])),9)}a.geo(new vn(.62,.055,7,20),[.42,.3,.19],3,d.clone().multiply(H(1.95,.55,.2,0,1.571,0)));for(let u=0;u<4;u++)a.box(.05,1.1,.05,[.42,.3,.19],3,d.clone().multiply(H(1.95,.55,.2,u*.785,0,0)))}{let f=l(-3.2,-5.2);for(let p=0;p<(ue.lite?46:92);p++){let v=o()*6.28,g=Math.sqrt(o())*1.5,m=(1-g/1.6)*.85*o(),x=H(-3.2+Math.sin(v)*g,f+m+.04,-5.2+Math.cos(v)*g,(o()-.5)*1.4,o()*6.28,(o()-.5)*1.4),_=p%3?[.78,.8,.84]:[.76,.58,.28];p%9===0?a.lathe([[.12,0],[.17,.08],[.18,.2],[.165,.2],[0,.02]],[.4,.38,.37],1,x,12):p%11===0?a.lathe([[.09,0],[.13,.06],[.12,.16],[.06,.2],[.03,.24],[0,.24]],[.72,.48,.3],1,x,12):(a.tube([[0,0,-.11],[0,.006,.05]],.0075,_,1,x,4),a.ball(.032,_,1,x.clone().multiply(H(0,.006,.08,0,0,0,[.8,.3,1.2])),7))}a.ball(1.35,[.34,.3,.26],1,H(-3.2,f-.45,-5.2,0,0,0,[1,.7,1]),16),vt(e+-3.2,t+-5.2,1.25,i-1,i+.8)}{let f=l(1.2,2.6);a.lathe([[0,.42],[.34,.46],[.55,.66],[.6,.92],[.52,1.14],[.6,1.2],[.54,1.22],[.46,1.12],[0,1.06]],[.2,.2,.21],1,H(1.2,f,2.6),20).cyl(.46,.46,.02,[.42,.62,.12],2,H(1.2,f+1.1,2.6),18);for(let p=0;p<3;p++){let v=p*2.094+.4;a.tube([[1.2+Math.sin(v)*1.25,f-.1,2.6+Math.cos(v)*1.25],[1.2,f+2.25,2.6],[1.2-Math.sin(v)*.2,f+2.5,2.6-Math.cos(v)*.2]],.045,[.36,.27,.18],3,void 0,6)}a.tube([[1.2,f+2.2,2.6],[1.2,f+1.55,2.6]],.012,[.3,.3,.3],1,void 0,4).geo(new vn(.52,.014,5,18,3.14),[.3,.3,.3],1,H(1.2,f+1.16,2.6,0,.5,0)),el.push([e+1.2,i+f+.02,t+2.6,.9]),ti.push({x:e+1.2,y:i+f+1,z:t+2.6,r:15,c:[4.6,2,.5],flick:1}),vt(e+1.2,t+2.6,.8,i-1,i+1.2)}for(let[d,u,f]of[[13.6,-7.4,-.5],[16.4,-3.2,-.5],[-9.8,-3.6,1.7],[-9.6,1.6,1.7]]){let p=l(d,u);a.tube([[d,p-.3,u],[d+.06,p+1.6,u],[d-.04,p+3.5,u]],.05,[.38,.29,.18],3,void 0,6);let v=[],g=[],m=[];for(let x=0;x<=6;x++)for(let _=0;_<=3;_++){let y=x/6,b=_/3;if(v.push(b*.8,-y*1.3*(1+.1*Math.sin(_*3.1+d)),.05*Math.sin(b*5+y*3)),g.push(0,0,1),x<6&&_<3){let S=x*4+_;m.push(S,S+4,S+1,S+1,S+4,S+5)}}a.raw(v,g,m,(x,_)=>Math.hypot(x-.4,_+.52)<.16||Math.abs(x-.4)<.035&&_<-.6&&_>-1.05?[.82,.76,.52]:[.36,.15,.12],0,H(d,p+3.3,u,0,f,0)),vt(e+d,t+u,.14,i-1,i+3)}r.mesh(n),Qo(a,s),ht.throne=[e-6.2,t-1],ht.denGate=[e+15.6,t-6.4]}{let[e,t]=qa,i=re(e,t),s=(l,c,h,d)=>{for(let u=0;u<d;u++){let f=Te(c,h,d>1?u/(d-1):0);l.tube([[Math.sin(f)*.72,.28,Math.cos(f)*.72],[Math.sin(f)*.8,1,Math.cos(f)*.8],[Math.sin(f)*.46,1.62,Math.cos(f)*.46],[0,1.86,0]],.026,[.44,.33,.2],3,void 0,6)}},r=new Xe;r.cyl(.86,.86,.09,[.4,.3,.19],3,H(0,.24,0),18),s(r,.95,5.33,9);for(let l of[.62,1.22])r.geo(new vn(l>1?.73:.78,.022,5,24,4.4),[.38,.28,.17],3,H(0,l,0,1.571,0,-1.571+.95));for(let l of[-1,1]){r.geo(new vn(.42,.05,7,20),[.42,.31,.19],3,H(l*1,.4,.1,0,1.571,0));for(let c=0;c<4;c++)r.box(.05,.78,.05,[.42,.31,.19],3,H(l*1,.4,.1,c*.785,0,0))}r.tube([[-1,.4,.1],[1,.4,.1]],.04,[.36,.27,.17],3,void 0,6).tube([[.3,.3,-.7],[.35,.42,-1.5],[.35,.36,-2.4]],.045,[.42,.31,.19],3,void 0,6).tube([[-.3,.3,-.7],[-.35,.42,-1.5],[-.35,.36,-2.4]],.045,[.42,.31,.19],3,void 0,6);let a=Qo(r,{x:e,y:i,z:t});a.rotation.y=.6;let o=new Xe;s(o,-.72,.72,5);for(let l of[.62,1.22])o.geo(new vn(l>1?.73:.78,.022,5,12,1.5),[.38,.28,.17],3,H(0,l,0,1.571,0,-1.571-.75));Ec=Qo(o,{x:e,y:i,z:t}),Ec.rotation.y=.6,vt(e,t,.95,i-1,i+1.7)}{let i=re(-84,645.4),s=new Xe,r={x:-84,y:i,z:645.4},a=(o,l)=>re(-84+o,645.4+l)-i;s.tube([[-1.4,a(-1.4,-1.3)-.3,-1.3],[-1.35,1.2,-1.3],[-1.42,2.2,-1.3]],.08,[.4,.29,.18],3,void 0,7).box(1.7,.62,.08,[.52,.39,.24],3,H(-1.36,1.86,-1.2,0,.5,.06));for(let[o,l,c,h]of[[-.55,.18,-.55,-.18],[-.7,.18,-.4,.18],[-.2,.18,-.2,-.18],[-.2,.18,0,.18],[0,.18,0,-.18],[-.2,-.18,0,-.18],[.2,.18,.2,-.18],[.2,-.18,.36,-.18],[.52,.18,.52,-.18],[.52,-.18,.68,-.18]]){let d=H(-1.36,1.86,-1.2,0,.5,.06);s.tube([[o,l,.055],[c,h,.055]],.018,[.16,.1,.07],0,d,4)}for(let o=0;o<7;o++){let l=o/7*6.283;s.ball(.24,[.46,.45,.43],0,H(Math.sin(l)*.8+1.2,a(1.2,.4)+.05,Math.cos(l)*.8+.4,0,o,0,[1.1,.8,1]),8)}s.lathe([[0,.3],[.3,.33],[.4,.55],[.36,.8],[.42,.84],[.36,.85],[0,.72]],[.26,.25,.25],1,H(1.2,a(1.2,.4),.4),16).cyl(.33,.33,.02,[.66,.46,.24],0,H(1.2,a(1.2,.4)+.76,.4),14).cyl(.45,.52,.5,[.44,.32,.2],3,H(-.6,a(-.6,1.5)+.2,1.5),13).cyl(.44,.44,.014,[.7,.55,.36],3,H(-.6,a(-.6,1.5)+.455,1.5),13),Qo(s,r),el.push([-84+1.2,i+a(1.2,.4),645.4+.4,.62]),ti.push({x:-84+1.2,y:i+.8,z:645.4+.4,r:9,c:[3,1.3,.4],flick:1}),vt(-84+1.2,645.4+.4,.75,i-1,i+.9),vt(-84-1.4,645.4-1.3,.15,i-1,i+2),ht.orrin=[-84-.55,645.4+2.6]}{let[e,t]=i3,i=re(e,t),s={x:e,y:i,z:t},r=new Xe,a=new is,o=(d,u)=>re(e+d,t+u)-i,l=[.13,.23,.46],c=[.8,.77,.68],h=(d,u,f,p)=>{let v=o(d,u),g=H(d,v,u,0,f,0),m=[],x=[],_=[],y=[[2*p,-.2],[1.95*p,1*p],[1.88*p,2*p],[2.14*p,1.95*p],[1.3*p,2.75*p],[.55*p,3.55*p],[.02,4.1*p]];for(let b=0;b<=30;b++)for(let S=0;S<y.length;S++){let T=.3+b/30*5.68,[w,A]=y[S],C=w*(1+(S>2?.035*Math.cos(T*10):.012*Math.sin(T*22)));if(m.push(Math.sin(T)*C,A,Math.cos(T)*C),x.push(Math.sin(T)*(S>2?.75:1),S>2?.66:.05,Math.cos(T)*(S>2?.75:1)),b<30&&S<y.length-1){let I=b*y.length+S;_.push(I,I+y.length,I+1,I+1,I+y.length,I+y.length+1)}}r.raw(m,x,_,(b,S,T)=>{let w=Math.atan2(b,T);return Math.floor((w+3.1416)/.6283)%2?l:c},0,g).cyl(.05,.05,5.1*p,[.42,.31,.19],3,H(d,v+2.5*p,u),7).ball(.09,[.8,.62,.28],1,H(d,v+5.1*p,u),9),vt(e+d,t+u,1.9*p,i-1,i+3)};h(-2.4,8.6,2.9,1.12),h(8.2,7.2,3.6,.95),h(13.4,1.2,4.4,.88);for(let[d,u,f]of[[-6.6,-3.4,.2],[4.4,-5.4,.1],[14.2,-6.4,-.2]]){let p=o(d,u);r.cyl(.045,.055,4.6,[.42,.31,.19],3,H(d,p+2.1,u),7).ball(.08,[.8,.62,.28],1,H(d,p+4.45,u),8);let v=[],g=[],m=[];for(let x=0;x<=8;x++)for(let _=0;_<=4;_++){let y=x/8,b=_/4;if(v.push(b*1,-y*(2.1+(_===2?.28:0)),.07*Math.sin(b*5+y*4+d)),g.push(0,0,1),x<8&&_<4){let S=x*5+_;m.push(S,S+5,S+1,S+1,S+5,S+6)}}r.raw(v,g,m,(x,_)=>{let y=x-.5,b=-_,S=Math.abs(Math.abs(y)-(.06+Math.max(0,.78-b)*.5))<.045&&b>.34&&b<.8,T=Math.abs(y)<.09*(1-(b-.8)/.6)&&b>.78&&b<1.28,w=x<.06||x>.94;return S||T||w?[.86,.72,.36]:l},0,H(d,p+4.25,u,0,f,0)),vt(e+d,t+u,.12,i-1,i+4)}{let f=o(2.6,3.8);for(let p of[-1,1])r.tube([[2.6+p*1,f-.1,3.8],[2.6+p*1,f+1.25,3.8]],.05,[.42,.31,.19],3,void 0,6);r.tube([[2.6-1.15,f+1.15,3.8],[2.6+1.15,f+1.15,3.8]],.045,[.42,.31,.19],3,void 0,6);for(let p=0;p<6;p++){let v=1.75+p*.34;r.tube([[v,f,3.8+.38],[v,f+2.3,3.8-.24]],.017,[.5,.36,.22],3,void 0,5).geo(new Ss(.035,.26,4),[.8,.82,.86],1,H(v,f+2.42,3.8-.275,-.26,0,0))}En(e+2.6,t+3.8,1.1,.3,0,i-1,i+1.2)}for(let[d,u]of[[-5.2,4.6],[-4.5,5.4],[10.6,3.4]]){let f=o(d,u);r.lathe([[.28,0],[.36,.22],[.38,.46],[.36,.7],[.28,.92],[0,.92]],[.46,.33,.2],3,H(d,f,u),14);for(let p of[.2,.72])r.geo(new vn(.365,.012,5,20),[.36,.35,.36],1,H(d,f+p,u,1.571));vt(e+d,t+u,.4,i-1,i+.9)}Qo(r,s),a.p.length&&a.mesh(n)}}var Bn=(n,e,t)=>new z(n,e,t),yn=0,zv=1,ss=2,tr=3,er=4,Mm=5,Qt=6;var Dv=8,Uv=[],Nv=[],Fv=[],ti=[],Sr=[],el=[],Tm=new Map,Em=(n,e)=>{for(let t=Math.floor((n.x-e)/16);t<=Math.floor((n.x+e)/16);t++)for(let i=Math.floor((n.z-e)/16);i<=Math.floor((n.z+e)/16);i++){let s=t+","+i;(Tm.get(s)||Tm.set(s,[]).get(s)).push(n)}},tl=(n,e)=>Tm.get(Math.floor(n/16)+","+Math.floor(e/16))||[];function En(n,e,t,i,s,r,a){let o={k:"b",x:n,z:e,hw:t,hd:i,c:Math.cos(s),s:Math.sin(s),y0:r,y1:a};return Uv.push(o),Em(o,Math.hypot(t,i)+1),o}function vt(n,e,t,i,s){let r={k:"r",x:n,z:e,r:t,y0:i,y1:s};return Nv.push(r),Em(r,t+1),r}function Rc(n,e,t,i,s,r,a=0){let o={k:"d",x:n,z:e,hw:t,hd:i,c:Math.cos(s),s:Math.sin(s),y:r,slope:a};return Fv.push(o),Em(o,Math.hypot(t,i)+1),o}function Cc(n,e,t){let i=-1e9;for(let s of tl(n,e))if(s.k==="d"){let r=n-s.x,a=e-s.z,o=r*s.c-a*s.s,l=r*s.s+a*s.c;if(Math.abs(o)<=s.hw&&Math.abs(l)<=s.hd){let c=typeof s.y=="function"?s.y(l/s.hd):s.y+s.slope*l;c<t+.75&&c>i&&(i=c)}}return i}var kv=`in vec3 position,normal;in vec2 uv;in vec3 aL;
#ifndef DEPTH
out vec3 vP,vN;out vec2 vU;out vec3 vL;out vec4 vHz;
#endif
void main(){vec4 w=vec4(position,1.);
#ifndef DEPTH
 vP=position;vN=normal;vU=uv;vL=aL;vHz=haze(vP);
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`,r3=`in vec3 vP,vN,vL;in vec2 vU;in vec4 vHz;uniform sampler2DArray uBA,uBN;uniform float uGl;void main(){vec3 N=normalize(vN),n=N;float ly=vL.x;vec3 a;float ro=.9,me=0.,h=.5;vec4 li=texture(uLight,wuv(vP.xz));float W=cold(vP.xz,texture(uMacro,wuv(vP.xz)).z);
 if(ly>7.5){float q=.75+.25*sin(uT*3.+vP.x*2.+vP.z);float bar=step(.12,abs(fract(vU.x*2.)-.5))*step(.10,abs(fract(vU.y*2.)-.5));a=vec3(.02);vec3 c=mix(vec3(.06,.045,.03),vec3(3.2,1.55,.5)*q*uGl,bar);c+=amb(n)*.03;OUT(mix(c,vHz.rgb,vHz.a));return;}
 a=texture(uBA,vec3(vU,ly)).rgb;a*=a;vec3 m=texture(uBN,vec3(vU,ly)).rgb;h=m.z;vec3 dp=dFdx(vP),dq=dFdy(vP);vec2 du=dFdx(vU),dv=dFdy(vU);vec3 r1=cross(dq,N),r2=cross(N,dp),t=r1*du.x+r2*dv.x,b=r1*du.y+r2*dv.y;float k=inversesqrt(max(dot(t,t),dot(b,b))+1e-12);n=normalize(t*k*(m.x*2.-1.)+b*k*(m.y*2.-1.)+N);
 if(ly>6.5){me=.8;ro=.4;}a*=.72+.5*vn(vP.xz*.35+vP.y*.3);float damp=smoothstep(2.2,.0,vP.y-hAt(vP.xz));a*=1.-.35*damp;
 if(ly<.5||ly>3.5&&ly<6.5){float mo=smoothstep(.5,.8,vn(vP.xz*.6+vP.y*.5)*.6+damp*.45+N.y*.2)*(1.-W);a=mix(a,vec3(.045,.06,.018)*(.6+h),mo*.55);}
 float sn=smoothstep(.42,.72,N.y*.78+W*.72-.33+(h-.5)*-.12+(vn(vP.xz*2.)-.5)*.22);a=mix(a,vec3(.78,.84,.91),sn);n=normalize(mix(n,N,sn*.7));
 float bv=dot(li.rgb,uLW);float D=distance(vP,cameraPosition);float hi=smoothstep(2.,9.,vP.y-hAt(vP.xz));float sh=min(shad(vP,N),mix(smoothstep(.02,.5,bv),1.,hi*.85));float nl=max(dot(n,uSun),0.);
 vec3 c=a*(1.-me*.7)*(uSunC*sh*nl+amb(n)*vL.y*(mix(li.a,1.,hi)*.8+.2)+lamps(vP,n));vec3 vd=normalize(cameraPosition-vP);if(me>.0){vec3 q=normalize(vd+uSun);c+=uSunC*sh*nl*pow(max(dot(n,q),0.),40.)*1.5*a+amb(reflect(-vd,n))*a*1.3;}
 OUT(mix(c,vHz.rgb,vHz.a));}`,is=class{constructor(){this.p=[],this.n=[],this.u=[],this.l=[],this.i=[],this.m=H()}at(e,t,i,s=0){return this.m=H(e,t,i,0,s,0),this.ry=s,this.o=[e,t,i],this}w(e,t){return Bn(e,0,t).applyMatrix4(this.m)}quad(e,t,i,s,r,a=.35,o=[1,1,1,1],l){let c=Bn(...e).applyMatrix4(this.m),h=Bn(...t).applyMatrix4(this.m),d=Bn(...i).applyMatrix4(this.m),u=Bn(...s).applyMatrix4(this.m),f=h.clone().sub(c).cross(u.clone().sub(c)).normalize(),p=this.p.length/3,v=c.distanceTo(h),g=c.distanceTo(u),m=l||[[0,0],[v*a,0],[v*a,g*a],[0,g*a]],x=l?0:(e[0]+e[2]*1.3)*a,_=l?0:e[1]*a;return[c,h,d,u].forEach((y,b)=>{this.p.push(y.x,y.y,y.z),this.n.push(f.x,f.y,f.z),this.u.push(m[b][0]+x,-(m[b][1]+_)),this.l.push(r,o[b],0)}),this.i.push(p,p+1,p+2,p,p+2,p+3),this}box(e,t,i,s,r,a,o,l=.35,c={}){let h=s/2,d=a/2,u=c.taper||0,f=h-u,p=d-u,v=c.ao??(t<.6?.5:.85),g=[[e-h,t,i+d],[e+h,t,i+d],[e+h,t,i-d],[e-h,t,i-d]],m=[[e-f,t+r,i+p],[e+f,t+r,i+p],[e+f,t+r,i-p],[e-f,t+r,i-p]];for(let x=0;x<4;x++){let _=(x+1)%4;if(r>2.6&&t<.6){let y=1.3/r,b=(w,A)=>w.map((C,I)=>C+(A[I]-C)*y),S=b(g[x],m[x]),T=b(g[_],m[_]);this.quad(g[x],g[_],T,S,o,l,[v,v,.95,.95]),this.quad(S,T,m[_],m[x],o,l,[.95,.95,1,1])}else this.quad(g[x],g[_],m[_],m[x],o,l,[v,v,1,1])}return c.open||this.quad(m[0],m[1],m[2],m[3],c.top??o,l),(t>.8||c.bot)&&this.quad(g[3],g[2],g[1],g[0],o,l,[.35,.35,.35,.35]),this}gable(e,t,i,s,r,a,o=.3,l=zv){let c=e/2,h=t/2,d=r*s/c,u=.22;for(let f of[1,-1])for(let v=0;v<6;v++){let g=-h-r+(t+2*r)*v/6,m=-h-r+(t+2*r)*(v+1)/6,x=T=>-.1*Math.sin((T+h+r)/(t+2*r)*Math.PI)*s*.35,_=[f*(c+r),i-d,g],y=[f*(c+r),i-d,m],b=[0,i+s+x(m),m],S=[0,i+s+x(g),g];f>0?(this.quad(y,_,S,b,a,o,[.92,.92,1,1]),this.quad([_[0],_[1]-u,_[2]],[S[0],S[1]-u,S[2]],[b[0],b[1]-u,b[2]],[y[0],y[1]-u,y[2]].map((T,w)=>T),a,o,[.35,.35,.35,.35]),this.quad([y[0],y[1]-u,y[2]],[_[0],_[1]-u,_[2]],_,y,a,o,[.6,.6,.8,.8])):(this.quad(_,y,b,S,a,o,[.92,.92,1,1]),this.quad([y[0],y[1]-u,y[2]],[b[0],b[1]-u,b[2]],[S[0],S[1]-u,S[2]],[_[0],_[1]-u,_[2]],a,o,[.35,.35,.35,.35]),this.quad([_[0],_[1]-u,_[2]],[y[0],y[1]-u,y[2]],y,_,a,o,[.6,.6,.8,.8]))}for(let f of[1,-1]){let p=f*h,v=f>0?[[-c,i,p],[c,i,p],[0,i+s-.05,p],[0,i+s-.05,p]]:[[c,i,p],[-c,i,p],[0,i+s-.05,p],[0,i+s-.05,p]];this.quad(...v,l,.35,[.9,.9,.7,.7],f>0?[[0,0],[e*.35,0],[e*.175,s*.35],[e*.175,s*.35]]:[[0,0],[e*.35,0],[e*.175,s*.35],[e*.175,s*.35]]);for(let g of[-1,1])this.beam([g*(c+r*.8),i-d*.8,p+f*r*.9],[0,i+s,p+f*r*.9],.13)}return this}beam(e,t,i,s=ss){let r=Bn(...e),a=Bn(...t),o=a.clone().sub(r),l=o.length();o.normalize();let c=Math.abs(o.y)>.9?Bn(1,0,0):Bn(0,1,0),h=o.clone().cross(c).normalize().multiplyScalar(i),d=o.clone().cross(h).normalize().multiplyScalar(i),u=[[1,1],[1,-1],[-1,-1],[-1,1]],f=u.map(([v,g])=>r.clone().addScaledVector(h,v).addScaledVector(d,g).toArray()),p=u.map(([v,g])=>a.clone().addScaledVector(h,v).addScaledVector(d,g).toArray());for(let v=0;v<4;v++){let g=(v+1)%4;this.quad(f[v],f[g],p[g],p[v],s,.5,[.85,.85,.85,.85],[[0,0],[0,.14],[l*.35,.14],[l*.35,0]])}return this.quad(f[0],f[3],f[2],f[1],s,.5),this.quad(p[0],p[1],p[2],p[3],s,.5),this}drum(e,t,i,s,r,a,o={}){let l=o.n||18,c=o.r1??s,h=o.s||.3,d=o.a0||0,u=o.a1||6.28319,f=o.broken,p=zt(e*7+i*13|0||3),v=null,g=[];for(let m=0;m<=l;m++)g.push(f?r*(1-f*Math.max(0,Math.sin(m/l*6.28+(o.ph||0))*.5+.5)*(.7+.6*p())):r);g[l]=g[0];for(let m=0;m<l;m++){let x=d+(u-d)*m/l,_=d+(u-d)*(m+1)/l,y=(I,k,U)=>[e+Math.sin(I)*k,U,i+Math.cos(I)*k],b=x*s*h,S=_*s*h,T=g[m],w=g[m+1],A=t<.6?.5:.9,C=Math.min(1,1.4/r);if(this.quad(y(x,s,t),y(_,s,t),y(_,Te(s,c,C),t+w*C),y(x,Te(s,c,C),t+T*C),a,h,[A,A,1,1],[[b,0],[S,0],[S,w*C*h],[b,T*C*h]]),this.quad(y(x,Te(s,c,C),t+T*C),y(_,Te(s,c,C),t+w*C),y(_,c,t+w),y(x,c,t+T),a,h,[1,1,1,1],[[b,T*C*h],[S,w*C*h],[S,w*h],[b,T*h]]),o.wall){let I=c-o.wall;this.quad(y(x,c,t+T),y(_,c,t+w),y(_,I,t+w),y(x,I,t+T),a,h),this.quad(y(_,I,t),y(x,I,t),y(x,I,t+T),y(_,I,t+w),a,h,[.3,.3,.7,.7])}else o.open||this.quad(y(x,c,t+T),y(_,c,t+w),[e,t+(T+w)/2,i],[e,t+(T+w)/2,i],a,h)}return this}cone(e,t,i,s,r,a,o=18){for(let l=0;l<o;l++){let c=l/o*6.28319,h=(l+1)/o*6.28319,d=(u,f,p)=>[e+Math.sin(u)*f,p,i+Math.cos(u)*f];this.quad(d(c,s,t),d(h,s,t),[e,t+r,i],[e,t+r,i],a,.3,[.9,.9,1,1],[[c*s*.3,0],[h*s*.3,0],[(c+h)/2*s*.3,r*.33],[(c+h)/2*s*.3,r*.33]]),this.quad(d(h,s,t),d(c,s,t),[e,t+.1,i],[e,t+.1,i],a,.3,[.3,.3,.3,.3])}return this}crenel(e,t,i,s,r,a){for(let o=0;o<r;o++){let l=o/r*6.28319,c=this.m.clone();this.m=c.clone().multiply(H(e+Math.sin(l)*s,t,i+Math.cos(l)*s,0,l,0)),this.box(0,0,0,.95,1.15,.5,a,.3,{ao:.8}),this.m=c}return this}ruin(e,t,i,s,r,a={}){let o=zt(r),l=Math.max(3,e/1.5|0),c=e/l,h=t*(.6+.4*o());for(let d=0;d<l;d++){h=ze(h+(o()-.52)*t*.42,t*.12,t);let u=-e/2+c*(d+.5);if(a.gap&&Math.abs(u-a.gap)<1.4&&h>2.4){this.box(u,2.6,0,c,Math.max(.4,h-2.6),i,s,.3);continue}a.gap&&Math.abs(u-a.gap)<1.4||this.box(u,-1.5,0,c+.02,h+1.5,i,s,.3,{ao:.6})}return this}arch(e,t,i,s,r){let o=e/2;for(let l of[-1,1])this.box(l*(o+s/2),-1,0,s,t-o+1,i,r,.3,{ao:.6});for(let l=0;l<11;l++){let c=Math.PI*l/11,h=Math.PI*(l+1)/11,d=(b,S)=>[Math.cos(b)*S,t-o+Math.sin(b)*S],[u,f]=d(c,o),[p,v]=d(h,o),[g,m]=d(h,o+s),[x,_]=d(c,o+s),y=i/2;this.quad([u,f,y],[x,_,y],[g,m,y],[p,v,y],r,.3),this.quad([p,v,-y],[g,m,-y],[x,_,-y],[u,f,-y],r,.3),this.quad([x,_,y],[x,_,-y],[g,m,-y],[g,m,y],r,.3),this.quad([u,f,-y],[u,f,y],[p,v,y],[p,v,-y],r,.3,[.5,.5,.5,.5])}return this}window(e,t,i,s,r,a){let o=this.m.clone();this.m=o.clone().multiply(H(e,t,i,0,a,0)),this.quad([-s/2,0,.03],[s/2,0,.03],[s/2,r,.03],[-s/2,r,.03],Dv,1,[1,1,1,1],[[0,0],[1,0],[1,-1],[0,-1]]);for(let l of[-1,1])this.box(l*(s/2+.06),-.08,.05,.12,r+.16,.12,ss,.5);return this.box(0,-.14,.07,s+.3,.12,.2,ss,.5),this.box(0,r,.05,s+.24,.12,.14,ss,.5),this.m=o,this}door(e,t,i,s,r,a=ss){let o=this.m.clone();this.m=o.clone().multiply(H(e,0,t,0,r,0)),this.quad([-i/2,-.2,.05],[i/2,-.2,.05],[i/2,s,.05],[-i/2,s,.05],a,.6,[.6,.6,.9,.9],[[0,0],[0,i*.5],[s*.5,i*.5],[s*.5,0]]);for(let l of[-1,1])this.box(l*(i/2+.09),-.3,.07,.18,s+.45,.22,ss,.5);return this.box(0,s,.07,i+.4,.2,.26,ss,.5),this.box(0,-.5,.45,i+.5,.52,.8,yn,.35),this.m=o,this}mesh(e){let t=new wt;t.setAttribute("position",new qe(this.p,3)),t.setAttribute("normal",new qe(this.n,3)),t.setAttribute("uv",new qe(this.u,2)),t.setAttribute("aL",new qe(this.l,3)),t.setIndex(this.i),t.computeBoundingSphere();let i=new ot(t,sn(kv,r3,{u:e,side:Gt,name:"built"}));i.renderOrder=.3,$e.add(i);let s=br(i,kv);return s.userData.own=1,Ov.push([i,s,t.boundingSphere]),i}},Ov=[],Tr,Xa=(n,e,t,i,s)=>{let r=1e9;for(let[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let l=Math.cos(s),c=Math.sin(s),h=n+a*t*l+o*i*c,d=e-a*t*c+o*i*l;r=Math.min(r,re(h,d))}return r};function Bv(n,e,t,i,s,r,a={}){let o=a.h||2.7,l=Xa(e,t,s/2,r/2,i)+.15,c=a.r||s*.62,h=a.roof??tr,d=a.floors||1,u=a.wall??zv;n.at(e,l,t,i),n.box(0,-1.2,0,s+.3,1.75,r+.3,yn,.35,{ao:.55}),n.box(0,.5,0,s,o*d-.5,r,u,.35,{ao:.75});for(let v of[-1,1])for(let g of[-1,1])n.beam([v*s/2,.4,g*r/2],[v*s/2,o*d+.05,g*r/2],.13);for(let v=0;v<=d;v++){let g=v?o*v:.55;for(let m of[-1,1])n.beam([-s/2,g,m*(r/2+.02)],[s/2,g,m*(r/2+.02)],.11),n.beam([m*(s/2+.02),g,-r/2],[m*(s/2+.02),g,r/2],.11)}for(let v=0;v<d;v++)for(let g of[-1,1]){let m=v?o*v:.55,x=o*(v+1);n.beam([g*s*.5,m,g*(r/2+.03)],[g*s*.22,x,g*(r/2+.03)],.08),n.beam([-g*s*.5,m,g*(r/2+.03)],[-g*s*.22,x,g*(r/2+.03)],.08),n.beam([g*(s/2+.03),m,-r*.5],[g*(s/2+.03),x,-r*.2],.08),n.beam([g*(s/2+.03),m,r*.5],[g*(s/2+.03),x,r*.2],.08)}n.gable(s,r,o*d,c,.62,h,h===tr?.22:.3,u),n.door(-s*.12,r/2+.02,1.15,2.05,0),n.window(s*.27,1.15,r/2+.02,.85,.85,0);for(let v of[-1,1])n.window(v*(s/2+.02),1.15,-r*.16,.85,.85,v*Math.PI/2),d>1&&n.window(v*s*.2,o+.85,r/2+.02,.8,.85,0);n.box(s*.22,o*d+c*.25,-r*.22,.85,c*.95+.9,.85,yn,.4,{ao:.9});let f=n.w(s*.22,-r*.22);Sr.push(Bn(f.x,l+o*d+c*1.2+1,f.z));let p=n.w(-s*.12+1.1,r/2+.5);ti.push({x:p.x,y:l+2.1,z:p.z,r:9,c:[2.2,1.1,.4]}),En(e,t,s/2+.2,r/2+.2,i,l-2,l+o*d+c*.4)}var a3=[],ht={},ca=[];function Sm(n,e,t,i,s=1){let r=re(e,t),a=new Xe,o=[.4,.4,.43],l=zt(n*31+3);a.lathe([[2.6,-1],[2.3,.5],[1.5,1.2],[1.2,2.4],[1.45,2.8],[.9,3.3],[0,3.35]],[.4,.42,.44],0,H(),14),a.geo(new vn(1.15,.3,10,24),o,1,H(0,3.9,0,0,.4,0));for(let m=0;m<16;m++){let x=l()*6.28,_=.8+l()*2.6,y=1.6+l()*1.8;a.geo(new Ss(.16+.12*l(),_,5),[.7,.88,.98],4,H(Math.sin(x)*y,_*.38,Math.cos(x)*y,(l()-.5)*.8+Math.cos(x)*.35,0,(l()-.5)*.8-Math.sin(x)*.35))}let c=a.mesh();c.position.set(e,r,t),$e.add(c),vt(e,t,2.5,r-2,r+5);let h=new Xe,d=26,u=Bn(0,4.6,0),f=Bn(i[0],i[1],i[2]),p=[];for(let m=0;m<d;m++){let x=(m+.5)/d,_=u.clone().lerp(f,x);_.y-=Math.sin(x*Math.PI)*9;let y=u.clone().lerp(f,x+.02);y.y-=Math.sin((x+.02)*Math.PI)*9;let b=y.sub(_).normalize();p.push([_,b]);let S=new gt().compose(_,new Pn().setFromUnitVectors(Bn(0,1,0),b).multiply(new Pn().setFromAxisAngle(Bn(0,1,0),m%2?1.571:0)),Bn(1,1.55,1));h.geo(new vn(1,.27,8,18),o,1,S)}let v=h.mesh();v.position.set(e,r,t),$e.add(v);let g={id:n,x:e,z:t,y:r,base:c,ch:v,broken:!1,glow:0,links:p};return ca.push(g),g}var Lf=!0,Hv=[],kf=n=>{if(n!==Lf){Lf=n;for(let e of Hv)e.visible=n&&!e.userData.off}};async function Am(){let n=$e.children.length;await o3(),Hv=$e.children.slice(n)}async function o3(){let n=["b0","b1","b2","b3","b4","b5","b6","b7"],[e,t]=await Promise.all([Xo("bc",n.map(l=>l+"_c.jpg"),ue.tex,{an:ue.hdr?4:2}),Xo("bn",n.map(l=>l+"_n.jpg"),ue.tex,{an:ue.hdr?4:1})]);Tr={uBA:{value:e},uBN:{value:t},uGl:{value:1}};let i,s;i=new is;let r=-180,a=640;[[-34,-26,6.2,8.4,1,tr],[-46,4,6,7.6,1,tr],[-36,34,6.8,9,2,er],[-6,48,6,8,1,tr],[28,42,6.6,8.8,1,tr],[45,16,6.2,8,2,er],[42,-18,6,7.8,1,tr],[17,-44,7.6,10.5,2,er],[-62,-34,5.6,7,1,tr],[64,-40,5.6,7.4,1,tr]].forEach(([l,c,h,d,u,f],p)=>Bv(i,r+l,a+c,Math.atan2(-l,-c)+(p%2?.12:-.1),h,d,{floors:u,roof:f}));{let l=re(r+4,a-6);i.at(r+4,l,a-6),i.drum(0,-.5,0,1.15,1.35,yn,{n:14,wall:.28,s:.5});for(let c of[-1,1])i.beam([c*1.05,.4,0],[c*1.05,2.7,0],.09);i.beam([-1.25,2.1,0],[1.25,2.1,0],.07),i.gable(2.7,2.2,2.6,.9,.2,er,.35,ss),vt(r+4,a-6,1.3,l-1,l+1)}for(let[l,c,h]of[[-14,-12,.7],[-16,8,1.6],[14,14,-2.2]]){let d=re(r+l,a+c);i.at(r+l,d,a+c,h),i.box(0,.85,0,2.8,.12,1.3,ss,.5);for(let u of[-1,1])for(let f of[-1,1])i.beam([u*1.3,0,f*.55],[u*1.3,f>0?2.2:2.6,f*.55],.06);i.quad([-1.6,2.15,.95],[1.6,2.15,.95],[1.6,2.75,-.85],[-1.6,2.75,-.85],tr,.4),i.quad([1.6,2.1,.95],[-1.6,2.1,.95],[-1.6,2.7,-.85],[1.6,2.7,-.85],ss,.4,[.4,.4,.4,.4]),En(r+l,a+c,1.5,.8,h,d-1,d+1.2)}s=zt(8);for(let l=0;l<54;l++){let c=l/54*6.283,h=76+4*Math.sin(c*5),d=r+Math.sin(c)*h,u=a+Math.cos(c)*h;if(Math.abs(Math.sin(c-2.42))<.09||Math.abs(Math.sin(c-1.72))<.1||l%9===4)continue;let f=(l+1)/54*6.283,p=76+4*Math.sin(f*5),v=r+Math.sin(f)*p,g=a+Math.cos(f)*p,m=re(d,u),x=re(v,g);i.at(0,0,0),i.beam([d,m-.3,u],[d,m+1.25,u],.08);for(let _ of[.5,1])i.beam([d,m+_,u],[v,x+_+(s()-.5)*.1,g],.045)}{let h=Math.max(re(-77,640),re(-47,640))+.15,d=p=>h+1.9*(1-p*p)-.05;i.at(-62,0,640,Math.PI/2);let u=16,f=17;for(let p=0;p<u;p++){let v=p/u*2-1,g=(p+1)/u*2-1,m=d(v),x=d(g),_=v*f,y=g*f;i.quad([-2,m,y*0+_],[-2,x,y],[2,x,y],[2,m,_],Mm,.35);for(let b of[-1,1]){let S=A=>{let C=Math.abs(A);return C<.52?d(0)-3.6+4*(1-Math.sqrt(1-(C/.52)**2))*0+-0+Math.sqrt(1-(C/.52)**2)*2.9-2.2+.2:-3},T=[[b*2,Math.min(S(v)+0,m-.35),_],[b*2,Math.min(S(g),x-.35),y],[b*2,x+.85,y],[b*2,m+.85,_]];b<0?i.quad(T[0],T[1],T[2],T[3],yn,.35,[.6,.6,1,1]):i.quad(T[1],T[0],T[3],T[2],yn,.35,[.6,.6,1,1]);let w=b*1.65;b<0?i.quad([w,x,y],[w,m,_],[w,m+.85,_],[w,x+.85,y],yn,.35):i.quad([w,m,_],[w,x,y],[w,x+.85,y],[w,m+.85,_],yn,.35),i.quad(b<0?[-2,m+.85,_]:[1.65,m+.85,_],b<0?[-2,x+.85,y]:[1.65,x+.85,y],b<0?[-1.65,x+.85,y]:[2,x+.85,y],b<0?[-1.65,m+.85,_]:[2,m+.85,_],yn,.35)}}Rc(-62,640,1.65,f,Math.PI/2,p=>d(p));for(let p of[-1,1])En(-62,640+p*1.85,f,.2,0,h-6,h+2.9)}i.mesh(Tr),i=new is;{s=zt(21);let h=new Xe;for(let v=0;v<9;v++){let g=v/9*6.283+.2,m=17,x=-95+Math.sin(g)*m,_=-150+Math.cos(g)*m,y=3.6+s()*1.8,b=re(x,_),S=new Pa(1,4),T=S.attributes.position;for(let w=0;w<T.count;w++){let A=T.getX(w),C=T.getY(w),I=T.getZ(w),k=1+.1*Math.sin(A*5+v)*Math.sin(C*4+v*2)+.05*Math.sin(I*11+A*9);T.setXYZ(w,Math.sign(A)*Math.pow(Math.abs(A),.6)*.78*k,Math.sign(C)*Math.pow(Math.abs(C),.62)*y*.62,Math.sign(I)*Math.pow(Math.abs(I),.6)*.42*k)}S.computeVertexNormals(),h.geo(S,[.58,.58,.56],0,H(x- -95,b-re(-95,-150)+y*.34,_- -150,(s()-.5)*.16,g+(s()-.5)*.3,(s()-.5)*.16)),vt(x,_,.95,b-1,b+y)}h.cyl(1.5,1.8,.8,[.52,.52,.5],0,H(0,.2,0),12);let d=h.mesh();d.position.set(-95,re(-95,-150),-150),$e.add(d),vt(-95,-150,1.7,re(-95,-150)-1,re(-95,-150)+.65);let u=-150,f=-196,p=Xa(u,f,4,4,.4);i.at(u,p,f,.4),i.drum(0,-1.5,0,4.2,9.5,yn,{n:20,wall:.8,broken:.55,ph:2}),i.box(0,0,4,1.7,2.4,1.1,Qt,.35),vt(u,f,4.4,p-2,p+9)}i.mesh(Tr),i=new is;{s=zt(33);let l=xi,c=[302,206],h=[424,212],d=11,u=Math.atan2(h[0]-c[0],h[1]-c[1]);for(let x=0;x<d;x++){let _=(x+.5)/d,y=Te(c[0],h[0],_),b=Te(c[1],h[1],_),S=Math.hypot(h[0]-c[0],h[1]-c[1])/d,T=[0,0,0,.25,0,0,.3,0,0,0,0][x];if(i.at(y,l,b,u),i.box(0,-7,0,4.6,8.35-T,S+.03,yn,.3,{ao:.4,top:Mm}),x%3!==1)for(let w of[-1,1])i.box(w*2.1,1.35-T,0,.4,.8,S*(x%3?.55:1),yn,.35);Rc(y,b,2,S/2+.05,u,l+1.35-T)}let f=[[470,215]];[[452,196,.3,7,9,6.5],[488,200,1.1,6.5,8,5],[495,232,2.2,7,8.5,7],[455,240,3.6,6.2,8,4.5],[395,262,.8,6,7.5,5],[540,170,2.6,6.6,8,5.5],[520,205,1.9,5.8,7,4],[430,250,4.4,6,7,4.8],[508,178,.4,6,7.6,5.2]].forEach(([x,_,y,b,S,T],w)=>{let A=Math.min(Xa(x,_,b/2,S/2,y),l-.4);for(let C=0;C<4;C++){let I=C%2?S:b,k=C%2?C===1?b/2:-b/2:0,U=C%2?0:C===0?S/2:-S/2,L=H(x,A,_,0,y,0).multiply(H(k,0,U,0,C*Math.PI/2,0));i.m=L,i.ruin(I,T*(.75+.35*s()),.55,w%3?yn:Qt,w*7+C+1,C===0?{gap:.01}:{})}for(let C=0;C<4;C++){let I=C%2?0:C===0?S/2:-S/2,k=C%2?C===1?b/2:-b/2:0,U=Math.cos(y),L=Math.sin(y);if(C===0)for(let G of[-1,1]){let W=G*(b/4+.7),Y=S/2;En(x+W*U+Y*L,_-W*L+Y*U,b/4-.7,.35,y,A-2,A+T)}else En(x+k*U+I*L,_-k*L+I*U,C%2?.35:b/2,C%2?S/2:.35,y,A-2,A+T)}});{let y=Math.min(re(478,186),l)-1;i.at(478,y,186,.2),i.box(0,0,0,6,17,6,yn,.3,{taper:.35});for(let T of[-1,1])for(let w of[-1,1])i.box(T*2.2,17,w*2.2,.9,3.2,.9,yn,.35);i.box(0,20.2,0,6,.6,6,yn,.3),i.cone(0,20.8,0,4,5.5,er,4);for(let T of[0,1,2,3])i.window(Math.sin(T*1.571)*2.72,10,Math.cos(T*1.571)*2.72,1,1.9,T*1.571);En(478,186,3.1,3.1,.2,y-2,y+20);let S=new Xe().lathe([[0,.9],[.3,.85],[.45,.4],[.55,-.1],[.8,-.5],[.74,-.52],[0,-.4]],[.62,.5,.28],1).mesh();S.position.set(478,y+18.8,186),$e.add(S),ht.bell=[478,186]}let v=296,g=228,m=1.35;i.at(v,l,g,m);for(let x=0;x<9;x++)i.box(0,.72,-6+x*1.5,2.6,.12,1.42,ss,.5,{bot:1});for(let x=0;x<4;x++)for(let _ of[-1,1])i.beam([_*1.2,-4,-6+x*4],[_*1.2,1.5,-6+x*4],.13);Rc(v,g,1.3,6.9,m,l+.84),ht.pier=[v,g]}i.mesh(Tr),i=new is;{let h=re(-560,-446);i.at(-580,h,-470,.35),i.box(0,-1,0,20,8,13,Qt,.28),i.gable(20,13,7,6,.9,er,.26,Qt),i.door(-2,6.55,3.4,4.2,0);for(let v of[-1,1])i.window(v*6.2,2.4,6.55,1.5,2.4,0),i.window(v*10.05,2.4,0,1.5,2.4,v*1.571);En(-580,-470,10.2,6.7,.35,h-2,h+12);let d=i.w(6,-3);i.drum(6,0,-3,1.9,18,Qt,{r1:1.4,n:14,wall:.4}),Sr.push(Bn(d.x,h+18.5,d.z),Bn(d.x+.5,h+18.5,d.z)),i.at(-536,h,-464,-.6),i.drum(0,-1,0,4.4,7,Qt,{r1:3.2,n:18}),i.drum(0,6,0,2.2,7,Qt,{r1:1.6,n:14,wall:.4}),i.quad([-1.1,.2,4.3],[1.1,.2,4.3],[1.1,2.3,4],[-1.1,2.3,4],Dv,1,[1,1,1,1],[[0,0],[.5,0],[.5,-.5],[0,-.5]]),i.box(0,2.3,4.25,3,.5,.7,Qt,.35),vt(-536,-464,4.5,h-2,h+12);let u=i.w(0,5.4);ti.push({x:u.x,y:h+1.4,z:u.z,r:22,c:[6,2.4,.6],flick:1}),Sr.push(Bn(-536,h+13.5,-464)),i.at(-558,h,-476,0);for(let v of[-1,1])for(let g of[-1,1])i.beam([v*6,-.5,g*2],[v*5.2,9.5,g*1.4],.24);i.beam([-7,9.5,0],[7,9.5,0],.34),i.beam([-6,9.4,-1.6],[-6,9.4,1.6],.2),i.beam([6,9.4,-1.6],[6,9.4,1.6],.2);for(let v of[-1,1])for(let g of[-1,1])vt(-558+v*5.7,-476+g*1.8,.4,h-1,h+9);s=zt(5);let f=new Xe;for(let v=0;v<26;v++){let g=s()*6.28,m=26+s()*20,x=Math.sin(g)*m,_=Math.cos(g)*m;f.geo(new vn(.95,.24,7,16),[.36,.35,.36],1,H(x,re(-560+x,-446+_)-h+.2+v%3*.3,_,1.4+s()*.4,0,s()*6))}let p=f.mesh();p.position.set(-560,h,-446),$e.add(p)}i.mesh(Tr),i=new is;{let h=re(120,-770),d=62,u=8,f=[];for(let _=0;_<u;_++){let y=(_+.5)/u*6.283;f.push([120+Math.sin(y)*d,-770+Math.cos(y)*d*.92])}for(let _=0;_<u;_++){let[y,b]=f[_],[S,T]=f[(_+1)%u],w=(y+S)/2,A=(b+T)/2,C=Math.hypot(S-y,T-b),I=Math.atan2(S-y,T-b)-Math.PI/2,k=_===u-1,U=_===3,L=Math.min(re(y,b),re(S,T),re(w,A))-1.5;if(k||U){i.at(w,h,A,I);let W=(C-9)/2;for(let Y of[-1,1]){i.box(Y*(4.5+W/2),-3,0,W,14,3,Qt,.25);let ne=Math.cos(I),J=Math.sin(I),ee=Y*(4.5+W/2);En(w+ee*ne,A-ee*J,W/2,1.6,I,L-3,h+12)}i.arch(5.4,7.4,4.4,1.6,Qt),i.box(0,8.8,0,9.4,3.2,4,Qt,.25,{bot:1});for(let Y=-4;Y<=4;Y++)i.box(Y*1.05,12,1.6,.6,1,.45,Qt,.3);for(let Y of[-1,1]){i.drum(Y*5.6,-3,.6,2.7,17.5,Qt,{n:16}),i.crenel(Y*5.6,14.4,.6,2.5,9,Qt);let ne=Math.cos(I),J=Math.sin(I);vt(w+Y*5.6*ne+.6*J,A-Y*5.6*J+.6*ne,2.8,L-3,h+16)}ht[k?"gate":"postern"]=[w,A,I];continue}i.at(w,L,A,I);let G=h-L+10.5;i.box(0,0,0,C,G,2.6,Qt,.25);for(let W=0;W<C/1.6-1;W++)i.box(-C/2+1.4+W*1.6,G,1,.85,1.05,.5,Qt,.3);En(w,A,C/2,1.4,I,L-3,L+G)}f.forEach(([_,y],b)=>{let S=re(_,y)-2;i.at(_,S,y);let T=h-S+15+b%3*2.5;i.drum(0,0,0,4.6,T,Qt,{r1:4.2,n:20}),i.drum(0,T,0,5,1,Qt,{n:20}),b%2?i.cone(0,T+1,0,5.4,8.5,er,20):i.crenel(0,T+1,0,4.6,14,Qt),i.window(0,T-4,4.3,.7,1.8,0),vt(_,y,4.8,S-2,S+T)});let p=118,v=-788;i.at(p,h,v),i.box(0,-2,0,26,24,19,Qt,.22,{taper:.6});for(let _=0;_<17;_++)for(let y of[-1,1])i.box(-12.4+_*1.55,22,y*8.7,.85,1.1,.6,Qt,.3);for(let _ of[-1,1])for(let y of[-1,1])i.drum(_*12.6,-2,y*9.2,3.3,31+(_+y)*2.5,Qt,{r1:3,n:16}),i.cone(_*12.6,29+(_+y)*2.5,y*9.2,3.9,9.5,er,16),vt(p+_*12.6,v+y*9.2,3.5,h-3,h+30);i.box(0,20,-1,12,17,10,Qt,.22),i.gable(12,10,37,8.5,.7,er,.26,Qt),i.door(0,9.6,3.8,5.4,0);for(let _=0;_<5;_++)for(let y of[8.5,14.5])i.window(-8+_*4,y,9.35,1.1,2.8,0);for(let _=0;_<3;_++)i.window(-3+_*3,29,4.05,1,2.4,0);for(let _=0;_<5;_++)i.box(0,-.6,11+_*.8,7,1.5-_*.28,.82,yn,.35);En(p,v,13.2,9.7,0,h-3,h+30);for(let[_,y,b]of[[-30,8,.8],[30,14,-.9]])i.at(120+_,h,-770+y,b),i.box(0,0,0,11,3.4,6,Qt,.3),i.gable(11,6,3.4,3.4,.6,er,.3,ss),i.door(0,3.02,1.8,2.4,0),i.window(3.6,1.3,3.02,.9,1,0),En(120+_,-770+y,5.6,3.1,b,h-1,h+5);for(let _ of[-1,1]){let y=ht.gate,b=Math.cos(y[2]),S=Math.sin(y[2]);ti.push({x:y[0]+_*4.2*b+4*S,y:h+3.4,z:y[1]-_*4.2*S+4*b,r:16,c:[4,1.8,.6],flick:1})}let g=120,m=-884,x=re(g,m);for(let _=0;_<22;_++){let y=(_+.5)/22*6.283;if(Math.abs(Math.sin(y/2))<.13)continue;let b=g+Math.sin(y)*46,S=m+Math.cos(y)*40,T=Math.min(re(b,S),x)-3;i.at(b,T,S,y),i.box(0,0,0,13.4,x-T+7.5,1.5,yn,.3),En(b,S,6.7,.9,y,T-2,x+9),_%2&&i.drum(6.6,0,0,1.5,x-T+9,yn,{n:12})}i.at(g,x,m-14),i.drum(0,-1,0,8.6,1.35,yn,{n:28,s:.4}),i.drum(0,.35,0,7.2,.4,Mm,{n:28,s:.4});for(let _=0;_<8;_++){let y=_/8*6.283+.39;i.drum(Math.sin(y)*8.1,.3,Math.cos(y)*8.1,.42,5.2,yn,{n:10})}Rc(g,m-14,7.6,7.6,0,x+.75);for(let _=0;_<8;_++){let y=_/8*6.283+.39;vt(g+Math.sin(y)*8.1,m-14+Math.cos(y)*8.1,.5,x-1,x+6)}ht.dais=[g,m-14,x+.75]}i.mesh(Tr);{let h=re(-600,185),d=new Xe,u=zt(77),f=(y,b,S)=>{let w=.62+.38*(.5+.5*Math.sin(Math.atan2(b,S)*17+y*.5));return[.4*w,.33*w,.25*w]},p=26,v=26,g=[],m=[],x=[];for(let y=0;y<=p;y++)for(let b=0;b<=v;b++){let S=y/p,T=-.65+b/v*4.45,w=(4.3-1.5*S)*(1+.1*Math.sin(T*7+S*9)+.05*Math.sin(T*19)),A=(S-.5)*34;if(g.push(A,Math.sin(T)*w+2.2-S*.6,Math.cos(T)*w+Math.sin(S*3)*1.5),m.push(0,Math.sin(T),Math.cos(T)),y<p&&b<v){let C=y*(v+1)+b;x.push(C,C+1,C+v+1,C+1,C+v+2,C+v+1)}}d.raw(g,m,x,f,0);for(let y=0;y<13;y++){let b=u()*2.6+.2,S=4+u()*6;d.tube([[-17,2.4+Math.sin(b)*2,Math.cos(b)*2.5],[-19-u()*2,2.4+Math.sin(b)*4.5,Math.cos(b)*4.5],[-20-u()*3,1.5+Math.sin(b)*S,Math.cos(b)*S]],.28+.3*u(),[.34,.28,.21],3)}let _=d.mesh();_.position.set(-598,h-1.2,155),_.rotation.y=.25,_.updateMatrixWorld(),$e.add(_);for(let y=0;y<7;y++){let b=(y/6-.5)*32,S=-598+b*Math.cos(.25),T=155-b*Math.sin(.25);vt(S,T,3.3,h-3,h+4)}}Sm(1,-600,185,[70,62,-74]),Sm(2,470,215,[-34,70,-88]),Sm(3,-560,-446,[92,76,-52]),Lv(Tr);{let l=new Xe;l.tube([[0,-.3,0],[0,1.6,0],[.02,2.6,0],[.3,2.95,0],[.62,2.82,0]],.05,[.4,.28,.18],3).cyl(.11,.09,.04,[.3,.29,.28],1,H(.62,2.34,0)).cyl(.03,.13,.1,[.3,.29,.28],1,H(.62,2.68,0)).ball(.07,[1,.62,.24],2,H(.62,2.48,0,0,0,0,[1,1.5,1]));let c=l.build(),h=[[-182,600],[-150,622],[-198,662],[-160,668],[-212,632],[-215,590],[-112,588],[-78,634],[-44,646],[-300,502],[-420,384],[-575,214],[-618,200],[296,212],[288,236],[448,210],[466,232],[-104,-132],[-80,-168],[-536,-430],[-572,-420],[112,-690],[130,-690],[-428,352],[-470,352],[-540,360],[150,-668],[-96,650]],d=new ri;for(let v in c.attributes)d.setAttribute(v,c.attributes[v]);d.index=c.index;let u=[],f=[];h.forEach(([v,g],m)=>{let x=re(v,g),_=m*2.1;u.push(v,x,g,1),f.push(Math.cos(_),Math.sin(_),0,0);let y=v+.62*Math.cos(_),b=g-.62*Math.sin(_);ti.push({x:y,y:x+2.45,z:b,r:11,c:[2.6,1.3,.45]}),vt(v,g,.16,x-1,x+2.6)}),d.setAttribute("aI",new gn(new Float32Array(u),4)),d.setAttribute("aJ2",new gn(new Float32Array(f),4)),d.instanceCount=h.length;let p=new ot(d,oa({inst:1}));p.frustumCulled=!1,$e.add(p)}{let l=Sr.length*(ue.hdr?10:6),c=new Float32Array(l*3),h=new Float32Array(l);for(let f=0;f<l;f++){let p=Sr[f%Sr.length];c.set([p.x,p.y,p.z],f*3),h[f]=f/l*7.3%1}let d=new wt;d.setAttribute("position",new Ft(c,3)),d.setAttribute("aS",new Ft(h,1));let u=new Kr(d,sn("in vec3 position;in float aS;out float vA;out vec4 vHz;out vec3 vC;void main(){float t=fract(aS+uT*.05);vec3 q=position+vec3(t*5.+sin(t*7.+aS*9.)*.5,t*11.,t*1.8);vA=smoothstep(0.,.12,t)*(1.-t)*.34;vHz=haze(q);vC=amb(vec3(0,1,0))*.55+uSunC*.12;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=min((.9+t*4.2)*projectionMatrix[1][1]*420./max(-v.z,.5),180.);}","in float vA;in vec4 vHz;in vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=vA*smoothstep(1.,.1,d);OUT(mix(vC,vHz.rgb,vHz.a));oC.a=a;}",{tr:1}));u.frustumCulled=!1,u.renderOrder=7,$e.add(u)}}var Ac=[];function Rm(n,e,t){Ac.length=0;for(let i of ti){let s=(i.x-n.x)**2+(i.z-n.z)**2;s<7e3&&Ac.push([s,i])}if(t)for(let i of t)Ac.push([(i.x-n.x)**2+(i.z-n.z)**2-(i.pri||0),i]);Ac.sort((i,s)=>i[0]-s[0]);for(let i=0;i<4;i++){let s=Ac[i]?.[1],r=we.uLamp.value[i],a=we.uLampC.value[i];if(!s){r.set(0,-999,0,.01),a.set(0,0,0);continue}r.set(s.x,s.y,s.z,s.r);let o=(s.flick?.8+.2*Math.sin(we.uT.value*13+s.x)*Math.sin(we.uT.value*7.7):1)*(s.k??1)*Te(.55,1,e);a.set(s.c[0]*o,s.c[1]*o,s.c[2]*o)}}function Cm(n,e,t){for(let[i,s,r]of Ov){let a=Math.hypot(r.center.x-n.x,r.center.z-n.z)-r.radius;i.visible=Lf&&a<ue.far,s.visible=Lf&&a<ue.sR}Tr&&(Tr.uGl.value=Te(.35,1.25,t))}var Ge,nr,Uf,il,Vv,Wv,qv,Of=!0,bi="cold",l3=0,hi=0,nl=0,Im=0,Pm=0,km=n=>440*2**((n-69)/12),Nf,c3={cold:[0,2,3,7,8],home:[0,2,4,7,9],road:[0,2,3,5,7,9,10],lake:[0,2,5,7,9],battle:[0,1,3,5,7,8],thaw:[0,2,4,6,7,9,11],camp:[0,2,4,7,9]},h3={cold:50,home:50,road:50,lake:48,battle:45,thaw:50,camp:53},u3={cold:[0,-2,-4,-5],home:[0,5,3,7],road:[0,-2,3,5],lake:[0,3,-2,5],battle:[0,1,0,-2],thaw:[0,7,5,9],camp:[0,5,-3,7]},zm=n=>{Ge&&(n?Ge.suspend():Ge.resume())},Xv=()=>{Ge&&Ge.state!=="running"&&Ge.resume()};function Er(){if(Ge){Ge.resume();return}try{Ge=new(window.AudioContext||window.webkitAudioContext)}catch{return}nr=Ge.createGain(),nr.gain.value=Of?.85:0;let n=Ge.createDynamicsCompressor();n.threshold.value=-16,nr.connect(n).connect(Ge.destination),Uf=Ge.createGain(),Uf.gain.value=.75,Uf.connect(nr),il=Ge.createConvolver();let e=Ge.sampleRate*3.4|0,t=Ge.createBuffer(2,e,Ge.sampleRate);for(let a=0;a<2;a++){let o=t.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*(.55-.4*c/e),o[c]=l*(1-c/e)**2.4}il.buffer=t;let i=Ge.createGain();i.gain.value=.9,il.connect(i).connect(nr),Nf=Ge.createBuffer(1,Ge.sampleRate*4,Ge.sampleRate);let s=Nf.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;let r=(a,o,l)=>{let c=Ge.createBufferSource();c.buffer=Nf,c.loop=!0;let h=Ge.createBiquadFilter();h.type="bandpass",h.frequency.value=a,h.Q.value=o;let d=Ge.createGain();return d.gain.value=l,c.connect(h).connect(d).connect(nr),c.start(),[d,h]};[Vv,Wv]=r(320,.5,.03),[qv]=r(1500,.6,0),hi=Ge.currentTime+.3}var Bf=n=>{Of=n,nr&&nr.gain.setTargetAtTime(n?.85:0,Ge.currentTime,.1)},Ic=(n,e=.35)=>{if(n.connect(Uf),e){let t=Ge.createGain();t.gain.value=e,n.connect(t).connect(il)}};function Df(n,e,t,i,s=900){let r=Ge.createGain(),a=Ge.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(s*.5,e),a.frequency.linearRampToValueAtTime(s,e+t*.45),a.frequency.linearRampToValueAtTime(s*.5,e+t);for(let o of[-7,0,6]){let l=Ge.createOscillator();l.type="sawtooth",l.frequency.value=km(n),l.detune.value=o;let c=Ge.createOscillator(),h=Ge.createGain();c.frequency.value=4.6+o*.05,h.gain.value=5,c.connect(h).connect(l.detune),c.start(e),c.stop(e+t),l.connect(a),l.start(e),l.stop(e+t+.05)}a.connect(r),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(i,e+t*.35),r.gain.setValueAtTime(i,e+t*.65),r.gain.linearRampToValueAtTime(0,e+t),Ic(r,.6)}function Lm(n,e,t){let i=Ge.createGain();for(let[s,r]of[[1,1],[2,.4],[3,.16],[4.02,.07]]){let a=Ge.createOscillator(),o=Ge.createGain();a.frequency.value=km(n)*s,o.gain.setValueAtTime(r,e),o.gain.exponentialRampToValueAtTime(.001,e+1.9/s),a.connect(o).connect(i),a.start(e),a.stop(e+2)}i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(t,e+.006),Ic(i,.5)}function Ff(n,e,t,i){let s=Ge.createGain(),r=Ge.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(260,e),r.frequency.linearRampToValueAtTime(1150,e+.18),r.frequency.linearRampToValueAtTime(700,e+t);for(let[a,o,l]of[["sawtooth",1,.55],["triangle",1.002,.7],["sine",2,.2]]){let c=Ge.createOscillator(),h=Ge.createGain();c.type=a,c.frequency.value=km(n)*o,h.gain.value=l,c.connect(h).connect(r),c.start(e),c.stop(e+t+.1)}r.connect(s),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(i,e+.12),s.gain.setValueAtTime(i*.85,e+t*.7),s.gain.linearRampToValueAtTime(0,e+t),Ic(s,.8)}function Gv(n,e,t,i=.5){let s=Ge.createOscillator(),r=Ge.createGain();s.frequency.setValueAtTime(e*2.1,n),s.frequency.exponentialRampToValueAtTime(e,n+.07),r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+i),s.connect(r),Ic(r,.35),s.start(n),s.stop(n+i),cn(n,.05,420,1,t*.35)}function cn(n,e,t,i,s,r,a="bandpass",o=0){let l=Ge.createBufferSource();l.buffer=Nf;let c=Ge.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(t,n),r&&c.frequency.exponentialRampToValueAtTime(r,n+e),c.Q.value=i;let h=Ge.createGain();if(h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(s,n+Math.min(.012,e*.2)),h.gain.exponentialRampToValueAtTime(5e-4,n+e),l.connect(c).connect(h),h.connect(nr),o){let d=Ge.createGain();d.gain.value=o,h.connect(d).connect(il)}l.start(n,Math.random()*3),l.stop(n+e+.02)}function Yv(n,e){if(bi=n,Pm=e.birds||0,!Ge)return;let t=Ge.currentTime;Vv.gain.setTargetAtTime(e.wind,t,1.2),Wv.frequency.setTargetAtTime(220+e.wind*3500,t,1),qv.gain.setTargetAtTime(e.water,t,.6),l3=e.level||0}var f3=[[0,4,3,2,1,3,4,null],[4,5,7,5,4,2,null,1],[2,3,4,7,5,4,2,0],[0,2,4,null,3,1,0,null]];function Zv(){if(!(!Ge||!Of||Ge.state!=="running"))for(;hi<Ge.currentTime+.4;){let n=c3[bi],e=h3[bi],t=(a,o=0)=>{let l=(a%n.length+n.length)%n.length;return e+12*(o+Math.floor(a/n.length))+n[l]},i=bi==="battle"?.21:bi==="camp"?.36:.42,s=Im%16,r=u3[bi][nl%4];if(s===0){let a=i*16.5,o=bi==="battle";Df(e+r-12,hi,a,o?.055:.042,o?900:620),Df(e+r-5,hi,a,.026,800),Df(e+r+(n.includes(4)?4:3),hi,a,.02,o?1500:1e3)}if(bi==="battle")[0,3,6,8,11,14].includes(s)&&Gv(hi,s===0||s===8?52:68,s===0?.5:.26),s%2===0&&Df(e+r+(s%4?0:12)-12,hi,i*1.7,.05,1700),nl%4===3&&s===8&&Ff(t(4,0)+r,hi,i*7,.06);else{let a=f3[nl%4];if(s%2===0){let o=a[s/2];o!=null&&Math.random()<(bi==="thaw"||bi==="home"?.92:.62)&&Lm(t(o,1),hi,bi==="cold"?.035:.055)}s%4===2&&Math.random()<.35&&Lm(t(Math.random()*5|0,2),hi,.02),nl%8>=4&&s===0&&Ff(t(a[0]??0,0)+0,hi,i*7,bi==="thaw"?.055:.035),nl%8>=4&&s===8&&Ff(t(a[4]??2,0),hi,i*7,bi==="thaw"?.05:.03),bi==="thaw"&&s%8===0&&Gv(hi,48,.18,.9)}if(Pm>0&&Math.random()<Pm*.05){let a=2300+Math.random()*1900;for(let o=0;o<2+Math.random()*4;o++){let l=Ge.createOscillator(),c=Ge.createGain(),h=hi+o*.12;l.frequency.setValueAtTime(a,h),l.frequency.exponentialRampToValueAtTime(a*1.35,h+.05),l.frequency.exponentialRampToValueAtTime(a*.9,h+.1),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.01,h+.02),c.gain.linearRampToValueAtTime(0,h+.1),l.connect(c),Ic(c,.6),l.start(h),l.stop(h+.12)}}Im++,Im%16===0&&nl++,hi+=i}}var en=(n,e,t,i,s="sine",r)=>{let a=Ge.createOscillator(),o=Ge.createGain();a.type=s,a.frequency.setValueAtTime(n,e),r&&a.frequency.exponentialRampToValueAtTime(r,e+t),o.gain.setValueAtTime(i,e),o.gain.exponentialRampToValueAtTime(5e-4,e+t),a.connect(o),o.connect(nr);let l=Ge.createGain();l.gain.value=.3,o.connect(l).connect(il),a.start(e),a.stop(e+t+.02)};function le(n,e=1){if(!Ge||!Of||e<.03)return;let t=Ge.currentTime+.005,i=.9+Math.random()*.2;({swing(){cn(t,.2,900*i,1.2,.16*e,2600)},heavy(){cn(t,.34,420*i,1,.24*e,1700)},hit(){cn(t,.13,300*i,.8,.55*e,120,"lowpass"),cn(t,.07,2400*i,1,.16*e),en(95*i,t,.16,.34*e,"sine",55)},clang(){for(let s of[1870,2790,4130,5320])en(s*i,t,.5,.06*e,"triangle");cn(t,.06,5200,.7,.22*e)},parry(){for(let s of[1320,1980,2970,3960])en(s,t,1.1,.09*e,"triangle");cn(t,.09,6500,.7,.3*e)},hurt(){cn(t,.18,240,.7,.55*e,90,"lowpass"),en(140,t,.2,.2*e,"triangle",70)},roll(){cn(t,.32,500,.6,.13*e,240)},step(){cn(t,.075,(e>1?1500:620)*i,.7,.055)},snow(){cn(t,.11,2100*i,.9,.05),cn(t+.03,.07,3200*i,1.2,.03)},hoof(){cn(t,.07,260*i,1,.2*e),en(105*i,t,.07,.13*e)},bow(){cn(t,.09,1500,2,.18*e,500),en(210,t,.16,.12*e,"triangle",120)},arrow(){cn(t,.12,3200,3,.1*e,1500)},ice(){for(let s=0;s<7;s++)en(1800+Math.random()*3600,t+s*.024,.3,.045*e,"triangle");cn(t,.3,4500,.6,.22*e,1200)},growl(){en(78*i,t,.6,.16*e,"sawtooth",52),cn(t,.55,260,1.5,.18*e,150)},roar(){en(62*i,t,1.3,.3*e,"sawtooth",38),cn(t,1.25,320,.8,.42*e,120,"bandpass",.5)},howl(){en(300,t,.5,.1*e,"triangle",520),en(520,t+.45,1.2,.1*e,"triangle",410)},boom(){en(46,t,2.2,.75*e,"sine",26),cn(t,1.7,160,.6,.7*e,50,"lowpass",.8);for(let s of[523,784,1046,1568])en(s,t+.05,3,.05*e,"triangle")},chain(){for(let s=0;s<9;s++)cn(t+s*.05,.09,2600+Math.random()*1600,3,.2*e);en(220,t,1.2,.2*e,"triangle",180)},bell(){for(let[s,r]of[[196,.32],[392,.18],[466,.14],[588,.12],[784,.08],[1175,.05]])en(s,t,5,r*e,"sine")},drink(){for(let s=0;s<3;s++)en(360+s*60,t+s*.14,.12,.07*e,"sine",260)},pick(){en(660,t,.18,.08*e,"triangle"),en(990,t+.07,.3,.07*e,"triangle")},quest(){[62,69,74].forEach((s,r)=>Ff(s,t+r*.16,1.5,.06))},ui(){en(880,t,.06,.03)},level(){[62,66,69,74,78].forEach((s,r)=>Lm(s+12,t+r*.09,.09))},whistle(){en(1250,t,.22,.07,"sine",1900),en(1900,t+.24,.4,.07,"sine",1350)},fire(){cn(t,.5,700,.5,.24*e,180)},talk(){en(190+Math.random()*60,t,.04,.012,"triangle")},cackle(){let s=430+Math.random()*180;for(let r=0;r<4+Math.random()*3;r++)en(s*(1.25-.07*r),t+r*.075,.075,.075*e,"sawtooth",s*(.92-.06*r))},choir(){for(let s of[220,261.6,329.6,392])en(s*(1+Math.random()*.004),t+Math.random()*.1,3.2,.055*e,"triangle",s*.985)},knock(){for(let s of[0,.22,.44])cn(t+s,.07,420,1.5,.35*e,200,"lowpass"),en(150,t+s,.08,.2*e)},fall(){cn(t,.35,200,.6,.4*e,70,"lowpass")}}[n]||(()=>{}))()}var Om={};ho(Om,{Picture:()=>kc,RES:()=>Lc,fxTick:()=>Fm,initFx:()=>Nm,puff:()=>St,ring:()=>Ar});var Za=(n,e,t)=>new z(n,e,t),Ya,Dm=[],Cs,Jv=0,sl,Hf,Um=[];function Nm(n){Ya=ue.hdr?700:320;let e=new Float32Array(Ya*3),t=new Float32Array(Ya*4),i=new Float32Array(Ya*2);for(let u=0;u<Ya;u++)Dm.push({l:0,p:Za(0,-999,0),v:Za(0,0,0),g:0,s:.1,m:1,c:[1,1,1],a:1,d:1,e:0,k:0}),e[u*3+1]=-999;Cs=new wt,Cs.setAttribute("position",new Ft(e,3).setUsage(Fi)),Cs.setAttribute("aC",new Ft(t,4).setUsage(Fi)),Cs.setAttribute("aS",new Ft(i,2).setUsage(Fi));let s="projectionMatrix[1][1]*uRes*.5/max(-v.z,.2)",r=new Kr(Cs,sn(`in vec3 position;in vec4 aC;in vec2 aS;out vec4 vC;out float vE;uniform float uRes;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(aS.x*2.*${s},260.);vE=aS.y;vec3 l=mix(amb(vec3(0,1,0))*.9+uSunC*.3+lamps(position,vec3(0,1,0)),vec3(1.),aS.y);vC=vec4(aC.rgb*l,aC.a);}`,"in vec4 vC;in float vE;void main(){float d=length(gl_PointCoord-.5)*2.;float a=vC.a*(vE>.5?pow(max(1.-d,0.),1.5):smoothstep(1.,.15,d));if(a<.004)discard;OUT(vC.rgb);oC.a=a;}",{tr:1,u:{uRes:Lc}}));r.frustumCulled=!1,r.renderOrder=8,$e.add(r);let a=ue.hdr?2600:900,o=new Float32Array(a*4),l=Math.random;for(let u=0;u<a;u++)o.set([l()*34,l()*16,l()*34,l()],u*4);let c=new wt;c.setAttribute("position",new Ft(o,4)),sl=new Kr(c,sn(`in vec4 position;uniform float uRes,uAm;out vec4 vC;void main(){float s=position.w;vec3 q=position.xyz;float W=uAm;q.y=mod(q.y-uT*mix(.35,1.5+s,W),16.);q.x+=uT*mix(.35,1.9,W)+sin(uT*.8+s*40.)*.7;q.z+=uT*mix(.1,.8,W)+cos(uT*.6+s*30.)*.7;vec3 c=cameraPosition;q.xz=q.xz+floor((c.xz-q.xz)/34.+.5)*34.;q.y+=floor((c.y-5.-q.y)/16.+.5)*16.;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(mix(.018,.028,W)*(.6+s)*2.*${s},1.,9.);float vis=mix(step(.72,s),1.,smoothstep(.2,.6,W));vec3 a=amb(vec3(0,1,0))*.75+uSunC*.22;vec3 th=s>.86?vec3(.95,.55,.12):vec3(1.,.96,.8);vC=vec4(mix(th*a*1.3,a,smoothstep(.2,.5,W)),vis*mix(.45,.8,W)*smoothstep(17.,9.,length(q-c)));}`,"in vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;OUT(vC.rgb);oC.a=vC.a*smoothstep(1.,.2,d);}",{tr:1,u:{uRes:Lc,uAm:{value:1}}})),sl.frustumCulled=!1,sl.renderOrder=9,$e.add(sl);let h=new ri;h.setAttribute("position",new qe([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),h.setIndex([0,1,2,0,2,3]);let d=[];for(let u of n)d.push(u[0],u[1],u[2],u[3]||1);h.setAttribute("aI",new gn(new Float32Array(d),4)),h.instanceCount=n.length,Hf=new ot(h,sn("in vec3 position;in vec4 aI;out vec2 v;out float s;void main(){vec3 t=normalize(vec3(cameraPosition.x-aI.x,0.,cameraPosition.z-aI.z));vec3 r=vec3(t.z,0.,-t.x);v=vec2(position.x*2.,position.y);s=aI.x*.37;gl_Position=projectionMatrix*viewMatrix*vec4(aI.xyz+(r*position.x*1.25+vec3(0.,position.y*1.7,0.)+t*.1)*aI.w,1.);}","in vec2 v;in float s;void main(){float t=uT*1.9+s;float n=vn(vec2(v.x*2.6+s,v.y*3.2-t*1.7))*.6+vn(vec2(v.x*6.,v.y*7.-t*2.9))*.4;float w=(1.-v.y)*.62+.04;float f=smoothstep(w,w*.25,abs(v.x+(n-.5)*.55*v.y))*smoothstep(1.,.25,v.y+(1.-n)*.45)*smoothstep(0.,.06,v.y);vec3 c=mix(vec3(1.9,.42,.06),vec3(3.2,1.9,.62),f*f)*f;OUT(c*1.4);oC.a=f;}",{tr:1,add:1,side:Gt})),Hf.frustumCulled=!1,Hf.renderOrder=8,$e.add(Hf);for(let u=0;u<4;u++){let f=new Kl(.86,1,56,1).rotateX(-Math.PI/2),p={uK:{value:Za(0,0,0)},uC:{value:Za(1,1,1)}},v=new ot(f,sn("in vec3 position;out float vA;uniform vec3 uK;void main(){vec4 w=modelMatrix*vec4(position,1.);w.y=max(w.y,hAt(w.xz)+.18);vA=length(position.xz);gl_Position=projectionMatrix*viewMatrix*w;}","in float vA;uniform vec3 uK,uC;void main(){OUT(uC*uK.x*2.);oC.a=uK.x*smoothstep(.86,.98,vA);}",{tr:1,add:1,u:p,side:Gt}));v.visible=!1,v.frustumCulled=!1,v.renderOrder=8,$e.add(v),Um.push({m:v,u:p,t:0,d:1,R:1})}}var Lc={value:800};function St(n,e,t={}){for(let i=0;i<e;i++){let s=Dm[Jv=(Jv+1)%Ya],r=()=>Math.random()*2-1,a=t.spread??.3,o=t.v??1.5;s.p.set(n.x+r()*a,n.y+r()*a*(t.flat?.2:1),n.z+r()*a),s.v.set(r()*o+(t.dx||0),r()*o*.6+(t.up??1),r()*o+(t.dz||0)),s.g=t.g??3,s.s=(t.size??.08)*(.6+Math.random()*.8),s.l=s.d=(t.life??.8)*(.6+Math.random()*.7),s.c=t.c||[1,1,1],s.a=t.a??.8,s.e=t.glow?1:0,s.k=t.grow??0}}function Ar(n,e,t=.7,i=[1,1,1]){let s=Um.sort((r,a)=>r.t-a.t)[0];s.m.visible=!0,s.m.position.copy(n),s.t=s.d=t,s.R=e,s.u.uC.value.set(...i)}function Fm(n,e){let t=Cs.attributes.position.array,i=Cs.attributes.aC.array,s=Cs.attributes.aS.array;for(let a=0;a<Ya;a++){let o=Dm[a];if(o.l>0){o.l-=n,o.v.y-=o.g*n,o.p.addScaledVector(o.v,n),o.v.multiplyScalar(1-n*1.2);let l=Math.max(o.l/o.d,0);t[a*3]=o.p.x,t[a*3+1]=o.p.y,t[a*3+2]=o.p.z,i[a*4]=o.c[0],i[a*4+1]=o.c[1],i[a*4+2]=o.c[2],i[a*4+3]=o.a*Math.min(1,l*2),s[a*2]=o.s*(1+o.k*(1-l)),s[a*2+1]=o.e,o.l<=0&&(t[a*3+1]=-999)}}Cs.attributes.position.needsUpdate=Cs.attributes.aC.needsUpdate=Cs.attributes.aS.needsUpdate=!0;let r=Qi(e.x,e.z);sl.material.uniforms.uAm.value+=(ze((r-.12)*1.8)-sl.material.uniforms.uAm.value)*Math.min(1,n*.8);for(let a of Um)if(a.t>0){a.t-=n;let o=1-Math.max(a.t,0)/a.d,l=a.R*(1-(1-o)**2);a.m.scale.set(l,1,l),a.m.updateMatrixWorld(),a.u.uK.value.x=1-o,a.t<=0&&(a.m.visible=!1)}}var Kv=Ni,kc=class{constructor(e,t){if(this.rd=e,this.on=!!t.hdr,this.focus=0,this.lens=0,!this.on)return;this.t=t;let i=(c=Kv,h=!1,d=0)=>new mn(4,4,{type:c,depthBuffer:h,samples:d});this.rt=i(Kv,!0,t.msaa),this.b=[0,1,2,3,4].map(()=>i()),this.ao=[i(Yt),i(Yt)],this.sh=[i(),i()],this.df=[i(),i()],this.ld=i(Yt),this.cam=new Vs(-1,1,1,-1,0,1),this.sc=new bs,this.q=new ot(new Ts(2,2)),this.q.frustumCulled=!1,this.sc.add(this.q);let s=()=>({value:new Pe}),r=(c=0)=>({value:c}),a="precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",o=(c,h={},d)=>{let u=new Es({glslVersion:Xs,vertexShader:a,fragmentShader:`precision highp float;precision highp sampler2D;in vec2 v;out vec4 o;uniform sampler2D a,b;uniform vec2 px;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`+c,uniforms:{a:{value:null},b:{value:null},px:s(),...h},depthTest:!1,depthWrite:!1});return d&&(u.blending=ec,u.transparent=!0),u};this.down=o("uniform float k;void main(){vec3 c=texture(a,v).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(a,v+d*px).rgb,vec3(30.));}c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.6,l);}o=vec4(c,1.);}",{k:r()}),this.add=o("void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(a,v+d*px).rgb*.25;}o=vec4(c*.85,1.);}",{},!0),this.aoM=o(`uniform vec2 tf;uniform float asp;float D(vec2 u){return textureLod(a,u,0.).a-2.;}vec3 P(vec2 u){float z=D(u);return vec3((u*2.-1.)*tf*z,z);}
void main(){float z=D(v);if(z<.25||z>95.){o=vec4(1.);return;}vec3 p=vec3((v*2.-1.)*tf*z,z);vec2 e=px*1.5;vec3 l=p-P(v-vec2(e.x,0.)),r=P(v+vec2(e.x,0.))-p,d=p-P(v-vec2(0.,e.y)),u=P(v+vec2(0.,e.y))-p;vec3 dx=abs(l.z)<abs(r.z)?l:r,dy=abs(d.z)<abs(u.z)?d:u;vec3 n=normalize(cross(dy,dx));if(n.z>0.)n=-n;
 float R=clamp(z*.13,.32,2.1),sr=min(R/(2.*z*tf.y),.20),R2=R*R,ph=ign(gl_FragCoord.xy)*6.28319,s=0.;const float N=11.;for(float i=0.;i<N;i++){float k=(i+.35)/N,an=ph+i*2.39996;vec2 q=v+vec2(cos(an)*asp,sin(an))*sr*k;float zz=D(q);if(zz<.25)continue;vec3 w=vec3((q*2.-1.)*tf*zz,zz)-p;float dd=dot(w,w),f=max(R2-dd,0.);s+=f*f*f*max(dot(w,n)-.012*z-.012,0.)/(dd+.012*R2);}
 float ao=clamp(1.-s*5.2/(R2*R2*R*N)*1.05,0.,1.);o=vec4(mix(ao,1.,smoothstep(55.,95.,z)),0.,0.,1.);}`,{tf:s(),asp:r(1)}),this.aoB=o("uniform vec2 p2;void main(){float z=texture(b,v).a,s=0.,w=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 q=v+vec2(float(i),float(j))*p2*1.34;float zz=texture(b,q).a,k=1./(.02+abs(zz-z)/max(z,.5));s+=texture(a,q).r*k;w+=k;}o=vec4(s/w);}",{p2:s()}),this.shA=o("uniform vec2 su;uniform float asp;void main(){vec4 c=texture(a,v);float s=smoothstep(2600.,5200.,c.a);vec2 d=(v-su)/vec2(asp,1.);o=vec4(min(c.rgb,vec3(9.))*s*smoothstep(.95,.0,length(d)),1.);}",{su:s(),asp:r(1)}),this.shB=o("uniform vec2 su;uniform float st;void main(){vec2 d=(su-v)*st;float j=ign(gl_FragCoord.xy);vec3 c=vec3(0);for(int i=0;i<10;i++)c+=texture(a,v+d*(float(i)+j)/10.).rgb*(1.-float(i)*.045);o=vec4(c/8.,1.);}",{su:s(),st:r(1)});let l=`uniform float fo,le;float coc(float z){float d=z-fo;return clamp((d<0.?-max(-d-.50-.16*fo,0.)*1.9:max(d-.34-.12*fo,0.)*1.55)/max(z,.1)*le,-1.,1.);}
`;this.fu=r(2),this.lu=r(),this.dfA=o(l+"void main(){vec4 t[4];float z=0.;for(int i=0;i<4;i++){t[i]=texture(a,v+(vec2(float(i&1),float(i>>1))-.5)*px);z=max(z,t[i].a-2.);}if(z<.3)z=60.;vec3 c=vec3(0);float w=0.;for(int i=0;i<4;i++){float k=(t[i].a-2.>z*.7?1.:.02)/(1.+max(t[i].r,max(t[i].g,t[i].b))*.6);c+=t[i].rgb*k;w+=k;}o=vec4(c/w,coc(z));}",{fo:this.fu,le:this.lu}),this.dfB=o("void main(){vec4 m=texture(a,v);vec3 c=m.rgb;float w=1.,nr=0.;const float N=38.;for(float i=0.;i<N;i++){float r=sqrt((i+.5)/N),an=i*2.39996;vec4 t=texture(a,v+vec2(cos(an),sin(an))*r*px*13.);float k=t.a>0.?smoothstep(r-.12,r+.12,min(t.a,max(m.a,0.)+.35)):smoothstep(r-.12,r+.12,-t.a);c+=t.rgb*k;w+=k;if(t.a<0.)nr+=k;}float q=max(clamp(nr/N*2.6,0.,1.),-m.a);o=vec4(c/w,q>.03?-q:max(m.a,0.));}"),this.dfC=o("void main(){vec4 m=texture(a,v);float g=abs(m.a);vec3 c=m.rgb*(g+.02);float w=g+.02;for(int i=0;i<12;i++){float an=float(i)*.5236+.3,r=(i&1)==0?4.3:2.2;vec4 t=texture(a,v+vec2(cos(an),sin(an))*r*g*px);float k=abs(t.a)+.02;c+=t.rgb*k;w+=k;}o=vec4(c/w,m.a);}"),this.fin=o(l+`uniform sampler2D cS,cA,cD;uniform float e,t,hurt,sk;uniform vec3 g,sc;vec3 tone(vec3 c){c*=e;c=c*g;vec3 x=max(c-.004,0.);c=(x*(6.2*x+.5))/(x*(6.2*x+1.7)+.06);float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,1.14);}
void main(){vec4 m=texture(a,v);vec3 c=m.rgb;float ao=texture(cA,v).r;c*=mix(vec3(1.),pow(vec3(max(ao,.02)),vec3(.92,1.,1.06)),.86);if(le>.01){vec4 d=texture(cD,v);float nf=fo*1.12+.34,z=m.a-2.,zm=z,q=z>.3&&z<nf?1.:0.;for(int i=0;i<4;i++){vec2 w=vec2(i<2?float(i)*2.-1.:0.,i<2?0.:float(i)*2.-5.);float y=texture(a,v+w*px).a-2.;zm=max(zm,y);if(y>.3&&y<nf*1.15)q+=1.;}if(z<.3||(q<2.&&z<nf))z=zm;float fr=q>1.5?clamp((z-nf)/max(zm-nf,.01),0.,1.)*smoothstep(.03,.22,coc(zm)):smoothstep(.03,.22,coc(z));c=mix(c,d.rgb,max(fr,-min(d.a,0.)));}c+=texture(b,v).rgb*.085+texture(cS,v).rgb*sc*sk;c=tone(c);c=mix(c,c*c*(3.-2.*c),.16);vec2 q=v-.5;float vg=smoothstep(.30,.95,length(q));c*=1.-vg*.42;c=mix(c,vec3(.45,.04,.03),vg*hurt*.7);c+=(ign(gl_FragCoord.xy+t)-.5)/255.;o=vec4(c,1.);}`,{e:we.uExp,g:we.uGrade,t:r(),hurt:r(),sk:r(),fo:this.fu,le:this.lu,sc:{value:Za(1,1,1)},cS:r(null),cA:r(null),cD:r(null)}),this.big=o(`uniform float t,sp;void main(){vec2 s=1./px,p=v*s,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w4=w1+w2,m=(c+w2/w4)*px,l=(c-1.)*px,h=(c+2.)*px;
 vec3 r=texture(a,vec2(m.x,l.y)).rgb*w4.x*w0.y+texture(a,vec2(l.x,m.y)).rgb*w0.x*w4.y+texture(a,m).rgb*w4.x*w4.y+texture(a,vec2(h.x,m.y)).rgb*w3.x*w4.y+texture(a,vec2(m.x,h.y)).rgb*w4.x*w3.y;r/=w4.x*w0.y+w0.x*w4.y+w4.x*w4.y+w3.x*w4.y+w4.x*w3.y;
 vec3 A=texture(a,v+vec2(px.x,0.)).rgb,B=texture(a,v-vec2(px.x,0.)).rgb,C=texture(a,v+vec2(0.,px.y)).rgb,D=texture(a,v-vec2(0.,px.y)).rgb;vec3 mn=min(min(A,B),min(C,D)),mx=max(max(A,B),max(C,D));vec3 q=r+(r-(A+B+C+D)*.25)*sp;q=clamp(q,min(mn,r),max(mx,r));q+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5)-.5)*.011;o=vec4(q,1.);}`,{t:r(),sp:r(.55)})}size(e,t){if(!this.on)return;let i=(s,r)=>s.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r)));i(this.rt,1),i(this.ld,1),this.b.forEach((s,r)=>i(s,2<<r)),this.ao.forEach(s=>i(s,2)),this.sh.forEach(s=>i(s,4)),this.df.forEach(s=>i(s,2)),this.w=e,this.h=t}pass(e,t){this.q.material=e,this.rd.setRenderTarget(t),this.rd.render(this.sc,this.cam)}render(e,t,i){let s=this.rd;if(!this.on){s.setRenderTarget(null),s.render(e,t);return}s.setRenderTarget(this.rt),s.render(e,t),this.tris=s.info.render.triangles,this.calls=s.info.render.calls;let r=this.rt.texture,a=1/this.rt.width,o=1/this.rt.height,l=this.fin.uniforms;{let f=this.aoM.uniforms,p=Math.tan(t.fov*Math.PI/360);f.a.value=r,f.px.value.set(a*2,o*2),f.tf.value.set(p*t.aspect,p),f.asp.value=1/t.aspect,this.pass(this.aoM,this.ao[0]);let v=this.aoB.uniforms;v.a.value=this.ao[0].texture,v.b.value=r,v.p2.value.set(a*2,o*2),this.pass(this.aoB,this.ao[1]),l.cA.value=this.ao[1].texture}let c=this.down.uniforms,h=this.add.uniforms,d=this.rt;this.b.forEach((f,p)=>{c.a.value=d.texture,c.px.value.set(1/d.width,1/d.height),c.k.value=p?0:1.6/Math.max(we.uExp.value,.1),this.pass(this.down,f),d=f});for(let f=this.b.length-2;f>=0;f--)h.a.value=this.b[f+1].texture,h.px.value.set(1/this.b[f+1].width,1/this.b[f+1].height),s.autoClear=!1,this.pass(this.add,this.b[f]),s.autoClear=!0;{let f=d3.copy(we.uSun.value).multiplyScalar(1e3).add(t.position).project(t),p=p3.set(0,0,-1).transformDirection(t.matrixWorld).dot(we.uSun.value),v=p>.05?Math.min(1,(p-.05)*2.2)*Math.max(0,1-Math.max(0,Math.max(Math.abs(f.x),Math.abs(f.y))-1)*.9):0;if(l.sk.value=v*this.beam(we.uSun.value.y),l.sk.value>.004){let g=this.shA.uniforms,m=this.shB.uniforms;g.a.value=r,g.su.value.set(f.x*.5+.5,f.y*.5+.5),g.asp.value=1/t.aspect,this.pass(this.shA,this.sh[0]),m.su.value.copy(g.su.value),m.a.value=this.sh[0].texture,m.st.value=.62,this.pass(this.shB,this.sh[1]),m.a.value=this.sh[1].texture,m.st.value=.16,this.pass(this.shB,this.sh[0]);let x=we.uSunC.value,_=Math.max(x.x,x.y,x.z,.001);l.sc.value.set(x.x/_,x.y/_,x.z/_)}l.cS.value=this.sh[0].texture}if(this.lu.value=this.lens,this.fu.value=this.focus,l.px.value.set(a,o),this.lens>.01){let f=this.dfA.uniforms,p=this.dfB.uniforms;f.a.value=r,f.px.value.set(a,o),this.pass(this.dfA,this.df[0]),p.a.value=this.df[0].texture,p.px.value.set(1/this.df[0].width*this.h/900,1/this.df[0].height*this.h/900),this.pass(this.dfB,this.df[1]);let v=this.dfC.uniforms;v.a.value=this.df[1].texture,v.px.value.copy(p.px.value),this.pass(this.dfC,this.df[0])}l.cD.value=this.df[0].texture,l.a.value=r,l.b.value=this.b[0].texture,l.t.value=we.uT.value*60%97,l.hurt.value=i,this.pass(this.fin,this.ld);let u=this.big.uniforms;u.a.value=this.ld.texture,u.px.value.set(a,o),u.t.value=we.uT.value*60%997,this.pass(this.big,null)}beam(e){return Te(.55,.22,jt(.12,.5,e))*(1-we.uNight.value*.8)}},d3=Za(0,0,0),p3=Za(0,0,0);var $v=["Every year, when the snow had said all it had to say, a white stag came down out of the north with spring caught in its antlers.","Nine years ago it did not come.","The gamekeeper of Thornwick took his bow and went to find out why. He left a child of eleven, a sword too heavy to lift, and a promise about supper."],zc={osric0:[["Osric","{R}. You are up before the frost. That takes some doing, these days."],["Osric","I counted the grain again last night. I had hoped it would come out differently if I was polite to it."],["Rook","How long?"],["Osric","Not another winter. This is the ninth, and it has forgotten how to end."],["Osric","Your father went north to find the stag. I told him to wait for better weather. I have had nine years to think about that advice."],["Osric","His sword is still in the block by the well. Nobody has had the heart to move it. I think it has been waiting for your arms to grow."]],osric1:[["Osric","The block by the well. It will come out. It always did like your family."]],osric2:[["Osric","Go on. We will keep a light in every window. It is all we have plenty of."]],osric3:[["Osric","I saw a green shoot this morning. I apologised to it for shouting."]],osric4:[["Osric","Spring! And I had just got used to complaining. I shall have to start again from nothing."]],wolves:[["Ilse","{R}! Wolves at the fold, west side, bold as tax men! Three of them!"]],ilse0:[["Ilse","Hold still. That is a scratch. That is a scratch. That is somebody else\u2019s blood, well done."],["Ilse","Those wolves were not hungry, {R}. They were frightened. Something has moved into their wood."],["Ilse","At night, when the wind is right, I hear iron singing in the Gildenwood. By the Elder Hollow, where the great oak fell. My grandmother said a chain sings when it is holding something that wants to leave."],["Rook","The stag."],["Ilse","Take these draughts. Follow the west road into the trees. And take the elk. He is rude, but he is quick. Whistle, and he will pretend it was his idea."]],ilse1:[["Ilse","West road, into the gold trees. Drink when you are hurt, not after."]],ilse2:[["Ilse","If you find emberwort, the little red glow in the snow, bring it to me. Three sprigs make another draught."]],ilse3:[["Ilse","I have hung my winter coat up. If you need me to take it down again, I will be very cross with you."]],tansy0:[["Tansy","That was very loud. Good. I like loud. Could you do the bars next?"],["Rook","You are\u2026 How old are you?"],["Tansy","Thirty-four. I am a Burrkin, and this is the tall end of us. Tansy Quickburr, scout, first class. The scout second class ran away."],["Tansy","They took the Hearth Acorn. It has kept our oaks warm for nine winters. Without it the sap freezes, and the houses split, and then so do we."],["Tansy","Come and tell Grandmother. I would do it myself, but she throws things."]],tansy1:[["Tansy","I have been promoted. I am now scout, first class, and also second class."]],tansy9:[["Tansy","Grandmother says the road people may visit. One at a time, and washed."]],fennel0:[["Fennel","Wipe your feet. This is a wood, not a barn."],["Fennel","So somebody from Thornwick can find the Hollow after all. Nine hundred years beside that road, and your people have never once looked down."],["Rook","I am sorry. We did not know you were here."],["Fennel","That was the idea, dear. It used to be a good one."],["Dobbin","It has been two nights, Grandmother. My turnips have gone see-through."],["Fennel","Queen Mag Snaggle has our acorn, in the Clatterden, west through the trees. Follow the smell of soup. She is rude, she is loud, and she wears my good spoons on her head."],["Fennel","Bring it home, and I will show you what we put in our tea."]],fennel2:[["Fennel","Eat something. You are all elbows."]],fennel3:[["Fennel","West, dear. If you smell soup, and then you smell feet, you are going the right way."]],fennel9:[["Fennel","Green leaves. I had forgotten that they come in green."]],dobbin0:[["Dobbin","That is a marrow. That is a smaller marrow. That one is my foot."],["Dobbin","We plant under the toadstools. The snow never thinks to look there."]],dobbin9:[["Dobbin","I grew a turnip as big as my head! I measured it with my head. It has bitten marks in it now. I got excited."]],burrA:[["Pip Underleaf","We do not talk to strangers. Hello. Is that a real sword? This is not talking."]],burrB:[["Nettie Moss","Mind the washing. That is Dobbin\u2019s other shirt."]],queen0:[["Queen Mag","Who let that in? Who was on the gate? Snit, was it you? It is always Snit."],["Rook","You took something from the Burrkin."],["Queen Mag","I took LOTS of things. You will have to be specific. We have a heap."],["Rook","The Hearth Acorn."],["Queen Mag","Ah. The warm one. No. I have sixty goblins with a hundred and nineteen cold feet, and I am sitting on it."],["Queen Mag","Ladle guard! Make it leave!"]],queen1:[["Queen Mag","Ow! Enough! That was my sitting side!"],["Queen Mag","Take it, then. Take the warm away, and we will go back to sleeping in a pile. Snit always gets the middle. There is no justice in a pile."],["Rook","How long have you been cold?"],["Queen Mag","\u2026Nobody has ever asked. Nine years. Same as you."]],share:[["Rook","It warms a whole wood. It could warm sixty more. Come to the Hollow, and knock first."],["Queen Mag","Knock? On a DOOR?"],["Rook","And bring back the spoons."],["Queen Mag","\u2026Some of the spoons."]],take:[["Queen Mag","Go on, then. We have had worse. We have had Snit\u2019s cooking."]],acornshare:[["Fennel","You brought it home. And you brought\u2026 them."],["Queen Mag","We knocked."],["Fennel","You knocked the door down, dear."],["Fennel","Well. There is soup. There was always going to be too much of it. Sit down, the lot of you, and nobody touch the washing."],["Fennel","And you, {R}. Acorn-cup tea. One sip when you are hurt. It tastes of old wood, and it works."],["Tansy","The Elder Hollow is west, up the road. There is a woman with a bird watching it. She has been pretending to be a bush for two days. She is not very good at it."]],acorntake:[["Fennel","You brought it home. Look at that. The bark is already sweating."],["Dobbin","My turnips have a colour again! It is not a good colour. But it is a colour!"],["Fennel","Here, {R}. Acorn-cup tea. One sip when you are hurt. It tastes of old wood, and it works."],["Tansy","The Elder Hollow is west, up the road. There is a woman with a bird watching it. She has been pretending to be a bush for two days. She is not very good at it."]],mag1:[["Queen Mag","They gave me a chair. It is a mushroom. I have decided that it is a throne."]],mag2:[["Queen Mag","Go away. We are being cold AT you."]],snit1:[["Snit","I am Snit. It was not me."]],grum00:[["Grumbold","This is a bridge. I am a troll. The bridge is shut."],["Grumbold","You have the look of somebody who is needed somewhere else first. Go and do that. I am not in a hurry. I am mostly hill."]],grum0:[["Grumbold","STOP. This is a bridge. I am a troll. You will have noticed the sign."],["Orrin","Do not go near him! He is a terror! He has been asking me the same question for three days!"],["Grumbold","It is a very easy question."],["Orrin","It is NOT an easy question!"],["Grumbold","Three riddles, and you may cross. That is the toll. It used to be sheep, but sheep were never any good at them."]],grum1:[["Grumbold","\u2026Yes."],["Grumbold","Is it a good one?"],["Rook","It is a face like a hill. I think people would feel safe living near it."],["Grumbold","Oh."],["Grumbold","You may cross. You may cross whenever you like. And if you ever need something large moved, shout."],["Orrin","My own face! I said HAT. Twice!"],["Orrin","Orrin Fallowmere, hedge wizard. I was on my way to help you, in point of fact. The Regent has hired a choir. Warlocks, with skulls on. They sing the frost into his chains, and they will not care for you at all."],["Orrin","So here is something that they like even less. Hold out your hand. Think of a kitchen. No, a warmer one. There."]],grum2:[["Grumbold","Mind the third stone. It is shy."]],grum3:[["Grumbold","Soup is a kind of lake. Did you know that? I have been thinking about it all evening."]],grum9:[["Grumbold","A child told me that my face looks like a hill. I have been smiling since Tuesday."]],orrin0:[["Orrin","It must be a trick question. What does everybody see, crossing a bridge? I have said the water. I have said the sky. I have said my hat."]],orrin2:[["Orrin","I came by a route with no bridges in it. It was a very long route."]],orrin9:[["Orrin","I answered a riddle this morning. It was one of my own, but still."]],harrow9:[["Captain Harrow","There is nobody left to guard anybody from. I have taken up carrots."]],ward1:[["Warden","Nine days of porridge. I would storm anything."]],ward2:[["Warden","My brother is still in there, wearing the red. If you see a man who hits badly, that is him. Be kind."]],gateg:[["Captain Harrow","Goblins! Behind us! Shields!"],["Queen Mag","We KNOCKED! It is a field! There was no door!"],["Queen Mag","The tall one shared with us. So now we share. We have brought soup, and we have brought violence."]],vesper0:[["Vesper","Hush. You are standing in the middle of a note."],["Rook","You sing the chains cold."],["Vesper","We sing them quiet. He wept, you know, before we came. The stag. Nobody in the castle could sleep. The Regent pays us for the silence."],["Orrin","You sang at harvest once, Vesper. People put their scythes down to listen."],["Vesper","There has been no harvest, Orrin. Choir. From the beginning."]],vesper1:[["Vesper","Oh. It is so loud out here. Is that\u2026 is that water?"],["Orrin","That is the thaw, my dear. That is only water, going somewhere."],["Vesper","I had forgotten that it had a tune."],["Captain Harrow","The yard is ours. We will hold it. The garden is behind the keep. Go and get your stag."]],vesper9:[["Vesper","I am listening. Please do not help."]],sefa0:[["Sefa","That is close enough. Quill says you walk like a gamekeeper. She does not mean it as a compliment."],["Rook","Who is Quill?"],["Sefa","The falcon. She does the thinking. I am Sefa Kestrel. I carry the bow and take the blame."],["Sefa","There is a chain down there, as thick as a horse, running up into the sky. Frozen men guard it. And there is a wolf."],["Rook","I have met the wolves."],["Sefa","You have met her children. Old Marrow is the size of a cottage and she has not slept since they nailed that thing through her den. I have been working up to it for two days."],["Sefa","With two of us, it is only a bad idea. Come on."]],sefa1:[["Sefa","After you. I shoot better when I am behind something."]],marrow:[["Sefa","She is letting us go. No. She is saying thank you. I did not know they could."],["Sefa","The anchor, {R}. Hit it until it stops singing."]],one:[["Sefa","Look. Oh, look at the trees."],["Rook","There. Between the trunks. Did you see it?"],["Sefa","White, and taller than a house, and then not there at all. Quill saw it. Quill has gone completely quiet."],["Sefa","The chain ran north. So do the other two. One comes down at the drowned town, on Lake Merrow. I had plans this week, but they were mostly sulking. I am coming with you."]],bran0:[["Brannoch","No crossings! The lake is shut. The lake has been shut for nine years, and I would thank you not to laugh at the boat."],["Rook","It has a hole in it."],["Brannoch","It has a window in it. Brannoch Tull, ferryman of Averil. That was Averil. The part sticking up."],["Brannoch","The Regent wanted an anchor for his chain, and our island was in the right place. So he sent the Bailiff to read us a notice, and then he closed the sluices. My brother rang the bell until the water reached the rope."],["Brannoch","The Bailiff drowned too. He was too proud to leave before the end of the notice. He is still down there. He still has not finished reading it."],["Rook","What would bring him up?"],["Brannoch","\u2026The bell. He never could stand the bell. Go over by the causeway, and ring it for my brother. I will be right behind you. Someone has to hit that man with an oar."]],bran1:[["Brannoch","Over the causeway to the bell tower. Ring it loud. My brother always did."]],bailiff:[["Bailiff","BY ORDER. OF THE REGENT. THIS TOWN. IS CLOSED."],["Brannoch","Then you can be first out of the door!"]],two:[["Brannoch","Well. That is that read, then."],["Brannoch","I thought I would feel something bigger. I just feel like I could sleep."],["Sefa","The ice is going out. Listen to it."],["Brannoch","One more chain?"],["Rook","One more. West, in the mountains, where they were made."],["Brannoch","Then you will need somebody who can carry things. I am not much for company, but I am very good at heavy."]],wright:[["Chainwright","You broke my work. Do you know how long a link takes? Four days. Four days, and no singing, and nobody talks to me."],["Rook","You chained a living thing."],["Chainwright","I made a good chain. What they do with it is upstairs business. Stand still. I am making a fourth, and I need something to test it on."]],three:[["Rook","There is something here. In the ashes. It is a gamekeeper\u2019s badge."],["Sefa","{R}. There are words scratched on the back."],["Rook","\u201CTo whoever breaks this. He is in the garden behind the castle. I look after him as best I can. Tell my child that I am sorry about supper. Halvard Rook.\u201D"],["Brannoch","\u2026He is alive."],["Sefa","He was when he scratched that."],["Brannoch","Get to the stone ring on the moor before dark. We will light a fire. You do not walk up to a castle on no sleep and that kind of news."]],camp:[["Ilse","I shut up the house and followed the river. Do not look at me like that. Somebody in this company ought to be able to sew."],["Brannoch","Soup. It is mostly hot."],["Sefa","Quill has been over the walls. Soldiers in the yard, warlocks on the stairs, and the gate is shut. It is as thick as a barn is long."],["Grumbold","I heard soup."],["Brannoch","What is THAT?"],["Rook","A friend. He moves large things."],["Grumbold","How large?"],["Rook","A gate."],["Grumbold","Oh, good."],["Rook","Why would anyone keep spring for himself?"],["Ilse","I nursed his household, long ago. The year the stag came late, Casimir Voss buried his wife and two sons. Hunger. He stood at the graves and said it would never be late again."],["Brannoch","So he put it on a chain."],["Ilse","So he put it on a chain. Grief wants somewhere to live. Most of us build it a small room."],["Sefa","Whatever happens tomorrow, I want it noted that I had other plans."],["Rook","Noted."],["Brannoch","Sleep. I will watch the fire. I like to see one that is allowed to go out."]],gate:[["Captain Harrow","Stop there. You are a long way from a farm."],["Rook","We have come for the stag."],["Captain Harrow","Then there are two of us who are tired of the cold. Isolde Harrow. I commanded that wall, until I was told to shoot at people who were asking for bread. So I took forty Wardens and walked out of it."],["Captain Harrow","We have been looking at that gate for nine days. It is oak and iron, and it does not care about us at all."],["Grumbold","Hello, gate."],["Captain Harrow","\u2026Is he yours?"],["Rook","He is his own. But he likes to help."],["Captain Harrow","Wardens! On your feet! Shields up, and stay behind the large gentleman!"]],halvard:[["Halvard","Mind the snowdrops. He likes to\u2026 who is that? Who is there?"],["Rook","You missed supper."],["Halvard","\u2026You are tall. When did you get so tall?"],["Halvard","I tried to cut him loose the first night. They caught me with the file in my hand. Voss said that if I loved the beast so much, I could stay and feed him. So I did. Somebody had to be kind to him."],["Halvard","He is dying, {R}. You cannot keep a thing like that in a garden. Every spring Voss takes is a little shorter than the last. He will not see it. He only counts."]],voss0:[["Voss","You have let the cold into three of my valleys. No. Let me be fair. You have let it out."],["Voss","Look around you. Pear blossom. Children on the grass, in the ninth winter of the world. Four hundred people live inside these walls, and not one has gone hungry. Tell me which of them I should have sent away."],["Rook","There are more than four hundred of us."],["Voss","Yes. That is the sum. I did it every night until I could do it without weeping. There was not enough spring for everyone, so I made certain that there was enough for someone."],["Rook","It was late once. It would have come."],["Voss","You did not dig the graves."],["Voss","Step away from the stag."]],voss1:[["Voss","Go on, then. Finish it. I am so tired of counting."],["Halvard","{R}. The last lock is on the collar. It only wants opening."],["Halvard","And as for him\u2026 that is your road, not mine. I have only ever been any good with animals."]],mercy:[["Rook","Get up. There is a field at Thornwick that has not been ploughed in nine years. You can count the rows."],["Voss","\u2026You would let me near it?"],["Rook","Four hundred people will be cold tonight for the first time. They will need someone who knows where the blankets are."],["Voss","I do know. I know where everything is."]],leave:[["Rook","No. You will sit there and watch it leave."],["Voss","\u2026Yes. Yes, I think that is right."],["Rook","There is no gate any more. Anyone can walk in. You might find that it is what you were missing."]],stag:[["Halvard","There. There, old man. All done. Nobody is holding you."],["Sefa","He is looking at you, {R}."],["Ilse","Well, do not just stand there. Bow back."]],marta0:[["Marta","My bellwethers are gone. Three good ewes, each with a bell, and no more sense than a turnip."],["Marta","They went toward the river and the wood. If you hear a bell with nobody attached to it, that will be one of mine."]],marta1:[["Marta","Three bells. Listen for them. Down by the river, up by the road, and one was always fond of the lake."]],marta2:[["Marta","All three bells! And the ewes will follow the sound home. Here, take these. My husband made arrows. He would like them to go somewhere useful."]],marta3:[["Marta","They are back, and they have learned nothing."]],piers0:[["Piers","I was going to go north with your father, you know. I was nine. I packed a bag."],["Piers","There is a red pack hunting the moor road. Five of them. If somebody cleared it, a person could walk to the stones without running."]],piers1:[["Piers","Five red wolves, on the moor road north of the wood. I would come with you, but I have a cough. I have always had it."]],piers2:[["Piers","You really did it. Here, I sharpened your father\u2019s old whetstone. That sounds wrong. You know what I mean."]],piers3:[["Piers","I walked to the stones and back. Twice! Nothing ate me at all."]],hal1:[["Halvard","I have made supper. It is nine years late, and I have burned it."]],vossend:[["Voss","Thirty-one rows. I keep losing count. It is the oddest thing. Nothing happens when I do."]],sefa9:[["Sefa","Quill has found a nest site. We are staying until the eggs hatch, or until somebody says something sentimental."]],bran9:[["Brannoch","First crossing this morning. Nobody paid. I forgot to ask."]],ilse9:[["Ilse","Peas are in. Do not walk there. Or there."]]},jv={mercy:["The last chain fell without a sound. The stag stood for a while, as though it had forgotten how to be anything but tired. Then it put its head down and ran.","Spring went over the wall like a tide. It reached the moor by noon, the lake by evening, and Thornwick a little after supper, which was burned.","They say the old Regent kept the seed-book of nine villages until he died, and that he never again wrote down a number without also writing down a name."],leave:["The last chain fell without a sound. The stag stood for a while, as though it had forgotten how to be anything but tired. Then it put its head down and ran.","Spring went over the wall like a tide. It reached the moor by noon, the lake by evening, and Thornwick a little after supper, which was burned.","In the garden, pear blossom came down like snow on a man who sat very still. In the morning the bench was empty, and there was no gate left to close. Nobody ever learned which way he went."]},Qv=["\u201CTravellers: the bridge is older than the river. Do not ask it about this.\u201D","\u201CHere Wenna Ostler waited for the thaw, and it came, and she said: about time.\u201D","\u201CThe wood does not hate you. The wood has simply never thought about you. Take comfort.\u201D","\u201CAveril. Nine streets, one bell, no patience.\u201D","\u201CNine stones for nine shepherds, who argued about the way until it got dark. They were very nearly right.\u201D","\u201CFirst of the high waymarks. If you can read this, you have not frozen. Well done.\u201D","\u201CThe road ends at the castle. The road would like it known that this was not its idea.\u201D","\u201CTo the stag, who asks for nothing. We left the gate open for you.\u201D"],ni=[{id:"wake",goal:"Speak with Osric in the village"},{id:"sword",goal:"Take your father\u2019s sword from the block by the well"},{id:"wolves",goal:"Drive off the wolves at the west fold"},{id:"ilse",goal:"Find Ilse the healer by the hearth"},{id:"tansy",goal:"Follow the west road. Somebody is shouting"},{id:"burr",goal:"Walk with Tansy to Burr Hollow"},{id:"queen",goal:"Find Queen Mag Snaggle in the Clatterden"},{id:"acorn",goal:"Carry the Hearth Acorn home to Burr Hollow"},{id:"hollow",goal:"Follow the west road to the Elder Hollow"},{id:"marrow",goal:"Face Old Marrow"},{id:"chain1",goal:"Break the Chain of Root"},{id:"bridge",goal:"Cross the bridge east of Thornwick"},{id:"lake",goal:"Find a way across Lake Merrow"},{id:"bell",goal:"Ring the bell in drowned Averil"},{id:"bailiff",goal:"Defeat the Drowned Bailiff"},{id:"chain2",goal:"Break the Chain of Water"},{id:"works",goal:"Climb to the Chainworks in the western mountains"},{id:"wright",goal:"Defeat the Chainwright"},{id:"chain3",goal:"Break the Chain of Stone"},{id:"badge",goal:"Search the ashes by the furnace"},{id:"camp",goal:"Meet the others at the stone ring on the moor"},{id:"gate",goal:"Find a way through the gate of Vossgard"},{id:"vesper",goal:"Silence the Hollow Choir"},{id:"garden",goal:"Find the garden behind the castle"},{id:"voss",goal:"Defeat Regent Casimir Voss"},{id:"free",goal:"Open the last lock"},{id:"end",goal:"Wander the thawing world"}],ex=["wake","sword","wolves","ilse","tansy","marrow","chain1","bridge","bell","bailiff","chain2","works","wright","chain3","badge","camp","gate","garden","voss","free","end"],Bm=[["\u201CMy feet are in the air and my head points at the ground. The warmer the day, the thinner I get.\u201D",["A bat","An icicle","A wizard, asleep in a tree"],1],["\u201CYou can give me, keep me, owe me and break me, and I never make a sound.\u201D",["A promise","A plate","A loaf of bread"],0],["\u201CEverybody who crosses my bridge has seen it. I have lived here three hundred years, and I never have.\u201D",["The far bank","The sky","Your own face"],2]],Hm=["No. But you said it with feeling.","No. Try again. I am not going anywhere. I have moss.","No. That is a good answer to a different riddle.","No. The wizard said that one too."],tx=[["Burr Hollow",-448,330,27],["The Clatterden",-568,368,21],["The Troll\u2019s Toll",-80,643,13],["The Wardens\u2019 Camp",146,-676,20],["Thornwick",-180,640,120],["The Gildenwood",-520,230,300],["The Elder Hollow",-600,185,70],["Drowned Averil",470,215,90],["Lake Merrow",480,230,260],["The Stone Ring",-95,-150,60],["The High Moor",-80,-140,260],["The Chainworks",-560,-446,90],["The Green Garden",120,-884,46],["Vossgard",120,-770,110]],rl=[{t:"Bare land",x:"The world starts as numbers. A noise pattern raises the hills, then 700,000 simulated raindrops run downhill and carve the valleys, the way real rain would over thousands of years.",f:"land.c",c:`for each raindrop:
  roll downhill
  if moving fast: pick up soil
  if slowing down: drop it
  until it reaches the edge`},{t:"Ground",x:"Photographs of real moss, fallen leaves, cliff rock and gravel are wrapped over the land. Steep slopes get rock, forest floors get leaves, and snow settles wherever the ground faces the sky.",f:"world.js",c:`snow = cold * 1.75
     + facing_up
     - steepness
     - path_wear`},{t:"Light",x:"Soft light like this is too much for most home computers to work out on the spot, so it was calculated ahead of time: 150 million rays, fired from every square metre toward the sun and sky. Try the hours below.",f:"light.c",c:`for every square metre:
  shoot rays at the sun
  shoot rays at the open sky
  store how much light arrives`,hours:1},{t:"Forests",x:"Fourteen kinds of tree and shrub are grown from a branching rule, then planted 20,000 times. Far trees are swapped for tiny pictures of themselves, so your graphics card only works on the near ones.",f:"trees.mjs",c:`grow trunk
  split into branches
    split into twigs
      hang leaves
repeat, with new dice`},{t:"Grass and water",x:"Each blade is moved by the wind and pushed aside by your feet. The lake reflects the real sky above it, and freezes from the shore inward when the cold is strong.",f:"world.js",c:`ice = cold
    + shallow_water
    + a little noise`},{t:"Places",x:"The villages, the goblin camp, the drowned town and the castle are built from walls, beams, arches and towers in code, then dressed in stone, timber and thatch.",f:"places.js",c:`house(x, z, turn,
      width, depth,
      roof = thatch)`},{t:"People",x:"Every face starts from photographs of real skin, wrapped over a real human shape. Then the bones are pushed around: long ears and hooked noses for goblins, hill-sized shoulders for trolls, short legs for the Burrkin. Hair, moss, feathers and chain mail go on piece by piece.",f:"cast_folk.py",c:`goblin = human
  ears  * 1.55
  legs  * 0.74
  hunch 26 degrees
  skin = photo + green
       + warts + freckles`,cast:1},{t:"Life",x:"Every character blends movements many times a second, and looks at whoever is talking. Enemies wait, circle, and show a short warning before they strike, which is your chance to block or roll.",f:"game.js",c:`if close enough: warn, then strike
if hurt badly: stagger
if outnumbered: circle`,fight:1}];var t0={};ho(t0,{$:()=>N,advance:()=>Km,banner:()=>Is,boss:()=>rs,cards:()=>Yf,choose:()=>Nc,enter:()=>qm,fade:()=>ir,frame:()=>Zm,goal:()=>qf,hearth:()=>jm,hud:()=>Uc,journal:()=>e0,leave:()=>Xf,map:()=>Qm,nextCard:()=>$m,place:()=>Wf,say:()=>An,sized:()=>Ym,talk:()=>Jm,use:()=>Xm});var N=n=>document.getElementById(n),Rr=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},nx;function An(n){let e=N("say");e.textContent=n,e.classList.add("on"),clearTimeout(nx),nx=setTimeout(()=>e.classList.remove("on"),3800)}var ix;function Is(n,e){N("b1").textContent=n,N("b2").textContent=e||"",N("banner").classList.add("on"),clearTimeout(ix),ix=setTimeout(()=>N("banner").classList.remove("on"),5200)}var sx;function Wf(n){N("placen").textContent=n,N("placen").classList.add("on"),clearTimeout(sx),sx=setTimeout(()=>N("placen").classList.remove("on"),4200)}function ir(n){N("fade").classList.add("on"),setTimeout(()=>{n(),setTimeout(()=>N("fade").classList.remove("on"),120)},560)}var qf=n=>{N("goal").textContent=n,N("goal").classList.remove("new"),N("goal").offsetWidth,N("goal").classList.add("new")};function qm(){N("title").hidden=!0,N("hud").hidden=!1}function Xf(){N("title").hidden=!1,N("hud").hidden=!0,rs(null)}var Gm="";function rs(n,e){let t=N("boss");if(!n){t.hidden=!0,Gm="";return}Gm!==n&&(Gm=n,t.hidden=!1,N("bossn").textContent=n),e!==void 0&&(N("bossb").style.transform=`scaleX(${ze(e)})`)}var m3=ni.findIndex(n=>n.id==="bridge"),rx="";function Uc(n,e,t,i,s){N("hp").style.transform=`scaleX(${ze(n.hp/t)})`,N("hpw").style.width=Math.min(46,20*t/100)+"vh",N("st").style.transform=`scaleX(${ze(e.st/i)})`,N("stw").style.width=Math.min(40,16*i/100)+"vh";let r=n.step>m3?e.em:-1,a=n.dr+"/"+s+"/"+n.arrows+"/"+r;a!==rx&&(rx=a,N("em").hidden=N("tf").hidden=r<0,N("em").textContent=Math.max(0,r),N("dr").textContent=n.dr,N("ar").textContent=n.arrows,N("bars").setAttribute("aria-label",`Health ${Math.round(n.hp)} of ${t}`))}function Xm(n){let e=N("use");if(!n){e.hidden=!0;return}e.hidden=!1,N("ul").textContent=n}var ha=new z,rn,Ja,g3=0;function Ym(){let n=N("compass");if(!n)return;let e=Math.min(460,innerWidth*.46);n.width=e*2,n.height=52,n.style.width=e+"px",rn=n.getContext("2d"),Ja=e*2}function Zm(n,e,t,i,s,r,a,o,l,c){if(Uc(n,e,t,i,s),e.lock&&!e.lock.dead&&c==="play"){let g=e.lock.a;ha.set(g.pos.x,g.pos.y+1.05*g.scale,g.pos.z).project(l);let m=N("lock");m.style.opacity=ha.z<1?1:0,m.style.transform=`translate(${(ha.x*.5+.5)*innerWidth}px,${(-ha.y*.5+.5)*innerHeight}px)`}else N("lock").style.opacity=0;let h=N("mark");if(a&&c==="play"&&e.combat<0){let g=e.a.pos,m=Ne(a[0],a[1],g.x,g.z);if(m<7)h.style.opacity=0;else{ha.set(a[0],Math.max(re(a[0],a[1]),ts(a[0],a[1]))+(m>40?4+m*.02:2.6),a[1]).project(l);let x=ha.x,_=ha.y,y=ha.z>1;y&&(x=-x,_=-1);let b=Math.max(Math.abs(x)/.88,Math.abs(_)/.74);(b>1||y)&&(x/=b,_/=b),Rt&&_<-.2&&(x=ze(x,-.4,.4),_=Math.max(_,innerWidth<innerHeight?-.05:-.62)),h.style.opacity=1,h.style.transform=`translate(${(x*.5+.5)*innerWidth}px,${(-_*.5+.5)*innerHeight}px)`,N("md").textContent=m>1e3?(m/1e3).toFixed(1)+" km":Math.round(m)+" m"}}else h.style.opacity=0;if(!rn||++g3%3)return;rn.clearRect(0,0,Ja,52);let d=r,u=Ja/2.5,f=g=>Ja/2+Zt(g)*u;rn.textAlign="center",rn.shadowColor="#000",rn.shadowBlur=6,rn.fillStyle="#f3ead8",rn.font='600 26px "Alegreya Sans",sans-serif';for(let[g,m]of[["N",0],["E",1.5708],["S",3.1416],["W",-1.5708]]){let x=f(m+d);x>14&&x<Ja-14&&rn.fillText(g,x,34)}rn.globalAlpha=.55;for(let g=0;g<24;g++){let m=f(g*.2618+d);g%6&&m>8&&m<Ja-8&&rn.fillRect(m-1,18,2,12)}rn.globalAlpha=1;let p=e.a.pos,v=(g,m,x)=>{let _=Math.atan2(g-p.x,-(m-p.z))+d,y=ze(f(_),12,Ja-12);x(y)};for(let g of n.found){let m=o[g];Ne(m[1],m[2],p.x,p.z)<420&&v(m[1],m[2],x=>{rn.fillStyle="#ff9a4a",rn.beginPath(),rn.moveTo(x,10),rn.quadraticCurveTo(x+9,24,x,30),rn.quadraticCurveTo(x-9,24,x,10),rn.fill()})}a&&v(a[0],a[1],g=>{rn.fillStyle="#ffd57a",rn.save(),rn.translate(g,22),rn.rotate(.7854),rn.fillRect(-7,-7,14,14),rn.restore()})}var Dc=null,Vf=0,ax,Vm,ol="",Ka=0,Gf;function Jm(n,e,t){Dc=n,Vf=0,ax=e,Vm=t,N("talk").hidden=!1,document.body.classList.add("talking"),ox()}function ox(){let[n,e]=Dc[Vf];ax?.(n,Vf),N("who").textContent=n,ol=e,Ka=0,N("line").textContent="",clearInterval(Gf),Gf=setInterval(()=>{Ka+=2,N("line").textContent=ol.slice(0,Ka),Ka%8===0&&le("talk"),Ka>=ol.length&&clearInterval(Gf)},26)}function Km(){if(!Dc)return;if(Ka<ol.length){Ka=ol.length,N("line").textContent=ol,clearInterval(Gf);return}if(++Vf<Dc.length)return ox();Dc=null,N("talk").hidden=!0,document.body.classList.remove("talking");let n=Vm;Vm=null,n?.()}function Nc(n,e,t){document.exitPointerLock?.();let i=N("choose");N("cq").textContent=n,N("co").replaceChildren(...e.map(([s,r])=>{let a=Rr("button","",s);return a.onclick=()=>{i.hidden=!0,le("ui"),t(r)},a})),i.hidden=!1,Rt||N("co").firstChild.focus()}var Wm=null,$m=()=>Wm?.();function Yf(n,e){let t=0,i,s=N("cards");s.hidden=!1,document.body.classList.add("talking");let r=()=>{if(clearTimeout(i),t>=n.length)return s.hidden=!0,Wm=null,document.body.classList.remove("talking"),e();let a=N("card");a.textContent=n[t++],a.style.animation="none",a.offsetWidth,a.style.animation="",i=setTimeout(r,8200)};Wm=r,s.onclick=r,r()}function jm(n,e,t,i,s){let r=N("hearth");N("hname").textContent=e[t][0];let a=()=>{N("hpts").textContent=n.pts?`You have ${n.pts} resolve to spend`:`${i-n.res} more to earn your next point of resolve`,N("hup").replaceChildren(...[["hp","Heart","More health"],["st","Breath","Run and fight longer"],["atk","Edge","Strike harder"]].map(([l,c,h])=>{let d=Rr("button","up");return d.append(Rr("b","",c),Rr("span","",h),Rr("i","",`${n.lv[l]} of 8`)),d.disabled=!n.pts||n.lv[l]>=8,d.onclick=()=>{s.up(l)&&a()},d}))};a();let o=l=>{r.hidden=!0,le("ui"),l()};N("hgo").replaceChildren(...n.found.filter(l=>l!==t).map(l=>{let c=Rr("button","",e[l][0]);return c.onclick=()=>o(()=>s.go(l)),c})),N("hnone").hidden=n.found.length>1,N("hh").replaceChildren(...[["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]].map(([l,c])=>{let h=Rr("button","",c);return h.onclick=()=>o(()=>s.hour(l)),h})),N("hx").onclick=()=>o(s.close),r.hidden=!1,Rt||N("hx").focus()}var al;function Qm(n,e,t,i){let s=N("mapc"),r=s.getContext("2d"),a=s.width,o=512;if(!al){al=document.createElement("canvas"),al.width=al.height=o;let m=al.getContext("2d"),x=m.createImageData(o,o),_=2*940;for(let y=0;y<o;y++)for(let b=0;b<o;b++){let S=b/o*_-940,T=y/o*_-940,w=re(S,T),A=re(S+5,T+5)-w,C=ze(1-A*.075,.45,1.35),I=(y*o+b)*4,k=ze((w-20)/330),U=Te(214,176,k)*C,L=Te(192,160,k)*C,G=Te(142,138,k)*C,W=cf(S,T,0);U=Te(U,150*C,W*.6),L=Te(L,138*C,W*.6),G=Te(G,124*C,W*.6),cf(S,T,1)>.4&&(b*7+y*13)%7<3&&(U*=.74,L*=.8,G*=.66),Math.abs(w%25-12.5)>12.1&&(U*=.88,L*=.88,G*=.88),cf(S,T,2)>.45&&(U=118,L=74,G=44),Ne(S,T,480,230)<270&&w<40&&(U=112,L=142,G=150),x.data.set([U,L,G,255],I)}m.putImageData(x,0,0),m.strokeStyle="#6f8f99",m.lineWidth=3,m.beginPath(),wr.forEach(([y,b],S)=>{let T=(y+940)/_*o,w=(b+940)/_*o;S?m.lineTo(T,w):m.moveTo(T,w)}),m.stroke()}let l=m=>(m+940)/1880*a;r.imageSmoothingQuality="high",r.drawImage(al,0,0,a,a);let c=96,h=document.createElement("canvas");h.width=h.height=c;let d=h.getContext("2d"),u=d.createImageData(c,c);for(let m=0;m<c;m++)for(let x=0;x<c;x++){let _=Qi((x+.5)/c*1880-940,(m+.5)/c*1880-940);u.data.set([232,240,248,255*ze((_-.12)*.8,0,.62)],(m*c+x)*4)}d.putImageData(u,0,0),r.drawImage(h,0,0,a,a),r.textAlign="center",r.lineJoin="round";let f=s.clientWidth<440?34:26,p=(m,x,_,y=f)=>{r.font=`600 ${y}px "Alegreya Sans",sans-serif`,r.lineWidth=7,r.strokeStyle="#f1e4c4e6",r.strokeText(m,l(x),l(_)),r.fillStyle="#3a2616",r.fillText(m,l(x),l(_))};p("Thornwick",-180,560),p("Gildenwood",-520,330),p("Averil",500,120),p("Lake Merrow",500,345,f*.85),p("Stone Ring",-95,-200),p("Chainworks",-560,-520),p("Vossgard",120,-690);let v=m=>n.step>ni.findIndex(x=>x.id===m);v("ilse")&&p("Burr Hollow",-420,372,f*.8),v("burr")&&p("Clatterden",-610,408,f*.8),v("chain1")&&p("Toll",-62,680,f*.8);for(let m of n.found){let x=i[m];r.fillStyle="#d9531e",r.strokeStyle="#fff3da",r.lineWidth=3,r.beginPath(),r.arc(l(x[1]),l(x[2]),9,0,7),r.fill(),r.stroke()}t&&(r.save(),r.translate(l(t[0]),l(t[1])),r.rotate(.7854),r.fillStyle="#e8a91c",r.strokeStyle="#3a2616",r.lineWidth=3,r.fillRect(-10,-10,20,20),r.strokeRect(-10,-10,20,20),r.restore());let g=e.a.pos;r.save(),r.translate(l(g.x),l(g.z)),r.rotate(Math.PI-e.a.yaw),r.fillStyle="#fff",r.strokeStyle="#2a1a10",r.lineWidth=4,r.beginPath(),r.moveTo(0,-20),r.lineTo(13,14),r.lineTo(0,6),r.lineTo(-13,14),r.closePath(),r.stroke(),r.fill(),r.restore()}function e0(n){let e=s=>n.step>ni.findIndex(r=>r.id===s),t=[];t.push(["b",ni[n.step].goal]);let i=[];n.side.marta>0&&i.push(n.side.marta>2?"Marta\u2019s bells: returned":`Marta\u2019s sheep bells: ${n.bells.length} of 3`),n.side.piers>0&&i.push(n.side.piers>2?"The red pack: driven off":n.side.piers===2?"The red pack is gone. Tell Piers in Thornwick":"Drive off the red pack on the moor road"),n.gob&&i.push(n.gob==="share"?"The Hearth Acorn: shared with the goblins":"The Hearth Acorn: home in Burr Hollow"),e("bridge")&&i.push("The troll\u2019s three riddles: answered"),i.push(`Emberwort: ${n.herbs.length} of 27`,`Waymarks read: ${n.lore.length} of 8`,`Chains broken: ${n.broken.slice(0,3).filter(Boolean).length} of 3`),N("jlist").replaceChildren(...t.map(([s,r])=>Rr(s,"",r)),...i.map(s=>Rr("p","",s)))}var _n=(n,e,t)=>new z(n,e,t),i0=[[_n(-420,150,860),_n(-120,40,300)],[_n(-300,46,560),_n(-420,48,380)],[_n(-120,122,-60),_n(-60,120,-500)],[_n(-470,74,330),_n(-640,66,150)],[_n(330,50,250),_n(520,46,140)],[_n(-222,33,696),_n(-172,30,630)],[_n(-206,28,672),_n(-206,26.6,660)],[_n(-222,28,676),_n(-212,26.4,664)]],lx=0,Hn=0,Fc=0,s0=[],Ps=null,cx=null,wi=_n(0,0,0),ll=_n(0,0,0),hx=null,n0=1,ua={x:1,y:1,z:1,w:1},v3=[{x:0,y:0,z:0,w:0},{x:1,y:0,z:0,w:0},{x:1,y:0,z:0,w:0},{x:1,y:1,z:0,w:0},{x:1,y:1,z:1,w:1},{x:1,y:1,z:1,w:1},{x:1,y:1,z:1,w:1},{x:1,y:1,z:1,w:1}];function ux(){for(let n of s0.splice(0))n.dispose();Ps=null}async function x3(){let n=[["gobsneak","idle-a",1,-2.05,.55],["soldier","polearm-idle",1,-1.45,-.45],["orrin","idle-a",1,-.62,-.1],["tamsin","idle-a",1,.16,.35],["tansy","idle-a",1,.8,.55],["warlock","spell-simple-idle",1.05,1.52,-.15],["gobbrute","idle-a",1.32,2.45,-.3],["grumbold","idle-a",1.95,.35,-2.3]];if(await Promise.all(n.map(s=>aa([s[0]]))),Hn!==6)return;let e=i0[6],t=Math.atan2(e[0].x-e[1].x,e[0].z-e[1].z),i={soldier:["halberd","hand_r"],orrin:["staff","hand_r"],gobsneak:["dagger","hand_r"],gobbrute:["cudgel","hand_r"],warlock:["flame","hand_l"],grumbold:["trunk","hand_r"],tamsin:["sword","hand_r"]};n.forEach(([s,r,a,o,l])=>{let c=new li(s,{idle:r,scale:a}),h=e[1].x+Math.cos(t)*o+Math.sin(t)*(5+l),d=e[1].z-Math.sin(t)*o+Math.cos(t)*(5+l);c.place(h,d),c.yaw=t,c.look=_n(e[0].x,re(e[0].x,e[0].z)+1.6,e[0].z),i[s]&&c.hold("w",ci[i[s][0]](),i[s][1],Rs[i[s][1]==="hand_l"?"l":"r"]),s0.push(c)})}async function y3(){if(await aa(["tamsin","husk"]),Hn!==7)return;let n=i0[7],e=(s,r,a,o,l)=>{let c=new li(s,{idle:l});return c.place(r,a),c.hold("w",ci[o](),"hand_r",Rs.r),s0.push(c),c},t=e("tamsin",n[1].x-1,n[1].z,"sword","idle-sword"),i=e("husk",n[1].x+1,n[1].z,"axe","zombie-idle");t.yaw=1.571,i.yaw=-1.571,t.look=_n(i.pos.x,i.pos.y+1.4,i.pos.z),i.look=_n(t.pos.x,t.pos.y+1.5,t.pos.z),Ps={h:t,e:i,t:0,n:0}}var _3=[[.6,"h","sword-regular-a",.8],[1.15,"e","hit-chest",1],[1.3,"h","sword-regular-b",.9],[1.8,"e","hit-chest",1],[3,"e","sword-attack",1.25],[3.55,"h","dodge-back",1.7],[5.2,"h","sword-attack",1.5],[5.85,"e","hit-knockback",1]],sr={open(n,e){cx=n,hx=e,Hn=0,n0=1,document.body.classList.add("making"),N("make").hidden=!1,this.go(0)},close(){ux(),Object.assign(ua,{x:1,y:1,z:1,w:1}),this.apply(),document.body.classList.remove("making"),N("make").hidden=!0,lx=0,kf(!0),cx?.()},go(n){if(n<0)return;if(n>=rl.length)return this.close();Hn=n,Fc=0,ux();let e=rl[n];N("mk").textContent=`Step ${n+1} of ${rl.length}`,N("mt").textContent=e.t,N("mx").textContent=e.x,N("mf").textContent=e.f,N("mc").textContent=e.c,N("mh").hidden=!e.hours,N("mb").disabled=n===0,N("mn").textContent=n===rl.length-1?"Finish":"Next step",N("mdots").replaceChildren(...rl.map((t,i)=>{let s=document.createElement("button");return s.setAttribute("aria-label","Step "+(i+1)),s.className=i===n?"on":i<n?"was":"",s.onclick=()=>this.go(i),s})),e.cast&&x3(),e.fight&&y3(),hx?.(n===2?"dusk":n===4?"dawn":"day"),le("pick")},next(){this.go(Hn+1)},back(){this.go(Hn-1)},at:()=>Hn,apply(){we.uBuild.value.set(ua.x,ua.y,ua.z,ua.w),yf.visible=_f.visible=ua.w>.02},tick(n,e){Fc+=n;let t=v3[Hn];for(let r of"xyzw")ua[r]+=ze(t[r]-ua[r],-n*1.4,n*(r==="y"?.42:.55));this.apply(),kf(Hn>4);{let r=innerWidth,a=innerHeight,o=r<760||r<a;e.setViewOffset(r,a,o?0:-r*.15,o?a*.17:0,r,a),lx=1}let i=i0[Hn],s=Math.sin(Fc*.07);if(wi.copy(i[0]),Hn<6&&(wi.x+=s*(Hn?9:60),wi.z+=(Math.cos(Fc*.07)-1)*(Hn?7:40)),Hn===6||Hn===7)if(wi.y=re(i[0].x,i[0].z)+1.62,ll.set(i[1].x+(Hn===6?(i[1].x-i[0].x)*-0:0),re(i[1].x,i[1].z)+(Hn===6?1.15:1.05),i[1].z),Hn===7){let r=.6+Fc*.12;wi.set(i[1].x+Math.sin(r)*4.3,wi.y-.1,i[1].z+Math.cos(r)*4.3)}else{let r=Math.atan2(i[0].x-i[1].x,i[0].z-i[1].z),a=innerWidth<innerHeight?10.6:11.4;wi.set(i[1].x+Math.sin(r)*a+Math.cos(r)*s*1.4,wi.y,i[1].z+Math.cos(r)*a-Math.sin(r)*s*1.4),ll.x=i[1].x+Math.sin(r)*5,ll.z=i[1].z+Math.cos(r)*5}else wi.y=Math.max(wi.y,re(wi.x,wi.z)+3),ll.copy(i[1]);if(n0&&(e.position.copy(wi),this.l=ll.clone(),n0=0),e.position.lerp(wi,Math.min(1,n*1.8)),this.l.lerp(ll,Math.min(1,n*1.8)),e.position.y=Math.max(e.position.y,re(e.position.x,e.position.z)+1.4),e.lookAt(this.l),e.fov!==50&&(e.fov=50,e.updateProjectionMatrix()),Ps){let r=Ps.t;Ps.t+=n;for(let[a,o,l,c]of _3)r<a&&Ps.t>=a&&(Ps[o].play(l,{loop:!1,speed:c,fade:.08,again:1}),o==="e"&&l.startsWith("hit")?(Ps.e.fx.x=1,le("hit",.7)):le("swing",.6));for(let a of["h","e"]){let o=Ps[a];!o.A.loop&&o.A.t>o.A.c.len-.1&&o.play(a==="h"?"idle-sword":"zombie-idle",{fade:.25})}Ps.t>7.6&&(Ps.t=0)}}};var ce=(n,e,t)=>new z(n,e,t),_0=N,dn,Qe,os,et,b0="stag-nine-winters-1",w0=()=>({step:0,hero:"tamsin",hp:100,dr:2,arrows:12,res:0,pts:0,lv:{hp:0,st:0,atk:0},herbs:[],bells:[],lore:[],side:{marta:0,piers:0},broken:[0,0,0,0],found:[0],x:-186,z:664,yaw:3.1,end:"",badge:0,sid:"wake",gob:"",tea:0,smash:0,opt:{tier:-1,snd:!0,theme:"story",hard:1,inv:0,fps:0,pic:"auto",size:1,lefty:0,look:1,camh:1,tips:[]}}),D=w0(),_x=n=>{if(n&&typeof n=="object"&&"step"in n){let e=w0();D={...e,...n,opt:{...e.opt,...n.opt},lv:{...e.lv,...n.lv},side:{...e.side,...n.side}};let t=ni.findIndex(i=>i.id===(n.sid||ex[n.step]));D.step=t<0?0:t,D.sid=ni[D.step].id}};try{_x(JSON.parse(localStorage.getItem(b0)))}catch{}var ed=!1,Dt=()=>{if(ed){D.sid=ni[D.step].id,M.busy||(D.x=M.a.pos.x,D.z=M.a.pos.z,D.yaw=M.a.yaw),D.at=Date.now();try{localStorage.setItem(b0,JSON.stringify(D))}catch{}Oa(D)}},td=n=>{ed||_x({...n,opt:D.opt})},M0=()=>"STAG1."+btoa(JSON.stringify({...D,opt:void 0})),S0=n=>{try{let e=String(n).replace(/\s+/g,"").match(/^STAG1\.([A-Za-z0-9+/=]{20,9000})$/),t=e&&JSON.parse(atob(e[1]));return t&&Number.isFinite(t.step)&&["tamsin","edric"].includes(t.hero)&&Number.isFinite(t.hp)&&Array.isArray(t.found)?t:null}catch{return null}},In=()=>ni[D.step].id,De=n=>ni.findIndex(e=>e.id===n),tn=n=>D.step>De(n),Gi=()=>100+D.lv.hp*18,no=()=>100+D.lv.st*15,ga=()=>2+Math.floor(D.herbs.length/3)+(D.tea?1:0),nd=()=>1+D.lv.atk*.14+(D.side.piers>2?.12:0),M={a:null,v:ce(0,0,0),st:100,mode:"free",act:null,combo:0,q:null,inv:0,ground:!0,ride:null,lock:null,block:0,aim:0,dr:0,busy:!1,step:0,combat:0,swim:!1,hurt:0,em:3,et:0},he="title",so=n=>{he=n},It=0,Bi=.16,Wc=4.4,Ct=null,di=0,ks=1,Xn=0,ja=ce(0,0,0),hl=ce(0,0,0),Si={},Pr={x:0,y:0,id:null},Hc={id:null,x:0,y:0},We=[],Ot=[],xe={},h0=[],Cn=null,qn=null,ls=null,cs=[["Thornwick",-172,632],["Elder Hollow",-556,232],["The Stone Ring",-86,-128],["Merrow Pier",289,214],["Averil",462,234],["The Chainworks",-530,-420],["Vossgard Gate",134,-664],["The Green Garden",138,-862],["Burr Hollow",-449,328]],T0=cs;function un(n,e,t){return Math.max(re(n,e),Cc(n,e,t))}function va(n,e,t){for(let s=0;s<2;s++){for(let l of tl(n.x,n.z))if(!(l.k==="d"||t>l.y1-.25||t<l.y0-1.6))if(l.k==="r"){let c=n.x-l.x,h=n.z-l.z,d=Math.hypot(c,h),u=l.r+e;d<u&&d>1e-4&&(n.x=l.x+c/d*u,n.z=l.z+h/d*u)}else{let c=n.x-l.x,h=n.z-l.z,d=c*l.c-h*l.s,u=c*l.s+h*l.c,f=l.hw+e-Math.abs(d),p=l.hd+e-Math.abs(u);f>0&&p>0&&(f<p?d+=Math.sign(d||1)*f:u+=Math.sign(u||1)*p,n.x=l.x+d*l.c+u*l.s,n.z=l.z-d*l.s+u*l.c)}let r=yi.x,a=ze((n.z+1024)/64|0,0,31)*32+ze((n.x+1024)/64|0,0,31);for(let l of[a,a+1,a-1,a+32,a-32])if(!(l<0||l>1023))for(let c=yi.start[l];c<yi.start[l+1];c++){let h=c*8,d=n.x-r[h],u=n.z-r[h+2];if(d>3||d<-3||u>3||u<-3||r[h+4]>11)continue;let f=(r[h+4]===2?.62:r[h+4]>6&&r[h+4]<10?.36:.4)*r[h+3]+e*.8,p=Math.hypot(d,u);p<f&&p>1e-4&&(n.x=r[h]+d/p*f,n.z=r[h+2]+u/p*f)}let o=es.x;for(let l=es.start[a];l<es.start[a+1];l++){let c=l*6,h=o[c+3];if(h<.9)continue;let d=n.x-o[c],u=n.z-o[c+2],f=h*.95+e*.6,p=Math.hypot(d,u);p<f&&t<o[c+1]+h*.7&&p>1e-4&&(n.x=o[c]+d/p*f,n.z=o[c+2]+u/p*f)}}let i=990;n.x=ze(n.x,-i,i),n.z=ze(n.z,-i,i)}var st=ce(0,0,0),hs=(n,e=ce(0,0,0))=>e.set(Math.sin(n),0,Math.cos(n));function b3(n,e){return Qi(n,e)>.38?"snow":"step"}var w3=[{c:"sword-regular-a",s:.8,f:.05,hit:.24,rng:2.35,arc:1.25,d:17,mv:2.6,next:.4},{c:"sword-regular-b",s:.92,f:.06,hit:.28,rng:2.35,arc:1.35,d:19,mv:2.6,next:.44},{c:"sword-regular-c",s:1.75,f:.08,hit:.34,rng:2.6,arc:1.7,d:31,mv:3.2,next:.78,big:1}],M3={c:"sword-attack",s:1.55,f:.1,hit:.52,rng:2.75,arc:1.2,d:44,mv:3.6,next:.98,big:1,cost:24};function Vi(n){if(he!=="play"||M.busy||M.ride)return;if(!tn("sword")){In()==="sword"&&An("You have no blade yet.");return}if(M.mode==="act"){M.q=n?"h":"l";return}if(M.mode!=="free"||M.swim||M.st<6)return;let e=n?M3:w3[M.combo%3];M.st-=e.cost||9,M.mode="act",M.t=0,M.act={...e,done:!1},M.combo=n?0:M.combo+1,M.cw=1.1;let t=M.lock&&!M.lock.dead?M.lock:Rt&&Pr.id===null?Lr(M.a.pos,5.6):Lr(M.a.pos,5.2,M.a.yaw,Rt?2.1:1.5);t?M.a.yaw=M.face=Math.atan2(t.a.pos.x-M.a.pos.x,t.a.pos.z-M.a.pos.z):M.face=M.a.yaw,M.a.play(e.c,{loop:!1,speed:e.s,fade:e.f,again:1}),le(e.big?"heavy":"swing")}function gl(){if(he!=="play"||M.busy||M.ride||M.swim||M.mode==="act"&&M.t<.12||M.mode==="dodge"||M.mode==="down"||M.st<14)return;M.st-=18;let[n,e]=Jc(),t=Math.hypot(n,e);M.mode="dodge",M.t=0,M.inv=.46,M.act=null,t>.2?(M.face=Math.atan2(n,e),M.a.yaw=M.face,M.dv=8.2,M.a.play("roll",{loop:!1,speed:2.35,fade:.06,again:1}),M.dl=.62):(M.dv=-6,M.face=M.a.yaw,M.a.play("dodge-back",{loop:!1,speed:1.8,fade:.05,again:1}),M.dl=.46),le("roll")}function Lr(n,e,t,i){let s=null,r=e;for(let a of We){if(a.dead||a.sleep)continue;let o=Ne(a.a.pos.x,a.a.pos.z,n.x,n.z)-a.r;o<r&&(i===void 0||Math.abs(Zt(Math.atan2(a.a.pos.x-n.x,a.a.pos.z-n.z)-t))<i)&&(r=o,s=a)}return s}function S3(n){let e=M.a.pos,t=0;for(let s of We){if(s.dead)continue;let r=s.a.pos.x-e.x,a=s.a.pos.z-e.z,o=Math.hypot(r,a)-s.r;o<n.rng-.35&&Math.abs(s.a.pos.y-e.y)<2.4*s.a.scale&&Math.abs(Zt(Math.atan2(r,a)-M.face))<n.arc+(o<.8?.6:0)&&(io(s,n.d*nd()*(.92+Math.random()*.16),n.big,e),t=1)}let i=ca.find(s=>Ne(s.x,s.z,e.x,e.z)<4.6);i&&!i.broken&&W3(i),t&&(ks=.22)}function io(n,e,t,i){if(n.dead||n.grace>0)return;if(n.k.block&&!t&&n.state!=="strike"&&n.state!=="wind"&&Math.random()<n.k.block){le("clang"),St(n.a.bone("hand_r",ce(0,0,0)),8,{c:[2,1.6,.9],glow:1,size:.035,v:3,life:.3}),n.a.over("sword-block",{speed:1.6,at:.15}),n.cd=Math.min(n.cd,.5);return}n.hp-=e,n.a.fx.x=1,n.alert=1;let s=ce(n.a.pos.x,n.a.pos.y+(n.a.headY-.25)*n.a.scale,n.a.pos.z),r=n.k.beast,a=n.k.bl;if(le("hit",t?1.2:.9),St(s,t?16:9,{c:a||(r?[.45,.06,.05]:[.75,.88,.96]),glow:n.k.sparks?1:0,size:n.k.sparks?.03:.05,v:2.6,life:.5,g:7}),r||le(a?n.k.sparks?"clang":"step":"ice",.5),t&&(Xn=Math.max(Xn,.25)),n.hp<=0)return ro(n);if(n.k.blink&&Math.random()<.55&&(n.bt||0)<di)return n.bt=di+5,bx(n);if(n.poise-=t?2:1,n.poise<=0&&!n.k.boss){n.poise=n.k.poise||2,n.state="stun",n.t=.62,n.a.play(r?"idle-alert":"hit-chest",{loop:!1,speed:.8,fade:.05,again:1});let o=Math.max(.3,Ne(n.a.pos.x,n.a.pos.z,i.x,i.z));n.kx=(n.a.pos.x-i.x)/o*(t?5:2.6),n.kz=(n.a.pos.z-i.z)/o*(t?5:2.6)}else n.k.boss&&n.poise<=0&&(n.poise=n.k.poise,n.state="stun",n.t=1.7,n.a.play(r?"idle-alert":"idle-hurt",{fade:.12}),An(`${n.k.short} is reeling!`),le("parry"))}function bx(n,e=9){let t=n.a,i=t.pos.clone();St(ce(i.x,i.y+1,i.z),26,{c:[.35,1.1,1],glow:1,size:.09,v:1.6,g:-1,life:.8,spread:.5});for(let s=0;s<8;s++){let r=Math.random()*6.283,a=M.a.pos.x+Math.sin(r)*e,o=M.a.pos.z+Math.cos(r)*e,l=re(a,o);if(Math.abs(l-i.y)>4||ts(a,o)>l+.3)continue;let c={x:a,z:o};va(c,.6,l+1),t.place(c.x,c.z,un(c.x,c.z,l+2));break}(n.state==="wind"||n.state==="strike")&&(Hi=Math.max(0,Hi-1)),n.state="chase",n.cd=.7,St(ce(t.pos.x,t.pos.y+1,t.pos.z),26,{c:[.35,1.1,1],glow:1,size:.09,v:1.6,g:-1,life:.8,spread:.5}),le("ice",.6)}function ro(n){if((n.state==="wind"||n.state==="strike")&&(Hi=Math.max(0,Hi-1)),n.k.yields){n.dead=!0,n.yield=1,n.state="dead",D.res+=n.k.res,fl(),M.lock=null,ls=null,rs(null),ks=.15,le("boom",.6),n.a.play("hit-knockback",{loop:!1,speed:.9,fade:.08});for(let e of We)e!==n&&!e.dead&&e.tag===n.kind&&(e.hp=0,ro(e));setTimeout(()=>{n.a.play("sit-ground-idle",{fade:.4})},1500),n.onYield?.();return}if(n.k.flee&&Math.random()<.85){n.dead=!0,n.t=0,n.state="dead",n.run=1,D.res+=n.k.res||5,fl(),M.lock===n&&(M.lock=null),n.a.play("hit-knockback",{loop:!1,speed:1.3,fade:.06}),le("cackle",.8),St(ce(n.a.pos.x,n.a.pos.y+.8,n.a.pos.z),7,{c:[.75,.78,.82],size:.05,v:3,up:3,g:9,life:1}),n.onDead?.();return}n.dead=!0,n.t=0,n.state="dead",D.res+=n.k.res||5,fl(),n.a.play(n.k.beast?"death":n.k.boss?"death-b":Math.random()<.5?"death-c":"death-b",{loop:!1,speed:n.k.beast?1.3:1.35,fade:.1}),M.lock===n&&(M.lock=null),le(n.k.beast?"growl":n.k.snd||(n.k.bl?"fall":"ice")),n.k.boss&&(ls=null,rs(null),ks=.12,le("boom")),n.onDead?.()}function fl(){let n=0;for(;D.res>=u0();)D.res-=u0(),D.pts++,n++;n&&(An("Your resolve grows. Spend it at any hearth."),le("level"))}var u0=()=>40+18*(D.pts+D.lv.hp+D.lv.st+D.lv.atk);function qc(n,e,t){if(M.inv>0||he!=="play"||M.dead)return;let i=[.5,1,1.55][D.opt.hard],s=Zt(Math.atan2(e.x-M.a.pos.x,e.z-M.a.pos.z)-M.a.yaw);if(M.block>0&&Math.abs(s)<1.3&&!M.ride){if(M.bt<.24)return le("parry"),ks=.25,M.st=Math.min(no(),M.st+20),St(M.a.bone("hand_r",ce(0,0,0)),18,{c:[3,2.4,1.2],glow:1,size:.04,v:4,life:.35}),"parry";if(M.st-=n*1.1,le("clang"),Xn=.2,M.st>0){M.v.addScaledVector(hs(M.a.yaw),-3);return}M.st=0,M.block=0}if(D.hp-=n*i,M.hurt=1,M.inv=.5,Xn=Math.max(Xn,t?.6:.35),le("hurt"),M.a.fx.x=.8,M.ride&&A0(),D.hp<=0)return T3();let r=Math.max(.3,Ne(M.a.pos.x,M.a.pos.z,e.x,e.z));M.v.set((M.a.pos.x-e.x)/r*(t?8:4),t?3:0,(M.a.pos.z-e.z)/r*(t?8:4)),(t||M.mode!=="act")&&(M.mode="down",M.act=null,M.t=0,M.dl=t?.85:.36,M.a.play(t?"hit-knockback":"hit-chest",{loop:!1,speed:t?1:1.1,fade:.05,again:1})),Uc(D,M,Gi(),no(),ga())}function T3(){M.dead=1,M.busy=!0,M.act=null,M.mode="down",M.a.play("death-b",{loop:!1,speed:1.1,fade:.1}),ks=.3,setTimeout(()=>ir(()=>{M.dead=0,M.busy=!1,M.mode="free",D.hp=Gi(),D.dr=Math.max(D.dr,2);let n=D.found.map(e=>cs[e]).sort((e,t)=>Ne(e[1],e[2],M.a.pos.x,M.a.pos.z)-Ne(t[1],t[2],M.a.pos.x,M.a.pos.z))[0];E0(),kr(n[1]+2.2,n[2]+1.5),M.a.play("idle-a",{fade:0}),An("You wake beside a hearth. Someone has put a blanket over you."),P0()}),1900)}function Xc(){if(!(he!=="play"||M.busy||M.mode!=="free")){if(D.dr<=0)return An("No draughts left. Rest at a hearth.");D.hp>=Gi()-1||(D.dr--,M.dr=1.1,M.a.over("interact",{speed:2.2,at:.4}),le("drink"),setTimeout(()=>{D.hp=Math.min(Gi(),D.hp+55),St(ce(M.a.pos.x,M.a.pos.y+1,M.a.pos.z),14,{c:[.5,2,.7],glow:1,size:.05,g:-1,life:.9,spread:.4})},420))}}var wx=()=>{let n=ce(0,0,0),e=null,t=Rt?.21:.16;Qe.getWorldDirection(n);for(let i of We){if(i.dead)continue;let s=ce(i.a.pos.x,i.a.pos.y+1.1*i.a.scale,i.a.pos.z).sub(Qe.position),r=s.length();s.normalize();let a=Math.acos(ze(s.dot(n),-1,1))*(1+r*.004);r<70&&a<t&&(t=a,e=i)}return e},Yc=()=>{if(!(he!=="play"||M.busy||M.ride||M.mode!=="free"||M.swim||!tn("sword"))){if(D.arrows<=0)return An("No arrows. Rest at a hearth to make more.");if(!M.aim){if(Rt&&D.opt.camh&&!M.lock){let n=Lr(M.a.pos,38,It+Math.PI,1.15);M.snap=n?{e:n,t:.42}:null}M.aim=.01,M.a.over("bow-pull-hold",{loop:!0,hold:!0,fade:.18}),xa("bow")}}};function Zc(){if(!M.aim)return;let n=M.aim>.32;if(M.aim=0,n&&he==="play"){D.arrows--;let e=M.a.bone("hand_l",ce(0,0,0)),t=ce(0,0,0),i=M.lock&&!M.lock.dead?M.lock:null;if(i||(i=wx()),i){let s=e.distanceTo(i.a.pos),r=s/46;t.set(i.a.pos.x+(i.vx||0)*r,i.a.pos.y+1.05*i.a.scale+4.9*r*r*.6,i.a.pos.z+(i.vz||0)*r).sub(e).normalize()}else Qe.getWorldDirection(t),t.y+=.03,t.normalize();eo(e,t,46,30*nd(),!0),M.a.over("bow-release",{speed:1.6,fade:.05}),le("bow")}else M.a.unover();setTimeout(()=>{M.aim||xa("sword")},420)}function eo(n,e,t,i,s,r="arrow"){let a=h0.find(o=>o.off&&o.kind===r);if(!a){let o=r==="arrow"?ci.arrow():r==="pot"?ci.pan():new Xe().ball(.16,r==="ember"?[1,.5,.15]:[.6,.9,1],2,H(0,0,0,0,0,0,[1,1,2.2])).mesh({cast:!1});o.matrixAutoUpdate=!0,$e.add(o),a={m:o,kind:r,p:ce(0,0,0),v:ce(0,0,0)},h0.push(a)}a.off=!1,a.m.visible=!0,a.p.copy(n),a.v.copy(e).multiplyScalar(t),a.d=i,a.mine=s,a.t=4,a.g=r==="arrow"?6:r==="pot"?9:0,a.stuck=0}function E3(n){for(let e of h0){if(e.off)continue;if(e.t-=n,e.t<0){e.off=!0,e.m.visible=!1;continue}if(e.stuck)continue;e.v.y-=e.g*n;let t=Math.ceil(e.v.length()*n/.6);for(let i=0;i<t&&!e.off&&!e.stuck;i++){if(e.p.addScaledVector(e.v,n/t),e.mine)for(let s of We){if(s.dead)continue;let r=s.a.pos.y+1*s.a.scale*(s.k.beast?.6:1);if(Ne(s.a.pos.x,s.a.pos.z,e.p.x,e.p.z)<s.r+.35&&Math.abs(e.p.y-r)<1.15*s.a.scale){io(s,e.d,e.kind==="ember",e.kind==="ember"?e.p:M.a.pos),e.off=!0,e.m.visible=!1,e.kind==="ember"?fx(e.p,e.d*.6,s):le("arrow");break}}else if(e.p.distanceTo(st.set(M.a.pos.x,M.a.pos.y+1,M.a.pos.z))<.75){let s=qc(e.d,e.p);e.off=!0,e.m.visible=!1,e.kind==="pot"?le("clang"):e.kind!=="arrow"&&St(e.p,10,{c:e.kind==="ember"?[3,1,.2]:[.7,1.4,2],glow:1,size:.06})}!e.off&&e.p.y<re(e.p.x,e.p.z)&&(e.kind==="arrow"?(e.stuck=1,e.t=2.5):(e.off=!0,e.m.visible=!1,e.mine&&e.kind==="ember"?fx(e.p,e.d*.6):St(e.p,8,{c:[.8,.9,1],size:.08}),e.kind==="pot"&&le("clang",.7)))}e.m.position.copy(e.p),st.copy(e.p).add(e.v),e.m.lookAt(st),e.kind==="pot"?e.m.rotateX(di*14):e.kind!=="arrow"&&Math.random()<.6&&St(e.p,1,{c:e.kind==="ember"?[2.5,.8,.15]:[.5,1,1.5],glow:1,size:.07,v:.3,up:0,g:0,life:.35})}}function fx(n,e,t){le("fire"),le("boom",.22),Xn=Math.max(Xn,.22),Ar(ce(n.x,re(n.x,n.z)+.15,n.z),3.4,.45,[2.4,.9,.2]),St(n,30,{c:[3,1,.18],glow:1,size:.13,v:4.2,up:1.6,g:-1,life:.75,spread:.3}),St(n,8,{c:[.25,.22,.2],size:.3,v:1.2,up:1.6,a:.4,grow:1.6,life:1.3});for(let i of We){if(i.dead)continue;Ne(i.a.pos.x,i.a.pos.z,n.x,n.z)-i.r<3.4&&(i!==t&&io(i,e,!1,n),i.dead||(i.burn=2.6))}}function vl(){if(he!=="play"||M.busy||M.ride||M.swim||M.mode!=="free")return;if(!tn("bridge"))return An("Your hands are only hands, for now.");if(M.em<1)return An("The ember needs a breath or two.");M.em--,M.combat=Math.max(M.combat,2);let n=M.lock&&!M.lock.dead?M.lock:Lr(M.a.pos,30,It+Math.PI,.75);n&&(M.a.yaw=M.face=Math.atan2(n.a.pos.x-M.a.pos.x,n.a.pos.z-M.a.pos.z)),M.a.over("spell-simple-shoot",{speed:.9,fade:.07}),le("fire",.5);let e=M.a.bone("hand_l",ce(0,0,0));St(e,10,{c:[3,1.1,.2],glow:1,size:.08,v:.8,life:.3,g:-1}),setTimeout(()=>{if(M.dead)return;let t=M.a.bone("hand_l",ce(0,0,0)),i=ce(0,0,0);if(n&&!n.dead){let s=Ne(n.a.pos.x,n.a.pos.z,t.x,t.z)/26;i.set(n.a.pos.x+n.vx*s,n.a.pos.y+.85*n.a.headY*n.a.scale*.8,n.a.pos.z+n.vz*s).sub(t).normalize()}else Qe.getWorldDirection(i),i.y+=.06,i.normalize();eo(t,i,26,40*nd(),!0,"ember"),le("swing",.6)},150)}var Hi=0,A3={husk:{m:"husk",hp:48,dmg:13,sp:2.7,walk:"zombie-walk",run:"zombie-run",rs:3.4,idle:"zombie-idle",gear:"axe",atk:[["sword-attack",1.35,.68,2.3],["zombie-scratch",1.35,.62,2]],poise:2,res:7},guard:{m:"huskg",hp:98,dmg:19,sp:2.9,walk:"walk",run:"jog",rs:3.3,idle:"idle-shield",gear:"rimeblade",atk:[["sword-regular-c",1.25,.55,2.5],["two-handed-horizontal-swing",1.35,.62,2.6]],block:.38,poise:3,res:13},archer:{m:"husk",hp:40,dmg:12,sp:2.4,walk:"zombie-walk",run:"jog",rs:3.3,idle:"idle-a",gear:"bow",far:1,atk:[["bow-pull-hold",1,1,22]],poise:1,res:8},gobsneak:{m:"gobsneak",hp:30,dmg:9,sp:4.4,walk:"walk-stealth",run:"run-stealth",rs:3.6,idle:"crouch-idle",gear:"dagger",atk:[["dagger-stab",1.6,.2,1.9,4],["melee-hook",.8,.34,1.8,3]],poise:1,res:6,flee:1,bl:[.42,.46,.22],snd:"cackle"},gobbow:{m:"gobbow",hp:27,dmg:9,sp:3.4,walk:"walk-stealth",run:"run-stealth",rs:3.6,idle:"idle-a",gear:"bow",far:1,atk:[["bow-pull-hold",1.2,.9,20]],poise:1,res:6,flee:1,bl:[.42,.46,.22],snd:"cackle"},gobbrute:{m:"gobbrute",scale:1.32,hp:96,dmg:20,sp:3,walk:"walk-large",run:"jog",rs:3.3,idle:"idle-a",gear:"cudgel",atk:[["two-handed-overhead-slam",1.15,.5,2.9,3],["two-handed-horizontal-swing",1.15,.3,2.8,3]],poise:4,res:14,r:.6,flee:1,bl:[.42,.46,.22],snd:"cackle"},troll:{m:"troll",scale:1.9,hp:220,dmg:30,sp:2.7,walk:"walk-large",run:"walk-large",rs:2.7,idle:"idle-a",gear:"trunk",atk:[["two-handed-overhead-slam",.85,.72,4.3,2,"slam"],["two-handed-horizontal-swing",.8,.45,4.4,2]],poise:7,res:32,r:1,bl:[.46,.46,.42],snd:"roar"},soldier:{m:"soldier",hp:74,dmg:16,sp:3.3,walk:"walk",run:"polearm-run",rs:4,idle:"polearm-idle",gear:"halberd",atk:[["spear-thrust",1.25,.24,3.2,4],["two-handed-horizontal-swing",1.25,.26,3,2]],block:.18,poise:3,res:12,bl:[2.4,1.8,.9],sparks:1,snd:"hurt"},warlock:{m:"warlock",scale:1.05,hp:60,dmg:15,sp:2.3,walk:"walk",run:"walk",rs:1.7,idle:"spell-simple-idle",gear:"flame",hand:"l",far:1,blink:1,atk:[["spell-simple-shoot",.62,.3,20,0,"shards"],["spell-simple-shoot",.62,.3,20,0,"shards"],["two-hand-blast",.4,.42,4,0,"push"]],poise:2,res:17,bl:[.25,.9,.85],sparks:1},gobqueen:{m:"gobqueen",scale:1.28,hp:340,dmg:18,sp:3.1,walk:"walk-large",run:"jog",rs:3.4,idle:"idle-a",gear:"fork",boss:1,yields:1,name:"Queen Mag Snaggle",short:"Queen Mag",poise:7,r:.72,res:70,bl:[.42,.46,.22],atk:[["two-handed-horizontal-swing",1.1,.32,3.3,5],["overhandthrow",1.05,.24,18,0,"pots"],["spear-thrust",1.2,.26,3.4,9],["two-handed-overhead-slam",1,.62,3.6,3,"slam"]]},vesper:{m:"vesper",scale:1.14,hp:560,dmg:21,sp:3.2,walk:"levitate-idle",run:"levitate-idle",rs:3,idle:"levitate-idle",gear:"choir",boss:1,yields:1,float:.42,name:"Vesper, Mistress of the Hollow Choir",short:"Vesper",poise:8,r:.5,res:110,bl:[.25,.9,.85],sparks:1,atk:[["spell-simple-shoot",.6,.32,22,0,"shards"],["two-hand-blast",.34,.55,7.5,0,"frost"],["staff-combo",1.5,.28,3.2,6]]},wolf:{m:"wolf",hp:34,dmg:10,sp:6,walk:"walk",run:"run",rs:7.2,idle:"idle-alert",beast:1,atk:[["bite",1,.46,2,7]],poise:2,res:5},red:{m:"wolf",tint:[1.7,.95,.72],scale:1.16,hp:58,dmg:14,sp:6.6,walk:"walk",run:"run",rs:7.4,idle:"idle-alert",beast:1,atk:[["bite",1.1,.42,2.1,8]],poise:3,res:9},marrow:{m:"wolf",scale:2.75,tint:[1.55,1.6,1.7],hp:430,dmg:22,sp:6.4,walk:"walk",run:"run",rs:15,idle:"idle-alert",beast:1,boss:1,name:"Old Marrow, the Palewolf",short:"Marrow",poise:9,r:1.35,res:90,atk:[["bite",.95,.48,2.9,9],["jump",1.55,.72,3.4,15,"leap"],["bite",1.2,.38,2.7,6]]},bailiff:{m:"bailiff",scale:1.6,hp:640,dmg:27,sp:2.5,walk:"walk",run:"walk",rs:2.5,idle:"idle-sword",gear:"greataxe",boss:1,name:"The Drowned Bailiff",short:"The Bailiff",poise:10,r:.75,res:120,atk:[["two-handed-horizontal-swing",.95,.86,4,2],["two-handed-overhead-slam",1,.95,4.2,2,"slam"],["sword-regular-c",.95,.7,3.8,3]]},wright:{m:"wright",scale:1.45,hp:720,dmg:28,sp:3.3,walk:"walk",run:"jog",rs:4.6,idle:"idle-a",gear:"hammer",boss:1,name:"The Chainwright",short:"The Chainwright",poise:10,r:.7,res:140,atk:[["sword-attack",1.05,.86,3.6,4],["two-handed-overhead-slam",1.15,.84,3.6,3,"fire"],["sword-regular-c",1.05,.62,3.5,5],["spell-simple-shoot",.8,.34,20,0,"embers"]]},voss:{m:"voss",scale:1.1,cape:[.2,.38,.2],hp:860,dmg:26,sp:3.8,walk:"walk",run:"jog",rs:3.9,idle:"idle-sword",gear:"sceptre",boss:1,name:"Casimir Voss, Regent of Winter",short:"Voss",poise:9,r:.45,res:0,atk:[["spear-thrust",1.35,.56,3.3,12],["two-handed-horizontal-swing",1.35,.6,3,4],["spell-simple-shoot",.75,.36,24,0,"shards"],["sword-regular-c",1.25,.52,2.9,5],["attack-ground-pound",1.5,.95,5.5,0,"frost"]]}};function Rn(n,e,t,i={}){let s=A3[n],r=new li(s.m,{scale:(s.scale||1)*(i.scale||1),tint:s.tint,cape:s.cape,glow:s.bl?0:s.beast?s.boss?1:.3:1,idle:s.idle}),a={x:e,z:t};if(va(a,.6,re(e,t)+1),r.place(a.x,a.z),r.pos.y=un(a.x,a.z,re(a.x,a.z)+4),r.yaw=Math.random()*6,s.gear){let l=ci[s.gear](),c=s.gear==="bow"||s.hand==="l";r.hold("w",l,c?"hand_l":"hand_r",Rs[s.gear==="bow"?"bow":c?"l":"r"])}r.kh=s.float||0;let o={a:r,k:s,kind:n,hp:s.hp*(s.boss?[.7,1,1.25][D.opt.hard]:1),max:s.hp*(s.boss?[.7,1,1.25][D.opt.hard]:1),state:"idle",t:Math.random()*2,cd:1+Math.random(),home:ce(a.x,0,a.z),r:s.r||.42*(s.beast?1.3:1),poise:s.poise,side:Math.random()<.5?-1:1,vx:0,vz:0,...i};return We.push(o),o}var E0=()=>{Hi=0;for(let n of We.splice(0))n.a.dispose();ls=null,rs(null)};function R3(n,e){if(n.gone)return;let t=n.a,i=M.a.pos,s=n.k;if(n.burn>0&&!n.dead&&(n.burn-=e,n.bt2=(n.bt2||0)-e,Math.random()<.5&&St(ce(t.pos.x,t.pos.y+.7*t.scale,t.pos.z),1,{c:[3,1,.2],glow:1,size:.12,v:.6,up:1.4,g:-1,life:.5,spread:.3*t.scale}),n.bt2<0&&(n.bt2=.5,n.hp-=4*nd(),t.fx.x=.5,n.hp<=0)))return ro(n);if(n.yield){t.pos.y=Te(t.pos.y,un(t.pos.x,t.pos.z,t.pos.y+1),Math.min(1,e*6)),t.look=null;return}if(n.run){if(n.t+=e,n.t>.75){let T=Math.atan2(t.pos.x-i.x,t.pos.z-i.z);n.t-e<=.75&&t.play("sprint",{speed:1.25,fade:.12}),t.yaw+=Zt(T-t.yaw)*Math.min(1,e*9),t.pos.x+=Math.sin(t.yaw)*7.4*e,t.pos.z+=Math.cos(t.yaw)*7.4*e,va(t.pos,.4,t.pos.y+.5)}t.pos.y=Te(t.pos.y,un(t.pos.x,t.pos.z,t.pos.y+1),Math.min(1,e*10)),n.t>3.4&&(t.fx.y+=e*1.6,t.fx.y>1&&(t.dispose(),n.gone=1));return}if(n.dead){n.t+=e;let T=un(t.pos.x,t.pos.z,t.pos.y+1);t.pos.y=Te(t.pos.y,T,Math.min(1,e*8)),n.t>(s.boss?2.6:1.9)&&(t.fx.y+=e*(s.boss?.35:.7),Math.random()<.5&&St(ce(t.pos.x,t.pos.y+.5*t.scale,t.pos.z),s.boss?3:1,{c:[.85,.93,1],size:.09,spread:.5*t.scale,g:-.5,life:1.2,a:.6}),t.fx.y>1&&(t.dispose(),n.gone=1));return}n.grace=Math.max(0,(n.grace||0)-e);let r=i.x,a=i.z,o=null;n.taunt&&!n.taunt.gone&&(n.tt=(n.tt||0)-e)>0&&(r=n.taunt.a.pos.x,a=n.taunt.a.pos.z,o=n.taunt);let l=r-t.pos.x,c=a-t.pos.z,h=Math.hypot(l,c),d=s.boss?40:n.alert?46:s.beast?26:20,u=Ne(t.pos.x,t.pos.z,n.home.x,n.home.z),f=0,p=0,v=s.idle,g=1,m=null,x=he!=="play"||M.dead||n.sleep||!s.boss&&Ne(i.x,i.z,zn[0],zn[1])<27;if(x&&n.on&&!n.sleep&&he==="play"&&(n.on=!1,(n.state==="wind"||n.state==="strike")&&(Hi=Math.max(0,Hi-1),n.state="chase")),x||!n.on&&h>d||n.on&&h>70||n.on&&!s.boss&&u>75)n.on&&(h>70||u>75)&&(n.on=!1),!x&&u>4&&(m=Math.atan2(n.home.x-t.pos.x,n.home.z-t.pos.z),f=Math.sin(m)*1.4,p=Math.cos(m)*1.4,v=s.walk);else{if(!n.on){n.on=!0;for(let T of We)T!==n&&!T.dead&&Ne(T.a.pos.x,T.a.pos.z,t.pos.x,t.pos.z)<15&&(T.alert=1);s.beast&&Math.random()<.5&&le("growl"),s.snd&&Math.random()<.6&&le(s.snd,s.snd==="roar"?.6:.5),s.boss&&!ls&&(ls=n,rs(s.name),le("roar"))}if(n.t-=e,n.cd-=e,M.combat=3,n.state==="stun")f=n.kx||0,p=n.kz||0,n.kx*=1-e*5,n.kz*=1-e*5,v=null,n.t<=0&&(n.state="chase");else if(n.state==="wind"){if(v=null,m=Math.atan2(l,c),!n.gl&&n.t<.2){n.gl=1;let T=s.beast?t.bone("head",ce(0,0,0)):t.bone(n.at[0]==="spell-simple-shoot"?"hand_l":"hand_r",ce(0,0,0));St(T,3,{c:[3,2.4,1.4],glow:1,size:.1*Math.sqrt(t.scale),v:.3,g:0,up:0,life:.22,spread:.05})}n.t<=0&&(n.state="strike",n.t=n.at[1]*1,n.did=0,n.ct=0)}else if(n.state==="strike"){v=null,n.ct+=e;let T=n.at,w=T[2],A=t.r.clips[T[0]].len/T[1];if(n.ct<w&&T[4]){let C=T[4]*(T[5]==="leap"?1:jt(0,.3,n.ct/w));if(h>n.r+1||T[5]==="leap"){let I=n.lf??t.yaw;f=Math.sin(I)*C,p=Math.cos(I)*C}T[5]!=="leap"&&(m=Math.atan2(l,c))}!n.did&&n.ct>=w&&(n.did=1,C3(n,T,h,l,c,o)),n.ct>=A-.12&&(n.state="chase",n.cd=(s.boss?.55+Math.random()*.9:1.1+Math.random()*1.5)*(s.boss&&n.hp<n.max*.5?.65:1),Hi=Math.max(0,Hi-1),n.side=Math.random()<.5?-1:1)}else{let T=s.far?22:s.atk[0][3]+n.r-.45;m=Math.atan2(l,c);let w=Hi<(s.boss?9:D.opt.hard+1);if(s.far&&h<8&&(f=-l/h*s.sp*.8,p=-c/h*s.sp*.8,v="walk-backwards"),n.cd<=0&&h<T+(s.boss?3.2:.6)&&(w||s.boss)){let A=s.atk.filter(C=>C[3]+n.r+(C[4]?C[4]*.28:0)>h-.2);s.boss&&h>7&&(A=s.atk.filter(C=>C[3]>9||C[5]==="leap")),A.length||(A=[s.atk[0]]),n.at=A[Math.random()*A.length|0],n.state="wind",n.gl=0,n.t=s.boss?.16:.26,n.lf=Math.atan2(l,c),Hi++,t.play(n.at[0],{loop:n.at[0]==="bow-pull-hold",speed:n.at[1],fade:.1,again:1}),s.beast?le("growl",.6):le("swing",.4)}else if(h>T+(w||s.boss?0:2.6)){let A=h>9||s.beast||s.boss?s.sp*(s.boss&&h>14?1.7:1):s.sp*.72,C=m;!w&&h<8&&(C+=n.side*.9),f=Math.sin(C)*A,p=Math.cos(C)*A,v=A>s.sp*.9?s.run:s.walk}else{let A=s.beast?2.6:1.05;f=Math.cos(m)*n.side*A,p=-Math.sin(m)*n.side*A,v=s.beast?"walk":s.boss?s.walk:n.side>0?"strafe-left":"strafe-right",g=s.beast?1.4:.9,Math.random()<e*.35&&(n.side*=-1)}}}for(let T of We){if(T===n||T.dead)continue;let w=t.pos.x-T.a.pos.x,A=t.pos.z-T.a.pos.z,C=Math.hypot(w,A),I=n.r+T.r+.35;C<I&&C>.01&&(f+=w/C*(I-C)*6,p+=A/C*(I-C)*6)}let _=Ne(t.pos.x,t.pos.z,i.x,i.z),y=n.r+.42;if(_<y&&_>.01&&!M.ride){let T=y-_;t.pos.x+=(t.pos.x-i.x)/_*T*(s.boss?.2:.6),t.pos.z+=(t.pos.z-i.z)/_*T*(s.boss?.2:.6)}n.vx=Te(n.vx,f,Math.min(1,e*8)),n.vz=Te(n.vz,p,Math.min(1,e*8)),t.pos.x+=n.vx*e,t.pos.z+=n.vz*e,va(t.pos,Math.min(n.r,.8),t.pos.y+.5);let b=un(t.pos.x,t.pos.z,t.pos.y+1.2),S=b+(s.float?s.float*(n.on?1:.4)+Math.sin(di*1.7)*.08:0);if(n.state==="strike"&&n.at?.[5]==="leap"&&(S+=Math.sin(ze(n.ct/n.at[2])*Math.PI)*1.7),t.pos.y=Te(t.pos.y,S,Math.min(1,e*(S>b?14:10))),m!==null&&(t.yaw+=Zt(m-t.yaw)*Math.min(1,e*(s.boss?3.4:7))),t.look=n.on?ce(i.x,i.y+1.5,i.z):null,n.kind==="vesper"&&Math.random()<e*22&&St(ce(t.pos.x,t.pos.y+.1,t.pos.z),1,{c:[.35,1,.95],glow:1,size:.08,v:.4,up:.5,g:-.4,life:1,spread:.5}),v){let T=Math.hypot(n.vx,n.vz),w=v===s.run?s.rs:v==="walk"?s.beast?2.1*t.scale:1.5*t.scale:1.3;t.play(v,{speed:T>.3?ze(T/w,.6,1.9)*g:1,fade:.2})}s.boss&&n.on&&rs(s.name,n.hp/n.max),n.dots&&n.hp<n.max*.5&&(n.dots=0,n.half?.())}function C3(n,e,t,i,s,r){let a=n.a,o=n.k,l=e[5],c=a.pos.y;if(e[0]==="bow-pull-hold"){let d=a.bone("hand_l",ce(0,0,0)),u=t/30,f=ce(M.a.pos.x+M.v.x*u*.6,M.a.pos.y+1.1+3*u*u*.8,M.a.pos.z+M.v.z*u*.6).sub(d).normalize();eo(d,f,30,o.dmg,!1),le("bow");return}if(l==="shards"||l==="embers"){let d=o.boss?n.hp<n.max*.5?5:3:1,u=a.bone(e[0]==="spell-simple-shoot"?"hand_l":"hand_r",ce(0,0,0));for(let f=0;f<d;f++)setTimeout(()=>{if(n.dead||he!=="play")return;let p=ce(M.a.pos.x+M.v.x*.3,M.a.pos.y+1,M.a.pos.z+M.v.z*.3).sub(u);p.applyAxisAngle(ce(0,1,0),(f-(d-1)/2)*.16).normalize(),eo(u,p,15,o.dmg*.62,!1,l==="embers"?"ember":"shard"),le(l==="embers"?"fire":"ice")},f*90);return}if(l==="pots"){let d=n.hp<n.max*.5?3:2;for(let u=0;u<d;u++)setTimeout(()=>{if(n.dead||he!=="play")return;let f=a.bone("hand_r",ce(0,0,0)),p=Math.max(3,Ne(f.x,f.z,M.a.pos.x,M.a.pos.z)),v=p/15,g=ce(M.a.pos.x+M.v.x*v*.7-f.x,M.a.pos.y+1.1-f.y+4.5*v*v,M.a.pos.z+M.v.z*v*.7-f.z).multiplyScalar(1/v),m=g.length();eo(f,g.divideScalar(m),m,o.dmg*.7,!1,"pot"),le("swing")},u*260);return}if(le(o.boss?"heavy":"swing",.8),l){let d=hs(a.yaw),u=ce(a.pos.x+d.x*(l==="frost"||l==="leap"||l==="push"?0:2.6),c+.1,a.pos.z+d.z*(l==="frost"||l==="leap"||l==="push"?0:2.6)),f=l==="frost"?8.5:l==="leap"?4.2:l==="push"?4.4:o.boss?5.2:4;u.y=re(u.x,u.z)+.1,Ar(u,f,.65,l==="fire"?[2.2,.8,.2]:[.7,1.2,1.6]),St(u,34,{c:l==="fire"?[2.4,.8,.15]:o.bl&&l==="slam"?[.42,.37,.3]:[.85,.92,1],glow:l==="fire"?1:0,size:.16,v:5,up:2.4,life:.9,flat:1,spread:1.2}),le("boom",.5),le(l==="fire"?"fire":"ice"),Xn=.7,Ne(u.x,u.z,M.a.pos.x,M.a.pos.z)<f&&M.a.pos.y-u.y<1&&qc(o.dmg*(l==="leap"?1:.95),u,!0);return}if(r){t<e[3]+n.r+.4&&r.a.over("hit-chest",{speed:1.2});return}let h=Math.abs(Zt(Math.atan2(i,s)-a.yaw));t<e[3]+n.r&&h<1.15&&Math.abs(M.a.pos.y-c)<2.2*a.scale&&qc(o.dmg,a.pos,o.boss&&e===o.atk[0])==="parry"&&(n.poise-=3,(!o.boss||n.poise<=0)&&(n.state="stun",n.t=o.boss?1.8:1.3,n.poise=o.poise,a.play(o.beast?"idle-alert":"idle-hurt",{fade:.08}),Hi=Math.max(0,Hi-1)))}var I3={sefa:{far:1,gear:"bow",dmg:15},brannoch:{gear:"maul",dmg:24},orrin:{far:1,mage:1,gear:"staff",dmg:24},grumbold:{gear:"trunk",scale:1.95,dmg:46,r:1.6,run:"walk-large",rk:1.6,slam:1},captain:{gear:"sword",off:"kite",dmg:20,quick:1},warden:{gear:"sword",off:"kite",dmg:15,quick:1},gobbrute:{gear:"cudgel",scale:1.32,dmg:18},gobsneak:{gear:"dagger",dmg:9,quick:1},tansy:{}};function Vc(n,e,t,i={}){let s=I3[n]||{},r=new li(n,{cape:i.cape,scale:s.scale});r.place(e,t),r.pos.y=un(e,t,re(e,t)+3);let a={a:r,kind:n,L:s,cd:1+Math.random(),off:i.off||2.6,...i};return s.gear&&r.hold("w",ci[s.gear](),s.gear==="bow"?"hand_l":"hand_r",Rs[s.gear==="bow"?"bow":"r"]),s.off&&r.hold("o",ci[s.off](),"hand_l",Mx),Ot.push(a),a}var Mx=H(.07,-.055,.03,.1,0,-1.5);function P3(n,e){let t=n.a,i=M.a.pos,s=Ne(t.pos.x,t.pos.z,i.x,i.z),r="idle-a",a=0,o=0,l=0,c=null;n.cd-=e,n.busy>0&&(n.busy-=e,r=null);let h=he==="play"&&!n.still?Lr(t.pos,n.L.far?24:n.siege?17:11):null;if(h&&n.on!==!1&&!h.sleep){let u=h.a.pos.x-t.pos.x,f=h.a.pos.z-t.pos.z,p=Math.hypot(u,f);if(c=Math.atan2(u,f),n.L.mage)p<6&&!(n.busy>0)?(a=-u/p*2,o=-f/p*2,r="walk-backwards"):n.cd<0&&!(n.busy>0)?(n.cd=3.4+Math.random()*1.4,n.busy=1.1,t.play("spell-simple-shoot",{loop:!1,speed:.55,fade:.12,again:1}),setTimeout(()=>{if(h.dead||!Ot.includes(n))return;let v=t.bone("hand_l",ce(0,0,0)),g=p/24;eo(v,ce(h.a.pos.x+h.vx*g,h.a.pos.y+.8*h.a.headY*h.a.scale,h.a.pos.z+h.vz*g).sub(v).normalize(),24,n.L.dmg,!0,"ember"),le("fire",.5)},420)):n.busy>0||(r="idle-a");else if(n.kind==="sefa")p<7&&!n.busy?(a=-u/p*2.4,o=-f/p*2.4,r="walk-backwards"):n.cd<0&&!(n.busy>0)?(n.cd=2.7+Math.random(),n.busy=1,t.play("bow-pull-hold",{fade:.15}),setTimeout(()=>{if(h.dead||!Ot.includes(n))return;let v=t.bone("hand_l",ce(0,0,0)),g=p/44;eo(v,ce(h.a.pos.x+h.vx*g,h.a.pos.y+1*h.a.scale*(h.k.beast?.7:1)+2.6*g*g,h.a.pos.z+h.vz*g).sub(v).normalize(),44,15,!0),le("bow",.6),t.play("bow-release",{loop:!1,speed:1.5,fade:.05})},720)):n.busy>0||(r="idle-sword");else{let v=(n.L.r||0)*.9+2.2+h.r,g=n.L.rk?.75:1;if(p>v)a=u/p*4.8*g,o=f/p*4.8*g,r=n.L.run||"jog";else if(n.cd<0&&!(n.busy>0)){n.cd=2.6+Math.random(),n.busy=1.35;let m=Math.random()<.5,x=n.L.quick;t.play(x?m?"sword-regular-a":"sword-regular-c":m&&!n.L.slam?"two-handed-horizontal-swing":"two-handed-overhead-slam",{loop:!1,speed:x?1.2:n.L.slam?1:1.25,fade:.12,again:1}),setTimeout(()=>{if(Ot.includes(n)){if(n.L.slam){let _=hs(t.yaw),y=t.pos.x+_.x*2.6,b=t.pos.z+_.z*2.6;Ar(ce(y,re(y,b)+.1,b),4,.5,[.9,.8,.6]),St(ce(y,re(y,b)+.2,b),18,{c:[.45,.4,.33],size:.16,v:4,up:2.4,life:.8,flat:1}),le("boom",.35);for(let S of We)!S.dead&&Ne(S.a.pos.x,S.a.pos.z,y,b)<3.6+S.r&&(io(S,n.L.dmg,!0,t.pos),S.taunt=n,S.tt=3);return}!h.dead&&Ne(t.pos.x,t.pos.z,h.a.pos.x,h.a.pos.z)<v+1&&(io(h,n.L.dmg||24,!x||!m,t.pos),h.taunt=n,h.tt=3.5)}},x?m?300:560:n.L.slam?780:700)}else n.busy>0||(r="idle-sword")}}else if(!n.still&&he!=="talk"){let u=n.off;if(s>u+(n.go?0:1.6)){n.go=1;let f=Math.atan2(i.x-t.pos.x,i.z-t.pos.z);l=s>14?8.6:s>6?6.4:s>3.6?4.6:2.2,M.ride&&(l=Math.max(l,s>7?13:7)),a=Math.sin(f)*l,o=Math.cos(f)*l,c=f,r=n.L.run&&l<=5.6?n.L.run:l>5.6?"sprint":l>3?"jog":"walk"}else n.go=0;if(s>70||s>34&&Math.abs(i.y-t.pos.y)>14){let f=hs(It);t.place(i.x+f.x*9+n.off,i.z+f.z*9),t.pos.y=un(t.pos.x,t.pos.z,i.y+3)}}for(let u of Ot)if(u!==n){let f=t.pos.x-u.a.pos.x,p=t.pos.z-u.a.pos.z,v=Math.hypot(f,p),g=1.2+((n.L.r||0)+(u.L.r||0))*.7;v<g&&v>.01&&(a+=f/v*2,o+=p/v*2)}s<.8&&s>.01&&(a-=(i.x-t.pos.x)/s*2,o-=(i.z-t.pos.z)/s*2),(!n.still||h)&&(t.pos.x+=a*e,t.pos.z+=o*e,va(t.pos,.35,t.pos.y+.5));let d=Math.max(un(t.pos.x,t.pos.z,t.pos.y+1.2),ts(t.pos.x,t.pos.z)-1.15);if(t.pos.y=Te(t.pos.y,d,Math.min(1,e*12)),c!==null&&(t.yaw+=Zt(c-t.yaw)*Math.min(1,e*8)),he==="talk"?t.look||(t.look=ce(i.x,i.y+1.55,i.z)):t.look=s<6?ce(i.x,i.y+1.6,i.z):null,r==="idle-a"&&n.L.gear==="sword"&&M.combat>0&&(r="idle-shield"),r&&he!=="talk"){let u=Math.hypot(a,o);t.play(n.still&&!h?n.idle||"idle-a":r,{speed:r==="sprint"?ze(u/6.6,.8,1.9):r==="jog"?ze(u/3.5,.8,1.8):r==="walk"?u/1.55:r==="walk-large"?ze(u/2.6,.7,2):1})}}function xl(){if(he!=="play"||M.busy||!tn("ilse"))return;if(M.ride)return A0();le("whistle"),M.a.over("greeting",{speed:2.4,at:.8}),Cn||(Cn={a:new li("elk",{scale:1.08}),v:0,s:"far"},Cn.a.r.clips.idle);let n=M.a.pos,e=hs(It);if(Ne(Cn.a.pos.x,Cn.a.pos.z,n.x,n.z)>45){let t=n.x+e.x*20+e.z*6,i=n.z+e.z*20-e.x*6;Cn.a.place(t,i)}Cn.s="come"}function Sx(){Cn&&(M.ride=Cn,Cn.s="ride",M.mode="free",M.act=null,M.aim=0,xa(null),M.a.play("mount-idle",{fade:.25}),Cn.a.yaw=Cn.a.yaw,le("roll"),Wc=Math.max(Wc,5.8))}function A0(){if(!M.ride)return;let n=M.ride;M.ride=null,n.s="stay";let e=hs(n.a.yaw+1.57);M.a.pos.set(n.a.pos.x+e.x*1.1,n.a.pos.y+.2,n.a.pos.z+e.z*1.1),M.v.set(0,0,0),M.a.lean=0,xa("sword"),M.a.play("idle-a")}function L3(n){let e=Cn;if(!e)return;let t=e.a;if(e.s==="ride"){let[s,r]=Jc(),a=Math.min(1,Math.hypot(s,r)),o=(Si.ShiftLeft||Si.ShiftRight||Pr.run)&&M.st>1,l=re(t.pos.x,t.pos.z),c=a>.1?o?15.5:7.4:0;if(ts(t.pos.x,t.pos.z)>l+.7&&(c=Math.min(c,3.4)),e.v=Te(e.v,c,Math.min(1,n*(c>e.v?1.7:2.8))),a>.1){let p=Math.atan2(s,r),v=Zt(p-t.yaw);t.yaw+=ze(v,-2.6*n*(1.5-e.v/24),2.6*n*(1.5-e.v/24)),t.lean=Te(t.lean,ze(-v*.1*e.v/9,-.16,.16),n*5)}else t.lean=Te(t.lean,0,n*5);let h=hs(t.yaw);(re(t.pos.x+h.x*1.6,t.pos.z+h.z*1.6)-l)/1.6>1.05&&(e.v=Math.min(e.v,1.2)),t.pos.x+=h.x*e.v*n,t.pos.z+=h.z*e.v*n;let u=t.pos.x,f=t.pos.z;va(t.pos,.75,t.pos.y+.6),Math.hypot(t.pos.x-u,t.pos.z-f)>e.v*n*.6&&(e.v*=.6),t.pos.y=Te(t.pos.y,Math.max(un(t.pos.x,t.pos.z,t.pos.y+1.4),ts(t.pos.x,t.pos.z)-1.25),Math.min(1,n*13)),M.a.pos.set(t.pos.x-h.x*.02,t.pos.y+.6*t.scale+Math.abs(Math.sin(t.A.t*(e.v>9?7.5:4.7)))*.05*Math.min(1,e.v/5),t.pos.z-h.z*.02),M.a.yaw=t.yaw,M.a.lean=t.lean,M.v.set(h.x*e.v,0,h.z*e.v),o&&a>.1&&(M.st=Math.max(0,M.st-n*4)),e.hf=(e.hf||0)+e.v*n,e.hf>(e.v>9?2.6:1.5)&&(e.hf=0,le("hoof",.9),(Qi(t.pos.x,t.pos.z)>.3||e.v>9)&&St(ce(t.pos.x,t.pos.y+.1,t.pos.z),3,{c:Qi(t.pos.x,t.pos.z)>.3?[.9,.95,1]:[.4,.33,.25],size:.13,v:1,up:.8,a:.5,grow:1.5}))}else if(e.s==="come"){let s=Ne(t.pos.x,t.pos.z,M.a.pos.x,M.a.pos.z);if(s<2.1)e.s="stay",e.v=0;else{let r=Math.atan2(M.a.pos.x-t.pos.x,M.a.pos.z-t.pos.z);t.yaw+=Zt(r-t.yaw)*Math.min(1,n*5),e.v=Te(e.v,s>9?11:s>4?5:2.6,n*3.4),t.pos.x+=Math.sin(t.yaw)*e.v*n,t.pos.z+=Math.cos(t.yaw)*e.v*n,va(t.pos,.7,t.pos.y+.6),t.pos.y=Te(t.pos.y,un(t.pos.x,t.pos.z,t.pos.y+1.4),Math.min(1,n*12))}}else e.v=0,t.pos.y=Te(t.pos.y,un(t.pos.x,t.pos.z,t.pos.y+1.4),Math.min(1,n*12));let i=e.v;i<.25?t.play(e.s==="stay"&&Math.sin(di*.13)>.3?"eating":"idle",{fade:.35}):i<3.6?t.play("walk",{speed:i/2,fade:.25}):i<9.5?t.play("trot",{speed:i/6.2,fade:.25}):t.play("run",{speed:i/12.5,fade:.22})}var Zf,f0;function xa(n){if(!M.a)return;let e=tn("sword");Zf||(Zf=ci.sword(),f0=ci.bow()),M.a.hold("s",e?Zf:null,n==="sword"&&e?"hand_r":"spine_02",n==="sword"?Rs.r:H(.1,.12,-.19,1.25,0,.55)),M.a.hold("b",e?f0:null,n==="bow"?"hand_l":"spine_02",n==="bow"?Rs.bow:H(-.04,.05,-.21,0,3.14,.6)),M.armed=n}function Jc(){let n=(Si.KeyD||Si.ArrowRight?1:0)-(Si.KeyA||Si.ArrowLeft?1:0)+Pr.x,e=(Si.KeyW||Si.ArrowUp?1:0)-(Si.KeyS||Si.ArrowDown?1:0)-Pr.y,t=Math.hypot(n,e);t>1&&(n/=t,e/=t);let i=Math.sin(It),s=Math.cos(It);return[-e*i+n*s,-e*s-n*i,t]}function k3(n){let e=M.a,t=he==="play"&&!M.busy;if(M.inv-=n,M.hurt=Math.max(0,M.hurt-n*1.6),M.combat-=n,M.cw=(M.cw||0)-n,M.cw<0&&(M.combo=0),M.dr>0&&(M.dr-=n),M.em<3&&(M.et+=n,M.et>6.5&&(M.et=0,M.em++)),M.ride){e.play("mount-idle",{fade:.2}),M.st=Math.min(no(),M.st+n*6);return}let[i,s,r]=t?Jc():[0,0,0],a=Math.min(1,Math.hypot(i,s)),o=re(e.pos.x,e.pos.z),l=ts(e.pos.x,e.pos.z),c=Cc(e.pos.x,e.pos.z,e.pos.y+.3);M.swim=l-o>1.35&&e.pos.y<l-.9&&c<l-1;let h=0,d=null,u=1,f=t&&M.block>0&&M.mode==="free"&&tn("sword");if(M.block>0?M.bt+=n:M.bt=9,M.mode==="act"){M.t+=n;let T=M.act;if(M.t<T.hit){let w=hs(M.face),A=M.lock||Lr(e.pos,4,M.face,.9),C=A?Ne(A.a.pos.x,A.a.pos.z,e.pos.x,e.pos.z)-A.r:9,I=C<1?0:T.mv;M.v.x=Te(M.v.x,w.x*I,n*14),M.v.z=Te(M.v.z,w.z*I,n*14)}else M.v.x*=1-n*9,M.v.z*=1-n*9;if(!T.done&&M.t>=T.hit&&(T.done=!0,S3(T)),M.t>=T.next){M.mode="free",M.act=null;let w=M.q;M.q=null,w&&Vi(w==="h")}}else if(M.mode==="dodge"){M.t+=n;let T=hs(M.face),w=1-jt(.55,1,M.t/M.dl);if(M.v.x=T.x*M.dv*w,M.v.z=T.z*M.dv*w,M.t>=M.dl&&(M.mode="free",M.q)){let A=M.q;M.q=null,Vi(A==="h")}}else if(M.mode==="down")M.t+=n,M.v.x*=1-n*4,M.v.z*=1-n*4,M.t>=M.dl&&!M.dead&&(M.mode="free");else{let T=(Si.ShiftLeft||Si.ShiftRight||Pr.run)&&a>.3&&M.st>2&&!f&&!M.aim;h=M.swim?2.6:f?1.9:M.aim?1.7:M.dr>0?1.8:T?7.1:4.5,Pr.id!==null&&a<.55&&!T&&(h*=.5),T&&!M.swim&&(M.st-=n*11);let w=1-Math.exp(-n*(M.ground||M.swim?10:2.2));M.v.x+=(i*h-M.v.x)*w,M.v.z+=(s*h-M.v.z)*w;let A=Math.hypot(M.v.x,M.v.z),C=f||M.aim||M.lock&&!T;if(C){let I=M.lock?Math.atan2(M.lock.a.pos.x-e.pos.x,M.lock.a.pos.z-e.pos.z):It+Math.PI;e.yaw+=Zt(I-e.yaw)*Math.min(1,n*14)}else a>.12&&(e.yaw+=Zt(Math.atan2(i,s)-e.yaw)*Math.min(1,n*11));if(M.swim)d=A>.5?"swim-fwd":"swim-idle",u=1;else if(!M.ground&&M.air>.16)d="jump-air";else if(A<.35)d=M.combat>0&&tn("sword")?"idle-sword":M.low?"idle-hurt":"idle-a";else if(C){let I=Zt(Math.atan2(M.v.x,M.v.z)-e.yaw);d=Math.abs(I)<.8?A>2.6?"jog":"walk":Math.abs(I)>2.3?"walk-backwards":I>0?"strafe-left":"strafe-right",u=d==="jog"?A/3.4:A/1.55}else A<2.6?(d=D.hero==="tamsin"?"walk-female":"walk",u=A/1.55):A<5.7?(d="jog",u=A/3.45):(d="sprint",u=A/5.9);f&&!e.L?e.over("sword-block",{loop:!1,hold:!0,fade:.08,at:.25,speed:.01}):!f&&e.L?.n==="sword-block"&&e.unover(),e.play(d,{speed:ze(u,.4,2.1),fade:.16})}M.aim?(M.aim+=n,e.aim=ze(-(Bi-.1)*.8,-.5,.5)):e.aim=0;let p=e.pos.x+M.v.x*n,v=e.pos.z+M.v.z*n,g=un(e.pos.x,e.pos.z,e.pos.y),m=un(p,v,e.pos.y+.2),x=(m-g)/Math.max(Math.hypot(p-e.pos.x,v-e.pos.z),.01),_=1;M.ground&&x>1.05&&m===re(p,v)&&(_=ze(1.9-x,.06,1)),e.pos.x+=M.v.x*n*_,e.pos.z+=M.v.z*n*_,va(e.pos,.36,e.pos.y+.3);let y=un(e.pos.x,e.pos.z,e.pos.y);M.swim?(M.v.y=0,e.pos.y=Te(e.pos.y,l-1.42+Math.sin(di*2)*.04,Math.min(1,n*5)),M.ground=!1,M.air=0):M.ground&&e.pos.y-y<.55&&M.v.y<=0?(e.pos.y=Te(e.pos.y,y,Math.min(1,n*20)),e.pos.y<y-.35&&(e.pos.y=y),M.v.y=0,M.air=0):(M.air=(M.air||0)+n,M.v.y-=20*n,e.pos.y+=M.v.y*n,M.ground=!1,e.pos.y<=y&&(e.pos.y=y,M.ground=!0,M.v.y<-13&&qc((-M.v.y-13)*5,e.pos),M.v.y<-5&&(le("step",2),St(e.pos,6,{size:.12,c:[.8,.85,.9],a:.4,v:1.2,up:.6,grow:1})),M.v.y=0));let b=Math.hypot(M.v.x,M.v.z);if(M.ground&&b>1){if(M.step+=b*n,M.step>(b>5.5?1.9:1.25)){M.step=0;let T=b3(e.pos.x,e.pos.z);le(T,b>5.5?1.4:1),T==="snow"&&b>3&&St(ce(e.pos.x,e.pos.y+.06,e.pos.z),2,{c:[.92,.96,1],size:.07,v:.7,up:.7,a:.55,life:.5})}}else M.swim&&b>1&&Math.random()<n*2&&le("roll",.5);M.st=Math.min(no(),M.st+n*(f?9:M.mode==="free"&&b<6?28:4)),M.combat>0&&M.armed!=="sword"&&!M.aim&&tn("sword")?xa("sword"):M.combat<-6&&M.armed==="sword"&&!M.aim&&M.mode==="free"&&xa(null),M.low=D.hp<Gi()*.28;let S=he==="talk"?null:Object.values(xe).concat(Ot.map(T=>({a:T.a}))).map(T=>[Ne(T.a.pos.x,T.a.pos.z,e.pos.x,e.pos.z),T]).sort((T,w)=>T[0]-w[0])[0];he!=="talk"&&(e.look=M.lock?ce(M.lock.a.pos.x,M.lock.a.pos.y+1.2*M.lock.a.scale,M.lock.a.pos.z):S&&S[0]<4?ce(S[1].a.pos.x,S[1].a.pos.y+1.55,S[1].a.pos.z):null)}function Kc(){if(!(he!=="play"||M.busy)){if(M.ride)return M.ride.v>4,void 0;if(M.swim){M.v.y=0;let n=hs(M.a.yaw);(Cc(M.a.pos.x+n.x,M.a.pos.z+n.z,M.a.pos.y+2.4)>M.a.pos.y||re(M.a.pos.x+n.x*1.4,M.a.pos.z+n.z*1.4)>M.a.pos.y+.4)&&(M.a.pos.y+=2,M.a.pos.x+=n.x*1.1,M.a.pos.z+=n.z*1.1,M.swim=!1);return}M.mode!=="free"||!M.ground||M.st<8||(M.st-=8,M.v.y=6.6,M.ground=!1,M.air=.17,M.a.play("jump-start",{loop:!1,speed:2.6,fade:.05,again:1}),le("swing",.4))}}function $c(){if(M.lock){M.lock=null;return}M.lock=Lr(M.a.pos,22)||null}var r0=null;function id(n,e){let t=null,i=60;for(let s of We)if(!(s.dead||s.sleep||Ne(s.a.pos.x,s.a.pos.z,M.a.pos.x,M.a.pos.z)>32))for(let r of[.4,.9,1.5]){if(st.set(s.a.pos.x,s.a.pos.y+r*s.a.scale,s.a.pos.z).project(Qe),st.z>1)continue;let a=Math.hypot((st.x*.5+.5)*innerWidth-n,(.5-st.y*.5)*innerHeight-e);a<i&&(i=a,t=s)}return t?(M.lock=M.lock===t?null:t,le("ui"),!0):!1}var dx=0,px=0;function sd(){if(!M.a||he==="title"||he==="make")return null;let n=M.a.pos,e=Lr(n,60),t=0;for(let s of We)!s.dead&&!s.sleep&&Ne(s.a.pos.x,s.a.pos.z,n.x,n.z)<24&&t++;let i=Math.min(3,Ne(n.x,n.z,dx,px));return dx=n.x,px=n.z,{armed:tn("sword"),walks:D.step>0,elk:tn("ilse"),ember:tn("bridge"),arrows:D.arrows,dr:D.dr,em:M.em,ride:!!M.ride,swim:M.swim,aim:M.aim,lock:!!(M.lock&&!M.lock.dead),foes:t,near:e?Ne(e.a.pos.x,e.a.pos.z,n.x,n.z)-e.r:99,low:D.hp<Gi()*.55,combat:M.combat>0,use:!!ma,mark:M.aim>0&&!!(M.lock||wx()),moved:i}}var Cr={x:277,z:313,yaw:4.45},Ls=null;async function Tx(){if(!Ls){Ls=new li("stag",{scale:1.9,glow:.25,fine:3.4}),Ls.place(Cr.x,Cr.z),Ls.yaw=Cr.yaw,Ls.play("idle",{fade:0});for(let n=0;n<60&&!(Ls?.ok1&&Ls?.ok2);n++)await new Promise(e=>setTimeout(e,50))}}function z3(){Ls?.dispose(),Ls=null}function D3(n){if(he==="title"){let u=jt(.7,1.5,Qe.aspect),f=Te(70,54,u),p=jt(0,1,Math.sin(di*.05-1.57)*.5+.5),v=re(Cr.x,Cr.z),g=Te(18.5,Te(15.5,11.5,u),p),m=2.25-p*.22;st.set(Cr.x-Math.sin(m)*g,0,Cr.z-Math.cos(m)*g),st.y=Math.max(re(st.x,st.z)+1.5,v+2.1-p*.5),Qe.position.copy(st),Qe.fov!==f&&(Qe.fov=f,Qe.updateProjectionMatrix());let x=Math.tan(f*Math.PI/360),_=Cr.x-st.x,y=Cr.z-st.z,b=Math.hypot(_,y),S=Math.atan2(_,y)+Math.atan(Te(.1,.42,u)*x*Qe.aspect),T=Math.atan2(v+2.35-st.y,b)-Math.atan(Te(.57,-.02,u)*x);Qe.lookAt(st.x+Math.sin(S)*Math.cos(T)*50,st.y+Math.sin(T)*50,st.z+Math.cos(S)*Math.cos(T)*50);return}if(Ct){Ct.t+=n;let u=jt(0,1,ze(Ct.t/Ct.d));st.lerpVectors(Ct.a,Ct.b,u),st.y=Math.max(st.y,re(st.x,st.z)+.6),Ct.cut&&(ja.copy(st),hl.copy(Ct.l),Ct.cut=0),ja.lerp(st,Math.min(1,n*4)),hl.lerp(Ct.l2?ce(0,0,0).lerpVectors(Ct.l,Ct.l2,u):Ct.l,Math.min(1,n*4)),Qe.position.copy(ja),Qe.lookAt(hl);return}let e=M.a.pos,t=M.ride;if(M.lock&&!M.lock.dead&&he==="play"){let u=M.lock.a.pos;Ne(u.x,u.z,e.x,e.z)>30?M.lock=null:(It+=Zt(Math.atan2(e.x-u.x,e.z-u.z)-It)*Math.min(1,n*4.5),Bi=Te(Bi,.16+.05*M.lock.a.scale,n*2))}else if(M.aim&&M.snap){let u=M.snap.e;M.snap.t-=n,st.set(u.a.pos.x,u.a.pos.y+Math.min(1.1,u.a.headY*.74)*u.a.scale,u.a.pos.z).sub(Qe.position);let f=st.length(),p=Zt(Math.atan2(-st.x,-st.z)-It),v=-Math.asin(ze(st.y/f,-.7,.7))-Bi,g=M.snap.t<0;if(u.dead||g&&(performance.now()-(Hc.at||0)<260||Math.abs(p)>.5))M.snap=g&&!u.dead&&Math.abs(p)<.5?M.snap:null;else{let m=Math.min(1,n*(g?5:12));It+=p*m,Bi=ze(Bi+v*m,-.42,1.15)}}else if(Rt&&D.opt.camh&&he==="play"&&!t&&!M.aim&&M.combat>0&&Hc.id===null&&performance.now()-(Hc.at||0)>650&&(r0=Lr(e,13))){let u=Zt(Math.atan2(e.x-r0.a.pos.x,e.z-r0.a.pos.z)-It),f=Math.abs(u);f>.42&&(It+=Math.sign(u)*Math.min(f-.4,n*(1+f*1.25)))}else he==="play"&&Hc.id===null&&!document.pointerLockElement&&Math.hypot(M.v.x,M.v.z)>2.5&&(Pr.id!==null||t)&&(It+=Zt(Math.atan2(-M.v.x,-M.v.z)-It)*Math.min(1,n*(t?1.3:.75)));let i=ls?1.32:1,s=M.aim?2.1:Wc*(t?1.55:1)*i,r=Math.cos(Bi),a=ce(Math.sin(It)*r,Math.sin(Bi),Math.cos(It)*r),o=M.aim?.62:t?0:.28,l=ce(e.x+Math.cos(It)*o,e.y+(t?1.5:1.52)+(M.aim?.12:0),e.z-Math.sin(It)*o),c=s;for(let u=1;u<=9;u++){let f=u/9*s,p=l.x+a.x*f,v=l.y+a.y*f,g=l.z+a.z*f,m=v<re(p,g)+.25;if(!m){for(let x of tl(p,g))if(!(x.k==="d"||v>x.y1||v<x.y0))if(x.k==="r"){if(x.r>.6&&Ne(p,g,x.x,x.z)<x.r+.15){m=!0;break}}else{let _=p-x.x,y=g-x.z;if(Math.abs(_*x.c-y*x.s)<x.hw+.15&&Math.abs(_*x.s+y*x.c)<x.hd+.15){m=!0;break}}}if(m){c=Math.max(.7,f-s/9);break}}M.cz=M.cz===void 0?c:Te(M.cz,c,Math.min(1,n*(c<M.cz?18:3.5))),st.copy(l).addScaledVector(a,M.cz),st.y=Math.max(st.y,re(st.x,st.z)+.28);let h=ts(st.x,st.z);if(h>-900&&(st.y=Math.max(st.y,h+.25)),ja.lerp(st,1-Math.exp(-n*16)),hl.lerp(l,1-Math.exp(-n*20)),Qe.position.copy(ja),Xn>0){Xn=Math.max(0,Xn-n*2.2);let u=Xn*Xn*.13;Qe.position.x+=(Math.random()-.5)*u,Qe.position.y+=(Math.random()-.5)*u,Qe.position.z+=(Math.random()-.5)*u}Qe.lookAt(hl);let d=(M.aim?44:innerWidth<innerHeight?68:56)+(Math.hypot(M.v.x,M.v.z)>8?6:0);Math.abs(Qe.fov-d)>.1&&(Qe.fov=Te(Qe.fov,d,Math.min(1,n*5)),Qe.updateProjectionMatrix())}var rr=n=>()=>(xe[n]||Ot.find(e=>e.kind===n)||We.find(e=>e.kind===n&&!e.gone))?.a,d0={Tansy:()=>(xe.tansyc||xe.tansy||Ot.find(n=>n.kind==="tansy"))?.a,Fennel:rr("fennel"),Dobbin:rr("dobbin"),"Queen Mag":()=>(xe.mag||xe.gobqueen||We.find(n=>n.kind==="gobqueen"&&!n.gone))?.a,Snit:rr("snit"),Grumbold:rr("grumbold"),Orrin:rr("orrin"),Vesper:rr("vesper"),"Captain Harrow":rr("captain"),Warden:rr("ward1"),"Pip Underleaf":rr("pip"),"Nettie Moss":rr("nettie"),Rook:()=>M.a,Osric:()=>xe.osric?.a,Ilse:()=>xe.ilse?.a,Sefa:()=>(xe.sefa||Ot.find(n=>n.kind==="sefa"))?.a,Brannoch:()=>(xe.bran||Ot.find(n=>n.kind==="brannoch"))?.a,Marta:()=>xe.marta?.a,Piers:()=>xe.piers?.a,Halvard:()=>xe.halvard?.a,Voss:()=>(xe.voss||We.find(n=>n.kind==="voss"))?.a,Chainwright:()=>We.find(n=>n.kind==="wright")?.a,Bailiff:()=>We.find(n=>n.kind==="bailiff")?.a};function Pt(n,e){let t=(typeof n=="string"?zc[n]:n).map(([s,r])=>[s,r.replaceAll("{R}",D.hero==="tamsin"?"Tamsin":"Edric")]);he="talk",M.block=0,M.aim=0,M.v.set(0,0,0),M.ride||M.a.play("idle-a",{fade:.25}),document.exitPointerLock?.();let i=null;Jm(t,(s,r)=>{let a=d0[s]?.()||null,o=M.a,l=a===o?i&&i!==o?i:N3(t,r):o;if(a){to=a;for(let c of Qs)c.talk=0;a.talk=9,a!==o&&(o.look=a.headAt(ce(0,0,0))),l&&l!==a&&(a.look=l.headAt(ce(0,0,0)),!a.r.clips.bite&&a!==o&&!U3(a)?.fix&&(a.yaw+=Zt(Math.atan2(l.pos.x-a.pos.x,l.pos.z-a.pos.z)-a.yaw)*.9),a===o&&(o.yaw+=Zt(Math.atan2(l.pos.x-o.pos.x,l.pos.z-o.pos.z)-o.yaw)*.9)),R0(a,l&&l!==a?l:null,r)}i=a},()=>{for(let s of Qs)s.talk=0;Ct=null,It=M.a.yaw+Math.PI,Bi=.14,he="play",e?.()})}var U3=n=>Object.values(xe).find(e=>e.a===n),N3=(n,e)=>{for(let t=e;t<n.length;t++){let i=d0[n[t][0]]?.();if(i&&i!==M.a)return i}for(let t=e;t>=0;t--){let i=d0[n[t][0]]?.();if(i&&i!==M.a)return i}return null};function R0(n,e,t){let i=n.headAt(ce(0,0,0)),s;e?s=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z):s=n.yaw;let r=(t%2?1:-1)*.42,a=(1.05+.55*n.headY)*Math.max(.86,n.scale)+(n.scale>1.3?1:0),o=ce(0,0,0),l=()=>{for(let d of Qs){if(d===n||!d.shown)continue;let u=o.x-i.x,f=o.z-i.z,p=ze(((d.pos.x-i.x)*u+(d.pos.z-i.z)*f)/(a*a),.12,1.12);if(Ne(i.x+u*p,i.z+f*p,d.pos.x,d.pos.z)<.5*Math.max(.8,d.scale)+(p>.8?.35:0)&&i.y-d.pos.y<2.1*d.scale)return!1}return!tl(o.x,o.z).some(d=>d.k!=="d"&&o.y<d.y1&&o.y>d.y0&&(d.k==="r"?Ne(o.x,o.z,d.x,d.z)<d.r+.25:Math.abs((o.x-d.x)*d.c-(o.z-d.z)*d.s)<d.hw+.25&&Math.abs((o.x-d.x)*d.s+(o.z-d.z)*d.c)<d.hd+.25))};for(let d of[1,-1,1.7,-1.7,2.5,-2.5,3.3,-3.3,4.4,-4.4,.05])if(o.set(i.x+Math.sin(s+r*d)*a,i.y+.02,i.z+Math.cos(s+r*d)*a),l())break;let c=o.clone();c.x+=Math.cos(s)*.14,c.z-=Math.sin(s)*.14;let h=ce(i.x,i.y-.06*n.scale,i.z);o.y<re(o.x,o.z)+.5&&(o.y=c.y=re(o.x,o.z)+.7),Ct={a:o,b:c,l:h,t:0,d:7,cut:1}}var zs=(n,e,t,i,s,r=1)=>{to=null,Ct={a:n,b:e,l:t,l2:s,t:0,d:i,cut:r}},Ex=()=>{Ct=null};function Mi(n,e,t,i,s,r={}){let a=new li(e,{cape:r.cape,scale:r.scale,tint:r.tint});a.place(t,i),a.pos.y=un(t,i,re(t,i)+4),a.yaw=s,a.play(r.idle||"idle-a",{fade:0,at:Math.random()*2}),r.up&&(a.pos.y+=r.up);for(let[l,c,h,d]of r.hold||[])a.hold(l,ci[c](),h,typeof d=="string"?Rs[d]:d||Mx);let o={id:n,a,name:r.name||n,idle:r.idle||"idle-a",...r};return xe[n]=o,o}var pa=n=>{xe[n]?.a.dispose(),delete xe[n]},[fa,da]=zn,ul=()=>D.gob==="share",as=(n,e)=>t=>t>=De(n)&&t<=De(e),cl=n=>n===De("gate")&&!D.smash,ar=(n,e="hand_r")=>["w",n,e,"r"],mx=[["tansyc","tansy",qa[0],qa[1],.7,{name:"Tansy",idle:"sit-ground-idle",up:.27,mute:1},as("tansy","tansy")],["fennel","fennel",fa+.4,da-4.3,-.45,{name:"Grandmother Fennel",idle:"idle-subtle",hold:[ar("ladle")]},as("tansy","end")],["dobbin","dobbin",fa-8.7,da+4.3,.9,{name:"Dobbin",idle:"farm-harvest",hold:[ar("trowel")]},as("tansy","end")],["tansy","tansy",fa-3.4,da+2.4,-.5,{name:"Tansy",idle:"idle-a",hold:[["b","bow","spine_02",H(-.03,-.02,-.16,0,3.14,.6,.62)]]},as("queen","end")],["pip","dobbin",fa+3,da+2,0,{name:"Pip Underleaf",tint:[1.1,.96,.86],scale:.88,walk:[fa-1,da-2,4.9,.62]},as("tansy","end")],["nettie","tansy",fa+4.6,da+6.4,2.2,{name:"Nettie Moss",tint:[.84,.95,1.16],scale:.97,idle:"idle-talking"},as("tansy","end")],["mag","gobqueen",fa-5.6,da-6.4,.35,{name:"Queen Mag",scale:1.28,idle:"idle-foldarms"},n=>ul()&&n>=De("acorn")&&!cl(n)],["snit","gobsneak",fa+3.6,da-6.2,-.6,{name:"Snit",idle:"crouch-idle"},n=>ul()&&n>=De("acorn")&&!cl(n)],["mag","gobqueen",la[0]-5.4,la[1]-1,1.75,{name:"Queen Mag",scale:1.28,idle:"sit-ground-idle"},n=>D.gob==="take"&&n>=De("acorn")],["orrin","orrin",-84.6,646.95,2.5,{name:"Orrin",idle:"sitting-idle",hold:[]},as("ilse","bridge")],["grumbold","grumbold",-76.2,640,-1.571,{name:"Grumbold",scale:1.95,idle:"idle-a",hold:[ar("trunk")]},as("wake","bridge")],["grumbold","grumbold",-89.5,633.5,1,{name:"Grumbold",scale:1.95,idle:"idle-a",hold:[ar("trunk")]},n=>n>De("bridge")&&n<De("camp")||n===De("end")],["grumbold","grumbold",-81.6,-141.2,-.75,{name:"Grumbold",scale:1.95,idle:"sit-ground-idle"},as("camp","camp")],["orrin","orrin",-94.6,-130.2,1.9,{name:"Orrin",idle:"sit-ground-idle"},as("badge","camp")],["captain","captain",137.6,-671.6,-.25,{name:"Captain Harrow",idle:"idle-foldarms",hold:[["s","sword","spine_02",H(.1,.12,-.19,1.25,0,.55)]]},n=>n>=De("camp")&&n<=De("gate")&&!D.smash],["ward1","warden",142.8,-674.6,-.6,{name:"Warden",idle:"idle-shield",hold:[ar("sword"),["o","kite","hand_l"]]},n=>n>=De("camp")&&n<=De("gate")&&!D.smash],["ward2","warden",131.6,-677.2,.3,{name:"Warden",idle:"idle-a",tint:[1.05,.95,.9],hold:[ar("halberd")]},n=>n>=De("camp")&&n<=De("gate")&&!D.smash],["grumbold","grumbold",127.5,-673.5,.5,{name:"Grumbold",scale:1.95,idle:"idle-a",hold:[ar("trunk")]},cl],["orrin","orrin",133.6,-668.6,.1,{name:"Orrin",idle:"idle-a",hold:[ar("staff")]},cl],["mag","gobqueen",146.5,-668.8,-.9,{name:"Queen Mag",scale:1.28,idle:"idle-foldarms",hold:[ar("fork")]},n=>ul()&&cl(n)],["snit","gobsneak",144.6,-666.6,-.9,{name:"Snit",idle:"crouch-idle"},n=>ul()&&cl(n)],["vesper","vesper",114,-762,.2,{name:"Vesper",scale:1.14,idle:"sit-ground-idle"},n=>n>De("vesper")],["orrin","orrin",-196.5,641,1.1,{name:"Orrin",idle:"idle-talking",hold:[ar("staff")]},as("end","end")],["captain","captain",-176,661,-2.9,{name:"Captain Harrow",idle:"farm-harvest"},as("end","end")]];function Ax(n){let e=M.a.pos,t=D.step;for(let i of mx){let[s,r,a,o,l,c,h]=i;xe[s]?.f===i&&(!h(t)||Ne(a,o,e.x,e.z)>(c.walk?195:185))&&pa(s)}for(let i of mx){let[s,r,a,o,l,c,h]=i;!xe[s]&&h(t)&&Ne(a,o,e.x,e.z)<(n?185:140)&&!(s==="vesper"&&We.some(d=>d.kind==="vesper"))&&!Ot.some(d=>d.kind===r&&d.siege)&&Mi(s,r,a,o,l,{...c,f:i})}}var Jf=[],F3=(n,e,t,i,s="walk")=>{Jf.push({a:n,x0:n.pos.x,z0:n.pos.z,x:e,z:t,t:0,d:i}),n.play(s,{fade:.2})};function O3(n){let e=M.a.pos;for(let t in xe){let i=xe[t],s=i.a,r=Ne(s.pos.x,s.pos.z,e.x,e.z);if(i.walk&&he!=="talk"){let[a,o,l,c]=i.walk;if(r>1.9){i.ph=(i.ph??0)+n*c/l;let h=a+Math.sin(i.ph)*l,d=o+Math.cos(i.ph)*l;s.yaw+=Zt(Math.atan2(h-s.pos.x,d-s.pos.z)-s.yaw)*Math.min(1,n*6),s.pos.x=h,s.pos.z=d,s.pos.y=Te(s.pos.y,re(h,d),Math.min(1,n*8)),s.play("walk-happy",{speed:c/.72,fade:.3})}else s.play("idle-a",{fade:.3})}he!=="talk"&&i.f&&(s.look=r<7?M.a.headAt(i.lk||(i.lk=ce(0,0,0))):null)}for(let t=Jf.length-1;t>=0;t--){let i=Jf[t],s=i.a;i.t+=n;let r=Math.min(1,i.t/i.d),a=Te(i.x0,i.x,r),o=Te(i.z0,i.z,r);s.yaw+=Zt(Math.atan2(i.x-i.x0,i.z-i.z0)-s.yaw)*Math.min(1,n*6),s.pos.x=a,s.pos.z=o,s.pos.y=Te(s.pos.y,un(a,o,s.pos.y+1),Math.min(1,n*10)),r>=1&&(Jf.splice(t,1),s.play("idle-a",{fade:.25}))}}var B3=(n,e,t,i,s,r)=>{M.busy=!0,M.v.set(0,0,0),M.a.play("idle-a",{fade:.25}),zs(n,e,t,i,r),setTimeout(()=>{Ct=null,M.busy=!1,s?.()},i*1e3)},C0=[],an={};function Oc(n,e,t,i,s,r,a,o={}){let l={id:n,x:e,z:t,r:i,label:s,ok:r,act:a,...o};return C0.push(l),l}var p0,Gc,m0,g0,a0,Rx=[],Cx=[];var $a,Qa,Ti;var o0=zt(61),H3=[[-96,742],[-372,498],[322,292]],G3=[[-88,604],[-330,452],[-486,300],[286,196],[-118,-176],[-300,-300],[96,-640],[142,-846]];function V3(){let n=new Xe;for(let r=0;r<9;r++){let a=r/9*6.283;n.ball(.17+.05*Math.sin(r*5),[.45,.44,.43],0,H(Math.sin(a)*.62,.05,Math.cos(a)*.62,0,r,0,[1.1,.8,1]),8)}for(let r=0;r<5;r++){let a=r*1.257;n.cyl(.055,.07,.95,[.2,.14,.1],3,H(Math.sin(a)*.22,.2,Math.cos(a)*.22,1.15*Math.cos(a),0,-1.15*Math.sin(a)),7)}n.cyl(.4,.46,.05,[.14,.1,.09],0,H(0,.02,0),12);let e=n.build(),t=new ri;for(let r in e.attributes)t.setAttribute(r,e.attributes[r]);t.index=e.index;let i=[],s=[];cs.forEach(([r,a,o],l)=>{let c=un(a,o,re(a,o)+3);i.push(a,c,o,1),s.push(1,0,0,0),ti.push({x:a,y:c+.8,z:o,r:13,c:[4.2,1.8,.55],flick:1}),an[l]=c}),t.setAttribute("aI",new gn(new Float32Array(i),4)),t.setAttribute("aJ2",new gn(new Float32Array(s),4)),t.instanceCount=cs.length,a0=new ot(t,oa({inst:1})),a0.frustumCulled=!1,$e.add(a0),cs.forEach(([r,a,o],l)=>Oc("hearth"+l,a,o,2.5,"Rest at the hearth",()=>M.combat<0,()=>eT(l)));{let o=re(-168,636),c=new Xe().cyl(.34,.42,.62,[.42,.31,.2],3,H(0,.28,0),14).cyl(.33,.33,.02,[.66,.52,.34],3,H(0,.6,0),14).mesh();c.position.set(-168,o,636),$e.add(c),vt(-168,636,.42,o-1,o+.6),$a=ci.sword(),$a.position.set(-168,o+1.22,636),$a.rotation.set(1.5+.06,.4,0),$e.add($a),$a.visible=!tn("sword"),Oc("sword",-168,636,2.2,"Take your father\u2019s sword",()=>In()==="sword",()=>{$a.visible=!1,M.a.over("pick-up",{speed:1.6}),le("parry"),hn(),xa("sword"),M.combat=4,Is("Your father\u2019s sword","Click to strike. Hold right mouse to block. F to roll.",Rt),setTimeout(()=>{Pt("wolves")},2600)})}{let r=new Xe;for(let c=0;c<7;c++){let h=c*.9;r.tube([[0,0,0],[Math.sin(h)*.06,.14,Math.cos(h)*.06],[Math.sin(h)*.15,.27+.03*c%2,Math.cos(h)*.15]],.008,[.25,.35,.15],0,void 0,5).ball(.03,[1,.3,.1],2,H(Math.sin(h)*.15,.29+.03*(c%2),Math.cos(h)*.15),7)}let a=r.build(),o=[],l=0;for(;o.length<27&&l++<4e3;){let c=-760+o0()*1420,h=-560+o0()*1360,d=Fn.cover;if(re(c,h)>230||ts(c,h)>-900||Qi(c,h)<.2&&o0()<.5)continue;let u=ce(0,0,0);Math.abs(re(c+2,h)-re(c-2,h))>1.6||!(yi.roads||[]).some(p=>{for(let v=0;v<p.length;v+=4)if(Ne(p[v],p[v+1],c,h)<46)return!0;return!1})||o.some(p=>Ne(p[0],p[1],c,h)<50)||o.push([c,h])}o.forEach(([c,h],d)=>{let u=Mc(),f=new ot(a,oa({u})),p=re(c,h);f.position.set(c,p,h),f.visible=!D.herbs.includes(d),$e.add(f),Rx.push({x:c,z:h,m:f,i:d})})}{let r=new Xe().lathe([[0,.16],[.04,.15],[.07,.09],[.08,.02],[.11,-.05],[.1,-.055],[0,-.04]],[.75,.58,.28],1).ball(.03,[.3,.25,.2],1,H(0,-.06,0)).build();H3.forEach(([a,o],l)=>{let c=new ot(r,oa());c.position.set(a,re(a,o)+.35,o),$e.add(c),c.visible=!D.bells.includes(l),Cx.push({x:a,z:o,m:c,i:l})})}G3.forEach(([r,a],o)=>{let l=re(r,a),c=new Xe().box(.62,1.7,.26,[.52,.52,.5],0,H(0,.7,0,.03,0,.04)).geo(new vn(.14,.018,6,20,5),[.55,.95,1],2,H(0,1.15,.145)).box(.02,.2,.02,[.55,.95,1],2,H(0,1.15,.145)).mesh();c.position.set(r,l,a),c.rotation.y=o*1.3,$e.add(c),vt(r,a,.4,l-1,l+1.6),Oc("lore"+o,r,a,2.1,"Read the waymark",()=>!0,()=>{!D.lore.includes(o)&&(D.lore.push(o),D.res+=12,fl(),Dt()),le("pick"),Pt([[`Waymark ${D.lore.length} of 8`,Qv[o]]])})});{let[r,a]=ht.bell;Oc("bell",r+2.6,a+3.4,3.4,"Ring the bell",()=>In()==="bell",()=>{le("bell"),M.a.over("interact",{speed:1.5}),an.bell=di+9,hn(),setTimeout(()=>le("bell"),1500),setTimeout(()=>{let o=ca[1],l=Rn("bailiff",o.x+9,o.z+4,{grace:3,sleep:1,dots:1});l.half=()=>{for(let c of[-1,1])Rn("husk",o.x+c*8,o.z-6,{alert:1})},Kf(l,"bailiff"),l.a.pos.y-=3,St(ce(o.x+9,l.a.pos.y+2,o.z+4),40,{c:[.8,.9,1],size:.2,v:4,up:4,life:1.3}),le("boom"),zs(ce(o.x-4,xi+4,o.z+15),ce(o.x,xi+3.4,o.z+13),ce(o.x+9,xi+3.6,o.z+4),4),setTimeout(()=>{Ct=null,l.sleep=0,Pt("bailiff",()=>{l.on=!0,ls=l,rs(l.k.name,1)})},2300)},2600)})}{let o=re(-540,-452);Qa=new Xe().cyl(.09,.09,.02,[.8,.66,.34],1,H(0,0,0,1.2)).ball(.16,[1,.75,.35],2,H(0,.02,-.05,0,0,0,[.3,.3,.3]),8).mesh(),Qa.position.set(-540,o+.22,-452),$e.add(Qa),Qa.visible=!1,Oc("badge",-540,-452,2.6,"Search the ashes",()=>In()==="badge",()=>{Qa.visible=!1,D.badge=1,M.a.over("pick-up",{speed:1.5}),le("pick"),Pt("three",()=>{hn()})})}{let[r,a,o]=ht.gate,l=re(120,-770),c=new Xe;for(let d=-5;d<=5;d++)c.cyl(.07,.07,7.6,[.26,.25,.25],1,H(d*.5,3.7,0),6);for(let d=0;d<7;d++)c.box(5.4,.1,.08,[.26,.25,.25],1,H(0,.6+d*1.05,0));Ti=c.mesh(),Ti.position.set(r,l,a),Ti.rotation.y=o,$e.add(Ti);let h=Ti.userData.box=En(r,a,2.8,.3,o,l-2,l+7);Ti.rotation.order="YXZ",Ti.userData.g=[h.hw,h.hd,h.y1]}{let r=()=>new Xe().lathe([[0,-.17],[.035,-.155],[.085,-.09],[.115,0],[.112,.06],[.1,.1]],[1,.6,.2],2,H(),18).lathe([[.122,.07],[.13,.1],[.118,.15],[.075,.195],[.02,.215],[.018,.27],[0,.275]],[.4,.26,.13],3,H(),18);p0=r().mesh({cast:!1}),Gc=r().mesh();let[a,o,l]=ht.stand;Gc.position.set(a,o+.42,l),Gc.scale.setScalar(1.9),$e.add(Gc),m0={x:a,y:o+.7,z:l,r:19,c:[5.4,2.7,.8],k:0,flick:1},ti.push(m0),g0=En(-70.5,640,.6,1.95,0,0,60)}Ix()}function Ix(){let n=D.step,e=tn("gate")||D.smash,t=Ti.userData,i=t.box;[i.hw,i.hd,i.y1]=e?[.01,.01,-999]:t.g,t.fall=0,Ti.rotation.x=e?Px()*1.571:0,Ti.position.y=re(120,-770)+(e?.12:0),Gc.visible=tn("acorn"),m0.k=tn("acorn")?1:0,g0.hw=tn("bridge")?.001:.6,g0.y1=tn("bridge")?-999:60,Ec.visible=n<=De("tansy")}var Px=()=>{let[n,e,t]=ht.gate;return(120-n)*Math.sin(t)+(-770-e)*Math.cos(t)>0?1:-1};function gx(){let n=Ti.userData,e=n.box;e.hw=.01,e.hd=.01,e.y1=-999,n.fall=.01}var dl=[760,620,640,2600];function W3(n){let e=n.id-1;if(In()!=="chain"+n.id){le("clang"),St(M.a.bone("hand_r",ce(0,0,0)),8,{c:[2,1.8,1.2],glow:1,size:.03}),n.warn||(n.warn=1,An("It rings, and holds. Something is guarding it."));return}n.n=(n.n||0)+1,le("chain"),le("ice"),Xn=.5,St(ce(n.x,n.y+2.5,n.z),30,{c:[.7,1.2,1.6],glow:1,size:.08,v:4,up:2,spread:1.2}),n.base.userData.px.x=n.n*.5,n.ch.userData.px.x=n.n*.5,n.n>=3&&Lx(n)}function Lx(n){n.broken=!0;let e=n.id-1;D.broken[e]=1,M.busy=!0,M.v.set(0,0,0),le("boom"),le("chain"),Xn=1,ks=.25;for(let a=0;a<4;a++)setTimeout(()=>{Ar(ce(n.x,n.y+.3,n.z),26+a*16,1.6,[1.6,1.5,.8]),le("chain",.6)},a*260);let t=re(n.x,n.z),i=bc.dawn;n.fall=.01;for(let[a]of n.links)St(ce(n.x+a.x,n.y+a.y,n.z+a.z),3,{c:[.7,1.1,1.5],glow:1,size:.2,v:2,life:1.4});let s=[[ce(-655,t+34,300),ce(-640,t+58,330),ce(-560,t+8,120)],[ce(395,xi+22,330),ce(380,xi+46,372),ce(470,xi+4,180)],[ce(-505,t+26,-350),ce(-480,t+48,-318),ce(-580,t+6,-470)]][e];setTimeout(()=>{zs(...s,9,null),we.uChain.value[e].w=1},700);let r=hs(It+Math.PI);setTimeout(()=>{Is(["The Chain of Root","The Chain of Water","The Chain of Stone"][e],"is broken")},1900),setTimeout(()=>{let a=[-630,452,-590][e],o=[215,190,-420][e];qn?.dispose(),qn=new li("stag",{scale:1.9,glow:.5}),qn.place(a,o),qn.pos.y=un(a,o,re(a,o)+2);let l=Math.atan2(n.x-a,n.z-o);qn.yaw=l+.6,qn.play("idle",{fade:0});let c=hs(qn.yaw-.5);zs(ce(a+c.x*12,qn.pos.y+2.2,o+c.z*12),ce(a+c.x*10.5,qn.pos.y+2.6,o+c.z*10.5),ce(a,qn.pos.y+4.4,o),6),le("quest")},7600),setTimeout(()=>{qn&&(qn.fade=1)},11600),setTimeout(()=>{if(Ct=null,M.busy=!1,D.hp=Gi(),hn(),e===0){let a=Ot.find(o=>o.kind==="sefa");Pt("one")}else e===1&&Pt("two");Dt()},13200)}function q3(n){we.uChain.value.forEach((t,i)=>{if(i<3)D.broken[i]&&t.w<dl[i]&&(t.w=Math.min(dl[i],Math.max(t.w,1)+n*(t.w<200?38:62)));else{let s=D.broken[3]?dl[3]:52;t.w<s&&(t.w=Math.min(s,t.w+n*110))}});for(let t of ca)t.fall?(t.fall+=n,t.ch.position.y-=n*t.fall*7,t.ch.rotation.x-=n*.05,t.fall>4&&(t.ch.visible=!1,t.fall=0)):t.broken||(t.ch.position.y=t.y+Math.sin(di*.6+t.id)*.1);qn?.fade&&(qn.fx.y+=n*.6,qn.fx.y>1&&(qn.dispose(),qn=null));let e=Ti?.userData;if(e?.fall&&(e.fall=Math.min(1,e.fall+n*(.35+e.fall*2.4)),Ti.rotation.x=Px()*1.571*e.fall*e.fall,e.fall>=1)){e.fall=0,Ti.position.y+=.12,le("boom"),Xn=1;let[t,i]=ht.gate,s=re(120,-770);St(ce(t,s+.4,i),60,{c:[.8,.82,.86],size:.4,v:6,up:2,life:1.8,flat:1,spread:3,a:.6,grow:1.6})}}function yl(){switch(In()){case"wake":return[-190,648];case"sword":return[-168,636];case"wolves":{let n=We.find(e=>!e.dead&&e.tag==="fold");return n?[n.a.pos.x,n.a.pos.z]:[-262,622]}case"ilse":return[-170,628];case"tansy":return qa;case"burr":case"acorn":return[zn[0]+.4,zn[1]-4.3];case"queen":{let n=We.find(e=>e.kind==="gobqueen");return n?[n.a.pos.x,n.a.pos.z]:ht.denGate}case"bridge":return xe.grumbold?[xe.grumbold.a.pos.x,xe.grumbold.a.pos.z]:[-78,640];case"vesper":{let n=We.find(e=>e.kind==="vesper"&&!e.gone);return n?[n.a.pos.x,n.a.pos.z]:[118,-762]}case"hollow":return xe.sefa?[xe.sefa.a.pos.x,xe.sefa.a.pos.z]:[-560,238];case"marrow":case"chain1":return[-600,185];case"lake":return xe.bran?[xe.bran.a.pos.x,xe.bran.a.pos.z]:ht.pier;case"bell":return[ht.bell[0]+2.6,ht.bell[1]+3.4];case"bailiff":case"chain2":return[470,215];case"works":case"wright":case"chain3":return[-560,-446];case"badge":return[-540,-452];case"camp":return[-90,-134];case"gate":{if(!D.smash)return xe.captain?[xe.captain.a.pos.x,xe.captain.a.pos.z]:[137.6,-671.6];let n=We.find(e=>e.tag==="yard"&&!e.dead);return n?[n.a.pos.x,n.a.pos.z]:[ht.gate[0],ht.gate[1]]}case"garden":return xe.halvard?[xe.halvard.a.pos.x,xe.halvard.a.pos.z]:[120,-880];case"voss":case"free":return[ht.dais[0],ht.dais[1]]}return null}function hn(){D.step=Math.min(D.step+1,ni.length-1),qf(ni[D.step].goal),le("quest"),kx(),Dt()}function Kf(n,e){n.onDead=()=>{for(let t of We)!t.dead&&!t.k.boss&&(t.hp=0,ro(t));setTimeout(()=>{In()===e&&hn(),e==="marrow"&&Pt("marrow")},2600)}}function kx(){let n=In(),e=D.step,t={osric:e<De("end")||1,ilse:!(e>De("chain3")&&e<De("end")),marta:1,piers:1};xe.osric||Mi("osric","elder",-190,648,-2.2,{name:"Osric",idle:"idle-foldarms"}),xe.marta||Mi("marta","marta",-203,628,1.9,{name:"Marta"}),xe.piers||Mi("piers","piers",-160,652,-2.6,{name:"Piers",idle:"idle-foldarms"});let i=e>De("chain3")&&e<De("end");i!==!!xe.ilse?.camp&&pa("ilse"),xe.ilse||Mi("ilse","ilse",i?-91:-173,i?-133:627,i?1.2:.2,{name:"Ilse",camp:i,idle:i?"idle-subtle":"idle-a"});let s=e>De("hollow"),r=e>De("bell")-1;if(e>=De("hollow")-1&&!s&&!xe.sefa&&Mi("sefa","sefa",-553,241,2.1,{name:"Sefa",idle:"crouch-idle"}),s&&!Ot.some(o=>o.kind==="sefa")&&e<De("end")){let o=xe.sefa?.a.pos,l=Vc("sefa",o?o.x:M.a.pos.x+2,o?o.z:M.a.pos.z+2,{off:2.8});pa("sefa")}if(e>=De("lake")&&!r&&!xe.bran&&Mi("bran","brannoch",ht.pier[0]-1.8,ht.pier[1]-6.6,-.6,{name:"Brannoch",idle:"idle-foldarms"}),r&&!Ot.some(o=>o.kind==="brannoch")&&e<De("end")){let o=xe.bran?.a.pos;Vc("brannoch",o?o.x:M.a.pos.x-2,o?o.z:M.a.pos.z+2,{off:3.6}),pa("bran")}if(e>=De("garden")-1&&e<De("end")&&!xe.halvard&&Mi("halvard","halvard",112,-868,.6,{name:"Halvard",idle:"farm-harvest"}),e>=De("garden")-1&&e<De("end")&&!an.stag){let[o,l,c]=ht.dais,h=an.stag=new li("stag",{scale:1.9,glow:.25});h.place(o,l,c),h.yaw=.35,h.play("idle",{fade:0})}if(e>=De("garden")-1&&e<De("voss")+1&&!xe.voss&&!We.some(o=>o.kind==="voss")){let[o,l,c]=ht.dais,h=Mi("voss","voss",o+3.2,l+6.4,.2,{name:"Voss",cape:[.2,.38,.2],scale:1.1,idle:"idle-foldarms",fix:0});h.a.hold("w",ci.sceptre(),"hand_r",Rs.r),I0(h.a)}if(e===De("end")){for(let o of Ot.splice(0))o.a.dispose();xe.sefa||Mi("sefa","sefa",-214,650,1.2,{name:"Sefa"}),xe.bran||Mi("bran","brannoch",-78,651,-1.2,{name:"Brannoch",idle:"idle-foldarms"}),xe.halvard||Mi("halvard","halvard",-166,622,.4,{name:"Halvard"}),D.end==="mercy"&&!xe.voss&&Mi("voss","voss",-268,668,2,{name:"Voss",idle:"farm-harvest",scale:1.05,cape:[.35,.33,.28]}),an.stag?.dispose?.(),an.stag=null}if(Ix(),Qa&&(Qa.visible=n==="badge"),M.a.hold("ac",n==="acorn"?p0:null,"spine_02",H(0,.02,-.2,.35,0,.3)),n==="acorn"&&(p0.visible=!0),n==="burr"&&!Ot.some(o=>o.kind==="tansy")&&Vc("tansy",M.a.pos.x+1.6,M.a.pos.z+1.6,{off:2.1,on:!1}),n!=="burr"&&zx(o=>o.kind==="tansy"),(n==="gate"&&D.smash||n==="vesper")&&!Ot.some(o=>o.siege)&&v0(),e>De("vesper"))for(let o of Ot)o.siege&&(o.still=1);Ax(!0);let a=X3[n];a&&aa(a).catch(()=>{}),P0()}var X3={sword:["wolf"],wolves:["tansy","gobsneak","gobbow","gobbrute"],ilse:["tansy","gobsneak","gobbow","gobbrute"],tansy:["fennel","dobbin"],burr:["gobqueen"],hollow:["sefa","warlock"],chain1:["grumbold","orrin"],bridge:["brannoch"],bell:["bailiff","warlock"],works:["troll","wright"],badge:["grumbold","orrin"],camp:["captain","warden","grumbold","orrin"],gate:["soldier","troll","warlock"],vesper:["halvard","voss"]},zx=n=>{for(let e=Ot.length-1;e>=0;e--)n(Ot[e])&&Ot.splice(e,1)[0].a.dispose()};function v0(){let[n,e]=ht.gate,t=Math.hypot(n-120,e+770),i=(n-120)/t,s=(e+770)/t,r=[["grumbold",4.5,0],["captain",7,-2.6],["orrin",9,2.8],["warden",8,-4.6]];et.lite||r.push(["warden",9.5,.4]),ul()&&r.push(["gobbrute",7.5,4.6],["gobsneak",9.5,5.4]);for(let[a,o,l]of r){let c=Vc(a,n+i*o-s*l,e+s*o+i*l,{siege:1,off:2.6+Math.random()*3});c.a.yaw=Math.atan2(-i,-s)}}function I0(n){let e=new Xe,t=zt(3);for(let i=0;i<30;i++){let s=i/30*6.283;e.ball(.016+.01*t(),i%3?[.98,.8,.86]:[.99,.95,.85],0,H(Math.sin(s)*.092,.135+.008*Math.sin(i),.022+Math.cos(s)*.112),6),e.box(.05,.004,.018,[.42,.58,.22],0,H(Math.sin(s)*.1,.128,.022+Math.cos(s)*.12,.3,s,.5))}n.hold("h",e.mesh(),"head",H())}var Y3=[["husk",-505,300,2,"a"],["wolf",-352,400,2,"a"],["husk",-655,150,3,"hol"],["archer",-572,150,1,"hol"],["red",-330,-80,5,"red"],["husk",-230,-240,2,"b"],["guard",-330,-330,2,"b"],["archer",-440,-370,2,"b"],["husk",-500,-410,3,"wks"],["guard",-585,-405,1,"wks"],["wolf",150,-10,3,"c"],["husk",250,140,2,"c"],["husk",450,190,2,"av"],["guard",500,225,1,"av"],["archer",486,240,1,"av"],["wolf",60,-390,3,"d"],["guard",40,-520,2,"d"],["husk",90,-590,3,"d"],["gobsneak",-372,446,2,"gob"],["gobbow",-505,372,2,"gob"],["gobbrute",-520,410,1,"gob"],["gobsneak",-520,262,3,"gob"],["warlock",-590,160,1,"hol"],["warlock",494,216,1,"av"],["troll",-452,-318,1,"b"],["troll",-536,-398,1,"wks"],["warlock",-592,-424,1,"wks"],["soldier",10,-300,3,"sol"],["soldier",70,-452,3,"sol"],["warlock",58,-560,1,"sol"],["troll",-24,-396,1,"sol"],["soldier",-226,-300,2,"sol"]],Ir={};function P0(){let n=In();if(n==="wolves"&&!We.some(e=>e.tag==="fold"))for(let[e,t]of[[-262,618],[-268,632],[-255,640]])Rn("wolf",e,t,{tag:"fold",onDead:()=>{!We.some(i=>i.tag==="fold"&&!i.dead)&&In()==="wolves"&&setTimeout(()=>{In()==="wolves"&&hn()},900)}});if(n==="marrow"&&!We.some(e=>e.kind==="marrow"&&!e.dead)){let e=Rn("marrow",-612,166,{dots:1});e.half=()=>{le("howl"),e.a.play("howl",{loop:!1,speed:1.6}),e.state="stun",e.t=1.6;for(let t of[-1,1])Rn("wolf",-600+t*18,160,{alert:1})},Kf(e,"marrow")}if(n==="bailiff"&&!(an.bell>di)&&!We.some(e=>e.kind==="bailiff"&&!e.dead)){let e=Rn("bailiff",478,222);Kf(e,"bailiff")}if((n==="works"||n==="wright")&&!We.some(e=>e.kind==="wright"&&!e.dead)){let e=Rn("wright",-566,-458,{sleep:n==="works"?1:0,dots:1});e.a.yaw=.4,n==="works"&&e.a.play("hammering"),e.half=()=>{for(let t of[-1,1])Rn("husk",-560+t*14,-430,{alert:1})},Kf(e,"wright")}if(n==="tansy"&&!We.some(e=>e.tag==="amb"))for(let[e,t,i]of[["gobsneak",2.6,2.2],["gobsneak",-2.8,1.4],["gobbrute",.6,-3.2],["gobbow",-6,-6]])Rn(e,qa[0]+t,qa[1]+i,{tag:"amb",onDead:()=>{!We.some(s=>s.tag==="amb"&&!s.dead)&&In()==="tansy"&&setTimeout(Z3,1300)}});if(n==="queen"&&!We.some(e=>e.kind==="gobqueen")){let[e,t]=ht.throne,i=Rn("gobqueen",e,t,{sleep:1,dots:1});i.a.yaw=1.75,i.half=()=>{i.a.over("insult",{speed:1.2}),An("\u201CLadle guard! Where is my ladle guard?\u201D"),le("cackle");for(let s of[-1,0,1])Rn("gobsneak",la[0]+4+s,la[1]+s*7,{alert:1,tag:"gobqueen"})},i.onYield=()=>setTimeout(()=>Pt("queen1",()=>{he="scene",to=i.a,R0(i.a,M.a,0),Nc("The Hearth Acorn is warm in your hands.",[["Ask the goblins to come and share it","share"],["Take it home to the Burrkin","take"]],s=>{D.gob=s,Pt(s,()=>{i.a.dispose(),i.gone=1,vx("den"),vx("gob"),hn(),Is("The Hearth Acorn","It hums a little, when you carry it.")})})}),2600);for(let[s,r,a]of[["gobsneak",13.4,-3.4],["gobsneak",11.8,-8],["gobbrute",5,4.6]])Ir.den||Rn(s,la[0]+r,la[1]+a,{camp:"den"})}if(n==="gate"&&D.smash&&!We.some(e=>e.tag==="yard")&&x0(),n==="vesper"&&!We.some(e=>e.kind==="vesper")){let e=Rn("vesper",118,-764,{sleep:1,dots:1});e.a.yaw=0,e.half=()=>{An("The choir answers her."),le("choir"),bx(e,11);for(let[t,i,s]of[["husk",-12,8],["husk",12,8],["warlock",0,14]])Rn(t,118+i,-764+s,{alert:1,tag:"vesper"})},e.onYield=()=>{for(let t of We)t!==e&&!t.dead&&(t.hp=0,ro(t));setTimeout(()=>Pt("vesper1",()=>{let t=e.a.pos;e.a.dispose(),e.gone=1,hn()}),2800)}}n==="voss"&&!We.some(e=>e.kind==="voss"&&!e.dead)&&!xe.voss&&Ux()}var vx=n=>{for(let e of We)(e.camp===n||n==="gob"&&(e.camp||"").startsWith("gob"))&&(e.dead||(e.hp=0,ro(e)))};function x0(){for(let[n,e,t]of[["soldier",113,-724],["soldier",126,-724],["husk",103,-738],["archer",97,-760],["troll",121,-742],["warlock",146,-752],["warlock",95,-748],["guard",156,-774],["soldier",138,-738],["soldier",86,-770]])Rn(n,e,t,{tag:"yard",sleep:M.busy?1:0,onDead:()=>{We.filter(i=>i.tag==="yard"&&!i.dead).length<=1&&In()==="gate"&&hn()}})}function Z3(){if(In()!=="tansy")return;le("clang"),Ec.visible=!1;let n=xe.tansyc;n&&n.a.play("cheer-two-arms",{fade:.3}),Pt("tansy0",()=>{pa("tansyc"),hn()})}var J3=0;function Dx(){Pt("grum0",()=>jf(0))}function jf(n){let e=xe.grumbold;he="scene",e&&(to=e.a,R0(e.a,M.a,n));let[t,i,s]=Bm[n];Nc(t,i.map((r,a)=>[r,a]),r=>{if(r!==s)return le("knock"),Pt([["Grumbold",Hm[J3++%Hm.length]]],()=>jf(n));if(le("pick"),n<Bm.length-1)return Pt([["Grumbold",["Yes. I used to have one of those on my nose.","Yes. That one is my favourite. I keep it with the good stones."][n]]],()=>jf(n+1));Pt("grum1",()=>{M.em=3,ir(()=>{hn(),Is("Emberfire",Rt?"Tap the flame to throw it. It comes back in a few breaths.":"Press T to throw it. It comes back in a few breaths.")})})})}function K3(){let n=xe.grumbold,[e,t]=ht.gate,i=Math.hypot(e-120,t+770),s=(e-120)/i,r=(t+770)/i,a=re(120,-770),o=(h,d,u)=>ce(e+s*h-r*d,Math.max(re(e+s*h-r*d,t+r*h+s*d)+1,a+u),t+r*h+s*d);if(!n){D.smash=1,gx(),x0(),v0();return}M.busy=!0,M.v.set(0,0,0);let l=n.a;l.place(e+s*12,t+r*12,un(e+s*12,t+r*12,a+4)),F3(l,e+s*3.4,t+r*3.4,3.4,"walk-large"),zs(o(15,6.5,2.2),o(13,7.5,2.8),o(2,0,3),9.6),M.a.place(e+s*15,t+r*15+1),M.a.pos.y=un(M.a.pos.x,M.a.pos.z,a+4);let c=(h,d)=>setTimeout(()=>{l.play("two-handed-overhead-slam",{loop:!1,speed:.95,fade:.12,again:1}),setTimeout(()=>{le("boom",.8),le("clang"),le("chain",.5),Xn=d===3?1:.7,St(ce(e+s*.6,a+2.6,t+r*.6),24,{c:d===3?[2,1.6,.9]:[.7,.68,.62],glow:d===3?1:0,size:.1,v:5,up:2,life:.8}),d===3&&gx()},780)},h);c(3600,1),c(5200,2),c(6800,3),setTimeout(()=>{D.smash=1,x0(),zs(o(9,2,3.4),o(6,1,3),o(-16,0,1.6),3)},9e3),setTimeout(()=>{Ct=null,M.busy=!1;for(let h of["grumbold","orrin","captain","ward1","ward2","mag","snit"])pa(h);v0(),kr(e+s*8.5,t+r*8.5),M.a.yaw=Math.atan2(-s,-r),It=M.a.yaw+Math.PI;for(let h of Ot)h.siege||h.a.place(M.a.pos.x+(h.kind==="sefa"?2.4:-2.4),M.a.pos.z+2);for(let h of We)h.tag==="yard"&&(h.sleep=0,h.on=Ne(h.a.pos.x,h.a.pos.z,e,t)<34);Is("The gate is down","Into the yard!"),le("roar",.7),Dt()},11600)}function Ux(){let n=xe.voss?.a.pos||{x:120,z:-880};pa("voss");let e=Rn("voss",n.x,n.z,{dots:1});return I0(e.a),e.half=()=>{An("The blossom freezes on the branch."),Ar(ce(e.a.pos.x,e.a.pos.y,e.a.pos.z),30,1.4,[.6,1,1.5]),le("boom"),e.k={...e.k,sp:4.6};for(let t of[-1,1])Rn("guard",120+t*16,-862,{alert:1})},e.onDead=null,e.last=1,e}function $3(){let n=M.a.pos;for(let[e,t,i,s,r]of Y3){let a=Ne(n.x,n.z,t,i),o=e+t;if(r==="red"&&D.side.piers>=2||r==="hol"&&tn("marrow")||r==="av"&&(tn("bailiff")||D.step<De("lake"))||r==="wks"&&tn("wright")||r==="gob"&&(!tn("tansy")||D.gob==="share")||r==="sol"&&(D.step<De("bridge")||tn("gate"))||D.step<De("ilse")||D.step===De("end")&&Qi(t,i)<.1)continue;let l=We.some(c=>c.camp===o);if(a<150&&a>34&&!l&&!(Ir[o]>di)){Ir[o]=di+1e9;let c=Math.max(1,s-(D.opt.hard?0:1));for(let h=0;h<c;h++)Rn(e,t+(h-(s-1)/2)*3.2,i+h%2*3,{camp:o,onDead:r==="red"?()=>{D.side.piers===1&&!We.some(d=>d.camp===o&&!d.dead)&&(D.side.piers=2,An("The red pack is gone. Tell Piers."),Dt())}:null})}else if(a>230&&l){for(let c of We)c.camp===o&&(c.a.dispose(),c.gone=1);Ir[o]=0}}for(let e=We.length-1;e>=0;e--)We[e].gone&&We.splice(e,1)}function j3(){let n=In(),e=M.a.pos,t=yl(),i=t?Ne(t[0],t[1],e.x,e.z):1e9;if(he!=="play"||M.busy)return;if(n==="works"&&i<30){let r=We.find(a=>a.kind==="wright");r&&(hn(),r.a.play("idle-a"),Pt("wright",()=>{r.sleep=0,r.on=!0,ls=r,rs(r.k.name,1),le("roar")}))}if(n==="burr"&&i<15&&xe.fennel){an.bh=1;let r=re(zn[0],zn[1]);B3(ce(zn[0]+9.6,r+3,zn[1]+13.4),ce(zn[0]+5.4,r+2,zn[1]+8.6),ce(zn[0]-7,r+2,zn[1]-8),5.2,()=>{kr(zn[0]-.9,zn[1]-1.6),M.a.yaw=2.6,It=M.a.yaw+Math.PI,Pt("fennel0",hn)});return}if(n==="queen"){let r=We.find(a=>a.kind==="gobqueen");if(r&&r.sleep&&!r.dead&&i<12){let a=()=>{r.sleep=0,r.on=!0,ls=r,rs(r.k.name,1),le("roar",.6)};an.qn?a():(an.qn=1,Pt("queen0",a))}}if(n==="acorn"&&i<11&&xe.fennel&&(D.gob!=="share"||xe.mag)){kr(zn[0]-.9,zn[1]-1.6),M.a.yaw=2.6,It=M.a.yaw+Math.PI,Pt("acorn"+(D.gob||"take"),()=>{D.tea=1,D.dr=ga(),D.hp=Gi(),hn(),Ar(ce(...ht.stand),24,1.6,[2.2,1.2,.4]),St(ce(ht.stand[0],ht.stand[1]+.6,ht.stand[2]),40,{c:[2.6,1.4,.4],glow:1,size:.09,v:3,up:3,g:-.6,life:2}),le("level"),Is("Acorn-cup tea","You can carry one more draught.")});return}if(n==="bridge"&&i<6.5&&xe.grumbold&&!an.rd){an.rd=1,Dx();return}if(n==="gate"&&!D.smash&&i<11&&xe.captain&&xe.grumbold){Pt(ul()&&xe.mag?zc.gate.concat(zc.gateg):"gate",K3);return}if(n==="vesper"){let r=We.find(a=>a.kind==="vesper");if(r&&r.sleep&&!r.dead&&i<17&&We.filter(a=>a.tag==="yard"&&!a.dead).length===0){let a=()=>{r.sleep=0,r.on=!0,ls=r,rs(r.k.name,1),le("choir")};an.vs?a():(an.vs=1,Pt("vesper0",a))}}D.step>De("vesper")&&zx(r=>r.siege&&Ne(r.a.pos.x,r.a.pos.z,e.x,e.z)>55);let s=We.find(r=>r.kind==="voss"&&r.last);if(s&&s.dead&&!s.done){s.done=1,s.gone=1;let r=s.a.pos.clone(),a=s.a.yaw;s.a.dispose();for(let o of We)!o.dead&&o!==s&&(o.hp=0,ro(o));setTimeout(()=>{let o=Mi("voss","voss",r.x,r.z,a,{name:"Voss",cape:[.2,.38,.2],scale:1.1,idle:"tired-kneeling",fix:1});I0(o.a),o.a.play("tired-kneeling",{speed:.4}),xe.halvard&&(xe.halvard.a.place(r.x+2.6,r.z+1.4,un(r.x+2.6,r.z+1.4,r.y+2)),xe.halvard.idle="idle-a",xe.halvard.a.play("idle-a")),Pt("voss1",()=>{In()==="voss"&&hn()})},1500)}for(let r of Rx)r.m.visible&&Ne(r.x,r.z,e.x,e.z)<1.7&&!M.ride&&(r.m.visible=!1,D.herbs.push(r.i),le("pick"),An(D.herbs.length%3===0?`Emberwort: ${D.herbs.length} sprigs. You can carry another draught.`:`Emberwort, ${D.herbs.length%3} of 3 for another draught`),D.dr=Math.min(ga(),D.dr+(D.herbs.length%3===0?1:0)),Dt());for(let r of Cx){if(!r.m.visible)continue;let a=Ne(r.x,r.z,e.x,e.z);r.m.rotation.z=Math.sin(di*3)*.25,a<40&&Math.random()<.012&&le("pick",.25),a<1.8&&D.side.marta>=1&&(r.m.visible=!1,D.bells.push(r.i),le("bell",.3),An(`A sheep bell, ${D.bells.length} of 3`),D.bells.length>=3&&(D.side.marta=2),Dt())}cs.forEach((r,a)=>{!D.found.includes(a)&&Ne(r[1],r[2],e.x,e.z)<9&&(D.found.push(a),An(`Hearth found: ${r[0]}`),le("pick"),Dt())})}function Nx(n){let e=D.step,t=e===De("end"),i=(s,r)=>Pt(s,r);switch(n){case"tansy":return i(t?"tansy9":"tansy1");case"fennel":return i(t?"fennel9":e===De("queen")?"fennel3":"fennel2");case"dobbin":return i(t?"dobbin9":"dobbin0");case"pip":return i("burrA");case"nettie":return i("burrB");case"mag":return i(D.gob==="take"?"mag2":"mag1");case"snit":return i("snit1");case"vesper":return i("vesper9");case"captain":return i(t?"harrow9":"ward1");case"ward1":return i("ward1");case"ward2":return Pt(zc.ward2);case"grumbold":return e<De("bridge")?i("grum00"):e===De("bridge")?an.rd?jf(0):(an.rd=1,Dx()):e===De("camp")?i("grum3"):i(t?"grum9":"grum2");case"orrin":return e<=De("bridge")?i("orrin0"):i(t?"orrin9":"orrin2");case"osric":return e===0?i("osric0",hn):e===1?i("osric1"):e===De("end")?i("osric4"):tn("chain1")?i("osric3"):i("osric2");case"ilse":return xe.ilse.camp?e===De("camp")?Q3():i("ilse2"):e===De("ilse")?i("ilse0",()=>{hn(),D.dr=ga(),Is("A rude and useful elk",Rt?"Tap the elk button to call him":"Press G to whistle, E to mount")}):e===De("end")?i("ilse9"):tn("chain1")?i("ilse3"):e===De("hollow")?i("ilse1"):i("ilse2");case"sefa":return e===De("end")?i("sefa9"):i("sefa0",()=>{hn()});case"bran":return e===De("end")?i("bran9"):i("bran0",()=>{hn()});case"marta":{let s=D.side.marta;return s===0?i("marta0",()=>{D.side.marta=D.bells.length>=3?2:1,Dt()}):s===1?i("marta1"):s===2?i("marta2",()=>{D.side.marta=3,D.arrows=24,D.res+=60,fl(),An("You can carry 24 arrows now."),Dt()}):i("marta3")}case"piers":{let s=D.side.piers;return s===0?i("piers0",()=>{D.side.piers=1,Dt()}):s===1?i("piers1"):s===2?i("piers2",()=>{D.side.piers=3,D.res+=60,fl(),An("Your blade bites deeper."),Dt()}):i("piers3")}case"halvard":return e===De("end")?i("hal1"):e===De("garden")?i("halvard",()=>{xe.halvard.a.play("idle-a"),xe.halvard.idle="idle-a",Pt("voss0",()=>{hn(),Ux().on=!0})}):null;case"voss":if(e===De("end"))return i("vossend")}}function Q3(){let n=Ot.find(t=>t.kind==="sefa"),e=Ot.find(t=>t.kind==="brannoch");n&&(n.a.place(-83,-125),n.still=1),e&&(e.a.place(-90,-124),e.still=1),ir(()=>{Wi("night"),M.a.place(-86,-132.5),M.a.yaw=0,xe.ilse.a.place(-90,-129),Pt("camp",()=>{ir(()=>{Wi("dawn");for(let t of Ot)t.still=0;D.hp=Gi(),D.dr=ga(),hn(),Is("Morning","The road north is open")})})})}function Fx(n){D.end=n,M.busy=!0,Pt(n,()=>{M.busy=!0,he="scene";let[e,t,i]=ht.dais,s=an.stag;le("chain"),le("boom"),D.broken[3]=1,we.uChain.value[3].w=52;for(let r=0;r<6;r++)setTimeout(()=>Ar(ce(e,i+.4,t),30+r*26,2,[1.5,1.6,.7]),r*320);zs(ce(e-9,i+2.2,t+13),ce(e-7,i+3.2,t+12),ce(e,i+4.2,t),9),s?.play("rear",{loop:!1,speed:.8}),setTimeout(()=>{he="play",M.busy=!1,Pt("stag",()=>{he="scene",M.busy=!0,M.a.over("kneel",{speed:1}),zs(ce(e+14,i+7,t+34),ce(e+40,i+60,t+120),ce(e,i+3,t),13,ce(60,60,-300)),s&&(s.play("run",{speed:1.1}),an.run=1),setTimeout(()=>Yf(jv[n],()=>{ir(()=>{hn(),Ct=null,M.busy=!1,he="play",Wi("day"),kr(-184,658),Is("Spring","and the road is yours"),Dt()})}),7e3)})},5200)})}function Wi(n,e){D.opt.theme==="light"&&(n="day"),D.opt.theme==="dark"&&(n="night"),sm(n,e),M.hour=n}function eT(n){Dt(),D.hp=Gi(),D.dr=ga(),D.arrows=Math.max(D.arrows,D.side.marta>2?24:12),M.st=no(),le("fire",.6),he="menu",document.exitPointerLock?.(),M.a.play("sitting-idle",{fade:.3}),jm(D,cs,n,u0(),{go:e=>{ir(()=>{E0();for(let t in Ir)Ir[t]=0;kr(cs[e][1]+2,cs[e][2]+1.4),he="play";for(let t of Ot)t.a.place(M.a.pos.x+2,M.a.pos.z+2);Cn&&!M.ride&&Cn.a.place(M.a.pos.x+7,M.a.pos.z+5),P0(),Dt()})},hour:e=>{ir(()=>{Wi(e,!0);for(let t in Ir)Ir[t]>1e8&&(Ir[t]=0);he="play",Dt()})},up:e=>{if(D.pts>0&&D.lv[e]<8)return D.pts--,D.lv[e]++,D.hp=Gi(),le("level"),Dt(),!0},close:()=>{he="play",M.a.play("idle-a"),Dt()}})}function kr(n,e){let t=M.a;t.place(n,e),t.pos.y=un(n,e,re(n,e)+4),M.v.set(0,0,0),M.ground=!0,M.cz=void 0,ja.set(n+Math.sin(It)*4,t.pos.y+2,e+Math.cos(It)*4),hl.copy(t.pos)}function zr(){if(he==="talk")return Km();if(he==="scene")return $m();he!=="play"||M.busy||ma&&ma.act()}var ma=null;function tT(){if(ma=null,he!=="play"||M.busy)return;let n=M.a.pos,e=1e9,t=(i,s,r,a)=>{i<s&&i<e&&(e=i,ma={label:r,act:a})};M.ride&&(ma={label:"Dismount",act:A0});for(let i of C0)i.ok()&&t(Ne(i.x,i.z,n.x,n.z),i.r,i.label,i.act);if(!M.ride){for(let i in xe){let s=xe[i];M.combat>0||s.mute||i==="voss"&&D.step<De("end")||i==="halvard"&&![De("garden"),De("end")].includes(D.step)||t(Ne(s.a.pos.x,s.a.pos.z,n.x,n.z)-(s.a.scale>1.6?1.2:0),2.7,`Talk to ${s.name}`,()=>Nx(i))}if(Cn&&Cn.s!=="ride"&&t(Ne(Cn.a.pos.x,Cn.a.pos.z,n.x,n.z)+.6,3.7,"Ride the elk",Sx),In()==="free"){let[i,s]=ht.dais;t(Ne(i,s,n.x,n.z),7.5,"Open the last lock",()=>Nc("What becomes of Casimir Voss?",[["Offer him your hand","mercy"],["Leave him in his garden","leave"]],Fx))}}}var xx="";function nT(){let n=M.a.pos,e="";for(let[a,o,l,c]of tx)if(Ne(o,l,n.x,n.z)<c){e=a;break}e&&e!==xx&&(an["r"+e]||(an["r"+e]=1,!ls&&M.combat<0&&Wf(e)),xx=e);let t=Qi(n.x,n.z),i=ts(n.x,n.z),s=1e9;for(let a=0;a<wr.length;a+=4){let o=wr[a];s=Math.min(s,Ne(o[0],o[1],n.x,n.z))}let r=Math.max(0,1-Math.abs(Ne(480,230,n.x,n.z)-190)/60);Yv(M.combat>0||ls?"battle":D.end||t<.08?"thaw":In()==="camp"&&Ne(-90,-130,n.x,n.z)<30?"camp":Ne(-180,640,n.x,n.z)<100?"home":Ne(480,230,n.x,n.z)<280?"lake":t>.45?"cold":"road",{wind:.012+t*.05+ze((n.y-60)/300)*.04,water:Math.max(jt(34,4,s)*.05,r*.018),birds:t<.12&&we.uNight.value<.5?1:0}),we.uExp.value=wc.base}var l0=1;function iT(n){let e=Qe.position,t=Qi(e.x,e.z),i=Ks(e.x,e.z,3)*.55+.45*ze(Ks(e.x,e.z,0)*we.uLW.value.x+Ks(e.x,e.z,1)*we.uLW.value.y+Ks(e.x,e.z,2)*we.uLW.value.z),s=Te(1.36,1,jt(.12,.65,i))*Te(1,.66,jt(.25,.62,t)*(1-we.uNight.value));l0=Te(l0,s,Math.min(1,n*1.4)),we.uExp.value=(wc.base||.6)*l0}var $f=0,Gn={n:0,t:0,bad:0,good:0},ui=1,Bc=0,nt={fps:0,scale:1},fi=null,to=null,c0=.2,L0=n=>{D.opt.pic=n,fi&&(fi.set(n),n==="sharp"&&(fi.scale=fi.max),Ei())};function Ei(){if(!dn||!os||!M.a)return;let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,3),i=et.scale*ui,s=i;if(et.hdr){i=et.scale,s=t;let o=et.hand?3.1:5.2,l=n*e*s*s/1e6;l>o&&(s*=Math.sqrt(o/l)),t>1.2&&(i=s*(et.rs||.8)),i*=fi?fi.scale:1;let c=et.hand?1.85:4.4,h=n*e*i*i/1e6;h>c&&(i*=Math.sqrt(c/h))}dn.setPixelRatio(1);let r=Math.max(et.hdr?240:320,Math.round(n*i)),a=Math.max(180,Math.round(e*i));dn.setSize(et.hdr?Math.max(240,Math.round(n*s)):r,et.hdr?Math.max(180,Math.round(e*s)):a,!1),et.px=a,os.size(r,a),Lc.value=a,nt.inner=r+"x"+a,Qe.aspect=n/e,Qe.updateProjectionMatrix(),Ym()}function pl(n){let e=n*(ks<1?ks:1);ks<1&&(ks=Math.min(1,ks+n*3.2)),di+=e,we.uT.value=di,Bc++;let t=he!=="menu"&&he!=="map";if(M.a&&he!=="title"&&he!=="make"){if(t){k3(e),L3(e);for(let i of We)R3(i,e);for(let i of Ot)P3(i,e);O3(e),E3(e),Bc%12===0&&(j3(),$3(),tT(),Xm(ma?.label||"")),Bc%20===0&&nT(),Bc%30===7&&Ax()}if(q3(e),an.run&&an.stag){let i=an.stag;i.pos.z+=9*e*2,i.pos.x-=2*e,i.yaw=-.12,i.pos.y=re(i.pos.x,i.pos.z)+.1}}if(Bc%240===9&&xm(et.hdr?14:12),he==="make"?sr.tick(e,Qe):(Qe.view?.enabled&&Qe.clearViewOffset(),D3(n)),Qe.updateMatrixWorld(),os?.on){let i=Ct&&to&&!to.gone&&(he==="talk"||he==="scene")?1:0;i&&(os.focus=to.headAt(st).distanceTo(Qe.position)),os.lens+=(i-os.lens)*Math.min(1,n*(i?5:3)),os.lens<.012&&!i&&(os.lens=0),c0+=((i?1:he==="title"?0:.22)-c0)*Math.min(1,n*4);let s=Qe.matrixWorld.elements,r=we.uKey.value.set(s[8]*.62+s[0]*.58,s[9]*.62+.62,s[10]*.62+s[2]*.58).normalize();we.uKeyC.value.set(1,.92,.82).multiplyScalar(.46*c0/Math.max(we.uExp.value,.1))}we.uP.value.copy(he==="title"||he==="make"||!M.a||Ct?Qe.position:M.a.pos),Ls&&(Ls.shown=he==="title"),bf(dn,n),iT(n),om(Qe);for(let i of Qs)i.update(e,Qe.position,wf);Cm(Qe.position,wf,we.uNight.value),Rm(he==="title"||Ct||he==="make"?Qe.position:M.a.pos,Math.max(we.uNight.value,0)),Fm(e,Qe.position),M.a&&he!=="title"&&Zm(D,M,Gi(),no(),ga(),It,yl(),cs,Qe,Ct||M.busy?"scene":he),Zv()}var sT=0,yx=ce(0,0,0);function ml(){let n=he==="title"||he==="make"||Ct?Qe.position:M.a.pos,e=ce(0,0,0);Qe.getWorldDirection(e),yx.set(n.x+e.x*et.sR*.45,n.y,n.z+e.z*et.sR*.45),!nt.noShadow&&(!(et.lite||et.hand)||sT++%2===0||Ct)&&rm(dn,yx),os.render($e,Qe,M.hurt)}var rd=!1;async function ad(){rd=!0;let n=dn.getContext(),e=new Uint8Array(4),t=[],i=(f=6)=>{ml(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e);let p=performance.now();for(let v=0;v<f;v++)ml();return n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e),(performance.now()-p)/f},s=()=>new Promise(f=>setTimeout(f,20)),r=f=>f.sort((p,v)=>p-v)[f.length>>1],a=_0("fps");a.hidden=!1,a.style.whiteSpace="pre";for(let f=0;f<4;f++)i();let o=r([i(),i(),i()]);t.push(`all ${o.toFixed(1)}  ${dn.domElement.width}x${dn.domElement.height}  ${In()}`);let l=async(f,p,v)=>{let g=[];for(let m=0;m<3;m++){let x=i();p();let _=i();v(),g.push(x-_),await s()}t.push(`${f} ${r(g).toFixed(1)}`),a.textContent=t.join(`
`)},c=nt.noShadow;await l("shadow pass",()=>{nt.noShadow=1},()=>{nt.noShadow=c});let h={},d=f=>f.userData.k||(f.material?.name==="actor"?"people":"places");for(let f of $e.children)f.visible&&(h[d(f)]||(h[d(f)]=[])).push(f);for(let f in h)await l(f,()=>h[f].forEach(p=>{p.visible=!1}),()=>h[f].forEach(p=>{p.visible=!0}));await l("people, far shapes",()=>jo(1),()=>jo(-1)),await l("people, plain paint",()=>jo(2),()=>jo(-2)),t.push(`triangles ${dn.info.render.triangles/1e3|0}k, calls ${dn.info.render.calls}`);for(let f in h)h[f].forEach(p=>{p.visible=!1});nt.noShadow=1,t.push(`empty ${r([i(),i(),i()]).toFixed(1)}`);for(let f in h)h[f].forEach(p=>{p.visible=!0});nt.noShadow=c;let u=ui;return ui*=.5,Ei(),t.push(`half size ${r([i(),i(),i()]).toFixed(1)}`),ui=u,Ei(),a.textContent=t.join(`
`),t}var k0=()=>{rd=!1,_0("fps").style.whiteSpace=""},rT=[null,()=>{Ko(.72),et.near*=.86},()=>{et.full*=.6,et.lod*=.86,et.rocks*=.75},()=>{Ko(.5),If(.75),et.near*=.86}];function Ox(n){if(requestAnimationFrame(Ox),rd||et.hdr&&n-$f<fi.gap)return;let e=Math.min((n-$f)/1e3,.25);if($f=n,document.hidden||e<=0)return;e>.19&&(Gn.n=Gn.t=0);let t=Math.min(e,.1),i=performance.now();t>.05?(pl(t/2),pl(t/2)):pl(t),ml(),nt.cpu=(nt.cpu||0)*.95+(performance.now()-i)/1e3*.05;let s=r=>{nt.fps=r;let a=_0("fps");a.hidden=!D.opt.fps,D.opt.fps&&(a.textContent=`${r.toFixed(0)} frames a second${et.hdr&&fi.lock?" (steady 30)":""}, ${nt.inner||""}${et.hdr?` to ${dn.domElement.width}x${dn.domElement.height}`:""}, ${(nt.cpu*1e3).toFixed(1)} ms script, ${(et.hdr?os.tris:dn.info.render.triangles)/1e3|0}k triangles${nt.lean||fi?.lean?", lean":""}${nt.noShadow?", no shadow":""}`)};if(et.hdr){let r=fi.frame(e,n);fi.t===0&&fi.n===0&&s(fi.fps),r?.scale&&Ei(),r?.lean&&rT[r.lean]?.(),nt.scale=fi.scale;return}if(Gn.n++,Gn.t+=e,Gn.t>1.6){let r=Gn.n/Gn.t;Gn.n=Gn.t=0,s(r);let a=et.hdr?48:29,o=performance.now(),l=et.lite?.78:.62;nt.s0?(r<nt.f0*1.08&&!et.hdr&&(ui=nt.s0,nt.pin=o+45e3,Ei()),nt.s0=0,Gn.bad=0):nt.u0?(r<a*.8&&(ui=nt.u0,nt.nope=o+6e4,Ei()),nt.u0=0,Gn.bad=Gn.good=0):r<a*.86?(Gn.good=0,++Gn.bad>2&&(Gn.bad=0,nt.lean?ui>l&&!(nt.pin>o)?(nt.s0=ui,nt.f0=r,ui=Math.max(l,ui*.88),Ei()):nt.lean<2?(nt.lean=2,If(.7),Ko(.45)):!nt.noShadow&&r<14&&(nt.noShadow=1,we.uShM.value.makeScale(0,0,0)):(nt.lean=1,Ko(.6),et.near*=.8,et.rocks*=.7))):(Gn.bad=0,++Gn.good>6&&(Gn.good=0,nt.noShadow&&!nt.once?(nt.once=1,nt.noShadow=0):ui<1&&!(nt.nope>o)&&(nt.u0=ui,ui=Math.min(1,ui*1.12),Ei()))),nt.scale=ui}}function Bx(){for(let n=0;n<3;n++)if(D.broken[n]){let e=ca[n];e.broken=!0,e.ch.visible=!1,we.uChain.value[n].w=dl[n]}ca.forEach((n,e)=>we.uChain.value[e].set(n.x,n.z,0,D.broken[e]?dl[e]:-20)),we.uChain.value[3].set(120,-884,0,D.broken[3]?dl[3]:52)}async function Qf(n){if(M.a&&M.a.kind===n)return;await aa([n]);let e=M.a,t=new li(n,{});if(e){t.place(e.pos.x,e.pos.z,e.pos.y),t.yaw=e.yaw;for(let i in e.gear)e.hold(i,null);e.dispose()}M.a=t,D.hero=n,Zf=f0=null,xa(null)}async function _l(n){if(Er(),Bf(D.opt.snd),ed=!0,n){let e=D.opt,t=D.hero;D=w0(),D.opt=e,D.hero=t}await Qf(D.hero),M.a.shown=!0,await aa(["elder","ilse","marta","piers","husk"]),ir(()=>{qm(),z3();for(let e of Object.keys(xe))pa(e);if(E0(),Bx(),It=D.yaw+Math.PI,Bi=.14,kr(D.x,D.z),M.a.yaw=D.yaw,$a.visible=!tn("sword"),he="play",Wi(D.step<1?"dawn":M.hour||"day",!0),kx(),qf(ni[D.step].goal),Uc(D,M,Gi(),no(),ga()),n){he="scene",M.busy=!0;let e=re(-180,640);zs(ce(-330,e+75,820),ce(-215,e+9,700),ce(-180,e+2,640),26,ce(-184,e+1.6,650)),Yf($v,()=>{Ct=null,he="play",M.busy=!1,ja.copy(Qe.position),Wf("Thornwick"),Dt()})}})}async function od(){Dt(),Oa(D,!0),ed=!1,he="title",Ct=null,M.lock=null,Tx()}function ld(n){D.opt.theme=n,document.documentElement.dataset.theme=n==="light"?"light":n==="dark"?"dark":"",Wi(n==="light"?"day":n==="dark"?"night":he==="title"?"dusk":"day")}var bl=()=>D.step>0||D.lore.length>0,Dr=()=>{try{localStorage.setItem(b0,JSON.stringify(D))}catch{}};var wl=(n,e)=>{It-=n,Bi=ze(Bi+e*(D.opt.inv?-1:1),-.42,1.15)},z0=n=>{Wc=ze(Wc+n,2.6,8)},D0=n=>{Pr.run=n},Ds=n=>{n&&he==="play"&&!M.block&&(M.bt=0),M.block=n?1:0},y0=0,U0=n=>{y0=n};async function N0(n){n.addEventListener("webglcontextlost",i=>{i.preventDefault(),Dt(),rd=!0,window.dispatchEvent(new Event("picturelost"))}),dn=new tf({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1}),dn.toneMapping=Di,dn.outputColorSpace=Ra,dn.info.autoReset=!0;let e=location.hash.match(/tier(\d)/),t=e?+e[1]:D.opt.tier>=0?D.opt.tier:tv(dn.getContext());M.tier=t,et={...Wo[t]},Rt&&t>0&&Object.assign(et,Q1,t===1?ev:{}),y0&&et.hdr&&Object.assign(et,{shadow:1024,near:Math.min(et.near,70),grass:et.grass*.6|0,msaa:2,lean:1}),et.hdr&&(fi=new hf({wish:D.opt.pic||"auto",canLock:Rt,scale:Rt?.84:1,lo:Rt?.56:.62,max:y0?.8:1})),rv(dn,et.hand),cv({...t?{SOFT:1}:{LITE:1},...et.hdr?{HDR:1}:{}}),Qe=new jn(56,innerWidth/innerHeight,.12,4200),await Promise.all([am(et),vm()]),await Am(),os=new kc(dn,et),V3(),Nm(cs.map(([i,s,r],a)=>[s,an[a]+.1,r,1]).concat(el)),Bx(),await Promise.all([Qf(D.hero),Tx()]),M.a.shown=!1,M.a.place(-186,664),Ei(),addEventListener("resize",Ei),Wi(D.opt.theme==="light"?"day":D.opt.theme==="dark"?"night":"dusk",!0),bf(dn,0),document.documentElement.dataset.theme=D.opt.theme==="light"?"light":D.opt.theme==="dark"?"dark":"",pl(.02),ml(),window.__hold||($f=performance.now(),requestAnimationFrame(Ox)),addEventListener("pagehide",()=>{Dt(),Oa(D,!0)}),setInterval(Dt,2e4),window.__g={now:sd,tapAt:id,bench:ad,packs:av,pic:()=>os,S:()=>D,P:M,W:Mf,Q:Pf,B:zf,F:Om,U:we,cam:Qe,rd:dn,step:pl,draw:ml,enemies:We,allies:Ot,npcs:xe,things:C0,put:kr,foe:Rn,attack:Vi,dodge:gl,ember:vl,use:zr,talk:Pt,hour:Wi,key:Si,wish:Jc,setMode:so,mode:()=>he,setYaw:(i,s)=>{It=i,s!==void 0&&(Bi=s)},begin:_l,perf:nt,stepId:In,goalPos:yl,nextStep:hn,speak:Nx,cur:()=>ma,whistle:xl,mount:Sx,hurtFoe:io,at:De,T:et,setBlock:Ds,view:zs,noView:Ex,ending:Fx,height:re,UI:t0,hero:Qf,elk:()=>Cn,breakChain:Lx,setTheme:ld}}var{joy:Bt,look:pi,P:Hx}=jc,Qc=()=>D.opt,aT=()=>Qc().lefty===1,B0=Math.hypot,oT=[.66,1,1.5],H0=0,hd=0;function Gx(n,e,t=1,i=16){let s=Math.min(3,B0(n,e)/Math.max(i,6)),r=(1+Math.min(.9,s*.42))*oT[Qc().look??1]*t;pi.at=performance.now(),H0+=Math.abs(n)*r*.0062,he==="play"&&wl(n*r*.0062,e*r*.0046)}var cd=54,ao={auto:0};function eh(n){D0(n)}function G0(){ao.auto&&(ao.auto=0,Bt.x=Bt.y=0,eh(!1),N("joy").classList.remove("auto"))}function Vx(n){let e=(n.clientX-Bt.ox)/cd,t=(n.clientY-Bt.oy)/cd,i=B0(e,t);if(i>2.6){let o=(i-2.6)/i;Bt.ox+=e*o*cd,Bt.oy+=t*o*cd,Wx(Bt.ox,Bt.oy),e*=2.6/i,t*=2.6/i}eh(i>1.22);let s=i>1.7&&t<-1.45&&Math.abs(e)<1.05;N("joy").classList.toggle("far",i>1.22),N("joy").classList.toggle("lock",s),ao.lock=s;let r=Math.min(1,i)/Math.max(i,.001),a=i<.14;Bt.x=a?0:e*r,Bt.y=a?0:t*r,N("nub").style.transform=`translate(${e*r*42}px,${t*r*42}px)`}var Wx=(n,e)=>{let t=N("joy");t.style.left=n+"px",t.style.top=e+"px"};function O0(){let n=N("joy");n.classList.remove("on","far","lock"),n.style.left=n.style.top="",N("nub").style.transform=""}function lT(){if(Bt.id=null,ao.lock&&he==="play"){ao.auto=1,ao.lock=0,Bt.x=0,Bt.y=-1,eh(!0),O0(),N("joy").classList.add("auto"),ya("auto"),le("ui");return}Bt.x=Bt.y=0,eh(!1),O0()}var cT=n=>aT()?n>innerWidth*.56:n<innerWidth*.44,lr=null;function qx(n){he==="play"&&(cT(n.clientX)&&Bt.id===null?(G0(),Bt.id=n.pointerId,Bt.ox=n.clientX,Bt.oy=n.clientY,Wx(Bt.ox,Bt.oy),N("joy").classList.add("on"),Vx(n),lr={id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now()}):pi.id===null&&(pi.id=n.pointerId,pi.x=n.clientX,pi.y=n.clientY,pi.t=n.timeStamp,lr={id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now()}))}function Xx(n){if(n.pointerId===Bt.id)Vx(n);else if(n.pointerId===pi.id){let e=n.clientX-pi.x,t=n.clientY-pi.y;pi.x=n.clientX,pi.y=n.clientY,Gx(e,t,1,n.timeStamp-pi.t),pi.t=n.timeStamp}}function Yx(n){lr&&lr.id===n.pointerId&&(performance.now()-lr.t<280&&B0(n.clientX-lr.x,n.clientY-lr.y)<12&&he==="play"&&id(lr.x,lr.y)&&ya("lock"),lr=null),n.pointerId===Bt.id&&lT(),n.pointerId===pi.id&&(pi.id=null)}var F0;function or(n,e,t,i=0){let s=N(n),r=null,a=0,o=0,l=0;s.addEventListener("pointerdown",h=>{if(h.preventDefault(),h.stopPropagation(),r===null){r=h.pointerId;try{s.setPointerCapture(r)}catch{}a=h.clientX,o=h.clientY,l=h.timeStamp,s.classList.add("dn"),G0(),e()}}),s.addEventListener("pointermove",h=>{if(h.pointerId!==r||!i)return;let d=h.clientX-a,u=h.clientY-o;a=h.clientX,o=h.clientY,Gx(d,u,i,h.timeStamp-l),l=h.timeStamp});let c=h=>{h.pointerId===r&&(r=null,s.classList.remove("dn"),t?.())};for(let h of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(h,c)}function Zx(){or("ta",()=>{Vi(),ya("strike"),clearTimeout(F0),F0=setTimeout(()=>Vi(!0),300)},()=>clearTimeout(F0),.8),or("td",()=>{gl(),ya("roll")}),or("tj",Kc),or("tb",()=>{Ds(!0),ya("block")},()=>Ds(!1),.8),or("tr",()=>{Yc(),ya("bow")},Zc,.62),or("te",xl),or("tf",vl),or("th",()=>{Xc(),ya("drink")}),or("tl",()=>{$c(),ya("lock")}),or("use",zr);for(let n of["touchstart","touchmove"])document.addEventListener(n,e=>{let t=e.target;(t.id==="view"||t.closest?.("#thumbs,#joy,#use"))&&e.preventDefault()},{passive:!1})}var hT=(n,e)=>{let t=N(n);t.hidden===e&&(t.hidden=!e)};function Jx(){if(!Rt)return;let n=sd();if(!n)return;let e=!n.ride&&!n.swim;for(let[t,i]of[["ta",n.armed&&e],["tb",n.armed&&e],["tr",n.armed&&e&&n.arrows>0],["td",e&&n.walks],["tj",!n.ride],["tf",n.ember&&e],["th",n.armed],["te",n.elk],["tl",e&&(n.foes>0||n.lock)]])hT(t,!!i);if(N("th").classList.toggle("call",n.low&&n.dr>0),N("th").dataset.n=n.dr,N("tr").dataset.n=n.arrows,N("tf").dataset.n=n.em,N("tl").classList.toggle("held",n.lock),N("te").classList.toggle("held",n.ride),N("hud").classList.toggle("aiming",n.aim>0),n.aim>0){let t=Math.min(1,n.aim/.5);N("aim").style.transform=`translate(-50%,-50%) scale(${1.7-.7*t})`,N("aim").classList.toggle("hit",n.mark)}ao.auto&&(he!=="play"||n.combat||n.swim||Hx.busy)&&G0(),he!=="play"&&Bt.id!==null&&(Bt.id=null,Bt.x=Bt.y=0,eh(!1),O0()),hd+=n.moved,dT(n)}var uT={walk:["Slide your left thumb here to walk. Push further to run.","W A S D to walk. Hold Shift to run.","joy"],look:["Slide your right thumb to look around.","Click the picture, then move the mouse to look around.","right"],mark:["The gold marker shows where to go next.","The gold marker shows where to go next.","top"],use:["Tap the button to talk or pick up.","Press E to talk or pick up.","use"],strike:["Tap the sword to strike. Keep holding for a heavy blow.","Click to strike. Hold the click for a heavy blow.","ta"],roll:["Tap the arrow to roll clear of a blow.","Press F to roll clear of a blow.","td"],block:["Hold the shield to block. Raise it just in time to turn the blow aside.","Hold the right mouse button to block. Raise it just in time to turn the blow aside.","tb"],lock:["Tap a foe to keep facing it.","Press Tab to keep facing a foe.","top"],bow:["Hold the bow, slide to aim, let go to shoot.","Hold R to aim the bow, let go to shoot.","tr"],drink:["Tap the flask to heal.","Press H to drink and heal.","th"],auto:["To keep running, push the stick up into the lock and let go.","","joy"]},Yn=null,Kx=0,$x=0,jx=0,Ml=()=>Qc().tips||(Qc().tips=[]),Qx=()=>{Qc().tips=[],hd=H0=0,Yn=null,Dr()};function ya(n){n==="strike"&&Yn==="strike"&&++jx<2||(Yn===n?ey(n):["roll","block","bow","lock","drink","auto"].includes(n)&&!Ml().includes(n)&&Ml().push(n))}function ey(n){Ml().includes(n)||Ml().push(n),N("coach").classList.remove("on"),document.querySelectorAll(".ring").forEach(t=>t.classList.remove("ring")),Yn=null,$x=performance.now()+900,Dr()}function fT(n){let e=uT[n],t=Rt?e[0]:e[1];if(!t){Ml().push(n);return}Yn=n,Kx=performance.now();let i=N("coach");i.textContent=t,i.dataset.at=Rt?e[2]:"top",i.classList.add("on");let s=Rt&&(e[2]==="joy"?N("joy"):document.getElementById(e[2]));s&&s.classList.add("ring")}function dT(n){let e=performance.now();if(he!=="play"||Hx.busy){Yn&&(N("coach").classList.remove("on"),document.querySelectorAll(".ring").forEach(r=>r.classList.remove("ring")),Yn=null);return}if(Yn){let r=e-Kx;(Yn==="walk"&&hd>5||Yn==="look"&&H0>1||Yn==="mark"&&r>6500||Yn==="use"&&!n.use&&r>1200||Yn==="strike"&&!n.foes&&r>4e3&&jx>0||Yn==="drink"&&!n.low||r>(Yn==="walk"||Yn==="look"?3e4:14e3))&&ey(Yn);return}if(e<$x)return;let t=Ml(),i=r=>!t.includes(r),s=null;i("walk")&&!n.combat?s="walk":i("look")&&!n.combat?s="look":i("mark")&&!n.combat?s="mark":i("use")&&n.use?s="use":n.armed&&(i("drink")&&n.low&&n.dr>0?s="drink":i("strike")&&n.near<9?s="strike":!i("strike")&&i("roll")&&n.near<8?s="roll":!i("roll")&&i("block")&&n.near<8?s="block":i("lock")&&!i("block")&&n.foes>1&&n.near<14?s="lock":i("bow")&&!i("strike")&&n.arrows>0&&n.foes>0&&n.near>11&&(s="bow")),!s&&Rt&&i("auto")&&!i("mark")&&Bt.run&&hd>90&&!n.combat&&(s="auto"),s&&fT(s)}var Ur=N("view"),{key:ud,joy:ZR,look:Ai,P:th}=jc;iv(n=>{N("bar").style.transform=`scaleX(${Math.min(1,n)})`,N("pct").textContent=Math.round(Math.min(1,n)*100)+"%"});document.documentElement.classList.toggle("touch",Rt);var mT=()=>{let n=D.opt,e=N("hud");e.classList.toggle("lefty",!!n.lefty),e.style.setProperty("--s",[.86,1,1.16][n.size??1])},Tl=()=>{mT();for(let n of document.querySelectorAll("[data-o]")){let[e,t]=n.dataset.o.split(":");n.setAttribute("aria-pressed",String(e==="hero"?D.hero:e==="tier"?D.opt.tier<0?th.tier:D.opt.tier:D.opt[e])===t)}};document.querySelectorAll("[data-o]").forEach(n=>n.onclick=()=>{le("ui");let[e,t]=n.dataset.o.split(":");e==="theme"?ld(t):e==="snd"?(D.opt.snd=t==="true",Er(),Bf(D.opt.snd)):e==="hero"?D.hero=t:e==="tier"?(D.opt.tier=+t,Dr(),N("tnote").hidden=+t===th.tier):e==="pic"?L0(t):D.opt[e]=+t,Tl(),Dr()});N("treload").onclick=()=>{Dt(),Dr(),location.reload()};N("cred").onclick=()=>{Er(),le("ui"),N("credits").hidden=!1,N("credits").scrollTop=0};function us(n){for(let e of["menu","map","credits"])N(e).hidden=e!==n;if(!n){(he==="menu"||he==="map")&&so(N("hud").hidden?"title":"play");return}if(he==="play"&&so("menu"),document.exitPointerLock?.(),n==="map")Qm(D,th,yl(),gT()),e0(D),requestAnimationFrame(()=>ty?.());else{Tl();let e=N("hud").hidden;N("mquit").hidden=N("restart").hidden=N("mgo").hidden=e,N("mhead").textContent=e?"Settings":"Paused",N(n).scrollTop=0}Rt||N(n).querySelector("button").focus()}var gT=()=>window.__he;document.querySelectorAll("[data-x]").forEach(n=>n.onclick=()=>{le("ui"),us(null)});N("bmap").onclick=()=>he==="play"&&us("map");N("bmenu").onclick=()=>he==="play"&&us("menu");N("tset").onclick=()=>{Er(),N("menu").hidden=!1,Tl(),N("mquit").hidden=N("restart").hidden=N("mgo").hidden=!0,N("mhead").textContent="Settings",N("menu").scrollTop=0,Rt||N("menu").querySelector("button").focus()};var ty=null;N("mgo").onclick=()=>{le("ui"),us(null)};N("hints").onclick=()=>{le("ui"),Qx(),N("hints").textContent="Hints will show again"};var V0=0;N("go").onclick=async()=>{if(!V0){if(Er(),fd){V0=1;let n=N("go").textContent;N("go").textContent="Fetching your tale",await Promise.race([fd,new Promise(e=>setTimeout(e,5e3))]),V0=0,N("go").textContent=n,nh()}Z0(),bl()?_l(!1):(N("pick").hidden=!1,N("title").classList.add("dim"),Tl())}};N("new").onclick=()=>{Er(),N("pick").hidden=!1,N("title").classList.add("dim"),Tl()};N("pgo").onclick=()=>{N("pick").hidden=!0,N("title").classList.remove("dim"),Z0(),_l(!0)};N("pback").onclick=()=>{N("pick").hidden=!0,N("title").classList.remove("dim")};N("mquit").onclick=()=>{us(null),od(),Xf(),nh()};var W0=0;N("restart").onclick=()=>{if(!W0){W0=1,N("restart").textContent="Press again to begin a new tale",setTimeout(()=>{W0=0,N("restart").textContent="Start over"},3500);return}us(null),_l(!0)};var nh=()=>{let n=bl();N("go").textContent=n?"Continue":"Begin",N("new").hidden=!n,N("where").hidden=!n,n&&(N("where").textContent="Your tale: "+ni[D.step].goal+(Y0?`. Saved on your ${Y0}`:""))},Y0="",fd=null;N("mk0").onclick=()=>{Er(),N("title").hidden=!0,so("make"),sr.open(()=>{so("title"),N("title").hidden=!1,Wi("dusk")},n=>Wi(n))};N("mn").onclick=()=>sr.next();N("mb").onclick=()=>sr.back();N("mxit").onclick=()=>sr.close();N("mh").querySelectorAll("button").forEach(n=>n.onclick=()=>{le("ui"),Wi(n.dataset.h)});addEventListener("keydown",n=>{if(!(n.target.closest?.("textarea")||n.target.closest?.("button,input")&&(n.code==="Enter"||n.code==="Space"))&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(n.code)&&(he==="play"||he==="talk"||he==="scene")&&n.preventDefault(),!n.repeat)){if(ud[n.code]=!0,n.code==="F8"){n.preventDefault(),n.shiftKey?k0():ad();return}if(he==="make"){(n.code==="ArrowRight"||n.code==="Enter")&&sr.next(),n.code==="ArrowLeft"&&sr.back(),n.code==="Escape"&&sr.close();return}switch(n.code){case"Space":he==="play"?Kc():zr();break;case"KeyE":case"Enter":zr();break;case"KeyF":case"ControlLeft":gl();break;case"KeyQ":Vi(!0);break;case"KeyJ":Vi();break;case"KeyH":Xc();break;case"KeyG":xl();break;case"KeyR":Yc();break;case"KeyT":vl();break;case"KeyC":Ds(!0);break;case"Tab":$c();break;case"KeyM":he==="map"||!N("map").hidden?us(null):he==="play"&&us("map");break;case"Escape":case"KeyP":!N("menu").hidden||!N("map").hidden?us(null):he==="play"&&us("menu")}}});addEventListener("keyup",n=>{ud[n.code]=!1,n.code==="KeyR"&&Zc(),n.code==="KeyC"&&Ds(!1)});addEventListener("blur",()=>{for(let n in ud)ud[n]=!1;Ds(!1)});var ny=0;Ur.addEventListener("pointerdown",n=>{if(he==="talk"||he==="scene")return zr();if(he==="play"){if(n.pointerType==="mouse"){if(document.pointerLockElement!==Ur&&n.button===0)try{Ur.requestPointerLock?.()?.catch?.(()=>{})}catch{}n.button===2?Ds(!0):n.button===0&&(ny=performance.now(),Ai.id=n.pointerId,Ai.x=n.clientX,Ai.y=n.clientY,Ai.m=0,document.pointerLockElement===Ur&&vT());return}qx(n)}});var oo,vT=()=>{clearTimeout(oo),oo=setTimeout(()=>{oo=0,Vi(!0)},260)},xT=()=>{oo&&(clearTimeout(oo),oo=0,Vi())};addEventListener("pointermove",n=>{if(document.pointerLockElement===Ur){he==="play"&&wl(n.movementX*.0023,n.movementY*.0019);return}if(n.pointerType!=="mouse")return Xx(n);if(n.pointerId===Ai.id&&n.buttons){let e=n.clientX-Ai.x,t=n.clientY-Ai.y;Ai.x=n.clientX,Ai.y=n.clientY,Ai.m=(Ai.m||0)+Math.abs(e)+Math.abs(t),he==="play"&&wl(e*.0052,t*.0046)}});var iy=n=>{if(n.pointerType!=="mouse")return Yx(n);n.button===2&&Ds(!1),n.button===0&&(document.pointerLockElement===Ur||oo?xT():(Ai.m||0)<5&&performance.now()-ny<350&&Vi()),n.pointerId===Ai.id&&(Ai.id=null)};addEventListener("pointerup",iy);addEventListener("pointercancel",iy);Ur.addEventListener("contextmenu",n=>n.preventDefault());Ur.addEventListener("wheel",n=>z0(Math.sign(n.deltaY)*.45),{passive:!0});Zx();setInterval(Jx,150);N("talk").onclick=zr;document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("dblclick",n=>n.preventDefault());{let n=N("mapc"),e=N("mapw"),t=1,i=0,s=0,r=null,a=o=>{let l=n.clientWidth*t;i=Math.min(0,Math.max(e.clientWidth-l,i)),s=Math.min(0,Math.max(e.clientHeight-l,s)),n.classList.toggle("ease",!!o),n.style.transform=`translate(${i}px,${s}px) scale(${t})`};ty=()=>{t=1;let o=th.a.pos;i=0,s=e.clientHeight/2-(o.z+940)/1880*n.clientWidth,a()},n.addEventListener("pointerdown",o=>{r={x:o.clientX,y:o.clientY,ox:i,oy:s,m:0};try{n.setPointerCapture(o.pointerId)}catch{}}),n.addEventListener("pointermove",o=>{if(!r)return;let l=o.clientX-r.x,c=o.clientY-r.y;r.m=Math.max(r.m,Math.hypot(l,c)),i=r.ox+l,s=r.oy+c,a()}),n.addEventListener("pointerup",o=>{if(r&&r.m<9){let l=e.getBoundingClientRect(),c=o.clientX-l.left,h=o.clientY-l.top,d=(c-i)/t,u=(h-s)/t;t=t>1?1:2.4,i=c-d*t,s=h-u*t,a(1)}r=null}),n.addEventListener("pointercancel",()=>{r=null})}{let n=e=>{N("tmsg").hidden=!1,N("tmsg").textContent=e};N("tcopy").onclick=async()=>{if(le("ui"),Dt(),!bl())return n("There is no tale to copy yet.");let e=M0();try{await navigator.clipboard.writeText(e),n("Copied. On the other device, open Settings, choose Use a tale code, and paste it.")}catch{N("tbox").hidden=!1,N("tcode").value=e,N("tcode").select(),n("Copy this code, then paste it in Settings on the other device.")}},N("tuse").onclick=()=>{le("ui"),N("tbox").hidden=!1,N("tcode").value="",N("tcode").focus()},N("tgo").onclick=async()=>{let e=S0(N("tcode").value);if(!e)return n("That code is not complete. Copy it again and paste all of it.");N("hud").hidden||(us(null),await od(),Xf()),td(e),D.at=Date.now(),Dr(),N("tbox").hidden=!0,nh(),n("Your tale is here. Close this and press Continue."),N("menu").hidden=!1}}{let n=matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0,e=/iphone|ipad|ipod/i.test(navigator.userAgent)||/macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1,t=null;addEventListener("beforeinstallprompt",i=>{i.preventDefault(),t=i,N("inst").hidden=!1}),N("inst").onclick=()=>{t?.prompt(),N("inst").hidden=!0},window.PUBLIC&&(N("lic").hidden=!1,e&&!n&&top===window&&(N("home").hidden=!1))}var q0=document.documentElement,yT=document.fullscreenEnabled||document.webkitFullscreenEnabled;N("full").hidden=!yT;N("full").onclick=()=>{let n=document.fullscreenElement||document.webkitFullscreenElement;try{(n?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(q0.requestFullscreen||q0.webkitRequestFullscreen).call(q0))?.catch?.(()=>{})}catch{}};var X0=null;async function Z0(){try{(!X0||X0.released)&&(X0=await navigator.wakeLock?.request("screen"))}catch{}}var sy="stag-run",_a=0,Sl=n=>{try{localStorage.setItem(sy,JSON.stringify({on:n,n:_a,t:Date.now()}))}catch{}};try{let n=JSON.parse(localStorage.getItem(sy)||"null");Rt&&n&&n.on&&Date.now()-n.t<18e5&&(_a=(n.n||0)+1)}catch{}_a&&(U0(_a),_a>1&&D.opt.tier!==0&&(D.opt.tier=_a>2?0:1));Sl(1);setInterval(()=>{document.hidden||Sl(1)},2e4);setTimeout(()=>{_a=0,Sl(document.hidden?0:1)},24e4);addEventListener("pagehide",()=>Sl(0));document.addEventListener("visibilitychange",()=>{document.hidden?(Sl(0),Dt(),zm(!0),Rt&&he==="play"&&us("menu")):(Sl(1),zm(!1),N("hud").hidden||Z0())});addEventListener("pointerdown",()=>Xv(),{capture:!0,passive:!0});addEventListener("picturelost",()=>{N("lost").hidden=!1;let n=()=>location.reload();N("lost").onclick=n,setTimeout(()=>document.hidden?document.addEventListener("visibilitychange",n,{once:!0}):n(),2200)});for(let n of["orientationchange","pageshow"])addEventListener(n,()=>{for(let e of[60,350,900])setTimeout(Ei,e)});screen.orientation?.addEventListener?.("change",()=>setTimeout(Ei,350));var _T=window.claude?.hot;_T?.snapshot?.(()=>(Dt(),{S:D}));fd=fv().then(n=>{if(fd=null,!n)return;let e=D.at||0;n.at>e+2e3?he==="title"&&(Y0=n.on||"other device",td(n.tale),nh()):bl()&&Oa(D,!0)});N0(Ur).then(()=>{N("note").hidden=!_a,window.__he=T0,nh(),Tl(),N("load").classList.add("gone"),N("tiern").textContent=Wo[th.tier].name,window.__ready=1}).catch(n=>{console.error(n),N("load").classList.add("bad"),N("pct").textContent="",N("lt").textContent=/webgl/i.test(n.message)?"This browser could not start 3D graphics. Update it, or try Chrome or Safari. On a computer, also check that hardware acceleration is switched on in the browser settings.":"The world could not load. Check your connection, then reload the page."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
