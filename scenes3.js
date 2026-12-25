import{TAU as S,rnd as _,gau as b,col as v,mul as u,blend as C,WHITE as x,CORAL as I,SKY as d,GOLD as A,MINT as y,set as j,box as T,line as g,circle as F,blob as K,join as L,
T as B,put as p,mind as O,reach as q,fill as G}from"./kit.js";import{digits as W}from"./scenes1.js";function Y(M,E,s){const r=j(M,E),o=[A,I,x,d],h=C(A,x,.6);if(s){const f=[
[-2.9,1.9,.4],[2.6,2.1,-.8],[-2.7,-1.9,-.4],[2.9,-1.7,.8]];p(r,B.reel(),[0,.1,.2],.92,h,4600,{turn:.3});const z=Math.floor((M-r.k-2600)/4);f.forEach((c,l)=>{for(let a=0;a<
z;a++){const n=[[0,0],[1.02,-.14],[-1.02,-.16],[.45,.46],[-.45,.38]][a%5];r.dot(c[0]+n[0]+b()*.6,c[1]+Math.max(n[1]+b()*.55,-.5+_()*.08),c[2]+b()*.55,.042,u(o[l],.35+_()*
.35),.04)}for(let a=0;a<2;a++){const n=a?.13:-.13,m=[0,.1+n,.2],t=[c[0],c[1]+n,c[2]],e=[0,l<2?-.5:.5,.9];r.curve(m,t,e,34,u(o[l],1),1.6)}for(let a=1;a<17;a++){const n=a/17,
m=Math.sin(Math.PI*n),t=[c[0]*n,.1+(c[1]-.1)*n+(l<2?-.5:.5)*m,.2+(c[2]-.2)*n+.9*m];r.link([t[0],t[1]-.13,t[2]],[t[0],t[1]+.13,t[2]],u(o[l],.8),0)}})}else{p(r,B.reel(),[-1.2,
.55,.4],1.35,h,6500,{turn:.35}),p(r,B.reel(),[2.6,1.3,-1.6],.95,u(d,.9),3400,{turn:-.5}),p(r,B.clap(),[2.5,-2.7,.9],1.15,C(I,x,.4),3e3,{turn:-.35});for(let f=0;f<7;f++){let z=[
-1.2+b(),-1.4,.5];const c=o[f%4];for(let l=0;l<90;l++){const a=l/90,n=[-1.4+f*.12+Math.sin(a*7+f*1.3)*(1.5+a*2.4),-1.75+Math.cos(a*9+f*2.1)*.75-a*.3,Math.cos(a*6+f)*1.7];
if(l){r.link(z,n,u(c,.8),.5);for(let m=0;m<9;m++)r.dot(n[0]+b()*.1,n[1]+(m%2?.12:-.12),n[2]+b()*.1,.032,u(c,.8),.02)}z=n}}}return G(r,M,d),r.done()}function H(M,E,s){const r=j(
M,E),o=-2.7,h=C(d,x,.7),f=u(C(d,x,.35),.72),z=t=>s?t:f,c=[x,v("#FF8FB0"),A,v("#8FC7FF"),v("#9BE8B4")],l=[-.5,2.75,.2],a=L(F(0,1.3,0,.74,"xz",40),F(0,1.22,0,.7,"xz",40),F(
0,0,0,.5,"xz",36),F(0,.34,0,.555,"xz",36),F(0,.92,0,.645,"xz",36),Array.from({length:20},(t,e)=>{const i=e/20*S;return g([Math.cos(i)*.5,0,Math.sin(i)*.5],[Math.cos(i)*.7,
1.22,Math.sin(i)*.7])}),g([.5,1.3,.54],[.86,1.38,.72],[.72,1.3,.2]),K(0,1.3,0,.72,.03,.72,.5),{V:[[.36,.56,.56],[.6,.6,.6],[.9,.64,.64]]});p(r,L([.75,1.5,2.25,3].map(t=>F(
0,t,0,.85,"xz",36)),F(0,3.3,0,.5,"xz",24),Array.from({length:12},(t,e)=>{const i=e/12*S,w=Math.cos(i),D=Math.sin(i);return D>.8?{}:g([w*.85,.75,D*.85],[w*.85,3,D*.85],[w*
.5,3.3,D*.5])}),[.6,2.2,3.7,5.3].map(t=>g([Math.cos(t)*.7,.75,Math.sin(t)*.7],[Math.cos(t)*.75,0,Math.sin(t)*.75])),g([.85,1,.3],[1.35,1,.3],[1.35,.62,.3])),[-4.1,o,-.1],
1.08,z(h),2500,{wire:.9}),W(r,"MILK",[-4.05,o+2.02,1],.56,0,s?x:h,1500),p(r,L(T(0,.3,0,5.6,.1,1),Array.from({length:11},(t,e)=>F(-2.6+e*.52,.3,.52,.09,"xy",10)),[-2.5,0,2.5].
map(t=>g([t,.25,.4],[t,-.2,.4]))),[-.35,o+.2,1.1],1,z(u(h,.8)),2e3,{speed:s?1.4:0});const n=[-2.6,-1.45,-.3,.85,2];n.forEach((t,e)=>p(r,a,[t,o+.58+(!s&&e%2?.5:0),1.1],.72,
s?c[e]:e%2?I:f,1250,{wire:1,speed:s?.6:0}));const m=[4.05,o,-.2];if(p(r,L(T(0,1.95,0,2,3.9,1.2),T(0,1.95,.62,1.8,3.6,.02),[.95,1.8,2.65].map(t=>L(g([-.9,t,.6],[.9,t,.6]),
g([-.9,t,-.5],[.9,t,-.5])))),m,1,z(h),2300,{face:.12,wire:1}),[.18,.98,1.83,2.68].forEach((t,e)=>[-.58,0,.58].forEach((i,w)=>{(s||(e*3+w)%3===0)&&p(r,a,[m[0]+i,o+t,.2],.36,
s?c[(e+w)%5]:f,210,{wire:.45,speed:0})})),!s)[-2.05,-.3,1.45].forEach((t,e)=>{p(r,B.person(),[t,o+.25,-.5],1.35,u(C(A,x,.4),.9),1700,{wire:.7,speed:0}),p(r,B.sheet(),[t+.55,
o+3.35+e%2*.25,-.2],.36,h,420,{turn:(e-1)*.35,wire:.9,speed:0})});else{O(r,l,.85,2700,d,x);const t=[-2.6,-.3,2].map(e=>[e,.62,.7]);t.forEach((e,i)=>{r.ball(e,.3,620,[y,A,
y][i],.045),p(r,L(F(0,0,0,.46,"xy",28),F(0,0,0,.46,"yz",28),F(0,0,0,.46,"xz",28)),e,1,[y,A,y][i],260,{wire:1,speed:1})}),q(r,l,t,u(d,.95),4,.5),t.forEach((e,i)=>q(r,e,n.filter(
w=>Math.abs(w-e[0])<1.3).map(w=>[w,o+1.6,1.1]),[y,A,y][i],3,.2)),q(r,l,[[-4.1,o+3.6,0],[4.05,o+3.95,0]],u(y,.9),4,.4)}return G(r,M,d),r.done()}const J=[["QAD","factory",y,
.62],["LogicMonitor","rack",d,.62],["Motorola Solutions","radio",I,.5],["Morgan Stanley","wall",v("#B7A3FF"),.5],["BNY","bank",A,.68],["Edward Jones","person",y,.9],["Atl\
assian","board",d,.66],["Danone","cup",x,.72],["Fox","tv",v("#FF7A90"),.55],["Warner Bros. Discovery","reel",A,.6],["Catchpoint","world",d,.72],["ZEMA Global","market",y,
.66]].map(([M,E,s,r],o)=>{const h=o*2.2+.5;return{name:M,thing:E,c:s,k:r,at:[(o%2?-1:1)*2.15,-.95+Math.sin(h)*.35,-3.5-o*6.2]}});B.wall=()=>L([-1.1,-.45,.3,1.05].map((M,E)=>{
const s=B.tower(.6,[2,3.1,3.8,2.4][E],[0,2,2,1][E]);return{L:s.L.map(r=>r.map(o=>[o[0]+M,o[1],o[2]])),F:s.F.map(([r,o,h])=>[[r[0]+M,r[1],r[2]],o,h])}}));export{Y as archive,H as dairy,J as stops};
