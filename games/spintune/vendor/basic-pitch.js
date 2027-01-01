var l$=Object.create;var wd=Object.defineProperty;var m$=Object.getOwnPropertyDescriptor;var f$=Object.getOwnPropertyNames;var d$=Object.getPrototypeOf,h$=Object.prototype.hasOwnProperty;var Bt=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},At=(r,t)=>{for(var e in t)wd(r,e,{get:t[e],enumerable:!0})},g$=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of f$(t))!h$.call(r,n)&&n!==e&&wd(r,n,{get:()=>t[n],enumerable:!(o=m$(t,n))||o.enumerable});return r};var wc=(r,t,e)=>(e=r!=null?l$(d$(r)):{},g$(t||!r||!r.__esModule?wd(e,"default",{value:r,enumerable:!0}):e,r));var py=Bt((FW,iy)=>{iy.exports=Wt;var Je=null;try{Je=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Wt(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}Wt.prototype.__isLong__;Object.defineProperty(Wt.prototype,"__isLong__",{value:!0});function Oe(r){return(r&&r.__isLong__)===!0}Wt.isLong=Oe;var Qx={},Jx={};function Hn(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=Jx[r],o)?o:(e=Ht(r,(r|0)<0?-1:0,!0),n&&(Jx[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=Qx[r],o)?o:(e=Ht(r,r<0?-1:0,!1),n&&(Qx[r]=e),e))}Wt.fromInt=Hn;function tr(r,t){if(isNaN(r))return t?Wn:er;if(t){if(r<0)return Wn;if(r>=oy)return ay}else{if(r<=-ey)return _e;if(r+1>=ey)return sy}return r<0?tr(-r,t).neg():Ht(r%pi|0,r/pi|0,t)}Wt.fromNumber=tr;function Ht(r,t,e){return new Wt(r,t,e)}Wt.fromBits=Ht;var Bc=Math.pow;function Bd(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return er;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Bd(r.substring(1),t,e).neg();for(var n=tr(Bc(e,8)),s=er,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var c=tr(Bc(e,i));s=s.mul(c).add(tr(p))}else s=s.mul(n),s=s.add(tr(p))}return s.unsigned=t,s}Wt.fromString=Bd;function xr(r,t){return typeof r=="number"?tr(r,t):typeof r=="string"?Bd(r,t):Ht(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}Wt.fromValue=xr;var ty=65536,M$=1<<24,pi=ty*ty,oy=pi*pi,ey=oy/2,ry=Hn(M$),er=Hn(0);Wt.ZERO=er;var Wn=Hn(0,!0);Wt.UZERO=Wn;var ii=Hn(1);Wt.ONE=ii;var ny=Hn(1,!0);Wt.UONE=ny;var Ld=Hn(-1);Wt.NEG_ONE=Ld;var sy=Ht(-1,2147483647,!1);Wt.MAX_VALUE=sy;var ay=Ht(-1,-1,!0);Wt.MAX_UNSIGNED_VALUE=ay;var _e=Ht(0,-2147483648,!1);Wt.MIN_VALUE=_e;var J=Wt.prototype;J.toInt=function(){return this.unsigned?this.low>>>0:this.low};J.toNumber=function(){return this.unsigned?(this.high>>>0)*pi+(this.low>>>0):this.high*pi+(this.low>>>0)};J.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(_e)){var e=tr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=tr(Bc(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),c=a.sub(p.mul(s)).toInt()>>>0,u=c.toString(t);if(a=p,a.isZero())return u+i;for(;u.length<6;)u="0"+u;i=""+u+i}};J.getHighBits=function(){return this.high};J.getHighBitsUnsigned=function(){return this.high>>>0};J.getLowBits=function(){return this.low};J.getLowBitsUnsigned=function(){return this.low>>>0};J.getNumBitsAbs=function(){if(this.isNegative())return this.eq(_e)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};J.isZero=function(){return this.high===0&&this.low===0};J.eqz=J.isZero;J.isNegative=function(){return!this.unsigned&&this.high<0};J.isPositive=function(){return this.unsigned||this.high>=0};J.isOdd=function(){return(this.low&1)===1};J.isEven=function(){return(this.low&1)===0};J.equals=function(t){return Oe(t)||(t=xr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};J.eq=J.equals;J.notEquals=function(t){return!this.eq(t)};J.neq=J.notEquals;J.ne=J.notEquals;J.lessThan=function(t){return this.comp(t)<0};J.lt=J.lessThan;J.lessThanOrEqual=function(t){return this.comp(t)<=0};J.lte=J.lessThanOrEqual;J.le=J.lessThanOrEqual;J.greaterThan=function(t){return this.comp(t)>0};J.gt=J.greaterThan;J.greaterThanOrEqual=function(t){return this.comp(t)>=0};J.gte=J.greaterThanOrEqual;J.ge=J.greaterThanOrEqual;J.compare=function(t){if(Oe(t)||(t=xr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};J.comp=J.compare;J.negate=function(){return!this.unsigned&&this.eq(_e)?_e:this.not().add(ii)};J.neg=J.negate;J.add=function(t){Oe(t)||(t=xr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,c=t.low&65535,u=0,l=0,m=0,f=0;return f+=s+c,m+=f>>>16,f&=65535,m+=n+p,l+=m>>>16,m&=65535,l+=o+i,u+=l>>>16,l&=65535,u+=e+a,u&=65535,Ht(m<<16|f,u<<16|l,this.unsigned)};J.subtract=function(t){return Oe(t)||(t=xr(t)),this.add(t.neg())};J.sub=J.subtract;J.multiply=function(t){if(this.isZero())return er;if(Oe(t)||(t=xr(t)),Je){var e=Je.mul(this.low,this.high,t.low,t.high);return Ht(e,Je.get_high(),this.unsigned)}if(t.isZero())return er;if(this.eq(_e))return t.isOdd()?_e:er;if(t.eq(_e))return this.isOdd()?_e:er;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(ry)&&t.lt(ry))return tr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,c=t.low>>>16,u=t.low&65535,l=0,m=0,f=0,d=0;return d+=a*u,f+=d>>>16,d&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=a*c,m+=f>>>16,f&=65535,m+=n*u,l+=m>>>16,m&=65535,m+=s*c,l+=m>>>16,m&=65535,m+=a*p,l+=m>>>16,m&=65535,l+=o*u+n*c+s*p+a*i,l&=65535,Ht(f<<16|d,l<<16|m,this.unsigned)};J.mul=J.multiply;J.divide=function(t){if(Oe(t)||(t=xr(t)),t.isZero())throw Error("division by zero");if(Je){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Je.div_u:Je.div_s)(this.low,this.high,t.low,t.high);return Ht(e,Je.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Wn:er;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Wn;if(t.gt(this.shru(1)))return ny;s=Wn}else{if(this.eq(_e)){if(t.eq(ii)||t.eq(Ld))return _e;if(t.eq(_e))return ii;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(er)?t.isNegative()?ii:Ld:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(_e))return this.unsigned?Wn:er;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=er}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:Bc(2,i-48),c=tr(o),u=c.mul(t);u.isNegative()||u.gt(n);)o-=p,c=tr(o,this.unsigned),u=c.mul(t);c.isZero()&&(c=ii),s=s.add(c),n=n.sub(u)}return s};J.div=J.divide;J.modulo=function(t){if(Oe(t)||(t=xr(t)),Je){var e=(this.unsigned?Je.rem_u:Je.rem_s)(this.low,this.high,t.low,t.high);return Ht(e,Je.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};J.mod=J.modulo;J.rem=J.modulo;J.not=function(){return Ht(~this.low,~this.high,this.unsigned)};J.and=function(t){return Oe(t)||(t=xr(t)),Ht(this.low&t.low,this.high&t.high,this.unsigned)};J.or=function(t){return Oe(t)||(t=xr(t)),Ht(this.low|t.low,this.high|t.high,this.unsigned)};J.xor=function(t){return Oe(t)||(t=xr(t)),Ht(this.low^t.low,this.high^t.high,this.unsigned)};J.shiftLeft=function(t){return Oe(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ht(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Ht(0,this.low<<t-32,this.unsigned)};J.shl=J.shiftLeft;J.shiftRight=function(t){return Oe(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ht(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Ht(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};J.shr=J.shiftRight;J.shiftRightUnsigned=function(t){if(Oe(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return Ht(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Ht(e,0,this.unsigned):Ht(e>>>t-32,0,this.unsigned)};J.shru=J.shiftRightUnsigned;J.shr_u=J.shiftRightUnsigned;J.toSigned=function(){return this.unsigned?Ht(this.low,this.high,!1):this};J.toUnsigned=function(){return this.unsigned?this:Ht(this.low,this.high,!0)};J.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};J.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};J.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Wt.fromBytes=function(t,e,o){return o?Wt.fromBytesLE(t,e):Wt.fromBytesBE(t,e)};Wt.fromBytesLE=function(t,e){return new Wt(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Wt.fromBytesBE=function(t,e){return new Wt(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var zy=Bt(()=>{});var Wy=Bt(()=>{});var Yb=Bt((Xb,Ch)=>{(function(r,t,e){function o(i){var p=this,c=a();p.next=function(){var u=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=u-(p.c=u|0)},p.c=1,p.s0=c(" "),p.s1=c(" "),p.s2=c(" "),p.s0-=c(i),p.s0<0&&(p.s0+=1),p.s1-=c(i),p.s1<0&&(p.s1+=1),p.s2-=c(i),p.s2<0&&(p.s2+=1),c=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var c=new o(i),u=p&&p.state,l=c.next;return l.int32=function(){return c.next()*4294967296|0},l.double=function(){return l()+(l()*2097152|0)*11102230246251565e-32},l.quick=l,u&&(typeof u=="object"&&n(u,c),l.state=function(){return n(c,{})}),l}function a(){var i=4022871197,p=function(c){c=String(c);for(var u=0;u<c.length;u++){i+=c.charCodeAt(u);var l=.02519603282416938*i;i=l>>>0,l-=i,l*=i,i=l>>>0,l-=i,i+=l*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(Xb,typeof Ch=="object"&&Ch,typeof define=="function"&&define)});var Qb=Bt((Zb,Th)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var u=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^u^u>>>8},a===(a|0)?i.x=a:p+=a;for(var c=0;c<p.length+64;c++)i.x^=p.charCodeAt(c)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),c=i&&i.state,u=function(){return(p.next()>>>0)/4294967296};return u.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},u.int32=p.next,u.quick=u,c&&(typeof c=="object"&&n(c,p),u.state=function(){return n(p,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Zb,typeof Th=="object"&&Th,typeof define=="function"&&define)});var t0=Bt((Jb,wh)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var u=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(u^u<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var c=0;c<p.length+64;c++)i.x^=p.charCodeAt(c)|0,c==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),c=i&&i.state,u=function(){return(p.next()>>>0)/4294967296};return u.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},u.int32=p.next,u.quick=u,c&&(typeof c=="object"&&n(c,p),u.state=function(){return n(p,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(Jb,typeof wh=="object"&&wh,typeof define=="function"&&define)});var r0=Bt((e0,Ih)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var c=i.x,u=i.i,l,m,f;return l=c[u],l^=l>>>7,m=l^l<<24,l=c[u+1&7],m^=l^l>>>10,l=c[u+3&7],m^=l^l>>>3,l=c[u+4&7],m^=l^l<<7,l=c[u+7&7],l=l^l<<13,m^=l^l<<9,c[u]=m,i.i=u+1&7,m};function p(c,u){var l,m,f=[];if(u===(u|0))m=f[0]=u;else for(u=""+u,l=0;l<u.length;++l)f[l&7]=f[l&7]<<15^u.charCodeAt(l)+f[l+1&7]<<13;for(;f.length<8;)f.push(0);for(l=0;l<8&&f[l]===0;++l);for(l==8?m=f[7]=-1:m=f[l],c.x=f,c.i=0,l=256;l>0;--l)c.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),c=i&&i.state,u=function(){return(p.next()>>>0)/4294967296};return u.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},u.int32=p.next,u.quick=u,c&&(c.x&&n(c,p),u.state=function(){return n(p,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(e0,typeof Ih=="object"&&Ih,typeof define=="function"&&define)});var n0=Bt((o0,Sh)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var c=i.w,u=i.X,l=i.i,m,f;return i.w=c=c+1640531527|0,f=u[l+34&127],m=u[l=l+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=u[l]=f^m,i.i=l,f+(c^c>>>16)|0};function p(c,u){var l,m,f,d,g,h=[],x=128;for(u===(u|0)?(m=u,u=null):(u=u+"\0",m=0,x=Math.max(x,u.length)),f=0,d=-32;d<x;++d)u&&(m^=u.charCodeAt((d+32)%u.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,l=h[d&127]^=m+g,f=l==0?f+1:0);for(f>=128&&(h[(u&&u.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],l=h[f=f+1&127],m^=m<<13,l^=l<<17,m^=m>>>15,l^=l>>>12,h[f]=m^l;c.w=g,c.X=h,c.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),c=i&&i.state,u=function(){return(p.next()>>>0)/4294967296};return u.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},u.int32=p.next,u.quick=u,c&&(c.X&&n(c,p),u.state=function(){return n(p,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(o0,typeof Sh=="object"&&Sh,typeof define=="function"&&define)});var a0=Bt((s0,vh)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var u=i.b,l=i.c,m=i.d,f=i.a;return u=u<<25^u>>>7^l,l=l-m|0,m=m<<24^m>>>8^f,f=f-u|0,i.b=u=u<<20^u>>>12^l,i.c=l=l-m|0,i.d=m<<16^l>>>16^f,i.a=f-u|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var c=0;c<p.length+20;c++)i.b^=p.charCodeAt(c)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),c=i&&i.state,u=function(){return(p.next()>>>0)/4294967296};return u.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},u.int32=p.next,u.quick=u,c&&(typeof c=="object"&&n(c,p),u.state=function(){return n(p,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(s0,typeof vh=="object"&&vh,typeof define=="function"&&define)});var i0=Bt(()=>{});var c0=Bt((p0,ol)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),c=p*2,u=o-1,l;function m(w,I,N){var $=[];I=I==!0?{entropy:!0}:I||{};var D=h(g(I.entropy?[w,b(t)]:w??x(),3),$),F=new f($),A=function(){for(var O=F.g(n),L=i,B=0;O<p;)O=(O+B)*o,L*=o,B=F.g(1);for(;O>=c;)O/=2,L/=2,B>>>=1;return(O+B)/L};return A.int32=function(){return F.g(4)|0},A.quick=function(){return F.g(4)/4294967296},A.double=A,h(b(F.S),t),(I.pass||N||function(O,L,B,M){return M&&(M.S&&d(M,F),O.state=function(){return d(F,{})}),B?(e[a]=O,L):O})(A,D,"global"in I?I.global:this==e,I.state)}function f(w){var I,N=w.length,$=this,D=0,F=$.i=$.j=0,A=$.S=[];for(N||(w=[N++]);D<o;)A[D]=D++;for(D=0;D<o;D++)A[D]=A[F=u&F+w[D%N]+(I=A[D])],A[F]=I;($.g=function(O){for(var L,B=0,M=$.i,G=$.j,V=$.S;O--;)L=V[M=u&M+1],B=B*o+V[u&(V[M]=V[G=u&G+L])+(V[G]=L)];return $.i=M,$.j=G,B})(o)}function d(w,I){return I.i=w.i,I.j=w.j,I.S=w.S.slice(),I}function g(w,I){var N=[],$=typeof w,D;if(I&&$=="object")for(D in w)try{N.push(g(w[D],I-1))}catch{}return N.length?N:$=="string"?w:w+"\0"}function h(w,I){for(var N=w+"",$,D=0;D<N.length;)I[u&D]=u&($^=I[u&D]*19)+N.charCodeAt(D++);return b(I)}function x(){try{var w;return l&&(w=l.randomBytes)?w=w(o):(w=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(w)),b(w)}catch{var I=r.navigator,N=I&&I.plugins;return[+new Date,r,N,r.screen,b(t)]}}function b(w){return String.fromCharCode.apply(0,w)}if(h(e.random(),t),typeof ol=="object"&&ol.exports){ol.exports=m;try{l=i0()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:p0,[],Math)});var Nh=Bt((brt,u0)=>{var DF=Yb(),FF=Qb(),AF=t0(),_F=r0(),OF=n0(),PF=a0(),ss=c0();ss.alea=DF;ss.xor128=FF;ss.xorwow=AF;ss.xorshift7=_F;ss.xor4096=OF;ss.tychei=PF;u0.exports=ss});var GE=Bt((Nre,VE)=>{function fz(r){var t=new Fe(r),e=t.readChunk();if(e.id!="MThd")throw"Bad MIDI file.  Expected 'MHdr', got: '"+e.id+"'";for(var o=dz(e.data),n=[],s=0;!t.eof()&&s<o.numTracks;s++){var a=t.readChunk();if(a.id!="MTrk")throw"Bad MIDI file.  Expected 'MTrk', got: '"+a.id+"'";var i=hz(a.data);n.push(i)}return{header:o,tracks:n}}function dz(r){var t=new Fe(r),e=t.readUInt16(),o=t.readUInt16(),n={format:e,numTracks:o},s=t.readUInt16();return s&32768?(n.framesPerSecond=256-(s>>8),n.ticksPerFrame=s&255):n.ticksPerBeat=s,n}function hz(r){for(var t=new Fe(r),e=[];!t.eof();){var o=s();e.push(o)}return e;var n;function s(){var a={};a.deltaTime=t.readVarInt();var i=t.readUInt8();if((i&240)===240)if(i===255){a.meta=!0;var p=t.readUInt8(),c=t.readVarInt();switch(p){case 0:if(a.type="sequenceNumber",c!==2)throw"Expected length for sequenceNumber event is 2, got "+c;return a.number=t.readUInt16(),a;case 1:return a.type="text",a.text=t.readString(c),a;case 2:return a.type="copyrightNotice",a.text=t.readString(c),a;case 3:return a.type="trackName",a.text=t.readString(c),a;case 4:return a.type="instrumentName",a.text=t.readString(c),a;case 5:return a.type="lyrics",a.text=t.readString(c),a;case 6:return a.type="marker",a.text=t.readString(c),a;case 7:return a.type="cuePoint",a.text=t.readString(c),a;case 32:if(a.type="channelPrefix",c!=1)throw"Expected length for channelPrefix event is 1, got "+c;return a.channel=t.readUInt8(),a;case 33:if(a.type="portPrefix",c!=1)throw"Expected length for portPrefix event is 1, got "+c;return a.port=t.readUInt8(),a;case 47:if(a.type="endOfTrack",c!=0)throw"Expected length for endOfTrack event is 0, got "+c;return a;case 81:if(a.type="setTempo",c!=3)throw"Expected length for setTempo event is 3, got "+c;return a.microsecondsPerBeat=t.readUInt24(),a;case 84:if(a.type="smpteOffset",c!=5)throw"Expected length for smpteOffset event is 5, got "+c;var u=t.readUInt8(),l={0:24,32:25,64:29,96:30};return a.frameRate=l[u&96],a.hour=u&31,a.min=t.readUInt8(),a.sec=t.readUInt8(),a.frame=t.readUInt8(),a.subFrame=t.readUInt8(),a;case 88:if(a.type="timeSignature",c!=2&&c!=4)throw"Expected length for timeSignature event is 4 or 2, got "+c;return a.numerator=t.readUInt8(),a.denominator=1<<t.readUInt8(),c===4?(a.metronome=t.readUInt8(),a.thirtyseconds=t.readUInt8()):(a.metronome=36,a.thirtyseconds=8),a;case 89:if(a.type="keySignature",c!=2)throw"Expected length for keySignature event is 2, got "+c;return a.key=t.readInt8(),a.scale=t.readUInt8(),a;case 127:return a.type="sequencerSpecific",a.data=t.readBytes(c),a;default:return a.type="unknownMeta",a.data=t.readBytes(c),a.metatypeByte=p,a}}else if(i==240){a.type="sysEx";var c=t.readVarInt();return a.data=t.readBytes(c),a}else if(i==247){a.type="endSysEx";var c=t.readVarInt();return a.data=t.readBytes(c),a}else throw"Unrecognised MIDI event type byte: "+i;else{var m;if((i&128)===0){if(n===null)throw"Running status byte encountered before status byte";m=i,i=n,a.running=!0}else m=t.readUInt8(),n=i;var f=i>>4;switch(a.channel=i&15,f){case 8:return a.type="noteOff",a.noteNumber=m,a.velocity=t.readUInt8(),a;case 9:var d=t.readUInt8();return a.type=d===0?"noteOff":"noteOn",a.noteNumber=m,a.velocity=d,d===0&&(a.byte9=!0),a;case 10:return a.type="noteAftertouch",a.noteNumber=m,a.amount=t.readUInt8(),a;case 11:return a.type="controller",a.controllerType=m,a.value=t.readUInt8(),a;case 12:return a.type="programChange",a.programNumber=m,a;case 13:return a.type="channelAftertouch",a.amount=m,a;case 14:return a.type="pitchBend",a.value=m+(t.readUInt8()<<7)-8192,a;default:throw"Unrecognised MIDI event type: "+f}}}}function Fe(r){this.buffer=r,this.bufferLen=this.buffer.length,this.pos=0}Fe.prototype.eof=function(){return this.pos>=this.bufferLen};Fe.prototype.readUInt8=function(){var r=this.buffer[this.pos];return this.pos+=1,r};Fe.prototype.readInt8=function(){var r=this.readUInt8();return r&128?r-256:r};Fe.prototype.readUInt16=function(){var r=this.readUInt8(),t=this.readUInt8();return(r<<8)+t};Fe.prototype.readInt16=function(){var r=this.readUInt16();return r&32768?r-65536:r};Fe.prototype.readUInt24=function(){var r=this.readUInt8(),t=this.readUInt8(),e=this.readUInt8();return(r<<16)+(t<<8)+e};Fe.prototype.readInt24=function(){var r=this.readUInt24();return r&8388608?r-16777216:r};Fe.prototype.readUInt32=function(){var r=this.readUInt8(),t=this.readUInt8(),e=this.readUInt8(),o=this.readUInt8();return(r<<24)+(t<<16)+(e<<8)+o};Fe.prototype.readBytes=function(r){var t=this.buffer.slice(this.pos,this.pos+r);return this.pos+=r,t};Fe.prototype.readString=function(r){var t=this.readBytes(r);return String.fromCharCode.apply(null,t)};Fe.prototype.readVarInt=function(){for(var r=0;!this.eof();){var t=this.readUInt8();if(t&128)r+=t&127,r<<=7;else return r+t}return r};Fe.prototype.readChunk=function(){var r=this.readString(4),t=this.readUInt32(),e=this.readBytes(t);return{id:r,length:t,data:e}};VE.exports=fz});var zE=Bt((kre,UE)=>{function gz(r,t){if(typeof r!="object")throw"Invalid MIDI data";t=t||{};var e=r.header||{},o=r.tracks||[],n,s=o.length,a=new ue;for(xz(a,e,s),n=0;n<s;n++)yz(a,o[n],t);return a.buffer}function xz(r,t,e){var o=t.format==null?1:t.format,n=128;t.timeDivision?n=t.timeDivision:t.ticksPerFrame&&t.framesPerSecond?n=-(t.framesPerSecond&255)<<8|t.ticksPerFrame&255:t.ticksPerBeat&&(n=t.ticksPerBeat&32767);var s=new ue;s.writeUInt16(o),s.writeUInt16(e),s.writeUInt16(n),r.writeChunk("MThd",s.buffer)}function yz(r,t,e){var o=new ue,n,s=t.length,a=null;for(n=0;n<s;n++)(e.running===!1||!e.running&&!t[n].running)&&(a=null),a=bz(o,t[n],a,e.useByte9ForNoteOff);r.writeChunk("MTrk",o.buffer)}function bz(r,t,e,o){var n=t.type,s=t.deltaTime,a=t.text||"",i=t.data||[],p=null;switch(r.writeVarInt(s),n){case"sequenceNumber":r.writeUInt8(255),r.writeUInt8(0),r.writeVarInt(2),r.writeUInt16(t.number);break;case"text":r.writeUInt8(255),r.writeUInt8(1),r.writeVarInt(a.length),r.writeString(a);break;case"copyrightNotice":r.writeUInt8(255),r.writeUInt8(2),r.writeVarInt(a.length),r.writeString(a);break;case"trackName":r.writeUInt8(255),r.writeUInt8(3),r.writeVarInt(a.length),r.writeString(a);break;case"instrumentName":r.writeUInt8(255),r.writeUInt8(4),r.writeVarInt(a.length),r.writeString(a);break;case"lyrics":r.writeUInt8(255),r.writeUInt8(5),r.writeVarInt(a.length),r.writeString(a);break;case"marker":r.writeUInt8(255),r.writeUInt8(6),r.writeVarInt(a.length),r.writeString(a);break;case"cuePoint":r.writeUInt8(255),r.writeUInt8(7),r.writeVarInt(a.length),r.writeString(a);break;case"channelPrefix":r.writeUInt8(255),r.writeUInt8(32),r.writeVarInt(1),r.writeUInt8(t.channel);break;case"portPrefix":r.writeUInt8(255),r.writeUInt8(33),r.writeVarInt(1),r.writeUInt8(t.port);break;case"endOfTrack":r.writeUInt8(255),r.writeUInt8(47),r.writeVarInt(0);break;case"setTempo":r.writeUInt8(255),r.writeUInt8(81),r.writeVarInt(3),r.writeUInt24(t.microsecondsPerBeat);break;case"smpteOffset":r.writeUInt8(255),r.writeUInt8(84),r.writeVarInt(5);var c={24:0,25:32,29:64,30:96},u=t.hour&31|c[t.frameRate];r.writeUInt8(u),r.writeUInt8(t.min),r.writeUInt8(t.sec),r.writeUInt8(t.frame),r.writeUInt8(t.subFrame);break;case"timeSignature":r.writeUInt8(255),r.writeUInt8(88),r.writeVarInt(4),r.writeUInt8(t.numerator);var l=Math.floor(Math.log(t.denominator)/Math.LN2)&255;r.writeUInt8(l),r.writeUInt8(t.metronome),r.writeUInt8(t.thirtyseconds||8);break;case"keySignature":r.writeUInt8(255),r.writeUInt8(89),r.writeVarInt(2),r.writeInt8(t.key),r.writeUInt8(t.scale);break;case"sequencerSpecific":r.writeUInt8(255),r.writeUInt8(127),r.writeVarInt(i.length),r.writeBytes(i);break;case"unknownMeta":t.metatypeByte!=null&&(r.writeUInt8(255),r.writeUInt8(t.metatypeByte),r.writeVarInt(i.length),r.writeBytes(i));break;case"sysEx":r.writeUInt8(240),r.writeVarInt(i.length),r.writeBytes(i);break;case"endSysEx":r.writeUInt8(247),r.writeVarInt(i.length),r.writeBytes(i);break;case"noteOff":var m=o!==!1&&t.byte9||o&&t.velocity==0?144:128;p=m|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.noteNumber),r.writeUInt8(t.velocity);break;case"noteOn":p=144|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.noteNumber),r.writeUInt8(t.velocity);break;case"noteAftertouch":p=160|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.noteNumber),r.writeUInt8(t.amount);break;case"controller":p=176|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.controllerType),r.writeUInt8(t.value);break;case"programChange":p=192|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.programNumber);break;case"channelAftertouch":p=208|t.channel,p!==e&&r.writeUInt8(p),r.writeUInt8(t.amount);break;case"pitchBend":p=224|t.channel,p!==e&&r.writeUInt8(p);var f=8192+t.value,d=f&127,g=f>>7&127;r.writeUInt8(d),r.writeUInt8(g);break;default:throw"Unrecognized event type: "+n}return p}function ue(){this.buffer=[]}ue.prototype.writeUInt8=function(r){this.buffer.push(r&255)};ue.prototype.writeInt8=ue.prototype.writeUInt8;ue.prototype.writeUInt16=function(r){var t=r>>8&255,e=r&255;this.writeUInt8(t),this.writeUInt8(e)};ue.prototype.writeInt16=ue.prototype.writeUInt16;ue.prototype.writeUInt24=function(r){var t=r>>16&255,e=r>>8&255,o=r&255;this.writeUInt8(t),this.writeUInt8(e),this.writeUInt8(o)};ue.prototype.writeInt24=ue.prototype.writeUInt24;ue.prototype.writeUInt32=function(r){var t=r>>24&255,e=r>>16&255,o=r>>8&255,n=r&255;this.writeUInt8(t),this.writeUInt8(e),this.writeUInt8(o),this.writeUInt8(n)};ue.prototype.writeInt32=ue.prototype.writeUInt32;ue.prototype.writeBytes=function(r){this.buffer=this.buffer.concat(Array.prototype.slice.call(r,0))};ue.prototype.writeString=function(r){var t,e=r.length,o=[];for(t=0;t<e;t++)o.push(r.codePointAt(t));this.writeBytes(o)};ue.prototype.writeVarInt=function(r){if(r<0)throw"Cannot write negative variable-length integer";if(r<=127)this.writeUInt8(r);else{var t=r,e=[];for(e.push(t&127),t>>=7;t;){var o=t&127|128;e.push(o),t>>=7}this.writeBytes(e.reverse())}};ue.prototype.writeChunk=function(r,t){this.writeString(r),this.writeUInt32(t.length),this.writeBytes(t)};UE.exports=gz});var Rx=Bt($x=>{$x.parseMidi=GE();$x.writeMidi=zE()});var Dx=Bt(xp=>{"use strict";Object.defineProperty(xp,"__esModule",{value:!0});xp.insert=xp.search=void 0;function WE(r,t,e){e===void 0&&(e="ticks");var o=0,n=r.length,s=n;if(n>0&&r[n-1][e]<=t)return n-1;for(;o<s;){var a=Math.floor(o+(s-o)/2),i=r[a],p=r[a+1];if(i[e]===t){for(var c=a;c<r.length;c++){var u=r[c];u[e]===t&&(a=c)}return a}else{if(i[e]<t&&p[e]>t)return a;i[e]>t?s=a:i[e]<t&&(o=a+1)}}return-1}xp.search=WE;function Cz(r,t,e){if(e===void 0&&(e="ticks"),r.length){var o=WE(r,t[e],e);r.splice(o+1,0,t)}else r.push(t)}xp.insert=Cz});var cd=Bt(vs=>{"use strict";Object.defineProperty(vs,"__esModule",{value:!0});vs.Header=vs.keySignatureKeys=void 0;var Fx=Dx(),pd=new WeakMap;vs.keySignatureKeys=["Cb","Gb","Db","Ab","Eb","Bb","F","C","G","D","A","E","B","F#","C#"];var Tz=(function(){function r(t){var e=this;if(this.tempos=[],this.timeSignatures=[],this.keySignatures=[],this.meta=[],this.name="",pd.set(this,480),t){pd.set(this,t.header.ticksPerBeat),t.tracks.forEach(function(n){n.forEach(function(s){s.meta&&(s.type==="timeSignature"?e.timeSignatures.push({ticks:s.absoluteTime,timeSignature:[s.numerator,s.denominator]}):s.type==="setTempo"?e.tempos.push({bpm:6e7/s.microsecondsPerBeat,ticks:s.absoluteTime}):s.type==="keySignature"&&e.keySignatures.push({key:vs.keySignatureKeys[s.key+7],scale:s.scale===0?"major":"minor",ticks:s.absoluteTime}))})});var o=0;t.tracks[0].forEach(function(n){o+=n.deltaTime,n.meta&&(n.type==="trackName"?e.name=n.text:(n.type==="text"||n.type==="cuePoint"||n.type==="marker"||n.type==="lyrics")&&e.meta.push({text:n.text,ticks:o,type:n.type}))}),this.update()}}return r.prototype.update=function(){var t=this,e=0,o=0;this.tempos.sort(function(n,s){return n.ticks-s.ticks}),this.tempos.forEach(function(n,s){var a=s>0?t.tempos[s-1].bpm:t.tempos[0].bpm,i=n.ticks/t.ppq-o,p=60/a*i;n.time=p+e,e=n.time,o+=i}),this.timeSignatures.sort(function(n,s){return n.ticks-s.ticks}),this.timeSignatures.forEach(function(n,s){var a=s>0?t.timeSignatures[s-1]:t.timeSignatures[0],i=(n.ticks-a.ticks)/t.ppq,p=i/a.timeSignature[0]/(a.timeSignature[1]/4);a.measures=a.measures||0,n.measures=p+a.measures})},r.prototype.ticksToSeconds=function(t){var e=(0,Fx.search)(this.tempos,t);if(e!==-1){var o=this.tempos[e],n=o.time,s=(t-o.ticks)/this.ppq;return n+60/o.bpm*s}else{var a=t/this.ppq;return 60/120*a}},r.prototype.ticksToMeasures=function(t){var e=(0,Fx.search)(this.timeSignatures,t);if(e!==-1){var o=this.timeSignatures[e],n=(t-o.ticks)/this.ppq;return o.measures+n/(o.timeSignature[0]/o.timeSignature[1])/4}else return t/this.ppq/4},Object.defineProperty(r.prototype,"ppq",{get:function(){return pd.get(this)},enumerable:!1,configurable:!0}),r.prototype.secondsToTicks=function(t){var e=(0,Fx.search)(this.tempos,t,"time");if(e!==-1){var o=this.tempos[e],n=o.time,s=t-n,a=s/(60/o.bpm);return Math.round(o.ticks+a*this.ppq)}else{var i=t/.5;return Math.round(i*this.ppq)}},r.prototype.toJSON=function(){return{keySignatures:this.keySignatures,meta:this.meta,name:this.name,ppq:this.ppq,tempos:this.tempos.map(function(t){return{bpm:t.bpm,ticks:t.ticks}}),timeSignatures:this.timeSignatures}},r.prototype.fromJSON=function(t){this.name=t.name,this.tempos=t.tempos.map(function(e){return Object.assign({},e)}),this.timeSignatures=t.timeSignatures.map(function(e){return Object.assign({},e)}),this.keySignatures=t.keySignatures.map(function(e){return Object.assign({},e)}),this.meta=t.meta.map(function(e){return Object.assign({},e)}),pd.set(this,t.ppq),this.update()},r.prototype.setTempo=function(t){this.tempos=[{bpm:t,ticks:0}],this.update()},r})();vs.Header=Tz});var _x=Bt(dr=>{"use strict";Object.defineProperty(dr,"__esModule",{value:!0});dr.ControlChange=dr.controlChangeIds=dr.controlChangeNames=void 0;dr.controlChangeNames={1:"modulationWheel",2:"breath",4:"footController",5:"portamentoTime",7:"volume",8:"balance",10:"pan",64:"sustain",65:"portamentoTime",66:"sostenuto",67:"softPedal",68:"legatoFootswitch",84:"portamentoControl"};dr.controlChangeIds=Object.keys(dr.controlChangeNames).reduce(function(r,t){return r[dr.controlChangeNames[t]]=t,r},{});var Ax=new WeakMap,HE=new WeakMap,wz=(function(){function r(t,e){Ax.set(this,e),HE.set(this,t.controllerType),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(r.prototype,"number",{get:function(){return HE.get(this)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"name",{get:function(){return dr.controlChangeNames[this.number]?dr.controlChangeNames[this.number]:null},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var t=Ax.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=Ax.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{number:this.number,ticks:this.ticks,time:this.time,value:this.value}},r})();dr.ControlChange=wz});var qE=Bt(ld=>{"use strict";Object.defineProperty(ld,"__esModule",{value:!0});ld.createControlChanges=void 0;var ud=_x();function Iz(){return new Proxy({},{get:function(r,t){if(r[t])return r[t];if(ud.controlChangeIds.hasOwnProperty(t))return r[ud.controlChangeIds[t]]},set:function(r,t,e){return ud.controlChangeIds.hasOwnProperty(t)?r[ud.controlChangeIds[t]]=e:r[t]=e,!0}})}ld.createControlChanges=Iz});var KE=Bt(md=>{"use strict";Object.defineProperty(md,"__esModule",{value:!0});md.PitchBend=void 0;var Ox=new WeakMap,Sz=(function(){function r(t,e){Ox.set(this,e),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(r.prototype,"time",{get:function(){var t=Ox.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=Ox.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{ticks:this.ticks,time:this.time,value:this.value}},r})();md.PitchBend=Sz});var jE=Bt(Wo=>{"use strict";Object.defineProperty(Wo,"__esModule",{value:!0});Wo.DrumKitByPatchID=Wo.InstrumentFamilyByID=Wo.instrumentByPatchID=void 0;Wo.instrumentByPatchID=["acoustic grand piano","bright acoustic piano","electric grand piano","honky-tonk piano","electric piano 1","electric piano 2","harpsichord","clavi","celesta","glockenspiel","music box","vibraphone","marimba","xylophone","tubular bells","dulcimer","drawbar organ","percussive organ","rock organ","church organ","reed organ","accordion","harmonica","tango accordion","acoustic guitar (nylon)","acoustic guitar (steel)","electric guitar (jazz)","electric guitar (clean)","electric guitar (muted)","overdriven guitar","distortion guitar","guitar harmonics","acoustic bass","electric bass (finger)","electric bass (pick)","fretless bass","slap bass 1","slap bass 2","synth bass 1","synth bass 2","violin","viola","cello","contrabass","tremolo strings","pizzicato strings","orchestral harp","timpani","string ensemble 1","string ensemble 2","synthstrings 1","synthstrings 2","choir aahs","voice oohs","synth voice","orchestra hit","trumpet","trombone","tuba","muted trumpet","french horn","brass section","synthbrass 1","synthbrass 2","soprano sax","alto sax","tenor sax","baritone sax","oboe","english horn","bassoon","clarinet","piccolo","flute","recorder","pan flute","blown bottle","shakuhachi","whistle","ocarina","lead 1 (square)","lead 2 (sawtooth)","lead 3 (calliope)","lead 4 (chiff)","lead 5 (charang)","lead 6 (voice)","lead 7 (fifths)","lead 8 (bass + lead)","pad 1 (new age)","pad 2 (warm)","pad 3 (polysynth)","pad 4 (choir)","pad 5 (bowed)","pad 6 (metallic)","pad 7 (halo)","pad 8 (sweep)","fx 1 (rain)","fx 2 (soundtrack)","fx 3 (crystal)","fx 4 (atmosphere)","fx 5 (brightness)","fx 6 (goblins)","fx 7 (echoes)","fx 8 (sci-fi)","sitar","banjo","shamisen","koto","kalimba","bag pipe","fiddle","shanai","tinkle bell","agogo","steel drums","woodblock","taiko drum","melodic tom","synth drum","reverse cymbal","guitar fret noise","breath noise","seashore","bird tweet","telephone ring","helicopter","applause","gunshot"];Wo.InstrumentFamilyByID=["piano","chromatic percussion","organ","guitar","bass","strings","ensemble","brass","reed","pipe","synth lead","synth pad","synth effects","world","percussive","sound effects"];Wo.DrumKitByPatchID={0:"standard kit",8:"room kit",16:"power kit",24:"electronic kit",25:"tr-808 kit",32:"jazz kit",40:"brush kit",48:"orchestra kit",56:"sound fx kit"}});var YE=Bt(dd=>{"use strict";Object.defineProperty(dd,"__esModule",{value:!0});dd.Instrument=void 0;var fd=jE(),XE=new WeakMap,vz=(function(){function r(t,e){if(this.number=0,XE.set(this,e),this.number=0,t){var o=t.find(function(n){return n.type==="programChange"});o&&(this.number=o.programNumber)}}return Object.defineProperty(r.prototype,"name",{get:function(){return this.percussion?fd.DrumKitByPatchID[this.number]:fd.instrumentByPatchID[this.number]},set:function(t){var e=fd.instrumentByPatchID.indexOf(t);e!==-1&&(this.number=e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"family",{get:function(){return this.percussion?"drums":fd.InstrumentFamilyByID[Math.floor(this.number/8)]},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"percussion",{get:function(){var t=XE.get(this);return t.channel===9},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{family:this.family,number:this.number,name:this.name}},r.prototype.fromJSON=function(t){this.number=t.number},r})();dd.Instrument=vz});var QE=Bt(hd=>{"use strict";Object.defineProperty(hd,"__esModule",{value:!0});hd.Note=void 0;function Nz(r){var t=Math.floor(r/12)-1;return ZE(r)+t.toString()}function ZE(r){var t=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],e=r%12;return t[e]}function kz(r){var t=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];return t.indexOf(r)}var Ez=(function(){var r=/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i,t={cbb:-2,cb:-1,c:0,"c#":1,cx:2,dbb:0,db:1,d:2,"d#":3,dx:4,ebb:2,eb:3,e:4,"e#":5,ex:6,fbb:3,fb:4,f:5,"f#":6,fx:7,gbb:5,gb:6,g:7,"g#":8,gx:9,abb:7,ab:8,a:9,"a#":10,ax:11,bbb:9,bb:10,b:11,"b#":12,bx:13};return function(e){var o=r.exec(e),n=o[1],s=o[2],a=t[n.toLowerCase()];return a+(parseInt(s,10)+1)*12}})(),yp=new WeakMap,$z=(function(){function r(t,e,o){yp.set(this,o),this.midi=t.midi,this.velocity=t.velocity,this.noteOffVelocity=e.velocity,this.ticks=t.ticks,this.durationTicks=e.ticks-t.ticks}return Object.defineProperty(r.prototype,"name",{get:function(){return Nz(this.midi)},set:function(t){this.midi=Ez(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"octave",{get:function(){return Math.floor(this.midi/12)-1},set:function(t){var e=t-this.octave;this.midi+=e*12},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"pitch",{get:function(){return ZE(this.midi)},set:function(t){this.midi=12*(this.octave+1)+kz(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var t=yp.get(this);return t.ticksToSeconds(this.ticks+this.durationTicks)-t.ticksToSeconds(this.ticks)},set:function(t){var e=yp.get(this),o=e.secondsToTicks(this.time+t);this.durationTicks=o-this.ticks},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var t=yp.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=yp.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"bars",{get:function(){var t=yp.get(this);return t.ticksToMeasures(this.ticks)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{duration:this.duration,durationTicks:this.durationTicks,midi:this.midi,name:this.name,ticks:this.ticks,time:this.time,velocity:this.velocity}},r})();hd.Note=$z});var Lx=Bt(xd=>{"use strict";Object.defineProperty(xd,"__esModule",{value:!0});xd.Track=void 0;var Px=Dx(),Rz=_x(),Dz=qE(),Fz=KE(),JE=YE(),Az=QE(),gd=new WeakMap,_z=(function(){function r(t,e){var o=this;if(this.name="",this.notes=[],this.controlChanges=(0,Dz.createControlChanges)(),this.pitchBends=[],gd.set(this,e),t){var n=t.find(function(m){return m.type==="trackName"});this.name=n?n.text:""}if(this.instrument=new JE.Instrument(t,this),this.channel=0,t){for(var s=t.filter(function(m){return m.type==="noteOn"}),a=t.filter(function(m){return m.type==="noteOff"}),i=function(){var m=s.shift();p.channel=m.channel;var f=a.findIndex(function(g){return g.noteNumber===m.noteNumber&&g.absoluteTime>=m.absoluteTime});if(f!==-1){var d=a.splice(f,1)[0];p.addNote({durationTicks:d.absoluteTime-m.absoluteTime,midi:m.noteNumber,noteOffVelocity:d.velocity/127,ticks:m.absoluteTime,velocity:m.velocity/127})}},p=this;s.length;)i();var c=t.filter(function(m){return m.type==="controller"});c.forEach(function(m){o.addCC({number:m.controllerType,ticks:m.absoluteTime,value:m.value/127})});var u=t.filter(function(m){return m.type==="pitchBend"});u.forEach(function(m){o.addPitchBend({ticks:m.absoluteTime,value:m.value/Math.pow(2,13)})});var l=t.find(function(m){return m.type==="endOfTrack"});this.endOfTrackTicks=l!==void 0?l.absoluteTime:void 0}}return r.prototype.addNote=function(t){var e=gd.get(this),o=new Az.Note({midi:0,ticks:0,velocity:1},{ticks:0,velocity:0},e);return Object.assign(o,t),(0,Px.insert)(this.notes,o,"ticks"),this},r.prototype.addCC=function(t){var e=gd.get(this),o=new Rz.ControlChange({controllerType:t.number},e);return delete t.number,Object.assign(o,t),Array.isArray(this.controlChanges[o.number])||(this.controlChanges[o.number]=[]),(0,Px.insert)(this.controlChanges[o.number],o,"ticks"),this},r.prototype.addPitchBend=function(t){var e=gd.get(this),o=new Fz.PitchBend({},e);return Object.assign(o,t),(0,Px.insert)(this.pitchBends,o,"ticks"),this},Object.defineProperty(r.prototype,"duration",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].time+this.notes[this.notes.length-1].duration,e=0;e<this.notes.length-1;e++){var o=this.notes[e].time+this.notes[e].duration;t<o&&(t=o)}return t},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].ticks+this.notes[this.notes.length-1].durationTicks,e=0;e<this.notes.length-1;e++){var o=this.notes[e].ticks+this.notes[e].durationTicks;t<o&&(t=o)}return t},enumerable:!1,configurable:!0}),r.prototype.fromJSON=function(t){var e=this;this.name=t.name,this.channel=t.channel,this.instrument=new JE.Instrument(void 0,this),this.instrument.fromJSON(t.instrument),t.endOfTrackTicks!==void 0&&(this.endOfTrackTicks=t.endOfTrackTicks);for(var o in t.controlChanges)t.controlChanges[o]&&t.controlChanges[o].forEach(function(n){e.addCC({number:n.number,ticks:n.ticks,value:n.value})});t.notes.forEach(function(n){e.addNote({durationTicks:n.durationTicks,midi:n.midi,ticks:n.ticks,velocity:n.velocity})})},r.prototype.toJSON=function(){for(var t={},e=0;e<127;e++)this.controlChanges.hasOwnProperty(e)&&(t[e]=this.controlChanges[e].map(function(n){return n.toJSON()}));var o={channel:this.channel,controlChanges:t,pitchBends:this.pitchBends.map(function(n){return n.toJSON()}),instrument:this.instrument.toJSON(),name:this.name,notes:this.notes.map(function(n){return n.toJSON()})};return this.endOfTrackTicks!==void 0&&(o.endOfTrackTicks=this.endOfTrackTicks),o},r})();xd.Track=_z});var e$=Bt(Bx=>{"use strict";Object.defineProperty(Bx,"__esModule",{value:!0});function Oz(r){var t=[];return t$(r,t),t}Bx.flatten=Oz;function t$(r,t){for(var e=0;e<r.length;e++){var o=r[e];Array.isArray(o)?t$(o,t):t.push(o)}}});var r$=Bt(bp=>{"use strict";var Ho=bp&&bp.__spreadArray||function(r,t,e){if(e||arguments.length===2)for(var o=0,n=t.length,s;o<n;o++)(s||!(o in t))&&(s||(s=Array.prototype.slice.call(t,0,o)),s[o]=t[o]);return r.concat(s||Array.prototype.slice.call(t))};Object.defineProperty(bp,"__esModule",{value:!0});bp.encode=void 0;var Pz=Rx(),Lz=cd(),Bz=e$();function Mz(r,t){return[{absoluteTime:r.ticks,channel:t,deltaTime:0,noteNumber:r.midi,type:"noteOn",velocity:Math.floor(r.velocity*127)},{absoluteTime:r.ticks+r.durationTicks,channel:t,deltaTime:0,noteNumber:r.midi,type:"noteOff",velocity:Math.floor(r.noteOffVelocity*127)}]}function Vz(r){return(0,Bz.flatten)(r.notes.map(function(t){return Mz(t,r.channel)}))}function Gz(r,t){return{absoluteTime:r.ticks,channel:t,controllerType:r.number,deltaTime:0,type:"controller",value:Math.floor(r.value*127)}}function Uz(r){for(var t=[],e=0;e<127;e++)r.controlChanges.hasOwnProperty(e)&&r.controlChanges[e].forEach(function(o){t.push(Gz(o,r.channel))});return t}function zz(r,t){return{absoluteTime:r.ticks,channel:t,deltaTime:0,type:"pitchBend",value:r.value}}function Wz(r){var t=[];return r.pitchBends.forEach(function(e){t.push(zz(e,r.channel))}),t}function Hz(r){return{absoluteTime:0,channel:r.channel,deltaTime:0,programNumber:r.instrument.number,type:"programChange"}}function qz(r){return{absoluteTime:0,deltaTime:0,meta:!0,text:r,type:"trackName"}}function Kz(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,microsecondsPerBeat:Math.floor(6e7/r.bpm),type:"setTempo"}}function jz(r){return{absoluteTime:r.ticks,deltaTime:0,denominator:r.timeSignature[1],meta:!0,metronome:24,numerator:r.timeSignature[0],thirtyseconds:8,type:"timeSignature"}}function Xz(r){var t=Lz.keySignatureKeys.indexOf(r.key);return{absoluteTime:r.ticks,deltaTime:0,key:t+7,meta:!0,scale:r.scale==="major"?0:1,type:"keySignature"}}function Yz(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,text:r.text,type:r.type}}function Zz(r){var t={header:{format:1,numTracks:r.tracks.length+1,ticksPerBeat:r.header.ppq},tracks:Ho([Ho(Ho(Ho(Ho([{absoluteTime:0,deltaTime:0,meta:!0,text:r.header.name,type:"trackName"}],r.header.keySignatures.map(function(e){return Xz(e)}),!0),r.header.meta.map(function(e){return Yz(e)}),!0),r.header.tempos.map(function(e){return Kz(e)}),!0),r.header.timeSignatures.map(function(e){return jz(e)}),!0)],r.tracks.map(function(e){return Ho(Ho(Ho([qz(e.name),Hz(e)],Vz(e),!0),Uz(e),!0),Wz(e),!0)}),!0)};return t.tracks=t.tracks.map(function(e){e=e.sort(function(n,s){return n.absoluteTime-s.absoluteTime});var o=0;return e.forEach(function(n){n.deltaTime=n.absoluteTime-o,o=n.absoluteTime,delete n.absoluteTime}),e.push({deltaTime:0,meta:!0,type:"endOfTrack"}),e}),new Uint8Array((0,Pz.writeMidi)(t))}bp.encode=Zz});var n$=Bt(hr=>{"use strict";var Qz=hr&&hr.__awaiter||function(r,t,e,o){function n(s){return s instanceof e?s:new e(function(a){a(s)})}return new(e||(e=Promise))(function(s,a){function i(u){try{c(o.next(u))}catch(l){a(l)}}function p(u){try{c(o.throw(u))}catch(l){a(l)}}function c(u){u.done?s(u.value):n(u.value).then(i,p)}c((o=o.apply(r,t||[])).next())})},Jz=hr&&hr.__generator||function(r,t){var e={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},o,n,s,a;return a={next:i(0),throw:i(1),return:i(2)},typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function i(c){return function(u){return p([c,u])}}function p(c){if(o)throw new TypeError("Generator is already executing.");for(;e;)try{if(o=1,n&&(s=c[0]&2?n.return:c[0]?n.throw||((s=n.return)&&s.call(n),0):n.next)&&!(s=s.call(n,c[1])).done)return s;switch(n=0,s&&(c=[c[0]&2,s.value]),c[0]){case 0:case 1:s=c;break;case 4:return e.label++,{value:c[1],done:!1};case 5:e.label++,n=c[1],c=[0];continue;case 7:c=e.ops.pop(),e.trys.pop();continue;default:if(s=e.trys,!(s=s.length>0&&s[s.length-1])&&(c[0]===6||c[0]===2)){e=0;continue}if(c[0]===3&&(!s||c[1]>s[0]&&c[1]<s[3])){e.label=c[1];break}if(c[0]===6&&e.label<s[1]){e.label=s[1],s=c;break}if(s&&e.label<s[2]){e.label=s[2],e.ops.push(c);break}s[2]&&e.ops.pop(),e.trys.pop();continue}c=t.call(r,e)}catch(u){c=[6,u],n=0}finally{o=s=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}};Object.defineProperty(hr,"__esModule",{value:!0});hr.Header=hr.Track=hr.Midi=void 0;var tW=Rx(),o$=cd(),Mx=Lx(),eW=r$(),rW=(function(){function r(t){var e=this,o=null;if(t){var n=t instanceof ArrayBuffer?new Uint8Array(t):t;o=(0,tW.parseMidi)(n),o.tracks.forEach(function(s){var a=0;s.forEach(function(i){a+=i.deltaTime,i.absoluteTime=a})}),o.tracks=sW(o.tracks)}this.header=new o$.Header(o),this.tracks=[],t&&(this.tracks=o.tracks.map(function(s){return new Mx.Track(s,e.header)}),o.header.format===1&&this.tracks[0].duration===0&&this.tracks.shift())}return r.fromUrl=function(t){return Qz(this,void 0,void 0,function(){var e,o;return Jz(this,function(n){switch(n.label){case 0:return[4,fetch(t)];case 1:return e=n.sent(),e.ok?[4,e.arrayBuffer()]:[3,3];case 2:return o=n.sent(),[2,new r(o)];case 3:throw new Error("Could not load '".concat(t,"'"))}})})},Object.defineProperty(r.prototype,"name",{get:function(){return this.header.name},set:function(t){this.header.name=t},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var t=this.tracks.map(function(e){return e.duration});return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){var t=this.tracks.map(function(e){return e.durationTicks});return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),r.prototype.addTrack=function(){var t=new Mx.Track(void 0,this.header);return this.tracks.push(t),t},r.prototype.toArray=function(){return(0,eW.encode)(this)},r.prototype.toJSON=function(){return{header:this.header.toJSON(),tracks:this.tracks.map(function(t){return t.toJSON()})}},r.prototype.fromJSON=function(t){var e=this;this.header=new o$.Header,this.header.fromJSON(t.header),this.tracks=t.tracks.map(function(o){var n=new Mx.Track(void 0,e.header);return n.fromJSON(o),n})},r.prototype.clone=function(){var t=new r;return t.fromJSON(this.toJSON()),t},r})();hr.Midi=rW;var oW=Lx();Object.defineProperty(hr,"Track",{enumerable:!0,get:function(){return oW.Track}});var nW=cd();Object.defineProperty(hr,"Header",{enumerable:!0,get:function(){return nW.Header}});function sW(r){for(var t=[],e=0;e<r.length;e++)for(var o=t.length,n=new Map,s=Array(16).fill(0),a=0,i=r[e];a<i.length;a++){var p=i[a],c=o,u=p.channel;if(u!==void 0){p.type==="programChange"&&(s[u]=p.programNumber);var l=s[u],m="".concat(l," ").concat(u);n.has(m)?c=n.get(m):(c=o+n.size,n.set(m,c))}t[c]||t.push([]),t[c].push(p)}return t}});var Ko=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Xr=class{refCount(t){return We("refCount")}incRef(t){return We("incRef")}timerAvailable(){return!0}time(t){return We("time")}read(t){return We("read")}readSync(t){return We("readSync")}readToGPU(t,e){return We("readToGPU")}numDataIds(){return We("numDataIds")}disposeData(t,e){return We("disposeData")}write(t,e,o){return We("write")}move(t,e,o,n,s){return We("move")}memory(){return We("memory")}floatPrecision(){return We("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return We("dispose")}};function We(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function zx(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Ic(r,t,e)}function x$(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Ic(r,e,o),Ic(t,e,o)}function Ns(r,t,e){return Math.max(r,Math.min(t,e))}function y$(r){return r%2===0?r:r+1}function Ic(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function b$(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function C$(r,t){let e=Math.random();return t*e+(1-e)*r}function T$(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Xt(r,t,e=""){E(Qe(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function He(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function xo(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||Ae(r)&&!e)for(let o=0;o<r.length;++o)xo(r[o],t,e);else t.push(r);return t}function Ct(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function w$(r){return r.length===0}function Qe(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Yr(r){return r%1===0}function I$(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function S$(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function v$(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return zx(t),t}function Xo(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function N$(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o(i,p)};i()})}function k$(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function yo(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>Yr(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Id(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:yo(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function Sd(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function vd(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Nd(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function kd(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function E$(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Ae(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function Sc(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Ed(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function ks(r){return typeof r=="string"||r instanceof String}function Wx(r){return typeof r=="boolean"}function Hx(r){return typeof r=="number"}function Es(r){return Array.isArray(r)?Es(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Hx(r)?"float32":ks(r)?"string":Wx(r)?"bool":"float32"}function vc(r){return!!(r&&r.constructor&&r.call&&r.apply)}function $s(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function kr(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function qx(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,c)=>p*c)*(o?2:1);for(let p=0;p<s;p++)n[p]=qx(r+p*i,a,e,o)}return n}function jo(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return qx(0,r,t,e)}function Tp(r,t){let e=Rs(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Rs(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function $$(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return jo(r,new Float32Array(e));if(t==="int32")return jo(r,new Int32Array(e));if(t==="bool")return jo(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function wp(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function R$(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function D$(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Ip(r){return r&&r.then&&typeof r.then=="function"}var Kx="tfjsflags",Sp=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=A$,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Ip(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);Kx in t&&t[Kx].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=O$(n,s)})}};function A$(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(_$(t,o[0],o[1]),o.join("="))),t}function _$(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function O$(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function _(){return $d}var $d=null;function jx(r){$d=r}var Rd;function Dd(){if(Rd==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Rd=r}return Rd}function P$(){let r=Dd();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function vp(r,t){let e=P$();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var Yo="Acos",Zo="Acosh";var Ds="AddN";var Fs="ArgMax",As="ArgMin",Qo="Asin",Jo="Asinh",tn="Atan",en="Atanh",rn="Atan2",_s="AvgPool",Nc="AvgPoolGrad",Os="AvgPool3D",kc="AvgPool3DGrad",Ps="BatchMatMul",Ls="BatchToSpaceND",Bs="Bincount";var Ms="BroadcastArgs",bo="Cast",on="Ceil",nn="ClipByValue",Vs="Complex",Gs="ComplexAbs",Us="Concat",zs="Conv2D",Ws="Conv2DBackpropFilter",Hs="Conv2DBackpropInput",qs="Conv3D",Ec="Conv3DBackpropFilterV2",Ks="Conv3DBackpropInputV2";var sn="Cosh",js="Cumprod",Xs="Cumsum",Ys="CropAndResize",Zs="DenseBincount",Qs="DepthToSpace",Js="DepthwiseConv2dNative",ta="DepthwiseConv2dNativeBackpropFilter",ea="DepthwiseConv2dNativeBackpropInput",ra="Diag",oa="Dilation2D",Fd="Dilation2DBackpropInput",Ad="Dilation2DBackpropFilter",an="RealDiv",na="Einsum";var $c="EluGrad";var pn="Equal";var sa="ExpandDims",cn="Expm1";var aa="Fill",ia="FlipLeftRight",un="Floor",ln="FloorDiv",pa="FusedBatchNorm",ca="GatherV2",ua="GatherNd",mn="Greater",fn="GreaterEqual",Co="Identity",la="IFFT",ma="Imag",dn="IsFinite",hn="IsInf",gn="IsNan",fa="LeakyRelu",xn="Less",yn="LessEqual",da="LinSpace";var bn="Log1p",Cn="LogicalAnd",Tn="LogicalNot",wn="LogicalOr";var Rc="LRNGrad";var In="Maximum",ha="MaxPool",Dc="MaxPoolGrad",ga="MaxPool3D",Fc="MaxPool3DGrad",xa="MaxPoolWithArgmax",ya="Mean";var Sn="Minimum",ba="MirrorPad";var Ca="Multinomial",vn="Multiply";var Nn="NotEqual",Ta="NonMaxSuppressionV3",wa="NonMaxSuppressionV4",Ia="NonMaxSuppressionV5",Sa="OnesLike",va="OneHot",Na="Pack",ka="PadV2";var Ea="Prelu",$a="Prod",Ra="RaggedGather",Da="RaggedTensorToTensor",Fa="Range",Aa="Real",kn="Reciprocal",En="Relu",_a="Reshape",Oa="ResizeNearestNeighbor",Ac="ResizeNearestNeighborGrad",Pa="ResizeBilinear",_c="ResizeBilinearGrad",$n="Relu6",La="Reverse",Rn="Round",Dn="Rsqrt",Ba="ScatterNd",Ma="SearchSorted",Va="Select",Fn="Selu",Ga="Slice";var An="Sinh",_n="Sign",On="Sigmoid",Pn="Softplus",Ln="Sqrt";var Ua="SpaceToBatchND",za="SplitV",Wa="Softmax",Ha="SparseFillEmptyRows",qa="SparseReshape",Ka="SparseSegmentMean",ja="SparseSegmentSum",Xa="SparseToDense",Bn="SquaredDifference",Oc="Square",Ya="StridedSlice",Za="StringNGrams",Qa="StringSplit",Ja="StringToHashBucketFast";var Mn="Tanh",To="Tile",ti="TopK",ei="Transform",wo="Transpose",ri="Unique",oi="Unpack",ni="UnsortedSegmentSum";var si="ZerosLike",Vn="Step",Xx="FromPixels",ai="RotateWithOffset",Gn="_FusedMatMul",Un="FusedConv2D",zn="FusedDepthwiseConv2D";function Zr(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(...r)}function L$(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.log(...r)}var Pc=vp("kernelRegistry",()=>new Map),B$=vp("gradRegistry",()=>new Map);function _d(r,t){let e=Zx(r,t);return Pc.get(e)}function Od(r){return B$.get(r)}function Pd(r){let t=Pc.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function Lc(r){let{kernelName:t,backendName:e}=r,o=Zx(t,e);Pc.has(o)&&Zr(`The kernel '${t}' for backend '${e}' is already registered`),Pc.set(o,r)}function Zx(r,t){return`${t}_${r}`}var y={};At(y,{arraysEqual:()=>Qe,assert:()=>E,assertNonNegativeIntegerDimensions:()=>wp,assertNonNull:()=>He,assertShapesMatch:()=>Xt,bytesFromStringArray:()=>Ed,bytesPerElement:()=>Sc,checkConversionForErrors:()=>Nd,clamp:()=>Ns,computeStrides:()=>kr,createScalarValue:()=>H$,createShuffledIndices:()=>v$,decodeString:()=>li,distSquared:()=>T$,encodeString:()=>ui,fetch:()=>K$,fingerPrint64:()=>W$,flatten:()=>xo,getArrayFromDType:()=>vd,getTypedArrayFromDType:()=>Sd,hasEncodingLoss:()=>E$,hexToLong:()=>Np,indexToLoc:()=>D$,inferDtype:()=>Es,inferFromImplicitShape:()=>k$,isBoolean:()=>Wx,isFunction:()=>vc,isInt:()=>Yr,isNumber:()=>Hx,isPromise:()=>Ip,isScalarShape:()=>w$,isString:()=>ks,isTypedArray:()=>Ae,isValidDtype:()=>kd,locToIndex:()=>R$,makeOnesTypedArray:()=>Tp,makeZerosNestedTypedArray:()=>$$,makeZerosTypedArray:()=>Rs,nearestDivisor:()=>$s,nearestLargerEven:()=>y$,now:()=>jn,parseAxisParam:()=>yo,randUniform:()=>C$,repeatedTry:()=>N$,rightPad:()=>Xo,shuffle:()=>zx,shuffleCombo:()=>x$,sizeFromShape:()=>Ct,sizeToSquarishShape:()=>S$,squeezeShape:()=>Id,sum:()=>b$,swap:()=>Ic,tanh:()=>I$,toNestedArray:()=>jo,toTypedArray:()=>ci});var Vd=wc(py());var Kn=Vd.default||Vd;function Np(r){return Kn.fromString(r,!0,16)}var uy=Np("c3a5c85c97cb3127"),qn=Np("b492b66fbe98f273"),we=Np("9ae16a3b2f90404f");function Md(r){return r.xor(r.shru(47))}function ly(r,t,e){let o=r.slice(t,t+e);return Kn.fromBytes(Array.from(o),!0,!0)}function Mt(r,t){return ly(r,t,8)}function cy(r,t){return ly(r,t,4)}function ie(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Io(r,t,e=Np("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function V$(r,t,e,o,n,s){n=n.add(r),s=ie(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(ie(n,44)),[n.add(o),s.add(a)]}function Mc(r,t,e,o){return V$(Mt(r,t),Mt(r,t+8),Mt(r,t+16),Mt(r,t+24),e,o)}function G$(r,t=r.length){if(t>=8){let e=we.add(t*2),o=Mt(r,0).add(we),n=Mt(r,t-8),s=ie(n,37).mul(e).add(o),a=ie(o,25).add(n).mul(e);return Io(s,a,e)}if(t>=4){let e=we.add(t*2),o=cy(r,0);return Io(o.shl(3).add(t),cy(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return Md(we.mul(s).xor(uy.mul(a))).mul(we)}return we}function U$(r,t=r.length){let e=we.add(t*2),o=Mt(r,0).mul(qn),n=Mt(r,8),s=Mt(r,t-8).mul(e),a=Mt(r,t-16).mul(we);return Io(ie(o.add(n),43).add(ie(s,30)).add(a),o.add(ie(n.add(we),18)).add(s),e)}function z$(r,t=r.length){let e=we.add(t*2),o=Mt(r,0).mul(we),n=Mt(r,8),s=Mt(r,t-8).mul(e),a=Mt(r,t-16).mul(we),i=ie(o.add(n),43).add(ie(s,30)).add(a),p=Io(i,o.add(ie(n.add(we),18)).add(s),e),c=Mt(r,16).mul(e),u=Mt(r,24),l=i.add(Mt(r,t-32)).mul(e),m=p.add(Mt(r,t-24)).mul(e);return Io(ie(c.add(u),43).add(ie(l,30)).add(m),c.add(ie(u.add(o),18)).add(l),e)}function W$(r,t=r.length){let e=Kn.fromNumber(81,!0);if(t<=32)return t<=16?G$(r,t):U$(r,t);if(t<=64)return z$(r,t);let o=e,n=e.mul(qn).add(113),s=Md(n.mul(we).add(113)).mul(we),a=[Kn.UZERO,Kn.UZERO],i=[Kn.UZERO,Kn.UZERO];o=o.mul(we).add(Mt(r,0));let p=0,c=(t-1>>6)*64,u=c+(t-1&63)-63;do o=ie(o.add(n).add(a[0]).add(Mt(r,p+8)),37).mul(qn),n=ie(n.add(a[1]).add(Mt(r,p+48)),42).mul(qn),o=o.xor(i[1]),n=n.add(a[0]).add(Mt(r,p+40)),s=ie(s.add(i[0]),33).mul(qn),a=Mc(r,p,a[1].mul(qn),o.add(i[0])),i=Mc(r,p+32,s.add(i[1]),n.add(Mt(r,p+16))),[s,o]=[o,s],p+=64;while(p!==c);let l=qn.add(s.and(255).shl(1));return p=u,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=ie(o.add(n).add(a[0]).add(Mt(r,p+8)),37).mul(l),n=ie(n.add(a[1]).add(Mt(r,p+48)),42).mul(l),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Mt(r,p+40))),s=ie(s.add(i[0]),33).mul(l),a=Mc(r,p,a[1].mul(l),o.add(i[0])),i=Mc(r,p+32,s.add(i[1]),n.add(Mt(r,p+16))),[s,o]=[o,s],Io(Io(a[0],i[0],l).add(Md(n).mul(uy)).add(s),Io(a[1],i[1],l).add(o),l)}function H$(r,t){return t==="string"?ui(r):ci([r],t)}function q$(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function ci(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=xo(r)),_().getBool("DEBUG")&&Nd(r,t),q$(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function jn(){return _().platform.now()}function K$(r,t){return _().platform.fetch(r,t)}function ui(r,t="utf-8"){return t=t||"utf-8",_().platform.encode(r,t)}function li(r,t="utf-8"){return t=t||"utf-8",_().platform.decode(r,t)}var Vc=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Gd)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=jn();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();a=Promise.resolve({kernelMs:jn()-i})}if(_().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(l=>{j$(l,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(c=>c.kernelMs),extraInfo:a.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};function j$(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Gd=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?Xo(`${n}ms`,9):n.error,p=Xo(t,25),c=e.rank,u=e.size,l=Xo(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${p}	%c${i}	%c${c}D ${l}	%c${u}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function my(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let c=r[p],u=c.inputs;for(let l in u){let m=u[l],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){c.outputs.forEach(g=>o[g.id]=!0),f=!0,n[c.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let c=r[p],u=c.inputs;for(let l=0;l<c.outputs.length;l++)if(s[c.outputs[l].id]){for(let m in u)s[u[m].id]=!0,a[c.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let c=r[p];if(n[c.id]&&a[c.id]){let u={};for(let m in c.inputs){let f=c.inputs[m];o[f.id]&&(u[m]=f)}let l=Object.assign({},c);l.inputs=u,l.outputs=c.outputs,i.push(l)}}return i}function fy(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let c=r[p.id];c!=null?a.push(c):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let c=e(()=>i[p]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[p];if(!Qe(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=c;else{let l=r[u.id];r[u.id]=o(l,c),l.dispose()}}}}var dy=20,kp=3,Ud=7;function hy(r,t,e,o){let n=kr(t),s=X$(r,t,e,n),a=t.length,i=Gc(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(c=>"    "+c).join(`
`)),p.join(`
`)}function X$(r,t,e,o){let n=Ct(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?$p(r):r;if(i>1)for(let c=0;c<n/s;c++){let u=c*s;for(let l=0;l<s;l++)a[l]=Math.max(a[l],Ep(p[u+l],0,e).length)}return a}function Ep(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Ud))} + ${parseFloat(r[1].toFixed(Ud))}j`:ks(r)?o=`'${r}'`:e==="bool"?o=gy(r):o=parseFloat(r.toFixed(Ud)).toString(),Xo(o,t)}function gy(r){return r===0?"false":"true"}function Gc(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let g=$p(r);return[Ep(g[0],0,e)]}return e==="bool"?[gy(r[0])]:[r[0].toString()]}if(p===1){if(i>dy){let h=kp*a,x=Array.from(r.slice(0,h)),b=Array.from(r.slice((i-kp)*a,i*a));return e==="complex64"&&(x=$p(x),b=$p(b)),["["+x.map((w,I)=>Ep(w,n[I],e)).join(", ")+", ..., "+b.map((w,I)=>Ep(w,n[i-kp+I],e)).join(", ")+"]"]}return["["+(e==="complex64"?$p(r):Array.from(r)).map((h,x)=>Ep(h,n[x],e)).join(", ")+"]"]}let c=t.slice(1),u=o.slice(1),l=o[0]*a,m=[];if(i>dy){for(let g=0;g<kp;g++){let h=g*l,x=h+l;m.push(...Gc(r.slice(h,x),c,e,u,n,!1))}m.push("...");for(let g=i-kp;g<i;g++){let h=g*l,x=h+l;m.push(...Gc(r.slice(h,x),c,e,u,n,g===i-1))}}else for(let g=0;g<i;g++){let h=g*l,x=h+l;m.push(...Gc(r.slice(h,x),c,e,u,n,g===i-1))}let f=p===2?",":"";m[0]="["+m[0]+f;for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<p;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function $p(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Et=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Ct(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||vd(e,this.size),this.strides=kr(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return yr().makeTensor(this.values,this.shape,this.dtype)}},yr=null,mi=null,Y$=null;function xy(r){yr=r}function yy(r){mi=r}function by(r){Y$=r}var Dt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Ct(t),this.strides=kr(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return mi.buffer(this.shape,this.dtype,t)}bufferSync(){return mi.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return jo(this.shape,t,this.dtype==="complex64")}arraySync(){return jo(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=yr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>li(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),yr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=yr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>li(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await yr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(yr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return mi.print(this,t)}clone(){return this.throwIfDisposed(),mi.clone(this)}toString(t=!1){let e=this.dataSync();return hy(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),mi.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),yr().makeVariable(this,t,e,o)}};Object.defineProperty(Dt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function R(){return vp("Tensor",()=>Dt)}R();var So=class extends Dt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Qe(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);yr().disposeTensor(this),this.dataId=t.dataId,yr().incRef(this,null)}dispose(){yr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(So,Symbol.hasInstance,{value:r=>r instanceof Dt&&r.assign!=null&&r.assign instanceof Function});var zd;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(zd||(zd={}));var Wd;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Wd||(Wd={}));var Hd;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Hd||(Hd={}));var qd;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(qd||(qd={}));var Kd;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Kd||(Kd={}));var Z$={float32:qd,int32:Wd,bool:Hd,complex64:Kd};function Qt(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return Z$[r][t]}function Xn(r){return Qt(r,"int32")}function dt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Qt(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function Cy(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function Uc(r){let t=[];return Ty(r,t,new Set),t}function Ty(r,t,e){if(r==null)return;if(r instanceof Dt){t.push(r);return}if(!Q$(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),Ty(s,t,e))}}function Q$(r){return Array.isArray(r)||typeof r=="object"}function jd(r){return r.kernelName!=null}var zc=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Rp=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new zc}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Zr(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Vc(this.backendInstance),!0}setupRegisteredKernels(){Pd(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Pd(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Xr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Zr(`Initialization of backend ${t} failed`),Zr(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Zr(`Initialization of backend ${t} failed`),Zr(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(Co,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},c={dtype:i};return k.runKernel(bo,p,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(_d(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,c=jd(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(jd(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=_d(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();p=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let w=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,w);let I=w.map(N=>N.rank!=null?N:this.makeTensorFromTensorInfo(N));if(n){let N=this.getTensorsForGradient(d,g,I);o=this.saveTensorsForBackwardMode(N)}return I}}else{let{forwardFunc:d}=t,g=h=>{n&&(o=h.map(x=>this.keep(this.clone(x))))};i=()=>{let h=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,g));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,h,x),x}}let{inputs:u,attrs:l}=t,m=jd(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(c,u,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(c,u,e,m,o,l),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=Od(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(c=>e[c])):i=s.map(c=>e[c]);let p=o.filter((c,u)=>a[u]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&ks(t[0])&&(s=t.map(p=>ui(p)));let a=n.write(s,e,o),i=new Dt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),c=Ed(s);this.state.numBytes+=c-p.bytes,p.bytes=c}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Dt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new So(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Sc(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof So||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Sc(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=Od(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=c=>(c=c.map((u,l)=>{if(u==null){let m=o[l],f=Rs(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(c.length>1?c:c[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Uc(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Dt,()=>"The result y returned by f() must be a tensor.");let a=my(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??J$(s.shape),fy(i,a,c=>this.tidy(c),t2);let p=e.map(c=>i[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return E(vc(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Dt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),E(o.value instanceof Dt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(vc(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let c=o.gradFunc(i,p),u=Array.isArray(c)?c:[c];E(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(u.every(m=>m instanceof Dt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let l={};return u.forEach((m,f)=>{l[f]=()=>m}),l};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=jn(),o=await this.backend.time(t);return o.wallMs=jn()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new zc;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Rp.nextTensorId=0;Rp.nextVariableId=0;function J$(r){let t=Tp(Ct(r),"float32");return k.makeTensor(t,r,"float32")}function Xd(){let r=Dd();if(r._tfengine==null){let t=new Sp(r);r._tfengine=new Rp(t)}return jx(r._tfengine.ENV),xy(()=>r._tfengine),r._tfengine}var k=Xd();function t2(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}var vo={};At(vo,{isBrowser:()=>Zd,isMobile:()=>o2,mockIsMobile:()=>r2});function e2(){return typeof navigator<"u"&&navigator!=null}var Yd;function r2(r){Yd=r}function o2(r){if(Yd!==void 0)return Yd;if(r||e2()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Zd(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Pe=_();Pe.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Pe.registerFlag("IS_BROWSER",()=>Zd());Pe.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Pe.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Pe.registerFlag("PROD",()=>!1);Pe.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Pe.getBool("DEBUG"));Pe.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Pe.registerFlag("IS_TEST",()=>!1);Pe.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);Pe.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Pe.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);Pe.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Pe.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function Ne(r,t){let e=r;if(Ae(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||Ae(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&_().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Iy(r,o,[]),o}function Iy(r,t,e){if(e=e||[],!Array.isArray(r)&&!Ae(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)Iy(r[n],o,e.concat(n))}function wy(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function T(r,t,e,o="numeric"){if(r instanceof Dt)return wy(o,r.dtype,t,e),r;let n=Es(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),wy(o,n,t,e),r==null||!Ae(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=Ne(r,n);!Ae(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?ci(r,n):xo(r,[],!0);return k.makeTensor(i,s,n)}function Zn(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>T(s,`${t}[${a}]`,e,o))}var Qd="__op";function S(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Qd;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return Ip(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function n2(r,t){let e=T(r,"real","complex"),o=T(t,"imag","complex");Xt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(Vs,n)}var ke=S({complex_:n2});function Ie(r,t,e,o){if(o==null&&(o=Es(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!Ae(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){wp(t);let n=Ct(t),s=Ct(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==Ct(t.slice(a)):!0;E(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Ae(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?ci(r,o):xo(r,[],!0),k.makeTensor(r,t,o)}function me(r,t,e){let o=Ne(r,e);return Ie(r,t,o,e)}var Dp={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Wc=4;async function vy(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let c={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let u=new Promise(async l=>{let m=await p.bytes(),f=m.reduce((h,x)=>h+x.length,0)+Wc*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,g),g+=Wc,d.set(x,g),g+=x.length}l(d)});o.push(u)}else o.push(p.data());t!=null&&(c.group=t),e.push(c)}let s=await Promise.all(o);return{data:s2(s),specs:e}}function Hc(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,p=s.shape,c=Ct(p),u;if("quantization"in s){let l=s.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${s.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=Dp[l.dtype],f=r.slice(n,n+c*m),d=l.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){u=new Float32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];u[g]=h*l.scale+l.min}}else if(l.dtype==="float16")o===void 0&&(o=c2()),u=o(d);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(i==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);u=new Int32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];u[g]=Math.round(h*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=c*m}else if(i==="string"){let l=Ct(s.shape);u=[];for(let m=0;m<l;m++){let f=new Uint32Array(r.slice(n,n+Wc))[0];n+=Wc;let d=new Uint8Array(r.slice(n,n+f));u.push(d),n+=f}}else{let l=Dp[i],m=r.slice(n,n+c*l);if(i==="float32")u=new Float32Array(m);else if(i==="int32")u=new Int32Array(m);else if(i==="bool")u=new Uint8Array(m);else if(i==="complex64"){u=new Float32Array(m);let f=new Float32Array(u.length/2),d=new Float32Array(u.length/2);for(let x=0;x<f.length;x++)f[x]=u[x*2],d[x]=u[x*2+1];let g=me(f,p,"float32"),h=me(d,p,"float32");e[a]=ke(g,h),g.dispose(),h.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=c*l}i!=="complex64"&&(e[a]=me(u,p,i))}return e}function s2(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Jd=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Sy(r){return Jd?Buffer.byteLength(r):new Blob([r]).size}function Ny(r){if(Jd)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function ky(r){if(Jd){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function fi(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function th(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function qc(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function eh(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function di(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),eh(r,e,o)}function Er(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:Sy(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:Sy(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Kc(r){let t=[];for(let e of r)t.push(...e.weights);return t}function a2(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function i2(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function p2(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function c2(){let r=a2(),t=i2(),e=p2();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var se=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},Ey=r=>se.registerSaveRouter(r),$y=r=>se.registerLoadRouter(r),Ry=r=>se.getSaveHandlers(r),Dy=(r,t)=>se.getLoadHandlers(r,t);var rh="tensorflowjs",oh=1,Qn="models_store",No="model_info_store";function Fy(){if(!_().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function nh(r){let t=r.result;t.createObjectStore(Qn,{keyPath:"modelPath"}),t.createObjectStore(No,{keyPath:"modelPath"})}var $r=class{constructor(t){if(this.indexedDB=Fy(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(rh,oh);s.onupgradeneeded=()=>nh(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Qn,"readonly"),c=i.objectStore(Qn).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(a.close(),n(c.error)),i.oncomplete=()=>a.close()}else{let i=Er(e),p=a.transaction(No,"readwrite"),c=p.objectStore(No),u=c.put({modelPath:this.modelPath,modelArtifactsInfo:i}),l;u.onsuccess=()=>{l=a.transaction(Qn,"readwrite");let f=l.objectStore(Qn).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{c=p.objectStore(No);let g=c.delete(this.modelPath);g.onsuccess=()=>(a.close(),n(f.error)),g.onerror=h=>(a.close(),n(f.error))}},u.onerror=m=>(a.close(),n(u.error)),p.oncomplete=()=>{l==null?a.close():l.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};$r.URL_SCHEME="indexeddb://";var Ay=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith($r.URL_SCHEME)?u2(r.slice($r.URL_SCHEME.length)):null;se.registerSaveRouter(Ay);se.registerLoadRouter(Ay);function u2(r){return new $r(r)}function l2(r){return r.startsWith($r.URL_SCHEME)?r.slice($r.URL_SCHEME.length):r}var jc=class{constructor(){this.indexedDB=Fy()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(rh,oh);o.onupgradeneeded=()=>nh(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(No,"readonly"),i=s.objectStore(No).getAll();i.onsuccess=()=>{let p={};for(let c of i.result)p[c.modelPath]=c.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=l2(t),new Promise((e,o)=>{let n=this.indexedDB.open(rh,oh);n.onupgradeneeded=()=>nh(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(No,"readwrite"),i=a.objectStore(No),p=i.get(t),c;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=i.delete(t),l=()=>{c=s.transaction(Qn,"readwrite");let f=c.objectStore(Qn).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>o(p.error)};u.onsuccess=l,u.onerror=m=>(l(),s.close(),o(p.error))}},p.onerror=u=>(s.close(),o(p.error)),a.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var Qr="/",hi="tensorflowjs_models",_y="info",m2="model_topology",f2="weight_specs",d2="weight_data",h2="model_metadata";function Oy(r){return{info:[hi,r,_y].join(Qr),topology:[hi,r,m2].join(Qr),weightSpecs:[hi,r,f2].join(Qr),weightData:[hi,r,d2].join(Qr),modelMetadata:[hi,r,h2].join(Qr)}}function Py(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function g2(r){let t=r.split(Qr);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Qr)}function x2(r){return r.startsWith(Rr.URL_SCHEME)?r.slice(Rr.URL_SCHEME.length):r}var Rr=class{constructor(t){if(!_().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=Oy(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Er(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Ny(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw Py(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=ky(a),e}};Rr.URL_SCHEME="localstorage://";var Ly=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Rr.URL_SCHEME)?y2(r.slice(Rr.URL_SCHEME.length)):null;se.registerSaveRouter(Ly);se.registerLoadRouter(Ly);function y2(r){return new Rr(r)}var Xc=class{constructor(){E(_().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=hi+Qr,o=Qr+_y;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=g2(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=x2(t);let e=Oy(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return Py(e),o}};var gi="://",br=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(gi)&&(t=t.slice(0,t.indexOf(gi))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Yc(r){if(r.indexOf(gi)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${br.getSchemes().join(",")}`);return{scheme:r.split(gi)[0],path:r.split(gi)[1]}}async function By(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=se.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=se.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Yc(r).scheme,p=Yc(r).path,c=i===Yc(r).scheme,u=await n.load();e&&c&&await br.getManager(i).removeModel(p);let l=await a.save(u);return e&&!c&&await br.getManager(i).removeModel(p),l.modelArtifactsInfo}async function My(){let r=br.getSchemes(),t={};for(let e of r){let o=await br.getManager(e).listModels();for(let n in o){let s=e+gi+n;t[s]=o[n]}}return t}async function Vy(r){let t=Yc(r);return br.getManager(t.scheme).removeModel(t.path)}async function Gy(r,t){return By(r,t,!1)}async function Uy(r,t){return By(r,t,!0)}var sh=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!_().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(_().get("IS_BROWSER")){_().setPlatform("browser",new sh);try{br.registerManager(Rr.URL_SCHEME,new Xc)}catch{}try{br.registerManager($r.URL_SCHEME,new jc)}catch{}}var b2={importFetch:()=>zy()},ah;var ih=class{constructor(){this.util=Wy(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return _().global.fetch!=null?_().global.fetch(t,e):(ah==null&&(ah=b2.importFetch()),ah(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};_().get("IS_NODE")&&!_().get("IS_BROWSER")&&_().setPlatform("node",new ih);function et(r,t="float32",e){return t=t||"float32",wp(r),new Et(r,t,e)}function C2(r,t){let e=T(r,"x","cast");if(!kd(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(bo,o,n)}var xt=S({cast_:C2});function T2(r){let e={x:T(r,"x","clone","string_or_numeric")};return k.runKernel(Co,e)}var Le=S({clone_:T2});function Zc(r,t=!1){console.log(r.toString(t))}Xd();var w2={buffer:et,cast:xt,clone:Le,print:Zc};yy(w2);var _p={};At(_p,{browserFiles:()=>qy,browserHTTPRequest:()=>Xy,concatenateArrayBuffers:()=>fi,copyModel:()=>Gy,decodeWeights:()=>Hc,encodeWeights:()=>vy,fromMemory:()=>Yy,fromMemorySync:()=>fh,getLoadHandlers:()=>Dy,getModelArtifactsForJSON:()=>di,getModelArtifactsForJSONSync:()=>eh,getModelArtifactsInfoForJSON:()=>Er,getSaveHandlers:()=>Ry,getWeightSpecs:()=>Kc,http:()=>Jc,isHTTPScheme:()=>Qc,listModels:()=>My,loadWeights:()=>Ky,moveModel:()=>Uy,registerLoadRouter:()=>$y,registerSaveRouter:()=>Ey,removeModel:()=>Vy,weightsLoaderFactory:()=>lh,withSaveHandler:()=>Zy,withSaveHandlerSync:()=>Qy});var I2="model",S2=".json",v2=".weights.bin";function Hy(r){return new Promise(t=>setTimeout(t)).then(r)}var xi=class r{constructor(t){if(!_().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=I2),this.modelJsonFileName=t+S2,this.weightDataFileName=t+v2}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=qc(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await Hy(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await Hy(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Er(t)}}}};xi.URL_SCHEME="downloads://";var ph=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=di(s,c=>this.loadWeights(c));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,fi(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>th(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=th(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},N2=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(xi.URL_SCHEME)?k2(r.slice(xi.URL_SCHEME.length)):null;se.registerSaveRouter(N2);function k2(r="model"){return new xi(r)}function qy(r){return new ph(r)}function ch(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=p=>(p.then(c=>{let u=e+ ++n/r.length*(o-e);return t(u),c}),p);function a(p){E(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,c){E(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),E(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),E(c>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${c}`)}return Promise.all(r.map(s))}async function uh(r,t){t==null&&(t={});let e=t.fetchFunc==null?_().platform.fetch:t.fetchFunc,o=r.map(l=>e(l,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await ch(o,t.onProgress,0,.5)).map(l=>l.arrayBuffer());return t.onProgress==null?await Promise.all(i):await ch(i,t.onProgress,.5,1)}async function Ky(r,t="",e,o){return lh(a=>uh(a,{requestInit:o}))(r,t,e)}function lh(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,b=Dp[x]*Ct(h.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:b})};o!=null?o.forEach((I,N)=>{I===h.name&&(w(),a[N]=!0)}):w(),i.push(h.name),g+=b})}),!a.every(f=>f)){let f=o.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,d,g)=>(d&&f.push(g),f),[]),c=[];p.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;c.push(g)})});let u=await r(c),l={},m=0;return p.forEach(f=>{let d=t[f].paths.length,g=0;for(let I=0;I<d;I++)g+=u[m+I].byteLength;let h=new ArrayBuffer(g),x=new Uint8Array(h),b=0;for(let I=0;I<d;I++){let N=new Uint8Array(u[m+I]);x.set(N,b),b+=N.byteLength}s[f].forEach(I=>{let N=h.slice(I.groupOffset,I.groupOffset+I.sizeBytes),$=Hc(N,[I.manifestEntry]);for(let D in $)l[D]=$[D]}),m+=d}),l}}var E2="application/octet-stream",$2="application/json",Fp=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=_().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=qc(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:$2}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:E2}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Er(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return di(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=R2(e),s=this.weightPathPrefix||o,a=Kc(t),i=[],p=[];for(let u of t)for(let l of u.paths)this.weightUrlConverter!=null?p.push(this.weightUrlConverter(l)):i.push(s+l+n);this.weightUrlConverter&&i.push(...await Promise.all(p));let c=await uh(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,fi(c)]}};Fp.URL_SCHEME_REGEX=/^https?:\/\//;function R2(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function Qc(r){return r.match(Fp.URL_SCHEME_REGEX)!=null}var jy=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>Qc(o)):e=Qc(r),e)return Jc(r,t)}return null};se.registerSaveRouter(jy);se.registerLoadRouter(jy);function Jc(r,t){return new Fp(r,t)}function Xy(r,t){return Jc(r,t)}var Ap=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},tu=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},mh=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Yy(r,t,e,o){let n=arguments;return new mh(fh(...n))}function fh(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Ap(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Ap({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Ap({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function Zy(r){return new tu(r)}function Qy(r){return new tu(r)}function D2(r,t,e=!1,o=!1){let n=T(r,"a","matMul"),s=T(t,"b","matMul");[n,s]=dt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel(Ps,a,i)}var wt=S({matMul_:D2});function F2(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:T(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(va,a,i)}var eu=S({oneHot_:F2});function A2(r){_().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}by(A2);function Dr(){return k}function ee(r,t){return k.tidy(r,t)}function Jy(r){Uc(r).forEach(e=>e.dispose())}function Cr(r){return k.keep(r)}function _2(r){return k.setBackend(r)}function O2(){return k.ready()}function P2(){return k.backendName}function ru(r,t,e=1){return k.registerBackend(r,t,e)}function L2(r){let e={input:T(r,"input","imag")};return k.runKernel(ma,e)}var ko=S({imag_:L2});function B2(r){let e={x:T(r,"x","neg")};return k.runKernel("Neg",e)}var fe=S({neg_:B2});function M2(r){let e={input:T(r,"input","real")};return k.runKernel(Aa,e)}var Jr=S({real_:M2});function V2(r,t,e){let o=T(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?ee(()=>{let a=Jr(o),i=ko(o);return a=k.runKernel(wo,{x:a},s),i=k.runKernel(wo,{x:i},s),e&&(i=fe(i)),ke(a,i)}):k.runKernel(wo,n,s)}var yi=S({transpose_:V2});var Fr={};At(Fr,{assertAndGetBroadcastShape:()=>vt,getBroadcastDims:()=>tb,getReductionAxes:()=>nu});function tb(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function nu(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function vt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}function eb(r,t,e){if(He(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=Ne(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ie(r,t,o,e)}function G2(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Ct(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let l=0;l<n.length-1;++l)a*=n[l];let i=r.shape,p=n.slice();p.pop();let c=1;for(let l=s;l<e;++l)c*=i[l],p.push(i[l]);let u=[...kr(r.shape).map(l=>l/c),1].slice(0,s);return[p,a,c,u]}function rb(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function dh(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}rb(e,t,r)}function U2(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let l=n;l<s;++l)a*=e[l];let i=n<1?1:n,p=Ct(t.shape)/i,c=[...kr(e.slice(0,n)),1],u=Ct(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:c,outputSize:u}}var ae={};At(ae,{assertParamsValid:()=>H2,computeFlatOffset:()=>Y2,computeOutShape:()=>K2,getNormalizedAxes:()=>j2,isSliceContinous:()=>X2,maskToAxes:()=>q2,parseSliceParams:()=>Z2,sliceInfo:()=>Q2,startForAxis:()=>ub,startIndicesWithElidedDims:()=>ib,stopForAxis:()=>lb,stopIndicesWithElidedDims:()=>pb,stridesForAxis:()=>cb,stridesWithElidedDims:()=>nb});var hh=-2,W2=-1;function H2(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function q2(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function K2(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function nb(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function sb(r,t,e){return e<=r?e:e-(t-1)}function ab(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function j2(r,t,e,o,n,s,a,i,p){let c=r.length,u=new Array(c),l=new Array(c),m=new Array(c);if(t.length&&e>0){let f=t[0],d=e+1;u=ib(a,f,d,o,r),l=pb(i,f,d,n,r),m=nb(s,f,d,r)}else for(let f=0;f<c;f++)u[f]=ub(a,o,s,r,f,p),l[f]=lb(i,n,s,r,f,p),m[f]=cb(s,f,p);return{begin:u,end:l,strides:m}}function ib(r,t,e,o,n){let s=[...n],a=ab(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=sb(t,e,i),c=o[p];r&1<<p&&(c=0),s[i]=c}return s}function pb(r,t,e,o,n){let s=[...n],a=ab(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=sb(t,e,i),c=o[p];r&1<<p&&(c=Number.MAX_SAFE_INTEGER),s[i]=c}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=Ns(0,s[i],n[i])}return s}function cb(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function ub(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=Ns(0,a,p-1),a}function lb(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=Ns(0,a,p):a=Ns(-1,a,p-1),a}function X2(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function Y2(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function Z2(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function Q2(r,t,e,o,n,s,a,i,p){let c;if(o==null?(c=new Array(t.length),c.fill(1)):c=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,l={dims:c.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let w=0;w<l.dims;w++)u&&(1<<w&i)!==0&&l.numAddAxisAfterEllipsis++,1<<w&a&&(u=!0);u||(l.ellipsisMask|=1<<l.dims,l.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};J2(l,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let I=!!(m.shrinkAxisMask&1<<w),N=r[w];if(N===-1){h.push(I?1:-1);continue}let $=[m.beginMask&1<<w,m.endMask&1<<w],D=[m.strides[w]>0?0:-1,m.strides[w]>0?N:N-1];if(I&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[w]===1;let F=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(I){let B=m.begin[w]<0?N+m.begin[w]:m.begin[w];if(m.begin[w]=B,m.end[w]=m.begin[w]+1,B<0||B>=N)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=ob(m.begin[w],0,m.strides[w],N,$,D),m.end[w]=ob(m.end[w],1,m.strides[w],N,$,D);let L=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===N;f=f&&L,d=d&&(w===0&&m.strides[w]===1||L)}else f=f&&m.strides[w]===1&&F,d=d&&(w===0&&m.strides[w]===1||F);let A,O=!1;if(m.beginValid&&m.endValid?(A=m.end[w]-m.begin[w],O=!0):I?(A=1,O=!0):F&&N>=0&&(m.strides[w]<0?A=-N:A=N,O=!0),O){let L;A===0||A<0!=m.strides[w]<0?L=0:L=Math.trunc(A/m.strides[w])+(A%m.strides[w]!==0?1:0),h.push(L)}else h.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let I=m.finalShapeGatherIndices[w];I>=0?x.push(h[I]):I===hh&&x.push(1)}return{finalShapeSparse:x.filter((w,I)=>m.finalShapeGatherIndices[I]!==hh),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function J2(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(hh),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(W2),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function ob(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}function tR(r,t){let e=T(r,"a","add"),o=T(t,"b","add");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var $t=S({add_:tR});function eR(r,t){let e=T(r,"a","floorDiv"),o=T(t,"b","floorDiv");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(ln,n)}var bi=S({floorDiv_:eR});function rR(r,t){let e=T(r,"a","div"),o=T(t,"b","div");if([e,o]=dt(e,o),e.dtype==="int32"&&o.dtype==="int32")return bi(e,o);let n={a:e,b:o},s={};return k.runKernel(an,n,s)}var Vt=S({div_:rR});function oR(r,t){let e=T(r,"a","mul"),o=T(t,"b","mul");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(vn,n)}var st=S({mul_:oR});function nR(r){let t=T(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(Gs,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var pe=S({abs_:nR});function sR(r){let e={x:T(r,"x","acos")};return k.runKernel(Yo,e)}var su=S({acos_:sR});function aR(r){let e={x:T(r,"x","acosh")};return k.runKernel(Zo,e)}var au=S({acosh_:aR});function iR(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>T(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Qe(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Ds,o)}var mb=S({addN_:iR});function pR(r,t=null,e=!1){let n={x:T(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var pu=S({all_:pR});function cR(r,t=null,e=!1){let n={x:T(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var uu=S({any_:cR});function uR(r,t=0){let o={x:T(r,"x","argMax")},n={axis:t};return k.runKernel(Fs,o,n)}var lu=S({argMax_:uR});function lR(r,t=0){let o={x:T(r,"x","argMin")},n={axis:t};return k.runKernel(As,o,n)}var mu=S({argMin_:lR});function mR(r){let e={x:T(r,"x","asin")};return k.runKernel(Qo,e)}var fu=S({asin_:mR});function fR(r){let e={x:T(r,"x","asinh")};return k.runKernel(Jo,e)}var du=S({asinh_:fR});function dR(r){let e={x:T(r,"x","atan")};return k.runKernel(tn,e)}var hu=S({atan_:dR});function hR(r,t){let e=T(r,"a","atan2"),o=T(t,"b","atan2");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(rn,n)}var gu=S({atan2_:hR});function gR(r){let e={x:T(r,"x","atanh")};return k.runKernel(en,e)}var xu=S({atanh_:gR});function xR(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=db(n);return es(r,i,e,s,o,null,null,p)}function xh(r,t,e,o,n,s,a="channelsLast"){let[i,p]=yu(t),c;if(a==="channelsLast")c=[i,p,r[3],r[3]];else if(a==="channelsFirst")c=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return es(r,c,e,o,n,s,!1,a)}function yR(r,t,e,o,n,s,a="NDHWC"){let[i,p,c]=gh(t),u,l;if(a==="NDHWC")l="channelsLast",u=[i,p,c,r[4],r[4]];else if(a==="NCDHW")l="channelsFirst",u=[i,p,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return fb(r,u,e,o,n,!1,l,s)}function es(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,c,u,l]=[-1,-1,-1,-1];if(i==="channelsLast")[p,c,u,l]=r;else if(i==="channelsFirst")[p,l,c,u]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[g,h]=yu(e),[x,b]=yu(o),w=Ci(m,x),I=Ci(f,b),{padInfo:N,outHeight:$,outWidth:D}=TR(n,c,u,g,h,w,I,s,i),F=a?d*l:d,A;return i==="channelsFirst"?A=[p,F,$,D]:i==="channelsLast"&&(A=[p,$,D,F]),{batchSize:p,dataFormat:i,inHeight:c,inWidth:u,inChannels:l,outHeight:$,outWidth:D,outChannels:F,padInfo:N,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:w,effectiveFilterWidth:I,dilationHeight:x,dilationWidth:b,inShape:r,outShape:A,filterShape:t}}function fb(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,c,u,l,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,c,u,l,m]=r;else if(a==="channelsFirst")[p,m,c,u,l]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=t,[x,b,w]=gh(e),[I,N,$]=gh(o),D=Ci(f,I),F=Ci(d,N),A=Ci(g,$),{padInfo:O,outDepth:L,outHeight:B,outWidth:M}=wR(n,c,u,l,x,b,w,D,F,A,i),G=s?h*m:h,V;return a==="channelsFirst"?V=[p,G,L,B,M]:a==="channelsLast"&&(V=[p,L,B,M,G]),{batchSize:p,dataFormat:a,inDepth:c,inHeight:u,inWidth:l,inChannels:m,outDepth:L,outHeight:B,outWidth:M,outChannels:G,padInfo:O,strideDepth:x,strideHeight:b,strideWidth:w,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:D,effectiveFilterHeight:F,effectiveFilterWidth:A,dilationDepth:I,dilationHeight:N,dilationWidth:$,inShape:r,outShape:V,filterShape:t}}function bR(r,t,e,o,n){o==null&&(o=yh(r,t,e));let s=r[0],a=r[1],i=Jn((s-t+2*o)/e+1,n),p=Jn((a-t+2*o)/e+1,n);return[i,p]}function CR(r,t,e,o,n,s){n==null&&(n=yh(r,t,o));let a=r[0],i=r[1],p=r[2],c=Jn((a-t+2*n)/o+1,s),u=Jn((i-t+2*n)/o+1,s),l=Jn((p-t+2*n)/o+1,s);return[c,u,l,e]}function yh(r,t,e,o=1){let n=Ci(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function yu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function gh(r){return typeof r=="number"?[r,r,r]:r}function Ci(r,t){return t<=1?r:r+(r-1)*(t-1)}function TR(r,t,e,o,n,s,a,i,p){let c,u,l;if(typeof r=="number"){c={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=bR([t,e],s,o,r,i);u=f[0],l=f[1]}else if(r==="same"){u=Math.ceil(t/o),l=Math.ceil(e/n);let m=Math.max(0,(u-1)*o+s-t),f=Math.max(0,(l-1)*n+a-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;c={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),l=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],g=p==="channelsLast"?r[2][1]:r[3][1];c={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},u=Jn((t-s+m+f)/o+1,i),l=Jn((e-a+d+g)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outHeight:u,outWidth:l}}function wR(r,t,e,o,n,s,a,i,p,c,u){let l,m,f,d;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=CR([t,e,o,1],i,1,n,r,u);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let g=(m-1)*n+i-t,h=(f-1)*s+p-e,x=(d-1)*a+c-o,b=Math.floor(g/2),w=g-b,I=Math.floor(h/2),N=h-I,$=Math.floor(x/2),D=x-$;l={top:I,bottom:N,left:$,right:D,front:b,back:w,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-p+1)/s),d=Math.ceil((o-c+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outDepth:m,outHeight:f,outWidth:d}}function Jn(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function ts(r){let[t,e,o]=yu(r);return t===1&&e===1&&o===1}function be(r,t){return ts(r)||ts(t)}function db(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Jt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(Yr(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(Yr(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function IR(r,t){let o={x:T(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(_a,o,n)}var P=S({reshape_:IR});function SR(r,t,e,o,n){let s=T(r,"x","avgPool","float32"),a=1;E(be(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),Jt("avgPool",o,n);let c={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(_s,c,u);return l=xt(l,s.dtype),p?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Ti=S({avgPool_:SR});function vR(r,t,e,o,n,s="NDHWC"){let a=T(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("avgPool3d",o,n);let c={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(Os,c,u);return l=xt(l,i.dtype),p?P(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var hb=S({avgPool3d_:vR});function NR(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=Zn(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Le(e[0]);let o=e,n={axis:t};return k.runKernel(Us,o,n)}var _t=S({concat_:NR});function kR(r){let e={x:T(r,"x","sigmoid","float32")};return k.runKernel(On,e)}var rr=S({sigmoid_:kR});function ER(r,t,e){let o=T(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(Ga,n,s)}var ht=S({slice_:ER});function $R(r){let e={x:T(r,"x","tanh","float32")};return k.runKernel(Mn,e)}var rs=S({tanh_:$R});function RR(r,t,e,o,n,s){let a=T(r,"forgetBias","basicLSTMCell"),i=T(t,"lstmKernel","basicLSTMCell"),p=T(e,"lstmBias","basicLSTMCell"),c=T(o,"data","basicLSTMCell"),u=T(n,"c","basicLSTMCell"),l=T(s,"h","basicLSTMCell"),m=_t([c,l],1),f=wt(m,i),d=$t(f,p),g=d.shape[0],h=d.shape[1]/4,x=[g,h],b=ht(d,[0,0],x),w=ht(d,[0,h],x),I=ht(d,[0,h*2],x),N=ht(d,[0,h*3],x),$=$t(st(rr(b),rs(w)),st(u,rr($t(a,I)))),D=st(rs($),rr(N));return[$,D]}var gb=S({basicLSTMCell_:RR});function DR(r,t,e){let o=T(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(Ls,s,a)}var wi=S({batchToSpaceND_:DR});function xb(r){let t;return r.rank===0||r.rank===1?t=P(r,[1,1,1,r.size]):r.rank===2?t=P(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function FR(r,t,e,o,n,s){s==null&&(s=.001);let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),c;n!=null&&(c=T(n,"scale","batchNorm"));let u;o!=null&&(u=T(o,"offset","batchNorm")),E(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:xb(a),scale:c,offset:u,mean:i,variance:p},f={varianceEpsilon:s},d=k.runKernel(pa,m,f);return P(d,a.shape)}var _r=S({batchNorm_:FR});function AR(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),c;n!=null&&(c=T(n,"scale","batchNorm"));let u;return o!=null&&(u=T(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),c!=null&&E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),_r(a,i,p,u,c,s)}var yb=S({batchNorm2d_:AR});function _R(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),c;n!=null&&(c=T(n,"scale","batchNorm"));let u;return o!=null&&(u=T(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),c!=null&&E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),_r(a,i,p,u,c,s)}var bb=S({batchNorm3d_:_R});function OR(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),c;n!=null&&(c=T(n,"scale","batchNorm"));let u;return o!=null&&(u=T(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),c!=null&&E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),_r(a,i,p,u,c,s)}var Cb=S({batchNorm4d_:OR});function PR(r,t,e){let o=T(r,"x","bincount"),n=T(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(Bs,s,a)}var bu=S({bincount_:PR});function LR(r,t){let e=T(r,"s0","broadcastArgs","int32"),o=T(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel(Ms,n)}var Tb=S({broadcastArgs_:LR});function BR(r,t){let e=T(r,"broadcastTo","x"),o=e.shape;if(t.some(c=>!(c>0)||c%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let c=e.shape.slice();for(;c.length<t.length;)c.unshift(1);e=P(e,c)}let n=e.shape,s=Array.from(t);for(let c=t.length-1;c>=0;c--)if(n[c]===t[c])s[c]=1;else if(e.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return Le(e);let i={x:e},p={reps:s};return k.runKernel(To,i,p)}var Or=S({broadcastTo_:BR});function MR(r){let e={x:T(r,"x","ceil","float32")};return k.runKernel(on,e)}var Cu=S({ceil_:MR});function Eo(r,t,e){let o={shape:r,value:t,dtype:e};return k.runKernel(aa,{},o)}function VR(r,t,e){let o=T(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Eo(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel(nn,n,s)}var Tu=S({clipByValue_:VR});function GR(r){return _t(r,0)}var wu=S({concat1d_:GR});function UR(r,t){return _t(r,t)}var wb=S({concat2d_:UR});function zR(r,t){return _t(r,t)}var Ib=S({concat3d_:zR});function WR(r,t){return _t(r,t)}var Sb=S({concat4d_:WR});function HR(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","conv2d","float32"),p=T(t,"filter","conv2d","float32"),c=i,u=!1;i.rank===3&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),E(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),Jt("conv2d",o,a);let l=n==="NHWC"?c.shape[3]:c.shape[1];E(l===p.shape[2],()=>`Error in conv2d: depth of input (${l}) must match input depth for filter ${p.shape[2]}.`),E(be(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:c,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(zs,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Pr=S({conv2d_:HR});function qR(r,t,e,o,n="NWC",s=1,a){let i=T(r,"x","conv1d"),p=T(t,"filter","conv1d"),c=i,u=!1;i.rank===2&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1]])),E(c.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),E(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),Jt("conv1d",o,a),E(c.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${p.shape[1]}.`),E(be(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let l=P(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=P(c,[c.shape[0],1,c.shape[1],c.shape[2]]),h=Pr(m,l,[1,e],o,"NHWC",[1,s],a);return u?P(h,[h.shape[2],h.shape[3]]):P(h,[h.shape[0],h.shape[2],h.shape[3]])}var Iu=S({conv1d_:qR});function KR(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,c=!1;t.rank===3&&(c=!0,p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?i[3]:i[1],l=s==="NHWC"?p.shape[3]:p.shape[1];E(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),E(l===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[3]}.`),Jt("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(Hs,m,f);return c?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Su=S({conv2DBackpropInput_:KR});function jR(r,t,e,o,n,s){let a=T(r,"x","conv2dTranspose"),i=T(t,"filter","conv2dTranspose");return Su(e,a,i,o,n,"NHWC",s)}var vu=S({conv2dTranspose_:jR});function XR(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=T(r,"x","conv3d"),i=T(t,"filter","conv3d"),p=a,c=!1;a.rank===4&&(c=!0,p=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(be(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let u={x:p,filter:i},l={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(qs,u,l);return c?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var vb=S({conv3d_:XR});function YR(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],c=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),E(c===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${c}) must match output depth for filter ${e.shape[4]}.`);let u={dy:a,filter:e},l={pad:n,strides:o,inputShape:s},m=k.runKernel(Ks,u,l);return i?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Nb=S({conv3DBackpropInput_:YR});function ZR(r,t,e,o,n){let s=T(r,"x","conv3dTranspose"),a=T(t,"filter","conv3dTranspose");return Nb(e,s,a,o,n)}var kb=S({conv3dTranspose_:ZR});function QR(r){let e={x:T(r,"x","cos","float32")};return k.runKernel("Cos",e)}var Nu=S({cos_:QR});function JR(r){let e={x:T(r,"x","cosh","float32")};return k.runKernel(sn,e)}var ku=S({cosh_:JR});function tD(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(js,s,a)}var Eu=S({cumprod_:tD});function eD(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Xs,s,a)}var $u=S({cumsum_:eD});function rD(r,t,e,o=!1){let n=T(r,"x","denseBincount"),s=T(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(Zs,a,i)}var Eb=S({denseBincount_:rD});function oD(r,t,e="NHWC"){let o=T(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return k.runKernel(Qs,i,p)}var Ru=S({depthToSpace_:oD});function nD(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","depthwiseConv2d","float32"),p=T(t,"filter","depthwiseConv2d","float32"),c=i,u=!1;i.rank===3&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(c.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),E(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let l=n==="NHWC"?c.shape[3]:c.shape[1];E(l===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${l}) must match the inChannels dimension in filter ${p.shape[2]}.`),Jt("depthwiseConv2d",o,a);let m={x:c,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Js,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var $o=S({depthwiseConv2d_:nD});function sD(r){let e={x:T(r,"x","diag")};return k.runKernel(ra,e)}var $b=S({diag_:sD});function aD(r,t,e,o,n=[1,1],s="NHWC"){let a=T(r,"x","dilation2d"),i=T(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,c=!1;a.rank===3&&(p=P(a,[1,a.shape[0],a.shape[1],a.shape[2]]),c=!0);let u={x:p,filter:i},l={strides:e,pad:o,dilations:n},m=k.runKernel(oa,u,l);return c?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Du=S({dilation2d_:aD});function iD(r,t){let e=T(r,"a","equal","string_or_numeric"),o=T(t,"b","equal","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(pn,n)}var Ii=S({equal_:iD});function pD(r,t,e){let o=T(t,"a","where"),n=T(e,"b","where"),s=T(r,"condition","where","bool"),a=vt(vt(s.shape,o.shape),n.shape),i=Or(s,a),p=Or(o,a),c=Or(n,a),u={condition:i,t:p,e:c};return k.runKernel(Va,u)}var qe=S({where_:pD});function cD(r){let e={x:T(r,"x","zerosLike")};return k.runKernel(si,e)}var Ro=S({zerosLike_:cD});function uD(r,t){let e=T(r,"a","div"),o=T(t,"b","div");[e,o]=dt(e,o);let n=Vt(e,o),s=Ro(n),a=Ii(o,s);return qe(a,s,n)}var Fu=S({divNoNan_:uD});function lD(r,t){let e=T(r,"t1","dot"),o=T(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=P(e,[1,-1]),i=P(o,[-1,1]),p=wt(a,i);return P(p,[])}else if(e.rank===1&&o.rank===2){let a=P(e,[1,-1]),i=P(o,[o.shape[0],o.shape[1]]),p=wt(a,i);return P(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=P(o,[-1,1]),i=wt(e,a);return P(i,[i.size])}else{let a=P(o,[o.shape[0],o.shape[1]]);return wt(e,a)}}var Au=S({dot_:lD});function mD(r,...t){let e=t.map((n,s)=>T(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel(na,e,o)}var Rb=S({einsum_:mD});function fD(r){let e={x:T(r,"x","elu","float32")};return k.runKernel("Elu",e)}var Si=S({elu_:fD});function dD(r){let t=T(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=xt(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var _u=S({erf_:dD});function bh(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function Db(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function hD(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function to(r,t){let e=t.map(o=>1);return Db(r,e,t)}function gD(r,t,e){E(bh(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function xD(r,t){if(bh(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function yD(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function bD(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function TD(r,t=null,e=!1){let n={x:T(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var or=S({max_:TD});function wD(r,t=null,e=!1){let n={x:T(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var os=S({min_:wD});function ID(r,t){let e=T(r,"base","pow"),o=T(t,"exp","pow");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var Do=S({pow_:ID});function mt(r,t){if((Ae(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Ae(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ie(r,[],[],t)}function SD(r){let e={x:T(r,"x","sqrt","float32")};return k.runKernel(Ln,e)}var ns=S({sqrt_:SD});function vD(r){let t=T(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var Lr=S({square_:vD});function ND(r,t=null,e=!1){let o=T(r,"x","sum");o.dtype==="bool"&&(o=xt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var It=S({sum_:ND});function kD(r,t="euclidean",e=null,o=!1){r=T(r,"x","norm");let n=Fb(r,t,e),s=n.shape;if(o){let a=yo(e,r.shape);s=to(n.shape,a)}return P(n,s)}function Fb(r,t,e=null){if(r.rank===0)return pe(r);if(r.rank!==1&&e===null)return Fb(P(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return It(pe(r),e);if(t===1/0)return or(pe(r),e);if(t===-1/0)return os(pe(r),e);if(t==="euclidean"||t===2)return ns(It(Do(pe(r),mt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return or(It(pe(r),e[0]),e[1]-1);if(t===1/0)return or(It(pe(r),e[1]),e[0]);if(t===-1/0)return os(It(pe(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return ns(It(Lr(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var eo=S({norm_:kD});function ED(r,t=null,e=!1){return eo(r,"euclidean",t,e)}var Bu=S({euclideanNorm_:ED});function $D(r){let e={x:T(r,"x","exp")};return k.runKernel("Exp",e)}var Be=S({exp_:$D});function RD(r,t=0){let e=T(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel(sa,o,n)}var Ke=S({expandDims_:RD});function DD(r){let e={x:T(r,"x","expm1")};return k.runKernel(cn,e)}var Mu=S({expm1_:DD});function FD(r,t){let e=T(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(To,o,n)}var Br=S({tile_:FD});function AD(r,t,e,o="float32"){t==null&&(t=r);let n=et([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=P(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return Br(Ke(a,0),[e[0],1,1]);if(e.length===2)return Br(Ke(Ke(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return Br(Ke(Ke(Ke(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Vu=S({eye_:AD});function _D(r){let e={x:T(r,"x","floor","float32")};return k.runKernel(un,e)}var vi=S({floor_:_D});function OD(r,t,e=0,o=0){let n=T(r,"x","gather"),s=T(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(ca,a,i)}var Ni=S({gather_:OD});function PD(r,t){let e=T(r,"a","greater","string_or_numeric"),o=T(t,"b","greater","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(mn,n)}var ro=S({greater_:PD});function LD(r,t){let e=T(r,"a","greaterEqual","string_or_numeric"),o=T(t,"b","greaterEqual","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(fn,n)}var ki=S({greaterEqual_:LD});function BD(r){let e={x:T(r,"x","isFinite")};return k.runKernel(dn,e)}var Gu=S({isFinite_:BD});function MD(r){let e={x:T(r,"x","isInf")};return k.runKernel(hn,e)}var Uu=S({isInf_:MD});function VD(r){let e={x:T(r,"x","isNaN")};return k.runKernel(gn,e)}var zu=S({isNaN_:VD});function GD(r,t=.2){let o={x:T(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(fa,o,n)}var Ei=S({leakyRelu_:GD});function UD(r,t){let e=T(r,"a","less","string_or_numeric"),o=T(t,"b","less","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(xn,n)}var Wu=S({less_:UD});function zD(r,t){let e=T(r,"a","lessEqual","string_or_numeric"),o=T(t,"b","lessEqual","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(yn,n)}var Fo=S({lessEqual_:zD});function Ab(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(da,{},o)}function WD(r,t=5,e=1,o=1,n=.5){let s=T(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(Yr(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},c={depthRadius:t,bias:e,alpha:o,beta:n},u=k.runKernel("LRN",p,c);return i?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var qu=S({localResponseNormalization_:WD});function HD(r){let e={x:T(r,"x","log","float32")};return k.runKernel("Log",e)}var Tr=S({log_:HD});function qD(r){let e={x:T(r,"x","log1p")};return k.runKernel(bn,e)}var $i=S({log1p_:qD});function Ee(r){return k.customGrad(r)}function KD(r){let e={x:T(r,"x","softplus")};return k.runKernel(Pn,e)}var Ri=S({softplus_:KD});function jD(r){let t=T(r,"x","logSigmoid");return Ee(o=>({value:fe(Ri(fe(o))),gradFunc:a=>st(a,rr(fe(o)))}))(t)}var Ku=S({logSigmoid_:jD});function XD(r,t){let e=T(r,"a","sub"),o=T(t,"b","sub");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var lt=S({sub_:XD});function YD(r,t=-1){let e=T(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Ee((n,s)=>{let i=or(n,t,!0),p=lt(n,i),c=lt(xt(p,"float32"),Tr(It(Be(p),t,!0)));return s([c]),{value:c,gradFunc:(l,m)=>{let[f]=m,d=!0,g=Be(f);return lt(l,st(It(l,t,d),g))}}})(e)}var ju=S({logSoftmax_:YD});function ZD(r,t=null,e=!1){let o=T(r,"x","logSumExp"),n=yo(t,o.shape),s=or(o,n,!0),a=lt(o,s),i=Be(a),p=It(i,n),c=Tr(p),u=$t(P(s,c.shape),c);if(e){let l=to(u.shape,n);return P(u,l)}return u}var Di=S({logSumExp_:ZD});function QD(r,t){let e=T(r,"a","logicalAnd","bool"),o=T(t,"b","logicalAnd","bool");vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Cn,n)}var oo=S({logicalAnd_:QD});function JD(r){let e={x:T(r,"x","logicalNot","bool")};return k.runKernel(Tn,e)}var Fi=S({logicalNot_:JD});function tF(r,t){let e=T(r,"a","logicalOr","bool"),o=T(t,"b","logicalOr","bool");vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(wn,n)}var Ai=S({logicalOr_:tF});function eF(r,t){let e=T(r,"a","logicalXor","bool"),o=T(t,"b","logicalXor","bool");return vt(e.shape,o.shape),oo(Ai(r,t),Fi(oo(r,t)))}var Xu=S({logicalXor_:eF});var Yu=2147483648;function rF(r,t,e="left"){let o=T(r,"sortedSequence","searchSorted"),n=T(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=P(o,[-1,s]),p=P(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(Ct(p.shape)>=Yu)throw new Error(`values tensor size must less than ${Yu}`);if(i.shape[1]>=Yu)throw new Error(`trailing dim_size must less than ${Yu} for int32 output type, was ${i.shape[1]}`);let c={sortedSequence:i,values:p},u={side:e};return k.runKernel(Ma,c,u)}var zp=S({searchSorted_:rF});function _b(r,t){return zp(r,t,"left")}function oF(r,t,e,o,n){let s=T(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(be(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),Jt("maxPool",o,n);let c={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(ha,c,u);return p?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var _i=S({maxPool_:oF});function nF(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=T(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("maxPool3d",o,n);let c={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(ga,c,u);return p?P(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var Ob=S({maxPool3d_:nF});function sF(r,t,e,o,n=!1){let a={x:T(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=k.runKernel(xa,a,i);return{result:p[0],indexes:p[1]}}var Pb=S({maxPoolWithArgmax_:sF});function aF(r,t){let e=T(r,"a","maximum"),o=T(t,"b","maximum");[e,o]=dt(e,o),e.dtype==="bool"&&(e=xt(e,"int32"),o=xt(o,"int32")),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(In,n)}var Zu=S({maximum_:aF});function iF(r,t=null,e=!1){let n={x:T(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(ya,n,s)}var no=S({mean_:iF});function Me(r,t="float32"){if(t==="complex64"){let o=Me(r,"float32"),n=Me(r,"float32");return ke(o,n)}let e=Rs(Ct(r),t);return k.makeTensor(e,r,t)}function Mr(r,t="float32"){if(t==="complex64"){let o=Mr(r,"float32"),n=Me(r,"float32");return ke(o,n)}let e=Tp(Ct(r),t);return k.makeTensor(e,r,t)}function Lb(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=T(r,"x","meshgrid",r instanceof Dt?r.dtype:"float32");if(t===void 0)return[o];let n=T(t,"y","meshgrid",t instanceof Dt?t.dtype:"float32"),s=Ct(o.shape),a=Ct(n.shape);return e==="xy"?(o=P(o,[1,-1]),n=P(n,[-1,1]),[wt(Mr([a,1],o.dtype),o),wt(n,Mr([1,s],n.dtype))]):(o=P(o,[-1,1]),n=P(n,[1,-1]),[wt(o,Mr([1,a],o.dtype)),wt(Mr([s,1],n.dtype),n)])}function pF(r,t){let e=T(r,"a","minimum"),o=T(t,"b","minimum");[e,o]=dt(e,o),e.dtype==="bool"&&(e=xt(e,"int32"),o=xt(o,"int32")),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Sn,n)}var Oi=S({minimum_:pF});function cF(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=T(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel(ba,a,s)}var Qu=S({mirrorPad_:cF});function uF(r,t){let e=T(r,"a","mod"),o=T(t,"b","mod");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var Ju=S({mod_:uF});function lF(r,t=null,e=!1){r=T(r,"x","moments");let o=yo(t,r.shape),n=no(r,o,e),s=n.shape;e||(s=to(n.shape,o));let a=Lr(lt(xt(r,"float32"),P(n,s))),i=no(a,o,e);return{mean:n,variance:i}}var Bb=S({moments_:lF});function mF(r,t,e,o){let n=T(t,"data","multiRNNCell"),s=Zn(e,"c","multiRNNCell"),a=Zn(o,"h","multiRNNCell"),i=n,p=[];for(let l=0;l<r.length;l++){let m=r[l](i,s[l],a[l]);p.push(m[0]),p.push(m[1]),i=m[1]}let c=[],u=[];for(let l=0;l<p.length;l+=2)c.push(p[l]),u.push(p[l+1]);return[c,u]}var Mb=S({multiRNNCell_:mF});function fF(r,t,e,o=!1){let n=T(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?P(n,[1,-1]):n},c={numSamples:t,seed:e,normalized:o},u=k.runKernel(Ca,p,c);return a===1?P(u,[u.size]):u}var Vb=S({multinomial_:fF});function dF(r,t){let e=T(r,"a","notEqual","string_or_numeric"),o=T(t,"b","notEqual","string_or_numeric");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Nn,n)}var Pi=S({notEqual_:dF});function hF(r){let e={x:T(r,"x","onesLike")};return k.runKernel(Sa,e)}var tl=S({onesLike_:hF});function gF(r,t){let e=T(r,"v1","outerProduct"),o=T(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=P(e,[-1,1]),s=P(o,[1,-1]);return wt(n,s)}var Gb=S({outerProduct_:gF});function xF(r,t,e=0){let o=T(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel(ka,s,n)}var nr=S({pad_:xF});function yF(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),nr(r,[t],e)}var Ub=S({pad1d_:yF});function bF(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),nr(r,t,e)}var zb=S({pad2d_:bF});function CF(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),nr(r,t,e)}var Wb=S({pad3d_:CF});function TF(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),nr(r,t,e)}var Hb=S({pad4d_:TF});function wF(r,t,e){let o=T(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(Ua,n,s)}var Li=S({spaceToBatchND_:wF});function IF(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=T(r,"x","maxPool"),p=i,c=!1;i.rank===3&&(c=!0,p=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(be(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=xh(p.shape,t,s,n,o),l=[u.dilationHeight,u.dilationWidth],m;o==="same"?m=vF([u.filterHeight,u.filterWidth],l):m=[[0,0],[0,0]];let f=l[0]===1&&l[1]===1,[d,g]=SF([u.inHeight,u.inWidth],l,m),h=f?o:"valid",x=f?p:Li(p,l,d),w=(e==="avg"?()=>Ti(x,t,s,h,a):()=>_i(x,t,s,h,a))(),I=f?w:wi(w,l,g);return c?P(I,[I.shape[1],I.shape[2],I.shape[3]]):I}function SF(r,t,e){let o=e.map(u=>u[0]),n=e.map(u=>u[1]),s=r.concat(o,n),a=t.map((u,l)=>(u-s[l]%u)%u),i=n.map((u,l)=>u+a[l]),p=t.map((u,l)=>[o[l],i[l]]),c=t.map((u,l)=>[0,a[l]]);return[p,c]}function vF(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var el=S({pool_:IF});function NF(r,t){let e=T(r,"x","prelu"),o=T(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(Ea,n)}var Bi=S({prelu_:NF});function kF(r,t=null,e=!1){let o=T(r,"x","prod");o.dtype==="bool"&&(o=xt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel($a,n,s)}var rl=S({prod_:kF});function EF(r,t,e,o){let n=r.map((u,l)=>T(u,`tensors${l}`,"raggedGather","int32")),s=T(t,"paramsDenseValues","raggedGather"),a=T(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},c=k.runKernel(Ra,i,p);return{outputNestedSplits:c.slice(0,c.length-1),outputDenseValues:c[c.length-1]}}var qb=S({raggedGather_:EF});function $F(r,t,e,o,n){let s=T(r,"shape","raggedTensorToTensor","int32"),a=T(t,"values","raggedTensorToTensor"),i=T(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((l,m)=>T(l,`tensors${m}`,"raggedTensorToTensor","int32")),c={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},u={rowPartitionTypes:n};return k.runKernel(Da,c,u)}var Kb=S({raggedTensorToTensor_:$F});function RF(r,t,e){let o=Ct(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var jb=S({rand_:RF});var al=wc(Nh());var as=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=al.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},nl=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=al.alea(s.toString()),this.randn=new as(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},sl=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=al.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function LF(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new nl(t,e,o,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var l0=S({randomGamma_:LF});function BF(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new as(t,e,o,!1,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var il=S({randomNormal_:BF});function MF(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return il(r,0,1,t,e)}var m0=S({randomStandardNormal_:MF});function VF(r,t=0,e=1,o="float32",n){let s=et(r,o),a=new sl(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var pl=S({randomUniform_:VF});function Ao(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(Fa,{},n)}function GF(r){let e={x:T(r,"x","reciprocal")};return k.runKernel(kn,e)}var cl=S({reciprocal_:GF});function UF(r){let e={x:T(r,"x","relu")};return k.runKernel(En,e)}var Vr=S({relu_:UF});function zF(r){let e={x:T(r,"x","relu6")};return k.runKernel($n,e)}var Mi=S({relu6_:zF});function WF(r,t){let o={x:T(r,"x","reverse")},n={dims:t};return k.runKernel(La,o,n)}var $e=S({reverse_:WF});function HF(r){let t=T(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),$e(t,0)}var f0=S({reverse1d_:HF});function qF(r,t){let e=T(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),$e(e,t)}var d0=S({reverse2d_:qF});function KF(r,t){let e=T(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),$e(e,t)}var h0=S({reverse3d_:KF});function jF(r,t){let e=T(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),$e(e,t)}var g0=S({reverse4d_:jF});function XF(r){let e={x:T(r,"x","round")};return k.runKernel(Rn,e)}var Vi=S({round_:XF});function YF(r){let e={x:T(r,"x","rsqrt","float32")};return k.runKernel(Dn,e)}var ul=S({rsqrt_:YF});function ZF(r){let e={x:T(r,"x","selu")};return k.runKernel(Fn,e)}var ll=S({selu_:ZF});function QF(r,t,e,o,n,s=[1,1],a="NHWC"){let i=T(r,"x","separableConv2d"),p=T(t,"depthwiseFilter","separableConv2d"),c=T(e,"pointwiseFilter","separableConv2d"),u=i,l=!1;if(i.rank===3&&(l=!0,u=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),E(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),E(c.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),E(c.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),E(c.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);let m=p.shape[2],f=p.shape[3];E(c.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${c.shape[2]}.`);let d=$o(u,p,o,n,a,s),h=Pr(d,c,1,"valid",a);return l?P(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var ml=S({separableConv2d_:QF});async function JF(r,t){let e=T(r,"x","setdiff1d"),o=T(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let u=0;u<n.length;u++)a.has(n[u])||i++;let p=new Et([i],e.dtype),c=new Et([i],"int32");for(let u=0,l=0;u<n.length;u++)a.has(n[u])||(p.values[l]=n[u],c.values[l]=u,l++);return[p.toTensor(),c.toTensor()]}var x0=JF;function tA(r){let e={x:T(r,"x","sign")};return k.runKernel(_n,e)}var fl=S({sign_:tA});function eA(r){let e={x:T(r,"x","sin","float32")};return k.runKernel("Sin",e)}var dl=S({sin_:eA});function rA(r){let e={x:T(r,"x","sinh")};return k.runKernel(An,e)}var hl=S({sinh_:rA});function oA(r,t,e){let o=T(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),ht(o,[t],[e])}var y0=S({slice1d_:oA});function nA(r,t,e){let o=T(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var b0=S({slice2d_:nA});function sA(r,t,e){let o=T(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var C0=S({slice3d_:sA});function aA(r,t,e){let o=T(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var T0=S({slice4d_:aA});function iA(r,t=-1){let e=T(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(Wa,o,n)}var gl=S({softmax_:iA});function pA(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var _o=S({fft_:pA});function cA(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(la,t)}var so=S({ifft_:cA});function uA(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=P(r,[e,t]);o=so(n)}else{let n=[e,2*(t-1)],s=P(Jr(r),[e,t]),a=P(ko(r),[e,t]),i=$e(ht(s,[0,1],[e,t-2]),1),p=st($e(ht(a,[0,1],[e,t-2]),1),mt(-1)),c=_t([s,i],1),u=_t([a,p],1),l=P(ke(c,u),[n[0],n[1]]);o=so(l)}if(o=Jr(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=P(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Gi=S({irfft_:uA});function lA(r,t,e=0){let n={x:T(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(za,n,s)}var wr=S({split_:lA});function mA(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=t,n=ht(r,d,g),e=t}else if(t!=null&&t>e){let d=r.shape.map(g=>g);d[r.shape.length-1]=t-e,n=_t([r,Me(d)],r.shape.length-1),e=t}else n=r;let s=Ro(n),a=P(ke(n,s),[o,e]),i=_o(a),p=Math.floor(e/2)+1,c=Jr(i),u=ko(i),l=wr(c,[p,e-p],c.shape.length-1),m=wr(u,[p,e-p],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,P(ke(l[0],m[0]),f)}var Oo=S({rfft_:mA});function fA(r,t){let e=T(r,"a","squaredDifference"),o=T(t,"b","squaredDifference");[e,o]=dt(e,o),vt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(Bn,n,s)}var Ui=S({squaredDifference_:fA});function dA(r,t){let e=T(r,"x","squeeze","string_or_numeric");return P(e,Id(e.shape,t).newShape)}var Po=S({squeeze_:dA});function hA(r,t=0){let e=Zn(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(Na,o,n)}var de=S({stack_:hA});function gA(r,t=0){let o={x:T(r,"x","step")},n={alpha:t};return k.runKernel(Vn,o,n)}var zi=S({step_:gA});function xA(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let u={x:T(r,"x","stridedSlice","string_or_numeric")},l={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return k.runKernel(Ya,u,l)}var yl=S({stridedSlice_:xA});function yA(r){let e={x:T(r,"x","tan","float32")};return k.runKernel("Tan",e)}var bl=S({tan_:yA});function Ce(r,t){He(r);let e=Ne(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ie(r,null,e,t)}function Lo(r,t,e){if(He(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=Ne(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ie(r,t,o,e)}function w0(r,t,e){if(He(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=Ne(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ie(r,t,o,e)}function I0(r,t,e){if(He(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=Ne(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ie(r,t,o,e)}function S0(r,t,e){if(He(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=Ne(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Ie(r,t,o,e)}function bA(r,t=1,e=!0){let o=T(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=k.runKernel(ti,s,a);return{values:i,indices:p}}var Cl=S({topk_:bA});function CA(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new as(t,e,o,!0,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var v0=S({truncatedNormal_:CA});function TA(r,t=0){let e=T(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(ri,o,n);return{values:s,indices:a}}var Tl=S({unique_:TA});function wA(r,t,e){let o=T(r,"x","unsortedSegmentSum"),n=T(t,"segmentIds","unsortedSegmentSum","int32");E(Yr(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(ni,s,a)}var wl=S({unsortedSegmentSum_:wA});function IA(r,t=0){let e=T(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(oi,o,n)}var Re=S({unstack_:IA});function N0(r,t){return zp(r,t,"right")}function k0(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}function Il(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=et(r,"int32"),n=et([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function SA(r){let t=T(r,"condition","whereAsync","bool"),e=await t.data(),o=Il(t.shape,e);return r!==t&&t.dispose(),o}var Sl=SA;async function vA(r,t,e){let o=T(r,"tensor","boolMask"),n=T(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Xt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let g=s;g<s+a;g++)p*=i[g];let c=i.slice(0,s).concat([p],i.slice(s+a)),u=P(o,c),l=P(n,[-1]),m=await Sl(l),f=Po(m,[1]),d=Ni(u,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),u.dispose(),l.dispose(),m.dispose(),d}var NA=vA;function kA(r,t,e,o,n=!0){let s=T(r,"v","movingAverage"),a=T(t,"x","movingAverage"),i=T(e,"decay","movingAverage");Cy(s,a),E(Qe(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=mt(1),c=lt(p,i),u=st(lt(a,s),c);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let l=T(o,"step","movingAverage");u=Vt(u,lt(p,Do(i,l)))}return $t(s,u)}var EA=S({movingAverage_:kA});function $A(r,t,e){let o=T(r,"indices","scatterND","int32"),n=T(t,"updates","scatterND");dh(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(Ba,s,a)}var RA=S({scatterND_:$A});function E0(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function FA(r,t,e,o=0){let n=T(r,"sparseIndices","sparseToDense","int32"),s=T(t,"sparseValues","sparseToDense","string_or_numeric"),a=T(o,"defaultValue","sparseToDense",s.dtype);E0(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return k.runKernel(Xa,i,p)}var AA=S({sparseToDense_:FA});function _A(r,t){let e=T(t,"indices","gatherND","int32"),n={params:T(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(ua,n)}var OA=S({gatherND_:_A});function $0(r,t){if(t==null)return r.shape.slice();if(Qe(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function PA(r,t,e,o){let n=T(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Dt?n.clone():n;let s=$0(n,e),a=1-t,i=Vt(vi($t(pl(s,0,1,"float32",o),a)),a);return st(n,i)}var LA=S({dropout_:PA});function kh(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Kp(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return Ce(n,"float32")}async function BA(r,t,e=1){let o=T(r,"predictions","inTopK"),n=T(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Xt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,c]=[a.length/s,s],u=Sd("bool",p);for(let l=0;l<p;l++){let m=l*c,f=a.subarray(m,m+c),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),u[l]=0;for(let g=0;g<e;g++)if(d[g].index===i[l]){u[l]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),me(u,n.shape,"bool")}var MA=BA;var Eh={};At(Eh,{conv2d:()=>D0,depthwiseConv2d:()=>_0,matMul:()=>O0});function VA(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let c=s==="NHWC"?i.shape[3]:i.shape[1],u=s==="NHWC"?p.shape[3]:p.shape[1];E(c===e[2],()=>`Error in conv2dDerFilter: depth of input ${c}) must match input depth in filter (${e[2]}.`),E(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),Jt("conv2dDerFilter",n,a);let l={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(Ws,l,m)}var R0=S({conv2DBackpropFilter_:VA});function is(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return st(r,zi(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function ps(r,t){let e=t,o=nu(r.shape,t.shape);return o.length>0&&(e=It(e,o)),P(e,r.shape)}function cs(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Vr(r);if(t==="elu")return Si(r);if(t==="relu6")return Mi(r);if(t==="prelu")return Bi(r,e);if(t==="leakyrelu")return Ei(r,o);if(t==="sigmoid")return rr(r);throw new Error(`Unknown fused activation ${t}.`)}var us=(r,t)=>!(r>0)||t==="linear";function GA({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(p=p||"linear",us(k.state.gradientDepth,p)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=Pr(r,t,e,o,n,s,a);return i!=null&&($=$t($,i)),cs($,p,c,u)}let l=T(r,"x","conv2d","float32"),m=T(t,"filter","conv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=P(l,[1,l.shape[0],l.shape[1],l.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Jt("fused conv2d",o,a);let g=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),E(be(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=es(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=T(i,"bias","fused conv2d"),[x]=dt(x,l),n==="NHWC"?vt(h.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let b;if(c!=null){let $=c.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${h.outChannels}).`);else if($.length===3)try{vt($,h.outShape)}catch{let F=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(F)}b=T(c,"prelu weights","fused conv2d")}let w=($,D)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[F,A,O,L]=D,B=is($,O,p);E(ts(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let M=Su(A.shape,B,F,e,o),G=R0(A,B,F.shape,e,o),V=[M,G];if(L!=null){let W=ps(L,B);V.push(W)}return V},I={x:f,filter:m,bias:x,preluActivationWeights:b},N={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:u};return i==null?Ee((D,F,A)=>{let O=k.runKernel(Un,I,N);return A([F,D,O]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:w}})(f,m):Ee((D,F,A,O)=>{let L=k.runKernel(Un,I,N);return O([F,D,L,A]),d&&(L=P(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:w}})(f,m,x)}var D0=S({fusedConv2d_:GA});function UA(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={x:i,dy:p},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(ta,c,u)}var F0=S({depthwiseConv2dNativeBackpropFilter_:UA});function zA(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={dy:i,filter:e},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},l=k.runKernel(ea,c,u);return p?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var A0=S({depthwiseConv2dNativeBackpropInput_:zA});function WA({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(us(k.state.gradientDepth,p)===!1){let N=$o(r,t,e,o,n,s,a);return i!=null&&(N=$t(N,i)),cs(N,p,c,u)}let l=T(r,"x","depthwiseConv2d","float32"),m=T(t,"filter","depthwiseConv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=P(l,[1,l.shape[0],l.shape[1],l.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(be(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Jt("fused depthwiseConv2d",o,a);let g=es(f.shape,m.shape,e,s,o,a,!0),h;i!=null&&(h=T(i,"bias","fused conv2d"),[h]=dt(h,l),vt(g.outShape,h.shape));let x;c!=null&&(x=T(c,"prelu weights","fused depthwiseConv2d"));let b=(N,$)=>{E(ts(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[D,F,A,O]=$,L=is(N,A,p),B=A0(F.shape,L,D,e,o,s,a),M=F0(F,L,D.shape,e,o,s,a);if(O!=null){let G=ps(h,L);return[B,M,G]}return[B,M]},w={x:f,filter:m,bias:h,preluActivationWeights:x},I={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:u};return i==null?Ee(($,D,F)=>{let A=k.runKernel(zn,w,I);return F([D,$,A]),d&&(A=P(A,[A.shape[1],A.shape[2],A.shape[3]])),{value:A,gradFunc:b}})(f,m):Ee(($,D,F,A)=>{let O=k.runKernel(zn,w,I);return A([D,$,O,F]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:b}})(f,m,h)}var _0=S({fusedDepthwiseConv2d_:WA});function HA({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(us(k.state.gradientDepth,s)===!1){let L=wt(r,t,e,o);return n!=null&&(L=$t(L,n)),cs(L,s,a,i)}let p=T(r,"a","fused matMul"),c=T(t,"b","fused matMul");[p,c]=dt(p,c);let u=e?p.shape[p.rank-2]:p.shape[p.rank-1],l=o?c.shape[c.rank-1]:c.shape[c.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?c.shape[c.rank-2]:c.shape[c.rank-1],d=p.shape.slice(0,-2),g=c.shape.slice(0,-2),h=Ct(d),x=Ct(g);E(u===l,()=>`Error in fused matMul: inner shapes (${u}) and (${l}) of Tensors with shapes ${p.shape} and ${c.shape} and transposeA=${e} and transposeB=${o} must match.`);let w=vt(p.shape.slice(0,-2),c.shape.slice(0,-2)).concat([m,f]),I=e?P(p,[h,u,m]):P(p,[h,m,u]),N=o?P(c,[x,f,l]):P(c,[x,l,f]),$;n!=null&&($=T(n,"bias","fused matMul"),[$]=dt($,p),vt(w,$.shape));let D;a!=null&&(D=T(a,"prelu weights","fused matMul"));let F=(L,B)=>{let[M,G,V,W]=B,H=is(P(L,V.shape),V,s),U,q;if(!e&&!o?(U=wt(H,G,!1,!0),q=wt(M,H,!0,!1)):!e&&o?(U=wt(H,G,!1,!1),q=wt(H,M,!0,!1)):e&&!o?(U=wt(G,H,!1,!0),q=wt(M,H,!1,!1)):(U=wt(G,H,!0,!0),q=wt(H,M,!0,!0)),n!=null){let j=ps(W,H);return[U,q,j]}else return[U,q]},A={a:I,b:N,bias:$,preluActivationWeights:D},O={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?Ee((B,M,G)=>{let V=k.runKernel(Gn,A,O);return G([B,M,V]),{value:P(V,w),gradFunc:F}})(I,N):Ee((B,M,G,V)=>{let W=k.runKernel(Gn,A,O);return V([B,M,W,G]),{value:P(W,w),gradFunc:F}})(I,N,$)}var O0=S({fusedMatMul_:HA});function qA(r){return Kp(r,.54,.46)}var P0=S({hammingWindow_:qA});function KA(r){return Kp(r,.5,.5)}var vl=S({hannWindow_:KA});function jA(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(ht(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=_t([ht(r,s,t-i),Eo([i],n)]);a.push(p),s+=e}return a.length===0?Lo([],[0,t]):P(_t(a),[a.length,t])}var Nl=S({frame_:jA});function XA(r,t,e,o,n=vl){o==null&&(o=kh(t));let s=Nl(r,t,e),a=st(s,n(t));return Oo(a,o)}var L0=S({stft_:XA});function YA(r,t,e,o,n="bilinear",s=0){let a=T(r,"image","cropAndResize"),i=T(t,"boxes","cropAndResize","float32"),p=T(e,"boxInd","cropAndResize","int32"),c=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${i.shape}.`),E(p.rank===1&&p.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:a,boxes:i,boxInd:p},l={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(Ys,u,l)}var B0=S({cropAndResize_:YA});function ZA(r){let t=T(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(ia,e,{})}var M0=S({flipLeftRight_:ZA});function QA(r){let t=T(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,Br(t,n)}var V0=S({grayscaleToRGB_:QA});function JA(r,t,e=0,o=.5){let n=T(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(ai,s,a)}var G0=S({rotateWithOffset_:JA});function sr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function t_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppression","float32"),a=T(t,"scores","nonMaxSuppression","float32"),i=sr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(Ta,{boxes:s,scores:a},p)}var U0=S({nonMaxSuppression_:t_});function z0(r,t,e){let o=e_(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function e_(r,t,e){return o_(r,t,e||r_)}function r_(r,t){return r>t?1:r<t?-1:0}function o_(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function kl(r,t,e,o,n){return $h(r,t,e,o,n,0)}function El(r,t,e,o,n,s){return $h(r,t,e,o,n,0,!1,s,!0)}function $l(r,t,e,o,n,s){return $h(r,t,e,o,n,s,!0)}function $h(r,t,e,o,n,s,a=!1,i=!1,p=!1){let c=[];for(let h=0;h<t.length;h++)t[h]>n&&c.push({score:t[h],boxIndex:h,suppressBeginIndex:0});c.sort(W0);let u=s>0?-.5/s:0,l=[],m=[];for(;l.length<e&&c.length>0;){let h=c.pop(),{score:x,boxIndex:b,suppressBeginIndex:w}=h;if(x<n)break;let I=!1;for(let N=l.length-1;N>=w;--N){let $=n_(r,b,l[N]);if($>=o){I=!0;break}if(h.score=h.score*s_(o,u,$),h.score<=n)break}h.suppressBeginIndex=l.length,I||(h.score===x?(l.push(b),m.push(h.score)):h.score>n&&z0(c,h,W0))}let f=l.length,d=e-f;i&&d>0&&(l.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:l};return a&&(g.selectedScores=m),p&&(g.validOutputs=f),g}function n_(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),l=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),d=(l-c)*(m-u);if(f<=0||d<=0)return 0;let g=Math.max(s,c),h=Math.max(a,u),x=Math.min(i,l),b=Math.min(p,m),w=Math.max(x-g,0)*Math.max(b-h,0);return w/(f+d-w)}function s_(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function W0(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function a_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppressionAsync"),a=T(t,"scores","nonMaxSuppressionAsync"),i=sr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),c=p[0],u=p[1],{selectedIndices:l}=kl(c,u,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),Ce(l,"int32")}var H0=a_;function i_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=sr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let c={boxes:a,scores:i},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},l=k.runKernel(Ia,c,u);return{selectedIndices:l[0],selectedScores:l[1]}}var q0=S({nonMaxSuppressionWithScore_:i_});async function p_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=sr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let c=await Promise.all([a.data(),i.data()]),u=c[0],l=c[1],{selectedIndices:m,selectedScores:f}=$l(u,l,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Ce(m,"int32"),selectedScores:Ce(f)}}var K0=p_;function c_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=sr(a,i,e,o,n,null),c=p.maxOutputSize,u=p.iouThreshold,l=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:c,iouThreshold:u,scoreThreshold:l,padToMaxOutputSize:s},d=k.runKernel(wa,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var j0=S({nonMaxSuppressionPadded_:c_});async function u_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=sr(a,i,e,o,n,null),c=p.maxOutputSize,u=p.iouThreshold,l=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:g}=El(m,f,c,u,l,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Ce(d,"int32"),validOutputs:mt(g,"int32")}}var X0=u_;function l_(r,t,e=!1,o=!1){let n=T(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},c=k.runKernel(Pa,i,p);return a?P(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Rl=S({resizeBilinear_:l_});function m_(r,t,e=!1,o=!1){let n=T(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},c=k.runKernel(Oa,i,p);return a?P(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Dl=S({resizeNearestNeighbor_:m_});function f_(r,t="binary",e=!1,o=.5){let n=T(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],c=st(Ce([o]),255),u,l,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,l,m]=wr(n,[1,1,1],-1);let h=st(u,s),x=st(l,a),b=st(m,i);f=$t($t(h,x),b)}else f=r;if(t==="otsu"){let h=bu(xt(Vi(f),"int32"),me([]),256);c=d_(h,p)}let d=e?Fo(f,c):ro(f,c);return xt(st(d,255),"int32")}function d_(r,t){let e=Ce([-1]),o=Ce([0]),n=Ce([0]),s,a,i,p,c,u;for(let l=0;l<r.size-1;l++){s=ht(r,0,l+1),a=ht(r,l+1),c=Vt(It(s),t),u=Vt(It(a),t);let m=It(st(s,Ao(0,s.size)));i=Vt(m,It(s));let f=Eo(a.shape,s.size),d=$t(Ao(0,a.size),f),g=st(a,d);p=Vt(It(g),It(a));let h=lt(i,p),x=lt(i,p),b=st(c,u);n=st(st(b,h),x);let w=ro(n,o);o=qe(w,n,o),e=qe(w,Ce([l]),e)}return e}var Y0=S({threshold_:f_});function h_(r,t,e="nearest",o="constant",n=0,s){let a=T(r,"image","transform","float32"),i=T(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},c={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(ei,p,c)}var Z0=S({transform_:h_});function g_(r,t,e){E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=T(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=P(Ao(0,s,1,"int32"),[-1,1]),p=Ao(0,a,1,"int32"),c=lt(i,p),u=oo(Fo(c,mt(+t,"int32")),ki(c,mt(-e,"int32"))),l=Me([s,a],o.dtype);return P(de(Re(P(o,[-1,s,a])).map(m=>qe(u,m,l))),n)}var Q0=S({bandPart_:g_});function x_(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=wr(r,r.shape[0],0).map(n=>Po(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=st(It(st(e[a],s)),e[a]);s=lt(s,i)}return Vt(s,eo(s,"euclidean"))}));return t?de(e,0):e}var J0=S({gramSchmidt_:x_});function y_(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return tC(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,c)=>p*c),o=Re(P(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[c,u]=tC(p,t);n.push(c),s.push(u)});let a=P(de(n,0),r.shape),i=P(de(s,0),r.shape);return[a,i]}}function tC(r,t=!1){return k.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Vu(e),s=Le(r),a=Lo([[1]],[1,1]),i=Le(a),p=e>=o?o:e;for(let c=0;c<p;++c){let u=s,l=i,m=n;[i,s,n]=k.tidy(()=>{let f=ht(s,[c,c],[e-c,1]),d=eo(f),g=ht(s,[c,c],[1,1]),h=qe(ro(g,0),Lo([[-1]]),Lo([[1]])),x=lt(g,st(h,d)),b=Vt(f,x);b.shape[0]===1?i=Le(a):i=_t([a,ht(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let w=fe(Vt(wt(h,x),d)),I=ht(s,[c,0],[e-c,o]),N=st(w,i),$=yi(i);if(c===0)s=lt(I,wt(N,wt($,I)));else{let A=lt(I,wt(N,wt($,I)));s=_t([ht(s,[0,0],[c,o]),A],0)}let D=yi(N),F=ht(n,[0,c],[e,n.shape[1]-c]);if(c===0)n=lt(F,wt(wt(F,i),D));else{let A=lt(F,wt(wt(F,i),D));n=_t([ht(n,[0,0],[e,c]),A],1)}return[i,s,n]}),Jy([u,l,m])}return!t&&e>o&&(n=ht(n,[0,0],[e,o]),s=ht(s,[0,0],[o,o])),[n,s]})}var eC=S({qr_:y_});var Yt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Yt||(Yt={}));function b_(r,t,e=Yt.SUM_BY_NONZERO_WEIGHTS){let o=T(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=T(t,"weights","computeWeightedLoss"));let s=n==null?o:st(o,n);if(e===Yt.NONE)return s;if(e===Yt.SUM)return It(s);if(e===Yt.MEAN){if(n==null)return no(s);{let a=o.size/n.size,i=Vt(It(s),It(n));return a>1?Vt(i,mt(a)):i}}if(e===Yt.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Vt(It(s),mt(o.size));{let a=st(n,Mr(o.shape)),i=xt(It(Pi(a,mt(0))),"float32");return Vt(It(s),i)}}throw Error(`Unknown reduction: ${e}`)}var he=S({computeWeightedLoss_:b_});function C_(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","absoluteDifference"),s=T(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=T(e,"weights","absoluteDifference")),Xt(n.shape,s.shape,"Error in absoluteDifference: ");let i=pe(lt(n,s));return he(i,a,o)}var rC=S({absoluteDifference_:C_});function T_(r,t,e,o,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","cosineDistance"),a=T(t,"predictions","cosineDistance"),i=null;o!=null&&(i=T(o,"weights","cosineDistance")),Xt(s.shape,a.shape,"Error in cosineDistance: ");let p=mt(1),c=lt(p,It(st(s,a),e,!0));return he(c,i,n)}var oC=S({cosineDistance_:T_});function w_(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","hingeLoss"),s=T(t,"predictions","hingeLoss"),a=null;e!=null&&(a=T(e,"weights","hingeLoss")),Xt(n.shape,s.shape,"Error in hingeLoss: ");let i=mt(1);n=lt(st(mt(2),n),i);let p=Vr(lt(i,st(n,s)));return he(p,a,o)}var nC=S({hingeLoss_:w_});function I_(r,t,e,o=1,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","huberLoss"),a=T(t,"predictions","huberLoss"),i=null;e!=null&&(i=T(e,"weights","huberLoss")),Xt(s.shape,a.shape,"Error in huberLoss: ");let p=mt(o),c=pe(lt(a,s)),u=Oi(c,p),l=lt(c,u),m=$t(st(mt(.5),Lr(u)),st(p,l));return he(m,i,n)}var sC=S({huberLoss_:I_});function S_(r,t,e,o=1e-7,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","logLoss"),a=T(t,"predictions","logLoss"),i=null;e!=null&&(i=T(e,"weights","logLoss")),Xt(s.shape,a.shape,"Error in logLoss: ");let p=mt(1),c=mt(o),u=fe(st(s,Tr($t(a,c)))),l=st(lt(p,s),Tr($t(lt(p,a),c))),m=lt(u,l);return he(m,i,n)}var aC=S({logLoss_:S_});function v_(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","meanSquaredError"),s=T(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=T(e,"weights","meanSquaredError")),Xt(n.shape,s.shape,"Error in meanSquaredError: ");let i=Ui(n,s);return he(i,a,o)}var iC=S({meanSquaredError_:v_});function N_(r,t){let e=T(r,"labels","sigmoidCrossEntropyWithLogits"),o=T(t,"logits","sigmoidCrossEntropyWithLogits");Xt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=Vr(o),s=st(o,e),a=$i(Be(fe(pe(o))));return $t(lt(n,s),a)}function k_(r,t,e,o=0,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"multiClassLabels","sigmoidCrossEntropy"),a=T(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","sigmoidCrossEntropy")),Xt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let c=mt(o),u=mt(1),l=mt(.5);s=$t(st(s,lt(u,c)),st(l,c))}let p=N_(s,a);return he(p,i,n)}var pC=S({sigmoidCrossEntropy_:k_});function E_(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return Ee((n,s,a)=>{let p=Di(s,[e],!0),c=lt(xt(s,"float32"),p);a([n,c]);let u=fe(st(c,n));return{value:It(u,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=to(f.shape,[e]);return[st(P(f,x),lt(xt(g,"float32"),Be(h))),st(P(f,x),lt(Be(h),xt(g,"float32")))]}}})(r,t)}function $_(r,t,e,o=0,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"onehotLabels","softmaxCrossEntropy"),a=T(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","softmaxCrossEntropy")),Xt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let c=mt(o),u=mt(1),l=mt(s.shape[1]);s=$t(st(s,lt(u,c)),Vt(c,l))}let p=E_(s,a);return he(p,i,n)}var cC=S({softmaxCrossEntropy_:$_});function R_(r,t,e,o){let n=T(r,"indices","sparseFillEmptyRows","int32"),s=T(t,"values","sparseFillEmptyRows"),a=T(e,"denseShape","sparseFillEmptyRows","int32"),i=T(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},c=k.runKernel(Ha,p);return{outputIndices:c[0],outputValues:c[1],emptyRowIndicator:c[2],reverseIndexMap:c[3]}}var uC=S({sparseFillEmptyRows_:R_});function D_(r,t,e){let o=T(r,"inputIndices","sparseReshape","int32"),n=T(t,"inputShape","sparseReshape","int32"),s=T(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(qa,a);return{outputIndices:i[0],outputShape:i[1]}}var lC=S({sparseReshape_:D_});function F_(r,t,e){let o=T(r,"data","sparseSegmentMean"),n=T(t,"indices","sparseSegmentMean","int32"),s=T(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Ka,a)}var mC=S({sparseSegmentMean_:F_});function A_(r,t,e){let o=T(r,"data","sparseSegmentSum"),n=T(t,"indices","sparseSegmentSum","int32"),s=T(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(ja,a)}var fC=S({sparseSegmentSum_:A_});function __(r,t,e,o,n,s,a,i){let p=T(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let c=T(t,"dataSplits","stringNGrams");if(c.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let u={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},l={data:p,dataSplits:c},m=k.runKernel(Za,l,u);return{nGrams:m[0],nGramsSplits:m[1]}}var dC=S({stringNGrams_:__});function O_(r,t,e=!0){let o=T(r,"input","stringSplit","string"),n=T(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(Qa,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var hC=S({stringSplit_:O_});function P_(r,t){let e=T(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel(Ja,n,o)}var gC=S({stringToHashBucketFast_:P_});var L_={fft:_o,ifft:so,rfft:Oo,irfft:Gi},Rh={hammingWindow:P0,hannWindow:vl,frame:Nl,stft:L0},B_={flipLeftRight:M0,grayscaleToRGB:V0,resizeNearestNeighbor:Dl,resizeBilinear:Rl,rotateWithOffset:G0,cropAndResize:B0,nonMaxSuppression:U0,nonMaxSuppressionAsync:H0,nonMaxSuppressionWithScore:q0,nonMaxSuppressionWithScoreAsync:K0,nonMaxSuppressionPadded:j0,nonMaxSuppressionPaddedAsync:X0,threshold:Y0,transform:Z0},M_={bandPart:Q0,gramSchmidt:J0,qr:eC},V_={absoluteDifference:rC,computeWeightedLoss:he,cosineDistance:oC,hingeLoss:nC,huberLoss:sC,logLoss:aC,meanSquaredError:iC,sigmoidCrossEntropy:pC,softmaxCrossEntropy:cC},G_={sparseFillEmptyRows:uC,sparseReshape:lC,sparseSegmentMean:mC,sparseSegmentSum:fC},U_={stringNGrams:dC,stringSplit:hC,stringToHashBucketFast:gC};var z_=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function Dh(){return new Promise(r=>z_(()=>r()))}var v={};At(v,{ERF_A1:()=>aO,ERF_A2:()=>iO,ERF_A3:()=>pO,ERF_A4:()=>cO,ERF_A5:()=>uO,ERF_P:()=>sO,PARALLELIZE_THRESHOLD:()=>Fl,RowPartitionType:()=>Gr,SELU_SCALE:()=>nO,SELU_SCALEALPHA:()=>oO,applyActivation:()=>cs,assertAndGetBroadcastShape:()=>vt,assertAxesAreInnerMostDims:()=>gD,assertParamsConsistent:()=>W_,assignToTypedArray:()=>gO,axesAreInnerMostDims:()=>bh,calculateShapes:()=>U2,checkEinsumDimSizes:()=>wO,checkPadOnDimRoundingMode:()=>Jt,combineLocations:()=>Db,combineRaggedTensorToTensorShapes:()=>q_,complexWithEvenIndex:()=>fO,complexWithOddIndex:()=>dO,computeConv2DInfo:()=>es,computeConv3DInfo:()=>fb,computeDefaultPad:()=>yh,computeDilation2DInfo:()=>xR,computeOptimalWindowSize:()=>Y_,computeOutAndReduceShapes:()=>hD,computeOutShape:()=>H_,computePool2DInfo:()=>xh,computePool3DInfo:()=>yR,convertConv2DDataFormat:()=>db,decodeEinsumEquation:()=>CO,eitherStridesOrDilationsAreOne:()=>be,expandShapeToKeepDim:()=>to,exponent:()=>yO,exponents:()=>xO,fromStringArrayToUint8:()=>zO,fromUint8ToStringArray:()=>UO,getAxesPermutation:()=>xD,getBroadcastDims:()=>tb,getComplexWithIndex:()=>hO,getEinsumComputePath:()=>IO,getEinsumPermutation:()=>TO,getFusedBiasGradient:()=>ps,getFusedDyActivation:()=>is,getImageCenter:()=>Z_,getInnerMostAxes:()=>bD,getPermuted:()=>J_,getRaggedRank:()=>j_,getReductionAxes:()=>nu,getReshaped:()=>Q_,getReshapedPermuted:()=>tO,getRowPartitionTypesHelper:()=>K_,getSliceBeginCoords:()=>eO,getSliceSize:()=>rO,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>kO,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>EO,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>$O,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>FO,getSparseReshapeInputOutputMismatchErrorMessage:()=>_O,getSparseReshapeInputOutputMultipleErrorMessage:()=>AO,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>RO,getSparseReshapeNegativeOutputDimErrorMessage:()=>DO,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>BO,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>OO,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>PO,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>LO,getUndoAxesPermutation:()=>yD,isIdentityPermutation:()=>SO,log:()=>L$,mergeRealAndImagArrays:()=>lO,prepareAndValidate:()=>G2,prepareSplitSize:()=>NO,segment_util:()=>Ah,shouldFuse:()=>us,slice_util:()=>ae,splitRealAndImagArrays:()=>mO,tupleValuesAreOne:()=>ts,upcastType:()=>Qt,validateDefaultValueShape:()=>X_,validateInput:()=>dh,validateUpdateShape:()=>rb,warn:()=>Zr});function W_(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function H_(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Gr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Gr||(Gr={}));function q_(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function K_(r){let t={FIRST_DIM_SIZE:Gr.FIRST_DIM_SIZE,VALUE_ROWIDS:Gr.VALUE_ROWIDS,ROW_LENGTHS:Gr.ROW_LENGTHS,ROW_SPLITS:Gr.ROW_SPLITS,ROW_LIMITS:Gr.ROW_LIMITS,ROW_STARTS:Gr.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function j_(r){return r.length===0?0:r[0]===Gr.FIRST_DIM_SIZE?r.length-1:r.length}function X_(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var Fl=30;function Y_(r){return r<=Fl?r:$s(r,Math.floor(Math.sqrt(r)))}function Z_(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function Q_(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function J_(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function tO(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function eO(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function rO(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var oO=1.7580993408473768,nO=1.0507009873554805;var sO=.3275911,aO=.254829592,iO=-.284496736,pO=1.421413741,cO=-1.453152027,uO=1.061405429;function lO(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function mO(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function fO(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function dO(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function hO(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function gO(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function xO(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function yO(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var Fh="->",bO=/->/g,xC=",",yC="...";function CO(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(bO,"").length)/Fh.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Fh}").`);let[o,n]=r.split(Fh);E(o.indexOf(yC)===-1,()=>`The ellipsis notation ("${yC}") is not supported yet.`);let s=o.split(xC),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==xC&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let c=i.length,u=n.length,l=[];for(let m=u;m<c;++m)l.push(m);return{allDims:i,summedDims:l,idDims:p}}function TO(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function wO(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function IO(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=vO(t,i);for(let c of p)s.indexOf(c)===-1&&(o[a].push(c),s.push(c))}return{path:e,steps:o}}function SO(r){return r.every((t,e)=>t===e)}function vO(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function NO(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function kO(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function EO(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function $O(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function RO(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function DO(r,t){return`size ${r} must be non-negative, not ${t}`}function FO(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function AO(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function _O(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function OO(){return"segment ids must be >= 0"}function PO(){return"segment ids are not increasing"}function LO(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function BO(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var Ah={};At(Ah,{collectGatherOpShapeInfo:()=>GO,computeOutShape:()=>VO,segOpComputeOptimalWindowSize:()=>MO});function MO(r,t){let e=!1,o;for(r<=Fl?(o=r,e=!0):o=$s(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=$s(r,o+1);return o}function VO(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function GO(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let l=0;l<o;++l)if(r.shape[l]!==t.shape[l])throw new Error(`x.shape[${l}]: ${r.shape[l]} should be equal to indices.shape[${l}]: ${t.shape[l]}.`);let a=r.shape[e],i=[],p=1,c=1,u=1;for(let l=0;l<o;++l)i.push(r.shape[l]),p*=r.shape[l];for(let l=o;l<e;l++)i.push(r.shape[l]),c*=r.shape[l];for(let l=o;l<n;l++)i.push(t.shape[l]);for(let l=e+1;l<s;l++)i.push(r.shape[l]),u*=r.shape[l];return{batchSize:p,sliceSize:u,outerSize:c,dimSize:a,outputShape:i}}function UO(r){try{return r.map(t=>li(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function zO(r){return r.map(t=>ui(t))}var ge={};At(ge,{nonMaxSuppressionV3Impl:()=>kl,nonMaxSuppressionV4Impl:()=>El,nonMaxSuppressionV5Impl:()=>$l,whereImpl:()=>Il});var WO=_();WO.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var je;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(je||(je={}));var CC;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(CC||(CC={}));var qO={};function Al(r){return qO[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return oe(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,p).map(m=>oe(m,e,o,n));let c=oe(t.inputNames.slice(i)[0],e,o,n),u=c.dataSync();return s.type==="number"?u[0]:y.toNestedArray(c.shape,u)}let a=t.attrParams[r];return a&&a.value}function oe(r,t,e,o){let[n,s]=Se(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[_l(n,i)]);return a!==void 0?t[_l(n,a)][s]:void 0}function TC(r,t,e){return t[_l(r,e.currentContextId)]}function ar(r,t){let[e,o,n]=Se(r);return[_l(e,t&&t.currentContextId),o,n]}function _l(r,t){return t?`${r}-${t}`:r}function Se(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function jp(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function Ir(r){return r.kept?r:Le(r)}var _h={};At(_h,{json:()=>KO});var KO=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Oh={};At(Oh,{json:()=>jO});var jO=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Ph={};At(Ph,{json:()=>XO});var XO=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Lh={};At(Lh,{json:()=>YO});var YO=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var Bh={};At(Bh,{json:()=>ZO});var ZO=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Mh={};At(Mh,{json:()=>QO});var QO=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Vh={};At(Vh,{json:()=>JO});var JO=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Gh={};At(Gh,{json:()=>tP});var tP=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Uh={};At(Uh,{json:()=>eP});var eP=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var zh={};At(zh,{json:()=>rP});var rP=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var Wh={};At(Wh,{json:()=>oP});var oP=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Hh={};At(Hh,{json:()=>nP});var nP=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var qh={};At(qh,{json:()=>sP});var sP=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var Kh={};At(Kh,{json:()=>aP});var aP=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var jh={};At(jh,{json:()=>iP});var iP=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var Xh={};At(Xh,{json:()=>pP});var pP=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Yh={};At(Yh,{json:()=>cP});var cP=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var Zh={};At(Zh,{json:()=>uP});var uP=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var Qh={};At(Qh,{json:()=>lP});var lP=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var Xp=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[_h,Oh,Ph,Lh,Bh,Mh,Vh,Gh,Uh,zh,Wh,Hh,qh,Kh,jh,Xh,Yh,Zh,Qh],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?n.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),p=[],c=[],u={},l={};e!=null&&(u=this.mapSignatureEntries(e.inputs),l=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(g=>{let h=i[g];h.inputNames.forEach((x,b)=>{let[w,,I]=ar(x),N=i[w];if(N.outputs!=null){let $=N.outputs.indexOf(I);if($!==-1){let D=`${w}:${$}`;h.inputNames[b]=D}}h.inputs.push(N),N.children.push(h)})}),Object.keys(l).length===0?m.forEach(g=>{let h=i[g];h.children.length===0&&c.push(h)}):Object.keys(l).forEach(g=>{let[h]=ar(g),x=i[h];x!=null&&(x.signatureKey=l[g],c.push(x))}),Object.keys(u).length>0?Object.keys(u).forEach(g=>{let[h]=ar(g),x=i[h];x&&(x.signatureKey=u[g],p.push(x))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:i,inputs:p,outputs:c,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=Al(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=Ol(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ol(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=Ul(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ul(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=Ll(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=Ll(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=Gl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Gl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=Pl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Pl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=Wl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Wl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=Vl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Vl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=zl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=zl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=Bl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Bl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=Ml(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ml(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=wC(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=wC(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((l,m)=>(l[m.name]=this.mapNode(m),m.op==="Const"&&n.push(l[m.name]),l),{}));let a=[],i=[];t.signature.inputArg.forEach(l=>{let[m]=ar(l.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:Jh(l.type),type:"dtype"}},children:[]};f.signatureKey=l.name,a.push(f),s[m]=f}),Object.keys(s).forEach(l=>{let m=s[l];m.inputNames.forEach((f,d)=>{let[g,,h]=ar(f),x=s[g];if(x.outputs!=null){let b=x.outputs.indexOf(h);if(b!==-1){let w=`${g}:${b}`;m.inputNames[d]=w}}m.inputs.push(x),x.children.push(m)})});let c=t.ret;t.signature.outputArg.forEach(l=>{let[m,f]=ar(c[l.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let u=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:u}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function mP(r){let t=_().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function IC(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):mP(r);return t?e:e.toLowerCase()}function Ol(r,t,e,o=!1){let n=r[t];return n!=null?IC(n.s,o):e}function Pl(r,t,e){let o=r[t];return o?o.b:e}function Ll(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function Jh(r){switch(typeof r=="string"&&(r=je[r]),r){case je.DT_FLOAT:case je.DT_HALF:return"float32";case je.DT_INT32:case je.DT_INT64:case je.DT_INT8:case je.DT_UINT8:return"int32";case je.DT_BOOL:return"bool";case je.DT_DOUBLE:return"float32";case je.DT_STRING:return"string";default:return null}}function wC(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function Bl(r,t,e){let o=r[t];return o&&o.type?Jh(o.type):e}function Ml(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>Jh(n)):e}function SC(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function Vl(r,t,e){let o=r[t];return o&&o.shape?SC(o.shape):e}function Gl(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function Ul(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>IC(s,o)):e}function zl(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>SC(n)):e}function Wl(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var Hl=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return oe(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return oe(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return Ll(this.node.rawAttrs,t,e);if(o.s!=null)return Ol(this.node.rawAttrs,t,e);if(o.b!=null)return Pl(this.node.rawAttrs,t,e);if(o.shape!=null)return Vl(this.node.rawAttrs,t,e);if(o.type!=null)return Bl(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return Gl(this.node.rawAttrs,t,e);if(o.list.s!=null)return Ul(this.node.rawAttrs,t,e);if(o.list.shape!=null)return zl(this.node.rawAttrs,t,e);if(o.list.b!=null)return Wl(this.node.rawAttrs,t,e);if(o.list.type!=null)return Ml(this.node.rawAttrs,t,e)}return e}};var Nt={};At(Nt,{OP_SCOPE_SUFFIX:()=>Qd,abs:()=>pe,acos:()=>su,acosh:()=>au,add:()=>$t,addN:()=>mb,all:()=>pu,any:()=>uu,argMax:()=>lu,argMin:()=>mu,asin:()=>fu,asinh:()=>du,atan:()=>hu,atan2:()=>gu,atanh:()=>xu,avgPool:()=>Ti,avgPool3d:()=>hb,basicLSTMCell:()=>gb,batchNorm:()=>_r,batchNorm2d:()=>yb,batchNorm3d:()=>bb,batchNorm4d:()=>Cb,batchToSpaceND:()=>wi,bincount:()=>bu,booleanMaskAsync:()=>NA,broadcastArgs:()=>Tb,broadcastTo:()=>Or,buffer:()=>et,cast:()=>xt,ceil:()=>Cu,clipByValue:()=>Tu,clone:()=>Le,complex:()=>ke,concat:()=>_t,concat1d:()=>wu,concat2d:()=>wb,concat3d:()=>Ib,concat4d:()=>Sb,conv1d:()=>Iu,conv2d:()=>Pr,conv2dTranspose:()=>vu,conv3d:()=>vb,conv3dTranspose:()=>kb,cos:()=>Nu,cosh:()=>ku,cosineWindow:()=>Kp,cumprod:()=>Eu,cumsum:()=>$u,denseBincount:()=>Eb,depthToSpace:()=>Ru,depthwiseConv2d:()=>$o,diag:()=>$b,dilation2d:()=>Du,div:()=>Vt,divNoNan:()=>Fu,dot:()=>Au,dropout:()=>LA,einsum:()=>Rb,elu:()=>Si,enclosingPowerOfTwo:()=>kh,equal:()=>Ii,erf:()=>_u,euclideanNorm:()=>Bu,exp:()=>Be,expandDims:()=>Ke,expm1:()=>Mu,eye:()=>Vu,fft:()=>_o,fill:()=>Eo,floor:()=>vi,floorDiv:()=>bi,fused:()=>Eh,gather:()=>Ni,gatherND:()=>OA,greater:()=>ro,greaterEqual:()=>ki,ifft:()=>so,imag:()=>ko,image:()=>B_,inTopKAsync:()=>MA,irfft:()=>Gi,isFinite:()=>Gu,isInf:()=>Uu,isNaN:()=>zu,leakyRelu:()=>Ei,less:()=>Wu,lessEqual:()=>Fo,linalg:()=>M_,linspace:()=>Ab,localResponseNormalization:()=>qu,log:()=>Tr,log1p:()=>$i,logSigmoid:()=>Ku,logSoftmax:()=>ju,logSumExp:()=>Di,logicalAnd:()=>oo,logicalNot:()=>Fi,logicalOr:()=>Ai,logicalXor:()=>Xu,losses:()=>V_,lowerBound:()=>_b,matMul:()=>wt,max:()=>or,maxPool:()=>_i,maxPool3d:()=>Ob,maxPoolWithArgmax:()=>Pb,maximum:()=>Zu,mean:()=>no,meshgrid:()=>Lb,min:()=>os,minimum:()=>Oi,mirrorPad:()=>Qu,mod:()=>Ju,moments:()=>Bb,movingAverage:()=>EA,mul:()=>st,multiRNNCell:()=>Mb,multinomial:()=>Vb,neg:()=>fe,norm:()=>eo,notEqual:()=>Pi,oneHot:()=>eu,ones:()=>Mr,onesLike:()=>tl,op:()=>S,outerProduct:()=>Gb,pad:()=>nr,pad1d:()=>Ub,pad2d:()=>zb,pad3d:()=>Wb,pad4d:()=>Hb,pool:()=>el,pow:()=>Do,prelu:()=>Bi,print:()=>Zc,prod:()=>rl,raggedGather:()=>qb,raggedTensorToTensor:()=>Kb,rand:()=>jb,randomGamma:()=>l0,randomNormal:()=>il,randomStandardNormal:()=>m0,randomUniform:()=>pl,range:()=>Ao,real:()=>Jr,reciprocal:()=>cl,relu:()=>Vr,relu6:()=>Mi,reshape:()=>P,reverse:()=>$e,reverse1d:()=>f0,reverse2d:()=>d0,reverse3d:()=>h0,reverse4d:()=>g0,rfft:()=>Oo,round:()=>Vi,rsqrt:()=>ul,scalar:()=>mt,scatterND:()=>RA,searchSorted:()=>zp,selu:()=>ll,separableConv2d:()=>ml,setdiff1dAsync:()=>x0,sigmoid:()=>rr,sign:()=>fl,signal:()=>Rh,sin:()=>dl,sinh:()=>hl,slice:()=>ht,slice1d:()=>y0,slice2d:()=>b0,slice3d:()=>C0,slice4d:()=>T0,softmax:()=>gl,softplus:()=>Ri,spaceToBatchND:()=>Li,sparse:()=>G_,sparseToDense:()=>AA,spectral:()=>L_,split:()=>wr,sqrt:()=>ns,square:()=>Lr,squaredDifference:()=>Ui,squeeze:()=>Po,stack:()=>de,step:()=>zi,stridedSlice:()=>yl,string:()=>U_,sub:()=>lt,sum:()=>It,tan:()=>bl,tanh:()=>rs,tensor:()=>me,tensor1d:()=>Ce,tensor2d:()=>Lo,tensor3d:()=>eb,tensor4d:()=>w0,tensor5d:()=>I0,tensor6d:()=>S0,tile:()=>Br,topk:()=>Cl,transpose:()=>yi,truncatedNormal:()=>v0,unique:()=>Tl,unsortedSegmentSum:()=>wl,unstack:()=>Re,upperBound:()=>N0,variable:()=>k0,where:()=>qe,whereAsync:()=>Sl,zeros:()=>Me,zerosLike:()=>Ro});var vC=(r,t,e,o=Nt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var NC=(r,t,e,o=Nt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(oe(r.inputNames[0],t,e))];case"Prod":return[o.prod(C("x",r,t,e),C("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(oe(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Ve(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function kC(r){return!(typeof r=="number"||r.some(t=>t<0))}function Wi(r,t,e){let o=ql(r,e),n=!kC(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=ql(s.shape,o)}),!kC(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function ql(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var Kl=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=mt(0),Cr(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Ve(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,Cr(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return me([],[0].concat(this.elementShape));let o=this.readMany(t);return Ve(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),de(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return me([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Ve(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),_t(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,Re(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];ee(()=>{e=P(e,[1,o,s]);for(let p=0;p<t.length;++p){let u=[0,p===0?0:n[p-1],0],l=[1,t[p],s];a[p]=P(ht(e,u,l),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}};var Hi=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Ve(e,s.shape,"TensorList shape mismatch: "),Cr(s)}),this.idTensor=mt(0),this.maxNumElements=n,Cr(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Ve(t,this.elementShape,"TensorList shape mismatch: ");let n=Wi(this.elementShape,this.tensors,t);return ee(()=>{let s=this.tensors.map(a=>P(a,n));return de(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=Wi(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Ve(n.shape,t,"TensorList shape mismatch: "),P(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Ve(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Cr(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Ve(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=Wi(this.elementShape,this.tensors,e);return P(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Ve(this.elementShape,e.shape,"TensorList shape mismatch: "),Cr(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Ve(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=Wi(this.elementShape,this.tensors,o);return t.length===0?me([],[0].concat(n)):ee(()=>{let s=t.map(a=>P(this.tensors[a],n));return de(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Ve(this.elementShape,e,"TensorList shape mismatch: ");let o=Wi(this.elementShape,this.tensors,e);return this.size()===0?me([],[0].concat(o)):ee(()=>{let n=this.tensors.map(s=>P(s,o));return _t(n,0)})}};function EC(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Ve(n,t,"TensorList shape mismatch: ");let s=Re(r);return new Hi(s,t,o)}function $C(r,t,e,o){return new Hi([],r,t,o)}function RC(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new Hi([],e,r.dtype,o),a=Re(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function DC(r,t,e){let o=0,n=t.map(u=>(o+=u,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=ql(s,e),i=o===0?0:r.size/o,p=ee(()=>{let u=[];r=P(r,[1,o,i]);for(let l=0;l<t.length;++l){let f=[0,l===0?0:n[l-1],0],d=[1,t[l],i];u[l]=P(ht(r,f,d),a)}return r.dispose(),u}),c=new Hi([],e,r.dtype,t.length);for(let u=0;u<p.length;u++)c.setItem(u,p[u]);return c}var FC=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(u=>u.id),p=await a[0].data();a.forEach(u=>{!u.kept&&i.indexOf(u.id)===-1&&u.dispose()});let c=s;for(;p[0];){let u=c;c=await e.functionMap[o].executeFunctionAsync(c,e.tensorArrayMap,e.tensorListMap);let l=c.map(f=>f.id);u.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(c,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()})}return c}case"LoopCond":{let o=C("pred",r,t,e);return[Ir(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=Ir(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>oe(n,t,e)!==void 0);if(o){let n=oe(o,t,e);return[Ir(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[Ir(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[Ir(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[Ir(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),p=C("identicalElementShapes",r,t,e),c=C("name",r,t,e),u=new Kl(c,n,o,s,p,a,i);return e.addTensorArray(u),[u.idTensor,mt(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[mt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=RC(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=$C(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=EC(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=DC(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[mt(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function AC(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",c=C("numArgs",r,t,e);if(s){if(i&&c!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&c!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let u=C("strides",r,t,e),l=jp(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,g]=C("args",r,t,e);a&&(g=d,d=void 0);let h=C("leakyreluAlpha",r,t,e);return{stride:u,pad:l,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:n,leakyreluAlpha:h}}var _C=(r,t,e,o=Nt)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=jp(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:c,activationFunc:u,leakyreluAlpha:l}=AC(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:u,preluActivationWeights:c,leakyreluAlpha:l})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:c,activationFunc:u,leakyreluAlpha:l}=AC(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:u,preluActivationWeights:c,leakyreluAlpha:l})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=jp(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=jp(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:p,indexes:c}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,c]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],p=n[2],c=a[1],u=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,p],s,[c,u],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var OC=(r,t,e,o=Nt)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),p=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function tg(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),p=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var PC=async(r,t,e,o,n=Nt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:c,softNmsSigma:u}=tg(r,t,e),l=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,c,u);return[l.selectedIndices,l.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:c}=tg(r,t,e),u=C("padToMaxOutputSize",r,t,e),l=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,c,u);return[l.selectedIndices,l.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:c}=tg(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,c)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var LC=(r,t,e,o=Nt)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var BC=(r,t,e,o=Nt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[oe(r.name,t,e)||n];case"Placeholder":return[oe(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let u=C("x",r,t,e);return[Ir(u)]}case"IdentityN":return C("x",r,t,e).map(u=>Ir(u));case"Snapshot":let s=C("x",r,t,e);return[Ir(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(u=>o.tensor1d(u.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),p=C("message",r,t,e),c=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let u=0;u<i.length;u++)console.log(Array.prototype.slice.call(i[u].dataSync()).slice(0,c));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var jl=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=mt(0),this.tensorMap=new Map,Cr(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return mt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),ee(()=>{let n=Re(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],c=n[i];Cr(c),this.tensorMap.set(p,c)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return ee(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return de(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var MC=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=C("keyDType",r,t,e),s=C("valueDType",r,t,e),a=new jl(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var VC=(r,t,e,o=Nt)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),p=C("method",r,t,e),c=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,c)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),p=C("interpolation",r,t,e),c=C("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),c.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var GC=(r,t,e,o=Nt)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var UC=(r,t,e,o=Nt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=C("numArgs",r,t,e),c=C("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[u,l]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:u,activation:s,preluActivationWeights:l,leakyreluAlpha:c})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var zC=(r,t,e,o=Nt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(C("sparseIndices",r,t,e),C("outputShape",r,t,e),C("sparseValues",r,t,e),C("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var WC=(r,t,e,o=Nt)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,p)]}case"Mean":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,p)]}case"Min":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,p)]}case"Sum":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,p)]}case"All":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,p)]}case"Any":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,p)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,p)]}case"Cumprod":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),c=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,p,c)]}case"Cumsum":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),c=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,p,c)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),p=C("weights",r,t,e),c=C("size",r,t,e),u=C("binaryOutput",r,t,e);return[o.denseBincount(i,p,c,u)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var HC=(r,t,e,o=Nt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),p=C("endMask",r,t,e),c=C("ellipsisMask",r,t,e),u=C("newAxisMask",r,t,e),l=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,c,u,l)]}case"Pack":return ee(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(c=>{let u=y.arraysEqual(c.shape,a);if(!u&&!y.arraysEqual(o.squeeze(c).shape,i))throw new Error("the input tensors shape does not match");return u?c:o.reshape(c,a)});return[o.stack(p,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var qC=(r,t,e,o=Nt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var KC=(r,t,e,o=Nt)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var jC=(r,t,e,o=Nt)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var XC=(r,t,e,o=Nt)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function eg(r,t,e,o,n=ee){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>vC(a,i,p));case"basic_math":return n(()=>NC(a,i,p));case"control":return FC(a,i,p);case"convolution":return n(()=>_C(a,i,p));case"creation":return n(()=>OC(a,i,p));case"dynamic":return PC(a,i,p);case"evaluation":return n(()=>LC(a,i,p));case"image":return n(()=>VC(a,i,p));case"graph":return n(()=>BC(a,i,p));case"logical":return n(()=>GC(a,i,p));case"matrices":return n(()=>UC(a,i,p));case"normalization":return n(()=>zC(a,i,p));case"reduction":return n(()=>WC(a,i,p));case"slice_join":return n(()=>HC(a,i,p));case"sparse":return n(()=>qC(a,i,p));case"spectral":return n(()=>KC(a,i,p));case"string":return n(()=>jC(a,i,p));case"transformation":return n(()=>XC(a,i,p));case"hash_table":return MC(a,i,p,o);case"custom":let c=Al(a.op);if(c&&c.customExecutor)return c.customExecutor(new Hl(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Yp=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function rg(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,c=Object.keys(r).map(m=>Se(m)[0]),u=[];o!=null&&(u=o.map(m=>Se(m.name)[0]));let l=[...t];for(;l.length>0;){let m=l.pop();if((og(m)||OP(m)||PP(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&c.indexOf(m.name)===-1&&u.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),l.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function YC(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(u=>Se(u)[0]).map(u=>r.nodes[u]),i=r.initNodes;a.forEach(u=>{o.has(u.name)&&s.push(u)}),r.weights.forEach(u=>{o.has(u.name)&&s.push(u)}),i?.forEach(u=>{o.has(u.name)&&s.push(u)});let p=new Set,c=[];for(;s.length>0;){let u=s.pop();p.add(u.name),t[u.name]||c.push(u),u.children.forEach(l=>{!p.has(l.name)&&o.has(l.name)&&l.inputs.every(m=>p.has(m.name))&&s.push(l)})}return c}var FP=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],AP=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],_P=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function og(r){return FP.indexOf(r.op)>=0}function OP(r){return AP.indexOf(r.op)>=0}function PP(r){return _P.indexOf(r.op)>=0}var Zp=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=rg(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(c=>c.name),p=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${n}]`)}return YC(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(l=>this.graph.nodes[Se(l)[0]]),s=e.map(l=>Se(l)[0]),a=s.map(l=>this.graph.nodes[l]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),p=this.compiledMap.get(i);p==null&&(p=this.compile(t,a),this.compiledMap.set(i,p));let c={},u={};return ee(()=>{let l=new Yp(this.weightMap,c,u,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(g=>{let[h,x]=Se(g),b=[];b[x]=t[g],m[h]=b});let f=this.getFrozenTensorIds(m),d={};for(let g=0;g<p.length;g++){let h=p[g];if(!m[h.name]){let x=eg(h,m,l,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${h.op}' returned a promise. Please use model.executeAsync() instead.`);m[h.name]=x,this.checkTensorForDisposal(h.name,h,m,l,f,s,d)}}return this.parent==null&&l.dispose(f),e.map(g=>oe(g,m,l))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(p=>{p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length)}),e.inputs.forEach(p=>{if(p.category!=="control"){let c=TC(p.name,o,n);c?.forEach(u=>{if(u&&!u.kept&&!s.has(u.id)){let l=i[u.id];if(l===1){if(!this.keepTensorForDebug)u.dispose();else{let[m,f]=ar(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=u:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=u)}delete i[u.id]}else l!=null&&i[u.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=_().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(u){console.warn(u.message)}this.resetIntermediateTensors();let a=new Yp(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(u=>oe(u,this.tensorsMap,a)),p=i.map(u=>u.id),c=Object.keys(t).map(u=>t[u].id);return this.keepIds=new Set([...p,...c,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(w=>this.graph.nodes[Se(w)[0]]),i=o.map(w=>Se(w)[0]),p=i.map(w=>this.graph.nodes[w]);p.length===0&&(p=this._outputs);let{usedNodes:c,missingInputs:u,dynamicNode:l,syncInputs:m}=rg(t,p,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(w=>({node:w,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(w=>{let[I,N]=Se(w),$=[];$[N]=t[w],d[I]=$});let g={},h=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let w=this.processStack(a,f,e,d,x,h,i,g,c);await Promise.all(w)}l==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=p.filter(w=>!og(w)&&!oe(w.name,d,e)).map(w=>w.name);if(b.length>0){let w="";throw l!=null&&(w=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${u}]. ${w}`)}return d}processStack(t,e,o,n,s,a,i,p,c){let u=[];for(;e.length>0;){let l=e.pop();o.currentContext=l.contexts;let m="";if(l.node.op==="Enter"&&C("isConstant",l.node,n,o)&&([m]=ar(l.node.name,o)),n[l.node.name]==null){let f=eg(l.node,n,o,this._resourceManager);m||([m]=ar(l.node.name,o));let d=o.currentContext;y.isPromise(f)?u.push(f.then(g=>(n[m]=g,o.currentContext=d,this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,c),g))):(n[m]=f,this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,c))}else this.processChildNodes(l.node,e,o,n,s,c)}return u}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=ar(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(c=>!!oe(c,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(c=>!!oe(c,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=Se(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,c)=>a[c]===-1||a[c]===p);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=Se(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=Se(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Xl=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var LP="?tfjs-format=file",BP="model.json",Yl=class{constructor(t,e={},o=_p){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Xl}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new Zp(Xp.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=Xp.Instance.transformGraph(t.modelInitializer);this.initializer=new Zp(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Dt?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Dt)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function Zl(r,t={},e=_p){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=MP(r));let o=new Yl(r,t,e);return await o.load(),o}function MP(r){return r.endsWith("/")||(r=r+"/"),`${r}${BP}${LP}`}R().prototype.abs=function(){return this.throwIfDisposed(),pe(this)};R().prototype.acos=function(){return this.throwIfDisposed(),su(this)};R().prototype.acosh=function(){return this.throwIfDisposed(),au(this)};R().prototype.add=function(r){return this.throwIfDisposed(),$t(this,r)};R().prototype.all=function(r,t){return this.throwIfDisposed(),pu(this,r,t)};R().prototype.any=function(r,t){return this.throwIfDisposed(),uu(this,r,t)};R().prototype.argMax=function(r){return this.throwIfDisposed(),lu(this,r)};R().prototype.argMin=function(r){return this.throwIfDisposed(),mu(this,r)};R().prototype.asScalar=function(){return this.throwIfDisposed(),E(this.size===1,()=>"The array must have only 1 element."),P(this,[])};R().prototype.asType=function(r){return this.throwIfDisposed(),xt(this,r)};R().prototype.as1D=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.as2D=function(r,t){return this.throwIfDisposed(),P(this,[r,t])};R().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),P(this,[r,t,e])};R().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),P(this,[r,t,e,o])};R().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),P(this,[r,t,e,o,n])};R().prototype.asin=function(){return this.throwIfDisposed(),fu(this)};R().prototype.asinh=function(){return this.throwIfDisposed(),du(this)};R().prototype.atan=function(){return this.throwIfDisposed(),hu(this)};R().prototype.atan2=function(r){return this.throwIfDisposed(),gu(this,r)};R().prototype.atanh=function(){return this.throwIfDisposed(),xu(this)};R().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),Ti(this,r,t,e,o)};R().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),wi(this,r,t)};R().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),_r(this,r,t,e,o,n)};R().prototype.broadcastTo=function(r){return this.throwIfDisposed(),Or(this,r)};R().prototype.cast=function(r){return this.throwIfDisposed(),xt(this,r)};R().prototype.ceil=function(){return this.throwIfDisposed(),Cu(this)};R().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),Tu(this,r,t)};R().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Dt&&(r=[r]),_t([this,...r],t)};R().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Iu(this,r,t,e,o,n,s)};R().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),vu(this,r,t,e,o,n)};R().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Pr(this,r,t,e,o,n,s)};R().prototype.cos=function(){return this.throwIfDisposed(),Nu(this)};R().prototype.cosh=function(){return this.throwIfDisposed(),ku(this)};R().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),Eu(this,r,t,e)};R().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),$u(this,r,t,e)};R().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),Ru(this,r,t)};R().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),$o(this,r,t,e,o,n,s)};R().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),Du(this,r,t,e,o,n)};R().prototype.divNoNan=function(r){return this.throwIfDisposed(),Fu(this,r)};R().prototype.div=function(r){return this.throwIfDisposed(),Vt(this,r)};R().prototype.dot=function(r){return this.throwIfDisposed(),Au(this,r)};R().prototype.elu=function(){return this.throwIfDisposed(),Si(this)};R().prototype.equal=function(r){return this.throwIfDisposed(),Ii(this,r)};R().prototype.erf=function(){return this.throwIfDisposed(),_u(this)};R().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),Bu(this,r,t)};R().prototype.exp=function(){return this.throwIfDisposed(),Be(this)};R().prototype.expandDims=function(r){return this.throwIfDisposed(),Ke(this,r)};R().prototype.expm1=function(){return this.throwIfDisposed(),Mu(this)};R().prototype.fft=function(){return this.throwIfDisposed(),_o(this)};R().prototype.flatten=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.floor=function(){return this.throwIfDisposed(),vi(this)};R().prototype.floorDiv=function(r){return this.throwIfDisposed(),bi(this,r)};R().prototype.gather=function(r,t){return this.throwIfDisposed(),Ni(this,r,t)};R().prototype.greaterEqual=function(r){return this.throwIfDisposed(),ki(this,r)};R().prototype.greater=function(r){return this.throwIfDisposed(),ro(this,r)};R().prototype.ifft=function(){return this.throwIfDisposed(),so(this)};R().prototype.irfft=function(){return this.throwIfDisposed(),Gi(this)};R().prototype.isFinite=function(){return this.throwIfDisposed(),Gu(this)};R().prototype.isInf=function(){return this.throwIfDisposed(),Uu(this)};R().prototype.isNaN=function(){return this.throwIfDisposed(),zu(this)};R().prototype.leakyRelu=function(r){return this.throwIfDisposed(),Ei(this,r)};R().prototype.lessEqual=function(r){return this.throwIfDisposed(),Fo(this,r)};R().prototype.less=function(r){return this.throwIfDisposed(),Wu(this,r)};R().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),qu(this,r,t,e,o)};R().prototype.logSigmoid=function(){return this.throwIfDisposed(),Ku(this)};R().prototype.logSoftmax=function(r){return this.throwIfDisposed(),ju(this,r)};R().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),Di(this,r,t)};R().prototype.log=function(){return this.throwIfDisposed(),Tr(this)};R().prototype.log1p=function(){return this.throwIfDisposed(),$i(this)};R().prototype.logicalAnd=function(r){return this.throwIfDisposed(),oo(this,r)};R().prototype.logicalNot=function(){return this.throwIfDisposed(),Fi(this)};R().prototype.logicalOr=function(r){return this.throwIfDisposed(),Ai(this,r)};R().prototype.logicalXor=function(r){return this.throwIfDisposed(),Xu(this,r)};R().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),wt(this,r,t,e)};R().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),_i(this,r,t,e,o)};R().prototype.max=function(r,t){return this.throwIfDisposed(),or(this,r,t)};R().prototype.maximum=function(r){return this.throwIfDisposed(),Zu(this,r)};R().prototype.mean=function(r,t){return this.throwIfDisposed(),no(this,r,t)};R().prototype.min=function(r,t){return this.throwIfDisposed(),os(this,r,t)};R().prototype.minimum=function(r){return this.throwIfDisposed(),Oi(this,r)};R().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),Qu(this,r,t)};R().prototype.mod=function(r){return this.throwIfDisposed(),Ju(this,r)};R().prototype.mul=function(r){return this.throwIfDisposed(),st(this,r)};R().prototype.neg=function(){return this.throwIfDisposed(),fe(this)};R().prototype.norm=function(r,t,e){return this.throwIfDisposed(),eo(this,r,t,e)};R().prototype.notEqual=function(r){return this.throwIfDisposed(),Pi(this,r)};R().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),eu(this,r,t,e)};R().prototype.onesLike=function(){return this.throwIfDisposed(),tl(this)};R().prototype.pad=function(r,t){return this.throwIfDisposed(),nr(this,r,t)};R().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),el(this,r,t,e,o,n,s)};R().prototype.pow=function(r){return this.throwIfDisposed(),Do(this,r)};R().prototype.prelu=function(r){return this.throwIfDisposed(),Bi(this,r)};R().prototype.prod=function(r,t){return this.throwIfDisposed(),rl(this,r,t)};R().prototype.reciprocal=function(){return this.throwIfDisposed(),cl(this)};R().prototype.relu=function(){return this.throwIfDisposed(),Vr(this)};R().prototype.relu6=function(){return this.throwIfDisposed(),Mi(this)};R().prototype.reshapeAs=function(r){return this.throwIfDisposed(),P(this,r.shape)};R().prototype.reshape=function(r){return this.throwIfDisposed(),P(this,r)};R().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Rl(this,r,t,e)};R().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Dl(this,r,t,e)};R().prototype.reverse=function(r){return this.throwIfDisposed(),$e(this,r)};R().prototype.rfft=function(){return this.throwIfDisposed(),Oo(this)};R().prototype.round=function(){return this.throwIfDisposed(),Vi(this)};R().prototype.rsqrt=function(){return this.throwIfDisposed(),ul(this)};R().prototype.selu=function(){return this.throwIfDisposed(),ll(this)};R().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),ml(this,r,t,e,o,n,s)};R().prototype.sigmoid=function(){return this.throwIfDisposed(),rr(this)};R().prototype.sign=function(){return this.throwIfDisposed(),fl(this)};R().prototype.sin=function(){return this.throwIfDisposed(),dl(this)};R().prototype.sinh=function(){return this.throwIfDisposed(),hl(this)};R().prototype.slice=function(r,t){return this.throwIfDisposed(),ht(this,r,t)};R().prototype.softmax=function(r){return this.throwIfDisposed(),gl(this,r)};R().prototype.softplus=function(){return this.throwIfDisposed(),Ri(this)};R().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),Li(this,r,t)};R().prototype.split=function(r,t){return this.throwIfDisposed(),wr(this,r,t)};R().prototype.sqrt=function(){return this.throwIfDisposed(),ns(this)};R().prototype.square=function(){return this.throwIfDisposed(),Lr(this)};R().prototype.squaredDifference=function(r){return this.throwIfDisposed(),Ui(this,r)};R().prototype.squeeze=function(r){return this.throwIfDisposed(),Po(this,r)};R().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Dt?[this,r]:[this,...r];return de(e,t)};R().prototype.step=function(r){return this.throwIfDisposed(),zi(this,r)};R().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),yl(this,r,t,e,o,n,s,a,i)};R().prototype.sub=function(r){return this.throwIfDisposed(),lt(this,r)};R().prototype.sum=function(r,t){return this.throwIfDisposed(),It(this,r,t)};R().prototype.tan=function(){return this.throwIfDisposed(),bl(this)};R().prototype.tanh=function(){return this.throwIfDisposed(),rs(this)};R().prototype.tile=function(r){return this.throwIfDisposed(),Br(this,r)};R().prototype.toBool=function(){return this.throwIfDisposed(),xt(this,"bool")};R().prototype.toFloat=function(){return this.throwIfDisposed(),xt(this,"float32")};R().prototype.toInt=function(){return this.throwIfDisposed(),xt(this,"int32")};R().prototype.topk=function(r,t){return this.throwIfDisposed(),Cl(this,r,t)};R().prototype.transpose=function(r){return this.throwIfDisposed(),yi(this,r)};R().prototype.unique=function(r){return this.throwIfDisposed(),Tl(this,r)};R().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),wl(this,r,t)};R().prototype.unstack=function(r){return this.throwIfDisposed(),Re(this,r)};R().prototype.where=function(r,t){return this.throwIfDisposed(),qe(r,this,t)};R().prototype.zerosLike=function(){return this.throwIfDisposed(),Ro(this)};var ls={},Ql={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function ZC(r,t){ls[r]=t}function Ge(r,t){if(!(r in ls)||t!=null){let o=GP(r,t);if(o!==null)ls[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=ls[r];return e==null||e.isContextLost()?(delete ls[r],Ge(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),ls[r])}function VP(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function GP(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??VP(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete ls[r]},!1),_().getBool("SOFTWARE_WEBGL_ENABLED")&&(Ql.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Ql)||e.getContext("experimental-webgl",Ql):e.getContext("webgl2",Ql)}var Bo;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Bo||(Bo={}));var xe;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(xe||(xe={}));var ce;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(ce||(ce={}));function ms(r,t){return[t,r]}function QC(r,t){return r*t}function Qp(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function Ur(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function JC(r,t){let[e,o]=Ur(r,t);return e*o*4}function Jp(r,t){let e=r,o,n,s,a,i,p,c,u,l,m;return _().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,c=4,u=1,l=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,c=4,u=4,l=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:l,textureTypeFloat:m}}function nt(r,t){let e=t();return _().getBool("DEBUG")&&UP(r),e}function UP(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+HP(r,t))}var zP=596e-10,WP=65504;function tT(r){return!!(_().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||zP<Math.abs(r)&&Math.abs(r)<WP)}function HP(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function tc(r,t){return ao(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function eT(r,t){let e=ao(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(nt(r,()=>r.shaderSource(e,t)),nt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function rT(r,t){let e=ao(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(nt(r,()=>r.shaderSource(e,t)),nt(r,()=>r.compileShader(e)),_().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw pg(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var qP=/ERROR: [0-9]+:([0-9]+):/g;function pg(r,t){let e=qP.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((l,m)=>y.rightPad((m+1).toString(),s)+l),i=0;for(let l=0;l<a.length;l++)i=Math.max(a[l].length,i);let p=a.slice(0,o-1),c=a.slice(o-1,o),u=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(c[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function oT(r){return ao(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function nT(r,t){if(nt(r,()=>r.linkProgram(t)),!_().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function tm(r,t){if(nt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function sT(r,t){let e=ao(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),nt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function aT(r,t){let e=ao(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return nt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),nt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function iT(r){return ao(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function pT(r,t){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function cT(r){return ao(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function cg(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),nt(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),nt(r,()=>r.enableVertexAttribArray(i)),!0)}function KP(r,t,e){XP(r,e),nt(r,()=>r.activeTexture(r.TEXTURE0+e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function uT(r,t,e){return ao(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function lT(r,t,e){return r.getUniformLocation(t,e)}function mT(r,t,e,o){nt(r,()=>KP(r,t,o)),nt(r,()=>r.uniform1i(e,o))}function em(r,t,e){nt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),nt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function ug(r,t){nt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),nt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function ec(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+jP(r,t))}function jP(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function ao(r,t,e){let o=nt(r,()=>t());if(o==null)throw new Error(e);return o}function XP(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Mo(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function Vo(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function rm(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Mo(r),...Vo(r)]),t}function fT(r,t=!1){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=_().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&_().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?y.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=Mo(r),p=2,c=2;r.length&&([p,c]=Vo(r)),n=i*(p/2)*(c/2),s=y.sizeToSquarishShape(n).map(u=>u*2)}else s=y.sizeToSquarishShape(n);return s}function Jl(r){return r%2===0}function fs(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Jl(e)&&Jl(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Jl(r[0])&&Jl(t[0])}var sg,ag;function dT(r){if(sg==null){let t=Ge(r);sg=t.getParameter(t.MAX_TEXTURE_SIZE)}return sg}function hT(r){if(ag==null){let t=Ge(r);ag=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,ag)}function gT(r){if(r===0)return 0;let t,e=Ge(r);return Xe(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Xe(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Xe(r,t){return r.getExtension(t)!=null}function lg(r){try{if(Ge(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function xT(r){if(r===0)return!1;let t=Ge(r);if(r===1){if(!Xe(t,"OES_texture_float"))return!1}else if(!Xe(t,"EXT_color_buffer_float"))return!1;return ig(t)}function yT(r){if(r===0)return!1;let t=Ge(r);if(r===1){if(!Xe(t,"OES_texture_float")||!Xe(t,"WEBGL_color_buffer_float"))return!1}else{if(Xe(t,"EXT_color_buffer_float"))return ig(t);let o="EXT_color_buffer_half_float";if(Xe(t,o)){let n=t.getExtension(o);return YP(t,n)}return!1}return ig(t)}function ig(r){let t=Jp(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function YP(r,t){let e=Jp(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function bT(r){return r!==2?!1:Ge(r).fenceSync!=null}function zr(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var it=_();it.registerFlag("HAS_WEBGL",()=>it.getNumber("WEBGL_VERSION")>0);it.registerFlag("WEBGL_VERSION",()=>lg(2)?2:lg(1)?1:0);it.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);it.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>it.get("WEBGL_VERSION")===2);it.registerFlag("WEBGL_CPU_FORWARD",()=>!0);it.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);it.registerFlag("WEBGL_PACK",()=>it.getBool("HAS_WEBGL"));it.registerFlag("WEBGL_PACK_NORMALIZATION",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_CLIP",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_REDUCE",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_LAZILY_UNPACK",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_CONV_IM2COL",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>dT(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>hT(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=it.getNumber("WEBGL_VERSION");return r===0?0:gT(r)});it.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>it.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!vo.isMobile());it.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>xT(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>it.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:it.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));it.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>yT(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_FENCE_API_ENABLED",()=>bT(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>it.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);it.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});it.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>vo.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});it.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);it.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);it.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);it.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);it.registerFlag("WEBGL_EXP_CONV",()=>!1);it.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>it.getBool("IS_TEST"));it.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);it.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);it.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function Gt(){let r,t,e,o,n,s,a,i,p,c;return _().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=_().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",c=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,c=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:c}}function Sr(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function ds(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function ZP(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function CT(r,t,e="index"){let o=r.map((s,a)=>a),n=ZP(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function qi(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Ki(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var nm=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:TT}=v;function wT(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=sm(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>QP(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=Gt(),p=eL(i),c,u,l=nL(i);return t.isPacked?(c=JP(t.logicalShape,a,e.enableShapeUniforms),u=oL(i)):(c=tL(t.logicalShape,a,e.enableShapeUniforms),u=rL(i)),e.packedInputs&&(l+=pL),[l,p,u,n,c,s,e.userCode].join(`
`)}function Xi(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return CL(r,t);case 1:return wL(r,t);case 2:return SL(r,t);case 3:return NL(r,t);case 4:return EL(r,t);case 5:return $L(r);case 6:return RL(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function IT(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return bL(r);case 1:return TL(r,t);case 2:return IL(r,t);case 3:return vL(r,t);default:return kL(r,t)}}function QP(r,t,e=!1,o){let n="";e?n+=IT(r,o):n+=Xi(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=DL(r,t):n+=FL(r,t)),n}function JP(r,t,e){switch(r.length){case 0:return ST();case 1:return cL(r,t,e);case 2:return xL(r,t,e);case 3:return lL(r,t,e);default:return fL(r,t,e)}}function tL(r,t,e){switch(r.length){case 0:return ST();case 1:return uL(r,t,e);case 2:return yL(r,t,e);case 3:return mL(r,t,e);case 4:return dL(r,t,e);case 5:return hL(r,t);case 6:return gL(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function eL(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function rL(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function oL(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function nL(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${sL}
    ${aL}
    ${iL}
  `}var sL=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,aL=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,iL=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,pL=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function ST(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function cL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function uL(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function lL(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function mL(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${ds(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Sr(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function fL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let c=2;c<r.length-1;c++)a*=r[r.length-c-1],i=`
      int b${c} = index / ${a};
      index -= b${c} * ${a};
    `+i,p=`b${c}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function dL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${ds(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Sr(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function hL(r,t){let e=Sr(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function gL(r,t){let e=Sr(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function xL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function yL(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function hs(r){return`offset${r}`}function bL(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=Gt();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function CL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=hs(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function TL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=Gt();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function wL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Yi(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=hs(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function IL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=Gt();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${c[0]}, ${c[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function SL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),p=a;if(p.length<e.length){let m=Zi(r,p),f=["row","col"];return`
      ${Xi(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${Qi(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Yi(r)}
      }
    `;let c=s[0],u=s[1],l=hs(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
      return sampleTexture(${o}, uv);
    }
  `:c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${l};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${l};
    vec2 uv = uvFromFlat(${c}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function vL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Zi(r,m),g=["b","row","col"];return`
        ${IT(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Qi(g,f)});
        }
      `}let i=Gt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],c=a[1],u=Math.ceil(e[2]/2),l=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${c}, ${l}, ${u}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function NL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=y.squeezeShape(e),c=i;if(c.length<e.length){let g=Zi(r,c),h=["row","col","depth"];return`
        ${Xi(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Qi(h,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Yi(r)}
      }
    `;let u=r.shapeInfo.texShape,l=u[0],m=u[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${l}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=hs(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${l}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function kL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Gt();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],c=p[0],u=p[1],l=Math.ceil(s[a-1]/2),m=l*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${l} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${e}, uv);
    }
  `}function EL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:c}=y.squeezeShape(e);if(p.length<e.length){let b=Zi(r,p),w=["row","col","depth","depth2"];return`
      ${Xi(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Qi(w,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Yi(r)}
      }
    `;let u=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1],d=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=hs(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function $L(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:c}=y.squeezeShape(t);if(p.length<t.length){let g=Zi(r,p),h=["row","col","depth","depth2","depth3"];return`
      ${Xi(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Qi(h,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Yi(r)}
      }
    `;let u=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1];if(f===i&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=hs(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function RL(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let h=Zi(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Xi(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Qi(x,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,c=t[2]*p,u=t[1]*c;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${c}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Yi(r)}
      }
    `;let l=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=hs(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Yi(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function DL(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=TT(r.shapeInfo.logicalShape,t.logicalShape),p=ft(a),c=a-s,u,l=["x","y","z","w","u","v"];s===0?u="":a<2&&i.length>=1?u="coords = 0;":u=i.map(b=>`coords.${l[b+c]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,w)=>`coords.${l[w+c]}`).join(", ");let f="return outputValue;",g=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,w=s-1;i.indexOf(b)>-1&&i.indexOf(w)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(w)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function FL(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let c=ft(p),u=TT(r.shapeInfo.logicalShape,t.logicalShape),l=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&u.length>=1?m="coords = 0;":m=u.map(g=>`coords.${f[g+l]} = 0;`).join(`
`);let d="";return p<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+l]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function ft(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function sm(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function Zi(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Qi(r,t){return t.map(e=>r[e]).join(", ")}function NT(r,t,e,o){let n=e.map((u,l)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[l],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=wT(n,a,t),p=rT(r.gl,i),c=r.createProgram(p);return _().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:c,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:c,inShapeInfos:s,outShapeInfo:a},mg(r,t,c))}function mg(r,t,e){let o={},n={},s={},a=[],i,p,c,u=null,l=null;l=r.getUniformLocation(e,"NAN",!1),_().getNumber("WEBGL_VERSION")===1&&(u=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),c=r.getUniformLocation(e,"outShapeStrides",m),p=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:u,nanLoc:l,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:c,outTexShapeLocation:p}}function vT(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function kT(r,t,e,o,n){t.program.enableShapeUniforms||(vT(t.inShapeInfos,e),vT([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),_().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((p,c)=>{let u=t.program.variableNames[c],l=t.uniformLocations[u],m=t.uniformLocations[`offset${u}`],f=t.inShapesLocations[`${u}Shape`],d=t.inTexShapesLocations[`${u}TexShape`];if(f){let{uniformShape:g}=sm(t.program.packedInputs,p.shape,p.texData.texShape);switch(g.length){case 1:r.gl.uniform1iv(f,new Int32Array(g));break;case 2:r.gl.uniform2iv(f,new Int32Array(g));break;case 3:r.gl.uniform3iv(f,new Int32Array(g));break;case 4:r.gl.uniform4iv(f,new Int32Array(g));break;default:break}}if(d&&r.gl.uniform2i(d,p.texData.texShape[0],p.texData.texShape[1]),l!=null){if(p.isUniform){if(y.sizeFromShape(p.shape)<2)r.gl.uniform1f(l,p.uniformValues[0]);else{let g=p.uniformValues;g instanceof Float32Array||(g=new Float32Array(g)),r.gl.uniform1fv(l,g)}return}p.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,p.texData.slice.flatOffset),r.setInputMatrixTexture(p.texData.texture.texture,l,c)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((p,c)=>{let u=t.customUniformLocations[c],l=n[c];if(p.type==="float")r.gl.uniform1fv(u,l);else if(p.type==="vec2")r.gl.uniform2fv(u,l);else if(p.type==="vec3")r.gl.uniform3fv(u,l);else if(p.type==="vec4")r.gl.uniform4fv(u,l);else if(p.type==="int")r.gl.uniform1iv(u,l);else if(p.type==="ivec2")r.gl.uniform2iv(u,l);else if(p.type==="ivec3")r.gl.uniform3iv(u,l);else if(p.type==="ivec4")r.gl.uniform4iv(u,l);else throw Error(`uniform type ${p.type} is not supported yet.`)}),r.executeProgram()}function ET(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:l}=sm(r.packedInputs,a.shape,p),m="",f="",d="";if(u.length===1&&r.packedInputs){let N=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${N[0]>1}_${N[1]>1}`}else if(u.length===2&&!r.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let N=y.computeStrides(u);d=`${N[0]===p[1]}_${N[N.length-1]===p[1]}`}let g=a.shape.length,h=u.length===2&&y.arraysEqual(a.shape,p),x=y.sizeFromShape(a.shape)===1,b=v.getBroadcastDims(a.shape,e.shape),w=!r.packedInputs&&g===e.shape.length&&y.arraysEqual(p,e.texData.texShape),I=r.packedInputs||u.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${g}_${w}_${c?l:""}_${u.length}_${x}_${b}_${h}_${m}_${f}_${d}_${I}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${_().getNumber("WEBGL_VERSION")}`,s}function Rt(r){return _().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var am=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Bo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ds(["r","c","d"],t):Sr(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var im=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Bo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ds(["r","c","d"],t):Sr(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var pm=class{constructor(t){this.variableNames=["A"],this.outTexUsage=xe.DOWNLOAD;let e=Gt();this.outputShape=t,this.userCode=`
      ${nm}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var cm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=xe.DOWNLOAD;let e=Gt();this.outputShape=t,this.userCode=`
      ${nm}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var um=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?Ki():qi(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var lm=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Ki():qi(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function $T(r){let t=Gt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return eT(r,e)}function RT(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return sT(r,t)}function DT(r){let t=new Uint16Array([0,1,2,2,1,3]);return aT(r,t)}function rc(r,t,e,o,n,s){pT(t,e);let a=iT(r),i=r.TEXTURE_2D;return nt(r,()=>r.bindTexture(i,a)),nt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),nt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),nt(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),nt(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),_().getNumber("WEBGL_VERSION")===1?nt(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):nt(r,()=>r.texStorage2D(i,1,o,t,e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function fg(r){return r.internalFormatFloat}function FT(r,t,e,o){let[n,s]=ms(t,e);return rc(r,n,s,fg(o),o.textureFormatFloat,r.FLOAT)}function dg(r){return r.internalFormatHalfFloat}function AT(r,t,e,o){let[n,s]=ms(t,e);return rc(r,n,s,dg(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function hg(r){return r.downloadTextureFormat}function _T(r,t,e,o){let[n,s]=ms(t,e);return rc(r,n,s,hg(o),r.RGBA,r.UNSIGNED_BYTE)}function gg(r){return r.internalFormatPackedFloat}function OT(r,t,e,o){let[n,s]=Ur(t,e);return rc(r,n,s,gg(o),r.RGBA,r.FLOAT)}function xg(r){return r.internalFormatPackedHalfFloat}function PT(r,t,e,o){let[n,s]=Ur(t,e);return rc(r,n,s,xg(o),r.RGBA,o.textureTypeHalfFloat)}function LT(r,t,e){return nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),cg(r,t,"clipSpacePos",e,3,20,0)&&cg(r,t,"uv",e,2,20,12)}function BT(r,t,e,o,n,s){nt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function MT(r,t,e){nt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function VT(r,t,e,o){let n=r.createBuffer();nt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return nt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),nt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),nt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function GT(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function UT(r,t,e,o){let[n,s]=ms(t,e),a=4,i=new Uint8Array(QC(t*e,a));return nt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function zT(r,t,e,o,n,s,a,i){let p=r,c=new Float32Array(JC(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,c),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),c}function WT(r,t,e){let o=new Float32Array(t*e*4);return nt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Ji=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=_().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,ZC(e,t)):this.gl=Ge(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),_().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=tc(this.gl,s),Xe(this.gl,a))this.textureHalfFloatExtension=tc(this.gl,a);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Xe(this.gl,n))this.colorBufferHalfFloatExtension=tc(this.gl,n);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Xe(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Xe(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=RT(this.gl),this.indexBuffer=DT(this.gl),this.framebuffer=cT(this.gl),this.textureConfig=Jp(this.gl,this.textureHalfFloatExtension)}get debug(){return _().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;nt(t,()=>t.finish()),nt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),nt(t,()=>t.deleteFramebuffer(this.framebuffer)),nt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),nt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),nt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),FT(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),AT(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),_T(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),MT(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),BT(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),PT(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),OT(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(ug(this.gl,this.framebuffer),this.outputTexture=null),nt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>UT(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return zT(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return GT(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=VT(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(_().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>WT(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=$T(e));let o=oT(e);return nt(e,()=>e.attachShader(o,this.vertexShader)),nt(e,()=>e.attachShader(o,t)),nT(e,o),this.debug&&tm(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=LT(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&nt(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&tm(this.gl,this.program),nt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?uT(this.gl,t,e):lT(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),nt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),mT(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Ur(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&tm(this.gl,this.program),ec(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),nt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),nt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=tc(this.gl,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=PL(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in _().platform&&(o=_().platform.setTimeoutCustom.bind(_().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),em(this.gl,t,this.framebuffer),this.debug&&ec(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(em(this.gl,this.outputTexture,this.framebuffer),this.debug&&ec(this.gl)):ug(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;em(n,t,this.framebuffer),this.debug&&ec(n),this.outputTexture=t,nt(n,()=>n.viewport(0,0,e,o)),nt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),nt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function PL(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var Hg={};At(Hg,{addImpl:()=>Cg,bincountImpl:()=>rp,bincountReduceImpl:()=>mm,castImpl:()=>bg,ceilImpl:()=>Tg,concatImpl:()=>fm,equalImpl:()=>wg,expImpl:()=>Sg,expm1Impl:()=>Ng,floorImpl:()=>kg,gatherNdImpl:()=>dm,gatherV2Impl:()=>hm,greaterEqualImpl:()=>$g,greaterImpl:()=>Eg,lessEqualImpl:()=>Dg,lessImpl:()=>Rg,linSpaceImpl:()=>gm,logImpl:()=>Fg,maxImpl:()=>xm,maximumImpl:()=>Ag,minimumImpl:()=>_g,multiplyImpl:()=>oc,negImpl:()=>Og,notEqualImpl:()=>Pg,prodImpl:()=>Lg,raggedGatherImpl:()=>ym,raggedTensorToTensorImpl:()=>bm,rangeImpl:()=>Cm,rsqrtImpl:()=>Mg,scatterImpl:()=>io,sigmoidImpl:()=>yw,simpleAbsImpl:()=>yg,sliceImpl:()=>Gg,sparseFillEmptyRowsImpl:()=>Tm,sparseReshapeImpl:()=>wm,sparseSegmentReductionImpl:()=>np,sqrtImpl:()=>Tw,squaredDifferenceImpl:()=>Ug,stridedSliceImpl:()=>Im,stringNGramsImpl:()=>Sm,stringSplitImpl:()=>vm,stringToHashBucketFastImpl:()=>Nm,subImpl:()=>Wg,tileImpl:()=>km,topKImpl:()=>Em,transposeImpl:()=>op,uniqueImpl:()=>$m});function z(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function yg(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var LL=r=>{let{x:t}=r.inputs,e=r.backend;z(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=yg(n),e.makeOutput(o,t.shape,t.dtype)},HT={kernelName:"Abs",backendName:"cpu",kernelFunc:LL};function bt(r){return(t,e,o,n,s)=>{let a=v.assertAndGetBroadcastShape(t,e),i=a.length,p=y.computeStrides(a),c=y.sizeFromShape(a),u=y.getTypedArrayFromDType(s,c),l=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),g=v.getBroadcastDims(t,a),h=v.getBroadcastDims(e,a);if(g.length+h.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let b=y.indexToLoc(x,i,p),w=b.slice(-l);g.forEach(D=>w[D]=0);let I=y.locToIndex(w,l,f),N=b.slice(-m);h.forEach(D=>N[D]=0);let $=y.locToIndex(N,m,d);u[x]=r(o[I],n[$])}return[u,a]}}function ne(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var qT={kernelName:Vs,backendName:"cpu",kernelFunc:ne};function tp(r,t,e="float32"){if(e==="complex64"){let n=tp(r,t,"float32"),s=tp(r,t,"float32");return ne({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function ye(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var KT={kernelName:Co,backendName:"cpu",kernelFunc:ye};function ir(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var jT={kernelName:Aa,backendName:"cpu",kernelFunc:ir};function bg(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=bt((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function pr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return ye({inputs:{x:n},backend:e});let u=tp(e,n.shape,n.dtype),l=pr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=ne({inputs:{real:l,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),m}if(n.dtype==="complex64"){let u=ir({inputs:{input:n},backend:e}),l=pr({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),l}if(!y.hasEncodingLoss(n.dtype,s)){let u=ye({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,c]=bg(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,c)}var XT={kernelName:bo,backendName:"cpu",kernelFunc:pr};function St(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;z([a,i],r);let c=p.data.get(a.dataId).values,u=p.data.get(i.dataId).values,l=a.dtype==="string"?v.fromUint8ToStringArray(c):c,m=a.dtype==="string"?v.fromUint8ToStringArray(u):u,f=o||a.dtype,[d,g]=t(a.shape,i.shape,l,m,f);return p.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let c=pr({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),u=p.data.get(c.dataId),l=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=p.data.get(l.dataId).values,d=p.data.get(m.dataId).values,g=pr({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),h=p.data.get(g.dataId),x=h.complexTensorInfos.real,b=h.complexTensorInfos.imag,w=p.data.get(x.dataId).values,I=p.data.get(b.dataId).values,[N,$,D]=e(a.shape,i.shape,f,d,w,I),F=p.makeTensorInfo(D,"float32",N),A=p.makeTensorInfo(D,"float32",$),O=ne({inputs:{real:F,imag:A},backend:p});return p.disposeIntermediateTensorInfo(c),p.disposeIntermediateTensorInfo(g),p.disposeIntermediateTensorInfo(F),p.disposeIntermediateTensorInfo(A),O}else{let c=p.data.get(a.dataId).values,u=p.data.get(i.dataId).values,l=o||a.dtype,[m,f]=t(a.shape,i.shape,c,u,l);return p.makeTensorInfo(f,l,m)}}}function ep(r){return(t,e,o,n,s,a)=>{let i=v.assertAndGetBroadcastShape(t,e),p=y.sizeFromShape(i),c=i.length,u=y.computeStrides(i),l=y.getTypedArrayFromDType("float32",p),m=y.getTypedArrayFromDType("float32",p),f=v.getBroadcastDims(t,i),d=v.getBroadcastDims(e,i),g=v.mergeRealAndImagArrays(o,n),h=v.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),w=e.length,I=y.computeStrides(e);if(f.length+d.length===0)for(let N=0;N<l.length;N++){let $=N%g.length,D=N%h.length,F=r(g[$*2],g[$*2+1],h[D*2],h[D*2+1]);l[N]=F.real,m[N]=F.imag}else for(let N=0;N<l.length;N++){let $=y.indexToLoc(N,c,u),D=$.slice(-x);f.forEach(B=>D[B]=0);let F=y.locToIndex(D,x,b),A=$.slice(-w);d.forEach(B=>A[B]=0);let O=y.locToIndex(A,w,I),L=r(g[F*2],g[F*2+1],h[O*2],h[O*2+1]);l[N]=L.real,m[N]=L.imag}return[l,m,i]}}var Cg=bt(((r,t)=>r+t)),BL=ep(((r,t,e,o)=>({real:r+e,imag:t+o}))),Wr=St("Add",Cg,BL),YT={kernelName:"Add",backendName:"cpu",kernelFunc:Wr};function rp(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function mm(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=et([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let c=r.get(i,p);if(c<0)throw new Error("Input x must be non-negative!");c>=e||(o?a.set(1,i,c):t.size>0?a.set(a.get(i,c)+t.get(i,p),i,c):a.set(a.get(i,c)+1,i,c))}return a}function ve(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function pt(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,c=y.sizeFromShape(a.shape),u=e||a.dtype,l=y.getArrayFromDType(u,c);for(let m=0;m<c;++m)l[m]=t(p[m],n);return i.makeTensorInfo(a.shape,u,l)}}function cr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,c=e||a.dtype,u=t(p,c,n);return i.makeTensorInfo(a.shape,c,u)}}var Tg=ve(r=>Math.ceil(r)),ML=cr(on,Tg),ZT={kernelName:on,backendName:"cpu",kernelFunc:ML};function fm(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?v.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let c=0;c<a.shape[0];++c){let u=c*t[1]+s;for(let l=0;l<a.shape[1];++l)n[u+l]=i[p++]}s+=a.shape[1]})}return n}var wg=bt((r,t)=>r===t?1:0),Ig=St(pn,wg,null,"bool"),QT={kernelName:pn,backendName:"cpu",kernelFunc:Ig};var Sg=ve(r=>Math.exp(r)),vg=cr("Exp",Sg,"float32"),JT={kernelName:"Exp",backendName:"cpu",kernelFunc:vg};var Ng=ve(r=>Math.expm1(r)),VL=cr(cn,Ng),tw={kernelName:cn,backendName:"cpu",kernelFunc:VL};var kg=ve(r=>Math.floor(r)),GL=cr(un,kg),ew={kernelName:un,backendName:"cpu",kernelFunc:GL};function dm(r,t,e,o,n,s,a,i,p){let c=et([o,s],e);for(let u=0;u<o;u++){let l=[],m=0;for(let f=0;f<n;f++){let d=r[u*n+f];m+=d*a[f],l.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${l} does not index into ${i}`);for(let f=0;f<s;f++)c.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return c}function hm(r,t,e){let o=et(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],c=t.locToIndex([i,p]);a[2]=t.values[c];let u=r.locToIndex(a);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var Eg=bt((r,t)=>r>t?1:0),UL=St(mn,Eg,null,"bool"),rw={kernelName:mn,backendName:"cpu",kernelFunc:UL};var $g=bt((r,t)=>r>=t?1:0),zL=St(fn,$g,null,"bool"),ow={kernelName:fn,backendName:"cpu",kernelFunc:zL};var Rg=bt((r,t)=>r<t?1:0),WL=St(xn,Rg,null,"bool"),nw={kernelName:xn,backendName:"cpu",kernelFunc:WL};var Dg=bt((r,t)=>r<=t?1:0),HL=St(yn,Dg,null,"bool"),sw={kernelName:yn,backendName:"cpu",kernelFunc:HL};function gm(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Fg=ve(r=>Math.log(r)),qL=cr("Log",Fg),aw={kernelName:"Log",backendName:"cpu",kernelFunc:qL};function xm(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let c=r[a+p];(Number.isNaN(c)||c>i)&&(i=c)}n[s]=i}return n}var Ag=bt(((r,t)=>Math.max(r,t))),KL=St(In,Ag),iw={kernelName:In,backendName:"cpu",kernelFunc:KL};var _g=bt(((r,t)=>Math.min(r,t))),jL=St(Sn,_g),pw={kernelName:Sn,backendName:"cpu",kernelFunc:jL};var oc=bt(((r,t)=>r*t)),XL=ep(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),gs=St(vn,oc,XL),cw={kernelName:vn,backendName:"cpu",kernelFunc:gs};function Og(r,t,e){let o=y.createScalarValue(-1,e);return oc([],t,o,r,e)}function YL(r){let{inputs:t,backend:e}=r,{x:o}=t;z(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=Og(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var uw={kernelName:"Neg",backendName:"cpu",kernelFunc:YL};var Pg=bt(((r,t)=>r!==t?1:0)),ZL=St(Nn,Pg,null,"bool"),lw={kernelName:Nn,backendName:"cpu",kernelFunc:ZL};function op(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),p=y.computeStrides(n),c=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let u=0;u<a;++u){let l=y.indexToLoc(u,s,i),m=new Array(l.length);for(let d=0;d<m.length;d++)m[d]=l[o[d]];let f=y.locToIndex(m,s,p);c[f]=r[u]}return c}function Ut(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;z(n,"transpose");let a=n.shape.length,i=new Array(a);for(let l=0;l<i.length;l++)i[l]=n.shape[s[l]];let p=o.data.get(n.dataId).values,c=op(p,n.shape,n.dtype,s,i);return{dataId:o.write(c,i,n.dtype),shape:i,dtype:n.dtype}}var mw={kernelName:wo,backendName:"cpu",kernelFunc:Ut};function Lg(r,t,e,o){let[n,s]=v.computeOutAndReduceShapes(r,o),a=Qt(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),p=y.sizeFromShape(s);for(let c=0;c<i.length;++c){let u=c*p,l=1;for(let m=0;m<p;++m)l*=e[u+m];i[c]=l}return{outVals:i,outShape:n,outDtype:a}}function QL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"prod");let i=n.shape.length,p=y.parseAxisParam(s,n.shape),c=v.getAxesPermutation(p,i),u=p,l=n,m=[];c!=null&&(l=Ut({inputs:{x:n},backend:e,attrs:{perm:c}}),m.push(l),u=v.getInnerMostAxes(u.length,i));let f=e.data.get(l.dataId).values,{outVals:d,outShape:g,outDtype:h}=Lg(l.shape,l.dtype,f,u),x=g;return a&&(x=v.expandShapeToKeepDim(g,p)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,h,d)}var fw={kernelName:$a,backendName:"cpu",kernelFunc:QL};function JL(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function t3(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function e3(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);t3(e,o);let p=1;for(let c=0;c<t.length-1;++c){p*=t[c];let u=t[c+1];for(let l=1;l<p+1;++l)i[c].push(l*u)}for(let c=0;c<r.length;++c){let u=r[c],l=r[c]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=i[d],h=g[g.length-1]-f[u];for(let x=u;x<l;++x)i[d].push(f[x+1]+h)}u=f[u],l=f[l]}l!==u&&(n.push([u,l]),s+=l-u)}return{outSplits:i,valueSlices:n,numValues:s}}function r3(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function dw(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function o3(r,t,e,o,n,s){let a=dw(t,2)[1],i=dw(s,2)[1],p=0;for(let c of e)for(let u=c[0];u<c[1];++u){for(let l=0;l<o;++l)n[p*i+l]=r[u*a+l];++p}}function n3(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return o3(r,t,o,p,a,s),[a,s]}function ym(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(JL(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:l,numValues:m}=e3(s,a,r,c),f=r3(u),d=n3(e,o,n,l,m);return[f,d[0],d[1]]}var ur=v.RowPartitionType,Bg=class r{constructor(t,e,o,n,s,a,i,p,c,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=v.getRowPartitionTypesHelper(u),this.raggedRank=v.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===ur.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===ur.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case ur.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case ur.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${ur[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return gw(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;v.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=v.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],c=Math.min(n,p),u=e[i];u===-1&&(c=0);for(let l=0;l<c;++l)a.push(u),u+=o;for(let l=0;l<p-c;++l)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let c=e[p];a.push(c);for(let u=1;u<s;++u){let l=t[u];if(l===p)c>=0&&(++i,i<n?c+=o:c=-1);else{if(i=0,p=l,l>=e.length)throw new Error(`Got nextValueRowId=${l} which is not less than ${e.length}`);c=e[l]}a.push(c)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case ur.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case ur.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${ur[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case ur.FIRST_DIM_SIZE:return t[0];case ur.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case ur.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${ur[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=gw(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)p=this.calculateOutputIndex(c-1,p,n[c],o[c]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=y.sizeFromShape(i),c=e.length,u=this.defaultValue;if(u.length!==p&&u.length!==1){let d=this.defaultValueShape;ee(()=>{let g=P(u,d);u=Or(g,i).dataSync()})}let l=0,m=0,f=0;for(let d=0;d<=c;++d){let g=d<c?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(l*p),x=a.subarray(m*p),b=(f-m)*p;hw(x,h,b)}if(d>=c){let h=o.length;g=Math.floor(h/p)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*p,g*p).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*p);hw(h,u,p),++f}g<0?(l=d+1,m=f):(l=d,m=f,f=m+1)}}};function hw(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function gw(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function bm(r,t,e,o,n,s,a,i,p,c){return new Bg(r,t,e,o,n,s,a,i,p,c).compute()}function Cm(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let c=1;c<p.length;c++)p[c]=p[c-1]+e;return p}var Mg=ve(r=>1/Math.sqrt(r)),s3=cr(Dn,Mg),xw={kernelName:Dn,backendName:"cpu",kernelFunc:s3};function io(r,t,e,o,n,s,a,i,p,c){let u=[o/n,n],l=r.values,m=t.values;if(o===0)return et(e,t.dtype);let f=et(u,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let b=l[d*a+x];g.push(b),h+=b*i[x]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)c?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var yw=ve(r=>1/(1+Math.exp(-r))),Vg=pt(On,r=>1/(1+Math.exp(-r))),bw={kernelName:On,backendName:"cpu",kernelFunc:Vg};function Gg(r,t,e,o,n){let s=ae.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let l=ae.computeFlatOffset(t,i);return n==="string"?r.slice(l,l+a):r.subarray(l,l+a)}let p=n==="string"?v.fromUint8ToStringArray(r):r,c=et(o,n,p),u=et(e,n);for(let l=0;l<u.size;++l){let m=u.indexToLoc(l),f=m.map((d,g)=>d+t[g]);u.set(c.get(...f),...m)}return n==="string"?v.fromStringArrayToUint8(u.values):u.values}function lr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;z(n,"slice");let[i,p]=ae.parseSliceParams(n,s,a);ae.assertParamsValid(n,i,p);let c=e.data.get(n.dataId).values,u=Gg(c,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,u)}var Cw={kernelName:Ga,backendName:"cpu",kernelFunc:lr};function Tm(r,t,e,o,n,s,a){let i=t[0],p=s[0],c=new Array(p),u=new Array(i),l=t[1];if(p===0){if(i!==0)throw new Error(v.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let h=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[h,[0,l],x,c,u]}let m=!0,f=0,d=new Array(p).fill(0);for(let h=0;h<i;++h){let x=r[h*l];if(x<0)throw new Error(v.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=p)throw new Error(v.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,p));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<p;++h){let x=d[h]===0;c[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=o;for(let b=0;b<i;++b)u[b]=b;return[h,[i,l],x,c,u]}else{let h=d[p-1],x=y.getArrayFromDType(e,h*l),b=y.getArrayFromDType(n,h),w=new Array(p).fill(0);for(let I=0;I<i;++I){let N=r[I*l],$=w[N],D=(N===0?0:d[N-1])+$;w[N]++;for(let F=0;F<l;++F)x[D*l+F]=r[I*l+F];b[D]=o[I],u[I]=D}for(let I=0;I<p;++I)if(w[I]===0){let $=I===0?0:d[I-1];x[$*l+0]=I;for(let D=1;D<l;++D)x[$*l+D]=0;b[$]=a}return[x,[h,l],b,c,u]}}function wm(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,p=[],c=1,u=-1;for(let h=0;h<i;++h){let x=n[h];if(x===-1){if(u!==-1)throw new Error(v.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,h));u=h,p.push(1)}else{if(x<0)throw new Error(v.getSparseReshapeNegativeOutputDimErrorMessage(h,x));c*=x,p.push(x)}}if(u!==-1){if(c<=0)throw new Error(v.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/c);if(c*h!==s)throw new Error(v.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[u]=h}if(y.sizeFromShape(p)!==s)throw new Error(v.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*o[h+1]}let d=[];if(i>0){d[i-1]=1;for(let h=i-2;h>=0;--h)d[h]=d[h+1]*p[h+1]}let g=y.getArrayFromDType(e,a*i);for(let h=0;h<a;++h){let x=0;for(let b=0;b<m;++b)x+=r[h*m+b]*f[b];for(let b=0;b<i;++b)g[h*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[g,[a,i],p]}function np(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],c=p[1],l=i>0?n[i-1]+1:0;if(l<0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=l;let f=m.reduce((w,I)=>w*I,1),d=y.getArrayFromDType(e,f);if(i===0)return l>0&&d.fill(a),[d,m];if(l<=0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,b=n[g];for(;;){let w=0;if(h<i){if(w=n[h],b===w){++h;continue}if(b>=w)throw new Error(v.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=l)throw new Error(v.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,l));b>x&&d.fill(a,x*c,b*c);for(let I=g;I<h;++I){let N=o[I];if(N<0||N>=p[0])throw new Error(v.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I,o[I],p[0]));for(let $=0;$<c;$++)d[b*c+$]+=r[N*c+$]}if(s)for(let I=0;I<c;I++)d[b*c+I]/=h-g;if(g=h,++h,x=b+1,b=w,h>i)break}return x<l&&d.fill(a,x*c,l*c),[d,m]}var Tw=ve(r=>Math.sqrt(r)),a3=pt(Ln,r=>Math.sqrt(r)),ww={kernelName:Ln,backendName:"cpu",kernelFunc:a3};var Ug=bt(((r,t)=>{let e=r-t;return e*e})),i3=St(Bn,Ug),Iw={kernelName:Bn,backendName:"cpu",kernelFunc:i3};function Im(r,t,e,o){let n=et(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var zg=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),c=Math.max(0,p-i),u=Math.max(0,p-(s-(i+1))),l=a-(c+u),m=e+(c>0?0:i-p),f=0;f+=c*this.leftPad.length;for(let b=0;b<l;++b)f+=t[m+b].length;f+=u*this.rightPad.length;let d=c+u+l-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let g=o[n+i],h=0,x=b=>b.forEach(w=>g[h++]=w);for(let b=0;b<c;++b)x(this.leftPad),x(this.separator);for(let b=0;b<l-1;++b)x(t[m+b]),x(this.separator);if(l>0){x(t[m+l-1]);for(let b=0;b<u;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<u-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let c=1;c<n;++c){let u=e[c]>=p;if(u=u&&e[c]<=o,!u)throw new Error(`Invalid split value ${e[c]}, must be in [${p}, ${o}]`);p=e[c]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let c=0;c<=s;++c)a[c]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let c=e[p]-e[p-1],u=0;this.nGramWidths.forEach(l=>{u+=this.getNumNGrams(c,l)}),this.preserveShort&&c>0&&u===0&&(u=1),a[p]=a[p-1]+u}let i=new Array(a[s]);for(let p=0;p<s;++p){let c=e[p],u=a[p];if(this.nGramWidths.forEach(l=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,l);this.createNGrams(t,c,i,u,f,l),u+=f}),this.preserveShort&&u===a[p]){let l=e[p+1]-e[p];if(l===0)continue;let m=l+2*this.padWidth;this.createNGrams(t,c,i,u,1,m)}}return[i,a]}};function Sm(r,t,e,o,n,s,a,i){return new zg(e,o,n,s,a,i).compute(r,t)}function p3(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function vm(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;p3(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let p=y.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,a],l=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[l*2]=m,p[l*2+1]=f,c[l]=n[l],++l;return[p,c,u]}function Nm(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var Wg=bt(((r,t)=>r-t)),c3=ep(((r,t,e,o)=>({real:r-e,imag:t-o}))),nc=St("Sub",Wg,c3),Sw={kernelName:"Sub",backendName:"cpu",kernelFunc:nc};function km(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=et(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var sc=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function vw(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,c=Math.log(i),u=.5*Math.exp(2*c/3),l=.5*Math.sqrt(c*u*(i-u)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*u/i+l)),f=Math.min(o,Math.floor(t+(i-p)*u/i+l));vw(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),sc(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;sc(r[s],n)<0;)s=s+1;for(;sc(r[a],n)>0;)a=a-1}sc(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Em(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=y.getTypedArrayFromDType(e,a*o),c=y.getTypedArrayFromDType("int32",a*o);for(let l=0;l<a;l++){let m=l*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,w)=>d[w]={value:b,index:w}),o<d.length&&(vw(d,o),d=d.slice(0,o)),n&&d.sort(sc);let g=l*o,h=p.subarray(g,g+o),x=c.subarray(g,g+o);for(let b=0;b<o;b++)h[b]=d[b].value,x[b]=d[b].index}let u=t.slice();return u[u.length-1]=o,[et(u,e,p),et(u,"int32",c)]}function $m(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),p=new Et(s,o,r),c=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let g;if(u)g=r[d].toString();else{let h=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)h.push(p.get(x,d,b));g=h.join(",")}if(a[g]!==void 0)i[d]=a[g];else{let h=Object.keys(a).length;a[g]=h,i[d]=h,c.push(d)}}let l=s.slice();l[1]=Object.keys(a).length;let m=new Et(l,o);c.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(p.get(h,d,x),h,g,x)});let f=e.slice();return f[n]=l[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:Nw,bincountImpl:Rm,bincountReduceImpl:kw,castImpl:Ew,ceilImpl:$w,concatImpl:Rw,equalImpl:Dw,expImpl:Fw,expm1Impl:Aw,floorImpl:_w,gatherNdImpl:Ow,gatherV2Impl:Pw,greaterImpl:Lw,greaterEqualImpl:Bw,lessImpl:Mw,lessEqualImpl:Vw,linSpaceImpl:Gw,logImpl:Uw,maxImpl:zw,maximumImpl:Ww,minimumImpl:Hw,multiplyImpl:qw,negImpl:Kw,notEqualImpl:jw,prodImpl:Xw,raggedGatherImpl:Yw,raggedTensorToTensorImpl:Zw,rangeImpl:Qw,rsqrtImpl:Jw,scatterImpl:tI,sigmoidImpl:eI,simpleAbsImpl:Dm,sliceImpl:rI,sparseFillEmptyRowsImpl:oI,sparseReshapeImpl:nI,sparseSegmentReductionImpl:Fm,sqrtImpl:sI,stridedSliceImpl:aI,stringNGramsImpl:iI,stringSplitImpl:pI,stringToHashBucketFastImpl:cI,subImpl:uI,tileImpl:lI,topKImpl:mI,transposeImpl:xs,uniqueImpl:fI}=Hg;function qg(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function Kt(r,t){return t===1?[r]:qg(r,t)}function dI(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Am=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Rt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=Kt("rc",this.rank),o=ft(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var sp=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${u3(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Ki():qi(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function u3(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?CT(["r","c","d"],"inputShape"):Sr(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var _m=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=gI(e,o),s=xI(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=hI(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].shift();return this.usedTextures[s].push(p),p}let i;return n===ce.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===ce.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===ce.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===ce.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===ce.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=gI(o,n),a=xI(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=hI(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=_().get("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let c=this.usedTextures[a],u=c.indexOf(t);if(u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c.splice(u,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function l3(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function hI(r,t,e,o,n){let s=m3(t,o),a;if(n){let[p,c]=Ur(r[0],r[1]);a=p*c}else{let[p,c]=ms(r[0],r[1]);a=p*c}let i=l3(e,s);return a*i}function m3(r,t){switch(r){case ce.PACKED_2X2_FLOAT32:return gg(t);case ce.PACKED_2X2_FLOAT16:return xg(t);case ce.UNPACKED_FLOAT32:return fg(t);case ce.UNPACKED_FLOAT16:return dg(t);case ce.PACKED_4X1_UNSIGNED_BYTE:return hg(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function f3(r){return _().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?ce.PACKED_2X2_FLOAT32:ce.UNPACKED_FLOAT32:r?ce.PACKED_2X2_FLOAT16:ce.UNPACKED_FLOAT16}function gI(r,t){if(r===xe.UPLOAD)return ce.PACKED_2X2_FLOAT32;if(r===xe.RENDER||r==null)return f3(t);if(r===xe.DOWNLOAD||r===xe.PIXELS)return ce.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function xI(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Te=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},re="if (isnan(x)) return x;",yI="return x;",Kg="return abs(x);";var bI="return (x >= 0.0) ? x : (exp(x) - 1.0);",CI=re+`
  return (x < 0.0) ? 0.0 : x;
`,TI=re+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,ys="return x;",wI="return 1.0 / (1.0 + exp(-1.0 * x));";var SI="return x;",vI=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,NI=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,kI=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,EI="return 1.0 / (1.0 + exp(-1.0 * x));",Ye=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Om=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let e=t.length,o=Kt("rc",e),n=ft(e),s=dI(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var h3=ge.whereImpl,g3=1e-7,x3=1e-4,Pm={};function y3(r){return r in Pm||(Pm[r]={}),Pm[r]}var b3=_().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),C3=600;function T3(){return _().global.screen==null?1024:_().global.screen.height*_().global.screen.width*window.devicePixelRatio*C3/1024/1024}var ac=class r extends Xr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!_().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Ji)e=t;else{let o=Ge(_().getNumber("WEBGL_VERSION"),t);e=new Ji(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Ge(_().getNumber("WEBGL_VERSION"));e=new Ji(o),this.binaryCache=y3(_().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new _m(this.gpgpu),this.numMBBeforeWarning=T3(),this.texData=new Ko(this,Dr())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((_().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||_().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:xe.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(_().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:xe.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new Ye(i,ys):m=new Te(i,ys);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=y.now());let l;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);l=v.mergeRealAndImagArrays(m,f)}else l=this.getValuesFromTexture(t);return c&&(this.downloadWaitMs+=y.now()-u),this.convertAndCacheOnCPU(t,l)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let d;p?d=new Ye(n,ys):d=new Te(n,ys);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(_().getBool("DEBUG")&&!_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&_().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(a!=="complex64"&&_().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(d.texture.texture,...Qp(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let l;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),g=d[0],h=d[1];l=v.mergeRealAndImagArrays(g,h)}else if(c==null)l=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);l=this.gpgpu.downloadFloat32MatrixFromBuffer(c,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let d=this.gpgpu.gl;nt(d,()=>d.deleteBuffer(c))}let m=this.convertAndCacheOnCPU(t,l),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&Dr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:c}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new Ye(s,ys):f=new Te(s,ys);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),l=Dr().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:l},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return et(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!tT(o))throw _().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Qp(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=_().getBool("WEBGL_PACK")&&n===!0,i=a?rm(e):e,p=a?new cm(i):new pm(i),c=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),u=this.texData.get(c.dataId),l=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),l}timerAvailable(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=y.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=y.sum(p),i.getExtraProfileInfo=()=>p.map((c,u)=>({name:a[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,c=this.dataRefCount.get(p);c>1?this.dataRefCount.set(p,c-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=b3){return _().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){v.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return h3(t.shape,e)}packedUnaryOp(t,e,o){let n=new Ye(t.shape,e),s=this.compileAndRun(n,[t],o);return Dr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Dm(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(_().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,Kg,t.dtype);let e=new Te(t.shape,Kg),o=this.compileAndRun(e,[t]);return Dr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return Dr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new Om(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Am(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Mo(t.shape),...Vo(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Mo(e),...Vo(e)],a=new sp(s,o),i=!0,p=[o],c=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:c.dataId,shape:e,dtype:c.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=rm(s),p;n?p=new im(i):p=new am(i);let c=!0,u=[e??Qp(i)],l=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,u,c,e);return{dtype:a,shape:s,dataId:l.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===Bo.DENSE){let x=a??Qp(t.outputShape);p.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return p.values=y.getTypedArrayFromDType(i.dtype,0),i;let c=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=_().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),c.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!fs(b.shape,x.shape)){let w=x,I=x.shape;x.shape=b.shape,x=this.packedReshape(x,I),c.push(x),b=this.texData.get(x.dataId),w.shape=I}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let l={shape:i.shape,texData:p,isUniform:!1},m=ET(t,u,l),f=this.getAndSaveBinary(m,()=>NT(this.gpgpu,t,u,l)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),_().get("ENGINE_COMPILE_ONLY")||kT(this.gpgpu,f,u,l,n),c.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=_().get("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=y.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!_().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(_().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=ee(()=>{if(!_().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=_().getBool("DEBUG");_().set("DEBUG",!1);let e=this.abs(mt(1e-8)).dataSync()[0];if(_().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?g3:x3}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let c=this.activeTimers!=null,u;c&&(u=y.now());let l=e.texShape;if(l==null&&(l=fT(o,p),e.texShape=l),s!=null){let m=rm(o),f,d=l[1],g=l[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!h)&&([d,g]=Ur(l[0],l[1])),p?f=new lm(m,h):f=new um(m,h);let x=h?[g,d]:l,b=this.makeTensorInfo(x,n),w=this.texData.get(b.dataId);h?w.usage=xe.PIXELS:w.usage=xe.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,g,s);let I=[[g,d]],$=this.runWebGLProgram(f,[b],n,I,!0),D=this.texData.get($.dataId);e.texShape=D.texShape,e.isPacked=D.isPacked,e.usage=D.usage,_().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=D.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),c&&(this.uploadWaitMs+=y.now()-u)}else{let m=this.acquireTexture(l,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=w3(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await Dh(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(pg(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:p,outShapeStridesLocation:c,outTexShapeLocation:u}=mg(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=p,t.outShapeStridesLocation=c,t.outTexShapeLocation=u}}};ac.nextDataId=0;function w3(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}vo.isBrowser()&&ru("webgl",()=>new ac,2);var ap=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Ze=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Hr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var mr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=v.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Rt(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${ft(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=Kt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function jt(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var $I={kernelName:Co,backendName:"webgl",kernelFunc:jt};function De(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=jt({inputs:{x:o},backend:e}),p=jt({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var RI={kernelName:Vs,backendName:"webgl",kernelFunc:De};var jg="return (a < 0.) ? b * a : a;",Xg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function I3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new mr(Xg,n.shape,a.shape):new Ze(jg,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var DI={kernelName:fa,backendName:"webgl",kernelFunc:I3};var Yg="return (a < 0.) ? b * a : a;",Zg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function S3(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new mr(Zg,o.shape,n.shape):new Ze(Yg,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var FI={kernelName:Ea,backendName:"webgl",kernelFunc:S3};var fr="if (isnan(x)) return x;";function ot({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let l=i.texData.get(a.dataId),m=e(l.values,p);return i.makeTensorInfo(a.shape,p,m)}let c=_().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return c?u=new Ye(a.shape,t):u=new Te(a.shape,r),i.runWebGLProgram(u,[a],p)}}function kt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:c}=a,u=i;if(o&&p.dtype==="complex64"){let d=u.texData.get(p.dataId),g=u.texData.get(c.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(w=>{let[I,N]=w,$={dataId:I.dataId,dtype:I.dtype,shape:p.shape},D={dataId:N.dataId,dtype:N.dtype,shape:c.shape},F=new Ze(r,p.shape,c.shape);return u.runWebGLProgram(F,[$,D],Qt(I.dtype,N.dtype))}),b=De({inputs:{real:h,imag:x},backend:u});return u.disposeIntermediateTensorInfo(h),u.disposeIntermediateTensorInfo(x),b}let l=s||Qt(p.dtype,c.dtype);if((p.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([p,c]))&&n!=null){let d=u.texData.get(p.dataId).values,g=u.texData.get(c.dataId).values,h=p.dtype==="string"?v.fromUint8ToStringArray(d):d,x=p.dtype==="string"?v.fromUint8ToStringArray(g):g,[b,w]=n(p.shape,c.shape,h,x,l),I=u.makeTensorInfo(w,l),N=u.texData.get(I.dataId);return N.values=b,I}let m=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new mr(t,p.shape,c.shape,e):f=new Ze(r,p.shape,c.shape),u.runWebGLProgram(f,[p,c],l)}}function po(r,t=!1){if(r==="linear")return t?SI:yI;if(r==="relu")return t?NI:CI;if(r==="elu")return t?vI:bI;if(r==="relu6")return t?kI:TI;if(r==="prelu")return t?Zg:Yg;if(r==="leakyrelu")return t?Xg:jg;if(r==="sigmoid")return t?EI:wI;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var ip=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Rt(this.outputShape.length);let u=n?t[1]:t[2],l=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";i&&(p?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:c?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:h=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let w="rc.x",I="rc.x";t[0]<e[0]?w=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(I=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${l}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${l}; i++) {
          int batchA = ${w};
          int batchB = ${I};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var Qg={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},ic=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var AI="return a * b;";function pc(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=v.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),c=new ic(Qg.REAL,o.shape,n.shape),u=new ic(Qg.IMAG,o.shape,n.shape),l=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(c,l,"float32"),f=e.runWebGLProgram(u,l,"float32"),d=De({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[c,u]=qw(o.shape,n.shape,i.values,p.values,s),l=e.makeTensorInfo(u,s),m=e.texData.get(l.dataId);return m.values=c,l}let a;return _().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new mr(AI,o.shape,n.shape):a=new Ze(AI,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var _I={kernelName:vn,backendName:"webgl",kernelFunc:pc};function OI(r,t,e){let o=[Mo(r.shape),...Vo(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Mo(t),...Vo(t)],a=new sp(s,o),i=!0,p=[o],c=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:c.dataId,shape:t,dtype:c.dtype}}function K(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),p=y.inferFromImplicitShape(s,i),c=y.sizeFromShape(p);y.assert(i===c,()=>`The new shape (${p}) has ${c} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let u=a.texData.get(n.dataId);return u.isPacked&&!fs(n.shape,p)&&!(u.texture!==null&&fs(u.shape,p))?OI(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var PI={kernelName:_a,backendName:"webgl",kernelFunc:K};var cc=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,c="sumValue += dot(values, ones);";if(e!=null){let l=1/e;c=`sumValue += dot(values * ${y.isInt(l)?l.toPrecision(2):l}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}};var Lm=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let c=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?c="sumValue":e==="prod"?c="prodValue":e==="all"?c="allValue":e==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,l=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${l===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${c});
      }
    `}};function N3(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=v.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Ue(r,t,e,o){let n=N3(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:c}=n[a],u,l;e==="mean"?u=a===0?new cc({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:c},i):new cc({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:c}):u=new Lm({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:c},e),l=s,s=o.runWebGLProgram(u,[s],t),l.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(l)}return s}var Bm=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=ft(this.rank),s=k3(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function k3(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Mm=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=ft(this.rank),s=qg("rc",this.rank),a=new Array(this.rank);for(let u=0;u<e.length;u++)a[e[u]]=s[u];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${p}) {
        result[1] = ${c};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${c};
        if(${p}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function Go(r,t,e){let o=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Mm(r.shape,t):new Bm(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function LI(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,p=v.getAxesPermutation(i,s),c=p!=null,u=r;c&&(u=Go(r,p,o),i=v.getInnerMostAxes(i.length,s)),v.assertAxesAreInnerMostDims("sum",i,s);let[l,m]=v.computeOutAndReduceShapes(u.shape,i),f=l;e&&(f=v.expandShapeToKeepDim(l,a));let d=y.sizeFromShape(m),h=y.sizeFromShape(r.shape)/d,x=K({inputs:{x:u},attrs:{shape:[h,d]},backend:o}),b=Xn(r.dtype),w=Ue(x,b,"sum",o),I=K({inputs:{x:w},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(w),c&&o.disposeIntermediateTensorInfo(u),I}function bs(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return LI(n,s,a,e)}var BI={kernelName:"Sum",backendName:"webgl",kernelFunc:bs};function Pt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let u=0;u<p.length;u++)p[u]=n.shape[s[u]];let c;if(a.shouldExecuteOnCPU([n])){let l=a.texData.get(n.dataId).values,m=xs(l,n.shape,n.dtype,s,p);c=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(c.dataId);f.values=m}else c=Go(n,s,a);return c}var MI={kernelName:wo,backendName:"webgl",kernelFunc:Pt};var Jg=1e3;function Cs({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let c=r.shape.length,u=t.shape.length,l=e?r.shape[c-2]:r.shape[c-1],m=o?t.shape[u-1]:t.shape[u-2],f=e?r.shape[c-1]:r.shape[c-2],d=o?t.shape[u-2]:t.shape[u-1],g=r.shape.slice(0,-2),h=t.shape.slice(0,-2),x=y.sizeFromShape(g),b=y.sizeFromShape(h),I=Fr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(l===m,()=>`Error in matMul: inner shapes (${l}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let N=e?[x,l,f]:[x,f,l],$=o?[b,d,m]:[b,m,d],D=K({inputs:{x:r},backend:n,attrs:{shape:N}}),F=K({inputs:{x:t},backend:n,attrs:{shape:$}}),A=[D,F],O=Math.max(x,b),L=e?D.shape[1]:D.shape[2],B=s!=null,M=a!=null,G=p==="leakyrelu",V=p!=null?po(p,!0):null,W=B||M||G||V!=null,H;if((f===1||d===1)&&L>Jg&&W===!1){let q=D,j=F;e&&(q=Pt({inputs:{x:D},backend:n,attrs:{perm:[0,2,1]}}),A.push(q)),o&&(j=Pt({inputs:{x:F},backend:n,attrs:{perm:[0,2,1]}}),A.push(j));let X=d!==1,Q=d===1,Y=q;X&&(Y=K({inputs:{x:q},backend:n,attrs:{shape:[O,L,1]}}),A.push(Y));let tt=d===1?2:1,Z=j;Q&&(Z=K({inputs:{x:j},backend:n,attrs:{shape:[O,1,L]}}),A.push(Z));let rt=pc({inputs:{a:Y,b:Z},backend:n});H=bs({inputs:{x:rt},backend:n,attrs:{axis:tt,keepDims:!0}}),A.push(rt)}else{let q=Qt(r.dtype,t.dtype),j=new ip(N,$,[O,f,d],e,o,B,V,M,G),X=[D,F];if(s!=null&&X.push(s),M&&X.push(a),G){let Q=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));X.push(Q),A.push(Q)}H=n.runWebGLProgram(j,X,q)}let U=K({inputs:{x:H},backend:n,attrs:{shape:I}});A.push(H);for(let q of A)n.disposeIntermediateTensorInfo(q);return U}function E3(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:c,activation:u,leakyreluAlpha:l}=o;return Cs({a:n,b:s,transposeA:p,transposeB:c,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:l,activation:u})}var VI={kernelName:Gn,backendName:"webgl",kernelFunc:E3};var GI="return abs(x);";function $3(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=Dm(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ye(o.shape,GI):n=new Te(o.shape,GI),e.runWebGLProgram(n,[o],o.dtype)}var UI={kernelName:"Abs",backendName:"webgl",kernelFunc:$3};var R3=re+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,D3=ot({opSnippet:R3}),zI={kernelName:Yo,backendName:"webgl",kernelFunc:D3};var F3=re+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,A3=ot({opSnippet:F3}),WI={kernelName:Zo,backendName:"webgl",kernelFunc:A3};var HI="return a + b;",_3=kt({opSnippet:HI,packedOpSnippet:HI,supportsComplex:!0,cpuKernelImpl:Nw}),qI={kernelName:"Add",backendName:"webgl",kernelFunc:_3};var Vm=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Gm=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Um(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return jt({inputs:{x:o[0]},backend:e});if(o.length>_().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),c=Um({inputs:o.slice(0,p),backend:e}),u=Um({inputs:o.slice(p),backend:e});return Um({inputs:[c,u],backend:e})}let n=o.map(p=>p.dtype).reduce((p,c)=>Qt(p,c)),s=o.map(p=>p.shape),i=_().getBool("WEBGL_PACK")?new Gm(o[0].shape,s):new Vm(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var KI={kernelName:Ds,backendName:"webgl",kernelFunc:Um};function O3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),c=p,u=v.getAxesPermutation(c,i),l=n;u!=null&&(l=Pt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,i)),v.assertAxesAreInnerMostDims("all",c,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,c),d=y.sizeFromShape(f),g=K({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),h=Ue(g,g.dtype,"all",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=K({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(l),x}var jI={kernelName:"All",backendName:"webgl",kernelFunc:O3};function P3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),c=p,u=v.getAxesPermutation(c,i),l=n;u!=null&&(l=Pt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,i)),v.assertAxesAreInnerMostDims("any",c,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,c),d=y.sizeFromShape(f),g=K({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),h=Ue(g,g.dtype,"any",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=K({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(l),x}var XI={kernelName:"Any",backendName:"webgl",kernelFunc:P3};var zm=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Wm=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,c=ft(p),u=Kt("coords",p),l,m;if(a===1){m=p+1;let F=ft(m);l=`
        ${F} sourceLocR = ${F}(${u.join()}, 0);
        ++${u[p-1]};
        ${F} sourceLocG = ${F}(${u.join()}, 0);
        ++${u[p-2]};
        ${F} sourceLocA = ${F}(${u.join()}, 0);
        --${u[p-1]};
        ${F} sourceLocB = ${F}(${u.join()}, 0);
        --${u[p-2]};`}else m=p,l=`
        ${c} sourceLocR = coords;
        ++${u[p-1]};
        ${c} sourceLocG = coords;
        ++${u[p-2]};
        ${c} sourceLocA = coords;
        --${u[p-1]};
        ${c} sourceLocB = coords;
        --${u[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(F=>"int "+F),h=Kt("sourceLocR",m-1).concat("inIdx.r"),x=Kt("sourceLocG",m-1).concat("inIdx.g"),b=Kt("sourceLocB",m-1).concat("inIdx.b"),w=Kt("sourceLocA",m-1).concat("inIdx.a"),I=o==="max"?"greaterThan":"lessThan",N=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${w.join()})));`,$=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,D=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${D}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${u[p-2]} < ${i[p-2]-1};
        ${l}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${N}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${I}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function YI(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=v.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new zm(i,e,o==null),c=[t];o!=null&&c.push(o);let u=r.runWebGLProgram(p,c,"int32");if(u.shape[1]===1)return u;let l=YI(r,t,e,u);return r.disposeIntermediateTensorInfo(u),l}function ZI(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=v.computeOptimalWindowSize(s),i=new Wm(n,a,e,o==null),p=o==null?[t]:[t,o],c=r.runWebGLProgram(i,p,"int32");if(c.shape.length===t.shape.length){let u=ZI(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}return c}function Hm(r,t,e,o){let n=[e];if(v.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!_().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[c,u]=v.computeOutAndReduceShapes(p.shape,n),l=y.sizeFromShape(u),m=K({inputs:{x:p},backend:r,attrs:{shape:[-1,l]}});s.push(m);let f=YI(r,m,o);s.push(f);let d=K({inputs:{x:f},backend:r,attrs:{shape:c}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return ZI(r,t,o)}function L3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,c=[];i!=null&&(p=Pt({inputs:{x:n},backend:e,attrs:{perm:i}}),c.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),v.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let u=Hm(e,p,a[0],"max");return c.forEach(l=>e.disposeIntermediateTensorInfo(l)),u}var QI={kernelName:Fs,backendName:"webgl",kernelFunc:L3};function B3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,c=[];i!=null&&(p=Pt({inputs:{x:n},backend:e,attrs:{perm:i}}),c.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),v.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let u=Hm(e,p,a[0],"min");return c.forEach(l=>e.disposeIntermediateTensorInfo(l)),u}var JI={kernelName:As,backendName:"webgl",kernelFunc:B3};var M3=re+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,V3=ot({opSnippet:M3}),tS={kernelName:Qo,backendName:"webgl",kernelFunc:V3};var G3=re+"return log(x + sqrt(x * x + 1.0));",U3=ot({opSnippet:G3}),eS={kernelName:Jo,backendName:"webgl",kernelFunc:U3};var z3=re+`
  return atan(x);
`,W3=ot({opSnippet:z3}),rS={kernelName:tn,backendName:"webgl",kernelFunc:W3};var H3=ap+`
  return atan(a, b);
`,q3=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Hr+`
  return result;
`,K3=kt({opSnippet:H3,packedOpSnippet:q3}),oS={kernelName:rn,backendName:"webgl",kernelFunc:K3};var j3=re+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,X3=ot({opSnippet:j3}),nS={kernelName:en,backendName:"webgl",kernelFunc:X3};var vr=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,l=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(g||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${l};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",I=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(I="avgValue / count");let N=Math.floor(a/4)*4,$=a%4,D=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${l};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${N}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${D}
          }

          int xC = xCCorner + ${N};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${D}
          }
        }
        setOutput(${I});
      }
    `}},Uo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,c=t.strideWidth,u=t.dilationDepth,l=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",I="0.0";if(w||(I="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${c});
        const ivec3 pads = ivec3(${h}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${l}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let N="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / count");let D=Math.floor(a/4)*4,F=a%4,A=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${N}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${c});
      const ivec3 pads = ivec3(${h}, ${x}, ${b});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${D}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${A}
            }

            int xC = xCCorner + ${D};
            if (${F===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${A}
            } else if (${F===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${A}
            } else if (${F===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${A}
            }
          }
          setOutput(${$});
        }
      }
    `}};function Y3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;zr(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,c=1;y.assert(v.eitherStridesOrDilationsAreOne(a,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,a,c,i,p);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return jt({inputs:{x:n},backend:e});let l=new vr(u,"avg",!1);return e.runWebGLProgram(l,[n],"float32")}var sS={kernelName:_s,backendName:"webgl",kernelFunc:Y3};function Z3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:c}=o,u=[1,1,1],l=v.computePool3DInfo(n.shape,s,a,u,i,p,c),m=new Uo(l,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var aS={kernelName:Os,backendName:"webgl",kernelFunc:Z3};var qm=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=p-1-t.padInfo.top,l=c-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Km=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,l=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=l-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Q3(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:c,dimRoundingMode:u}=o,l=[1,1,1],m=v.computePool3DInfo(a.shape,i,p,l,c,u),f=new Km(m);return e.runWebGLProgram(f,[n],a.dtype)}var iS={kernelName:kc,backendName:"webgl",kernelFunc:Q3};function J3(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;zr([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:c}=o,u=v.computePool2DInfo(a.shape,i,p,1,c),l=new qm(u);return e.runWebGLProgram(l,[n],a.dtype)}var pS={kernelName:Nc,backendName:"webgl",kernelFunc:J3};function tB(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return Cs({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var cS={kernelName:Ps,backendName:"webgl",kernelFunc:tB};var jm=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Xm=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var eB=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let c=[o,n,s],u=null;a!=null&&(u=a.shape,c.push(a));let l=null;i!=null&&(l=i.shape,c.push(i));let m=_().getBool("WEBGL_PACK_NORMALIZATION")?new Xm(o.shape,n.shape,s.shape,u,l,p):new jm(o.shape,n.shape,s.shape,u,l,p);return t.runWebGLProgram(m,c,c[0].dtype)},uS={kernelName:pa,backendName:"webgl",kernelFunc:eB};var Ym=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=ft(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=rB(this.rank),n,s=t.map((a,i)=>`sourceLoc.${tx[i]} = start[${i}] + coords.${tx[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},tx=["x","y","z","w","u","v"];function rB(r){if(r===1)return"sourceLoc";if(r<=6)return tx.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Zm=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=ft(this.rank),o=Kt("coords",this.rank),n=Kt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,l)=>`start[${l}]`).join()});`:t.map((u,l)=>`${n[l]} = ${o[l]} + start[${l}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}};function oB(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=ae.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function Nr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=ae.parseSliceParams(n,s,a);if(ae.assertParamsValid(n,i,p),y.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let l=e.texData.get(n.dataId),m=rI(l.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:c}=e.texData.get(n.dataId),u=ae.isSliceContinous(n.shape,i,p);if(c||!u){let l=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Zm(p):new Ym(p),m=[i];return e.runWebGLProgram(l,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),oB(n,i,p,e)}var lS={kernelName:Ga,backendName:"webgl",kernelFunc:Nr};var nB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,w)=>b*w),p=v.getReshaped(n.shape,s,i),c=v.getPermuted(p.length,s.length),u=v.getReshapedPermuted(n.shape,s,i),l=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(u,a,s.length),f=[],d=K({inputs:{x:n},backend:e,attrs:{shape:p}}),g=Pt({inputs:{x:d},backend:e,attrs:{perm:c}}),h=K({inputs:{x:g},backend:e,attrs:{shape:u}}),x=Nr({inputs:{x:h},backend:e,attrs:{begin:l,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},mS={kernelName:Ls,backendName:"webgl",kernelFunc:nB};function sB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),c=Rm(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}var fS={kernelName:Bs,backendName:"webgl",kernelFunc:sB};function aB(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var dS={kernelName:Ms,backendName:"webgl",kernelFunc:aB};var iB="return float(a != b);",ex=kt({opSnippet:iB,cpuKernelImpl:jw,dtype:"bool"}),hS={kernelName:Nn,backendName:"webgl",kernelFunc:ex};function co(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return jt({inputs:{x:n.complexTensorInfos.real},backend:e})}var gS={kernelName:Aa,backendName:"webgl",kernelFunc:co};var pB="return float(int(x));";function xS(r,t){let e=new Te(r.shape,pB),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function rx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return jt({inputs:{x:n},backend:e});let a=Me(n.shape),i=rx({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=De({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=co({inputs:{input:n},backend:e}),i=rx({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=jt({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,c]=Ew(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,c)}if(s==="int32")return xS(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),p=ex({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var yS={kernelName:bo,backendName:"webgl",kernelFunc:rx};var bS="return ceil(x);",cB=ot({opSnippet:bS,packedOpSnippet:bS,cpuKernelImpl:$w}),CS={kernelName:on,backendName:"webgl",kernelFunc:cB};var Qm=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Jm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function uB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;_().getBool("WEBGL_PACK_CLIP")?i=new Jm(n.shape):i=new Qm(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var TS={kernelName:nn,backendName:"webgl",kernelFunc:uB};var tf=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function wS(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function lB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new tf(o.shape),a=[wS(o,n.complexTensorInfos.real),wS(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var IS={kernelName:Gs,backendName:"webgl",kernelFunc:lB};var ef=class{constructor(t){this.outputShape=[],this.outputShape=v.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var of=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=v.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=ft(n),a=Kt("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let g=1;g<p.length;g++)p[g]=p[g-1]+t[g][e];let c=i[e],u=i.slice(-2),l=i.join(),m=`if (${c} < ${p[0]}) {
        return getChannel(
            getT0(${l}), vec2(${u.join()}));
        }`;for(let g=1;g<p.length;g++){let h=p[g-1];m+=`
        if (${c} < ${p[g]}  && ${c} >= ${p[g-1]}) {
          return getChannel(
            getT${g}(${rf(i,c,h)}),
            vec2(${rf(u,c,h)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${rf(i,c,d)}),
          vec2(${rf(u,c,d)}));`,this.userCode=`
      float getValue(${i.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function rf(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function Ts(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return jt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var SS={kernelName:ma,backendName:"webgl",kernelFunc:Ts};function pp(r,t,e){let o=r[0].dtype;if(o==="complex64"){let l=r.map(h=>co({inputs:{input:h},backend:e})),m=r.map(h=>Ts({inputs:{input:h},backend:e})),f=pp(l,t,e),d=pp(m,t,e),g=De({inputs:{real:f,imag:d},backend:e});return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),m.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let l=r.map(b=>{let I=[-1,y.sizeFromShape(b.shape.slice(t))];return K({inputs:{x:b},backend:e,attrs:{shape:I}})}),m=l.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=v.computeOutShape(l.map(b=>b.shape),1),d=l[0].shape[0]===1,g=Rw(m,f,o,d),h=v.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(h,o,g);return l.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=_().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let l=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);l.push(pp(d,t,e))}let m=pp(l,t,e);for(let f of l)e.disposeIntermediateTensorInfo(f);return m}if(_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let l=new of(r.map(m=>m.shape),t);return e.runWebGLProgram(l,r,o)}let{tensors2D:a,outShape:i}=mB(r,t,e),p=new ef(a.map(l=>l.shape)),c=e.runWebGLProgram(p,a,o);a.forEach(l=>e.disposeIntermediateTensorInfo(l));let u=K({inputs:{x:c},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(c),u}function mB(r,t,e){let o=v.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>K({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function ox(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(c=>c.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(c=>c.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(c=>y.sizeFromShape(c.shape)>0);return p.length===1?jt({inputs:{x:p[0]},backend:e}):pp(p,s,e)}var vS={kernelName:Us,backendName:"webgl",kernelFunc:ox};var cp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,l=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,b=h?2:3,w=h?3:1,I="",N="";o&&(n?I=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?I=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:I=`
          float activation(float x) {
            ${o}
          }
        `,N="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${I}

      const ivec2 strides = ivec2(${p}, ${c});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${l};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${N}
        setOutput(result);
      }
    `}},nf=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,l=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${l}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var up=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,l=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<u;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<u;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(l+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,i===1){if(x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let b=a%2===0?y.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var sf=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let{dataFormat:o}=e,n=Gt(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,c="";for(let u=0;u<=1;u++)for(let l=0;l<=1;l++)c+=`
          blockIndex = rc.z + ${l};
          pos = rc.y + ${u};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+l}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+l}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${n.output} = result;
      }
    `}};function af(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function pf({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,c=o.texData.get(r.dataId),u=e.inChannels,l=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let I=af(s.shape,f);I!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:I}}),x.push(s))}if(n!=null){let I=af(n.shape,f);I!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:I}}),x.push(n))}if(!((l===1||m===1)&&u>Jg)&&c.isPacked&&f&&c.texture!=null&&p[2]%2!==0&&y.arraysEqual(c.shape.slice(-3),p.slice(-3))){let I=p[0]*p[1]*(p[2]+1),N={dataId:r.dataId,shape:[1,I,e.inChannels],dtype:r.dtype},$=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,y.assert(fs(c.shape,N.shape),()=>`packed reshape ${c.shape} to ${N.shape} isn't free`);let D=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(D);let F=Cs({a:N,b:D,backend:o,transposeA:d,transposeB:g,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),A=o.texData.get(F.dataId);y.assert(A.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=$,A.shape=e.outShape,h=jt({inputs:{x:F},backend:o}),h.shape=e.outShape,x.push(F)}else{let I=e.outHeight*e.outWidth,N=K({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,I,e.inChannels]:[e.batchSize,e.inChannels,I]}}),$=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),D=Cs({a:f?N:$,b:f?$:N,transposeA:!f,transposeB:g,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});h=K({inputs:{x:D},backend:o,attrs:{shape:e.outShape}}),x.push(N),x.push($),x.push(D)}for(let I of x)o.disposeIntermediateTensorInfo(I);return h}function cf({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:c,inChannels:u,outWidth:l,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=p*c*u,h=m*l,x=[e.batchSize,g,h],b=!0,w=!1,I=[];if(s!=null){let U=af(s.shape,d);U!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:U}}),I.push(s))}if(n!=null){let U=af(n.shape,d);U!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:U}}),I.push(n))}let N=K({inputs:{x:t},backend:o,attrs:{shape:[1,g,y.sizeFromShape(t.shape)/g]}});I.push(N);let $=new sf(x,e),D=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],F=o.runWebGLProgram($,[r],"float32",D),A=K({inputs:{x:F},backend:o,attrs:{shape:x}});I.push(F),I.push(A);let O=n!=null,L=s!=null,B=i==="leakyrelu",M=i?po(i,!0):null,G=new ip(d?A.shape:N.shape,d?N.shape:A.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],b,w,O,M,L,B),V=d?[A,N]:[N,A];if(n&&V.push(n),L&&V.push(s),B){let U=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));V.push(U),I.push(U)}let W=o.runWebGLProgram(G,V,"float32"),H=K({inputs:{x:W},backend:o,attrs:{shape:e.outShape}});I.push(W);for(let U of I)o.disposeIntermediateTensorInfo(U);return H}function fB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:c,dimRoundingMode:u}=o,l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,s.shape,a,c,i,u,!1,l),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=pf({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&l==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let g=new up(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",h)}else if(_().getBool("WEBGL_CONV_IM2COL"))f=cf({x:n,filter:s,convInfo:m,backend:e});else{let g=new cp(m);f=e.runWebGLProgram(g,[n,s],"float32")}let d=K({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var NS={kernelName:zs,backendName:"webgl",kernelFunc:fB};var uf=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},lf=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,c=a?1:2,u=a?2:3,l=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${l}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},mf=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},ff=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,c=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${c}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function dB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:c,filterShape:u}=o,l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,u,a,1,i,c,!1,l),f=new uf(m);return e.runWebGLProgram(f,[n,s],"float32")}var kS={kernelName:Ws,backendName:"webgl",kernelFunc:dB};function hB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:c,dimRoundingMode:u}=o,l=v.convertConv2DDataFormat(c),m=v.computeConv2DInfo(a,s.shape,i,1,p,u,!1,l),f=new lf(m);return e.runWebGLProgram(f,[n,s],"float32")}var ES={kernelName:Hs,backendName:"webgl",kernelFunc:hB};function gB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,c=v.computeConv3DInfo(n.shape,s.shape,a,p,i),u=new nf(c);return e.runWebGLProgram(u,[n,s],"float32")}var $S={kernelName:qs,backendName:"webgl",kernelFunc:gB};function xB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,c=v.computeConv3DInfo(n.shape,p,a,1,i),u=new mf(c);return e.runWebGLProgram(u,[n,s],"float32")}var RS={kernelName:Ec,backendName:"webgl",kernelFunc:xB};function yB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,c=v.computeConv3DInfo(p,s.shape,i,1,a),u=new ff(c);return e.runWebGLProgram(u,[n,s],"float32")}var DS={kernelName:Ks,backendName:"webgl",kernelFunc:yB};var bB=fr+`
  return cos(x);
`,CB=ot({opSnippet:bB}),FS={kernelName:"Cos",backendName:"webgl",kernelFunc:CB};var TB=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,wB=ot({opSnippet:TB}),AS={kernelName:sn,backendName:"webgl",kernelFunc:wB};var df=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,c]=t,[u]=e,[l,m]=o;this.outputShape=[u,l,m,c];let f=n==="bilinear"?1:0,[d,g]=[`${i-1}.0`,`${p-1}.0`],[h,x,b]=l>1?[`${(i-1)/(l-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,I,N]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${I};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${N};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var IB=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:c}=o,u=new df(n.shape,s.shape,i,p,c);return e.runWebGLProgram(u,[n,s,a],"float32")},_S={kernelName:Ys,backendName:"webgl",kernelFunc:IB};var ws;(function(r){r.Prod="*",r.Sum="+"})(ws||(ws={}));var uc=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===ws.Prod?"1.0":"0.0",i=o?a:`getX(${OS(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${p-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${p}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ft(s)} coords = getOutputCoords();
        int end = ${PS(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${PS(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${OS(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function OS(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function PS(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function hf(r,t,e,o,n,s){let a=t.shape.length,i=v.getAxesPermutation([o],a),p=t;i!=null&&(p=Pt({inputs:{x:t},backend:e,attrs:{perm:i}}));let c=v.getInnerMostAxes(1,a)[0];if(c!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=p.shape[c],l=jt({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new uc(r,p.shape,!1,s),d=[[m]],g=l;l=e.runWebGLProgram(f,[l],l.dtype,d),e.disposeIntermediateTensorInfo(g)}if(n){let m=new uc(r,p.shape,n,s),f=l;l=e.runWebGLProgram(m,[l],l.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=v.getUndoAxesPermutation(i),f=Pt({inputs:{x:l},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),f}return l}function SB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return hf(ws.Prod,n,e,s,a,i)}var LS={kernelName:js,backendName:"webgl",kernelFunc:SB};function vB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return hf(ws.Sum,n,e,s,a,i)}var BS={kernelName:Xs,backendName:"webgl",kernelFunc:vB};function NB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),c=e.readSync(s.dataId),u=Rm(p,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let p=e.bufferSync(n),c=e.bufferSync(s),u=kw(p,c,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var MS={kernelName:Zs,backendName:"webgl",kernelFunc:NB};var gf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function kB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],c=a==="NHWC"?n.shape[2]:n.shape[3],u=a==="NHWC"?n.shape[3]:n.shape[1],l=p*s,m=c*s,f=u/(s*s),d=a==="NHWC"?[i,l,m,f]:[i,f,l,m],g=new gf(d,s,a);return e.runWebGLProgram(g,[n],n.dtype)}var VS={kernelName:Qs,backendName:"webgl",kernelFunc:kB};var lp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?c=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:c=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let l=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${l}
        ${u}
        setOutput(result);
      }
    `}};var mp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,l=t.filterWidth,m=l,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<l;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<l;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*c};
          `,p===1){if(b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,c===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<l)){let w=i%2===0?y.nearestLargerEven(c):c;c%2===0&&i%2===1||c%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,c>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):w===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<l&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<l&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<l&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<l&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function EB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:c}=o,u=p;u==null&&(u=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let l=v.computeConv2DInfo(n.shape,s.shape,a,u,i,c,!0),m;_().getBool("WEBGL_PACK_DEPTHWISECONV")&&l.strideWidth<=2&&l.outChannels/l.inChannels===1?m=new mp(l):m=new lp(l);let f=[[l.padInfo.top,l.padInfo.left],[l.strideHeight,l.strideWidth],[l.dilationHeight,l.dilationWidth],[l.inHeight,l.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var GS={kernelName:Js,backendName:"webgl",kernelFunc:EB};var xf=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},yf=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function $B(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:c,filterShape:u}=o,l=v.computeConv2DInfo(n.shape,u,a,i,p,c,!0),m=new xf(l);return e.runWebGLProgram(m,[n,s],"float32")}var US={kernelName:ta,backendName:"webgl",kernelFunc:$B};function RB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:c,inputShape:u}=o,l=v.computeConv2DInfo(u,s.shape,a,i,p,c,!0),m=new yf(l);return e.runWebGLProgram(m,[n,s],"float32")}var zS={kernelName:ea,backendName:"webgl",kernelFunc:RB};var bf=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function DB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=K({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new bf(s),p=e.runWebGLProgram(i,[a],a.dtype),c=K({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),c}var WS={kernelName:ra,backendName:"webgl",kernelFunc:DB};var Cf=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:c,dilationWidth:u}=t,{top:l,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${l}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function FB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,c=v.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),u,l=new Cf(c);u=e.runWebGLProgram(l,[n,s],"float32");let m=K({inputs:{x:u},backend:e,attrs:{shape:c.outShape}});return e.disposeIntermediateTensorInfo(u),m}var HS={kernelName:oa,backendName:"webgl",kernelFunc:FB};function AB(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,p,s);let{path:c,steps:u}=v.getEinsumComputePath(i,p),l=u.length,m=null,f=a.length,d=[];for(let g=0;g<l;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,p[h]),w;v.isIdentityPermutation(x)?w=s[h]:(w=Pt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let N=0;N<b.length;++N)I.splice(b[N],0,1);y.arraysEqual(w.shape,I)||(w=K({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=pc({inputs:{a:w,b:m},backend:e}),d.push(m))}g<l-1&&(c[g]>=0&&(m=bs({inputs:{x:m},backend:e,attrs:{axis:c[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var qS={kernelName:na,backendName:"webgl",kernelFunc:AB};var _B="return (x >= 0.0) ? x : (exp(x) - 1.0);",OB=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,PB=ot({opSnippet:_B,packedOpSnippet:OB}),KS={kernelName:"Elu",backendName:"webgl",kernelFunc:PB};var LB="return (b >= 1.0) ? a : a * (b + 1.0);",BB=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,MB=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new mr(BB,o.shape,n.shape):new Ze(LB,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},jS={kernelName:$c,backendName:"webgl",kernelFunc:MB};var VB=`
  return vec4(equal(a, b));
`,GB="return float(a == b);",UB=kt({opSnippet:GB,packedOpSnippet:VB,dtype:"bool",cpuKernelImpl:Dw}),XS={kernelName:pn,backendName:"webgl",kernelFunc:UB};var zB=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${v.ERF_P};
  float a1 = ${v.ERF_A1};
  float a2 = ${v.ERF_A2};
  float a3 = ${v.ERF_A3};
  float a4 = ${v.ERF_A4};
  float a5 = ${v.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,WB=ot({opSnippet:zB}),YS={kernelName:"Erf",backendName:"webgl",kernelFunc:WB};var HB=fr+`
  return exp(x);
`,qB=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,nx=ot({opSnippet:HB,packedOpSnippet:qB,cpuKernelImpl:Fw,dtype:"float32"}),ZS={kernelName:"Exp",backendName:"webgl",kernelFunc:nx};function Tf(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),K({inputs:{x:s},backend:o,attrs:{shape:i}})}var QS={kernelName:sa,backendName:"webgl",kernelFunc:Tf};var JS="return exp(x) - 1.0;",KB=ot({opSnippet:JS,packedOpSnippet:JS,cpuKernelImpl:Aw}),tv={kernelName:cn,backendName:"webgl",kernelFunc:KB};var lc=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function wf(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=K({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,c=new lc("real",p,t),u=new lc("imag",p,t),l=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(c,l,"float32"),f=e.runWebGLProgram(u,l,"float32"),d=De({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=K({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),g}function jB(r){let{inputs:t,backend:e}=r,{input:o}=t;return wf(o,!1,e)}var ev={kernelName:"FFT",backendName:"webgl",kernelFunc:jB};var If=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function uo(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new If(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var rv={kernelName:aa,backendName:"webgl",kernelFunc:uo};var Sf=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var ov={kernelName:ia,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Sf(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var nv="return floor(x);",XB=ot({opSnippet:nv,packedOpSnippet:nv,cpuKernelImpl:_w}),sv={kernelName:un,backendName:"webgl",kernelFunc:XB};var YB=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,ZB=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,QB=kt({opSnippet:YB,packedOpSnippet:ZB,dtype:"int32"}),av={kernelName:ln,backendName:"webgl",kernelFunc:QB};var vf=class{constructor(t){this.variableNames=["A"];let e=Gt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Nf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=Gt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var iv={kernelName:Xx,backendName:"webgl",kernelFunc:JB},fp,sx=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function JB(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[p,c]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,p],l=[c,p,s];if(i||a){let g=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(fp==null||g!==sx)&&(sx=g,fp=document.createElement("canvas").getContext("2d",{willReadFrequently:sx})),fp.canvas.width=p,fp.canvas.height=c,fp.drawImage(n,0,0,p,c),n=fp.canvas}let m=e.makeTensorInfo(u,"int32");e.texData.get(m.dataId).usage=xe.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=_().getBool("WEBGL_PACK")?new Nf(l):new vf(l),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function tM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:c,dataFormat:u,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=v.convertConv2DDataFormat(u),h=v.computeConv2DInfo(n.shape,s.shape,p,l,c,m,!1,g),x,b=[],w=a!=null,I=i!=null,N=f==="leakyrelu",$=()=>{let F=[n,s],A=(O,L)=>{if(L==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let B=K({inputs:{x:O},backend:e,attrs:{shape:[O.shape[0],1,1]}});return b.push(B),B}return O};if(w&&F.push(A(a,u)),I&&F.push(A(i,u)),N){let O=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));F.push(O),b.push(O)}return F};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=pf({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let F=f?po(f,!0):null,A=new up(h,w,F,I,N),O=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],L=$();x=e.runWebGLProgram(A,L,"float32",O)}else if(_().getBool("WEBGL_CONV_IM2COL"))x=cf({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let F=f?po(f,!1):null,A=new cp(h,w,F,I,N),O=$();x=e.runWebGLProgram(A,O,"float32")}let D=K({inputs:{x},backend:e,attrs:{shape:h.outShape}});return b.push(x),b.forEach(F=>e.disposeIntermediateTensorInfo(F)),D}var pv={kernelName:Un,backendName:"webgl",kernelFunc:tM};function eM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:c,dilations:u,dimRoundingMode:l,activation:m,leakyreluAlpha:f}=o,d=[],g=u;g==null&&(g=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(p,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${g}'`);let h=v.computeConv2DInfo(n.shape,s.shape,p,g,c,l,!0),x=_().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,b=m?po(m,x):null,w=[n,s],I=a!=null,N=i!=null,$=m==="leakyrelu";if(I&&w.push(a),N&&w.push(i),$){let O=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));w.push(O),d.push(O)}let D;x?D=new mp(h,I,b,N,$):D=new lp(h,I,b,N,$);let F=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],A=e.runWebGLProgram(D,w,"float32",F);return d.forEach(O=>e.disposeIntermediateTensorInfo(O)),A}var cv={kernelName:zn,backendName:"webgl",kernelFunc:eM};var kf=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=ft(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function rM(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[p,c,u,l]=v.prepareAndValidate(o,n),m=K({inputs:{x:n},backend:e,attrs:{shape:[c,a]}}),f=K({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),w=Ow(x,b,o.dtype,c,a,u,l,o.shape,i);return e.makeTensorInfo(p,o.dtype,w.values)}let d=new kf(a,l,[c,u],o.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=K({inputs:{x:g},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var uv={kernelName:ua,backendName:"webgl",kernelFunc:rM};var Ef=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=ft(this.rank),n=oM(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function oM(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function ax(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0];if(_().get("DEBUG")){let b=e.readSync(s.dataId),w=n.shape[p];for(let I=0;I<b.length;++I){let N=b[I];y.assert(N<=w-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${w-1}]`)}}let c=v.segment_util.collectGatherOpShapeInfo(n,s,p,i),u=y.sizeFromShape(s.shape),l=[],m=K({inputs:{x:n},backend:e,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),f=K({inputs:{x:s},backend:e,attrs:{shape:[c.batchSize,u/c.batchSize]}});l.push(m),l.push(f);let d=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),w=e.bufferSync(m),I=Pw(w,b,d);return l.forEach(N=>e.disposeIntermediateTensorInfo(N)),e.makeTensorInfo(c.outputShape,I.dtype,I.values)}let g=new Ef(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);l.push(h);let x=K({inputs:{x:h},backend:e,attrs:{shape:c.outputShape}});return l.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var lv={kernelName:ca,backendName:"webgl",kernelFunc:ax};var nM="return float(a > b);",sM=`
  return vec4(greaterThan(a, b));
`,aM=kt({opSnippet:nM,packedOpSnippet:sM,cpuKernelImpl:Lw,dtype:"bool"}),mv={kernelName:mn,backendName:"webgl",kernelFunc:aM};var iM="return float(a >= b);",pM=`
  return vec4(greaterThanEqual(a, b));
`,cM=kt({opSnippet:iM,packedOpSnippet:pM,dtype:"bool",cpuKernelImpl:Bw}),fv={kernelName:fn,backendName:"webgl",kernelFunc:cM};function uM(r){let{inputs:t,backend:e}=r,{input:o}=t;return wf(o,!0,e)}var dv={kernelName:la,backendName:"webgl",kernelFunc:uM};var lM="return float(!isnan(x) && !isinf(x));",mM=ot({opSnippet:lM,dtype:"bool"}),hv={kernelName:dn,backendName:"webgl",kernelFunc:mM};var fM="return float(isinf(x));",dM=ot({opSnippet:fM,dtype:"bool"}),gv={kernelName:hn,backendName:"webgl",kernelFunc:dM};var hM="return float(isnan(x));",gM=ot({opSnippet:hM,dtype:"bool"}),xv={kernelName:gn,backendName:"webgl",kernelFunc:gM};var xM="return float(a < b);",yM=`
  return vec4(lessThan(a, b));
`,bM=kt({opSnippet:xM,packedOpSnippet:yM,cpuKernelImpl:Mw,dtype:"bool"}),yv={kernelName:xn,backendName:"webgl",kernelFunc:bM};var CM="return float(a <= b);",TM=`
  return vec4(lessThanEqual(a, b));
`,wM=kt({opSnippet:CM,packedOpSnippet:TM,cpuKernelImpl:Vw,dtype:"bool"}),bv={kernelName:yn,backendName:"webgl",kernelFunc:wM};function IM(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Gw(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var Cv={kernelName:da,backendName:"webgl",kernelFunc:IM};var SM=fr+`
  return x < 0.0 ? 0./0. : log(x);
`,vM=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,NM=ot({opSnippet:SM,packedOpSnippet:vM,cpuKernelImpl:Uw}),Tv={kernelName:"Log",backendName:"webgl",kernelFunc:NM};var kM=fr+`
  return log(1.0 + x);
`,EM=ot({opSnippet:kM}),wv={kernelName:bn,backendName:"webgl",kernelFunc:EM};var $M="return float(a >= 1.0 && b >= 1.0);",RM=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,DM=kt({opSnippet:$M,packedOpSnippet:RM,dtype:"bool"}),Iv={kernelName:Cn,backendName:"webgl",kernelFunc:DM};var FM="return float(!(x >= 1.0));",AM=ot({opSnippet:FM}),Sv={kernelName:Tn,backendName:"webgl",kernelFunc:AM};var _M="return float(a >= 1.0 || b >= 1.0);",OM=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,PM=kt({opSnippet:_M,packedOpSnippet:OM,dtype:"bool"}),vv={kernelName:wn,backendName:"webgl",kernelFunc:PM};var $f=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,c=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${c})`:s===1?p=`1.0/(${c})`:p=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var Rf=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,c=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${c})`:s===1?p=`1.0/(${c})`:p=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var LM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,c=_().getBool("WEBGL_PACK_NORMALIZATION")?new Rf(n.shape,s,a,i,p):new $f(n.shape,s,a,i,p);return e.runWebGLProgram(c,[n],n.dtype)},Nv={kernelName:"LRN",backendName:"webgl",kernelFunc:LM};var Df=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var BM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:c,beta:u}=o,l=new Df(n.shape,i,p,c,u);return e.runWebGLProgram(l,[n,s,a],n.dtype)},kv={kernelName:Rc,backendName:"webgl",kernelFunc:BM};function Ev(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Ue(i,r.dtype,"max",o),c=K({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),c}function ix(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),c=p,u=v.getAxesPermutation(c,i),l=u!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(l){if(m){let w=e.texData.get(f.dataId).values,I=new Array(i);for(let D=0;D<I.length;D++)I[D]=n.shape[u[D]];let N=xs(w,n.shape,n.dtype,u,I);f=e.makeTensorInfo(I,n.dtype);let $=e.texData.get(f.dataId);$.values=N}else f=Go(n,u,e);c=v.getInnerMostAxes(c.length,i)}v.assertAxesAreInnerMostDims("max",c,i);let[d,g]=v.computeOutAndReduceShapes(f.shape,c),h=d;a&&(h=v.expandShapeToKeepDim(d,p));let x;if(m){let w=e.texData.get(f.dataId).values,I=zw(w,y.sizeFromShape(g),h,n.dtype);x=e.makeTensorInfo(h,n.dtype);let N=e.texData.get(x.dataId);N.values=I}else x=Ev(f,g,h,e);return l&&e.disposeIntermediateTensorInfo(f),x}var $v={kernelName:"Max",backendName:"webgl",kernelFunc:ix};var MM=ap+`
  return max(a, b);
`,VM=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Hr+`
  return result;
`,GM=kt({opSnippet:MM,packedOpSnippet:VM,cpuKernelImpl:Ww}),Rv={kernelName:In,backendName:"webgl",kernelFunc:GM};function UM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;zr(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,c=1;y.assert(v.eitherStridesOrDilationsAreOne(a,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,a,c,i,p);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return jt({inputs:{x:n},backend:e});let l=new vr(u,"max",!1);return e.runWebGLProgram(l,[n],n.dtype)}var Dv={kernelName:ha,backendName:"webgl",kernelFunc:UM};function zM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:c}=o,u=[1,1,1],l=v.computePool3DInfo(n.shape,s,a,u,i,c,p),m=new Uo(l,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var Fv={kernelName:ga,backendName:"webgl",kernelFunc:zM};var Ff=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,c=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Af=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,l=p-1-t.padInfo.front,m=c-1-t.padInfo.top,f=u-1-t.padInfo.left,d=p*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function WM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:c,dimRoundingMode:u}=o,l=[1,1,1],m=v.computePool3DInfo(a.shape,i,p,l,c,u),f=new Uo(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),g=new Af(m),h=e.runWebGLProgram(g,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),h}var Av={kernelName:Fc,backendName:"webgl",kernelFunc:WM};function HM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;zr([s,a],"maxPoolGrad");let{filterSize:p,strides:c,pad:u,dimRoundingMode:l}=o,m=v.computePool2DInfo(i.shape,p,c,1,u,l),f=!0,d=new vr(m,"max",f),g=e.runWebGLProgram(d,[i],i.dtype),h=new Ff(m),x=e.runWebGLProgram(h,[n,g],i.dtype);return e.disposeIntermediateTensorInfo(g),x}var _v={kernelName:Dc,backendName:"webgl",kernelFunc:HM};function Ov(r,t,e,o){let n=new vr(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new vr(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var Pv={kernelName:xa,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];y.assert(v.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=v.computePool2DInfo(o.shape,n,s,c,a),[l,m]=Ov(o,i,u,p);return[l,m]}};function Lv(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Ue(i,"float32","mean",o),c=K({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),c}var Bv={kernelName:ya,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=y.parseAxisParam(s,o.shape),c=p,u=v.getAxesPermutation(c,i),l=u!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(l){if(m){let I=a.texData.get(d.dataId).values,N=new Array(i);for(let F=0;F<N.length;F++)N[F]=o.shape[u[F]];let $=xs(I,o.shape,o.dtype,u,N);d=a.makeTensorInfo(N,o.dtype);let D=a.texData.get(d.dataId);D.values=$}else d=Go(o,u,a);f.push(d),c=v.getInnerMostAxes(c.length,i)}v.assertAxesAreInnerMostDims("sum",c,i);let[g,h]=v.computeOutAndReduceShapes(d.shape,c),x=g;n&&(x=v.expandShapeToKeepDim(g,p));let b=Lv(d,h,x,a);for(let w of f)a.disposeIntermediateTensorInfo(w);return b}};function qM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),c=p,u=v.getAxesPermutation(c,i),l=n;u!=null&&(l=Pt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",c,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,c),d=y.sizeFromShape(f),g=K({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),h=Ue(g,g.dtype,"min",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=K({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(l),x}var Mv={kernelName:"Min",backendName:"webgl",kernelFunc:qM};var KM=ap+`
  return min(a, b);
`,jM=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Hr+`
  return result;
`,XM=kt({opSnippet:KM,packedOpSnippet:jM,cpuKernelImpl:Hw}),Vv={kernelName:Sn,backendName:"webgl",kernelFunc:XM};var _f=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,l)=>u[0]+t[l]+u[1]);let n=t.length,s=ft(n),a=e.map(u=>u[0]).join(","),i=e.map((u,l)=>u[0]+t[l]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var Of=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=ft(n),a=e.map(d=>d[0]).join(","),i=e.map((d,g)=>d[0]+t[g]).join(","),p=Kt("rc",n),c=Kt("source",n),u=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${c.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${l});
        ${p[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${l});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${l});
        ${p[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${l});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${c.join()}), ${l});
          ${p[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${c.join()}), ${l});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var YM=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Of(o.shape,n,s):new _f(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},Gv={kernelName:ba,backendName:"webgl",kernelFunc:YM};var ZM=`if (b == 0.0) return NAN;
  return mod(a, b);`,QM=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Hr+`
  return result;
`,JM=kt({opSnippet:ZM,packedOpSnippet:QM}),Uv={kernelName:"Mod",backendName:"webgl",kernelFunc:JM};var Pf=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var tV=`
if (a == b) {
  return 1.0;
};
return a / b;`,eV=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,px=kt({opSnippet:tV,packedOpSnippet:eV,checkOutOfBounds:!0}),zv={kernelName:an,backendName:"webgl",kernelFunc:px};var Wv="return a - b;",cx=kt({opSnippet:Wv,packedOpSnippet:Wv,supportsComplex:!0,cpuKernelImpl:uI}),Hv={kernelName:"Sub",backendName:"webgl",kernelFunc:cx};function ux(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=ix({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=v.expandShapeToKeepDim(i.shape,a),c=K({inputs:{x:i},backend:e,attrs:{shape:p}}),u=cx({inputs:{a:n,b:c},backend:e}),l=nx({inputs:{x:u},backend:e}),m=bs({inputs:{x:l},backend:e,attrs:{axis:a,keepDims:!1}}),f=K({inputs:{x:m},backend:e,attrs:{shape:p}}),d=px({inputs:{a:l,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var qv={kernelName:Wa,backendName:"webgl",kernelFunc:ux};function rV(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:ux({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),c=p.shape[0],u=p.shape[1],l=new Pf(c,u,s),m=[[a]],f=e.runWebGLProgram(l,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var Kv={kernelName:Ca,backendName:"webgl",kernelFunc:rV};var oV=re+`
  return -x;
`,nV=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function sV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=Kw(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ye(o.shape,nV):n=new Te(o.shape,oV),e.runWebGLProgram(n,[o],o.dtype)}var jv={kernelName:"Neg",backendName:"webgl",kernelFunc:sV};var aV=ge.nonMaxSuppressionV3Impl;function iV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:l}=aV(c,u,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var Xv={kernelName:Ta,backendName:"webgl",kernelFunc:iV};var pV=ge.nonMaxSuppressionV4Impl;function cV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:c}=o,u=e.readSync(n.dataId),l=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=pV(u,l,a,i,p,c);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Yv={kernelName:wa,backendName:"webgl",kernelFunc:cV};var uV=ge.nonMaxSuppressionV5Impl;function lV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:c}=o,u=e.readSync(n.dataId),l=e.readSync(s.dataId),m=a,f=i,d=p,g=c,{selectedIndices:h,selectedScores:x}=uV(u,l,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Zv={kernelName:Ia,backendName:"webgl",kernelFunc:lV};var Lf=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var mV=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,c=y.sizeFromShape(n.shape),u=new Lf(c,a,i,p),l=K({inputs:{x:n},backend:e,attrs:{shape:[c]}}),m=e.runWebGLProgram(u,[l],s);e.disposeIntermediateTensorInfo(l);let f=[...n.shape,a],d=K({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},Qv={kernelName:va,backendName:"webgl",kernelFunc:mV};function mc(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=co({inputs:{input:o},backend:e}),s=mc({inputs:{x:n},backend:e}),a=Ts({inputs:{input:o},backend:e}),i=mc({inputs:{x:a},backend:e}),p=De({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return uo({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var Jv={kernelName:si,backendName:"webgl",kernelFunc:mc};function tN(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=co({inputs:{input:o},backend:e}),s=tN({inputs:{x:n},backend:e}),a=Ts({inputs:{input:o},backend:e}),i=mc({inputs:{x:a},backend:e}),p=De({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return uo({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var eN={kernelName:Sa,backendName:"webgl",kernelFunc:tN};function fV(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Tf({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(u=>{let l=Tf({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(l),l}),c=ox({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var rN={kernelName:Na,backendName:"webgl",kernelFunc:fV};var Bf=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=ft(n),a=e.map(c=>c[0]).join(","),i=e.map((c,u)=>c[0]+t[u]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var Mf=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=ft(n),a=e.map(g=>g[0]).join(","),i=e.map((g,h)=>g[0]+t[h]).join(","),p=Kt("rc",n),c=Kt("source",n),u=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${c.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${c.join()}), ${l});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var lx=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let c=s.map((u,l)=>u[0]+n.shape[l]+u[1]);return uo({backend:e,attrs:{shape:c,value:a,dtype:n.dtype}})}let i=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Mf(n.shape,s,a):new Bf(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},oN={kernelName:ka,backendName:"webgl",kernelFunc:lx};var dV=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,hV=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Hr+`
  return result;
`,gV=kt({opSnippet:dV,packedOpSnippet:hV}),nN={kernelName:"Pow",backendName:"webgl",kernelFunc:gV};function xV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],c=y.parseAxisParam(s,n.shape),u=c,l=v.getAxesPermutation(u,i),m=n;l!=null&&(m=Pt({inputs:{x:n},backend:e,attrs:{perm:l}}),u=v.getInnerMostAxes(u.length,i),p.push(m)),v.assertAxesAreInnerMostDims("prod",u,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=Xw(m.shape,m.dtype,d,u);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=v.computeOutAndReduceShapes(m.shape,u),h=y.sizeFromShape(g),x=K({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),b=Xn(n.dtype),w=Ue(x,b,"prod",e);f=K({inputs:{x:w},backend:e,attrs:{shape:d}}),p.push(x),p.push(w)}if(a){p.push(f);let d=v.expandShapeToKeepDim(f.shape,c);f=K({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var sN={kernelName:$a,backendName:"webgl",kernelFunc:xV};function yV(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.readSync(x.dataId)),c=n.map(x=>x.shape),u=e.readSync(s.dataId),l=e.readSync(a.dataId),[m,f,d]=Yw(p,c,u,s.shape,s.dtype,l,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var aN={kernelName:Ra,backendName:"webgl",kernelFunc:yV};function bV(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),l=e.readSync(a.dataId),m=i.map(h=>e.readSync(h.dataId)),f=i.map(h=>h.shape),[d,g]=Zw(c,n.shape,u,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,g)}var iN={kernelName:Da,backendName:"webgl",kernelFunc:bV};var mx=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=Qw(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},pN={kernelName:Fa,backendName:"webgl",kernelFunc:mx};var CV="return 1.0 / x;",TV=ot({opSnippet:CV}),cN={kernelName:kn,backendName:"webgl",kernelFunc:TV};var wV=re+`
  return (x < 0.0) ? 0.0 : x;
`,IV=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,SV=ot({opSnippet:wV,packedOpSnippet:IV}),uN={kernelName:En,backendName:"webgl",kernelFunc:SV};var vV=re+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,NV=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,kV=ot({opSnippet:vV,packedOpSnippet:NV}),lN={kernelName:$n,backendName:"webgl",kernelFunc:kV};var Vf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,c]=t;this.outputShape=[a,e,o,c];let u=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/l[0]},
          ${u[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Gf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,c]=t;this.outputShape=[a,e,o,c];let u=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/l[0]},
          ${u[1]/l[1]},
          ${u[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function EV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,c]=i,u=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Gf(n.shape,p,c,s,a):new Vf(n.shape,p,c,s,a);return e.runWebGLProgram(u,[n],"float32")}var mN={kernelName:Pa,backendName:"webgl",kernelFunc:EV};var Uf=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],c=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=p[0]/c[0],l=p[1]/c[1],m=1/u,f=1/l,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function $V(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Uf(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var fN={kernelName:_c,backendName:"webgl",kernelFunc:$V};var zf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,c]=t;this.outputShape=[a,e,o,c];let u=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/l[0]},
          ${u[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Wf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,c]=t;this.outputShape=[a,e,o,c];let u=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/l[0]},
          ${u[1]/l[1]},
          ${u[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function RV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,c]=i,u=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Wf(n.shape,p,c,s,a):new zf(n.shape,p,c,s,a);return e.runWebGLProgram(u,[n],n.dtype)}var dN={kernelName:Oa,backendName:"webgl",kernelFunc:RV};var Hf=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],c=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=p[0]/c[0],l=p[1]/c[1],m=1/u,f=1/l,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function DV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Hf(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var hN={kernelName:Ac,backendName:"webgl",kernelFunc:DV};var qf=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=ft(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Kf=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=Kt("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=ft(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${c(n.slice())};
          }
          if(${a}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${l(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function c(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let g=t.map((b,w)=>f(w,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function FV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return jt({inputs:{x:n},backend:e});let p=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Kf(n.shape,i):new qf(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var gN={kernelName:La,backendName:"webgl",kernelFunc:FV};var jf=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var xN={kernelName:ai,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new jf(o.shape,s),[c,u]=v.getImageCenter(a,o.shape[1],o.shape[2]),l=[[c,u,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,l)}};var AV=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,_V=ot({opSnippet:AV}),yN={kernelName:Rn,backendName:"webgl",kernelFunc:_V};var OV="return inversesqrt(x);",PV=ot({opSnippet:OV,cpuKernelImpl:Jw}),bN={kernelName:Dn,backendName:"webgl",kernelFunc:PV};var dp=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let p=ft(s.length),c=ft(a.length),u="";o===1?u="i":o===2&&(u="i, j");let l=`getIndices(${u})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${p} strides = ${p}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${l});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function LV(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:c,strides:u,outputSize:l}=v.calculateShapes(s,n,a),m=[l/c,c];if(l===0)return e.makeTensorInfo(a,n.dtype);let f=K({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),d=K({inputs:{x:s},backend:e,attrs:{shape:[p,c]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h=new dp(p,i,f.shape.length,d.shape.length,u,m),x=e.runWebGLProgram(h,[d,f,g],d.dtype),b=K({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),b}var CN={kernelName:Ba,backendName:"webgl",kernelFunc:LV};var Xf=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=_().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function BV(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new Xf(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var TN={kernelName:Ma,backendName:"webgl",kernelFunc:BV};var Yf=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],c=[];for(let u=0;u<e.length;u++)c.push(`${i[u]}`),u<t&&p.push(`${i[u]}`);n=p.join(),s=c.join()}let a=ft(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function MV(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Yf(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Qt(n.dtype,s.dtype))}var wN={kernelName:Va,backendName:"webgl",kernelFunc:MV};var VV=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${v.SELU_SCALEALPHA};
  float scale = ${v.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,GV=ot({opSnippet:VV}),IN={kernelName:Fn,backendName:"webgl",kernelFunc:GV};var UV=fr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,zV=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,WV=ot({opSnippet:UV,packedOpSnippet:zV,cpuKernelImpl:eI}),SN={kernelName:On,backendName:"webgl",kernelFunc:WV};var HV=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,qV=ot({opSnippet:HV}),vN={kernelName:_n,backendName:"webgl",kernelFunc:qV};var KV=fr+`
  return sin(x);
`,jV=ot({opSnippet:KV}),NN={kernelName:"Sin",backendName:"webgl",kernelFunc:jV};var XV=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,YV=ot({opSnippet:XV}),kN={kernelName:An,backendName:"webgl",kernelFunc:YV};var ZV=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,QV=ot({opSnippet:ZV}),EN={kernelName:Pn,backendName:"webgl",kernelFunc:QV};var JV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<n.shape.length;++x)p.push([0,0]);let c=[],u=lx({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),l=v.getReshaped(u.shape,s,i,!1),m=v.getPermuted(l.length,s.length,!1),f=v.getReshapedPermuted(u.shape,s,i,!1),d=K({inputs:{x:u},backend:e,attrs:{shape:l}}),g=Pt({inputs:{x:d},backend:e,attrs:{perm:m}}),h=K({inputs:{x:g},backend:e,attrs:{shape:f}});return c.push(u),c.push(d),c.push(g),c.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},$N={kernelName:Ua,backendName:"webgl",kernelFunc:JV};function tG(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(a.dataId)[0],[l,m,f,d,g]=oI(i,o.shape,o.dtype,p,n.dtype,c,u);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var RN={kernelName:Ha,backendName:"webgl",kernelFunc:tG};function eG(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[c,u,l]=nI(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var DN={kernelName:qa,backendName:"webgl",kernelFunc:eG};function rG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[c,u]=Fm(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(u,o.dtype,c)}var FN={kernelName:Ka,backendName:"webgl",kernelFunc:rG};function oG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[c,u]=Fm(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(u,o.dtype,c)}var AN={kernelName:ja,backendName:"webgl",kernelFunc:oG};function nG(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:c,sliceSize:u,strides:l,outputSize:m}=v.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),w=y.decodeString(e.readSync(a.dataId)[0]),I=tI(x,b,i,m,u,c,p,l,w,f);return e.makeTensorInfo(i,I.dtype,I.values)}let d=new dp(c,p,n.shape.length,s.shape.length,l,[m,1],f),g=e.runWebGLProgram(d,[s,n,a],s.dtype),h=K({inputs:{x:g},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(g),h}var _N={kernelName:Xa,backendName:"webgl",kernelFunc:nG};function sG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=v.prepareSplitSize(n,s,i),c=n.shape.length,u=new Array(c).fill(0),l=n.shape.slice();return p.map(m=>{let f=[...l];f[i]=m;let d=Nr({inputs:{x:n},backend:e,attrs:{begin:u,size:f}});return u[i]+=m,d})}var ON={kernelName:za,backendName:"webgl",kernelFunc:sG};var PN="return sqrt(x);",aG=ot({opSnippet:PN,packedOpSnippet:PN,cpuKernelImpl:sI}),LN={kernelName:Ln,backendName:"webgl",kernelFunc:aG};var iG="return x * x;",pG=ot({opSnippet:iG}),BN={kernelName:Oc,backendName:"webgl",kernelFunc:pG};var MN="return (a - b) * (a - b);",cG=kt({opSnippet:MN,packedOpSnippet:MN}),VN={kernelName:Bn,backendName:"webgl",kernelFunc:cG};function uG({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=re+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Te(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var GN={kernelName:Vn,backendName:"webgl",kernelFunc:uG};var Zf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=ft(o.length),a=ft(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((c,u)=>(p++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${p-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function lG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:c,ellipsisMask:u,newAxisMask:l,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:w,strides:I}=ae.sliceInfo(n.shape,s,a,i,p,c,u,l,m),N;if(g)N=K({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let D=ae.computeOutShape(b,w,I),F=Nr({inputs:{x:n},backend:e,attrs:{begin:b,size:D}});N=K({inputs:{x:F},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(F)}else if(e.shouldExecuteOnCPU([n])){let F=e.readSync(n.dataId),A=et(n.shape,n.dtype,F),O=aI(f,A,I,b);N=e.makeTensorInfo(d,n.dtype,O.values)}else{let F=new Zf(b,I,f);N=e.runWebGLProgram(F,[n],n.dtype)}let $=K({inputs:{x:N},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(N),$}var UN={kernelName:Ya,backendName:"webgl",kernelFunc:lG};function mG(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:c}=o,{data:u,dataSplits:l}=t,m=e.readSync(u.dataId),f=e.readSync(l.dataId),[d,g]=iI(m,f,n,s,a,i,p,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",g)]}var zN={kernelName:Za,backendName:"webgl",kernelFunc:mG};function fG(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[c,u,l]=pI(i,p,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",c),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var WN={kernelName:Qa,backendName:"webgl",kernelFunc:fG};function dG(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=cI(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var HN={kernelName:Ja,backendName:"webgl",kernelFunc:dG};var hG="return tan(x);",gG=ot({opSnippet:hG}),qN={kernelName:"Tan",backendName:"webgl",kernelFunc:gG};var xG=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,yG=ot({opSnippet:xG}),KN={kernelName:Mn,backendName:"webgl",kernelFunc:yG};var Qf=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=ft(this.rank),s=bG(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function bG(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function fx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),c=n.dtype==="string"?p.map(m=>y.decodeString(m)):p,u=et(n.shape,n.dtype,c),l=lI(u,s);return e.makeTensorInfo(l.shape,l.dtype,l.values)}let a=new Qf(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var jN={kernelName:To,backendName:"webgl",kernelFunc:fx};var Jf=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},td=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Is(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function XN(r){let t=1;for(;t<r;)t*=2;return t}function CG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=_().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=_().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(e.shouldExecuteOnCPU([n])||u<i||s>p){let O=e.readSync(n.dataId),[L,B]=mI(O,c,n.dtype,s,a);return[e.makeTensorInfo(L.shape,L.dtype,L.values),e.makeTensorInfo(B.shape,B.dtype,B.values)]}if(s===0)return c[c.length-1]=0,[e.makeTensorInfo(c,n.dtype,[]),e.makeTensorInfo(c,"int32",[])];if(u===1)return[n,uo({attrs:{shape:c,dtype:"int32",value:0},backend:e})];let l=e.texData.get(n.dataId),m=l!==null&&l.isPacked,f=m?e.unpackTensor(n):n,g=y.sizeFromShape(c)/u,h=K({inputs:{x:f},attrs:{shape:[g,u]},backend:e});m&&Is(e,f);let x=XN(s),b=XN(u),w=null,I=()=>w===null?[h,h]:[h,w],N=(O,L,B)=>{let M=I(),G=new Jf(B),W=[[u],[w===null?1:0],[Number.NEGATIVE_INFINITY],[O],[L]],H=w;w=e.runWebGLProgram(G,M,"int32",W),Is(e,H)};for(let O=1;O<x;O*=2){let L=O*2;for(let B=O;B>=1;B/=2)N(L,B,[g,b])}for(let O=b;O>x;O/=2){let L=I(),B=new td([g,O/2]),G=[[u],[w===null?1:0],[x]],V=w;w=e.runWebGLProgram(B,L,"int32",G),Is(e,V);let W=x/2,H=W*2;for(let U=W;U>=1;U/=2)N(H,U,w.shape)}let $=w;w=Nr({inputs:{x:w},backend:e,attrs:{begin:0,size:[g,s]}}),Is(e,$);let D=ax({inputs:{x:h,indices:w},backend:e,attrs:{axis:1,batchDims:1}});Is(e,h);let F=c.slice(0,-1);F.push(s),$=w,w=K({inputs:{x:w},attrs:{shape:F},backend:e}),Is(e,$);let A=D;return D=K({inputs:{x:D},attrs:{shape:F},backend:e}),Is(e,A),[D,w]}var YN={kernelName:ti,backendName:"webgl",kernelFunc:CG};var ed=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function TG(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:c}=o,[u,l,m,f]=n.shape,[d,g]=c??[l,m],h=[u,d,g,f],x=new ed(l,m,a,i,p,h);return e.runWebGLProgram(x,[n,s],"float32")}var ZN={kernelName:ei,backendName:"webgl",kernelFunc:TG};function wG(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;zr(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:c}=fI(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([c.length],"int32",c)]}var QN={kernelName:ri,backendName:"webgl",kernelFunc:wG};function IG(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],c=new Array(i-1),u=0;for(let g=0;g<i;g++)g!==s&&(c[u++]=a.shape[g]);let l=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let g=0;g<d.length;g++){m[s]=g;let h=Nr({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=K({inputs:{x:h},backend:e,attrs:{shape:c}});d[g]=x,l.push(h)}return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var JN={kernelName:oi,backendName:"webgl",kernelFunc:IG};var rd=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",c="sumValue",u=Math.floor(o/4)*4,l=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${l===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${c});
      }
    `}};function SG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],c=0,u=v.getAxesPermutation([c],i),l=n;u!=null&&(l=Pt({inputs:{x:n},backend:e,attrs:{perm:u}}),p.push(l),c=v.getInnerMostAxes(1,i)[0]);let m=v.segment_util.computeOutShape(l.shape,c,a),f=y.sizeFromShape([l.shape[c]]),d=K({inputs:{x:l},backend:e,attrs:{shape:[-1,f]}});p.push(d);let g=Xn(n.dtype),h=(I,N,$,D,F)=>{let A=I.shape[0],O=I.shape[1],L=v.segment_util.segOpComputeOptimalWindowSize(O,F),B={windowSize:L,inSize:O,batchSize:A,numSegments:F},M=new rd(B,N),G=e.compileAndRun(M,[I,$],D);if(p.push(G),G.shape[1]===F)return G;let V=mx({backend:e,attrs:{start:0,stop:F,step:1,dtype:"float32"}}),W=fx({inputs:{x:V},backend:e,attrs:{reps:[O/L]}});return p.push(V),p.push(W),h(G,N,W,D,F)},x=h(d,"unsortedSegmentSum",s,g,a),b=K({inputs:{x},backend:e,attrs:{shape:m}}),w=b;if(u!=null){p.push(b);let I=v.getUndoAxesPermutation(u);w=Pt({inputs:{x:w},backend:e,attrs:{perm:I}})}return p.forEach(I=>e.disposeIntermediateTensorInfo(I)),w}var t1={kernelName:ni,backendName:"webgl",kernelFunc:SG};var vG=[VI,UI,zI,WI,qI,KI,jI,XI,QI,JI,tS,eS,rS,oS,nS,sS,aS,iS,pS,cS,uS,mS,fS,dS,yS,CS,TS,RI,IS,vS,NS,kS,ES,$S,RS,DS,FS,AS,_S,LS,BS,MS,VS,GS,US,zS,WS,HS,qS,KS,jS,XS,YS,ZS,QS,tv,ev,rv,ov,sv,av,iv,pv,cv,uv,lv,mv,fv,$I,dv,SS,hv,gv,xv,DI,yv,bv,Cv,Tv,wv,Iv,Sv,vv,Nv,kv,$v,Rv,Dv,Fv,Av,_v,Pv,Bv,Mv,Vv,Gv,Uv,Kv,_I,jv,Xv,Yv,Zv,hS,Qv,eN,rN,oN,nN,FI,sN,aN,iN,pN,gS,zv,cN,uN,lN,PI,mN,fN,dN,hN,gN,xN,yN,bN,CN,TN,wN,IN,SN,vN,NN,kN,lS,qv,EN,$N,RN,DN,FN,AN,_N,ON,LN,BN,VN,GN,UN,zN,WN,HN,Hv,BI,qN,KN,jN,YN,ZN,MI,QN,JN,t1,Jv];for(let r of vG)Lc(r);var NG=ge.whereImpl,fc=class r extends Xr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Ko(this,Dr())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,_().get("IS_NODE")&&v.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return v.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return et(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}makeOutput(t,e,o){return Dr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){z([t],"where");let e=this.readSync(t.dataId);return NG(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};fc.nextDataId=0;ru("cpu",()=>new fc,1);var dx=pt("Elu",r=>r>=0?r:Math.exp(r)-1),e1={kernelName:"Elu",backendName:"cpu",kernelFunc:dx};function hx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;z([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=y.getTypedArrayFromDType("float32",a);for(let c=0;c<i.length;c++)p[c]=i[c]<0?s*i[c]:i[c];return e.makeTensorInfo(n.shape,"float32",p)}var r1={kernelName:fa,backendName:"cpu",kernelFunc:hx};var kG=bt((r,t)=>r<0?t*r:r);function gx(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;z([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=kG(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var o1={kernelName:Ea,backendName:"cpu",kernelFunc:gx};var xx=pt(En,r=>Math.max(0,r)),n1={kernelName:En,backendName:"cpu",kernelFunc:xx};var yx=pt($n,r=>Math.min(Math.max(0,r),6)),s1={kernelName:$n,backendName:"cpu",kernelFunc:yx};function Ss(r,t,e,o,n){if(e==="linear")return ye({inputs:{x:t},backend:r});if(e==="relu")return xx({inputs:{x:t},backend:r});if(e==="elu")return dx({inputs:{x:t},backend:r});if(e==="relu6")return yx({inputs:{x:t},backend:r});if(e==="prelu")return gx({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return hx({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Vg({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function gt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),p=y.sizeFromShape(i);y.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let c=e.data.get(n.dataId);if(c.complexTensorInfos!=null){let u=c.complexTensorInfos.real,l=c.complexTensorInfos.imag;u.shape=i,l.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var a1={kernelName:_a,backendName:"cpu",kernelFunc:gt};function bx(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;z([n,s],"matMul");let p=n.shape.length,c=s.shape.length,u=a?n.shape[p-2]:n.shape[p-1],l=i?s.shape[c-1]:s.shape[c-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[c-2]:s.shape[c-1],d=n.shape.slice(0,-2),g=s.shape.slice(0,-2),h=y.sizeFromShape(d),x=y.sizeFromShape(g),w=Fr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(u===l,()=>`Error in matMul: inner shapes (${u}) and (${l}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let I=a?[h,u,m]:[h,m,u],N=i?[x,f,l]:[x,l,f],$=gt({inputs:{x:n},backend:e,attrs:{shape:I}}),D=gt({inputs:{x:s},backend:e,attrs:{shape:N}}),F=a?$.shape[1]:$.shape[2],A=a?$.shape[2]:$.shape[1],O=i?D.shape[1]:D.shape[2],L=Math.max(h,x),B=e.data.get($.dataId).values,M=e.data.get(D.dataId).values,G=y.computeStrides($.shape),V=y.computeStrides(D.shape),[W,H,U]=a?[G[0],1,G[1]]:[G[0],G[1],1],[q,j,X]=i?[1,V[1],V[0]]:[V[1],1,V[0]],Q=A*O,Y=et([L,A,O],$.dtype),tt=Y.values,Z=e.blockSize;for(let rt=0;rt<L;rt++)for(let at=0;at<A;at+=Z)for(let ct=0;ct<O;ct+=Z)for(let ut=0;ut<F;ut+=Z){let yt=Math.min(at+Z,A),Tt=Math.min(ct+Z,O),Ft=Math.min(ut+Z,F);for(let Lt=at;Lt<yt;Lt++)for(let zt=ct;zt<Tt;zt++){let qt=0;for(let Ot=ut;Ot<Ft;Ot++){let Zt=Math.min(rt,h-1)*W,te=Math.min(rt,x-1)*X,Kr=B[Zt+Lt*H+Ot*U],le=M[Ot*q+zt*j+te];qt+=Kr*le}tt[rt*Q+(Lt*O+zt)]+=qt}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(D),e.makeTensorInfo(w,Y.dtype,Y.values)}var i1={kernelName:Ps,backendName:"cpu",kernelFunc:bx};function EG(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:c,activation:u,leakyreluAlpha:l}=o,m,f,d,g=[];m=bx({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:c},backend:e}),a&&(f=Wr({inputs:{a:m,b:a},backend:e}),g.push(m),m=f),u&&(d=Ss(e,m,u,i,l),g.push(m),m=d);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var p1={kernelName:Gn,backendName:"cpu",kernelFunc:EG};var $G=pt(Yo,r=>Math.acos(r)),c1={kernelName:Yo,backendName:"cpu",kernelFunc:$G};var RG=pt(Zo,r=>Math.acosh(r)),u1={kernelName:Zo,backendName:"cpu",kernelFunc:RG};function DG(r){let{inputs:t,backend:e}=r,o=t;z(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=et(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let c=0;c<a.length;c++)a[c]+=p[c]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var l1={kernelName:Ds,backendName:"cpu",kernelFunc:DG};function FG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"all");let i=y.parseAxisParam(s,n.shape),p=i,c=v.getAxesPermutation(p,n.shape.length),u=n;c!=null&&(u=Ut({inputs:{x:n},backend:e,attrs:{perm:c}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("all",p,u.shape.length);let[l,m]=v.computeOutAndReduceShapes(u.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let I=0;I<f;++I){let N=g[b+I];w=w&&N}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(l,u.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var m1={kernelName:"All",backendName:"cpu",kernelFunc:FG};function AG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"any");let i=y.parseAxisParam(s,n.shape),p=i,c=v.getAxesPermutation(p,n.shape.length),u=n;c!=null&&(u=Ut({inputs:{x:n},backend:e,attrs:{perm:c}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("any",p,u.shape.length);let[l,m]=v.computeOutAndReduceShapes(u.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let I=0;I<f;++I){let N=g[b+I];w=w||N}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(l,u.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var f1={kernelName:"Any",backendName:"cpu",kernelFunc:AG};function _G(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;z(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,c=[];i!=null&&(p=Ut({inputs:{x:n},backend:e,attrs:{perm:i}}),c.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[u,l]=v.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),g=e.data.get(p.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],w=0;for(let I=0;I<d;++I){let N=g[x+I];N>b&&(b=N,w=I)}f[h]=w}return c.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var d1={kernelName:Fs,backendName:"cpu",kernelFunc:_G};function OG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;z(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,c=[];i!=null&&(p=Ut({inputs:{x:n},backend:e,attrs:{perm:i}}),c.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[u,l]=v.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),g=e.data.get(p.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],w=0;for(let I=0;I<d;++I){let N=g[x+I];N<b&&(b=N,w=I)}f[h]=w}return c.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var h1={kernelName:As,backendName:"cpu",kernelFunc:OG};var PG=pt(Qo,r=>Math.asin(r)),g1={kernelName:Qo,backendName:"cpu",kernelFunc:PG};var LG=pt(Jo,r=>Math.asinh(r)),x1={kernelName:Jo,backendName:"cpu",kernelFunc:LG};var BG=pt(tn,r=>Math.atan(r)),y1={kernelName:tn,backendName:"cpu",kernelFunc:BG};var MG=bt((r,t)=>Math.atan2(r,t)),VG=St(rn,MG),b1={kernelName:rn,backendName:"cpu",kernelFunc:VG};var GG=pt(en,r=>Math.atanh(r)),C1={kernelName:en,backendName:"cpu",kernelFunc:GG};function hp(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,c=n.dilationWidth,u=n.effectiveFilterHeight,l=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=et(n.outShape,e),h=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let I=0;I<n.batchSize;++I){let N=I*x,$=I*o[0];for(let D=0;D<n.inChannels;++D)for(let F=0;F<n.outHeight;++F){let A=F*a-m,O=Math.max(0,A),L=Math.min(n.inHeight,u+A),B=N+F*b;for(let M=0;M<n.outWidth;++M){let G=M*i-f,V=Math.max(0,G),W=Math.min(n.inWidth,l+G),H=d,U=0,q=0;for(let X=O;X<L;X+=p){let Q=$+X*o[1];for(let Y=V;Y<W;Y+=c){let tt=Q+Y*o[2],Z=r[tt+D];s==="max"&&Z>H?H=Z:s==="avg"&&(U+=Z,q++)}if(isNaN(H))break}let j=B+M*w+D;h[j]=s==="avg"?U/q:H}}}return g}function od(r,t,e,o,n=!1,s=!1){let a=et(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,c=o.dilationHeight,u=o.dilationWidth,l=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,g=et(t,e,r);for(let h=0;h<o.batchSize;++h)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let w=b*i-f,I=w;for(;I<0;)I+=c;let N=Math.min(o.inHeight,l+w);for(let $=0;$<o.outWidth;++$){let D=$*p-d,F=D;for(;F<0;)F+=u;let A=Math.min(o.inWidth,m+D),O=Number.NEGATIVE_INFINITY,L=-1;for(let B=I;B<N;B+=c){let M=B-w;for(let G=F;G<A;G+=u){let V=G-D,W=g.get(h,B,G,x);W>O&&(O=W,n?L=s?((h*o.inHeight+B)*o.inWidth+G)*o.inChannels+x:(B*o.inWidth+G)*o.inChannels+x:L=M*m+V)}}a.set(L,h,b,$,x)}}return a}function nd(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,c=n.dilationDepth,u=n.dilationHeight,l=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,g=n.padInfo.front,h=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=et(n.outShape,e),I=w.values,N=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],D=n.outShape[3]*n.outShape[4],F=n.outShape[4];for(let A=0;A<n.batchSize;++A){let O=A*N,L=A*o[0];for(let B=0;B<n.inChannels;++B)for(let M=0;M<n.outDepth;++M){let G=M*a-g,V=G;for(;V<0;)V+=c;let W=Math.min(n.inDepth,m+G),H=O+M*$;for(let U=0;U<n.outHeight;++U){let q=U*i-h,j=q;for(;j<0;)j+=u;let X=Math.min(n.inHeight,f+q),Q=H+U*D;for(let Y=0;Y<n.outWidth;++Y){let tt=Y*p-x,Z=tt;for(;Z<0;)Z+=l;let rt=Math.min(n.inWidth,d+tt),at=Q+Y*F,ct=b,ut=0,yt=0;for(let Ft=V;Ft<W;Ft+=c){let Lt=L+Ft*o[1];for(let zt=j;zt<X;zt+=u){let qt=Lt+zt*o[2];for(let Ot=Z;Ot<rt;Ot+=l){let Zt=qt+Ot*o[3],te=r[Zt+B];if(s==="max"&&te>ct?ct=te:s==="avg"&&(ut+=te,yt++),isNaN(ct))break}if(isNaN(ct))break}if(isNaN(ct))break}let Tt=at+B;I[Tt]=s==="avg"?ut/yt:ct}}}}return w}function T1(r,t){let e=et(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,c=t.effectiveFilterDepth,u=t.effectiveFilterHeight,l=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let h=0;h<t.inChannels;++h)for(let x=0;x<t.outDepth;++x){let b=x*o-m,w=b;for(;w<0;)w+=a;let I=Math.min(t.inDepth,c+b);for(let N=0;N<t.outHeight;++N){let $=N*n-f,D=$;for(;D<0;)D+=i;let F=Math.min(t.inHeight,u+$);for(let A=0;A<t.outWidth;++A){let O=A*s-d,L=O;for(;L<0;)L+=p;let B=Math.min(t.inWidth,l+O),M=Number.NEGATIVE_INFINITY,G=-1;for(let V=w;V<I;V+=a){let W=V-b;for(let H=D;H<F;H+=i){let U=H-$;for(let q=L;q<B;q+=p){let j=q-O,X=r.get(g,V,H,q,h);X>=M&&(M=X,G=W*u*l+U*u+j)}}}e.set(G,g,x,N,A,h)}}}return e}function UG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;z(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,c=1;y.assert(v.eitherStridesOrDilationsAreOne(a,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,a,c,i,p),l;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))l=ye({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=hp(m,n.shape,n.dtype,f,u,"avg");l=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return l}var w1={kernelName:_s,backendName:"cpu",kernelFunc:UG};function zG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:c}=o;z(n,"avgPool3d");let u=v.computePool3DInfo(n.shape,s,a,1,i,p,c),l=e.data.get(n.dataId).values,m=nd(l,n.shape,n.dtype,y.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var I1={kernelName:Os,backendName:"cpu",kernelFunc:zG};function WG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:c}=o;z([n,s],"avgPool3DGrad");let u=v.computePool3DInfo(s.shape,a,i,1,p,c),l=u.strideDepth,m=u.strideHeight,f=u.strideWidth,d=u.filterDepth,g=u.filterHeight,h=u.filterWidth,x=u.dilationDepth,b=u.dilationHeight,w=u.dilationWidth,I=u.effectiveFilterDepth,N=u.effectiveFilterHeight,$=u.effectiveFilterWidth,D=I-1-u.padInfo.front,F=$-1-u.padInfo.left,A=N-1-u.padInfo.top,O=et(s.shape,"float32"),L=1/(d*g*h),B=e.bufferSync(n);for(let M=0;M<u.batchSize;++M)for(let G=0;G<u.inChannels;++G)for(let V=0;V<u.inDepth;++V)for(let W=0;W<u.inHeight;++W)for(let H=0;H<u.inWidth;++H){let U=V-D,q=W-A,j=H-F,X=0;for(let Q=0;Q<I;Q+=x){let Y=(U+Q)/l;if(!(Y<0||Y>=u.outDepth||Math.floor(Y)!==Y))for(let tt=0;tt<N;tt+=b){let Z=(q+tt)/m;if(!(Z<0||Z>=u.outHeight||Math.floor(Z)!==Z))for(let rt=0;rt<$;rt+=w){let at=(j+rt)/f;if(at<0||at>=u.outWidth||Math.floor(at)!==at)continue;let ct=B.get(M,Y,Z,at,G);X+=ct}}}O.set(X*L,M,V,W,H,G)}return e.makeTensorInfo(O.shape,O.dtype,O.values)}var S1={kernelName:kc,backendName:"cpu",kernelFunc:WG};function HG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;z([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:c}=o,u=v.computePool2DInfo(a.shape,i,p,1,c),l=u.strideHeight,m=u.strideWidth,f=u.filterHeight,d=u.filterWidth,g=u.dilationHeight,h=u.dilationWidth,x=u.effectiveFilterHeight,b=u.effectiveFilterWidth,w=b-1-u.padInfo.left,I=x-1-u.padInfo.top,N=et(a.shape,"float32"),$=1/(f*d),D=e.data.get(n.dataId).values,F=et(n.shape,"float32",D);for(let A=0;A<u.batchSize;++A)for(let O=0;O<u.inChannels;++O)for(let L=0;L<u.inHeight;++L)for(let B=0;B<u.inWidth;++B){let M=L-I,G=B-w,V=0;for(let W=0;W<x;W+=g){let H=(M+W)/l;if(!(H<0||H>=u.outHeight||Math.floor(H)!==H))for(let U=0;U<b;U+=h){let q=(G+U)/m;if(q<0||q>=u.outWidth||Math.floor(q)!==q)continue;let j=F.get(A,H,q,O);V+=j}}N.set(V*$,A,L,B,O)}return e.makeTensorInfo(N.shape,N.dtype,N.values)}var v1={kernelName:Nc,backendName:"cpu",kernelFunc:HG};function qG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;y.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),z([n,i,p,s,a],"batchNorm");let{varianceEpsilon:c}=o;c==null&&(c=.001);let u=e.data.get(n.dataId).values,l=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),g=new Float32Array(u.length),h=d.length,x=f.length,b=m.length,w=l.length,I=0,N=0,$=0,D=0;for(let F=0;F<u.length;++F)g[F]=d[I++]+(u[F]-l[N++])*f[$++]/Math.sqrt(m[D++]+c),I>=h&&(I=0),N>=w&&(N=0),$>=x&&($=0),D>=b&&(D=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var N1={kernelName:pa,backendName:"cpu",kernelFunc:qG};function KG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;z([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),p=v.getReshaped(n.shape,s,i),c=v.getPermuted(p.length,s.length),u=v.getReshapedPermuted(n.shape,s,i),l=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(u,a,s.length),f=gt({inputs:{x:n},backend:e,attrs:{shape:p}}),d=Ut({inputs:{x:f},backend:e,attrs:{perm:c}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=lr({inputs:{x:g},backend:e,attrs:{begin:l,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var k1={kernelName:Ls,backendName:"cpu",kernelFunc:KG};function jG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,c=rp(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}var E1={kernelName:Bs,backendName:"cpu",kernelFunc:jG};function XG(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var $1={kernelName:Ms,backendName:"cpu",kernelFunc:XG};var YG=pt(nn,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),R1={kernelName:nn,backendName:"cpu",kernelFunc:YG};var ZG=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let c=0;c<i.length;c++){let u=i[c],l=p[c];o[c]=Math.hypot(u,l)}return e.makeOutput(o,t.shape,"float32")},D1={kernelName:Gs,backendName:"cpu",kernelFunc:ZG};function qr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var F1={kernelName:ma,backendName:"cpu",kernelFunc:qr};function zo(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(g=>g.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(g=>g.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(g=>y.sizeFromShape(g.shape)>0);if(p.length===1)return ye({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let g=p.map(I=>ir({inputs:{input:I},backend:e})),h=p.map(I=>qr({inputs:{input:I},backend:e})),x=zo({inputs:g,backend:e,attrs:{axis:s}}),b=zo({inputs:h,backend:e,attrs:{axis:s}}),w=ne({inputs:{real:x,imag:b},backend:e});return g.forEach(I=>e.disposeIntermediateTensorInfo(I)),h.forEach(I=>e.disposeIntermediateTensorInfo(I)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),w}let c=p.map(g=>{let x=[-1,y.sizeFromShape(g.shape.slice(s))];return gt({inputs:{x:g},backend:e,attrs:{shape:x}})}),u=c.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));i=v.computeOutShape(c.map(g=>g.shape),1);let l=c[0].shape[0]===1,m=fm(u,i,t[0].dtype,l),f=v.computeOutShape(p.map(g=>g.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var A1={kernelName:Us,backendName:"cpu",kernelFunc:zo};function Cx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:c,dimRoundingMode:u}=o;z([n,s],"conv2d");let l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,s.shape,a,c,i,u,!1,l),f=m.filterHeight,d=m.filterWidth,g=m.dilationHeight,h=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,w=m.dataFormat==="channelsLast",I=new Et(m.outShape,n.dtype),N=y.computeStrides(n.shape),$=y.computeStrides(s.shape),D=N[0],F=w?N[1]:N[2],A=w?N[2]:1,O=w?1:N[1],L=I.strides[0],B=w?I.strides[1]:I.strides[2],M=w?I.strides[2]:1,G=w?1:I.strides[1],V=e.data.get(n.dataId).values,W=e.data.get(s.dataId).values,H=I.values;for(let U=0;U<m.batchSize;++U){let q=U*D,j=U*L;for(let X=0;X<m.outHeight;++X){let Q=j+X*B,Y=X*m.strideHeight-b;for(let tt=0;tt<f;++tt){let Z=Y+tt*g;if(Z<0||Z>=m.inHeight)continue;let rt=tt*$[0],at=q+Z*F;for(let ct=0;ct<m.outWidth;++ct){let ut=Q+ct*M,yt=ct*m.strideWidth-x;for(let Tt=0;Tt<d;++Tt){let Ft=yt+Tt*h;if(Ft<0||Ft>=m.inWidth)continue;let Lt=rt+Tt*$[1],zt=at+Ft*A,qt=Lt;for(let Ot=0;Ot<m.inChannels;++Ot){let Zt=V[zt+Ot*O];for(let te=0;te<m.outChannels;++te)H[ut+te*G]+=Zt*W[qt+te];qt+=m.outChannels}}}}}}return e.makeTensorInfo(I.shape,I.dtype,H)}var _1={kernelName:zs,backendName:"cpu",kernelFunc:Cx};function QG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:c,filterShape:u}=o;z([n,s],"conv2dBackpropFilter");let l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,u,a,1,i,c,!1,l),{strideHeight:f,strideWidth:d,filterHeight:g,filterWidth:h}=m,x=m.dataFormat==="channelsLast",b=new Et(m.filterShape,"float32"),w=m.padInfo.left,I=m.padInfo.top,N=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,D=new Et(n.shape,n.dtype,N),F=new Et(s.shape,s.dtype,$);for(let A=0;A<g;++A){let O=Math.max(0,Math.ceil((I-A)/f)),L=Math.min(m.outHeight,(m.inHeight+I-A)/f);for(let B=0;B<h;++B){let M=Math.max(0,Math.ceil((w-B)/d)),G=Math.min(m.outWidth,(m.inWidth+w-B)/d);for(let V=0;V<m.inChannels;++V)for(let W=0;W<m.outChannels;++W){let H=0;for(let U=0;U<m.batchSize;++U)for(let q=O;q<L;++q){let j=A+q*f-I;for(let X=M;X<G;++X){let Q=B+X*d-w;x?H+=D.get(U,j,Q,V)*F.get(U,q,X,W):H+=D.get(U,V,j,Q)*F.get(U,W,q,X)}}b.set(H,A,B,V,W)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var O1={kernelName:Ws,backendName:"cpu",kernelFunc:QG};function JG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:c,dimRoundingMode:u}=o;z([n,s],"conv2dBackpropInput");let l=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=v.convertConv2DDataFormat(c),d=v.computeConv2DInfo(a,s.shape,i,1,p,u,!1,f),g=new Et(d.inShape,"float32"),h=g.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[w,I,N]=l,{batchSize:$,filterHeight:D,filterWidth:F,inChannels:A,inHeight:O,inWidth:L,outChannels:B,outHeight:M,outWidth:G,strideHeight:V,strideWidth:W}=d;f=d.dataFormat;let H=D-1-d.padInfo.top,U=F-1-d.padInfo.left,q=f==="channelsLast",j=g.strides[0],X=q?g.strides[1]:g.strides[2],Q=q?g.strides[2]:1,Y=q?1:g.strides[1],tt=m[0],Z=q?m[1]:m[2],rt=q?m[2]:1,at=q?1:m[1];for(let ct=0;ct<$;++ct)for(let ut=0;ut<A;++ut)for(let yt=0;yt<O;++yt){let Tt=yt-H,Ft=Math.max(0,Math.ceil(Tt/V)),Lt=Math.min(M,(D+Tt)/V);for(let zt=0;zt<L;++zt){let qt=zt-U,Ot=Math.max(0,Math.ceil(qt/W)),Zt=Math.min(G,(F+qt)/W),te=0;for(let le=Ft;le<Lt;++le){let mo=le*V-Tt;for(let ze=Ot;ze<Zt;++ze){let qo=ze*W-qt,gr=tt*ct+Z*le+rt*ze,jr=w*(D-1-mo)+I*(F-1-qo)+N*ut;for(let fo=0;fo<B;++fo){let ho=x[gr+at*fo],go=b[jr+fo];te+=ho*go}}}let Kr=j*ct+X*yt+Q*zt+Y*ut;h[Kr]=te}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var P1={kernelName:Hs,backendName:"cpu",kernelFunc:JG};function tU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;z([n,s],"conv3d");let c=v.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:u,filterHeight:l,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:g,padInfo:h}=c,x=h.front,b=h.left,w=h.top,I=new Et(c.outShape,n.dtype),N=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,D=I.values,F=y.computeStrides(n.shape),A=y.computeStrides(s.shape);for(let O=0;O<c.batchSize;++O){let L=O*F[0],B=O*I.strides[0];for(let M=0;M<c.outDepth;++M){let G=B+M*I.strides[1],V=M*c.strideDepth-x;for(let W=0;W<u;++W){let H=V+W*f;if(H<0||H>=c.inDepth)continue;let U=W*A[0],q=L+H*F[1];for(let j=0;j<c.outHeight;++j){let X=G+j*I.strides[2],Q=j*c.strideHeight-w;for(let Y=0;Y<l;++Y){let tt=Q+Y*d;if(tt<0||tt>=c.inHeight)continue;let Z=U+Y*A[1],rt=q+tt*F[2];for(let at=0;at<c.outWidth;++at){let ct=X+at*c.outChannels,ut=at*c.strideWidth-b;for(let yt=0;yt<m;++yt){let Tt=ut+yt*g;if(Tt<0||Tt>=c.inWidth)continue;let Ft=Z+yt*A[2],Lt=rt+Tt*c.inChannels,zt=Ft;for(let qt=0;qt<c.inChannels;++qt){let Ot=N[Lt+qt];for(let Zt=0;Zt<c.outChannels;++Zt)D[ct+Zt]+=Ot*$[zt+Zt];zt+=c.outChannels}}}}}}}}return e.makeTensorInfo(I.shape,I.dtype,I.values)}var L1={kernelName:qs,backendName:"cpu",kernelFunc:tU};function eU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;z([n,s],"conv3dBackpropFilterV2");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),l=v.computeConv3DInfo(n.shape,p,a,1,i),m=l.strideDepth,f=l.strideHeight,d=l.strideWidth,g=l.filterDepth,h=l.filterHeight,x=l.filterWidth,b=new Et(l.filterShape,"float32"),w=b.values,[I,N,$,D]=b.strides,F=e.data.get(s.dataId).values,[A,O,L,B]=u,M=e.data.get(n.dataId).values,[G,V,W,H]=c,U=l.padInfo.front,q=l.padInfo.left,j=l.padInfo.top;for(let X=0;X<g;++X){let Q=Math.max(0,Math.ceil((U-X)/m)),Y=Math.min(l.outDepth,(l.inDepth+U-X)/m),tt=X*I;for(let Z=0;Z<h;++Z){let rt=Math.max(0,Math.ceil((j-Z)/f)),at=Math.min(l.outHeight,(l.inHeight+j-Z)/f),ct=Z*N+tt;for(let ut=0;ut<x;++ut){let yt=Math.max(0,Math.ceil((q-ut)/d)),Tt=Math.min(l.outWidth,(l.inWidth+q-ut)/d),Ft=ut*$+ct;for(let Lt=0;Lt<l.inChannels;++Lt){let zt=Lt*D+Ft;for(let qt=0;qt<l.outChannels;++qt){let Ot=0;for(let Zt=0;Zt<l.batchSize;++Zt){let te=Zt*G,Kr=Zt*A;for(let le=Q;le<Y;++le){let ze=(X+le*m-U)*V+te,qo=le*O+Kr;for(let gr=rt;gr<at;++gr){let fo=(Z+gr*f-j)*W+ze,ho=gr*L+qo;for(let go=yt;go<Tt;++go){let Cd=(ut+go*d-q)*H+fo,Td=go*B+ho;Ot+=M[Cd+Lt]*F[Td+qt]}}}}w[zt+qt]=Ot}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var B1={kernelName:Ec,backendName:"cpu",kernelFunc:eU};function rU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;z([n],"conv3dBackpropInputV2");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),l=v.computeConv3DInfo(p,s.shape,i,1,a),m=new Et(l.inShape,"float32"),f=m.values,[d,g,h,x]=m.strides,b=e.data.get(n.dataId).values,[w,I,N,$]=c,D=e.data.get(s.dataId).values,[F,A,O,L]=u,{batchSize:B,filterDepth:M,filterHeight:G,filterWidth:V,inChannels:W,inDepth:H,inHeight:U,inWidth:q,outChannels:j,outDepth:X,outHeight:Q,outWidth:Y,strideDepth:tt,strideHeight:Z,strideWidth:rt}=l,at=M-1-l.padInfo.front,ct=G-1-l.padInfo.top,ut=V-1-l.padInfo.left;for(let yt=0;yt<B;++yt)for(let Tt=0;Tt<W;++Tt)for(let Ft=0;Ft<H;++Ft){let Lt=Ft-at,zt=Math.max(0,Math.ceil(Lt/tt)),qt=Math.min(X,(M+Lt)/tt);for(let Ot=0;Ot<U;++Ot){let Zt=Ot-ct,te=Math.max(0,Math.ceil(Zt/Z)),Kr=Math.min(Q,(G+Zt)/Z);for(let le=0;le<q;++le){let mo=le-ut,ze=Math.max(0,Math.ceil(mo/rt)),qo=Math.min(Y,(V+mo)/rt),gr=0;for(let jr=zt;jr<qt;++jr){let fo=jr*tt-Lt;for(let ho=te;ho<Kr;++ho){let go=ho*Z-Zt;for(let Cp=ze;Cp<qo;++Cp){let Cd=Cp*rt-mo,Td=w*yt+I*jr+N*ho+$*Cp,p$=F*(M-1-fo)+A*(G-1-go)+O*(V-1-Cd)+L*Tt;for(let Tc=0;Tc<j;++Tc){let c$=b[Td+Tc],u$=D[p$+Tc];gr+=c$*u$}}}}f[d*yt+g*Ft+h*Ot+x*le+Tt]=gr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var M1={kernelName:Ks,backendName:"cpu",kernelFunc:rU};var oU=pt("Cos",r=>Math.cos(r)),V1={kernelName:"Cos",backendName:"cpu",kernelFunc:oU};var nU=pt(sn,r=>Math.cosh(r)),G1={kernelName:sn,backendName:"cpu",kernelFunc:nU};function sU(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:c}=o,[u,l,m,f]=n.shape,d=s.shape[0],[g,h]=i,x=et([d,g,h,f],"float32"),b=e.data.get(s.dataId).values,w=e.data.get(a.dataId).values,I=e.data.get(n.dataId).values,N=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let D=0;D<d;D++){let F=D*4,A=b[F],O=b[F+1],L=b[F+2],B=b[F+3],M=w[D];if(M>=u)continue;let G=g>1?(L-A)*(l-1)/(g-1):0,V=h>1?(B-O)*(m-1)/(h-1):0;for(let W=0;W<g;W++){let H=g>1?A*(l-1)+W*G:.5*(A+L)*(l-1);if(H<0||H>l-1){for(let U=0;U<h;U++)for(let q=0;q<f;q++){let j=q+U*$[2]+W*$[1]+D*$[0];x.values[j]=c}continue}if(p==="bilinear"){let U=Math.floor(H),q=Math.ceil(H),j=H-U;for(let X=0;X<h;X++){let Q=h>1?O*(m-1)+X*V:.5*(O+B)*(m-1);if(Q<0||Q>m-1){for(let rt=0;rt<f;rt++){let at=rt+X*$[2]+W*$[1]+D*$[0];x.values[at]=c}continue}let Y=Math.floor(Q),tt=Math.ceil(Q),Z=Q-Y;for(let rt=0;rt<f;rt++){let at=rt+Y*N[2]+U*N[1]+M*N[0],ct=I[at];at=rt+tt*N[2]+U*N[1]+M*N[0];let ut=I[at];at=rt+Y*N[2]+q*N[1]+M*N[0];let yt=I[at];at=rt+tt*N[2]+q*N[1]+M*N[0];let Tt=I[at],Ft=ct+(ut-ct)*Z,Lt=yt+(Tt-yt)*Z;at=rt+X*$[2]+W*$[1]+D*$[0],x.values[at]=Ft+(Lt-Ft)*j}}}else for(let U=0;U<h;++U){let q=h>1?O*(m-1)+U*V:.5*(O+B)*(m-1);if(q<0||q>m-1){for(let Q=0;Q<f;Q++){let Y=Q+U*$[2]+W*$[1]+D*$[0];x.values[Y]=c}continue}let j=Math.round(q),X=Math.round(H);for(let Q=0;Q<f;Q++){let Y=Q+j*N[2]+X*N[1]+M*N[0],tt=Q+U*$[2]+W*$[1]+D*$[0];x.values[tt]=I[Y]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var U1={kernelName:Ys,backendName:"cpu",kernelFunc:sU};function aU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;z(n,"cumprod");let p=v.getAxesPermutation([s],n.shape.length),c=n;p!=null&&(c=Ut({inputs:{x:n},backend:e,attrs:{perm:p}}));let u=v.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let l=Qt(c.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(c.shape),l),f=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=g(x,b);if(b===0)m[w]=a?1:f[w];else{let I=g(x,b-1);m[w]=a?f[I]*m[I]:f[w]*m[I]}}let h=e.makeTensorInfo(c.shape,l,m);if(p!=null){let x=v.getUndoAxesPermutation(p),b=Ut({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(c),b}return h}var z1={kernelName:js,backendName:"cpu",kernelFunc:aU};function iU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;z(n,"cumsum");let p=v.getAxesPermutation([s],n.shape.length),c=n;p!=null&&(c=Ut({inputs:{x:n},backend:e,attrs:{perm:p}}));let u=v.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let l=Qt(c.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(c.shape),l),f=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=g(x,b);if(b===0)m[w]=a?0:f[w];else{let I=g(x,b-1);m[w]=a?f[I]+m[I]:f[w]+m[I]}}let h=e.makeTensorInfo(c.shape,l,m);if(p!=null){let x=v.getUndoAxesPermutation(p),b=Ut({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(c),b}return h}var W1={kernelName:Xs,backendName:"cpu",kernelFunc:iU};function pU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=rp(p,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let p=e.bufferSync(n),c=e.bufferSync(s),u=mm(p,c,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var H1={kernelName:Zs,backendName:"cpu",kernelFunc:pU};function cU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],c=n.shape[2],u=n.shape[3],l=p*s,m=c*s,f=u/(s*s),d=e.data.get(n.dataId).values,g=new Float32Array(i*l*m*f),h=0;for(let x=0;x<i;++x)for(let b=0;b<l;++b){let w=Math.floor(b/s),I=b%s;for(let N=0;N<m;++N){let $=Math.floor(N/s),D=N%s,F=(I*s+D)*f;for(let A=0;A<f;++A){let L=A+F+u*($+c*(w+p*x));g[h++]=d[L]}}}return e.makeTensorInfo([i,l,m,f],n.dtype,g)}var q1={kernelName:Qs,backendName:"cpu",kernelFunc:cU};function Tx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:c}=o;z([n,s],"depthwiseConv2DNative");let u=y.computeStrides(n.shape),l=y.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=v.computeConv2DInfo(n.shape,s.shape,a,m,i,c,!0),{filterHeight:d,filterWidth:g,dilationHeight:h,dilationWidth:x,padInfo:b}=f,w=b.left,I=b.top,N=f.outChannels/f.inChannels,$=new Et(f.outShape,n.dtype),D=e.data.get(n.dataId).values,F=e.data.get(s.dataId).values,A=$.values;for(let O=0;O<f.batchSize;++O){let L=O*u[0],B=O*$.strides[0];for(let M=0;M<f.outHeight;++M){let G=B+M*$.strides[1],V=M*f.strideHeight-I;for(let W=0;W<d;++W){let H=V+W*h;if(H<0||H>=f.inHeight)continue;let U=W*l[0],q=L+H*u[1];for(let j=0;j<f.outWidth;++j){let X=G+j*$.strides[2],Q=j*f.strideWidth-w;for(let Y=0;Y<g;++Y){let tt=Q+Y*x;if(tt<0||tt>=f.inWidth)continue;let Z=U+Y*l[1],rt=q+tt*f.inChannels,at=X,ct=Z;for(let ut=0;ut<f.inChannels;++ut){let yt=D[rt+ut];for(let Tt=0;Tt<N;++Tt)A[at+Tt]+=yt*F[ct+Tt];at+=N,ct+=N}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var K1={kernelName:Js,backendName:"cpu",kernelFunc:Tx};function uU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:c,filterShape:u}=o;z([n,s],"depthwiseConv2dNativeBackpropFilter");let l=v.computeConv2DInfo(n.shape,u,a,i,p,c,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:g}=l,h=new Et(l.filterShape,"float32"),x=l.padInfo.left,b=l.padInfo.top,w=l.outChannels/l.inChannels,I=e.data.get(n.dataId).values,N=new Et(n.shape,n.dtype,I),$=e.data.get(s.dataId).values,D=new Et(s.shape,s.dtype,$);for(let F=0;F<d;++F){let A=Math.max(0,Math.ceil((b-F)/m)),O=Math.min(l.outHeight,(l.inHeight+b-F)/m);for(let L=0;L<g;++L){let B=Math.max(0,Math.ceil((x-L)/f)),M=Math.min(l.outWidth,(l.inWidth+x-L)/f);for(let G=0;G<l.outChannels;++G){let V=Math.trunc(G/w),W=G%w,H=0;for(let U=0;U<l.batchSize;++U)for(let q=A;q<O;++q){let j=F+q*m-b;for(let X=B;X<M;++X){let Q=L+X*f-x;H+=N.get(U,j,Q,V)*D.get(U,q,X,G)}}h.set(H,F,L,V,W)}}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var j1={kernelName:ta,backendName:"cpu",kernelFunc:uU};function lU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:c,inputShape:u}=o;z([n,s],"depthwiseConv2DNativeBackpropInput");let l=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=v.computeConv2DInfo(u,s.shape,a,i,p,c,!0),d=new Et(f.inShape,"float32"),g=d.values,[h,x,b]=d.strides,w=e.data.get(n.dataId).values,[I,N,$]=l,D=e.data.get(s.dataId).values,[F,A,O]=m,{batchSize:L,filterHeight:B,filterWidth:M,inChannels:G,inHeight:V,inWidth:W,outChannels:H,outHeight:U,outWidth:q,strideHeight:j,strideWidth:X}=f,Q=B-1-f.padInfo.top,Y=M-1-f.padInfo.left,tt=H/G;for(let Z=0;Z<L;++Z)for(let rt=0;rt<G;++rt)for(let at=0;at<V;++at){let ct=at-Q,ut=Math.max(0,Math.ceil(ct/j)),yt=Math.min(U,(B+ct)/j);for(let Tt=0;Tt<W;++Tt){let Ft=Tt-Y,Lt=Math.max(0,Math.ceil(Ft/X)),zt=Math.min(q,(M+Ft)/X),qt=0;for(let Ot=ut;Ot<yt;++Ot){let Zt=Ot*j-ct;for(let te=Lt;te<zt;++te){let Kr=te*X-Ft,le=I*Z+N*Ot+$*te,mo=F*(B-1-Zt)+A*(M-1-Kr)+O*rt;for(let ze=0;ze<tt;++ze){let qo=rt*tt+ze,gr=w[le+qo],jr=D[mo+ze];qt+=gr*jr}}}g[h*Z+x*at+b*Tt+rt]=qt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var X1={kernelName:ea,backendName:"cpu",kernelFunc:lU};function mU(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=et([n,n],o.dtype),i=a.values;for(let c=0;c<s.length;c++)i[c*n+c]=s[c];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var Y1={kernelName:ra,backendName:"cpu",kernelFunc:mU};var Z1={kernelName:oa,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,c=p.data.get(o.dataId).values,u=o.shape.length,l=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:g,inChannels:h,outHeight:x,outWidth:b,padInfo:w,strideHeight:I,strideWidth:N,filterHeight:$,filterWidth:D,dilationHeight:F,dilationWidth:A,outShape:O}=v.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),L=y.sizeFromShape(O),B=O.length,M=y.getArrayFromDType(o.dtype,L);for(let V=0;V<f;++V)for(let W=0;W<x;++W){let H=W*I-w.top;for(let U=0;U<b;++U){let q=U*N-w.left;for(let j=0;j<h;++j){let X=Number.MIN_SAFE_INTEGER;for(let Y=0;Y<$;++Y){let tt=H+Y*F;if(tt>=0&&tt<d)for(let Z=0;Z<D;++Z){let rt=q+Z*A;if(rt>=0&&rt<g){let at=y.locToIndex([V,tt,rt,j],u,y.computeStrides(o.shape)),ct=y.locToIndex([Y,Z,j],m,y.computeStrides(n.shape)),ut=c[at]+l[ct];ut>X&&(X=ut)}}}let Q=y.locToIndex([V,W,U,j],B,y.computeStrides(O));M[Q]=X}}}return{dataId:p.write(y.toTypedArray(M,o.dtype),O,o.dtype),shape:O,dtype:o.dtype}}};var Q1={kernelName:Ad,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,c=t,u=y.toNestedArray(o.shape,c.data.get(o.dataId).values),l=y.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:w,strideWidth:I,filterHeight:N,filterWidth:$,dilationHeight:D,dilationWidth:F,outShape:A}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===A.length,()=>`Error in ${Ad}, dy must have the same rank as output ${A.length}, but got ${s.rank}`);let O=y.toNestedArray(A,c.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let M=0;M<m;++M)for(let G=0;G<h;++G){let V=G*w-b.top;for(let W=0;W<x;++W){let H=W*I-b.left;for(let U=0;U<g;++U){let q=Number.MIN_SAFE_INTEGER,j=0,X=0;for(let Q=0;Q<N;++Q){let Y=V+Q*D;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=H+tt*F;if(Z>=0&&Z<d){let rt=u[M][Y][Z][U]+l[Q][tt][U];rt>q&&(q=rt,j=Q,X=tt)}}}L[j][X][U]+=O[M][G][W][U]}}}return{dataId:c.write(y.toTypedArray(L,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var J1={kernelName:Fd,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,c=t,u=y.toNestedArray(o.shape,c.data.get(o.dataId).values),l=y.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:w,strideWidth:I,filterHeight:N,filterWidth:$,dilationHeight:D,dilationWidth:F,outShape:A}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===A.length,()=>`Error in ${Fd}, dy must have the same rank as output ${A.length}, but got ${s.rank}`);let O=y.toNestedArray(A,c.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let M=0;M<m;++M)for(let G=0;G<h;++G){let V=G*w-b.top;for(let W=0;W<x;++W){let H=W*I-b.left;for(let U=0;U<g;++U){let q=Number.MIN_SAFE_INTEGER,j=V<0?0:V,X=H<0?0:H;for(let Q=0;Q<N;++Q){let Y=V+Q*D;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=H+tt*F;if(Z>=0&&Z<d){let rt=u[M][Y][Z][U]+l[Q][tt][U];rt>q&&(q=rt,j=Y,X=Z)}}}L[M][j][X][U]+=O[M][G][W][U]}}}return{dataId:c.write(y.toTypedArray(L,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function lo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"sum");let i;n.dtype==="bool"?i=pr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=ye({inputs:{x:n},backend:e});let p=i.shape.length,c=y.parseAxisParam(s,i.shape),u=v.getAxesPermutation(c,p),l=c,m=i;u!=null&&(m=Ut({inputs:{x:i},backend:e,attrs:{perm:u}}),l=v.getInnerMostAxes(l.length,p)),v.assertAxesAreInnerMostDims("sum",l,m.shape.length);let[f,d]=v.computeOutAndReduceShapes(m.shape,l),g=v.upcastType(m.dtype,"int32"),h=tp(e,f,g),x=y.sizeFromShape(d),b=e.data.get(h.dataId).values,w=e.data.get(m.dataId).values;for(let I=0;I<b.length;++I){let N=I*x,$=0;for(let D=0;D<x;++D)$+=w[N+D];b[I]=$}if(a){let I=v.expandShapeToKeepDim(h.shape,c),N=h;h=gt({inputs:{x:h},backend:e,attrs:{shape:I}}),e.disposeIntermediateTensorInfo(N)}return e.disposeIntermediateTensorInfo(i),u!=null&&e.disposeIntermediateTensorInfo(m),h}var tk={kernelName:"Sum",backendName:"cpu",kernelFunc:lo};function fU(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,p,s);let{path:c,steps:u}=v.getEinsumComputePath(i,p),l=u.length,m=null,f=a.length,d=[];for(let g=0;g<l;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,p[h]),w;v.isIdentityPermutation(x)?w=s[h]:(w=Ut({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let N=0;N<b.length;++N)I.splice(b[N],0,1);y.arraysEqual(w.shape,I)||(w=gt({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=gs({inputs:{a:w,b:m},backend:e}),d.push(m))}g<l-1&&(c[g]>=0&&(m=lo({inputs:{x:m},backend:e,attrs:{axis:c[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var ek={kernelName:na,backendName:"cpu",kernelFunc:fU};function dU(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;z([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let c=a[p];c>=1?s[p]=i[p]:s[p]=i[p]*(c+1)}return e.makeTensorInfo(n.shape,"float32",s)}var rk={kernelName:$c,backendName:"cpu",kernelFunc:dU};var hU=v.ERF_P,gU=v.ERF_A1,xU=v.ERF_A2,yU=v.ERF_A3,bU=v.ERF_A4,CU=v.ERF_A5,TU=pt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+hU*e);return t*(1-((((CU*o+bU)*o+yU)*o+xU)*o+gU)*o*Math.exp(-e*e))}),ok={kernelName:"Erf",backendName:"cpu",kernelFunc:TU};function gp(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),gt({inputs:{x:n},backend:e,attrs:{shape:i}})}var nk={kernelName:sa,backendName:"cpu",kernelFunc:gp};var wU=bt((r,t)=>r/t),dc=St(an,wU),hc={kernelName:an,backendName:"cpu",kernelFunc:dc};function sd(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,c=[n,s],u=y.sizeFromShape(c),l=y.getTypedArrayFromDType("float32",u),m=y.getTypedArrayFromDType("float32",u);for(let h=0;h<n;h++){let x=lr({inputs:{x:i},backend:e,attrs:{begin:[h,0],size:[1,s]}}),b=lr({inputs:{x:p},backend:e,attrs:{begin:[h,0],size:[1,s]}}),w=ne({inputs:{real:x,imag:b},backend:e}),{real:I,imag:N}=IU(w,t,e),$=v.mergeRealAndImagArrays(I,N);for(let D=0;D<s;D++){let F=v.getComplexWithIndex($,D);l[h*s+D]=F.real,m[h*s+D]=F.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(w)}let f=e.makeTensorInfo(c,"float32",l),d=e.makeTensorInfo(c,"float32",m),g=ne({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}function IU(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(SU(o)){let i=wx(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let c=e.makeTensorInfo(p,"float32",i.real),u=e.makeTensorInfo(p,"float32",i.imag),l=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=ye({inputs:{x:l},backend:e}),f=hc.kernelFunc({inputs:{a:c,b:l},backend:e}),d=hc.kernelFunc({inputs:{a:u,b:m},backend:e}),g=e.data.get(f.dataId).values,h=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:g,imag:h}}return i}else{let i=v.mergeRealAndImagArrays(s,a),p=vU(i,o,t);return v.splitRealAndImagArrays(p)}}function SU(r){return(r&r-1)===0}function wx(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=v.mergeRealAndImagArrays(r,t),a=e/2,i=v.complexWithEvenIndex(s),p=i.real,c=i.imag,u=[p.length],l=n.makeTensorInfo(u,"float32",p),m=n.makeTensorInfo(u,"float32",c),f=ne({inputs:{real:l,imag:m},backend:n}),d=v.complexWithOddIndex(s),g=d.real,h=d.imag,x=[g.length],b=n.makeTensorInfo(x,"float32",g),w=n.makeTensorInfo(x,"float32",h),I=ne({inputs:{real:b,imag:w},backend:n}),N=wx(p,c,a,o,n),$=N.real,D=N.imag,F=[$.length],A=n.makeTensorInfo(F,"float32",$),O=n.makeTensorInfo(F,"float32",D),L=ne({inputs:{real:A,imag:O},backend:n}),B=wx(g,h,a,o,n),M=B.real,G=B.imag,V=[M.length],W=n.makeTensorInfo(V,"float32",M),H=n.makeTensorInfo(V,"float32",G),U=ne({inputs:{real:W,imag:H},backend:n}),q=v.exponents(e,o),j=[q.real.length],X=n.makeTensorInfo(j,"float32",q.real),Q=n.makeTensorInfo(j,"float32",q.imag),Y=ne({inputs:{real:X,imag:Q},backend:n}),tt=gs({inputs:{a:Y,b:U},backend:n}),Z=Wr({inputs:{a:L,b:tt},backend:n}),rt=nc({inputs:{a:L,b:tt},backend:n}),at=ir({inputs:{input:Z},backend:n}),ct=ir({inputs:{input:rt},backend:n}),ut=qr({inputs:{input:Z},backend:n}),yt=qr({inputs:{input:rt},backend:n}),Tt=zo({inputs:[at,ct],backend:n,attrs:{axis:0}}),Ft=zo({inputs:[ut,yt],backend:n,attrs:{axis:0}}),Lt=n.data.get(Tt.dataId).values,zt=n.data.get(Ft.dataId).values;return n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(I),n.disposeIntermediateTensorInfo(A),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(W),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(X),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(ut),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(yt),n.disposeIntermediateTensorInfo(Tt),n.disposeIntermediateTensorInfo(Ft),{real:Lt,imag:zt}}function vU(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=v.exponent(n*i,t,e),c=v.getComplexWithIndex(r,i);s+=c.real*p.real-c.imag*p.imag,a+=c.real*p.imag+c.imag*p.real}e&&(s/=t,a/=t),v.assignToTypedArray(o,s,a,n)}return o}function NU(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=gt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=sd(i,!1,e),c=gt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),c}var sk={kernelName:"FFT",backendName:"cpu",kernelFunc:NU};function gc(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return kU(i,n,a),t.makeTensorInfo(o,a,i)}var ak={kernelName:aa,backendName:"cpu",kernelFunc:gc};function kU(r,t,e){r.fill(t)}var ik={kernelName:ia,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,p,c]=o.shape,u=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*c;for(let d=0;d<i;d++){let g=d*(p*c);for(let h=0;h<p;h++){let x=h*c;for(let b=0;b<c;b++){let w=Math.round(p-h-1),I=f+g+x+b,N=u[I];if(w>=0&&w<p){let $=w*c,D=f+g+$+b;N=u[D]}s[I]=N}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var EU=bt((r,t)=>Math.floor(r/t)),$U=St(ln,EU,null,"int32"),pk={kernelName:ln,backendName:"cpu",kernelFunc:$U};function RU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:c,dataFormat:u,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=Cx({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:c,dataFormat:u,dilations:l,dimRoundingMode:m}});if(a){let h=g;if(u==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=gt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=Wr({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=Wr({inputs:{a:g,b:a},backend:e});e.disposeIntermediateTensorInfo(h)}if(f){let h=g;if(u==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=gt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=Ss(e,g,f,x,d),e.disposeIntermediateTensorInfo(x)}else g=Ss(e,g,f,i,d);e.disposeIntermediateTensorInfo(h)}return g}var ck={kernelName:Un,backendName:"cpu",kernelFunc:RU};function DU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:c,dataFormat:u,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=Tx({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:c,dataFormat:u,dilations:l,dimRoundingMode:m}});if(a){let h=g;g=Wr({inputs:{a:g,b:a},backend:e}),e.disposeIntermediateTensorInfo(h)}if(f){let h=g;g=Ss(e,g,f,i,d),e.disposeIntermediateTensorInfo(h)}return g}var uk={kernelName:zn,backendName:"cpu",kernelFunc:DU};function FU(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,c,u,l]=v.prepareAndValidate(o,n);if(c===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=dm(m,f,o.dtype,c,i,u,l,o.shape,s);return e.makeTensorInfo(p,o.dtype,d.values)}var lk={kernelName:ua,backendName:"cpu",kernelFunc:FU};function AU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;z([n,s],"gatherV2");let p=y.parseAxisParam(a,n.shape)[0],c=e.data.get(s.dataId).values,u=n.shape[p];for(let I=0;I<c.length;++I){let N=c[I];y.assert(N<=u-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${u-1}]`)}let l=i;i==null&&(l=0);let m=y.sizeFromShape(s.shape),f=v.segment_util.collectGatherOpShapeInfo(n,s,p,l),d=gt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=gt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),h=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),b=e.bufferSync(d),w=hm(b,x,h);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,w.dtype,w.values)}var mk={kernelName:ca,backendName:"cpu",kernelFunc:AU};function _U(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=gt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=sd(i,!0,e),c=gt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),c}var fk={kernelName:la,backendName:"cpu",kernelFunc:_U};var OU=pt(dn,r=>Number.isFinite(r)?1:0,"bool"),dk={kernelName:dn,backendName:"cpu",kernelFunc:OU};var PU=pt(hn,r=>Math.abs(r)===1/0?1:0,"bool"),hk={kernelName:hn,backendName:"cpu",kernelFunc:PU};var LU=pt(gn,r=>Number.isNaN(r)?1:0,"bool"),gk={kernelName:gn,backendName:"cpu",kernelFunc:LU};function BU(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=gm(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var xk={kernelName:da,backendName:"cpu",kernelFunc:BU};var MU=pt(bn,r=>Math.log1p(r)),yk={kernelName:bn,backendName:"cpu",kernelFunc:MU};var VU=bt((r,t)=>r&&t),GU=St(Cn,VU,null,"bool"),bk={kernelName:Cn,backendName:"cpu",kernelFunc:GU};var UU=pt(Tn,r=>r?0:1,"bool"),Ck={kernelName:Tn,backendName:"cpu",kernelFunc:UU};var zU=bt((r,t)=>r||t),WU=St(wn,zU,null,"bool"),Tk={kernelName:wn,backendName:"cpu",kernelFunc:WU};function HU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;z(n,"LRN");let c=n.shape[3],u=c-1,l=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(g){let h=g%c,x=g-h+Math.max(0,h-s),b=g-h+Math.min(h+s,u),w=0;for(;x<=b;x++){let I=l[x];w+=I*I}return w}for(let g=0;g<m;g++){let h=d(g),x=l[g]*Math.pow(a+i*h,-p);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var wk={kernelName:"LRN",backendName:"cpu",kernelFunc:HU};function qU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:c,beta:u}=o;z(a,"LRNGrad");let l=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,h=new Float32Array(l),x=l;for(let b=0;b<x;b++){let w=b%m,I=b-w+Math.max(0,w-i),N=b-w+Math.min(m,w+i+1),$=0;for(let D=I;D<N;D++)$+=Math.pow(d[D],2);$=c*$+p;for(let D=I;D<N;D++){let F=-2*c*u*d[D]*g[b]/$;b===D&&(F+=Math.pow($,-u)),F*=f[b],h[D]+=F}}return e.makeTensorInfo(a.shape,n.dtype,h)}var Ik={kernelName:Rc,backendName:"cpu",kernelFunc:qU};function Ix(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,c=p.length,u=y.parseAxisParam(s,p),l=u,m=v.getAxesPermutation(l,c),f=i.data.get(n.dataId).values;if(m!=null){let I=new Array(c);for(let N=0;N<I.length;N++)I[N]=p[m[N]];f=op(f,p,n.dtype,m,I),l=v.getInnerMostAxes(l.length,c),p=I}z(n,"max"),v.assertAxesAreInnerMostDims("max",l,c);let[d,g]=v.computeOutAndReduceShapes(p,l),h=y.sizeFromShape(g),x=xm(f,h,d,n.dtype),b=i.write(x,d,n.dtype),w=d;return a&&(w=v.expandShapeToKeepDim(d,u)),{dataId:b,shape:w,dtype:n.dtype}}var Sk={kernelName:"Max",backendName:"cpu",kernelFunc:Ix};function KU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;z(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,c=1;y.assert(v.eitherStridesOrDilationsAreOne(a,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,a,c,i,p),l;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))l=ye({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=hp(m,n.shape,n.dtype,f,u,"max");l=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return l}var vk={kernelName:ha,backendName:"cpu",kernelFunc:KU};function jU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:c}=o;z(n,"maxPool3d");let u=v.computePool3DInfo(n.shape,s,a,1,i,p,c),l=e.data.get(n.dataId).values,m=nd(l,n.shape,n.dtype,y.computeStrides(n.shape),u,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var Nk={kernelName:ga,backendName:"cpu",kernelFunc:jU};function XU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:c}=o;z([n,s],"maxPool3DGrad");let u=v.computePool3DInfo(s.shape,a,i,1,p,c),l=e.bufferSync(s),m=T1(l,u),f=u.strideDepth,d=u.strideHeight,g=u.strideWidth,h=u.dilationDepth,x=u.dilationHeight,b=u.dilationWidth,w=u.effectiveFilterDepth,I=u.effectiveFilterHeight,N=u.effectiveFilterWidth,$=w-1-u.padInfo.front,D=N-1-u.padInfo.left,F=I-1-u.padInfo.top,A=et(s.shape,"float32"),O=e.bufferSync(n);for(let L=0;L<u.batchSize;++L)for(let B=0;B<u.inChannels;++B)for(let M=0;M<u.inDepth;++M)for(let G=0;G<u.inHeight;++G)for(let V=0;V<u.inWidth;++V){let W=M-$,H=G-F,U=V-D,q=0;for(let j=0;j<w;j+=h){let X=(W+j)/f;if(!(X<0||X>=u.outDepth||Math.floor(X)!==X))for(let Q=0;Q<I;Q+=x){let Y=(H+Q)/d;if(!(Y<0||Y>=u.outHeight||Math.floor(Y)!==Y))for(let tt=0;tt<N;tt+=b){let Z=(U+tt)/g;if(Z<0||Z>=u.outWidth||Math.floor(Z)!==Z)continue;let rt=w*I*N-1-m.get(L,X,Y,Z,B),at=j*I*N+Q*N+tt,ct=rt===at?1:0;if(ct===0)continue;let ut=O.get(L,X,Y,Z,B);q+=ut*ct}}}A.set(q,L,M,G,V,B)}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var kk={kernelName:Fc,backendName:"cpu",kernelFunc:XU};function YU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;z([s,a],"maxPoolGrad");let{filterSize:p,strides:c,pad:u,dimRoundingMode:l}=o,m=v.computePool2DInfo(i.shape,p,c,1,u,l),f=e.data.get(i.dataId).values,d=et(m.outShape,i.dtype,od(f,i.shape,i.dtype,m).values),g=m.strideHeight,h=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,w=m.effectiveFilterHeight,I=m.effectiveFilterWidth,N=I-1-m.padInfo.left,$=w-1-m.padInfo.top,D=et(i.shape,"float32"),F=e.data.get(n.dataId).values,A=et(n.shape,"float32",F);for(let O=0;O<m.batchSize;++O)for(let L=0;L<m.inChannels;++L)for(let B=0;B<m.inHeight;++B)for(let M=0;M<m.inWidth;++M){let G=B-$,V=M-N,W=0;for(let H=0;H<w;H+=x){let U=(G+H)/g;if(!(U<0||U>=m.outHeight||Math.floor(U)!==U))for(let q=0;q<I;q+=b){let j=(V+q)/h;if(j<0||j>=m.outWidth||Math.floor(j)!==j)continue;let X=w*I-1-d.get(O,U,j,L),Q=H*I+q,Y=X===Q?1:0;if(Y===0)continue;let tt=A.get(O,U,j,L);W+=tt*Y}}D.set(W,O,B,M,L)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var Ek={kernelName:Dc,backendName:"cpu",kernelFunc:YU};function $k(r,t,e,o,n){let s=y.computeStrides(t),a=hp(r,t,e,s,n,"max"),i=od(r,t,e,n,!0,o);return[a.values,i.values]}var Rk={kernelName:xa,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;z(o,"MaxPoolWithArgmax");let c=p.data.get(o.dataId).values,u=v.computePool2DInfo(o.shape,n,s,[1,1],a),[l,m]=$k(c,o.shape,o.dtype,i,u),f=p.write(l,u.outShape,o.dtype),d=p.write(m,u.outShape,o.dtype);return[{dataId:f,shape:u.outShape,dtype:o.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};function ZU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),c=v.computeOutAndReduceShapes(n.shape,i)[1],u=y.sizeFromShape(c),l=[],m=e.makeTensorInfo([],"float32",new Float32Array([u]));l.push(m);let f=pr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});l.push(f);let d=dc({inputs:{a:f,b:m},backend:e});l.push(d);let g=lo({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),g}var Dk={kernelName:ya,backendName:"cpu",kernelFunc:ZU};function QU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"min");let i=y.parseAxisParam(s,n.shape),p=i,c=v.getAxesPermutation(p,n.shape.length),u=n;c!=null&&(u=Ut({inputs:{x:n},backend:e,attrs:{perm:c}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",p,u.shape.length);let[l,m]=v.computeOutAndReduceShapes(u.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let I=0;I<f;++I){let N=g[b+I];(Number.isNaN(N)||N<w)&&(w=N)}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(l,u.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var Fk={kernelName:"Min",backendName:"cpu",kernelFunc:QU};function JU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;z(n,"mirrorPad");let i=s.map((w,I)=>w[0]+n.shape[I]+w[1]),p=s.map(w=>w[0]),c=s.map((w,I)=>w[0]+n.shape[I]),u=a==="reflect"?0:1,l=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),g=i.length,h=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let I=y.indexToLoc(w,g,h);for(let $=0;$<g;$++)I[$]<p[$]?I[$]=p[$]*2-I[$]-u:I[$]>=c[$]&&(I[$]=(c[$]-1)*2-I[$]+u);I=I.map(($,D)=>$-p[D]);let N=y.locToIndex(I,m,f);x[w]=l[N]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var Ak={kernelName:ba,backendName:"cpu",kernelFunc:JU};var t4=bt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),e4=St("Mod",t4),_k={kernelName:"Mod",backendName:"cpu",kernelFunc:e4};var Pk=wc(Nh());function Sx(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=y.parseAxisParam([i],n.shape),c=Ix({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),u=v.expandShapeToKeepDim(c.shape,p),l=gt({inputs:{x:c},backend:e,attrs:{shape:u}}),m=nc({inputs:{a:n,b:l},backend:e}),f=vg({inputs:{x:m},backend:e}),d=lo({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=dc({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var Ok={kernelName:Wa,backendName:"cpu",kernelFunc:Sx};function r4(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;z(n,"multinomial");let p=i?n:Sx({inputs:{logits:n},backend:e,attrs:{dim:-1}}),c=p.shape[0],u=p.shape[1],l=e.data.get(p.dataId).values,m=[c,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<c;++d){let g=d*u,h=new Float32Array(u-1);h[0]=l[g];for(let w=1;w<h.length;++w)h[w]=h[w-1]+l[g+w];let x=Pk.alea(a.toString()),b=d*s;for(let w=0;w<s;++w){let I=x();f[b+w]=h.length;for(let N=0;N<h.length;N++)if(I<h[N]){f[b+w]=N;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var Lk={kernelName:Ca,backendName:"cpu",kernelFunc:r4};var o4=ge.nonMaxSuppressionV3Impl;function n4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;z(n,"NonMaxSuppression");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:l}=o4(c,u,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var Bk={kernelName:Ta,backendName:"cpu",kernelFunc:n4};var s4=ge.nonMaxSuppressionV4Impl;function a4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:c}=o;z(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=s4(u,l,a,i,p,c);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Mk={kernelName:wa,backendName:"cpu",kernelFunc:a4};var i4=ge.nonMaxSuppressionV5Impl;function p4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:c}=o;z(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,m=a,f=i,d=p,g=c,{selectedIndices:h,selectedScores:x}=i4(u,l,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Vk={kernelName:Ia,backendName:"cpu",kernelFunc:p4};function c4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;z(n,"oneHot");let c=y.sizeFromShape(n.shape),u=new Float32Array(c*a);u.fill(p);let l=e.data.get(n.dataId).values;for(let m=0;m<c;++m)l[m]>=0&&l[m]<a&&(u[m*a+l[m]]=i);return e.makeTensorInfo([...n.shape,a],s,u)}var Gk={kernelName:va,backendName:"cpu",kernelFunc:c4};function xc(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=ir({inputs:{input:o},backend:e}),s=xc({inputs:{x:n},backend:e}),a=qr({inputs:{input:o},backend:e}),i=xc({inputs:{x:a},backend:e}),p=ne({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return gc({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var Uk={kernelName:si,backendName:"cpu",kernelFunc:xc};function zk(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=ir({inputs:{input:o},backend:e}),s=zk({inputs:{x:n},backend:e}),a=qr({inputs:{input:o},backend:e}),i=xc({inputs:{x:a},backend:e}),p=ne({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return gc({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var Wk={kernelName:Sa,backendName:"cpu",kernelFunc:zk};function vx(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return gp({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(u=>{let l=gp({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(l),l}),c=zo({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var Hk={kernelName:Na,backendName:"cpu",kernelFunc:vx};function u4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;z(n,"pad");let i=s.map((b,w)=>b[0]+n.shape[w]+b[1]),p=s.map(b=>b[0]),c=e.data.get(n.dataId).values,u=y.sizeFromShape(n.shape),l=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,g=y.computeStrides(i),h=y.getTypedArrayFromDType(n.dtype,f);a!==0&&h.fill(a);for(let b=0;b<u;b++){let I=y.indexToLoc(b,l,m).map(($,D)=>$+p[D]),N=y.locToIndex(I,d,g);h[N]=c[b]}return{dataId:e.write(h,i,n.dtype),shape:i,dtype:n.dtype}}var ad={kernelName:ka,backendName:"cpu",kernelFunc:u4};var l4=bt((r,t)=>Math.pow(r,t)),m4=St("Pow",l4),qk={kernelName:"Pow",backendName:"cpu",kernelFunc:m4};function f4(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.data.get(x.dataId).values),c=n.map(x=>x.shape),u=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,[m,f,d]=ym(p,c,u,s.shape,s.dtype,l,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var Kk={kernelName:Ra,backendName:"cpu",kernelFunc:f4};function d4(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,m=i.map(h=>e.data.get(h.dataId).values),f=i.map(h=>h.shape),[d,g]=bm(c,n.shape,u,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,g)}var jk={kernelName:Da,backendName:"cpu",kernelFunc:d4};function h4(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=Cm(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var Xk={kernelName:Fa,backendName:"cpu",kernelFunc:h4};var g4=pt(kn,r=>1/r),Yk={kernelName:kn,backendName:"cpu",kernelFunc:g4};function x4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;z(n,"resizeBilinear");let p=y.computeStrides(n.shape),[c,u]=i,[l,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(y.sizeFromShape([l,c,u,d])),x=[s&&c>1?m-1:m,s&&u>1?f-1:f],b=[s&&c>1?c-1:c,s&&u>1?u-1:u],w=0,I=x[0]/b[0],N=x[1]/b[1];for(let $=0;$<l;$++)for(let D=0;D<c;D++){let F;a?F=I*(D+.5)-.5:F=I*D;let A=Math.max(0,Math.floor(F)),O=F-A,L=Math.min(m-1,Math.ceil(F)),B=$*p[0]+A*p[1],M=$*p[0]+L*p[1];for(let G=0;G<u;G++){let V;a?V=N*(G+.5)-.5:V=N*G;let W=Math.max(0,Math.floor(V)),H=V-W,U=Math.min(f-1,Math.ceil(V)),q=B+W*p[2],j=M+W*p[2],X=B+U*p[2],Q=M+U*p[2];for(let Y=0;Y<d;Y++){let tt=g[q+Y],Z=g[j+Y],rt=g[X+Y],at=g[Q+Y],ct=tt+(rt-tt)*H,ut=Z+(at-Z)*H,yt=ct+(ut-ct)*O;h[w++]=yt}}}return e.makeTensorInfo([l,c,u,d],"float32",h)}var Zk={kernelName:Pa,backendName:"cpu",kernelFunc:x4};function y4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;z([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[p,c,u,l]=n.shape,[,m,f]=s.shape,d=new Float32Array(p*c*u*l),g=[a&&m>1?c-1:c,a&&f>1?u-1:u],h=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=g[0]/h[0],b=g[1]/h[1],w=e.data.get(s.dataId).values,I=0;for(let N=0;N<p;N++){let $=N*i[0];for(let D=0;D<m;D++){let F=D*x,A=Math.floor(F),O=Math.min(Math.ceil(F),c-1),L=$+A*i[1],B=$+O*i[1],M=F-A,G=1-M;for(let V=0;V<f;V++){let W=V*b,H=Math.floor(W),U=Math.min(Math.ceil(W),u-1),q=W-H,j=1-q,X=L+H*i[2],Q=L+U*i[2],Y=B+H*i[2],tt=B+U*i[2],Z=G*j,rt=G*q,at=M*j,ct=M*q;for(let ut=0;ut<l;ut++){let yt=w[I++];d[X+ut]+=yt*Z,d[Q+ut]+=yt*rt,d[Y+ut]+=yt*at,d[tt+ut]+=yt*ct}}}}return e.makeTensorInfo([p,u,c,l],"float32",d)}var Qk={kernelName:_c,backendName:"cpu",kernelFunc:y4};function b4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;z(n,"resizeNearestNeighbor");let p=y.computeStrides(n.shape),[c,u]=i,[l,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(l*c*u*d),x=[s&&c>1?m-1:m,s&&u>1?f-1:f],b=[s&&c>1?c-1:c,s&&u>1?u-1:u],w=x[0]/b[0],I=x[1]/b[1],N=0;for(let $=0;$<l;$++){let D=$*p[0];for(let F=0;F<c;F++){let A=a?w*(F+.5):w*F,O=Math.min(m-1,s?Math.round(A):Math.floor(A));a&&(O=Math.max(0,O));let L=D+O*p[1];for(let B=0;B<u;B++){let M=a?I*(B+.5):I*B,G=Math.min(f-1,s?Math.round(M):Math.floor(M));a&&(G=Math.max(0,G));let V=L+G*p[2];for(let W=0;W<d;W++){let H=g[V+W];h[N++]=H}}}}return e.makeTensorInfo([l,c,u,d],n.dtype,h)}var Jk={kernelName:Oa,backendName:"cpu",kernelFunc:b4};function C4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;z([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),p=y.computeStrides(s.shape),[c,u,l,m]=n.shape,[,f,d]=s.shape,g=new Float32Array(c*u*l*m),h=e.data.get(s.dataId).values,x=[a&&f>1?u-1:u,a&&d>1?l-1:l],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],w=x[0]/b[0],I=x[1]/b[1],N=1/w,$=1/I,D=Math.ceil(N)*2+2,F=Math.ceil($)*2+2;for(let A=0;A<c;A++){let O=A*i[0];for(let L=0;L<u;L++){let B=O+L*i[1],M=Math.floor(L*N),G=Math.floor(M-D/2);for(let V=0;V<l;V++){let W=B+V*i[2],H=Math.floor(V*$),U=Math.floor(H-F/2);for(let q=0;q<m;q++){let j=0;for(let X=0;X<D;X++){let Q=X+G;if(Q<0||Q>=f)continue;let Y=O+Q*p[1],tt=Q*w,Z=Math.min(u-1,a?Math.round(tt):Math.floor(tt));if(L===Z)for(let rt=0;rt<F;rt++){let at=rt+U;if(at<0||at>=d)continue;let ct=Y+at*p[2],ut=at*I,yt=Math.min(l-1,a?Math.round(ut):Math.floor(ut));V===yt&&(j+=h[ct+q])}}g[W+q]=j}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var tE={kernelName:Ac,backendName:"cpu",kernelFunc:C4};function T4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;z(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return ye({inputs:{x:n},backend:e});let p=new Et(n.shape,n.dtype),c=e.bufferSync(n);for(let u=0;u<p.size;u++){let l=p.indexToLoc(u),m=l.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(c.get(...m),...l)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var eE={kernelName:La,backendName:"cpu",kernelFunc:T4};var rE={kernelName:ai,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[c,u,l,m]=o.shape,[f,d]=v.getImageCenter(a,u,l),g=255,h=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let I=0;I<c;I++){let N=I*l*u*m;for(let $=0;$<u;$++){let D=$*(l*m);for(let F=0;F<l;F++){let A=F*m;for(let O=0;O<m;O++){let L=[c,$,F,O],B=L[2],M=L[1],G=(B-f)*x-(M-d)*h,V=(B-f)*h+(M-d)*x;G=Math.round(G+f),V=Math.round(V+d);let W=s;if(typeof s!="number"&&(O===3?W=g:W=s[O]),G>=0&&G<l&&V>=0&&V<u){let U=V*(l*m),q=G*m,j=N+U+q+O;W=b[j]}let H=N+D+A+O;p[H]=W}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var w4=pt(Rn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),oE={kernelName:Rn,backendName:"cpu",kernelFunc:w4};function I4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:c,strides:u,outputSize:l}=v.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),g=io(f,d,a,l,c,p,i,u,0,m);return e.makeTensorInfo(a,g.dtype,g.values)}var nE={kernelName:Ba,backendName:"cpu",kernelFunc:I4};function S4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function v4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function sE(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),c=i*n;for(let u=0;u<n;++u)a[c+u]=s==="left"?S4(p,t[u+c]):v4(p,t[u+c])}return a}function N4(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,c=sE(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",c)}var aE={kernelName:Ma,backendName:"cpu",kernelFunc:N4};function k4(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;z([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=Qt(n.dtype,s.dtype),l=y.makeZerosTypedArray(y.sizeFromShape(n.shape),u),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let g=0;g<f;g++)i[d]===1?l[m++]=p[d]:l[m++]=c[d];return e.makeTensorInfo(n.shape,u,l)}var iE={kernelName:Va,backendName:"cpu",kernelFunc:k4};var E4=v.SELU_SCALEALPHA,$4=v.SELU_SCALE,R4=pt(Fn,r=>r>=0?$4*r:E4*(Math.exp(r)-1)),pE={kernelName:Fn,backendName:"cpu",kernelFunc:R4};var D4=pt(_n,r=>r<0?-1:r>0?1:0),cE={kernelName:_n,backendName:"cpu",kernelFunc:D4};var F4=pt("Sin",r=>Math.sin(r)),uE={kernelName:"Sin",backendName:"cpu",kernelFunc:F4};var A4=pt(An,r=>Math.sinh(r)),lE={kernelName:An,backendName:"cpu",kernelFunc:A4};var _4=11920928955078125e-23,mE=Math.log(_4)+2,O4=pt(Pn,r=>{let t=r>-mE,e=r<mE,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),fE={kernelName:Pn,backendName:"cpu",kernelFunc:O4};function P4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;z([n],"spaceToBatchND");let i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let $=1+s.length;$<n.shape.length;++$)p.push([0,0]);let c=ad.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),u=v.getReshaped(c.shape,s,i,!1),l=v.getPermuted(u.length,s.length,!1),m=v.getReshapedPermuted(c.shape,s,i,!1),g=gt({inputs:{x:c},backend:e,attrs:{shape:u}}),b=Ut({inputs:{x:g},backend:e,attrs:{perm:l}}),N=gt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(b),N}var dE={kernelName:Ua,backendName:"cpu",kernelFunc:P4};function L4(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values[0],[l,m,f,d,g]=Tm(i,o.shape,o.dtype,p,n.dtype,c,u);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var hE={kernelName:Ha,backendName:"cpu",kernelFunc:L4};function B4(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[c,u,l]=wm(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var gE={kernelName:qa,backendName:"cpu",kernelFunc:B4};function M4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[c,u]=np(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(u,o.dtype,c)}var xE={kernelName:Ka,backendName:"cpu",kernelFunc:M4};function V4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[c,u]=np(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(u,o.dtype,c)}var yE={kernelName:ja,backendName:"cpu",kernelFunc:V4};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:c,sliceSize:u,strides:l,outputSize:m}=v.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),g;switch(s.dtype){case"bool":{let h=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];g=io(d,h,i,m,u,c,p,l,x,f);break}case"float32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=io(d,h,i,m,u,c,p,l,x,f);break}case"int32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=io(d,h,i,m,u,c,p,l,x,f);break}case"string":{let h=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);g=io(d,h,i,m,u,c,p,l,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,g.dtype,g.values)}var bE={kernelName:Xa,backendName:"cpu",kernelFunc:G4};function U4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=v.prepareSplitSize(n,s,i),c=new Array(n.shape.length).fill(0),u=n.shape.slice();return p.map(l=>{let m=[...u];m[i]=l;let f=lr({inputs:{x:n},backend:e,attrs:{begin:c,size:m}});return c[i]+=l,f})}var CE={kernelName:za,backendName:"cpu",kernelFunc:U4};var TE={kernelName:Oc,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;z(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var z4=pt(Vn,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),wE={kernelName:Vn,backendName:"cpu",kernelFunc:z4};function W4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:c,ellipsisMask:u,newAxisMask:l,shrinkAxisMask:m}=o;z(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:w,strides:I}=ae.sliceInfo(n.shape,s,a,i,p,c,u,l,m),N;if(g)N=gt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=ae.computeOutShape(b,w,I),D=lr({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});N=gt({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(D)}else{let $=e.bufferSync(n),D=Im(f,$,I,b);N=e.makeTensorInfo(d,D.dtype,D.values)}return N}var IE={kernelName:Ya,backendName:"cpu",kernelFunc:W4};function H4(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:c}=o,{data:u,dataSplits:l}=t,m=e.data.get(u.dataId).values,f=e.data.get(l.dataId).values,[d,g]=Sm(m,f,n,s,a,i,p,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",g)]}var SE={kernelName:Za,backendName:"cpu",kernelFunc:H4};function q4(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[c,u,l]=vm(i,p,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",c),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var vE={kernelName:Qa,backendName:"cpu",kernelFunc:q4};function K4(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=Nm(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var NE={kernelName:Ja,backendName:"cpu",kernelFunc:K4};var j4=pt("Tan",r=>Math.tan(r)),kE={kernelName:"Tan",backendName:"cpu",kernelFunc:j4};var X4=pt(Mn,r=>Math.tanh(r)),EE={kernelName:Mn,backendName:"cpu",kernelFunc:X4};function Y4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;z(n,"tile");let a=km(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var $E={kernelName:To,backendName:"cpu",kernelFunc:Y4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;z(n,"topk");let i=e.data.get(n.dataId).values,[p,c]=Em(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(c.shape,c.dtype,c.values)]}var RE={kernelName:ti,backendName:"cpu",kernelFunc:Z4};function Q4(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:c}=e,[u,l,m,f]=n.shape,[d,g]=c??[l,m],h=[u,d,g,f],x=y.computeStrides(n.shape),b=x[0],w=x[1],I=x[2],N=y.computeStrides(h),$=N[0],D=N[1],F=N[2],A=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(h));A.fill(p);let O=o.data.get(n.dataId).values,L=o.data.get(s.dataId).values;for(let M=0;M<u;++M){let G=s.shape[0]===1?L:L.subarray(M*8,M*8+8);for(let V=0;V<d;++V)for(let W=0;W<g;++W)for(let H=0;H<f;++H){let U,q=G[6]*W+G[7]*V+1;if(q===0)continue;let j=(G[0]*W+G[1]*V+G[2])/q,X=(G[3]*W+G[4]*V+G[5])/q,Q=DE(j,m,i),Y=DE(X,l,i);switch(a){case"nearest":U=oz(O,l,m,b,w,I,M,Y,Q,H,p);break;case"bilinear":U=nz(O,l,m,b,w,I,M,Y,Q,H,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let tt=M*$+V*D+W*F+H;A[tt]=U}return o.makeTensorInfo(h,n.dtype,A)}return{dataId:o.write(A,h,n.dtype),shape:n.shape,dtype:n.dtype}}var FE={kernelName:ei,backendName:"cpu",kernelFunc:Q4};function DE(r,t,e){switch(e){case"reflect":return J4(r,t);case"wrap":return tz(r,t);case"nearest":return rz(r,t);default:return ez(r,t)}}function J4(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function tz(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function ez(r,t){return r}function rz(r,t){return y.clamp(0,r,t-1)}function yc(r,t,e,o,n,s,a,i,p,c,u){let l=a*o+i*n+p*s+c;return 0<=i&&i<t&&0<=p&&p<e?r[l]:u}function oz(r,t,e,o,n,s,a,i,p,c,u){let l=Math.round(i),m=Math.round(p);return yc(r,t,e,o,n,s,a,l,m,c,u)}function nz(r,t,e,o,n,s,a,i,p,c,u){let l=Math.floor(i),m=Math.floor(p),f=l+1,d=m+1,g=(d-p)*yc(r,t,e,o,n,s,a,l,m,c,u)+(p-m)*yc(r,t,e,o,n,s,a,l,d,c,u),h=(d-p)*yc(r,t,e,o,n,s,a,f,m,c,u)+(p-m)*yc(r,t,e,o,n,s,a,f,d,c,u);return(f-i)*g+(i-l)*h}function sz(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;z(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:c}=$m(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([c.length],"int32",c)]}var AE={kernelName:ri,backendName:"cpu",kernelFunc:sz};function az(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),c=0;for(let f=0;f<a;f++)f!==s&&(p[c++]=n.shape[f]);let u=new Array(a).fill(0),l=n.shape.slice();l[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){u[s]=f;let d=lr({inputs:{x:n},backend:e,attrs:{begin:u,size:l}});m[f]=gt({inputs:{x:d},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(d)}return m}var _E={kernelName:oi,backendName:"cpu",kernelFunc:az};function iz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;z(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,c=[],u=[],l=i-p,m=s;for(let d=0;d<l;++d){let g=gp({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=g,u.push(g)}for(let d=0;d<a;++d){let g=y.createScalarValue(d,"int32"),h=e.makeTensorInfo([],"int32",g),x=Ig({inputs:{a:h,b:m},backend:e}),b=pr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=gs({inputs:{a:b,b:n},backend:e}),I=lo({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});c.push(I),u.push(h),u.push(x),u.push(b),u.push(w),u.push(I)}let f=vx({inputs:c,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var OE={kernelName:ni,backendName:"cpu",kernelFunc:iz};var pz=[p1,HT,c1,u1,YT,l1,m1,f1,d1,h1,g1,x1,y1,b1,C1,w1,I1,S1,v1,i1,N1,k1,E1,$1,XT,ZT,R1,qT,D1,A1,_1,O1,P1,L1,B1,M1,V1,G1,U1,z1,W1,H1,q1,K1,j1,X1,Y1,Z1,Q1,J1,ek,e1,rk,QT,ok,JT,nk,tw,sk,ak,ik,ew,pk,ck,uk,lk,mk,rw,ow,KT,fk,F1,dk,hk,gk,r1,nw,sw,xk,aw,yk,bk,Ck,Tk,wk,Ik,Sk,iw,vk,Nk,kk,Ek,Rk,Dk,Fk,pw,Ak,_k,Lk,cw,uw,Bk,Mk,Vk,lw,Gk,Wk,Hk,ad,qk,o1,fw,Kk,jk,Xk,jT,hc,Yk,n1,s1,a1,Zk,Qk,Jk,tE,eE,rE,oE,xw,nE,aE,iE,pE,bw,cE,uE,lE,Cw,Ok,fE,dE,hE,gE,xE,yE,bE,CE,ww,TE,Iw,wE,IE,SE,vE,NE,Sw,tk,kE,EE,$E,RE,FE,mw,AE,_E,OE,Uk];for(let r of pz)Lc(r);var Nx={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},PE=1,bc=22050,Ex=256,uz=Math.floor(bc/Ex),lz=2,BE=bc*lz-Ex,ME=30,LE=Math.floor(ME/2),id=ME*Ex,mz=BE-id,kx=class{constructor(t){if(id%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${id}`);this.model=typeof t=="string"?Zl(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=ht(t,e,1),s=o.execute(n,[Nx.frames,Nx.onsets,Nx.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=wu([Me([Math.floor(id/2)],"float32"),me(t)]);return[Ke(Rh.frame(e,BE,mz,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,LE,0],[-1,t.shape[1]-2*LE,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==bc)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${bc}`);if(t.numberOfChannels!==PE)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${PE}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(uz/bc)),p=0;for(let c=0;c<s.shape[0];++c){o(c/s.shape[0]);let[u,l,m]=await this.evaluateSingleFrame(s,c),f=this.unwrapOutput(u),d=this.unwrapOutput(l),g=this.unwrapOutput(m),h=f.shape[0];if(!(p>=i)){if(h+p>=i){let x=i-p;f=f.slice([0,0],[x,-1]),d=d.slice([0,0],[x,-1]),g=g.slice([0,0],[x,-1])}p+=h,e(await f.array(),await d.array(),await g.array())}}o(1)}};var aW=wc(n$()),yd=21,bd=22050,a$=2,Cc=256,iW=Math.floor(bd/Cc),i$=iW*a$,pW=bd*a$-Cc,cW=Cc/bd*(i$-pW/Cc)+.0018,Vx=87,uW=3;var lW=88,Gre=lW*uW,s$=r=>12*(Math.log2(r)-Math.log2(440))+69;var Gx=r=>r*Cc/bd-cW*Math.floor(r/i$);function mW(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}function fW(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function dW(r){let[t,e,o]=r.reduce((a,i)=>{let[p,c,u]=i.reduce((l,m)=>[l[0]+m,l[1]+m*m,l[2]+1],[0,0,0]);return[a[0]+p,a[1]+c,a[2]+u]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function Ux(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function hW(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function gW(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function xW(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function yW(r){return r!==null}function bW(r,t,e,o){if(e){let n=s$(e)-yd;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=s$(o)-yd;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function CW(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),c=p.slice(i),u=p.slice(0,-i);if(c.length!==u.length)throw new Error(`nPlus length !== minusN length: ${c.length} !== ${u.length}`);return c.map((l,m)=>l.map((f,d)=>f-u[m][d]))}),n=hW(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=Ux(r),a=Ux(n);return n=n.map(i=>i.map(p=>s*p/a)),xW([r,n])}function TW(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,c=11){let u=o;if(u===null){let[b,w]=dW(r);u=b+w}let l=r.length;bW(t,r,a,i);let m=t;s&&(m=CW(t,r));let f=m.map(b=>b.map(()=>0));gW(m).forEach(([b,w])=>{f[b][w]=m[b][w]});let[d,g]=fW(f,e);d.reverse(),g.reverse();let h=r.map(b=>b.slice()),x=d.map((b,w)=>{let I=g[w];if(b>=l-1)return null;let N=b+1,$=0;for(;N<l-1&&$<c;)h[N][I]<u?$+=1:$=0,N+=1;if(N-=$,N-b<=n)return null;for(let F=b;F<N;++F)h[F][I]=0,I<Vx&&(h[F][I+1]=0),I>0&&(h[F][I-1]=0);let D=r.slice(b,N).reduce((F,A)=>F+A[I],0)/(N-b);return{startFrame:b,durationFrames:N-b,pitchMidi:I+yd,amplitude:D}}).filter(yW);if(p===!0)for(;Ux(h)>u;){let[b,w]=h.reduce((A,O,L)=>{let B=mW(O);return O[B]>h[A[0]][A[1]]?[L,B]:A},[0,0]);h[b][w]=0;let I=b+1,N=0;for(;I<l-1&&N<c;)h[I][w]<u?N+=1:N=0,h[I][w]=0,w<Vx&&(h[I][w+1]=0),w>0&&(h[I][w-1]=0),I+=1;let $=I-1-N;for(I=b-1,N=0;I>0&&N<c;)h[I][w]<u?N+=1:N=0,h[I][w]=0,w<Vx&&(h[I][w+1]=0),w>0&&(h[I][w-1]=0),I-=1;let D=I+1+N;if(D<0)throw new Error(`iStart is not positive! value: ${D}`);if($>=l)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${$}, ${l})`);let F=r.slice(D,$).reduce((A,O)=>A+O[w],0)/($-D);$-D<=n||x.push({startFrame:D,durationFrames:$-D,pitchMidi:w+yd,amplitude:F})}return x}var wW=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:Gx(t.startFrame),durationSeconds:Gx(t.startFrame+t.durationFrames)-Gx(t.startFrame)}));export{kx as BasicPitch,P2 as getBackend,wW as noteFramesToTime,TW as outputToNotesPoly,O2 as ready,_2 as setBackend};
