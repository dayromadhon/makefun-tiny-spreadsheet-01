import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Q=Array.isArray,Tn=v=>typeof v=='number',Ts=v=>typeof v=='string',Tb=v=>typeof v=='boolean';
const[VE,DE,NE,RE,AE,CE,ME]='#VALUE! #DIV/0! #NUM! #REF! #N/A #CIRC! #NAME?'.split(' ').map(c=>[c]);
const TH=v=>{if(Q(v))throw v};
const T=v=>Tn(v)?v:Tb(v)?v?1:0:v==null?0:Q(v)?v:(m=>m?+m[1]/(m[4]?100:1):VE)(/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%?)\s*$/.exec(v));
const S=v=>Ts(v)?v:v==null?'':Tb(v)?v?'TRUE':'FALSE':Q(v)?v:''+(+v.toPrecision(15));
const B=v=>Tb(v)?v:Tn(v)?!!v:v==null?!1:Q(v)?v:(l=>l=='true'?!0:l=='false'?!1:VE)(v.toLowerCase());
const R=v=>Tn(v)?0:Ts(v)?1:2;
const C=(a,b)=>{a=a==null?[0,'',!1][R(b)]:a;b=b==null?[0,'',!1][R(a)]:b;let x=R(a)-R(b);if(x)return x<0?-1:1;if(Ts(a))a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const P=s=>{let i=0;const k=()=>{while(s[i]==' ')i++};
const wd=()=>{let j=i;while(/[A-Za-z0-9$]/.test(s[i]||''))i++;return s.slice(j,i).toUpperCase()};
const pr=()=>{k();if(s[i]=='"'){let m=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(s[i]=='('){i++;let e=ex(0);k();s[i]==')'&&i++;return e}
let m=/^[\d.]+/.exec(s.slice(i));if(m){i+=m[0].length;return['n',+m[0]]}
let t=wd();k();
if(s[i]=='('){i++;let a=[];k();if(s[i]!=')')while(a.push(ex(0)),k(),s[i]==',')i++;k();s[i]==')'&&i++;return['c',t,a]}
m=/^\$?([A-Z])\$?(\d+)$/.exec(t);let r=m?['r',m[1].charCodeAt(0)-65,+m[2],1,1]:0;
if(r){k();if(s[i]==':'){i++;k();let m2=/^\$?([A-Z])\$?(\d+)$/.exec(wd());if(m2){let c2=m2[1].charCodeAt(0)-65,r2=+m2[2];return['R',Math.min(r[1],c2),Math.min(r[2],r2),Math.abs(r[1]-c2)+1,Math.abs(r[2]-r2)+1]}}return r}
return t=='TRUE'?['b',!0]:t=='FALSE'?['b',!1]:['N']};
const OP=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']];
const ex=l=>{if(l>4){k();if('+-'.includes(s[i]))return['u',s[i++],ex(5)];let e=pr();while(s[i]=='%'){i++;e=['p',e]}return e}let e=ex(l+1);for(;;){k();let o=OP[l].find(q=>s.startsWith(q,i));if(!o)return e;i+=o.length;e=['o',o,e,ex(l+1)]}};
return ex(0)};
for(const id of f.readdirSync(I).sort()){
const L=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');L.pop();const G={},H=[];
for(const l of L){let[r,c]=l.split('\t');
if(c[0]=='='){G[r]=P(c.slice(1));H.push(r)}else G[r]=c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:+c==c?+c:c}
const rf=(c,r)=>String.fromCharCode(65+c)+r;
const ed={};for(const r of H){let o=[];const w=n=>{let k=n[0];if(k=='r'){let r=rf(n[1],n[2]);Q(G[r])&&o.push(r)}else if(k=='R'){for(let a=n[2];a<n[2]+n[4];a++)for(let b=n[1];b<n[1]+n[3];b++){let r=rf(b,a);Q(G[r])&&o.push(r)}}else if(k=='c')n[2].forEach(w);else if(k=='o'){w(n[2]);w(n[3])}else if(k=='u'||k=='p')w(n[2]||n[1])};w(G[r]);ed[r]=o}
const Y={};
for(const v of H){let s={[v]:1},a=[v];while(a.length){let x=a.pop();if(ed[x].some(w=>w==v||!s[w]&&(s[w]=1,a.push(w),!1)))Y[v]=1}}
const M={};
const cv=(c,r)=>{let k=rf(c,r),g=G[k];return g==null?g:Q(g)?ec(k):g};
const ec=k=>{if(Y[k])return CE;if(M[k]!=null)return M[k];try{return M[k]=V(G[k])}catch(e){return M[k]=e}};
const TB=t=>t[0]=='r'||t[0]=='R'?t.slice(1):0;
const cs=n=>{let[a,b,w,h]=TB(n),o=[];for(let r=b;r<b+h;r++)for(let c=a;c<a+w;c++)o.push(cv(c,r));return o};
const LK=(v,l,t)=>{let k=-1;for(let i=0;i<l.length;i++){let u=l[i];if(u==null||Q(u)||R(u)!=R(v))continue;let c=C(u,v);if(!t){if(!c)return i}else{if(t>0?c>0:c<0)break;k=i}}return k};
const it=e=>{let v=T(V(e));TH(v);return Math.trunc(v)};
const RA=(a,f,c)=>{for(const x of a){if(x[0]=='r'||x[0]=='R'){for(const v of cs(x))f(v,1)}else{let w;try{w=V(x)}catch(e){if(c)continue;throw e}f(w,0)}}};
const VL=a=>{let v=V(a[0]);TH(v);return v??AE};
const NC='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';
const V=n=>{let k=n[0],x=n[1],y=n[2];if(k=='n'||k=='s'||k=='b')return x;if(k=='N')return ME;if(k=='r')return cv(x,y);if(k=='R')return VE;if(k=='p'){let v=T(V(x));TH(v);return v/100}if(k=='u'){if(x=='+')return V(y);let v=T(V(y));TH(v);return(-v||0)}if(k=='o'){let a=V(y);TH(a);let b=V(n[3]);TH(b);if(x=='&')return S(a)+S(b);if('+-*/^'.includes(x)){a=T(a);TH(a);b=T(b);TH(b);let r=x=='+'?a+b:x=='-'?a-b:x=='*'?a*b:x=='/'?b?a/b:DE:a==0&&b==0?NE:a==0&&b<0?DE:Math.pow(a,b);TH(r);if(r!==r)return NE;return isFinite(r)?r:NE}let c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[x]}
let f=x,a=y;
if(!a.length)return VE;let q=NC.indexOf(f);if(q+1){let l=f.length;if(a.length<+NC[q+l]||a.length>+NC[q+l+1])return VE}
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let s=0,n=0,mn=1/0,mx=-1/0;const u=v=>{s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx};RA(a,(v,r)=>{TH(v);let t=r?v:T(v);TH(t);if(Tn(t))u(t)});if(f=='SUM')return isFinite(s)?s:NE;if(f=='AVERAGE')return n?s/n:DE;return f=='MIN'?(n?mn:0):(n?mx:0)}
if(f=='COUNT'){let n=0;RA(a,(v,r)=>{if(Q(v))return;if(r){if(Tn(v))n++}else if(Tn(v)||Tb(v))n++;else if(Ts(v)&&!Q(T(v)))n++},1);return n}
if(f=='IF'){let c=B(V(a[0]));TH(c);return c?V(a[1]):a.length>2?V(a[2]):!1}
if(f=='CONCAT'){let o='';RA(a,v=>{let t=S(v);TH(t);o+=t});return o}
if(f=='LEFT'||f=='RIGHT'||f=='LEN'){let t=S(V(a[0]));TH(t);if(f=='LEN')return t.length;let n=a.length>1?it(a[1]):1;if(n<0)return VE;return f=='LEFT'?t.substring(0,n):t.substring(t.length-n)}
if(f=='DATE'){let g=a.map(it);for(const v of g)TH(v);let[y,m,d]=g;if(y<1900||y>9999)return NE;let u=Date.UTC(y,m-1,1),s=u/864e5+25569+d-1-(u<-2203891200000?1:0);return s<61||s>2958465||s!=s?NE:s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){let s=T(V(a[0]));TH(s);s=Math.floor(s);if(s<61||s>2958465)return NE;let g=new Date((s-25569)*864e5);return f=='YEAR'?g.getUTCFullYear():f=='MONTH'?g.getUTCMonth()+1:g.getUTCDate()}
if(f=='VLOOKUP'||f=='MATCH'){let v=VL(a);let b=TB(a[1]);if(!b)return VE;if(f=='MATCH'){let y=1;if(a.length>2)y=it(a[2]);y=Math.sign(y);let[,,w,h]=b;if(h>1&&w>1)return AE;let k=LK(v,cs(a[1]),y);return k<0?AE:k+1}let c=it(a[2]);let p=a.length>3?B(V(a[3])):!0;TH(p);if(c<1)return VE;let[c0,r0,w,h]=b;if(c>w)return RE;let k=LK(v,cs(['R',c0,r0,1,h]),p?1:0);return k<0?AE:cv(c0+c-1,r0+k)}
if(f=='INDEX'){let b=TB(a[0]);if(!b)return VE;let[c0,r0,w,h]=b,rw,cl;if(a.length==2){let x=it(a[1]);rw=1;cl=x;if(h!=1||w==1){rw=x;cl=1}}else{[rw,cl]=[a[1],a[2]].map(it)}if(rw<1||cl<1)return VE;if(rw>h||cl>w)return RE;return cv(c0+cl-1,r0+rw-1)}
return ME};
let out='';for(const r of H){let v=ec(r);out+=r+'\t'+(v==null?'0':Q(v)?v[0]:Tn(v)?''+v:Tb(v)?v?'TRUE':'FALSE':'"'+v+'"')+'\n'}
let d=O+'/'+id;f.mkdirSync(d,{recursive:!0});f.writeFileSync(d+'/values.txt',out)}
