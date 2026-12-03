const fs=require('fs');
const V='#VALUE!',D='#DIV/0!',F='#REF!',N='#NAME?',A='#N/A',U='#NUM!',G='#CIRC!';
const th=c=>{throw{e:c}},ie=v=>v&&v.e;
const B=-2209161600000;
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%)?\s*$/;
const TK=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let S='',at=0,tk,m,M;
const adv=()=>{if(at>=S.length)return tk=null;TK.lastIndex=at;if(!(m=TK.exec(S)))return tk=null;tk=m;at=TK.lastIndex};
const fin=x=>isFinite(x)?x:th(U);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const toNum=v=>typeof v==='string'?(m=NT.exec(v))===null?th(V):m[4]?+m[1]/100:+m[1]:+v;
const toText=v=>typeof v==='string'?v:v===null?'':ie(v)?th(v.e):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toBool=v=>typeof v==='string'?(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:th(V):!!v;
const nz=(v,w)=>v===null?(typeof w==='number'?0:typeof w==='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);return x!==y?x-y:x===1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):a-b||0};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x!==null&&!ie(x)&&rk(x)===rk(v)){const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}}return f};
const wh=v=>Math.trunc(v);
const cv=(c,r)=>{const x=M.get(r*32+c);if(x===undefined)return null;if(!x.t)return x.v;if(x.v===undefined){x.b&&th(G);x.b=1;try{x.v=(m=x.t())===null?0:m===undefined?th(V):m}catch(e){x.v=e}x.b=0}if(ie(x.v))throw x.v;return x.v};
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(cv(c,r))}catch(e){o.push(e)}}return o};
const nums=a=>{const o=[];for(const g of a){if(g.q){for(const v of cells(g.q)){if(ie(v))throw v;if(typeof v==='number')o.push(v)}}else o.push(toNum(g()))}return o};
const ok=(a,l,h)=>a.length<l||a.length>h;
const side=(a,l)=>{ok(a,1,2)&&th(V);const t=toText(a[0]());const n=a.length===2?wh(toNum(a[1]())):1;n<0&&th(V);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{ok(a,1,1)&&th(V);let n=Math.floor(toNum(a[0]()));(n<61||n>2958465)&&th(U);const g=new Date(B+n*864e5);return k?k===1?g.getUTCMonth()+1:g.getUTCDate():g.getUTCFullYear()};
const FN={
SUM:a=>fin(nums(a).reduce((s,v)=>s+v,0)),AVERAGE:a=>{const x=nums(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):th(D)},
MIN:a=>{const x=nums(a);return x.length?x.reduce((m,v)=>v<m?v:m):0},MAX:a=>{const x=nums(a);return x.length?x.reduce((m,v)=>v>m?v:m):0},
COUNT:a=>{let n=0;for(const g of a){if(g.q){for(const v of cells(g.q))if(typeof v==='number')n++}else{try{const v=g();n+=typeof v==='number'||typeof v==='boolean'?1:typeof v==='string'&&NT.test(v)?1:0}catch(e){}}}return n},
IF:a=>{ok(a,2,3)&&th(V);const c=toBool(a[0]());return c?a[1]():a.length===3?a[2]():false},
VLOOKUP:a=>{ok(a,3,4)&&th(V);const v=a[0]();v===null&&th(A);const q=a[1].q||th(V);const c=wh(toNum(a[2]()));const p=a.length===4?toBool(a[3]()):true;c<1&&th(V);c>q[2]-q[0]+1&&th(F);const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);k<0&&th(A);return cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{ok(a,2,3)&&th(V);const q=a[0].q||th(V);let r=wh(toNum(a[1]()));let c=1;if(a.length===3)c=wh(toNum(a[2]()));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}(r<1||c<1)&&th(V);(r>q[3]-q[1]+1||c>q[2]-q[0]+1)&&th(F);return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{ok(a,2,3)&&th(V);const v=a[0]();v===null&&th(A);const q=a[1].q||th(V);const t=a.length===3?Math.sign(wh(toNum(a[2]()))):1;q[1]!==q[3]&&q[0]!==q[2]&&th(A);const k=lk(v,cells(q),t);return k<0?th(A):k+1},
CONCAT:a=>{let s='';for(const g of a)for(const v of g.q?cells(g.q):[g()])s+=toText(v);return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{ok(a,1,1)&&th(V);return toText(a[0]()).length},
DATE:a=>{ok(a,3,3)&&th(V);const [y,m,d]=a.map(g=>wh(toNum(g())));(y<1900||y>9999)&&th(U);const g=new Date(0);g.setUTCFullYear(y,m-1,d);const s=(g-B)/864e5;(s!==s||s<61||s>2958465)&&th(U);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const isOp=v=>tk&&tk[7]===v;
const cl=s=>(s=s.replace(/\$/g,''),[s.charCodeAt(0)-64,+s.slice(1)]);
const OP=['=<><=>=','&','+-','*/','^'];
const ex=p=>{let a=p===4?un():ex(p+1);while(tk&&OP[p].includes(tk[7])){const o=tk[7],l=a;adv();const r=p===4?un():ex(p+1);a=()=>{const x=l(),y=r();if(o==='&')return toText(x)+toText(y);if('=<><=>='.includes(o)){const d=ord(x,y);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}const q=toNum(x),w=toNum(y);o==='/'&&w===0&&th(D);if(o==='^'&&q===0){w===0&&th(U);w<0&&th(D);return 0}const z=o==='+'?q+w:o==='-'?q-w:o==='*'?q*w:o==='/'?q/w:q**w;z!==z&&th(U);return fin(z)}}return a};
const pr=()=>{
const t=tk;adv();
if(t===null)throw 0;
if(t[1]!==undefined)return()=>+t[1];
if(t[2]!==undefined)return()=>t[2].slice(1,-1).replace(/""/g,'"');
if(t[4]!==undefined){
const s=t[4].split(':');const a=cl(s[0]),b=s[1]?cl(s[1]):a;
const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
const f=s[1]?()=>th(V):()=>cv(a[0],a[1]);f.q=q;return f}
if(t[6]!==undefined){
const w=t[6].toUpperCase();
if(isOp('(')){
adv();const g=[];
if(!isOp(')')){g.push(ex(0));while(isOp(',')){adv();g.push(ex(0))}}
if(!isOp(')'))throw 0;adv();return()=>{const f=FN[w];return f?f(g):th(N)}}
return()=>w==='TRUE'?true:w==='FALSE'?false:th(N)}
if(t[7]==='('){const e=ex(0);if(!isOp(')'))throw 0;adv();return e}
throw 0;
};
const un=()=>{
let a;
if(tk&&'+-'.includes(tk[7])){
const o=tk[7];adv();const b=un();
a=o==='+'?()=>b():()=>-toNum(b())||0}else a=pr();
while(tk&&tk[7]==='%'){adv();const p=a;a=()=>toNum(p())/100}
return a;
};
const constOf=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
const fmt=v=>ie(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
for(const id of fs.readdirSync('/input').sort()){
const txt=fs.readFileSync('/input/'+id+'/workbook.txt','utf8');M=new Map();
for(const ln of txt.split('\n'))if(ln){
const tb=ln.indexOf('\t'),ref=ln.slice(0,tb),ct=ln.slice(tb+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1);
const cell={c,r,ref,v:constOf(ct)};
if(ct[0]==='='){S=ct.slice(1);at=0;adv();cell.t=ex(0);if(tk!==null)throw 0;cell.v=undefined}
M.set(r*32+c,cell)}
let out='';
for(const cell of M.values())if(cell.t){let v;try{v=cv(cell.c,cell.r)}catch(e){v=e}out+=cell.ref+'\t'+fmt(v)+'\n'}
fs.mkdirSync('/output/'+id,{recursive:true});fs.writeFileSync('/output/'+id+'/values.txt',out)}
