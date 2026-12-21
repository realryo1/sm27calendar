/*!
three.js r160 (https://threejs.org/)：グッズガチャで使う部品だけにしたもの。手で直さず tools/build-three.mjs で作り直す

The MIT License

Copyright © 2010-2023 three.js authors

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
*/
var THREE=(()=>{var mn=Object.defineProperty;var Ql=Object.getOwnPropertyDescriptor;var $l=Object.getOwnPropertyNames;var jl=Object.prototype.hasOwnProperty;var Jl=(i,e,t)=>e in i?mn(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var eu=(i,e)=>{for(var t in e)mn(i,t,{get:e[t],enumerable:!0})},tu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of $l(e))!jl.call(i,r)&&r!==t&&mn(i,r,{get:()=>e[r],enumerable:!(n=Ql(e,r))||n.enumerable});return i};var iu=i=>tu(mn({},"__esModule",{value:!0}),i);var ti=(i,e,t)=>Jl(i,typeof e!="symbol"?e+"":e,t);var Bh={};eu(Bh,{ACESFilmicToneMapping:()=>En,AdditiveBlending:()=>nn,BackSide:()=>pt,BoxGeometry:()=>Xi,BufferGeometry:()=>_t,CanvasTexture:()=>Tr,Color:()=>pe,CylinderGeometry:()=>Mr,DirectionalLight:()=>vr,DoubleSide:()=>Pt,Euler:()=>Ei,Float32BufferAttribute:()=>lt,Group:()=>_r,Mesh:()=>hi,MeshBasicMaterial:()=>ui,MeshPhysicalMaterial:()=>Sr,MeshStandardMaterial:()=>$i,PMREMGenerator:()=>dr,PerspectiveCamera:()=>fi,Plane:()=>zt,PlaneGeometry:()=>Er,PointLight:()=>Rr,Quaternion:()=>xi,Ray:()=>hr,SRGBColorSpace:()=>tt,Scene:()=>mr,Sprite:()=>gr,SpriteMaterial:()=>Zi,Vector2:()=>Ae,Vector3:()=>C,WebGLRenderer:()=>sr});var Is=0,Pr=1,Ns=2;var Bs=1,Os=2,Gs=3,tn=0,pt=1,Pt=2;var Si=0,ii=1,nn=2,Fr=3,Ur=4,zs=5,ni=100,Vs=101,Hs=102,Dr=103,Ir=104,Ws=200,ks=201,Xs=202,qs=203,_n=204,xn=205,Ys=206,Ks=207,Zs=208,Qs=209,$s=210,js=211,Js=212,eo=213,to=214,io=0,no=1,ro=2,rn=3,so=4,oo=5,ao=6,co=7,gn=0,lo=1,uo=2,Ft=0,ho=1,fo=2,po=3,En=4,mo=5,_o=6;var xo=300,Mn=301,Nr=302;var Ti=306,go=1e3,Rt=1001,Eo=1002,ht=1003,Br=1004;var Sn=1005;var Tt=1006,Mo=1007;var mi=1008;var Wt=1009,So=1010,To=1011,Ai=1012,Tn=1013,Ot=1014,Gt=1015,Kt=1016,An=1017,vn=1018,kt=1020,Ao=1021,At=1023,vo=1024,yo=1025,Zt=1026,ri=1027,Ro=1028,yn=1029,bo=1030,Rn=1031,bn=1033,wn=33776,Cn=33777,Ln=33778,Pn=33779,Or=35840,Gr=35841,zr=35842,Vr=35843,Fn=36196,Hr=37492,Wr=37496,kr=37808,Xr=37809,qr=37810,Yr=37811,Kr=37812,Zr=37813,Qr=37814,$r=37815,jr=37816,Jr=37817,es=37818,ts=37819,is=37820,ns=37821,Un=36492,rs=36494,ss=36495,wo=36283,os=36284,as=36285,cs=36286;var Dn=3e3,Qt=3001;var In=0,Co=1,dt="",tt="srgb",Et="srgb-linear",vi="display-p3",_i="display-p3-linear",yi="linear",Ve="srgb",Ri="rec709",bi="p3";var Nn=7680;var Lo=519,Po=512,Fo=513,Uo=514,Bn=515,Do=516,Io=517,No=518,Bo=519,On=35044;var ls="300 es",sn=1035,Ut=2e3,on=2001;var mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oo=Math.PI/180,zh=180/Math.PI;function bt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[n&255]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function Go(i,e){return(i%e+e)%e}function us(i){return(i&i-1)===0&&i!==0}function an(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ge=class i{constructor(e,t,n,r,s,c,o,h,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,c,o,h,u)}set(e,t,n,r,s,c,o,h,u){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=h,p[6]=n,p[7]=c,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,c=n[0],o=n[3],h=n[6],u=n[1],p=n[4],d=n[7],m=n[2],x=n[5],S=n[8],M=r[0],l=r[3],a=r[6],L=r[1],y=r[4],I=r[7],B=r[2],z=r[5],P=r[8];return s[0]=c*M+o*L+h*B,s[3]=c*l+o*y+h*z,s[6]=c*a+o*I+h*P,s[1]=u*M+p*L+d*B,s[4]=u*l+p*y+d*z,s[7]=u*a+p*I+d*P,s[2]=m*M+x*L+S*B,s[5]=m*l+x*y+S*z,s[8]=m*a+x*I+S*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],o=e[5],h=e[6],u=e[7],p=e[8];return t*c*p-t*o*u-n*s*p+n*o*h+r*s*u-r*c*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],o=e[5],h=e[6],u=e[7],p=e[8],d=p*c-o*u,m=o*h-p*s,x=u*s-c*h,S=t*d+n*m+r*x;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/S;return e[0]=d*M,e[1]=(r*u-p*n)*M,e[2]=(o*n-r*c)*M,e[3]=m*M,e[4]=(p*t-r*h)*M,e[5]=(r*s-o*t)*M,e[6]=x*M,e[7]=(n*h-u*t)*M,e[8]=(c*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}setUvTransform(e,t,n,r,s,c,o){let h=Math.cos(s),u=Math.sin(s);return this.set(n*h,n*u,-n*(h*c+u*o)+c+e,-r*u,r*h,-r*(-u*c+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hs.makeScale(e,t)),this}rotate(e){return this.premultiply(hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hs=new ge;var zo=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vo=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gn={[Et]:{transfer:yi,primaries:Ri,toReference:i=>i,fromReference:i=>i},[tt]:{transfer:Ve,primaries:Ri,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[_i]:{transfer:yi,primaries:bi,toReference:i=>i.applyMatrix3(Vo),fromReference:i=>i.applyMatrix3(zo)},[vi]:{transfer:Ve,primaries:bi,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vo),fromReference:i=>i.applyMatrix3(zo).convertLinearToSRGB()}},nu=new Set([Et,_i]),Be={enabled:!0,_workingColorSpace:Et,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!nu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Gn[e].toReference,r=Gn[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Gn[i].primaries},getTransfer:function(i){return i===dt?yi:Gn[i].transfer}};function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ho={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};function fs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Be.workingColorSpace){if(e=Go(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,c=2*n-s;this.r=fs(c,s,e+1/3),this.g=fs(c,s,e),this.b=fs(c,s,e-1/3)}return Be.toWorkingColorSpace(this,r),this}setStyle(e,t=tt){function n(s){s!==void 0&&parseFloat(s)<1}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,c=r[1],o=r[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(s,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Ho[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getRGB(e,t=Be.workingColorSpace){return Be.fromWorkingColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new pe;pe.NAMES=Ho;var xi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,c=e._order,o=Math.cos,h=Math.sin,u=o(n/2),p=o(r/2),d=o(s/2),m=h(n/2),x=h(r/2),S=h(s/2);switch(c){case"XYZ":this._x=m*p*d+u*x*S,this._y=u*x*d-m*p*S,this._z=u*p*S+m*x*d,this._w=u*p*d-m*x*S;break;case"YXZ":this._x=m*p*d+u*x*S,this._y=u*x*d-m*p*S,this._z=u*p*S-m*x*d,this._w=u*p*d+m*x*S;break;case"ZXY":this._x=m*p*d-u*x*S,this._y=u*x*d+m*p*S,this._z=u*p*S+m*x*d,this._w=u*p*d-m*x*S;break;case"ZYX":this._x=m*p*d-u*x*S,this._y=u*x*d+m*p*S,this._z=u*p*S-m*x*d,this._w=u*p*d+m*x*S;break;case"YZX":this._x=m*p*d+u*x*S,this._y=u*x*d+m*p*S,this._z=u*p*S-m*x*d,this._w=u*p*d-m*x*S;break;case"XZY":this._x=m*p*d-u*x*S,this._y=u*x*d-m*p*S,this._z=u*p*S+m*x*d,this._w=u*p*d+m*x*S;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],c=t[1],o=t[5],h=t[9],u=t[2],p=t[6],d=t[10],m=n+o+d;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(p-h)*x,this._y=(s-u)*x,this._z=(c-r)*x}else if(n>o&&n>d){let x=2*Math.sqrt(1+n-o-d);this._w=(p-h)/x,this._x=.25*x,this._y=(r+c)/x,this._z=(s+u)/x}else if(o>d){let x=2*Math.sqrt(1+o-n-d);this._w=(s-u)/x,this._x=(r+c)/x,this._y=.25*x,this._z=(h+p)/x}else{let x=2*Math.sqrt(1+d-n-o);this._w=(c-r)/x,this._x=(s+u)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,c=e._w,o=t._x,h=t._y,u=t._z,p=t._w;return this._x=n*p+c*o+r*u-s*h,this._y=r*p+c*h+s*o-n*u,this._z=s*p+c*u+n*h-r*o,this._w=c*p-n*o-r*h-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,c=this._w,o=c*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=c,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let x=1-t;return this._w=x*c+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let u=Math.sqrt(h),p=Math.atan2(u,o),d=Math.sin((1-t)*p)/u,m=Math.sin(t*p)/u;return this._w=c*d+this._w*m,this._x=n*d+this._x*m,this._y=r*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,c=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*c,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*c,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*c,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,c=e.y,o=e.z,h=e.w,u=2*(c*r-o*n),p=2*(o*t-s*r),d=2*(s*n-c*t);return this.x=t+h*u+c*d-o*p,this.y=n+h*p+o*u-s*d,this.z=r+h*d+s*p-c*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,c=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*c-n*h,this.z=n*o-r*c,this}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};var Jt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let c=0,o=s.count;c<o;c++)e.isMesh===!0?e.getVertexPosition(c,oi):oi.fromBufferAttribute(s,c),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hn.copy(n.boundingBox)),Hn.applyMatrix4(e.matrixWorld),this.union(Hn)}let r=e.children;for(let s=0,c=r.length;s<c;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jt=[new C,new C,new C,new C,new C,new C,new C,new C],oi=new C,Hn=new Jt;var ru=new Jt,cn=new C,ps=new C,wi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ru.setFromPoints(e).getCenter(n);let r=0;for(let s=0,c=e.length;s<c;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cn.subVectors(e,this.center);let t=cn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cn,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cn.copy(e.center).add(ps)),this.expandByPoint(cn.copy(e.center).sub(ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var su=new C;var ou=new ge,zt=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ou.getNormalMatrix(e),r=this.coplanarPoint(su).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var gi=new wi;var Ci=class{constructor(e=new zt,t=new zt,n=new zt,r=new zt,s=new zt,c=new zt){this.planes=[e,t,n,r,s,c]}set(e,t,n,r,s,c){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(c),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ut){let n=this.planes,r=e.elements,s=r[0],c=r[1],o=r[2],h=r[3],u=r[4],p=r[5],d=r[6],m=r[7],x=r[8],S=r[9],M=r[10],l=r[11],a=r[12],L=r[13],y=r[14],I=r[15];if(n[0].setComponents(h-s,m-u,l-x,I-a).normalize(),n[1].setComponents(h+s,m+u,l+x,I+a).normalize(),n[2].setComponents(h+c,m+p,l+S,I+L).normalize(),n[3].setComponents(h-c,m-p,l-S,I-L).normalize(),n[4].setComponents(h-o,m-d,l-M,I-y).normalize(),t===Ut)n[5].setComponents(h+o,m+d,l+M,I+y).normalize();else if(t===on)n[5].setComponents(o,d,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qe=class i{constructor(e,t,n,r,s,c,o,h,u,p,d,m,x,S,M,l){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,c,o,h,u,p,d,m,x,S,M,l)}set(e,t,n,r,s,c,o,h,u,p,d,m,x,S,M,l){let a=this.elements;return a[0]=e,a[4]=t,a[8]=n,a[12]=r,a[1]=s,a[5]=c,a[9]=o,a[13]=h,a[2]=u,a[6]=p,a[10]=d,a[14]=m,a[3]=x,a[7]=S,a[11]=M,a[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Li.setFromMatrixColumn(e,0).length(),s=1/Li.setFromMatrixColumn(e,1).length(),c=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*c,t[9]=n[9]*c,t[10]=n[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(au,e,cu)}lookAt(e,t,n){let r=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),ai.crossVectors(n,wt),ai.lengthSq()===0&&(Math.abs(n.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),ai.crossVectors(n,wt)),ai.normalize(),Wn.crossVectors(wt,ai),r[0]=ai.x,r[4]=Wn.x,r[8]=wt.x,r[1]=ai.y,r[5]=Wn.y,r[9]=wt.y,r[2]=ai.z,r[6]=Wn.z,r[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,c=n[0],o=n[4],h=n[8],u=n[12],p=n[1],d=n[5],m=n[9],x=n[13],S=n[2],M=n[6],l=n[10],a=n[14],L=n[3],y=n[7],I=n[11],B=n[15],z=r[0],P=r[4],ee=r[8],E=r[12],T=r[1],q=r[5],$=r[9],oe=r[13],v=r[2],N=r[6],W=r[10],Y=r[14],J=r[3],k=r[7],K=r[11],te=r[15];return s[0]=c*z+o*T+h*v+u*J,s[4]=c*P+o*q+h*N+u*k,s[8]=c*ee+o*$+h*W+u*K,s[12]=c*E+o*oe+h*Y+u*te,s[1]=p*z+d*T+m*v+x*J,s[5]=p*P+d*q+m*N+x*k,s[9]=p*ee+d*$+m*W+x*K,s[13]=p*E+d*oe+m*Y+x*te,s[2]=S*z+M*T+l*v+a*J,s[6]=S*P+M*q+l*N+a*k,s[10]=S*ee+M*$+l*W+a*K,s[14]=S*E+M*oe+l*Y+a*te,s[3]=L*z+y*T+I*v+B*J,s[7]=L*P+y*q+I*N+B*k,s[11]=L*ee+y*$+I*W+B*K,s[15]=L*E+y*oe+I*Y+B*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],c=e[1],o=e[5],h=e[9],u=e[13],p=e[2],d=e[6],m=e[10],x=e[14],S=e[3],M=e[7],l=e[11],a=e[15];return S*(+s*h*d-r*u*d-s*o*m+n*u*m+r*o*x-n*h*x)+M*(+t*h*x-t*u*m+s*c*m-r*c*x+r*u*p-s*h*p)+l*(+t*u*d-t*o*x-s*c*d+n*c*x+s*o*p-n*u*p)+a*(-r*o*p-t*h*d+t*o*m+r*c*d-n*c*m+n*h*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],o=e[5],h=e[6],u=e[7],p=e[8],d=e[9],m=e[10],x=e[11],S=e[12],M=e[13],l=e[14],a=e[15],L=d*l*u-M*m*u+M*h*x-o*l*x-d*h*a+o*m*a,y=S*m*u-p*l*u-S*h*x+c*l*x+p*h*a-c*m*a,I=p*M*u-S*d*u+S*o*x-c*M*x-p*o*a+c*d*a,B=S*d*h-p*M*h-S*o*m+c*M*m+p*o*l-c*d*l,z=t*L+n*y+r*I+s*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/z;return e[0]=L*P,e[1]=(M*m*s-d*l*s-M*r*x+n*l*x+d*r*a-n*m*a)*P,e[2]=(o*l*s-M*h*s+M*r*u-n*l*u-o*r*a+n*h*a)*P,e[3]=(d*h*s-o*m*s-d*r*u+n*m*u+o*r*x-n*h*x)*P,e[4]=y*P,e[5]=(p*l*s-S*m*s+S*r*x-t*l*x-p*r*a+t*m*a)*P,e[6]=(S*h*s-c*l*s-S*r*u+t*l*u+c*r*a-t*h*a)*P,e[7]=(c*m*s-p*h*s+p*r*u-t*m*u-c*r*x+t*h*x)*P,e[8]=I*P,e[9]=(S*d*s-p*M*s-S*n*x+t*M*x+p*n*a-t*d*a)*P,e[10]=(c*M*s-S*o*s+S*n*u-t*M*u-c*n*a+t*o*a)*P,e[11]=(p*o*s-c*d*s-p*n*u+t*d*u+c*n*x-t*o*x)*P,e[12]=B*P,e[13]=(p*M*r-S*d*r+S*n*m-t*M*m-p*n*l+t*d*l)*P,e[14]=(S*o*r-c*M*r-S*n*h+t*M*h+c*n*l-t*o*l)*P,e[15]=(c*d*r-p*o*r+p*n*h-t*d*h-c*n*m+t*o*m)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,c=t._y,o=t._z,h=t._w,u=s+s,p=c+c,d=o+o,m=s*u,x=s*p,S=s*d,M=c*p,l=c*d,a=o*d,L=h*u,y=h*p,I=h*d,B=n.x,z=n.y,P=n.z;return r[0]=(1-(M+a))*B,r[1]=(x+I)*B,r[2]=(S-y)*B,r[3]=0,r[4]=(x-I)*z,r[5]=(1-(m+a))*z,r[6]=(l+L)*z,r[7]=0,r[8]=(S+y)*P,r[9]=(l-L)*P,r[10]=(1-(m+M))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Li.set(r[0],r[1],r[2]).length(),c=Li.set(r[4],r[5],r[6]).length(),o=Li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vt.copy(this);let u=1/s,p=1/c,d=1/o;return Vt.elements[0]*=u,Vt.elements[1]*=u,Vt.elements[2]*=u,Vt.elements[4]*=p,Vt.elements[5]*=p,Vt.elements[6]*=p,Vt.elements[8]*=d,Vt.elements[9]*=d,Vt.elements[10]*=d,t.setFromRotationMatrix(Vt),n.x=s,n.y=c,n.z=o,this}makePerspective(e,t,n,r,s,c,o=Ut){let h=this.elements,u=2*s/(t-e),p=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),x,S;if(o===Ut)x=-(c+s)/(c-s),S=-2*c*s/(c-s);else if(o===on)x=-c/(c-s),S=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,s,c,o=Ut){let h=this.elements,u=1/(t-e),p=1/(n-r),d=1/(c-s),m=(t+e)*u,x=(n+r)*p,S,M;if(o===Ut)S=(c+s)*d,M=-2*d;else if(o===on)S=s*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=M,h[14]=-S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new C,Vt=new qe,au=new C(0,0,0),cu=new C(1,1,1),ai=new C,Wn=new C,wt=new C;var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}setLength(e){return this.normalize().multiplyScalar(e)}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Ke=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,c=e.elements;return this.x=c[0]*t+c[4]*n+c[8]*r+c[12]*s,this.y=c[1]*t+c[5]*n+c[9]*r+c[13]*s,this.z=c[2]*t+c[6]*n+c[10]*r+c[14]*s,this.w=c[3]*t+c[7]*n+c[11]*r+c[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};function Wo(){let i=null,e=!1,t=null,n=null;function r(s,c){t(s,c),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ko(i,e){let t=e.isWebGL2,n=new WeakMap;function r(u,p){let d=u.array,m=u.usage,x=d.byteLength,S=i.createBuffer();i.bindBuffer(p,S),i.bufferData(p,d,m),u.onUploadCallback();let M;if(d instanceof Float32Array)M=i.FLOAT;else if(d instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)M=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)M=i.SHORT;else if(d instanceof Uint32Array)M=i.UNSIGNED_INT;else if(d instanceof Int32Array)M=i.INT;else if(d instanceof Int8Array)M=i.BYTE;else if(d instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:S,type:M,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:x}}function s(u,p,d){let m=p.array,x=p._updateRange,S=p.updateRanges;if(i.bindBuffer(d,u),x.count===-1&&S.length===0&&i.bufferSubData(d,0,m),S.length!==0){for(let M=0,l=S.length;M<l;M++){let a=S[M];t?i.bufferSubData(d,a.start*m.BYTES_PER_ELEMENT,m,a.start,a.count):i.bufferSubData(d,a.start*m.BYTES_PER_ELEMENT,m.subarray(a.start,a.start+a.count))}p.clearUpdateRanges()}x.count!==-1&&(t?i.bufferSubData(d,x.offset*m.BYTES_PER_ELEMENT,m,x.offset,x.count):i.bufferSubData(d,x.offset*m.BYTES_PER_ELEMENT,m.subarray(x.offset,x.offset+x.count)),x.count=-1),p.onUploadCallback()}function c(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let p=n.get(u);p&&(i.deleteBuffer(p.buffer),n.delete(u))}function h(u,p){if(u.isGLBufferAttribute){let m=n.get(u);(!m||m.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let d=n.get(u);if(d===void 0)n.set(u,r(u,p));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,u,p),d.version=u.version}}return{get:c,remove:o,update:h}}function kn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?e[t][n]=null:e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Pi(i){let e={};for(let t=0;t<i.length;t++){let n=kn(i[t]);for(let r in n)e[r]=n[r]}return e}function Xo(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xn(i){return i.getRenderTarget()===null?i.outputColorSpace:Be.workingColorSpace}var qo={clone:kn,merge:Pi};var qn={r:0,g:0,b:0};function Yo(i,e,t,n,r,s,c){let o=new pe(0),h=s===!0?0:1,u=(p,d)=>{p.getRGB(qn,Xn(i)),n.buffers.color.setClear(qn.r,qn.g,qn.b,d,c)};return{getClearColor:()=>o,setClearColor(p,d=1){o.set(p),h=d,u(o,h)},getClearAlpha:()=>h,setClearAlpha(p){h=p,u(o,h)},render(){u(o,h),i.autoClear&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil)}}}function Ko(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),c=n.isWebGL2||s!==null,o={},h=l(null),u=h,p=!1;function d(v,N,W,Y,J){let k=!1;if(c){let K=M(Y,W,N);u!==K&&(u=K,x(u.object)),k=a(v,Y,W,J),k&&L(v,Y,W,J)}else{let K=N.wireframe===!0;(u.geometry!==Y.id||u.program!==W.id||u.wireframe!==K)&&(u.geometry=Y.id,u.program=W.id,u.wireframe=K,k=!0)}J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(k||p)&&(p=!1,ee(v,N,W,Y),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function m(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function x(v){return n.isWebGL2?i.bindVertexArray(v):s.bindVertexArrayOES(v)}function S(v){return n.isWebGL2?i.deleteVertexArray(v):s.deleteVertexArrayOES(v)}function M(v,N,W){let Y=W.wireframe===!0,J=o[v.id];J===void 0&&(J={},o[v.id]=J);let k=J[N.id];k===void 0&&(k={},J[N.id]=k);let K=k[Y];return K===void 0&&(K=l(m()),k[Y]=K),K}function l(v){let N=[],W=[],Y=[];for(let J=0;J<r;J++)N[J]=0,W[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:Y,object:v,attributes:{},index:null}}function a(v,N,W,Y){let J=u.attributes,k=N.attributes,K=0,te=W.getAttributes();for(let se in te)if(te[se].location>=0){let we=J[se],Fe=k[se];if(Fe===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(Fe=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(Fe=v.instanceColor)),we===void 0||we.attribute!==Fe||Fe&&we.data!==Fe.data)return!0;K++}return u.attributesNum!==K||u.index!==Y}function L(v,N,W,Y){let J={},k=N.attributes,K=0,te=W.getAttributes();for(let se in te)if(te[se].location>=0){let we=k[se];we===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(we=v.instanceColor));let Fe={};Fe.attribute=we,we&&we.data&&(Fe.data=we.data),J[se]=Fe,K++}u.attributes=J,u.attributesNum=K,u.index=Y}function y(){let v=u.newAttributes;for(let N=0,W=v.length;N<W;N++)v[N]=0}function I(v){B(v,0)}function B(v,N){let W=u.newAttributes,Y=u.enabledAttributes,J=u.attributeDivisors;W[v]=1,Y[v]===0&&(i.enableVertexAttribArray(v),Y[v]=1),J[v]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](v,N),J[v]=N)}function z(){let v=u.newAttributes,N=u.enabledAttributes;for(let W=0,Y=N.length;W<Y;W++)N[W]!==v[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function P(v,N,W,Y,J,k,K){K===!0?i.vertexAttribIPointer(v,N,W,J,k):i.vertexAttribPointer(v,N,W,Y,J,k)}function ee(v,N,W,Y){if(n.isWebGL2===!1&&(v.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let J=Y.attributes,k=W.getAttributes(),K=N.defaultAttributeValues;for(let te in k){let se=k[te];if(se.location>=0){let be=J[te];if(be===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),be!==void 0){let we=be.normalized,Fe=be.itemSize,Ge=t.get(be);if(Ge===void 0)continue;let He=Ge.buffer,Ze=Ge.type,Ie=Ge.bytesPerElement,Ye=n.isWebGL2===!0&&(Ze===i.INT||Ze===i.UNSIGNED_INT||be.gpuType===Tn);if(be.isInterleavedBufferAttribute){let ze=be.data,F=ze.stride,Bt=be.offset;if(ze.isInstancedInterleavedBuffer){for(let Ee=0;Ee<se.locationSize;Ee++)B(se.location+Ee,ze.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ze.meshPerAttribute*ze.count)}else for(let Ee=0;Ee<se.locationSize;Ee++)I(se.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Ee=0;Ee<se.locationSize;Ee++)P(se.location+Ee,Fe/se.locationSize,Ze,we,F*Ie,(Bt+Fe/se.locationSize*Ee)*Ie,Ye)}else{if(be.isInstancedBufferAttribute){for(let ze=0;ze<se.locationSize;ze++)B(se.location+ze,be.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ze=0;ze<se.locationSize;ze++)I(se.location+ze);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ze=0;ze<se.locationSize;ze++)P(se.location+ze,Fe/se.locationSize,Ze,we,Fe*Ie,Fe/se.locationSize*ze*Ie,Ye)}}else if(K!==void 0){let we=K[te];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(se.location,we);break;case 3:i.vertexAttrib3fv(se.location,we);break;case 4:i.vertexAttrib4fv(se.location,we);break;default:i.vertexAttrib1fv(se.location,we)}}}}z()}function E(){$();for(let v in o){let N=o[v];for(let W in N){let Y=N[W];for(let J in Y)S(Y[J].object),delete Y[J];delete N[W]}delete o[v]}}function T(v){if(o[v.id]===void 0)return;let N=o[v.id];for(let W in N){let Y=N[W];for(let J in Y)S(Y[J].object),delete Y[J];delete N[W]}delete o[v.id]}function q(v){for(let N in o){let W=o[N];if(W[v.id]===void 0)continue;let Y=W[v.id];for(let J in Y)S(Y[J].object),delete Y[J];delete W[v.id]}}function $(){oe(),p=!0,u!==h&&(u=h,x(u.object))}function oe(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:d,reset:$,resetDefaultState:oe,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:q,initAttributes:y,enableAttribute:I,disableUnusedAttributes:z}}function Zo(i,e,t,n){let r=n.isWebGL2,s;function c(p){s=p}function o(p,d){i.drawArrays(s,p,d),t.update(d,s,1)}function h(p,d,m){if(m===0)return;let x,S;if(r)x=i,S="drawArraysInstanced";else if(x=e.get("ANGLE_instanced_arrays"),S="drawArraysInstancedANGLE",x===null)return;x[S](s,p,d,m),t.update(d,s,m)}function u(p,d,m){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<m;S++)this.render(p[S],d[S]);else{x.multiDrawArraysWEBGL(s,p,0,d,0,m);let S=0;for(let M=0;M<m;M++)S+=d[M];t.update(S,s,1)}}this.setMode=c,this.render=o,this.renderInstances=h,this.renderMultiDraw=u}function Qo(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",h=s(o);h!==o&&(o=h);let u=c||e.has("WEBGL_draw_buffers"),p=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),l=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),a=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,I=c||e.has("OES_texture_float"),B=y&&I,z=c?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:c,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:l,maxVaryings:a,maxFragmentUniforms:L,vertexTextures:y,floatFragmentTextures:I,floatVertexTextures:B,maxSamples:z}}function $o(){Object.assign(this,{uniform:{value:null,needsUpdate:!1},numPlanes:0,numIntersection:0,init:()=>!1,beginShadows(){},endShadows(){},setGlobalState(){},setState(){}})}function jo(){return{get:i=>i,dispose(){}}}function Jo(){return{get:i=>i,dispose(){}}}function ea(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r}}}var it=new C,Yn=new Ae,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=On,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXY(t,Yn.x,Yn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.applyMatrix3(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.applyMatrix4(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.applyNormalMatrix(e),this.setXYZ(t,it.x,it.y,it.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.transformDirection(e),this.setXYZ(t,it.x,it.y,it.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xt(t,this.array)),t}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xt(t,this.array)),t}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xt(t,this.array)),t}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xt(t,this.array)),t}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}};var Fi=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ui=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}};function Kn(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Di(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ia(){let i=Di("canvas");return i.style.display="block",i}var ta={};function Ii(i){i in ta||(ta[i]=!0)}function na(i,e,t,n){let r={},s=new WeakMap;function c(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let S in m.attributes)e.remove(m.attributes[S]);for(let S in m.morphAttributes){let M=m.morphAttributes[S];for(let l=0,a=M.length;l<a;l++)e.remove(M[l])}m.removeEventListener("dispose",c),delete r[m.id];let x=s.get(m);x&&(e.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(d,m){return r[m.id]===!0||(m.addEventListener("dispose",c),r[m.id]=!0,t.memory.geometries++),m}function h(d){let m=d.attributes;for(let S in m)e.update(m[S],i.ARRAY_BUFFER);let x=d.morphAttributes;for(let S in x){let M=x[S];for(let l=0,a=M.length;l<a;l++)e.update(M[l],i.ARRAY_BUFFER)}}function u(d){let m=[],x=d.index,S=d.attributes.position,M=0;if(x!==null){let L=x.array;M=x.version;for(let y=0,I=L.length;y<I;y+=3){let B=L[y+0],z=L[y+1],P=L[y+2];m.push(B,z,z,P,P,B)}}else if(S!==void 0){let L=S.array;M=S.version;for(let y=0,I=L.length/3-1;y<I;y+=3){let B=y+0,z=y+1,P=y+2;m.push(B,z,z,P,P,B)}}else return;let l=new(Kn(m)?Ui:Fi)(m,1);l.version=M;let a=s.get(d);a&&e.remove(a),s.set(d,l)}function p(d){let m=s.get(d);if(m){let x=d.index;x!==null&&m.version<x.version&&u(d)}else u(d);return s.get(d)}return{get:o,update:h,getWireframeAttribute:p}}function ra(i,e,t,n){let r=n.isWebGL2,s;function c(x){s=x}let o,h;function u(x){o=x.type,h=x.bytesPerElement}function p(x,S){i.drawElements(s,S,o,x*h),t.update(S,s,1)}function d(x,S,M){if(M===0)return;let l,a;if(r)l=i,a="drawElementsInstanced";else if(l=e.get("ANGLE_instanced_arrays"),a="drawElementsInstancedANGLE",l===null)return;l[a](s,S,o,x*h,M),t.update(S,s,M)}function m(x,S,M){if(M===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let a=0;a<M;a++)this.render(x[a]/h,S[a]);else{l.multiDrawElementsWEBGL(s,S,0,o,x,0,M);let a=0;for(let L=0;L<M;L++)a+=S[L];t.update(a,s,1)}}this.setMode=c,this.setIndex=u,this.render=p,this.renderInstances=d,this.renderMultiDraw=m}function sa(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,c,o){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function oa(){return{update(){}}}function aa(i,e,t,n){let r=new WeakMap;function s(h){let u=n.render.frame,p=h.geometry,d=e.get(h,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function c(){r=new WeakMap}function o(h){let u=h.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:c}}var Ni=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}};var Nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,c=r.length;s<c;s++)r[s].call(this,e);e.target=null}}};var Bi,Zn=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=Di("canvas")),Bi.width=e.width,Bi.height=e.height;let n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Di("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let c=0;c<s.length;c++)s[c]=si(s[c]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return e}};var lu=0,Oi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=bt(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}};var uu=0,nt=class i extends Nt{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rt,r=Rt,s=Tt,c=mi,o=At,h=Wt,u=i.DEFAULT_ANISOTROPY,p=dt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=bt(),this.name="",this.source=new Oi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=c,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof p=="string"?this.colorSpace=p:(Ii("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=p===Qt?tt:dt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ii("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tt?Qt:Dn}set encoding(e){Ii("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Qt?tt:dt}};nt.DEFAULT_IMAGE=null;nt.DEFAULT_MAPPING=xo;nt.DEFAULT_ANISOTROPY=1;var Qn=class extends nt{constructor(e,t,n,r,s,c,o,h,u,p){e=e!==void 0?e:[],t=t!==void 0?t:Mn,super(e,t,n,r,s,c,o,h,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var $n=class extends nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=Rt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=Rt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class extends nt{constructor(e,t,n,r,s,c,o,h,u,p){if(p=p!==void 0?p:Zt,p!==Zt&&p!==ri)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Zt&&(n=Ot),n===void 0&&p===ri&&(n=kt),super(null,r,s,c,o,h,p,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ht,this.minFilter=h!==void 0?h:ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}};var da=new nt,ma=new Jn(1,1);ma.compareFunction=Bn;var _a=new $n,xa=new jn,ga=new Qn,ca=[],la=[],ua=new Float32Array(16),ha=new Float32Array(9),fa=new Float32Array(4);function Gi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ca[r];if(s===void 0&&(s=new Float32Array(r),ca[r]=s),e!==0){n.toArray(s,0);for(let c=1,o=0;c!==e;++c)o+=t,i[c].toArray(s,o)}return s}function rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function st(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function er(i,e){let t=la[e];t===void 0&&(t=new Int32Array(e),la[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rt(t,e))return;i.uniform2fv(this.addr,e),st(t,e)}}function pu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rt(t,e))return;i.uniform3fv(this.addr,e),st(t,e)}}function du(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rt(t,e))return;i.uniform4fv(this.addr,e),st(t,e)}}function mu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),st(t,e)}else{if(rt(t,n))return;fa.set(n),i.uniformMatrix2fv(this.addr,!1,fa),st(t,n)}}function _u(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),st(t,e)}else{if(rt(t,n))return;ha.set(n),i.uniformMatrix3fv(this.addr,!1,ha),st(t,n)}}function xu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),st(t,e)}else{if(rt(t,n))return;ua.set(n),i.uniformMatrix4fv(this.addr,!1,ua),st(t,n)}}function gu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Eu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rt(t,e))return;i.uniform2iv(this.addr,e),st(t,e)}}function Mu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rt(t,e))return;i.uniform3iv(this.addr,e),st(t,e)}}function Su(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rt(t,e))return;i.uniform4iv(this.addr,e),st(t,e)}}function Tu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Au(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rt(t,e))return;i.uniform2uiv(this.addr,e),st(t,e)}}function vu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rt(t,e))return;i.uniform3uiv(this.addr,e),st(t,e)}}function yu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rt(t,e))return;i.uniform4uiv(this.addr,e),st(t,e)}}function Ru(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?ma:da;t.setTexture2D(e||s,r)}function bu(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xa,r)}function wu(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ga,r)}function Cu(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_a,r)}function Lu(i){switch(i){case 5126:return hu;case 35664:return fu;case 35665:return pu;case 35666:return du;case 35674:return mu;case 35675:return _u;case 35676:return xu;case 5124:case 35670:return gu;case 35667:case 35671:return Eu;case 35668:case 35672:return Mu;case 35669:case 35673:return Su;case 5125:return Tu;case 36294:return Au;case 36295:return vu;case 36296:return yu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ru;case 35679:case 36299:case 36307:return bu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Cu}}function Pu(i,e){i.uniform1fv(this.addr,e)}function Fu(i,e){let t=Gi(e,this.size,2);i.uniform2fv(this.addr,t)}function Uu(i,e){let t=Gi(e,this.size,3);i.uniform3fv(this.addr,t)}function Du(i,e){let t=Gi(e,this.size,4);i.uniform4fv(this.addr,t)}function Iu(i,e){let t=Gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nu(i,e){let t=Gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bu(i,e){let t=Gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ou(i,e){i.uniform1iv(this.addr,e)}function Gu(i,e){i.uniform2iv(this.addr,e)}function zu(i,e){i.uniform3iv(this.addr,e)}function Vu(i,e){i.uniform4iv(this.addr,e)}function Hu(i,e){i.uniform1uiv(this.addr,e)}function Wu(i,e){i.uniform2uiv(this.addr,e)}function ku(i,e){i.uniform3uiv(this.addr,e)}function Xu(i,e){i.uniform4uiv(this.addr,e)}function qu(i,e,t){let n=this.cache,r=e.length,s=er(t,r);rt(n,s)||(i.uniform1iv(this.addr,s),st(n,s));for(let c=0;c!==r;++c)t.setTexture2D(e[c]||da,s[c])}function Yu(i,e,t){let n=this.cache,r=e.length,s=er(t,r);rt(n,s)||(i.uniform1iv(this.addr,s),st(n,s));for(let c=0;c!==r;++c)t.setTexture3D(e[c]||xa,s[c])}function Ku(i,e,t){let n=this.cache,r=e.length,s=er(t,r);rt(n,s)||(i.uniform1iv(this.addr,s),st(n,s));for(let c=0;c!==r;++c)t.setTextureCube(e[c]||ga,s[c])}function Zu(i,e,t){let n=this.cache,r=e.length,s=er(t,r);rt(n,s)||(i.uniform1iv(this.addr,s),st(n,s));for(let c=0;c!==r;++c)t.setTexture2DArray(e[c]||_a,s[c])}function Qu(i){switch(i){case 5126:return Pu;case 35664:return Fu;case 35665:return Uu;case 35666:return Du;case 35674:return Iu;case 35675:return Nu;case 35676:return Bu;case 5124:case 35670:return Ou;case 35667:case 35671:return Gu;case 35668:case 35672:return zu;case 35669:case 35673:return Vu;case 5125:return Hu;case 36294:return Wu;case 36295:return ku;case 36296:return Xu;case 35678:case 36198:case 36298:case 36306:case 35682:return qu;case 35679:case 36299:case 36307:return Yu;case 35680:case 36300:case 36308:case 36293:return Ku;case 36289:case 36303:case 36311:case 36292:return Zu}}var ms=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lu(t.type)}},_s=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qu(t.type)}},xs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,c=r.length;s!==c;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ds=/(\w+)(\])?(\[|\.)?/g;function pa(i,e){i.seq.push(e),i.map[e.id]=e}function $u(i,e,t){let n=i.name,r=n.length;for(ds.lastIndex=0;;){let s=ds.exec(n),c=ds.lastIndex,o=s[1],h=s[2]==="]",u=s[3];if(h&&(o=o|0),u===void 0||u==="["&&c+2===r){pa(t,u===void 0?new ms(o,i,e):new _s(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xs(o),pa(t,d)),t=d}}}var ci=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),c=e.getUniformLocation(t,s.name);$u(s,c,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,c=t.length;s!==c;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let c=e[r];c.id in t&&n.push(c)}return n}};function gs(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ea=`
#define STANDARD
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
}
`,Ma=`
#define STANDARD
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
}
`;var Sa=`
#define PI 3.141592653589793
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
}
`;var Ta=`

`;var Aa=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
uniform mat3 mapTransform;
varying vec2 vMapUv;
#endif
`;var va=`

`;var ya=`
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
varying vec3 vColor;
#endif
`;var Ra=`

`;var ba=`
varying vec3 vNormal;
`;var wa=`

`;var Ca=`

`;var La=`

`;var Pa=`

`;var Fa=`

`;var Ua=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
`;var Da=`
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
vColor = vec3( 1.0 );
#endif
`;var Ia=`

`;var Na=`

`;var Ba=`
vec3 objectNormal = vec3( normal );
`;var Oa=`

`;var Ga=`

`;var za=`

`;var Va=`
vec3 transformedNormal = objectNormal;
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal = - transformedNormal;
#endif
`;var Ha=`
vNormal = normalize( transformedNormal );
`;var Wa=`
vec3 transformed = vec3( position );
`;var ka=`

`;var Xa=`

`;var qa=`

`;var Ya=`
vec4 mvPosition = vec4( transformed, 1.0 );
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;var Ka=`

`;var Za=`

`;var Qa=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
worldPosition = modelMatrix * worldPosition;
#endif
`;var $a=`
#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
vec4 shadowWorldPosition;
#endif
`;var ja=`

`;var Ja=`
vec3 packNormalToRGB( const in vec3 normal ) {
return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;
const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
vec4 r = vec4( fract( v * PackFactors ), v );
r.yzw -= r.xyz * ShiftRight8;
return r * PackUpscale;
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
}
`;var ec=`

`;var tc=`

`;var ic=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
varying vec2 vMapUv;
#endif
`;var nc=`
#ifdef USE_MAP
uniform sampler2D map;
#endif
`;var rc=`

`;var sc=`

`;var oc=`

`;var ac=`

`;var cc=`

`;var lc=`

`;var uc=`
#ifdef USE_IRIDESCENCE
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
vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );
vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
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
#endif
`;var hc=`
#ifdef ENVMAP_TYPE_CUBE_UV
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
mip = - 2.0 * log2( 1.16 * roughness );
}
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
#endif
`;var fc=`
#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform float flipEnvMap;
uniform sampler2D envMap;
#endif
`;var pc=`
#ifdef USE_ENVMAP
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
#endif
`;var dc=`

`;var mc=`
uniform bool receiveShadow;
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
`;var _c=`
varying vec3 vNormal;
`;var xc=`
struct PhysicalMaterial {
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
#ifdef IOR
float ior;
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
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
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
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;
vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
singleScatter += FssEss;
multiScatter += Fms * Ems;
}
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
vec3 ccIrradiance = dotNLcc * directLight.color;
clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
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
}
`;var gc=`

`;var Ec=`

`;var Mc=`

`;var Sc=`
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
#endif
`;var Tc=`

`;var Ac=`

`;var vc=`

`;var yc=`

`;var Rc=`

`;var bc=`

`;var wc=`

`;var Cc=`

`;var Lc=`
#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
diffuseColor *= sampledDiffuseColor;
#endif
`;var Pc=`

`;var Fc=`

`;var Uc=`

`;var Dc=`

`;var Ic=`
float roughnessFactor = roughness;
`;var Nc=`
float metalnessFactor = metalness;
`;var Bc=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
vec3 normal = normalize( vNormal );
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
mat3 tbn = getTangentFrame( - vViewPosition, normal,
vUv
);
#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
tbn[0] *= faceDirection;
tbn[1] *= faceDirection;
#endif
#endif
vec3 nonPerturbedNormal = normal;
`;var Oc=`

`;var Gc=`
#ifdef USE_CLEARCOAT
vec3 clearcoatNormal = nonPerturbedNormal;
#endif
`;var zc=`

`;var Vc=`

`;var Hc=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
material.ior = ior;
#ifdef USE_SPECULAR
float specularIntensityFactor = specularIntensity;
vec3 specularColorFactor = specularColor;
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
material.clearcoat = saturate( material.clearcoat );
material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
material.clearcoatRoughness += geometryRoughness;
material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
material.iridescence = iridescence;
material.iridescenceIOR = iridescenceIOR;
material.iridescenceThickness = iridescenceThicknessMaximum;
#endif
`;var Wc=`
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
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
pointLight = pointLights[ i ];
getPointLightInfo( pointLight, geometryPosition, directLight );
if ( directLight.visible ) { RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); }
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
directionalLight = directionalLights[ i ];
getDirectionalLightInfo( directionalLight, directLight );
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 iblIrradiance = vec3( 0.0 );
vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#if defined( USE_LIGHT_PROBES )
irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
#endif
#endif
#if defined( RE_IndirectSpecular )
vec3 radiance = vec3( 0.0 );
vec3 clearcoatRadiance = vec3( 0.0 );
#endif
`;var kc=`
#if defined( RE_IndirectDiffuse )
#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
iblIrradiance += getIBLIrradiance( geometryNormal );
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif
`;var Xc=`
#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
`;var qc=`

`;var Yc=`

`;var Kc=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Zc=`
#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`;var Qc=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var $c=`

`;var jc=`

`;var Jc=`

`;var el=`
#include <common>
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
}
`,tl=`
uniform vec3 diffuse;
uniform float opacity;
varying vec3 vNormal;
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
reflectedLight.indirectDiffuse += vec3( 1.0 );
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
}
`;var il=`
#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif
`;var nl=`
#ifdef USE_ENVMAP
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
#endif
`;var rl=`
#ifdef USE_ENVMAP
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
#endif
`;var sl=`

`;var ol=`
float specularStrength;
specularStrength = 1.0;
`;var al=`
#ifdef USE_ENVMAP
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
vec4 envColor = vec4( 0.0 );
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight += envColor.xyz * specularStrength * reflectivity;
#endif
#endif
`;var cl=`
uniform float rotation;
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
}
`,ll=`
uniform vec3 diffuse;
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
}
`;var ul=`
#ifndef saturate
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
vec3( 0.59719, 0.07600, 0.02840 ),
vec3( 0.35458, 0.90834, 0.13383 ),
vec3( 0.04823, 0.01566, 0.83777 )
);
const mat3 ACESOutputMat = mat3(
vec3(  1.60475, -0.10208, -0.00327 ),
vec3( -0.53108,  1.10813, -0.07276 ),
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
const float AgxMinEv = - 12.47393;
const float AgxMaxEv = 4.026069;
color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color *= toneMappingExposure;
color = AgXInsetMatrix * color;
color = max( color, 1e-10 );
color = log2( color );
color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
color = clamp( color, 0.0, 1.0 );
color = agxDefaultContrastApprox( color );
color = AgXOutsetMatrix * color;
color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }
`;var hl=`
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
}
`;var vt={meshphysical_vert:Ea,common:Sa,batching_pars_vertex:Ta,uv_pars_vertex:Aa,displacementmap_pars_vertex:va,color_pars_vertex:ya,fog_pars_vertex:Ra,normal_pars_vertex:ba,morphtarget_pars_vertex:wa,skinning_pars_vertex:Ca,shadowmap_pars_vertex:La,logdepthbuf_pars_vertex:Pa,clipping_planes_pars_vertex:Fa,uv_vertex:Ua,color_vertex:Da,morphcolor_vertex:Ia,batching_vertex:Na,beginnormal_vertex:Ba,morphnormal_vertex:Oa,skinbase_vertex:Ga,skinnormal_vertex:za,defaultnormal_vertex:Va,normal_vertex:Ha,begin_vertex:Wa,morphtarget_vertex:ka,skinning_vertex:Xa,displacementmap_vertex:qa,project_vertex:Ya,logdepthbuf_vertex:Ka,clipping_planes_vertex:Za,worldpos_vertex:Qa,shadowmap_vertex:$a,fog_vertex:ja,meshphysical_frag:Ma,packing:Ja,dithering_pars_fragment:ec,color_pars_fragment:tc,uv_pars_fragment:ic,map_pars_fragment:nc,alphamap_pars_fragment:rc,alphatest_pars_fragment:sc,alphahash_pars_fragment:oc,aomap_pars_fragment:ac,lightmap_pars_fragment:cc,emissivemap_pars_fragment:lc,iridescence_fragment:uc,cube_uv_reflection_fragment:hc,envmap_common_pars_fragment:fc,envmap_physical_pars_fragment:pc,fog_pars_fragment:dc,lights_pars_begin:mc,normal_pars_fragment:_c,lights_physical_pars_fragment:xc,transmission_pars_fragment:gc,shadowmap_pars_fragment:Ec,bumpmap_pars_fragment:Mc,normalmap_pars_fragment:Sc,clearcoat_pars_fragment:Tc,iridescence_pars_fragment:Ac,roughnessmap_pars_fragment:vc,metalnessmap_pars_fragment:yc,logdepthbuf_pars_fragment:Rc,clipping_planes_pars_fragment:bc,clipping_planes_fragment:wc,logdepthbuf_fragment:Cc,map_fragment:Lc,color_fragment:Pc,alphamap_fragment:Fc,alphatest_fragment:Uc,alphahash_fragment:Dc,roughnessmap_fragment:Ic,metalnessmap_fragment:Nc,normal_fragment_begin:Bc,normal_fragment_maps:Oc,clearcoat_normal_fragment_begin:Gc,clearcoat_normal_fragment_maps:zc,emissivemap_fragment:Vc,lights_physical_fragment:Hc,lights_fragment_begin:Wc,lights_fragment_maps:kc,lights_fragment_end:Xc,aomap_fragment:qc,transmission_fragment:Yc,opaque_fragment:Kc,tonemapping_fragment:Zc,colorspace_fragment:Qc,fog_fragment:$c,premultiplied_alpha_fragment:jc,dithering_fragment:Jc,meshbasic_vert:el,envmap_pars_vertex:il,envmap_vertex:nl,meshbasic_frag:tl,envmap_pars_fragment:rl,specularmap_pars_fragment:sl,specularmap_fragment:ol,envmap_fragment:al,sprite_vert:cl,sprite_frag:ll,tonemapping_pars_fragment:ul,colorspace_pars_fragment:hl};var th=0;function ih(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let c=r;c<s;c++){let o=c+1;n.push(`${o===e?">":" "} ${o}: ${t[c]}`)}return n.join(`
`)}function nh(i){let e=Be.getPrimaries(Be.workingColorSpace),t=Be.getPrimaries(i),n;switch(e===t?n="":e===bi&&t===Ri?n="LinearDisplayP3ToLinearSRGB":e===Ri&&t===bi&&(n="LinearSRGBToLinearDisplayP3"),i){case Et:case _i:return[n,"LinearTransferOETF"];case tt:case vi:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function fl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let c=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ih(i.getShaderSource(e),c)}else return r}function rh(i,e){let t=nh(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function sh(i,e){let t;switch(e){case ho:t="Linear";break;case fo:t="Reinhard";break;case po:t="OptimizedCineon";break;case En:t="ACESFilmic";break;case _o:t="AgX";break;case mo:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oh(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)}function ah(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zi).join(`
`)}function ch(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lh(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),c=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[c]={type:s.type,location:i.getAttribLocation(e,c),locationSize:o}}return t}function zi(i){return i!==""}function pl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Es(i){return i.replace(uh,fh)}var hh=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fh(i,e){let t=vt[e];if(t===void 0){let n=hh.get(e);if(n!==void 0)t=vt[n];else throw new Error("Can not resolve #include <"+e+">")}return Es(t)}var ph=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(i){return i.replace(ph,dh)}function dh(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _l(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mh(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Os?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gs&&(e="SHADOWMAP_TYPE_VSM"),e}function _h(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mn:case Nr:e="ENVMAP_TYPE_CUBE";break;case Ti:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xh(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Nr:e="ENVMAP_MODE_REFRACTION";break}return e}function gh(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gn:e="ENVMAP_BLENDING_MULTIPLY";break;case lo:e="ENVMAP_BLENDING_MIX";break;case uo:e="ENVMAP_BLENDING_ADD";break}return e}function Eh(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xl(i,e,t,n){let r=i.getContext(),s=t.defines,c=t.vertexShader,o=t.fragmentShader,h=mh(t),u=_h(t),p=xh(t),d=gh(t),m=Eh(t),x=t.isWebGL2?"":oh(t),S=ah(t),M=ch(s),l=r.createProgram(),a,L,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(a=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(zi).join(`
`),a.length>0&&(a+=`
`),L=[x,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(zi).join(`
`),L.length>0&&(L+=`
`)):(a=[_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),L=[x,_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ft?"#define TONE_MAPPING":"",t.toneMapping!==Ft?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ft?sh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,rh("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),c=Es(c),c=pl(c,t),c=dl(c,t),o=Es(o),o=pl(o,t),o=dl(o,t),c=ml(c),o=ml(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,a=[S,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,L=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ls?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ls?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+L);let I=y+a+c,B=y+L+o,z=gs(r,r.VERTEX_SHADER,I),P=gs(r,r.FRAGMENT_SHADER,B);r.attachShader(l,z),r.attachShader(l,P),t.index0AttributeName!==void 0?r.bindAttribLocation(l,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(l,0,"position"),r.linkProgram(l);function ee($){if(i.debug.checkShaderErrors){let oe=r.getProgramInfoLog(l).trim(),v=r.getShaderInfoLog(z).trim(),N=r.getShaderInfoLog(P).trim(),W=!0,Y=!0;if(r.getProgramParameter(l,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,l,z,P);else{let J=fl(r,z,"vertex"),k=fl(r,P,"fragment")}else oe!==""||(v===""||N==="")&&(Y=!1);Y&&($.diagnostics={runnable:W,programLog:oe,vertexShader:{log:v,prefix:a},fragmentShader:{log:N,prefix:L}})}r.deleteShader(z),r.deleteShader(P),E=new ci(r,l),T=lh(r,l)}let E;this.getUniforms=function(){return E===void 0&&ee(this),E};let T;this.getAttributes=function(){return T===void 0&&ee(this),T};let q=t.rendererExtensionParallelShaderCompile===!1;return this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=th++,this.cacheKey=e,this.usedTimes=1,this.program=l,this.vertexShader=z,this.fragmentShader=P,this}var Mh=0,tr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),c=this._getShaderCacheForMaterial(e);return c.has(r)===!1&&(c.add(r),r.usedTimes++),c.has(s)===!1&&(c.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ms(e),t.set(e,n)),n}},Ms=class{constructor(e){this.id=Mh++,this.code=e,this.usedTimes=0}};var De={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}};var ln={basic:{uniforms:Pi([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},standard:{uniforms:Pi([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},sprite:{uniforms:Pi([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag}};ln.physical={uniforms:Pi([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};function gl(i,e,t,n,r,s,c){let o=new Ni,h=new tr,u=[],p=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures,x=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return E===0?"uv":`uv${E}`}function l(E,T,q,$,oe){let v=$.fog,N=oe.geometry,W=E.isMeshStandardMaterial?$.environment:null,Y=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),J=Y&&Y.mapping===Ti?Y.image.height:null,k=S[E.type];E.precision!==null&&(x=r.getMaxPrecision(E.precision),E.precision);let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=K!==void 0?K.length:0,se=0;N.morphAttributes.position!==void 0&&(se=1),N.morphAttributes.normal!==void 0&&(se=2),N.morphAttributes.color!==void 0&&(se=3);let be,we,Fe,Ge;if(k){let xt=ln[k];be=xt.vertexShader,we=xt.fragmentShader}else be=E.vertexShader,we=E.fragmentShader,h.update(E),Fe=h.getVertexShaderID(E),Ge=h.getFragmentShaderID(E);let He=i.getRenderTarget(),Ze=oe.isInstancedMesh===!0,Ie=oe.isBatchedMesh===!0,Ye=!!E.map,ze=!!E.matcap,F=!!Y,Bt=!!E.aoMap,Ee=!!E.lightMap,Te=!!E.bumpMap,le=!!E.normalMap,ot=!!E.displacementMap,Ue=!!E.emissiveMap,_=!!E.metalnessMap,f=!!E.roughnessMap,R=E.anisotropy>0,V=E.clearcoat>0,G=E.iridescence>0,H=E.sheen>0,ae=E.transmission>0,j=R&&!!E.anisotropyMap,ie=V&&!!E.clearcoatMap,fe=V&&!!E.clearcoatNormalMap,ve=V&&!!E.clearcoatRoughnessMap,O=G&&!!E.iridescenceMap,Oe=G&&!!E.iridescenceThicknessMap,Pe=H&&!!E.sheenColorMap,xe=H&&!!E.sheenRoughnessMap,ce=!!E.specularMap,ne=!!E.specularColorMap,ye=!!E.specularIntensityMap,Ne=ae&&!!E.transmissionMap,$e=ae&&!!E.thicknessMap,Ce=!!E.gradientMap,X=!!E.alphaMap,A=E.alphaTest>0,Z=!!E.alphaHash,Q=!!E.extensions,de=!!N.attributes.uv1,ue=!!N.attributes.uv2,We=!!N.attributes.uv3,ke=Ft;return E.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ke=i.toneMapping),{isWebGL2:p,shaderID:k,shaderType:E.type,shaderName:E.name,vertexShader:be,fragmentShader:we,defines:E.defines,customVertexShaderID:Fe,customFragmentShaderID:Ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:x,batching:Ie,instancing:Ze,instancingColor:Ze&&oe.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Et,map:Ye,matcap:ze,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:J,aoMap:Bt,lightMap:Ee,bumpMap:Te,normalMap:le,displacementMap:m&&ot,emissiveMap:Ue,normalMapObjectSpace:le&&E.normalMapType===Co,normalMapTangentSpace:le&&E.normalMapType===In,metalnessMap:_,roughnessMap:f,anisotropy:R,anisotropyMap:j,clearcoat:V,clearcoatMap:ie,clearcoatNormalMap:fe,clearcoatRoughnessMap:ve,iridescence:G,iridescenceMap:O,iridescenceThicknessMap:Oe,sheen:H,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:ce,specularColorMap:ne,specularIntensityMap:ye,transmission:ae,transmissionMap:Ne,thicknessMap:$e,gradientMap:Ce,opaque:E.transparent===!1&&E.blending===ii,alphaMap:X,alphaTest:A,alphaHash:Z,combine:E.combine,mapUv:Ye&&M(E.map.channel),aoMapUv:Bt&&M(E.aoMap.channel),lightMapUv:Ee&&M(E.lightMap.channel),bumpMapUv:Te&&M(E.bumpMap.channel),normalMapUv:le&&M(E.normalMap.channel),displacementMapUv:ot&&M(E.displacementMap.channel),emissiveMapUv:Ue&&M(E.emissiveMap.channel),metalnessMapUv:_&&M(E.metalnessMap.channel),roughnessMapUv:f&&M(E.roughnessMap.channel),anisotropyMapUv:j&&M(E.anisotropyMap.channel),clearcoatMapUv:ie&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:fe&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&M(E.sheenRoughnessMap.channel),specularMapUv:ce&&M(E.specularMap.channel),specularColorMapUv:ne&&M(E.specularColorMap.channel),specularIntensityMapUv:ye&&M(E.specularIntensityMap.channel),transmissionMapUv:Ne&&M(E.transmissionMap.channel),thicknessMapUv:$e&&M(E.thicknessMap.channel),alphaMapUv:X&&M(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(le||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:de,vertexUv2s:ue,vertexUv3s:We,pointsUvs:oe.isPoints===!0&&!!N.attributes.uv&&(Ye||X),fog:!!v,useFog:E.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:oe.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:se,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ye&&E.map.isVideoTexture===!0&&Be.getTransfer(E.map.colorSpace)===Ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pt,flipSided:E.side===pt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Q&&E.extensions.derivatives===!0,extensionFragDepth:Q&&E.extensions.fragDepth===!0,extensionDrawBuffers:Q&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Q&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Q&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:p||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function a(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let q in E.defines)T.push(q),T.push(E.defines[q]);return E.isRawShaderMaterial===!1&&(L(T,E),y(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function L(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function y(E,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),E.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function I(E){let T=S[E.type],q;if(T){let $=ln[T];q=qo.clone($.uniforms)}else q=E.uniforms;return q}function B(E,T){let q;for(let $=0,oe=u.length;$<oe;$++){let v=u[$];if(v.cacheKey===T){q=v,++q.usedTimes;break}}return q===void 0&&(q=new xl(i,T,E,s),u.push(q)),q}function z(E){if(--E.usedTimes===0){let T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function P(E){h.remove(E)}function ee(){h.dispose()}return{getParameters:l,getProgramCacheKey:a,getUniforms:I,acquireProgram:B,releaseProgram:z,releaseShaderCache:P,programs:u,dispose:ee}}function El(){let i=new WeakMap;function e(s){let c=i.get(s);return c===void 0&&(c={},i.set(s,c)),c}function t(s){i.delete(s)}function n(s,c,o){i.get(s)[c]=o}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function Sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ml(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sl(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function c(d,m,x,S,M,l){let a=i[e];return a===void 0?(a={id:d.id,object:d,geometry:m,material:x,groupOrder:S,renderOrder:d.renderOrder,z:M,group:l},i[e]=a):(a.id=d.id,a.object=d,a.geometry=m,a.material=x,a.groupOrder=S,a.renderOrder=d.renderOrder,a.z=M,a.group=l),e++,a}function o(d,m,x,S,M,l){let a=c(d,m,x,S,M,l);x.transmission>0?n.push(a):x.transparent===!0?r.push(a):t.push(a)}function h(d,m,x,S,M,l){let a=c(d,m,x,S,M,l);x.transmission>0?n.unshift(a):x.transparent===!0?r.unshift(a):t.unshift(a)}function u(d,m){t.length>1&&t.sort(d||Sh),n.length>1&&n.sort(m||Ml),r.length>1&&r.sort(m||Ml)}function p(){for(let d=e,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:p,sort:u}}function Tl(){let i=new WeakMap;function e(n,r){let s=i.get(n),c;return s===void 0?(c=new Sl,i.set(n,[c])):r>=s.length?(c=new Sl,s.push(c)):c=s[r],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function Th(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new pe};break;case"SpotLight":t={position:new C,direction:new C,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Ah(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vh=0;function yh(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Al(i,e){let t=new Th,n=Ah(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new C);let s=new C,c=new qe,o=new qe;function h(p,d){let m=0,x=0,S=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let M=0,l=0,a=0,L=0,y=0,I=0,B=0,z=0,P=0,ee=0,E=0;p.sort(yh);let T=d===!0?Math.PI:1;for(let $=0,oe=p.length;$<oe;$++){let v=p[$],N=v.color,W=v.intensity,Y=v.distance,J=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)m+=N.r*W*T,x+=N.g*W*T,S+=N.b*W*T;else if(v.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(v.sh.coefficients[k],W);E++}else if(v.isDirectionalLight){let k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity*T),v.castShadow){let K=v.shadow,te=n.get(v);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,r.directionalShadow[M]=te,r.directionalShadowMap[M]=J,r.directionalShadowMatrix[M]=v.shadow.matrix,I++}r.directional[M]=k,M++}else if(v.isSpotLight){let k=t.get(v);k.position.setFromMatrixPosition(v.matrixWorld),k.color.copy(N).multiplyScalar(W*T),k.distance=Y,k.coneCos=Math.cos(v.angle),k.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),k.decay=v.decay,r.spot[a]=k;let K=v.shadow;if(v.map&&(r.spotLightMap[P]=v.map,P++,K.updateMatrices(v),v.castShadow&&ee++),r.spotLightMatrix[a]=K.matrix,v.castShadow){let te=n.get(v);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,r.spotShadow[a]=te,r.spotShadowMap[a]=J,z++}a++}else if(v.isRectAreaLight){let k=t.get(v);k.color.copy(N).multiplyScalar(W),k.halfWidth.set(v.width*.5,0,0),k.halfHeight.set(0,v.height*.5,0),r.rectArea[L]=k,L++}else if(v.isPointLight){let k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity*T),k.distance=v.distance,k.decay=v.decay,v.castShadow){let K=v.shadow,te=n.get(v);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,r.pointShadow[l]=te,r.pointShadowMap[l]=J,r.pointShadowMatrix[l]=v.shadow.matrix,B++}r.point[l]=k,l++}else if(v.isHemisphereLight){let k=t.get(v);k.skyColor.copy(v.color).multiplyScalar(W*T),k.groundColor.copy(v.groundColor).multiplyScalar(W*T),r.hemi[y]=k,y++}}L>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=x,r.ambient[2]=S;let q=r.hash;(q.directionalLength!==M||q.pointLength!==l||q.spotLength!==a||q.rectAreaLength!==L||q.hemiLength!==y||q.numDirectionalShadows!==I||q.numPointShadows!==B||q.numSpotShadows!==z||q.numSpotMaps!==P||q.numLightProbes!==E)&&(r.directional.length=M,r.spot.length=a,r.rectArea.length=L,r.point.length=l,r.hemi.length=y,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=B,r.pointShadowMap.length=B,r.spotShadow.length=z,r.spotShadowMap.length=z,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=B,r.spotLightMatrix.length=z+P-ee,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=ee,r.numLightProbes=E,q.directionalLength=M,q.pointLength=l,q.spotLength=a,q.rectAreaLength=L,q.hemiLength=y,q.numDirectionalShadows=I,q.numPointShadows=B,q.numSpotShadows=z,q.numSpotMaps=P,q.numLightProbes=E,r.version=vh++)}function u(p,d){let m=0,x=0,S=0,M=0,l=0,a=d.matrixWorldInverse;for(let L=0,y=p.length;L<y;L++){let I=p[L];if(I.isDirectionalLight){let B=r.directional[m];B.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(a),m++}else if(I.isSpotLight){let B=r.spot[S];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(a),B.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(a),S++}else if(I.isRectAreaLight){let B=r.rectArea[M];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(a),o.identity(),c.copy(I.matrixWorld),c.premultiply(a),o.extractRotation(c),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),M++}else if(I.isPointLight){let B=r.point[x];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(a),x++}else if(I.isHemisphereLight){let B=r.hemi[l];B.direction.setFromMatrixPosition(I.matrixWorld),B.direction.transformDirection(a),l++}}}return{setup:h,setupView:u,state:r}}function vl(i,e){let t=new Al(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function c(d){n.push(d)}function o(d){r.push(d)}function h(d){t.setup(n,d)}function u(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:h,setupLightsView:u,pushLight:c,pushShadow:o}}function yl(i,e){let t=new WeakMap;function n(s,c=0){let o=t.get(s),h;return o===void 0?(h=new vl(i,e),t.set(s,[h])):c>=o.length?(h=new vl(i,e),o.push(h)):h=o[c],h}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=class extends Nt{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Ii("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Qt?tt:dt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new nt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Oi(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vi=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var nr=class{constructor(){ti(this,"enabled",!1);ti(this,"autoUpdate",!0);ti(this,"needsUpdate",!1);ti(this,"type",1)}render(){}};function Rl(i,e,t){let n=t.isWebGL2;function r(){let A=!1,Z=new Ke,Q=null,de=new Ke(0,0,0,0);return{setMask:function(ue){Q!==ue&&!A&&(i.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){A=ue},setClear:function(ue,We,ke,at,xt){xt===!0&&(ue*=at,We*=at,ke*=at),Z.set(ue,We,ke,at),de.equals(Z)===!1&&(i.clearColor(ue,We,ke,at),de.copy(Z))},reset:function(){A=!1,Q=null,de.set(-1,0,0,0)}}}function s(){let A=!1,Z=null,Q=null,de=null;return{setTest:function(ue){ue?Ie(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(ue){Z!==ue&&!A&&(i.depthMask(ue),Z=ue)},setFunc:function(ue){if(Q!==ue){switch(ue){case io:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case rn:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ue}},setLocked:function(ue){A=ue},setClear:function(ue){de!==ue&&(i.clearDepth(ue),de=ue)},reset:function(){A=!1,Z=null,Q=null,de=null}}}function c(){let A=!1,Z=null,Q=null,de=null,ue=null,We=null,ke=null,at=null,xt=null;return{setTest:function(Xe){A||(Xe?Ie(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Xe){Z!==Xe&&!A&&(i.stencilMask(Xe),Z=Xe)},setFunc:function(Xe,gt,Ht){(Q!==Xe||de!==gt||ue!==Ht)&&(i.stencilFunc(Xe,gt,Ht),Q=Xe,de=gt,ue=Ht)},setOp:function(Xe,gt,Ht){(We!==Xe||ke!==gt||at!==Ht)&&(i.stencilOp(Xe,gt,Ht),We=Xe,ke=gt,at=Ht)},setLocked:function(Xe){A=Xe},setClear:function(Xe){xt!==Xe&&(i.clearStencil(Xe),xt=Xe)},reset:function(){A=!1,Z=null,Q=null,de=null,ue=null,We=null,ke=null,at=null,xt=null}}}let o=new r,h=new s,u=new c,p=new WeakMap,d=new WeakMap,m={},x={},S=new WeakMap,M=[],l=null,a=!1,L=null,y=null,I=null,B=null,z=null,P=null,ee=null,E=new pe(0,0,0),T=0,q=!1,$=null,oe=null,v=null,N=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,k=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=k>=1):K.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=k>=2);let te=null,se={},be=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Fe=new Ke().fromArray(be),Ge=new Ke().fromArray(we);function He(A,Z,Q,de){let ue=new Uint8Array(4),We=i.createTexture();i.bindTexture(A,We),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Q;ke++)n&&(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)?i.texImage3D(Z,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(Z+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return We}let Ze={};Ze[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ze[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),u.setClear(0),Ie(i.DEPTH_TEST),h.setFunc(rn),Ue(!1),_(Pr),Ie(i.CULL_FACE),le(Si);function Ie(A){m[A]!==!0&&(i.enable(A),m[A]=!0)}function Ye(A){m[A]!==!1&&(i.disable(A),m[A]=!1)}function ze(A,Z){return x[A]!==Z?(i.bindFramebuffer(A,Z),x[A]=Z,n&&(A===i.DRAW_FRAMEBUFFER&&(x[i.FRAMEBUFFER]=Z),A===i.FRAMEBUFFER&&(x[i.DRAW_FRAMEBUFFER]=Z)),!0):!1}function F(A,Z){let Q=M,de=!1;if(A)if(Q=S.get(Z),Q===void 0&&(Q=[],S.set(Z,Q)),A.isWebGLMultipleRenderTargets){let ue=A.texture;if(Q.length!==ue.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let We=0,ke=ue.length;We<ke;We++)Q[We]=i.COLOR_ATTACHMENT0+We;Q.length=ue.length,de=!0}}else Q[0]!==i.COLOR_ATTACHMENT0&&(Q[0]=i.COLOR_ATTACHMENT0,de=!0);else Q[0]!==i.BACK&&(Q[0]=i.BACK,de=!0);de&&(t.isWebGL2?i.drawBuffers(Q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))}function Bt(A){return l!==A?(i.useProgram(A),l=A,!0):!1}let Ee={[ni]:i.FUNC_ADD,[Vs]:i.FUNC_SUBTRACT,[Hs]:i.FUNC_REVERSE_SUBTRACT};if(n)Ee[Dr]=i.MIN,Ee[Ir]=i.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(Ee[Dr]=A.MIN_EXT,Ee[Ir]=A.MAX_EXT)}let Te={[Ws]:i.ZERO,[ks]:i.ONE,[Xs]:i.SRC_COLOR,[_n]:i.SRC_ALPHA,[$s]:i.SRC_ALPHA_SATURATE,[Zs]:i.DST_COLOR,[Ys]:i.DST_ALPHA,[qs]:i.ONE_MINUS_SRC_COLOR,[xn]:i.ONE_MINUS_SRC_ALPHA,[Qs]:i.ONE_MINUS_DST_COLOR,[Ks]:i.ONE_MINUS_DST_ALPHA,[js]:i.CONSTANT_COLOR,[Js]:i.ONE_MINUS_CONSTANT_COLOR,[eo]:i.CONSTANT_ALPHA,[to]:i.ONE_MINUS_CONSTANT_ALPHA};function le(A,Z,Q,de,ue,We,ke,at,xt,Xe){if(A===Si){a===!0&&(Ye(i.BLEND),a=!1);return}if(a===!1&&(Ie(i.BLEND),a=!0),A!==zs){if(A!==L||Xe!==q){if((y!==ni||z!==ni)&&(i.blendEquation(i.FUNC_ADD),y=ni,z=ni),Xe)switch(A){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFunc(i.ONE,i.ONE);break;case Fr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ur:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(A){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ur:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}I=null,B=null,P=null,ee=null,E.set(0,0,0),T=0,L=A,q=Xe}return}ue=ue||Z,We=We||Q,ke=ke||de,(Z!==y||ue!==z)&&(i.blendEquationSeparate(Ee[Z],Ee[ue]),y=Z,z=ue),(Q!==I||de!==B||We!==P||ke!==ee)&&(i.blendFuncSeparate(Te[Q],Te[de],Te[We],Te[ke]),I=Q,B=de,P=We,ee=ke),(at.equals(E)===!1||xt!==T)&&(i.blendColor(at.r,at.g,at.b,xt),E.copy(at),T=xt),L=A,q=!1}function ot(A,Z){A.side===Pt?Ye(i.CULL_FACE):Ie(i.CULL_FACE);let Q=A.side===pt;Z&&(Q=!Q),Ue(Q),A.blending===ii&&A.transparent===!1?le(Si):le(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),h.setFunc(A.depthFunc),h.setTest(A.depthTest),h.setMask(A.depthWrite),o.setMask(A.colorWrite);let de=A.stencilWrite;u.setTest(de),de&&(u.setMask(A.stencilWriteMask),u.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),u.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),R(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(A){$!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),$=A)}function _(A){A!==Is?(Ie(i.CULL_FACE),A!==oe&&(A===Pr?i.cullFace(i.BACK):A===Ns?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),oe=A}function f(A){A!==v&&(J&&i.lineWidth(A),v=A)}function R(A,Z,Q){A?(Ie(i.POLYGON_OFFSET_FILL),(N!==Z||W!==Q)&&(i.polygonOffset(Z,Q),N=Z,W=Q)):Ye(i.POLYGON_OFFSET_FILL)}function V(A){A?Ie(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function G(A){A===void 0&&(A=i.TEXTURE0+Y-1),te!==A&&(i.activeTexture(A),te=A)}function H(A,Z,Q){Q===void 0&&(te===null?Q=i.TEXTURE0+Y-1:Q=te);let de=se[Q];de===void 0&&(de={type:void 0,texture:void 0},se[Q]=de),(de.type!==A||de.texture!==Z)&&(te!==Q&&(i.activeTexture(Q),te=Q),i.bindTexture(A,Z||Ze[A]),de.type=A,de.texture=Z)}function ae(){let A=se[te];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function O(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch{}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch{}}function ce(){try{i.texImage2D.apply(i,arguments)}catch{}}function ne(){try{i.texImage3D.apply(i,arguments)}catch{}}function ye(A){Fe.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),Fe.copy(A))}function Ne(A){Ge.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),Ge.copy(A))}function $e(A,Z){let Q=d.get(Z);Q===void 0&&(Q=new WeakMap,d.set(Z,Q));let de=Q.get(A);de===void 0&&(de=i.getUniformBlockIndex(Z,A.name),Q.set(A,de))}function Ce(A,Z){let de=d.get(Z).get(A);p.get(Z)!==de&&(i.uniformBlockBinding(Z,de,A.__bindingPointIndex),p.set(Z,de))}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},te=null,se={},x={},S=new WeakMap,M=[],l=null,a=!1,L=null,y=null,I=null,B=null,z=null,P=null,ee=null,E=new pe(0,0,0),T=0,q=!1,$=null,oe=null,v=null,N=null,W=null,Fe.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),h.reset(),u.reset()}return{buffers:{color:o,depth:h,stencil:u},enable:Ie,disable:Ye,bindFramebuffer:ze,drawBuffers:F,useProgram:Bt,setBlending:le,setMaterial:ot,setFlipSided:Ue,setCullFace:_,setLineWidth:f,setPolygonOffset:R,setScissorTest:V,activeTexture:G,bindTexture:H,unbindTexture:ae,compressedTexImage2D:j,compressedTexImage3D:ie,texImage2D:ce,texImage3D:ne,updateUBOMapping:$e,uniformBlockBinding:Ce,texStorage2D:Pe,texStorage3D:xe,texSubImage2D:fe,texSubImage3D:ve,compressedTexSubImage2D:O,compressedTexSubImage3D:Oe,scissor:ye,viewport:Ne,reset:X}}function bl(i,e,t,n,r,s,c){let o=r.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new WeakMap,d,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(_,f){return x?new OffscreenCanvas(_,f):Di("canvas")}function M(_,f,R,V){let G=1;if((_.width>V||_.height>V)&&(G=V/Math.max(_.width,_.height)),G<1||f===!0)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap){let H=f?an:Math.floor,ae=H(G*_.width),j=H(G*_.height);d===void 0&&(d=S(ae,j));let ie=R?S(ae,j):d;return ie.width=ae,ie.height=j,ie.getContext("2d").drawImage(_,0,0,ae,j),ie}else return"data"in _,_;return _}function l(_){return us(_.width)&&us(_.height)}function a(_){return o?!1:_.wrapS!==Rt||_.wrapT!==Rt||_.minFilter!==ht&&_.minFilter!==Tt}function L(_,f){return _.generateMipmaps&&f&&_.minFilter!==ht&&_.minFilter!==Tt}function y(_){i.generateMipmap(_)}function I(_,f,R,V,G=!1){if(o===!1)return f;if(_!==null&&i[_]!==void 0)return i[_];let H=f;if(f===i.RED&&(R===i.FLOAT&&(H=i.R32F),R===i.HALF_FLOAT&&(H=i.R16F),R===i.UNSIGNED_BYTE&&(H=i.R8)),f===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.R8UI),R===i.UNSIGNED_SHORT&&(H=i.R16UI),R===i.UNSIGNED_INT&&(H=i.R32UI),R===i.BYTE&&(H=i.R8I),R===i.SHORT&&(H=i.R16I),R===i.INT&&(H=i.R32I)),f===i.RG&&(R===i.FLOAT&&(H=i.RG32F),R===i.HALF_FLOAT&&(H=i.RG16F),R===i.UNSIGNED_BYTE&&(H=i.RG8)),f===i.RGBA){let ae=G?yi:Be.getTransfer(V);R===i.FLOAT&&(H=i.RGBA32F),R===i.HALF_FLOAT&&(H=i.RGBA16F),R===i.UNSIGNED_BYTE&&(H=ae===Ve?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function B(_,f,R){return L(_,R)===!0||_.isFramebufferTexture&&_.minFilter!==ht&&_.minFilter!==Tt?Math.log2(Math.max(f.width,f.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?f.mipmaps.length:1}function z(_){return _===ht||_===Br||_===Sn?i.NEAREST:i.LINEAR}function P(_){let f=_.target;f.removeEventListener("dispose",P),E(f),f.isVideoTexture&&p.delete(f)}function ee(_){let f=_.target;f.removeEventListener("dispose",ee),q(f)}function E(_){let f=n.get(_);if(f.__webglInit===void 0)return;let R=_.source,V=m.get(R);if(V){let G=V[f.__cacheKey];G.usedTimes--,G.usedTimes===0&&T(_),Object.keys(V).length===0&&m.delete(R)}n.remove(_)}function T(_){let f=n.get(_);i.deleteTexture(f.__webglTexture);let R=_.source,V=m.get(R);delete V[f.__cacheKey],c.memory.textures--}function q(_){let f=_.texture,R=n.get(_),V=n.get(f);if(V.__webglTexture!==void 0&&(i.deleteTexture(V.__webglTexture),c.memory.textures--),_.depthTexture&&_.depthTexture.dispose(),_.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(R.__webglFramebuffer[G]))for(let H=0;H<R.__webglFramebuffer[G].length;H++)i.deleteFramebuffer(R.__webglFramebuffer[G][H]);else i.deleteFramebuffer(R.__webglFramebuffer[G]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[G])}else{if(Array.isArray(R.__webglFramebuffer))for(let G=0;G<R.__webglFramebuffer.length;G++)i.deleteFramebuffer(R.__webglFramebuffer[G]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let G=0;G<R.__webglColorRenderbuffer.length;G++)R.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[G]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}if(_.isWebGLMultipleRenderTargets)for(let G=0,H=f.length;G<H;G++){let ae=n.get(f[G]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),c.memory.textures--),n.remove(f[G])}n.remove(f),n.remove(_)}let $=0;function oe(){$=0}function v(){let _=$;return _>=r.maxTextures,$+=1,_}function N(_){let f=[];return f.push(_.wrapS),f.push(_.wrapT),f.push(_.wrapR||0),f.push(_.magFilter),f.push(_.minFilter),f.push(_.anisotropy),f.push(_.internalFormat),f.push(_.format),f.push(_.type),f.push(_.generateMipmaps),f.push(_.premultiplyAlpha),f.push(_.flipY),f.push(_.unpackAlignment),f.push(_.colorSpace),f.join()}function W(_,f){let R=n.get(_);if(_.isVideoTexture&&ot(_),_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){let V=_.image;if(V!==null){if(V.complete!==!1){Fe(R,_,f);return}}}t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+f)}function Y(_,f){let R=n.get(_);if(_.version>0&&R.__version!==_.version){Fe(R,_,f);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+f)}function J(_,f){let R=n.get(_);if(_.version>0&&R.__version!==_.version){Fe(R,_,f);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+f)}function k(_,f){let R=n.get(_);if(_.version>0&&R.__version!==_.version){Ge(R,_,f);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+f)}let K={[go]:i.REPEAT,[Rt]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},te={[ht]:i.NEAREST,[Br]:i.NEAREST_MIPMAP_NEAREST,[Sn]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},se={[Po]:i.NEVER,[Bo]:i.ALWAYS,[Fo]:i.LESS,[Bn]:i.LEQUAL,[Uo]:i.EQUAL,[No]:i.GEQUAL,[Do]:i.GREATER,[Io]:i.NOTEQUAL};function be(_,f,R){if(R?(i.texParameteri(_,i.TEXTURE_WRAP_S,K[f.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,K[f.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,K[f.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,te[f.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,te[f.minFilter])):(i.texParameteri(_,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(_,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),f.wrapS!==Rt||(f.wrapT,Rt),i.texParameteri(_,i.TEXTURE_MAG_FILTER,z(f.magFilter)),i.texParameteri(_,i.TEXTURE_MIN_FILTER,z(f.minFilter)),f.minFilter!==ht&&(f.minFilter,Tt)),f.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,se[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");if(f.magFilter===ht||f.minFilter!==Sn&&f.minFilter!==mi||f.type===Gt&&e.has("OES_texture_float_linear")===!1||o===!1&&f.type===Kt&&e.has("OES_texture_half_float_linear")===!1)return;(f.anisotropy>1||n.get(f).__currentAnisotropy)&&(i.texParameterf(_,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),n.get(f).__currentAnisotropy=f.anisotropy)}}function we(_,f){let R=!1;_.__webglInit===void 0&&(_.__webglInit=!0,f.addEventListener("dispose",P));let V=f.source,G=m.get(V);G===void 0&&(G={},m.set(V,G));let H=N(f);if(H!==_.__cacheKey){G[H]===void 0&&(G[H]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,R=!0),G[H].usedTimes++;let ae=G[_.__cacheKey];ae!==void 0&&(G[_.__cacheKey].usedTimes--,ae.usedTimes===0&&T(f)),_.__cacheKey=H,_.__webglTexture=G[H].texture}return R}function Fe(_,f,R){let V=i.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),f.isData3DTexture&&(V=i.TEXTURE_3D);let G=we(_,f),H=f.source;t.bindTexture(V,_.__webglTexture,i.TEXTURE0+R);let ae=n.get(H);if(H.version!==ae.__version||G===!0){t.activeTexture(i.TEXTURE0+R);let j=Be.getPrimaries(Be.workingColorSpace),ie=f.colorSpace===dt?null:Be.getPrimaries(f.colorSpace),fe=f.colorSpace===dt||j===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,f.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,f.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ve=a(f)&&l(f.image)===!1,O=M(f.image,ve,!1,r.maxTextureSize);O=Ue(f,O);let Oe=l(O)||o,Pe=s.convert(f.format,f.colorSpace),xe=s.convert(f.type),ce=I(f.internalFormat,Pe,xe,f.colorSpace,f.isVideoTexture);be(V,f,Oe);let ne,ye=f.mipmaps,Ne=o&&f.isVideoTexture!==!0&&ce!==Fn,$e=ae.__version===void 0||G===!0,Ce=B(f,O,Oe);if(f.isDepthTexture)ce=i.DEPTH_COMPONENT,o?f.type===Gt?ce=i.DEPTH_COMPONENT32F:f.type===Ot?ce=i.DEPTH_COMPONENT24:f.type===kt?ce=i.DEPTH24_STENCIL8:ce=i.DEPTH_COMPONENT16:(f.type,Gt),f.format===Zt&&ce===i.DEPTH_COMPONENT&&f.type!==Ai&&f.type!==Ot&&(f.type=Ot,xe=s.convert(f.type)),f.format===ri&&ce===i.DEPTH_COMPONENT&&(ce=i.DEPTH_STENCIL,f.type!==kt&&(f.type=kt,xe=s.convert(f.type))),$e&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ce,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,ce,O.width,O.height,0,Pe,xe,null));else if(f.isDataTexture)if(ye.length>0&&Oe){Ne&&$e&&t.texStorage2D(i.TEXTURE_2D,Ce,ce,ye[0].width,ye[0].height);for(let X=0,A=ye.length;X<A;X++)ne=ye[X],Ne?t.texSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,Pe,xe,ne.data):t.texImage2D(i.TEXTURE_2D,X,ce,ne.width,ne.height,0,Pe,xe,ne.data);f.generateMipmaps=!1}else Ne?($e&&t.texStorage2D(i.TEXTURE_2D,Ce,ce,O.width,O.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,Pe,xe,O.data)):t.texImage2D(i.TEXTURE_2D,0,ce,O.width,O.height,0,Pe,xe,O.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){Ne&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ce,ye[0].width,ye[0].height,O.depth);for(let X=0,A=ye.length;X<A;X++)ne=ye[X],f.format!==At?Pe!==null&&(Ne?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,O.depth,Pe,ne.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ce,ne.width,ne.height,O.depth,0,ne.data,0,0)):Ne?t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,O.depth,Pe,xe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ce,ne.width,ne.height,O.depth,0,Pe,xe,ne.data)}else{Ne&&$e&&t.texStorage2D(i.TEXTURE_2D,Ce,ce,ye[0].width,ye[0].height);for(let X=0,A=ye.length;X<A;X++)ne=ye[X],f.format!==At?Pe!==null&&(Ne?t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,Pe,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ce,ne.width,ne.height,0,ne.data)):Ne?t.texSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,Pe,xe,ne.data):t.texImage2D(i.TEXTURE_2D,X,ce,ne.width,ne.height,0,Pe,xe,ne.data)}else if(f.isDataArrayTexture)Ne?($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ce,O.width,O.height,O.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Pe,xe,O.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,O.width,O.height,O.depth,0,Pe,xe,O.data);else if(f.isData3DTexture)Ne?($e&&t.texStorage3D(i.TEXTURE_3D,Ce,ce,O.width,O.height,O.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Pe,xe,O.data)):t.texImage3D(i.TEXTURE_3D,0,ce,O.width,O.height,O.depth,0,Pe,xe,O.data);else if(f.isFramebufferTexture){if($e)if(Ne)t.texStorage2D(i.TEXTURE_2D,Ce,ce,O.width,O.height);else{let X=O.width,A=O.height;for(let Z=0;Z<Ce;Z++)t.texImage2D(i.TEXTURE_2D,Z,ce,X,A,0,Pe,xe,null),X>>=1,A>>=1}}else if(ye.length>0&&Oe){Ne&&$e&&t.texStorage2D(i.TEXTURE_2D,Ce,ce,ye[0].width,ye[0].height);for(let X=0,A=ye.length;X<A;X++)ne=ye[X],Ne?t.texSubImage2D(i.TEXTURE_2D,X,0,0,Pe,xe,ne):t.texImage2D(i.TEXTURE_2D,X,ce,Pe,xe,ne);f.generateMipmaps=!1}else Ne?($e&&t.texStorage2D(i.TEXTURE_2D,Ce,ce,O.width,O.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,xe,O)):t.texImage2D(i.TEXTURE_2D,0,ce,Pe,xe,O);L(f,Oe)&&y(V),ae.__version=H.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function Ge(_,f,R){if(f.image.length!==6)return;let V=we(_,f),G=f.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+R);let H=n.get(G);if(G.version!==H.__version||V===!0){t.activeTexture(i.TEXTURE0+R);let ae=Be.getPrimaries(Be.workingColorSpace),j=f.colorSpace===dt?null:Be.getPrimaries(f.colorSpace),ie=f.colorSpace===dt||ae===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,f.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,f.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let fe=f.isCompressedTexture||f.image[0].isCompressedTexture,ve=f.image[0]&&f.image[0].isDataTexture,O=[];for(let X=0;X<6;X++)!fe&&!ve?O[X]=M(f.image[X],!1,!0,r.maxCubemapSize):O[X]=ve?f.image[X].image:f.image[X],O[X]=Ue(f,O[X]);let Oe=O[0],Pe=l(Oe)||o,xe=s.convert(f.format,f.colorSpace),ce=s.convert(f.type),ne=I(f.internalFormat,xe,ce,f.colorSpace),ye=o&&f.isVideoTexture!==!0,Ne=H.__version===void 0||V===!0,$e=B(f,Oe,Pe);be(i.TEXTURE_CUBE_MAP,f,Pe);let Ce;if(fe){ye&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ne,Oe.width,Oe.height);for(let X=0;X<6;X++){Ce=O[X].mipmaps;for(let A=0;A<Ce.length;A++){let Z=Ce[A];f.format!==At?xe!==null&&(ye?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A,ne,Z.width,Z.height,0,Z.data)):ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A,0,0,Z.width,Z.height,xe,ce,Z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A,ne,Z.width,Z.height,0,xe,ce,Z.data)}}}else{Ce=f.mipmaps,ye&&Ne&&(Ce.length>0&&$e++,t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ne,O[0].width,O[0].height));for(let X=0;X<6;X++)if(ve){ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,O[X].width,O[X].height,xe,ce,O[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,O[X].width,O[X].height,0,xe,ce,O[X].data);for(let A=0;A<Ce.length;A++){let Q=Ce[A].image[X].image;ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A+1,0,0,Q.width,Q.height,xe,ce,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A+1,ne,Q.width,Q.height,0,xe,ce,Q.data)}}else{ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,xe,ce,O[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,xe,ce,O[X]);for(let A=0;A<Ce.length;A++){let Z=Ce[A];ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A+1,0,0,xe,ce,Z.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,A+1,ne,xe,ce,Z.image[X])}}}L(f,Pe)&&y(i.TEXTURE_CUBE_MAP),H.__version=G.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function He(_,f,R,V,G,H){let ae=s.convert(R.format,R.colorSpace),j=s.convert(R.type),ie=I(R.internalFormat,ae,j,R.colorSpace);if(!n.get(f).__hasExternalTextures){let ve=Math.max(1,f.width>>H),O=Math.max(1,f.height>>H);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,H,ie,ve,O,f.depth,0,ae,j,null):t.texImage2D(G,H,ie,ve,O,0,ae,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),le(f)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,G,n.get(R).__webglTexture,0,Te(f)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,G,n.get(R).__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(_,f,R){if(i.bindRenderbuffer(i.RENDERBUFFER,_),f.depthBuffer&&!f.stencilBuffer){let V=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(R||le(f)){let G=f.depthTexture;G&&G.isDepthTexture&&(G.type===Gt?V=i.DEPTH_COMPONENT32F:G.type===Ot&&(V=i.DEPTH_COMPONENT24));let H=Te(f);le(f)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,V,f.width,f.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,H,V,f.width,f.height)}else i.renderbufferStorage(i.RENDERBUFFER,V,f.width,f.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,_)}else if(f.depthBuffer&&f.stencilBuffer){let V=Te(f);R&&le(f)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,i.DEPTH24_STENCIL8,f.width,f.height):le(f)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,i.DEPTH24_STENCIL8,f.width,f.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,f.width,f.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,_)}else{let V=f.isWebGLMultipleRenderTargets===!0?f.texture:[f.texture];for(let G=0;G<V.length;G++){let H=V[G],ae=s.convert(H.format,H.colorSpace),j=s.convert(H.type),ie=I(H.internalFormat,ae,j,H.colorSpace),fe=Te(f);R&&le(f)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ie,f.width,f.height):le(f)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,ie,f.width,f.height):i.renderbufferStorage(i.RENDERBUFFER,ie,f.width,f.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(_,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(f.depthTexture).__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),W(f.depthTexture,0);let V=n.get(f.depthTexture).__webglTexture,G=Te(f);if(f.depthTexture.format===Zt)le(f)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(f.depthTexture.format===ri)le(f)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ye(_){let f=n.get(_),R=_.isWebGLCubeRenderTarget===!0;if(_.depthTexture&&!f.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Ie(f.__webglFramebuffer,_)}else if(R){f.__webglDepthbuffer=[];for(let V=0;V<6;V++)t.bindFramebuffer(i.FRAMEBUFFER,f.__webglFramebuffer[V]),f.__webglDepthbuffer[V]=i.createRenderbuffer(),Ze(f.__webglDepthbuffer[V],_,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer=i.createRenderbuffer(),Ze(f.__webglDepthbuffer,_,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(_,f,R){let V=n.get(_);f!==void 0&&He(V.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Ye(_)}function F(_){let f=_.texture,R=n.get(_),V=n.get(f);_.addEventListener("dispose",ee),_.isWebGLMultipleRenderTargets!==!0&&(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=f.version,c.memory.textures++);let G=_.isWebGLCubeRenderTarget===!0,H=_.isWebGLMultipleRenderTargets===!0,ae=l(_)||o;if(G){R.__webglFramebuffer=[];for(let j=0;j<6;j++)if(o&&f.mipmaps&&f.mipmaps.length>0){R.__webglFramebuffer[j]=[];for(let ie=0;ie<f.mipmaps.length;ie++)R.__webglFramebuffer[j][ie]=i.createFramebuffer()}else R.__webglFramebuffer[j]=i.createFramebuffer()}else{if(o&&f.mipmaps&&f.mipmaps.length>0){R.__webglFramebuffer=[];for(let j=0;j<f.mipmaps.length;j++)R.__webglFramebuffer[j]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(H&&r.drawBuffers){let j=_.texture;for(let ie=0,fe=j.length;ie<fe;ie++){let ve=n.get(j[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),c.memory.textures++)}}if(o&&_.samples>0&&le(_)===!1){let j=H?f:[f];R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){let fe=j[ie];R.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[ie]);let ve=s.convert(fe.format,fe.colorSpace),O=s.convert(fe.type),Oe=I(fe.internalFormat,ve,O,fe.colorSpace,_.isXRRenderTarget===!0),Pe=Te(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Oe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,R.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(R.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),be(i.TEXTURE_CUBE_MAP,f,ae);for(let j=0;j<6;j++)if(o&&f.mipmaps&&f.mipmaps.length>0)for(let ie=0;ie<f.mipmaps.length;ie++)He(R.__webglFramebuffer[j][ie],_,f,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else He(R.__webglFramebuffer[j],_,f,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);L(f,ae)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){let j=_.texture;for(let ie=0,fe=j.length;ie<fe;ie++){let ve=j[ie],O=n.get(ve);t.bindTexture(i.TEXTURE_2D,O.__webglTexture),be(i.TEXTURE_2D,ve,ae),He(R.__webglFramebuffer,_,ve,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,0),L(ve,ae)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&o&&(j=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,V.__webglTexture),be(j,f,ae),o&&f.mipmaps&&f.mipmaps.length>0)for(let ie=0;ie<f.mipmaps.length;ie++)He(R.__webglFramebuffer[ie],_,f,i.COLOR_ATTACHMENT0,j,ie);else He(R.__webglFramebuffer,_,f,i.COLOR_ATTACHMENT0,j,0);L(f,ae)&&y(j),t.unbindTexture()}_.depthBuffer&&Ye(_)}function Bt(_){let f=l(_)||o,R=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let V=0,G=R.length;V<G;V++){let H=R[V];if(L(H,f)){let ae=_.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,j=n.get(H).__webglTexture;t.bindTexture(ae,j),y(ae),t.unbindTexture()}}}function Ee(_){if(o&&_.samples>0&&le(_)===!1){let f=_.isWebGLMultipleRenderTargets?_.texture:[_.texture],R=_.width,V=_.height,G=i.COLOR_BUFFER_BIT,H=[],ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(_),ie=_.isWebGLMultipleRenderTargets===!0;if(ie)for(let fe=0;fe<f.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let fe=0;fe<f.length;fe++){H.push(i.COLOR_ATTACHMENT0+fe),_.depthBuffer&&H.push(ae);let ve=j.__ignoreDepthValues!==void 0?j.__ignoreDepthValues:!1;if(ve===!1&&(_.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),ie&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[fe]),ve===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ae]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ae])),ie){let O=n.get(f[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,R,V,0,0,R,V,G,i.NEAREST),u&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let fe=0;fe<f.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,j.__webglColorRenderbuffer[fe]);let ve=n.get(f[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}}function Te(_){return Math.min(r.maxSamples,_.samples)}function le(_){let f=n.get(_);return o&&_.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function ot(_){let f=c.render.frame;p.get(_)!==f&&(p.set(_,f),_.update())}function Ue(_,f){let R=_.colorSpace,V=_.format,G=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||_.format===sn||R!==Et&&R!==dt&&Be.getTransfer(R)===Ve&&o===!1&&(e.has("EXT_sRGB")===!0&&V===At?(_.format=sn,_.minFilter=Tt,_.generateMipmaps=!1):f=Zn.sRGBToLinear(f)),f}this.allocateTextureUnit=v,this.resetTextureUnits=oe,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=He,this.useMultisampledRTT=le}function wl(i,e,t){let n=t.isWebGL2;function r(s,c=dt){let o,h=Be.getTransfer(c);if(s===Wt)return i.UNSIGNED_BYTE;if(s===An)return i.UNSIGNED_SHORT_4_4_4_4;if(s===vn)return i.UNSIGNED_SHORT_5_5_5_1;if(s===So)return i.BYTE;if(s===To)return i.SHORT;if(s===Ai)return i.UNSIGNED_SHORT;if(s===Tn)return i.INT;if(s===Ot)return i.UNSIGNED_INT;if(s===Gt)return i.FLOAT;if(s===Kt)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Ao)return i.ALPHA;if(s===At)return i.RGBA;if(s===vo)return i.LUMINANCE;if(s===yo)return i.LUMINANCE_ALPHA;if(s===Zt)return i.DEPTH_COMPONENT;if(s===ri)return i.DEPTH_STENCIL;if(s===sn)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Ro)return i.RED;if(s===yn)return i.RED_INTEGER;if(s===bo)return i.RG;if(s===Rn)return i.RG_INTEGER;if(s===bn)return i.RGBA_INTEGER;if(s===wn||s===Cn||s===Ln||s===Pn)if(h===Ve)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===wn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Cn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ln)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===wn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Cn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ln)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Or||s===Gr||s===zr||s===Vr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Or)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Gr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Vr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Fn)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Hr||s===Wr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Hr)return h===Ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Wr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===kr||s===Xr||s===qr||s===Yr||s===Kr||s===Zr||s===Qr||s===$r||s===jr||s===Jr||s===es||s===ts||s===is||s===ns)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===kr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Xr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===qr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Yr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Zr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Qr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===$r)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===jr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Jr)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===es)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ts)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===is)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ns)return h===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Un||s===rs||s===ss)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Un)return h===Ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===rs)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ss)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===wo||s===os||s===as||s===cs)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Un)return o.COMPRESSED_RED_RGTC1_EXT;if(s===os)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===as)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cs)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===kt?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var rr=class{constructor(){ti(this,"enabled",!1);ti(this,"isPresenting",!1)}addEventListener(){}removeEventListener(){}setAnimationLoop(){}dispose(){}getEnvironmentBlendMode(){}};function Cl(i,e){function t(l,a){l.matrixAutoUpdate===!0&&l.updateMatrix(),a.value.copy(l.matrix)}function n(l,a){a.color.getRGB(l.fogColor.value,Xn(i)),a.isFog?(l.fogNear.value=a.near,l.fogFar.value=a.far):a.isFogExp2&&(l.fogDensity.value=a.density)}function r(l,a,L,y,I){a.isMeshBasicMaterial||a.isMeshLambertMaterial?s(l,a):a.isMeshToonMaterial?(s(l,a),d(l,a)):a.isMeshPhongMaterial?(s(l,a),p(l,a)):a.isMeshStandardMaterial?(s(l,a),m(l,a),a.isMeshPhysicalMaterial&&x(l,a,I)):a.isMeshMatcapMaterial?(s(l,a),S(l,a)):a.isMeshDepthMaterial?s(l,a):a.isMeshDistanceMaterial?(s(l,a),M(l,a)):a.isMeshNormalMaterial?s(l,a):a.isLineBasicMaterial?(c(l,a),a.isLineDashedMaterial&&o(l,a)):a.isPointsMaterial?h(l,a,L,y):a.isSpriteMaterial?u(l,a):a.isShadowMaterial?(l.color.value.copy(a.color),l.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function s(l,a){l.opacity.value=a.opacity,a.color&&l.diffuse.value.copy(a.color),a.emissive&&l.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(l.map.value=a.map,t(a.map,l.mapTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.bumpMap&&(l.bumpMap.value=a.bumpMap,t(a.bumpMap,l.bumpMapTransform),l.bumpScale.value=a.bumpScale,a.side===pt&&(l.bumpScale.value*=-1)),a.normalMap&&(l.normalMap.value=a.normalMap,t(a.normalMap,l.normalMapTransform),l.normalScale.value.copy(a.normalScale),a.side===pt&&l.normalScale.value.negate()),a.displacementMap&&(l.displacementMap.value=a.displacementMap,t(a.displacementMap,l.displacementMapTransform),l.displacementScale.value=a.displacementScale,l.displacementBias.value=a.displacementBias),a.emissiveMap&&(l.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,l.emissiveMapTransform)),a.specularMap&&(l.specularMap.value=a.specularMap,t(a.specularMap,l.specularMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest);let L=e.get(a).envMap;if(L&&(l.envMap.value=L,l.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=a.reflectivity,l.ior.value=a.ior,l.refractionRatio.value=a.refractionRatio),a.lightMap){l.lightMap.value=a.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;l.lightMapIntensity.value=a.lightMapIntensity*y,t(a.lightMap,l.lightMapTransform)}a.aoMap&&(l.aoMap.value=a.aoMap,l.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,l.aoMapTransform))}function c(l,a){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,a.map&&(l.map.value=a.map,t(a.map,l.mapTransform))}function o(l,a){l.dashSize.value=a.dashSize,l.totalSize.value=a.dashSize+a.gapSize,l.scale.value=a.scale}function h(l,a,L,y){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,l.size.value=a.size*L,l.scale.value=y*.5,a.map&&(l.map.value=a.map,t(a.map,l.uvTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest)}function u(l,a){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,l.rotation.value=a.rotation,a.map&&(l.map.value=a.map,t(a.map,l.mapTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest)}function p(l,a){l.specular.value.copy(a.specular),l.shininess.value=Math.max(a.shininess,1e-4)}function d(l,a){a.gradientMap&&(l.gradientMap.value=a.gradientMap)}function m(l,a){l.metalness.value=a.metalness,a.metalnessMap&&(l.metalnessMap.value=a.metalnessMap,t(a.metalnessMap,l.metalnessMapTransform)),l.roughness.value=a.roughness,a.roughnessMap&&(l.roughnessMap.value=a.roughnessMap,t(a.roughnessMap,l.roughnessMapTransform)),e.get(a).envMap&&(l.envMapIntensity.value=a.envMapIntensity)}function x(l,a,L){l.ior.value=a.ior,a.sheen>0&&(l.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),l.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(l.sheenColorMap.value=a.sheenColorMap,t(a.sheenColorMap,l.sheenColorMapTransform)),a.sheenRoughnessMap&&(l.sheenRoughnessMap.value=a.sheenRoughnessMap,t(a.sheenRoughnessMap,l.sheenRoughnessMapTransform))),a.clearcoat>0&&(l.clearcoat.value=a.clearcoat,l.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(l.clearcoatMap.value=a.clearcoatMap,t(a.clearcoatMap,l.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,t(a.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(l.clearcoatNormalMap.value=a.clearcoatNormalMap,t(a.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===pt&&l.clearcoatNormalScale.value.negate())),a.iridescence>0&&(l.iridescence.value=a.iridescence,l.iridescenceIOR.value=a.iridescenceIOR,l.iridescenceThicknessMinimum.value=a.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=a.iridescenceThicknessRange[1],a.iridescenceMap&&(l.iridescenceMap.value=a.iridescenceMap,t(a.iridescenceMap,l.iridescenceMapTransform)),a.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=a.iridescenceThicknessMap,t(a.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),a.transmission>0&&(l.transmission.value=a.transmission,l.transmissionSamplerMap.value=L.texture,l.transmissionSamplerSize.value.set(L.width,L.height),a.transmissionMap&&(l.transmissionMap.value=a.transmissionMap,t(a.transmissionMap,l.transmissionMapTransform)),l.thickness.value=a.thickness,a.thicknessMap&&(l.thicknessMap.value=a.thicknessMap,t(a.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=a.attenuationDistance,l.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(l.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(l.anisotropyMap.value=a.anisotropyMap,t(a.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=a.specularIntensity,l.specularColor.value.copy(a.specularColor),a.specularColorMap&&(l.specularColorMap.value=a.specularColorMap,t(a.specularColorMap,l.specularColorMapTransform)),a.specularIntensityMap&&(l.specularIntensityMap.value=a.specularIntensityMap,t(a.specularIntensityMap,l.specularIntensityMapTransform))}function S(l,a){a.matcap&&(l.matcap.value=a.matcap)}function M(l,a){let L=e.get(a).light;l.referencePosition.value.setFromMatrixPosition(L.matrixWorld),l.nearDistance.value=L.shadow.camera.near,l.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ll(){return{update(){},bind(){},dispose(){}}}var sr=class{constructor(e={}){let{canvas:t=ia(),context:n=null,depth:r=!0,stencil:s=!0,alpha:c=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=c;let x=new Uint32Array(4),S=new Int32Array(4),M=null,l=null,a=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this._useLegacyLights=!1,this.toneMapping=Ft,this.toneMappingExposure=1;let y=this,I=!1,B=0,z=0,P=null,ee=-1,E=null,T=new Ke,q=new Ke,$=null,oe=new pe(0),v=0,N=t.width,W=t.height,Y=1,J=null,k=null,K=new Ke(0,0,N,W),te=new Ke(0,0,N,W),se=!1,be=new Ci,we=!1,Fe=!1,Ge=null,He=new qe,Ze=new Ae,Ie=new C,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ze(){return P===null?Y:1}let F=n;function Bt(g,w){for(let U=0;U<g.length;U++){let D=g[U],b=t.getContext(D,w);if(b!==null)return b}return null}try{let g={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"160"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",A,!1),t.addEventListener("webglcontextcreationerror",Z,!1),F===null){let w=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&w.shift(),F=Bt(w,g),F===null)throw Bt(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext,F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(g){throw g}let Ee,Te,le,ot,Ue,_,f,R,V,G,H,ae,j,ie,fe,ve,O,Oe,Pe,xe,ce,ne,ye,Ne;function $e(){Ee=new ea(F),Te=new Qo(F,Ee,e),Ee.init(Te),ne=new wl(F,Ee,Te),le=new Rl(F,Ee,Te),ot=new sa(F),Ue=new El,_=new bl(F,Ee,le,Ue,Te,ne,ot),f=new jo(y),R=new Jo(y),V=new ko(F,Te),ye=new Ko(F,Ee,V,Te),G=new na(F,V,ot,ye),H=new aa(F,G,V,ot),Pe=new oa(F,Te,_),ve=new $o(Ue),ae=new gl(y,f,R,Ee,Te,ye,ve),j=new Cl(y,Ue),ie=new Tl,fe=new yl(Ee,Te),Oe=new Yo(y,f,R,le,H,m,h),O=new nr(y,H,Te),Ne=new Ll(F,ot,Te,le),xe=new Zo(F,Ee,ot,Te),ce=new ra(F,Ee,ot,Te),ot.programs=ae.programs,y.capabilities=Te,y.extensions=Ee,y.properties=Ue,y.renderLists=ie,y.shadowMap=O,y.state=le,y.info=ot}$e();let Ce=new rr(y,F);this.xr=Ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.setPixelRatio=function(g){g!==void 0&&(Y=g,this.setSize(N,W,!1))},this.setSize=function(g,w,U=!0){Ce.isPresenting||(N=g,W=w,t.width=Math.floor(g*Y),t.height=Math.floor(w*Y),U===!0&&(t.style.width=g+"px",t.style.height=w+"px"),this.setViewport(0,0,g,w))},this.getDrawingBufferSize=function(g){return g.set(N*Y,W*Y).floor()},this.setViewport=function(g,w,U,D){g.isVector4?K.set(g.x,g.y,g.z,g.w):K.set(g,w,U,D),le.viewport(T.copy(K).multiplyScalar(Y).floor())},this.setScissorTest=function(g){le.setScissorTest(se=g)},this.getClearColor=function(g){return g.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(g=!0,w=!0,U=!0){let D=0;if(g){let b=!1;if(P!==null){let re=P.texture.format;b=re===bn||re===Rn||re===yn}if(b){let re=P.texture.type,he=re===Wt||re===Ot||re===Ai||re===kt||re===An||re===vn,me=Oe.getClearColor(),_e=Oe.getClearAlpha(),Re=me.r,Me=me.g,Se=me.b;he?(x[0]=Re,x[1]=Me,x[2]=Se,x[3]=_e,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=Re,S[1]=Me,S[2]=Se,S[3]=_e,F.clearBufferiv(F.COLOR,0,S))}else D|=F.COLOR_BUFFER_BIT}w&&(D|=F.DEPTH_BUFFER_BIT),U&&(D|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",A,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),ie.dispose(),fe.dispose(),Ue.dispose(),f.dispose(),R.dispose(),H.dispose(),ye.dispose(),Ne.dispose(),ae.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",xt),Ce.removeEventListener("sessionend",Xe),Ge&&(Ge.dispose(),Ge=null),gt.stop()};function X(g){g.preventDefault(),I=!0}function A(){I=!1;let g=ot.autoReset,w=O.enabled,U=O.autoUpdate,D=O.needsUpdate,b=O.type;$e(),ot.autoReset=g,O.enabled=w,O.autoUpdate=U,O.needsUpdate=D,O.type=b}function Z(g){}function Q(g){let w=g.target;w.removeEventListener("dispose",Q),de(w)}function de(g){ue(g),Ue.remove(g)}function ue(g){let w=Ue.get(g).programs;w!==void 0&&(w.forEach(function(U){ae.releaseProgram(U)}),g.isShaderMaterial&&ae.releaseShaderCache(g))}this.renderBufferDirect=function(g,w,U,D,b,re){w===null&&(w=Ye);let he=b.isMesh&&b.matrixWorld.determinant()<0,me=ql(g,w,U,D,b);le.setMaterial(D,he);let _e=U.index,Re=1;if(D.wireframe===!0){if(_e=G.getWireframeAttribute(U),_e===void 0)return;Re=2}let Me=U.drawRange,Se=U.attributes.position,et=Me.start*Re,yt=(Me.start+Me.count)*Re;re!==null&&(et=Math.max(et,re.start*Re),yt=Math.min(yt,(re.start+re.count)*Re)),_e!==null?(et=Math.max(et,0),yt=Math.min(yt,_e.count)):Se!=null&&(et=Math.max(et,0),yt=Math.min(yt,Se.count));let ct=yt-et;if(ct<0||ct===1/0)return;ye.setup(b,D,me,U,_e);let Yt,Qe=xe;if(_e!==null&&(Yt=V.get(_e),Qe=ce,Qe.setIndex(Yt)),b.isMesh)D.wireframe===!0?(le.setLineWidth(D.wireframeLinewidth*ze()),Qe.setMode(F.LINES)):Qe.setMode(F.TRIANGLES);else if(b.isLine){let Le=D.linewidth;Le===void 0&&(Le=1),le.setLineWidth(Le*ze()),b.isLineSegments?Qe.setMode(F.LINES):b.isLineLoop?Qe.setMode(F.LINE_LOOP):Qe.setMode(F.LINE_STRIP)}else b.isPoints?Qe.setMode(F.POINTS):b.isSprite&&Qe.setMode(F.TRIANGLES);if(b.isBatchedMesh)Qe.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)Qe.renderInstances(et,ct,b.count);else if(U.isInstancedBufferGeometry){let Le=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,br=Math.min(U.instanceCount,Le);Qe.renderInstances(et,ct,br)}else Qe.render(et,ct)};function We(g,w,U){g.transparent===!0&&g.side===Pt&&g.forceSinglePass===!1?(g.side=pt,g.needsUpdate=!0,dn(g,w,U),g.side=tn,g.needsUpdate=!0,dn(g,w,U),g.side=Pt):dn(g,w,U)}this.compile=function(g,w,U=null){U===null&&(U=g),l=fe.get(U),l.init(),L.push(l),U.traverseVisible(function(b){b.isLight&&b.layers.test(w.layers)&&(l.pushLight(b),b.castShadow&&l.pushShadow(b))}),g!==U&&g.traverseVisible(function(b){b.isLight&&b.layers.test(w.layers)&&(l.pushLight(b),b.castShadow&&l.pushShadow(b))}),l.setupLights(y._useLegacyLights);let D=new Set;return g.traverse(function(b){let re=b.material;if(re)if(Array.isArray(re))for(let he=0;he<re.length;he++){let me=re[he];We(me,U,b),D.add(me)}else We(re,U,b),D.add(re)}),L.pop(),l=null,D};let ke=null;function at(g){ke&&ke(g)}function xt(){gt.stop()}function Xe(){gt.start()}let gt=new Wo;gt.setAnimationLoop(at),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(g){ke=g,Ce.setAnimationLoop(g),g===null?gt.stop():gt.start()},Ce.addEventListener("sessionstart",xt),Ce.addEventListener("sessionend",Xe),this.render=function(g,w){if(w!==void 0&&w.isCamera!==!0||I===!0)return;g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(w),w=Ce.getCamera()),g.isScene===!0&&g.onBeforeRender(y,g,w,P),l=fe.get(g,L.length),l.init(),L.push(l),He.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),be.setFromProjectionMatrix(He),Fe=this.localClippingEnabled,we=ve.init(this.clippingPlanes,Fe),M=ie.get(g,a.length),M.init(),a.push(M),Ht(g,w,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(J,k),this.info.render.frame++,we===!0&&ve.beginShadows();let U=l.state.shadowsArray;if(O.render(U,g,w),we===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),Oe.render(M,g),l.setupLights(y._useLegacyLights),w.isArrayCamera){let D=w.cameras;for(let b=0,re=D.length;b<re;b++){let he=D[b];Cs(M,g,he,he.viewport)}}else Cs(M,g,w);P!==null&&(_.updateMultisampleRenderTarget(P),_.updateRenderTargetMipmap(P)),g.isScene===!0&&g.onAfterRender(y,g,w),ye.resetDefaultState(),ee=-1,E=null,L.pop(),L.length>0?l=L[L.length-1]:l=null,a.pop(),a.length>0?M=a[a.length-1]:M=null};function Ht(g,w,U,D){if(g.visible===!1)return;if(g.layers.test(w.layers)){if(g.isGroup)U=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(w);else if(g.isLight)l.pushLight(g),g.castShadow&&l.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||be.intersectsSprite(g)){D&&Ie.setFromMatrixPosition(g.matrixWorld).applyMatrix4(He);let he=H.update(g),me=g.material;me.visible&&M.push(g,he,me,U,Ie.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||be.intersectsObject(g))){let he=H.update(g),me=g.material;if(D&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Ie.copy(g.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ie.copy(he.boundingSphere.center)),Ie.applyMatrix4(g.matrixWorld).applyMatrix4(He)),Array.isArray(me)){let _e=he.groups;for(let Re=0,Me=_e.length;Re<Me;Re++){let Se=_e[Re],et=me[Se.materialIndex];et&&et.visible&&M.push(g,he,et,U,Ie.z,Se)}}else me.visible&&M.push(g,he,me,U,Ie.z,null)}}let re=g.children;for(let he=0,me=re.length;he<me;he++)Ht(re[he],w,U,D)}function Cs(g,w,U,D){let b=g.opaque,re=g.transmissive,he=g.transparent;l.setupLightsView(U),we===!0&&ve.setGlobalState(y.clippingPlanes,U),re.length>0&&Xl(b,re,w,U),D&&le.viewport(T.copy(D)),b.length>0&&pn(b,w,U),re.length>0&&pn(re,w,U),he.length>0&&pn(he,w,U),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Xl(g,w,U,D){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;let re=Te.isWebGL2;Ge===null&&(Ge=new Vi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")?Kt:Wt,minFilter:mi,samples:re?4:0})),y.getDrawingBufferSize(Ze),re?Ge.setSize(Ze.x,Ze.y):Ge.setSize(an(Ze.x),an(Ze.y));let he=y.getRenderTarget();y.setRenderTarget(Ge),y.getClearColor(oe),v=y.getClearAlpha(),v<1&&y.setClearColor(16777215,.5),y.clear();let me=y.toneMapping;y.toneMapping=Ft,pn(g,U,D),_.updateMultisampleRenderTarget(Ge),_.updateRenderTargetMipmap(Ge);let _e=!1;for(let Re=0,Me=w.length;Re<Me;Re++){let Se=w[Re],et=Se.object,yt=Se.geometry,ct=Se.material,Yt=Se.group;if(ct.side===Pt&&et.layers.test(D.layers)){let Qe=ct.side;ct.side=pt,ct.needsUpdate=!0,Ls(et,U,D,yt,ct,Yt),ct.side=Qe,ct.needsUpdate=!0,_e=!0}}_e===!0&&(_.updateMultisampleRenderTarget(Ge),_.updateRenderTargetMipmap(Ge)),y.setRenderTarget(he),y.setClearColor(oe,v),y.toneMapping=me}function pn(g,w,U){let D=w.isScene===!0?w.overrideMaterial:null;for(let b=0,re=g.length;b<re;b++){let he=g[b],me=he.object,_e=he.geometry,Re=D===null?he.material:D,Me=he.group;me.layers.test(U.layers)&&Ls(me,w,U,_e,Re,Me)}}function Ls(g,w,U,D,b,re){g.onBeforeRender(y,w,U,D,b,re),g.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),b.onBeforeRender(y,w,U,D,g,re),b.transparent===!0&&b.side===Pt&&b.forceSinglePass===!1?(b.side=pt,b.needsUpdate=!0,y.renderBufferDirect(U,w,D,b,g,re),b.side=tn,b.needsUpdate=!0,y.renderBufferDirect(U,w,D,b,g,re),b.side=Pt):y.renderBufferDirect(U,w,D,b,g,re),g.onAfterRender(y,w,U,D,b,re)}function dn(g,w,U){w.isScene!==!0&&(w=Ye);let D=Ue.get(g),b=l.state.lights,re=l.state.shadowsArray,he=b.state.version,me=ae.getParameters(g,b.state,re,w,U),_e=ae.getProgramCacheKey(me),Re=D.programs;D.environment=g.isMeshStandardMaterial?w.environment:null,D.fog=w.fog,D.envMap=(g.isMeshStandardMaterial?R:f).get(g.envMap||D.environment),Re===void 0&&(g.addEventListener("dispose",Q),Re=new Map,D.programs=Re);let Me=Re.get(_e);if(Me!==void 0){if(D.currentProgram===Me&&D.lightsStateVersion===he)return Fs(g,me),Me}else me.uniforms=ae.getUniforms(g),g.onBuild(U,me,y),g.onBeforeCompile(me,y),Me=ae.acquireProgram(me,_e),Re.set(_e,Me),D.uniforms=me.uniforms;let Se=D.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Se.clippingPlanes=ve.uniform),Fs(g,me),D.needsLights=Kl(g),D.lightsStateVersion=he,D.needsLights&&(Se.ambientLightColor.value=b.state.ambient,Se.lightProbe.value=b.state.probe,Se.directionalLights.value=b.state.directional,Se.directionalLightShadows.value=b.state.directionalShadow,Se.spotLights.value=b.state.spot,Se.spotLightShadows.value=b.state.spotShadow,Se.rectAreaLights.value=b.state.rectArea,Se.ltc_1.value=b.state.rectAreaLTC1,Se.ltc_2.value=b.state.rectAreaLTC2,Se.pointLights.value=b.state.point,Se.pointLightShadows.value=b.state.pointShadow,Se.hemisphereLights.value=b.state.hemi,Se.directionalShadowMap.value=b.state.directionalShadowMap,Se.directionalShadowMatrix.value=b.state.directionalShadowMatrix,Se.spotShadowMap.value=b.state.spotShadowMap,Se.spotLightMatrix.value=b.state.spotLightMatrix,Se.spotLightMap.value=b.state.spotLightMap,Se.pointShadowMap.value=b.state.pointShadowMap,Se.pointShadowMatrix.value=b.state.pointShadowMatrix),D.currentProgram=Me,D.uniformsList=null,Me}function Ps(g){if(g.uniformsList===null){let w=g.currentProgram.getUniforms();g.uniformsList=ci.seqWithValue(w.seq,g.uniforms)}return g.uniformsList}function Fs(g,w){let U=Ue.get(g);U.outputColorSpace=w.outputColorSpace,U.batching=w.batching,U.instancing=w.instancing,U.instancingColor=w.instancingColor,U.skinning=w.skinning,U.morphTargets=w.morphTargets,U.morphNormals=w.morphNormals,U.morphColors=w.morphColors,U.morphTargetsCount=w.morphTargetsCount,U.numClippingPlanes=w.numClippingPlanes,U.numIntersection=w.numClipIntersection,U.vertexAlphas=w.vertexAlphas,U.vertexTangents=w.vertexTangents,U.toneMapping=w.toneMapping}function ql(g,w,U,D,b){w.isScene!==!0&&(w=Ye),_.resetTextureUnits();let re=w.fog,he=D.isMeshStandardMaterial?w.environment:null,me=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Et,_e=(D.isMeshStandardMaterial?R:f).get(D.envMap||he),Re=D.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Me=!!U.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Se=!!U.morphAttributes.position,et=!!U.morphAttributes.normal,yt=!!U.morphAttributes.color,ct=Ft;D.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ct=y.toneMapping);let Yt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Qe=Yt!==void 0?Yt.length:0,Le=Ue.get(D),br=l.state.lights;if(we===!0&&(Fe===!0||g!==E)){let Lt=g===E&&D.id===ee;ve.setState(D,g,Lt)}let je=!1;D.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==br.state.version||Le.outputColorSpace!==me||b.isBatchedMesh&&Le.batching===!1||!b.isBatchedMesh&&Le.batching===!0||b.isInstancedMesh&&Le.instancing===!1||!b.isInstancedMesh&&Le.instancing===!0||b.isSkinnedMesh&&Le.skinning===!1||!b.isSkinnedMesh&&Le.skinning===!0||b.isInstancedMesh&&Le.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&Le.instancingColor===!1&&b.instanceColor!==null||Le.envMap!==_e||D.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ve.numPlanes||Le.numIntersection!==ve.numIntersection)||Le.vertexAlphas!==Re||Le.vertexTangents!==Me||Le.morphTargets!==Se||Le.morphNormals!==et||Le.morphColors!==yt||Le.toneMapping!==ct||Te.isWebGL2===!0&&Le.morphTargetsCount!==Qe)&&(je=!0):(je=!0,Le.__version=D.version);let pi=Le.currentProgram;je===!0&&(pi=dn(D,w,b));let Us=!1,en=!1,wr=!1,ft=pi.getUniforms(),di=Le.uniforms;if(le.useProgram(pi.program)&&(Us=!0,en=!0,wr=!0),D.id!==ee&&(ee=D.id,en=!0),Us||E!==g){ft.setValue(F,"projectionMatrix",g.projectionMatrix),ft.setValue(F,"viewMatrix",g.matrixWorldInverse);let Lt=ft.map.cameraPosition;Lt!==void 0&&Lt.setValue(F,Ie.setFromMatrixPosition(g.matrixWorld)),Te.logarithmicDepthBuffer&&ft.setValue(F,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&ft.setValue(F,"isOrthographic",g.isOrthographicCamera===!0),E!==g&&(E=g,en=!0,wr=!0)}if(b.isSkinnedMesh){ft.setOptional(F,b,"bindMatrix"),ft.setOptional(F,b,"bindMatrixInverse");let Lt=b.skeleton;Lt&&Te.floatVertexTextures&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(F,"boneTexture",Lt.boneTexture,_))}b.isBatchedMesh&&(ft.setOptional(F,b,"batchingTexture"),ft.setValue(F,"batchingTexture",b._matricesTexture,_));let Cr=U.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0&&Te.isWebGL2===!0)&&Pe.update(b,U,pi),(en||Le.receiveShadow!==b.receiveShadow)&&(Le.receiveShadow=b.receiveShadow,ft.setValue(F,"receiveShadow",b.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(di.envMap.value=_e,di.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),en&&(ft.setValue(F,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&Yl(di,wr),re&&D.fog===!0&&j.refreshFogUniforms(di,re),j.refreshMaterialUniforms(di,D,Y,W,Ge),ci.upload(F,Ps(Le),di,_)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(ci.upload(F,Ps(Le),di,_),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&ft.setValue(F,"center",b.center),ft.setValue(F,"modelViewMatrix",b.modelViewMatrix),ft.setValue(F,"normalMatrix",b.normalMatrix),ft.setValue(F,"modelMatrix",b.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){let Lt=D.uniformsGroups;for(let Lr=0,Zl=Lt.length;Lr<Zl;Lr++)if(Te.isWebGL2){let Ds=Lt[Lr];Ne.update(Ds,pi),Ne.bind(Ds,pi)}}return pi}function Yl(g,w){g.ambientLightColor.needsUpdate=w,g.lightProbe.needsUpdate=w,g.directionalLights.needsUpdate=w,g.directionalLightShadows.needsUpdate=w,g.pointLights.needsUpdate=w,g.pointLightShadows.needsUpdate=w,g.spotLights.needsUpdate=w,g.spotLightShadows.needsUpdate=w,g.rectAreaLights.needsUpdate=w,g.hemisphereLights.needsUpdate=w}function Kl(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return P},this.setRenderTarget=function(g,w=0,U=0){P=g,B=w,z=U;let D=!0,b=null,re=!1,he=!1;if(g){let _e=Ue.get(g);_e.__useDefaultFramebuffer!==void 0?(le.bindFramebuffer(F.FRAMEBUFFER,null),D=!1):_e.__webglFramebuffer===void 0?_.setupRenderTarget(g):_e.__hasExternalTextures&&_.rebindTextures(g,Ue.get(g.texture).__webglTexture,Ue.get(g.depthTexture).__webglTexture);let Re=g.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(he=!0);let Me=Ue.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Me[w])?b=Me[w][U]:b=Me[w],re=!0):Te.isWebGL2&&g.samples>0&&_.useMultisampledRTT(g)===!1?b=Ue.get(g).__webglMultisampledFramebuffer:Array.isArray(Me)?b=Me[U]:b=Me,T.copy(g.viewport),q.copy(g.scissor),$=g.scissorTest}else T.copy(K).multiplyScalar(Y).floor(),q.copy(te).multiplyScalar(Y).floor(),$=se;if(le.bindFramebuffer(F.FRAMEBUFFER,b)&&Te.drawBuffers&&D&&le.drawBuffers(g,b),le.viewport(T),le.scissor(q),le.setScissorTest($),re){let _e=Ue.get(g.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+w,_e.__webglTexture,U)}else if(he){let _e=Ue.get(g.texture),Re=w||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,U||0,Re)}ee=-1},this.readRenderTargetPixels=function(g,w,U,D,b,re,he){if(!(g&&g.isWebGLRenderTarget))return;let me=Ue.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&he!==void 0&&(me=me[he]),me){le.bindFramebuffer(F.FRAMEBUFFER,me);try{let _e=g.texture,Re=_e.format,Me=_e.type;if(Re!==At&&ne.convert(Re)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT))return;let Se=Me===Kt&&(Ee.has("EXT_color_buffer_half_float")||Te.isWebGL2&&Ee.has("EXT_color_buffer_float"));if(Me!==Wt&&ne.convert(Me)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Me===Gt&&(Te.isWebGL2||Ee.has("OES_texture_float")||Ee.has("WEBGL_color_buffer_float")))&&!Se)return;w>=0&&w<=g.width-D&&U>=0&&U<=g.height-b&&F.readPixels(w,U,D,b,ne.convert(Re),ne.convert(Me),re)}finally{let _e=P!==null?Ue.get(P).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,_e)}}},this.copyTextureToTexture3D=function(g,w,U,D,b=0){if(y.isWebGL1Renderer)return;let re=g.max.x-g.min.x+1,he=g.max.y-g.min.y+1,me=g.max.z-g.min.z+1,_e=ne.convert(D.format),Re=ne.convert(D.type),Me;if(D.isData3DTexture)_.setTexture3D(D,0),Me=F.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)_.setTexture2DArray(D,0),Me=F.TEXTURE_2D_ARRAY;else return;F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Se=F.getParameter(F.UNPACK_ROW_LENGTH),et=F.getParameter(F.UNPACK_IMAGE_HEIGHT),yt=F.getParameter(F.UNPACK_SKIP_PIXELS),ct=F.getParameter(F.UNPACK_SKIP_ROWS),Yt=F.getParameter(F.UNPACK_SKIP_IMAGES),Qe=U.isCompressedTexture?U.mipmaps[b]:U.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Qe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,g.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,g.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,g.min.z),U.isDataTexture||U.isData3DTexture?F.texSubImage3D(Me,b,w.x,w.y,w.z,re,he,me,_e,Re,Qe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,b,w.x,w.y,w.z,re,he,me,_e,Qe.data):F.texSubImage3D(Me,b,w.x,w.y,w.z,re,he,me,_e,Re,Qe),F.pixelStorei(F.UNPACK_ROW_LENGTH,Se),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,et),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ct),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt),b===0&&D.generateMipmaps&&F.generateMipmap(Me),le.unbindTexture()},this.initTexture=function(g){g.isCubeTexture?_.setTextureCube(g,0):g.isData3DTexture?_.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?_.setTexture2DArray(g,0):_.setTexture2D(g,0),le.unbindTexture()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ut}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===vi?"display-p3":"srgb",t.unpackColorSpace=Be.workingColorSpace===_i?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===tt?Qt:Dn}set outputEncoding(e){this.outputColorSpace=e===Qt?tt:Et}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}};var Pl=new qe;var Ei=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],c=r[4],o=r[8],h=r[1],u=r[5],p=r[9],d=r[2],m=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-c,u)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-c,u));break;case"YZX":this._z=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var bh=0;var or=new xi,ei=new qe,ar=new C,cr=new C,wh=new C;var Ch=new C(1,0,0);var Lh={type:"added"},Ph={type:"removed"},Je=class i extends Nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=bt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Ei,n=new xi,r=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function c(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new ge}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateX(e){return this.rotateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(cr,ar,this.up):ei.lookAt(ar,cr,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),or.setFromRotationMatrix(ei),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Lh)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ph)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let c=this.children[n].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,c=r.length;s<c;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,wh),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,c=r.length;s<c;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Je.DEFAULT_UP=new C(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fh=0,li=new qe,Ss=new Je,Hi=new C,Ct=new Jt,un=new Jt,ut=new C,_t=class i extends Nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=bt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}setIndex(e){return Array.isArray(e)?this.index=new(Kn(e)?Ui:Fi)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ct.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let s=0,c=t.length;s<c;s++){let o=t[s];un.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(Ct.min,un.min),Ct.expandByPoint(ut),ut.addVectors(Ct.max,un.max),Ct.expandByPoint(ut)):(Ct.expandByPoint(un.min),Ct.expandByPoint(un.max))}Ct.getCenter(n);let r=0;for(let s=0,c=e.count;s<c;s++)ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ut));if(t)for(let s=0,c=t.length;s<c;s++){let o=t[s],h=this.morphTargetsRelative;for(let u=0,p=o.count;u<p;u++)ut.fromBufferAttribute(o,u),h&&(Hi.fromBufferAttribute(e,u),ut.add(Hi)),r=Math.max(r,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,r=t.position.array,s=t.normal.array,c=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*o),4));let h=this.getAttribute("tangent").array,u=[],p=[];for(let T=0;T<o;T++)u[T]=new C,p[T]=new C;let d=new C,m=new C,x=new C,S=new Ae,M=new Ae,l=new Ae,a=new C,L=new C;function y(T,q,$){d.fromArray(r,T*3),m.fromArray(r,q*3),x.fromArray(r,$*3),S.fromArray(c,T*2),M.fromArray(c,q*2),l.fromArray(c,$*2),m.sub(d),x.sub(d),M.sub(S),l.sub(S);let oe=1/(M.x*l.y-l.x*M.y);isFinite(oe)&&(a.copy(m).multiplyScalar(l.y).addScaledVector(x,-M.y).multiplyScalar(oe),L.copy(x).multiplyScalar(M.x).addScaledVector(m,-l.x).multiplyScalar(oe),u[T].add(a),u[q].add(a),u[$].add(a),p[T].add(L),p[q].add(L),p[$].add(L))}let I=this.groups;I.length===0&&(I=[{start:0,count:n.length}]);for(let T=0,q=I.length;T<q;++T){let $=I[T],oe=$.start,v=$.count;for(let N=oe,W=oe+v;N<W;N+=3)y(n[N+0],n[N+1],n[N+2])}let B=new C,z=new C,P=new C,ee=new C;function E(T){P.fromArray(s,T*3),ee.copy(P);let q=u[T];B.copy(q),B.sub(P.multiplyScalar(P.dot(q))).normalize(),z.crossVectors(ee,q);let oe=z.dot(p[T])<0?-1:1;h[T*4]=B.x,h[T*4+1]=B.y,h[T*4+2]=B.z,h[T*4+3]=oe}for(let T=0,q=I.length;T<q;++T){let $=I[T],oe=$.start,v=$.count;for(let N=oe,W=oe+v;N<W;N+=3)E(n[N+0]),E(n[N+1]),E(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let r=new C,s=new C,c=new C,o=new C,h=new C,u=new C,p=new C,d=new C;if(e)for(let m=0,x=e.count;m<x;m+=3){let S=e.getX(m+0),M=e.getX(m+1),l=e.getX(m+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,M),c.fromBufferAttribute(t,l),p.subVectors(c,s),d.subVectors(r,s),p.cross(d),o.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,l),o.add(p),h.add(p),u.add(p),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(l,u.x,u.y,u.z)}else for(let m=0,x=t.count;m<x;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),c.fromBufferAttribute(t,m+2),p.subVectors(c,s),d.subVectors(r,s),p.cross(d),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(o,h){let u=o.array,p=o.itemSize,d=o.normalized,m=new u.constructor(h.length*p),x=0,S=0;for(let M=0,l=h.length;M<l;M++){o.isInterleavedBufferAttribute?x=h[M]*o.data.stride+o.offset:x=h[M]*p;for(let a=0;a<p;a++)m[S++]=u[x++]}return new Mt(m,p,d)}if(this.index===null)return this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],u=e(h,n);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let h=[],u=s[o];for(let p=0,d=u.length;p<d;p++){let m=u[p],x=e(m,n);h.push(x)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,h=c.length;o<h;o++){let u=c[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(t))}let s=e.morphAttributes;for(let u in s){let p=[],d=s[u];for(let m=0,x=d.length;m<x;m++)p.push(d[m].clone(t));this.morphAttributes[u]=p}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let u=0,p=c.length;u<p;u++){let d=c[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ts=new C;var lr=new C,As=new C,ur=new C,vs=new C,hr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectTriangle(e,t,n,r,s){As.subVectors(t,e),ur.subVectors(n,e),vs.crossVectors(As,ur);let c=this.direction.dot(vs),o;if(c>0){if(r)return null;o=1}else if(c<0)o=-1,c=-c;else return null;lr.subVectors(this.origin,e);let h=o*this.direction.dot(ur.crossVectors(lr,ur));if(h<0)return null;let u=o*this.direction.dot(As.cross(lr));if(u<0||h+u>c)return null;let p=-o*lr.dot(vs);return p<0?null:this.at(p/c,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Uh=0,qt=class extends Nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=bt(),this.name="",this.type="Material",this.blending=ii,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_n,this.blendDst=xn,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=rn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let r=this[t];r!==void 0&&(r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n)}}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ys=new C,fr=new C;var hi=class extends Je{constructor(e=new _t,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=r.length;s<c;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,c=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){fr.set(0,0,0);for(let h=0,u=s.length;h<u;h++){let p=o[h],d=s[h];p!==0&&(ys.fromBufferAttribute(d,e),c?fr.addScaledVector(ys,p):fr.addScaledVector(ys.sub(t),p))}t.add(fr)}return t}};var Wi=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ut}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var ki=class extends Wi{constructor(e=-1,t=1,n=1,r=-1,s=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,c=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,c=s+u*this.view.width,o-=p*this.view.offsetY,h=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,c,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};var fi=class extends Wi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}setViewOffset(e,t,n,r,s,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,c=this.view;if(this.view!==null&&this.view.enabled){let h=c.fullWidth,u=c.fullHeight;s+=c.offsetX*r/h,t-=c.offsetY*n/u,r*=c.width/h,n*=c.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};var Fl=`
void main() {
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Ul=`
void main() {
gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var pr=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fl,this.fragmentShader=Ul,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kn(e.uniforms),this.uniformsGroups=Xo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}};var Xi=class extends _t{constructor(e=1,t=1,n=1,r=1,s=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:c};let o=this;r=Math.floor(r),s=Math.floor(s),c=Math.floor(c);let h=[],u=[],p=[],d=[],m=0,x=0;S("z","y","x",-1,-1,n,t,e,c,s,0),S("z","y","x",1,-1,n,t,-e,c,s,1),S("x","z","y",1,1,e,n,t,r,c,2),S("x","z","y",1,-1,e,n,-t,r,c,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(p,3)),this.setAttribute("uv",new lt(d,2));function S(M,l,a,L,y,I,B,z,P,ee,E){let T=I/P,q=B/ee,$=I/2,oe=B/2,v=z/2,N=P+1,W=ee+1,Y=0,J=0,k=new C;for(let K=0;K<W;K++){let te=K*q-oe;for(let se=0;se<N;se++){let be=se*T-$;k[M]=be*L,k[l]=te*y,k[a]=v,u.push(k.x,k.y,k.z),k[M]=0,k[l]=0,k[a]=z>0?1:-1,p.push(k.x,k.y,k.z),d.push(se/P),d.push(1-K/ee),Y+=1}}for(let K=0;K<ee;K++)for(let te=0;te<P;te++){let se=m+te+N*K,be=m+te+N*(K+1),we=m+(te+1)+N*(K+1),Fe=m+(te+1)+N*K;h.push(se,be,Fe),h.push(be,we,Fe),J+=6}o.addGroup(x,J,E),x+=J,m+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Yi=4,Dl=[.125,.215,.35,.446,.526,.582],Ki=20,Il=new ki,Nl=new pe,Bl=null,Ol=0,Gl=0,Mi=(1+Math.sqrt(5))/2,qi=1/Mi,zl=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Mi,qi),new C(0,Mi,-qi),new C(qi,0,Mi),new C(-qi,0,Mi),new C(Mi,qi,0),new C(-Mi,qi,0)],dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Bl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Ol,Gl),e.scissorTest=!1,Rs(e,0,0,e.width,e.height)}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Kt,format:At,colorSpace:Et,depthBuffer:!1},r=Vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dh(s)),this._blurMaterial=Ih(s,e,t)}return r}_compileMaterial(e){let t=new hi(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,n,r){let o=new fi(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,m=p.toneMapping;p.getClearColor(Nl),p.toneMapping=Ft,p.autoClear=!1;let x=new ui({name:"PMREM.Background",side:pt,depthWrite:!1,depthTest:!1}),S=new hi(new Xi,x),M=!1,l=e.background;l?l.isColor&&(x.color.copy(l),e.background=null,M=!0):(x.color.copy(Nl),M=!0);for(let a=0;a<6;a++){let L=a%3;L===0?(o.up.set(0,h[a],0),o.lookAt(u[a],0,0)):L===1?(o.up.set(0,0,h[a]),o.lookAt(0,u[a],0)):(o.up.set(0,h[a],0),o.lookAt(0,0,u[a]));let y=this._cubeSize;Rs(r,L*y,a>2?y:0,y,y),p.setRenderTarget(r),M&&p.render(S,o),p.render(e,o)}S.geometry.dispose(),S.material.dispose(),p.toneMapping=m,p.autoClear=d,e.background=l}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=zl[(r-1)%zl.length];this._blur(e,r-1,r,s,c)}t.autoClear=n}_blur(e,t,n,r,s){let c=this._pingPongRenderTarget;this._halfBlur(e,c,t,n,r,"latitudinal",s),this._halfBlur(c,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,c,o){let h=this._renderer,u=this._blurMaterial,p=3,d=new hi(this._lodPlanes[r],u),m=u.uniforms,x=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*Ki-1),M=s/S,l=isFinite(s)?1+Math.floor(p*M):Ki;l>Ki;let a=[],L=0;for(let P=0;P<Ki;++P){let ee=P/M,E=Math.exp(-ee*ee/2);a.push(E),P===0?L+=E:P<l&&(L+=2*E)}for(let P=0;P<a.length;P++)a[P]=a[P]/L;m.envMap.value=e.texture,m.samples.value=l,m.weights.value=a,m.latitudinal.value=c==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:y}=this;m.dTheta.value=S,m.mipInt.value=y-n;let I=this._sizeLods[r],B=3*I*(r>y-Yi?r-y+Yi:0),z=4*(this._cubeSize-I);Rs(t,B,z,3*I,2*I),h.setRenderTarget(t),h.render(d,Il)}};function Dh(i){let e=[],t=[],n=[],r=i,s=i-Yi+1+Dl.length;for(let c=0;c<s;c++){let o=Math.pow(2,r);t.push(o);let h=1/o;c>i-Yi?h=Dl[c-i+Yi-1]:c===0&&(h=0),n.push(h);let u=1/(o-2),p=-u,d=1+u,m=[p,p,d,p,d,d,p,p,d,d,p,d],x=6,S=6,M=3,l=2,a=1,L=new Float32Array(M*S*x),y=new Float32Array(l*S*x),I=new Float32Array(a*S*x);for(let z=0;z<x;z++){let P=z%3*2/3-1,ee=z>2?0:-1,E=[P,ee,0,P+2/3,ee,0,P+2/3,ee+1,0,P,ee,0,P+2/3,ee+1,0,P,ee+1,0];L.set(E,M*S*z),y.set(m,l*S*z);let T=[z,z,z,z,z,z];I.set(T,a*S*z)}let B=new _t;B.setAttribute("position",new Mt(L,M)),B.setAttribute("uv",new Mt(y,l)),B.setAttribute("faceIndex",new Mt(I,a)),e.push(B),r>Yi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vl(i,e,t){let n=new Vi(i,e,t);return n.texture.mapping=Ti,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ih(i,e,t){let n=new Float32Array(Ki),r=new C(0,1,0);return new pr({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nh(),fragmentShader:`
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
`,blending:Si,depthTest:!1,depthWrite:!1})}function Nh(){return`
precision mediump float;
precision mediump int;
attribute float faceIndex;
varying vec3 vOutputDirection;
vec3 getDirection( vec2 uv, float face ) {
uv = 2.0 * uv - 1.0;
vec3 direction = vec3( uv, 1.0 );
if ( face == 0.0 ) {
direction = direction.zyx;
} else if ( face == 1.0 ) {
direction = direction.xzy;
direction.xz *= -1.0;
} else if ( face == 2.0 ) {
direction.x *= -1.0;
} else if ( face == 3.0 ) {
direction = direction.zyx;
direction.xz *= -1.0;
} else if ( face == 4.0 ) {
direction = direction.xzy;
direction.xy *= -1.0;
} else if ( face == 5.0 ) {
direction.z *= -1.0;
}
return direction;
}
void main() {
vOutputDirection = getDirection( uv, faceIndex );
gl_Position = vec4( position, 1.0 );
}
`}var mr=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}};var _r=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}};var xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=On,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=bt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}};var St=new C,hn=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}};var Zi=class extends qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Qi;var gr=class extends Je{constructor(e=new Zi){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new hn(n,3,0,!1)),Qi.setAttribute("uv",new hn(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new Ae(.5,.5)}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};var Er=class extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,c=t/2,o=Math.floor(n),h=Math.floor(r),u=o+1,p=h+1,d=e/o,m=t/h,x=[],S=[],M=[],l=[];for(let a=0;a<p;a++){let L=a*m-c;for(let y=0;y<u;y++){let I=y*d-s;S.push(I,-L,0),M.push(0,0,1),l.push(y/o),l.push(1-a/h)}}for(let a=0;a<h;a++)for(let L=0;L<o;L++){let y=L+u*a,I=L+u*(a+1),B=L+1+u*(a+1),z=L+1+u*a;x.push(y,I,z),x.push(I,B,z)}this.setIndex(x),this.setAttribute("position",new lt(S,3)),this.setAttribute("normal",new lt(M,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Mr=class extends _t{constructor(e=1,t=1,n=1,r=32,s=1,c=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:c,thetaStart:o,thetaLength:h};let u=this;r=Math.floor(r),s=Math.floor(s);let p=[],d=[],m=[],x=[],S=0,M=[],l=n/2,a=0;L(),c===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(x,2));function L(){let I=new C,B=new C,z=0,P=(t-e)/n;for(let ee=0;ee<=s;ee++){let E=[],T=ee/s,q=T*(t-e)+e;for(let $=0;$<=r;$++){let oe=$/r,v=oe*h+o,N=Math.sin(v),W=Math.cos(v);B.x=q*N,B.y=-T*n+l,B.z=q*W,d.push(B.x,B.y,B.z),I.set(N,P,W).normalize(),m.push(I.x,I.y,I.z),x.push(oe,1-T),E.push(S++)}M.push(E)}for(let ee=0;ee<r;ee++)for(let E=0;E<s;E++){let T=M[E][ee],q=M[E+1][ee],$=M[E+1][ee+1],oe=M[E][ee+1];p.push(T,q,oe),p.push(q,$,oe),z+=6}u.addGroup(a,z,0),a+=z}function y(I){let B=S,z=new Ae,P=new C,ee=0,E=I===!0?e:t,T=I===!0?1:-1;for(let $=1;$<=r;$++)d.push(0,l*T,0),m.push(0,T,0),x.push(.5,.5),S++;let q=S;for(let $=0;$<=r;$++){let v=$/r*h+o,N=Math.cos(v),W=Math.sin(v);P.x=E*W,P.y=l*T,P.z=E*N,d.push(P.x,P.y,P.z),m.push(0,T,0),z.x=N*.5+.5,z.y=W*.5*T+.5,x.push(z.x,z.y),S++}for(let $=0;$<r;$++){let oe=B+$,v=q+$;I===!0?p.push(v,v+1,oe):p.push(v+1,v,oe),ee+=3}u.addGroup(a,ee,I===!0?1:2),a+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var $i=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sr=class extends $i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tr=class extends nt{constructor(e,t,n,r,s,c,o,h,u){super(e,t,n,r,s,c,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Je{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}};var bs=new qe,Hl=new C,Wl=new C,Ji=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}updateMatrices(e){let t=this.camera,n=this.matrix;Hl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),bs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bs)}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}};var Ar=class extends Ji{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var vr=class extends ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Ar}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kl=new qe,fn=new C,ws=new C,yr=class extends Ji{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fn.setFromMatrixPosition(e.matrixWorld),n.position.copy(fn),ws.copy(n.position),ws.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ws),n.updateMatrixWorld(),r.makeTranslation(-fn.x,-fn.y,-fn.z),kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl)}};var Rr=class extends ji{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new yr}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};return iu(Bh);})();
