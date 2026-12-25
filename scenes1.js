import{TAU as j,rnd as m,gau as R,mul as d,blend as w,WHITE as y,CORAL as v,SKY as P,GOLD as G,MINT as g,RED as K,set as C,box as z,circle as A,T,put as I,mind as J,reach as L,
fill as O}from"./kit.js";function Q(h,p,c){const a=C(h,p),o=-2.6,e=w(g,y,.5),u=[0,2.55,.6];I(a,T.factory(),[-.7,o+.1,-1.7],1.38,d(e,.85),8200),I(a,T.belt(),[0,o,1.9],1.12,
d(e,.7),3e3),I(a,T.truck(),[c?4.3:3.7,o-.35,.1],1.15,d(c?g:e,.85),2200,{turn:-.35});const f=[];for(let n=0;n<9;n++){const r=n>3&&n<6,l=[-3.2+n*.8,o+.74,1.9];f.push(l),I(a,
z(0,0,0,.56,.56,.56),l,1,r?c?g:K:e,420,{face:r&&!c?0:.5,wire:1.1,speed:0})}c&&(J(a,u,.95,3e3,g,G),L(a,u,f,d(g,.8),2),L(a,u,[[4.3,o+1,.1],[-3.2,o+2.6,-1],[.6,o+3,-1.4]],d(
g,.7),2));for(let n=0;n<1300;n++){const r=m(),l=n%2;a.dot(-.7+(l?2:1.17)+R()*(.12+r*.5)+r*.5,o+(l?4.2:3.7)+r*1.8,-2.35+R()*(.1+r*.3),.04,d(e,.35*(1-r)),.2)}return O(a,h,g),
a.done()}const q=(h,p,c)=>{const a=h*Math.PI/180,o=p*Math.PI/180;return[c*Math.cos(a)*Math.sin(o),c*Math.sin(a),c*Math.cos(a)*Math.cos(o)]},X=q(19,72.9,3.9);function Z(h,p,c,a){
const o=C(h,p),e=3.9,u=c.length/2;for(let s=0;s<u*2.6;s++){const i=s%u,M=c[i*2]/100+R()*.7,t=c[i*2+1]/100+R()*.7,E=Math.hypot(M-19,t-72.9),b=E<6,x=b?a?.12:.1+m()*m()*1.5*
(1-E/6):m()*.05;o.dot(...q(M,t,e+x),b?.075:.036,d(b?a?g:K:w(P,y,.55),b?1:.4+m()*.45),b&&!a?.08:.01)}for(;o.k<h;){const s=m()*2-1,i=m()*j,M=Math.sqrt(1-s*s);o.dot(M*Math.cos(
i)*e*.985,s*e*.985,M*Math.sin(i)*e*.985,.018,d(P,.3),.01)}const f=[[51.5,0],[40.7,-74],[35.7,139.7],[-33.9,151],[1.3,103.8],[-23.5,-46.6],[30,31],[55.7,37.6],[-26,28],[25,
55],[37.5,127],[48.8,2.3]],n=q(19,72.9,e),r=a?g:w(P,y,.6),l=(s,i,M,t,E)=>{let b=s;const x=Math.acos(Math.min(1,(s[0]*i[0]+s[1]*i[1]+s[2]*i[2])/e/e));for(let D=1;D<=34;D++){
const F=D/34,U=Math.sin((1-F)*x)/Math.sin(x),W=Math.sin(F*x)/Math.sin(x),Y=1+Math.sin(Math.PI*F)*(.06+x*.17),S=[0,1,2].map(V=>(s[V]*U+i[V]*W)*Y);o.link(b,S,d(M,E),t),b=S}};
return f.forEach(s=>l(q(...s,e),n,r,1.5,1)),f.forEach((s,i)=>f.forEach((M,t)=>{t>i&&(i+t)%3===0&&l(q(...s,e),q(...M,e),P,.8,.4)})),o.done()}function _(h,p,c,a){const o=Z(
Math.floor(h*.66),2900,c,a),e=C(h,p),u=.66,f=[1.75,.25,0],n=a?-74*Math.PI/180:-56*Math.PI/180,r=Math.cos(n),l=Math.sin(n),s=(t,E,b)=>[f[0]+(t*r+b*l)*u,f[1]+E*u,f[2]+(b*r-
t*l)*u];for(let t=0;t<Math.floor(h*.66);t++)e.dot(...s(o.p[t*4],o.p[t*4+1],o.p[t*4+2]),o.p[t*4+3]*.8,[o.c[t*4],o.c[t*4+1],o.c[t*4+2]],o.m[t*4]);for(let t=0;t<2900;t++)o.l[t*
4]+o.l[t*4+1]+o.l[t*4+2]>.01&&e.link(s(...o.a.subarray(t*3,t*3+3)),s(...o.b.subarray(t*3,t*3+3)),[...o.l.subarray(t*4,t*4+3)],o.l[t*4+3]);const i=w(P,y,.5);if([[-3.55,-2.7,
.9],[-2.75,-2.7,-.7]].forEach(t=>I(e,T.rack(),t,1.18,d(i,.85),3400,{turn:.45})),a)for(let t=0;t<9;t++)L(e,[-3+t%3*.3,-2.2+t*.4,1.1],[s(...X)],d(g,.8),2,1.2);return O(e,h,
P),e.done()}function $(h,p,c){const a=C(h,p),o=46,e=Math.floor(h*.62),u=Math.floor(e/o),f=w(v,y,.5);I(a,T.radio(),[-2.5,-2.75,.4],1.45,f,6400,{turn:.5,size:.036}),I(a,A(0,
0,0,.001),[0,0,0],1,f,1,{wire:0}),H(a,"911",[-2.42,.06,.86],.62,.5,c?y:G,900);for(let n=0;n<o;n++)for(let r=0;r<u;r++){const l=(r/(u-1)-.5)*8.6,s=n/(o-1)-.5,i=c?w(w(v,G,n/
o),y,.35):w(v,K,m()*.6);a.dot(l,s*(c?.5:1.5),s*2,.035,d(i,.55),.01,c?1:2,s,n*.37)}for(let n=1;n<5;n++)for(let r=0;r<14;r++){const l=-.75+r/14*1.5,s=l+1.5/14,i=.45+n*.42,M=t=>[
-3+Math.cos(t)*i,2.75+Math.sin(t)*i*.9,.4];a.link(M(l),M(s),d(f,1-n*.17),.9)}return O(a,h,v),a.done()}function H(h,p,c,a,o,e,u){const f=document.createElement("canvas");f.
width=400,f.height=160;const n=f.getContext("2d",{willReadFrequently:!0});n.font='800 130px "Schibsted Grotesk", Arial, sans-serif',n.textAlign="center",n.textBaseline="m\
iddle",n.fillText(p,200,86);const r=n.getImageData(0,0,400,160).data;for(let l=0,s=0;l<u&&s<6e4;s++){const i=Math.floor(m()*400),M=Math.floor(m()*160);if(r[(M*400+i)*4+3]<
128)continue;const t=(i-200)/130*a;h.dot(c[0]+t*Math.cos(o),c[1]+(80-M)/130*a,c[2]-t*Math.sin(o),.03,e,.003),l++}}export{H as digits,Q as factory,_ as twoViews,$ as voice};
