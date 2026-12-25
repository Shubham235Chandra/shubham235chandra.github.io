import{Color as o1}from"three";const x=Math.PI*2;let G=11;const d=()=>(G=G*16807%2147483647,G/2147483647),V=()=>(d()+d()+d()+d()-2)/1.15,I=r=>{const t=new o1(r);return[t.
r,t.g,t.b]},_=(r,t)=>[r[0]*t,r[1]*t,r[2]*t],Z=(r,t,o)=>r.map((n,a)=>n+(t[a]-n)*o),$=(r,t,o)=>{const n=Math.sin(r*127.1+t*311.7+o*74.7)*43758.5453;return n-Math.floor(n)},
X=(r,t,o)=>{const n=Math.floor(r),a=Math.floor(t),s=Math.floor(o),c=M=>M*M*(3-2*M),f=c(r-n),u=c(t-a),e=c(o-s),h=(M,p,F)=>M+(p-M)*F,l=(M,p,F)=>$(n+M,a+p,s+F);return h(h(h(
l(0,0,0),l(1,0,0),f),h(l(0,1,0),l(1,1,0),f),u),h(h(l(0,0,1),l(1,0,1),f),h(l(0,1,1),l(1,1,1),f),u),e)},O=I("#BFD4FF"),H=I("#FFFFFF"),K=I("#FF6A3D"),U=I("#4FA3FF"),v=I("#FF\
C24A"),r1=I("#3BE8A0"),N=I("#FF3B2F");function t1(r,t){const o={p:new Float32Array(r*4),c:new Float32Array(r*4),m:new Float32Array(r*4),a:new Float32Array(t*3),b:new Float32Array(
t*3),l:new Float32Array(t*4),k:0,e:0};return o.dot=(n,a,s,c,f,u=.03,e=0,h=0,l=0)=>{if(o.k>=r)return;const M=o.k++;o.p.set([n,a,s,c],M*4),o.c.set([f[0],f[1],f[2],1],M*4),o.
m.set([u,e,h,l],M*4)},o.link=(n,a,s,c=1)=>{if(o.e>=t)return;const f=o.e++;o.a.set(n,f*3),o.b.set(a,f*3),o.l.set([s[0],s[1],s[2],c],f*4)},o.ball=(n,a,s,c,f=.05,u=.03)=>{for(let e=0;e<
s;e++){const h=1-2*(e+.5)/s,l=e*2.399963,M=Math.sqrt(1-h*h),p=a*(.55+.45*Math.cbrt(d()));o.dot(n[0]+M*Math.cos(l)*p,n[1]+h*p,n[2]+M*Math.sin(l)*p,f*(.6+d()*.8),c,u)}},o.curve=
(n,a,s,c,f,u)=>{let e=n;for(let h=1;h<=c;h++){const l=h/c,M=Math.sin(Math.PI*l),p=[0,1,2].map(F=>n[F]+(a[F]-n[F])*l+s[F]*M);o.link(e,p,f,u),e=p}},o.at=n=>[o.p[n*4],o.p[n*
4+1],o.p[n*4+2]],o.weave=(n,a,s,c,f=1)=>{let u=0;for(let e=0;e<n.length&&u<s;e++){let h=0;const l=o.at(n[e]);for(let M=e+1;M<n.length&&h<3&&u<s;M++){const p=o.at(n[M]),F=Math.
hypot(l[0]-p[0],l[1]-p[1],l[2]-p[2]);F<a&&F>a*.15&&(o.link(l,p,typeof c=="function"?c(l):c,f),h++,u++)}}},o.done=()=>{for(let n=o.k;n<r;n++){const a=n*31%Math.max(1,o.k);
for(const[s,c]of[["p",4],["c",4],["m",4]])for(let f=0;f<c;f++)o[s][n*c+f]=o[s][a*c+f];o.p[n*4+3]=0}for(let n=o.e;n<t;n++){const a=o.e?n*17%o.e:0;for(let s=0;s<3;s++)o.a[n*
3+s]=o.a[a*3+s],o.b[n*3+s]=o.a[a*3+s];o.l.set([0,0,0,0],n*4)}return o},o}function n1(){const r=d();if(r<.1){const L=d()*2-1,Y=d()*x,P=Math.sqrt(1-L*L),T=.5+.5*Math.sin(L*
34);return{p:[P*Math.cos(Y)*1.25*(.94+.06*T),L*.72*(.95+.05*T)-1.75,P*Math.sin(Y)*.98*(.94+.06*T)-1.85],g:T,z:"c"}}if(r<.135){const L=d(),Y=d()*x,P=.36-L*.13;return{p:[Math.
cos(Y)*P,-1.55-L*1.75,Math.sin(Y)*P-.75-L*.35],g:.5,z:"s"}}const t=d()*2-1,o=d()*x,n=Math.sqrt(1-t*t);let a=n*Math.cos(o),s=t,c=n*Math.sin(o);const f=X(a*2.1+9,s*2.1,c*2.1)*
2.4,u=X(a*2.3,s*2.3+5,c*2.3)*2.4,e=X(a*3.3+f,s*3.3+u,c*3.3+f),h=Math.abs(e-.5)*2,l=Math.min(1,h*2.6),M=.9+.1*l;let p=a*1.78*M,F=s*1.86*M,j=c*2.72*M;F<-.35&&(F=-.35+(F+.35)*
(c>.55?.42:.66)),s<-.1&&c>-.45&&c<.62&&(p*=1.12,F-=.22*Math.sin((c+.45)/1.07*Math.PI)),F+=.12-.1*c*c;const C=p<0?-1:1,D=Math.exp(-((p/.32)**2));return F-=D*.3*(s>0?1:0),p+=
C*.09,{p:[p,F+.35,j],g:l,z:c>.35?"f":c>-.35?"m":"b"}}function a1(r,t,o){const n=t1(r,t),a=[],s={f:K,m:O,b:U,c:v,s:O},c=1.32,f=[];for(let u=0;u<r;u++){const e=n1(),h=d()<.16?
.35+d()*.6:1,l=Z(s[e.z],H,.18+.3*e.g),M=u%13===0;let p=e.p.map(F=>F*c*h);if(!o){const F=Math.floor(X(e.p[0]*.75+3,e.p[1]*.75,e.p[2]*.75)*6)+(e.p[0]>0?20:0);f[F]||=[V()*3.6+
(e.p[0]>0?1:-1),V()*2.6,V()*3,d()*6],p=p.map((j,C)=>j*1.12+f[F][C]*.5+V()*.035)}n.dot(...p,(M?.085:.028+.03*e.g)*(o?1:.8),_(o?l:Z(I("#7F93B8"),l,.15),(o?.16+.5*e.g:.22+.55*
e.g)*(h<1?.7:1)),o?.03:.16),M&&a.push(u)}return n.weave(a,o?.62:.42,o?t:900,u=>o?_(u[2]>1.2?K:u[2]<-1.2?U:O,.55):_(N,.4),o?1:0),n.done()}const i=(r,t,o,n,a,s)=>{const[c,f,
u]=[n/2,a/2,s/2],e=(l,M,p)=>[r+l*c,t+M*f,o+p*u],h=[];for(const l of[-1,1])for(const M of[-1,1])h.push([e(-1,l,M),e(1,l,M)],[e(l,-1,M),e(l,1,M)],[e(l,M,-1),e(l,M,1)]);return{
L:h,F:[[e(-1,-1,1),[n,0,0],[0,a,0]],[e(-1,-1,-1),[n,0,0],[0,a,0]],[e(-1,-1,-1),[0,0,s],[0,a,0]],[e(1,-1,-1),[0,0,s],[0,a,0]],[e(-1,1,-1),[n,0,0],[0,0,s]]]}},m=(...r)=>({L:r.
slice(1).map((t,o)=>[r[o],t])}),A=(r,t,o,n,a="xy",s=32)=>m(...Array.from({length:s+1},(c,f)=>{const u=f/s*x,e=Math.cos(u)*n,h=Math.sin(u)*n;return a==="xy"?[r+e,t+h,o]:a===
"xz"?[r+e,t,o+h]:[r,t+e,o+h]})),W=(r,t,o,n,a,s,c=1)=>({S:[[r,t,o,n,a,s,c]]}),b=(...r)=>r.flat().reduce((t,o)=>{for(const n of"LFSV")t[n].push(...o[n]||[]);return t},{L:[],
F:[],S:[],V:[]}),s1={factory:()=>b(i(0,.55,0,4.2,1.1,1.8),[0,1,2].map(r=>{const t=-2.1+r*1.4,o=[[t,1.1],[t,1.95],[t+1.4,1.1]];return[m(...o.map(([n,a])=>[n,a,.9])),m(...o.
map(([n,a])=>[n,a,-.9])),m([t,1.95,.9],[t,1.95,-.9]),{F:[[[t,1.95,-.9],[1.4,-.85,0],[0,0,1.8]]]}]}).flat(),i(1.45,2.05,-.45,.36,1.9,.36),i(.85,1.85,-.55,.3,1.5,.3),[-1.6,
-.9,-.2,.5].map(r=>i(r,.62,.92,.42,.42,.02)),i(1.45,.38,.92,.7,.76,.02)),truck:()=>b(i(-.2,.72,0,1.6,.95,.85),i(.92,.55,0,.5,.62,.8),[-.7,-.25,.9].map(r=>[A(r,.17,.44,.17),
A(r,.17,-.44,.17)]).flat()),belt:()=>b(i(0,.3,0,6.6,.1,.8),Array.from({length:12},(r,t)=>A(-3+t*.545,.3,.42,.09,"xy",10)),[-3,-1,1,3].map(r=>m([r,.25,.3],[r,-.25,.3]))),rack:()=>b(
i(0,1.6,0,1.25,3.2,1.1),Array.from({length:10},(r,t)=>m([-.55,.25+t*.3,.56],[.55,.25+t*.3,.56])),Array.from({length:9},(r,t)=>[i(.38,.4+t*.3,.57,.12,.06,.01),m([-.45,.4+t*
.3,.57],[.1,.4+t*.3,.57])]).flat()),radio:()=>b(i(0,1.2,0,1.25,2.4,.62),i(-.4,3.15,0,.15,1.5,.15),i(.12,2.52,0,.2,.24,.2),i(.43,2.5,0,.17,.2,.2),i(0,1.92,.32,.95,.55,.02),
Array.from({length:6},(r,t)=>m([-.4,.95-t*.12,.33],[.4,.95-t*.12,.33])),i(-.67,1.45,0,.08,.7,.34),A(-.3,1.32,.33,.1),A(0,1.32,.33,.1),A(.3,1.32,.33,.1)),tv:()=>b(i(0,1.75,
0,4,2.35,.14),i(0,1.75,.08,3.8,2.15,.01),i(0,.4,0,.3,.42,.12),i(0,.14,0,1.7,.08,.6)),mast:()=>{const r=[],t=(o,n)=>{const a=.95*(1-o)+.06,s=n*Math.PI/2+.785;return[Math.cos(
s)*a,o*4.3,Math.sin(s)*a]};for(let o=0;o<4;o++){r.push(m(t(0,o),t(1,o)));for(let n=0;n<7;n++)r.push(m(t(n/7,o),t((n+1)/7,o+1)),m(t(n/7,o+1),t((n+1)/7,o)),m(t(n/7,o),t(n/7,
o+1)))}return r.push(m([0,4.3,0],[0,5.1,0]),A(0,3.4,.35,.3),A(-.2,2.8,.4,.24)),b(r)},person:()=>b(W(0,1.62,0,.3,.36,.32,2),{V:[[1.4,.13,.13],[1.24,.15,.14],[1.16,.34,.2],
[1.08,.55,.26],[.95,.66,.29],[.75,.68,.29],[.4,.62,.28],[0,.56,.27]]},m([-.14,1.2,.2],[0,.82,.3],[.14,1.2,.2]),m([-.04,.84,.3],[0,.35,.29],[.04,.84,.3])),sheet:()=>b(i(0,
0,0,2.1,2.8,.02),Array.from({length:9},(r,t)=>m([-.8,1.05-t*.26,.02],[-.8+(t?1.1+t*37%5*.11:.8),1.05-t*.26,.02]))),reel:()=>b([-.2,.2].map(r=>[A(0,0,r,1.7,"xy",60),A(0,0,
r,1.6,"xy",60),A(0,0,r,.28),...Array.from({length:5},(t,o)=>A(Math.cos(o*x/5)*.98,Math.sin(o*x/5)*.98,r,.42,"xy",28))]).flat(),Array.from({length:12},(r,t)=>m([Math.cos(t*
x/12)*1.7,Math.sin(t*x/12)*1.7,-.2],[Math.cos(t*x/12)*1.7,Math.sin(t*x/12)*1.7,.2]))),clap:()=>b(i(0,.7,0,2.1,1.4,.12),i(0,1.52,0,2.1,.22,.12),m([-1.05,1.7,.06],[.92,2.42,
.06]),m([-1.05,1.92,.06],[.85,2.62,.06]),m([.92,2.42,.06],[.85,2.62,.06]),Array.from({length:5},(r,t)=>m([-.95+t*.42,1.41,.07],[-.75+t*.42,1.63,.07])),m([-.85,.95,.07],[.85,
.95,.07]),m([-.85,.5,.07],[.85,.5,.07])),bank:()=>b(i(0,.12,0,3.2,.24,1.6),i(0,.34,0,2.9,.2,1.4),Array.from({length:6},(r,t)=>i(-1.2+t*.48,1.1,.5,.2,1.3,.2)),i(0,1.86,0,2.9,
.22,1.4),m([-1.55,1.97,.7],[0,2.75,.7],[1.55,1.97,.7]),m([0,2.75,.7],[0,2.75,-.7])),board:()=>b(i(0,1.2,0,3.3,2.4,.06),[-1.05,0,1.05].map((r,t)=>[m([r-.4,2.15,.05],[r+.2,
2.15,.05]),...Array.from({length:3-t%2},(o,n)=>i(r,1.72-n*.56,.06,.85,.42,.03))]).flat()),cup:()=>b(A(0,1.5,0,.85,"xz"),A(0,1.42,0,.8,"xz"),A(0,0,0,.58,"xz"),A(0,.4,0,.65,
"xz"),A(0,1.05,0,.74,"xz"),Array.from({length:16},(r,t)=>{const o=t/16*x;return m([Math.cos(o)*.58,0,Math.sin(o)*.58],[Math.cos(o)*.8,1.42,Math.sin(o)*.8])}),m([.2,1.5,0],
[.95,2.7,.1]),W(.02,1.62,0,.5,.16,.5,.7)),world:()=>b([0,.8,1.57,2.36].map(r=>m(...Array.from({length:41},(t,o)=>{const n=o/40*x;return[Math.sin(n)*1.2*Math.cos(r),Math.cos(
n)*1.2+1.2,Math.sin(n)*1.2*Math.sin(r)]}))),A(0,1.2,0,1.2,"xz"),A(0,1.85,0,1,"xz"),A(0,.55,0,1,"xz")),market:()=>b(m([-1.6,0,0],[1.7,0,0]),m([-1.6,0,0],[-1.6,2.4,0]),[.5,
.9,.7,1.3,1.1,1.7].map((r,t)=>i(-1.25+t*.5,r/2,0,.26,r,.26)),m([-1.4,.8,.2],[-.8,1.25,.2],[-.3,1.05,.2],[.2,1.7,.2],[.8,1.5,.2],[1.5,2.4,.2])),tower:(r,t,o)=>o===2?b(i(0,
t*.3,0,r,t*.6,r),i(0,t*.68,0,r*.72,t*.18,r*.72),i(0,t*.81,0,r*.45,t*.1,r*.45),m([0,t*.86,0],[0,t*1.12,0])):b(i(0,t/2,0,r,t,r*.9),o===1?m([-r/2,t,0],[0,t+r*.8,0],[r/2,t,0]):
{})};function e1(r,t,o,n,a,s,c={}){const f=Math.cos(c.turn||0),u=Math.sin(c.turn||0),e=y=>[o[0]+(y[0]*f+y[2]*u)*n,o[1]+y[1]*n,o[2]+(y[2]*f-y[0]*u)*n],h=b(t),l=h.L.map(([y,
g])=>Math.hypot(y[0]-g[0],y[1]-g[1],y[2]-g[2])),M=l.reduce((y,g)=>y+g,0)||1,p=c.size||.034,F=c.drift??.012,j=h.F.length?(c.face??.3)*s:0,C=h.S.reduce((y,g)=>y+g[6],0),D=h.
V.length?s*.62:0,L=C?(D?.26:h.L.length?.4:1)*s:0,Y=s-j-L-D;for(let y=0;y<D;y++){const g=y/D*(h.V.length-1),z=Math.floor(g),q=g-z,k=h.V[z],w=h.V[Math.min(z+1,h.V.length-1)],
S=y*2.399963,B=k[0]+(w[0]-k[0])*q;r.dot(...e([Math.cos(S)*(k[1]+(w[1]-k[1])*q),B,Math.sin(S)*(k[2]+(w[2]-k[2])*q)]),p,_(a,.8),F)}h.L.forEach(([y,g],z)=>{const q=Math.max(
1,Math.round(Y*l[z]/M));for(let k=0;k<q;k++){const w=(k+d()*.7)/q;r.dot(...e([0,1,2].map(S=>y[S]+(g[S]-y[S])*w)),p*(.7+d()*.6),a,F)}c.wire!==0&&l[z]>.12&&r.link(e(y),e(g),
_(a,c.wire??.7),c.speed??.25)});const P=h.F.map(([,y,g])=>Math.hypot(...y)*Math.hypot(...g)),T=P.reduce((y,g)=>y+g,0);h.F.forEach(([y,g,z],q)=>{for(let k=0,w=Math.round(j*
P[q]/T);k<w;k++){const S=d(),B=d();r.dot(...e([0,1,2].map(E=>y[E]+g[E]*S+z[E]*B)),p*.62,_(a,.5),F)}}),h.S.forEach(([y,g,z,q,k,w,S])=>{for(let B=0,E=Math.round(L*S/C);B<E;B++){
const R=1-2*(B+.5)/E,J=B*2.399963,Q=Math.sqrt(1-R*R);r.dot(...e([y+Q*Math.cos(J)*q,g+R*k,z+Q*Math.sin(J)*w]),p*(.7+d()*.5),_(a,.8),F)}})}function c1(r,t,o,n,a,s){const c=[];
for(let f=0;f<n;f++){const u=1-2*(f+.5)/n,e=f*2.399963,h=Math.sqrt(1-u*u),l=o*(.35+.65*Math.cbrt(d()))*(1+.12*Math.sin(u*7+e));f%22===0&&c.push(r.k),r.dot(t[0]+h*Math.cos(
e)*l*1.25,t[1]+u*l*.82,t[2]+h*Math.sin(e)*l,f%22===0?.09:.035,_(Z(f%3?a:s,H,.3),f%22===0?1:.6),.05)}r.weave(c,o*.75,420,_(a,.6),1.4)}const h1=(r,t,o,n,a=1,s=.7)=>o.forEach(
c=>{for(let f=0;f<a;f++)r.curve(t,c,[V()*.4,s*(c[1]>t[1]?-.3:.1),V()*.4+.25],20,n,1.7)}),f1=(r,t,o,n=6,a=3.6)=>{for(;r.k<t;)r.dot(V()*n,V()*a,V()*3.4-.6,.02,_(o,.4),.3)};export{K as CORAL,v as GOLD,O as ICE,r1 as MINT,N as RED,U as SKY,s1 as T,x as TAU,H as WHITE,Z as blend,W as blob,i as box,a1 as brain,A as circle,I as col,f1 as fill,V as gau,
$ as hash,b as join,m as line,c1 as mind,_ as mul,X as noise,e1 as put,h1 as reach,d as rnd,t1 as set};
