import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),K=v=>v&&v.e,F=x=>isFinite(x)?x:th(NE);
const[VE,NE,NA,RE,DE,CE,ME]='#VALUE! #NUM! #N/A #REF! #DIV/0! #CIRC! #NAME?'.split(' ').map(E);
const th=e=>{throw e};
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v==='number'?v:v===null?0:K(v)?th(v):typeof v==='boolean'?+v:(m=>m===null?th(VE):m[2]?+m[1]/100:+m[1])(N.exec(v));
const t=v=>typeof v==='string'?v:v===null?'':K(v)?th(v):typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const b=v=>typeof v==='boolean'?v:K(v)?th(v):v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:th(VE))(v.toUpperCase());
const z=(a,c)=>a===null?(typeof c==='number'?0:typeof c==='string'?'':false):a;
const o=(a,c)=>{if(K(a))th(a);if(K(c))th(c);a=z(a,c);c=z(c,a);const x=typeof a,y=typeof c;if(x!==y)return x==='number'||x==='string'&&y==='boolean'?-1:1;if(x==='string'){const p=a.toLowerCase(),q=c.toLowerCase();return(p>q)-(p<q)}return(a>c)-(a<c)};
const X=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rf=s=>{const d=s.replaceAll('$','').split(':'),g=C(d[0]),h=C(d[1]||d[0]);return d.length===1?[1,g[0],g[1]]:[2,Math.min(g[0],h[0]),Math.min(g[1],h[1]),Math.max(g[0],h[0]),Math.max(g[1],h[1])]};
let Y=[];
function P(s){Y=[];const T=[];for(const m of s.matchAll(X)){const[,n1,n2,n3,n4,n5]=m;T.push(n1!==undefined?[0,+n1]:n2!==undefined?[0,n2.slice(1,-1)]:n3!==undefined?[1,rf(n3)]:n4!==undefined?[2,n4.toUpperCase()]:[3,n5])}let i=0;const q=v=>T[i]?.[0]===3&&T[i][1]===v;const LV=['=<><><=>=','&','+-','*/','^'];const ex=d=>{let a;if(d>4){if(q('-')||q('+'))a=[4,T[i++][1],ex(5)];else{a=pr();for(;q('%');i++)a=[5,a]}}else{a=ex(d+1);for(;T[i]?.[0]===3&&LV[d].includes(T[i][1]);)a=[T[i++][1],a,ex(d+1)]}return a};const pr=()=>{const z=T[i++];if(z[0]<2)return z[0]?(Y.push(z[1]),z[1]):z;if(z[0]===2){if(q('(')){i++;const A=[];while(!q(')')){A.push(ex(0));if(q(','))i++;else break}i++;return[6,z[1],A]}return[3,z[1]]}if(z[1]==='('){const g=ex(0);i++;return g}};return ex(0)}
const ck=(a,b,c)=>{if(a.length<b||a.length>c)throw VE};
function H(W){const A=[];for(const line of W.split('\n'))if(line){const q=line.split('\t'),m=/^[A-Z][1-9]\d{0,2}/.exec(q[0]),g=C(m[0]);const f=q[1][0]==='=';A[g[1]*32+g[0]]=[g[0],g[1],f,f?P(q[1].slice(1)):null,f?undefined:Q(q[1]),Y,0,q[0]]}
const s=A.filter(x=>x[2]);
const suc=(x,k)=>{for(const z of x[5])if(z[0]===1){const y=A[z[2]*32+z[1]];if(y?.[2])k.push(y)}else for(const y of s)if(y[0]>=z[1]&&y[0]<=z[3]&&y[1]>=z[2]&&y[1]<=z[4])k.push(y)};
for(const x of s){const e=new Set([x]),k=[];suc(x,k);while(k.length){const w=k.pop();if(w===x){x[6]=1;break}if(!e.has(w)){e.add(w);suc(w,k)}}}
const v=(c,r)=>{const x=A[r*32+c];if(!x||!x[2])return x?x[4]:null;if(x[6])return CE;if(x[4]===undefined){try{x[4]=G(x[3])??0}catch(e){x[4]=e}}return x[4]};
const r=z=>z[0]===2?z:z[0]===1?[2,z[1],z[2],z[1],z[2]]:null;
const j=q=>{const a=[];for(let e=q[2];e<=q[4];e++)for(let d=q[1];d<=q[3];d++)a.push(v(d,e));return a};
const U=a=>{const o=[];for(const z of a){const q=r(z);if(q)for(const e of j(q)){if(K(e))th(e);typeof e==='number'&&o.push(e)}else o.push(n(G(z)))}return o};
const T=(e,l,a)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||typeof x!==typeof e)continue;const d=o(x,e);if(!a){if(!d)return k}else if((a>0)===(d<=0))f=k;else break}return f};
const gi=a=>Math.trunc(n(G(a)));
const sm=a=>{const x=U(a);let s=0;for(const e of x)s+=e;return[x,s]};
function sd(a,l){ck(a,1,2);const e=t(G(a[0]));const z=a[1]?gi(a[1]):1;if(z<0)throw VE;return l?e.slice(0,z):z===0?'':e.slice(-z)}
function pd(a,k){ck(a,1,1);let e=Math.floor(n(G(a[0])));if(e<61||e>2958465)throw NE;const d=new Date((e-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const h={__proto__:null,
SUM:a=>F(sm(a)[1]),
AVERAGE:a=>{const x=sm(a);if(!x[0].length)throw DE;return F(x[1]/x[0].length)},
MIN:a=>{const x=U(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=U(a);return x.length?Math.max(...x):0},
COUNT:a=>{let s=0;for(const z of a){const q=r(z);if(q){for(const e of j(q))typeof e==='number'&&s++;continue}const e=G(z);if(e!==null&&!K(e)&&(typeof e!=='string'||N.test(e)))s++}return s},
IF:a=>{ck(a,2,3);const c=b(G(a[0]));return c?G(a[1]):a[2]?G(a[2]):false},
VLOOKUP:a=>{ck(a,3,4);const e=G(a[0]);if(K(e))return e;if(e===null)throw NA;const q=r(a[1])||th(VE);const c=gi(a[2]);const p=a[3]?b(G(a[3])):true;if(c<1)throw VE;if(c>q[3]-q[1]+1)throw RE;const k=T(e,j([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw NA;return v(q[1]+c-1,q[2]+k)},
INDEX:a=>{ck(a,2,3);const q=r(a[0])||th(VE);let e=gi(a[1]),d=1;if(a[2])d=gi(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){d=e;e=1}if(e<1||d<1)throw VE;if(e>q[4]-q[2]+1||d>q[3]-q[1]+1)throw RE;return v(q[1]+d-1,q[2]+e-1)},
MATCH:a=>{ck(a,2,3);const e=G(a[0]);if(K(e))return e;if(e===null)throw NA;const q=r(a[1])||th(VE);let d=1;if(a[2]){d=gi(a[2]);d=Math.sign(d)}if(q[2]!==q[4]&&q[1]!==q[3])throw NA;const k=T(e,j(q),d);if(k<0)throw NA;return k+1},
CONCAT:a=>{let s='';for(const z of a){const q=r(z);for(const e of q?j(q):[G(z)])s+=t(e)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{ck(a,1,1);return t(G(a[0])).length},
DATE:a=>{ck(a,3,3);const[Y,M,D2]=a.map(gi);if(Y<1900||Y>9999)throw NE;const g=new Date(0);g.setUTCFullYear(Y,M-1,D2);const s=g/864e5+25569;return s>=61&&s<=2958465?s:th(NE)},
YEAR:a=>pd(a,0),
MONTH:a=>pd(a,1),
DAY:a=>pd(a,2)};
function G(z){switch(z[0]){case 0:return z[1];case 1:return v(z[1],z[2]);case 2:return VE;case 3:return z[1]==='TRUE'?true:z[1]==='FALSE'?false:ME;case 4:return z[1]==='+'?G(z[2]):-n(G(z[2]))||0;case 5:return n(G(z[1]))/100;case 6:return h[z[1]]?h[z[1]](z[2]):ME;default:return w(z[0],G(z[1]),G(z[2]))}}
function w(k,a,c){if(k==='&')return t(a)+t(c);if('<=>'.includes(k[0])){const d=o(a,c);return{'=':!d,'<>':!!d,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[k]}const x=n(a),y=n(c);if(k==='/')return y===0?th(DE):F(x/y);if(k==='^'){if(!x){if(!y)throw NE;if(y<0)throw DE}return F(x**y)}return F(k==='+'?x+y:k==='-'?x-y:x*y)}
return{v,s}}
function Q(s){if(s[0]==="'")return s.slice(1);if(s==='TRUE'||s==='FALSE')return s==='TRUE';if(/^-?\d+(\.\d+)?$/.test(s))return+s;return s}
function Z(e){if(K(e))return e.e;if(typeof e==='boolean')return e?'TRUE':'FALSE';if(typeof e==='string')return JSON.stringify(e);return e===null?'0':''+e}
for(const id of fs.readdirSync(I)){const W=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');const t=H(W),o=[];for(const x of t.s)o.push(x[7]+'\t'+Z(t.v(x[0],x[1])));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o.join('\n')+(o.length?'\n':''))}
