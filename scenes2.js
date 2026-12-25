import{TAU as R,rnd as z,col as D,mul as i,blend as T,hash as b,noise as S,WHITE as j,SKY as K,GOLD as E,MINT as g,RED as L,set as C,box as U,line as W,circle as G,join as Y,
T as M,put as u,mind as _,reach as P,fill as H}from"./kit.js";import{digits as O}from"./scenes1.js";function q(m,A,a){const r=C(m,A),f=-2.9,s=T(D("#A993FF"),j,.35),d=[];let x=0;
for(let o=0;o<7;o++)for(let t=0;t<4;t++){const l=o===4&&t===2,p=.78+b(o,t,1)*.24,e=l?a?2:6.1:1.1+b(o,t,2)*2.3+(3-Math.abs(o-3))*.35-t*.25,c=l?0:Math.floor(b(o,t,3)*3.2),h=[
(o-3)*1.22,f,(1.5-t)*-1.25+.3],F=l?a?g:L:i(s,.55+b(o,t,4)*.35);u(r,M.tower(p,e,c),h,1,F,l?1300:560,{face:.5,wire:l?1.2:.6,speed:.15}),d.push([h[0],f+e+.1,h[2],l]);const y=Math.
floor(e/.24),v=4;for(let w=1;w<y;w++)for(let I=0;I<v;I++)b(o*9+w,t*7+I,5)>.45&&r.dot(h[0]+(I/(v-1)-.5)*p*.74,f+w*.24,h[2]+p*.46,.055,i(l?F:E,.75),.002)}const n=Array.from(
{length:34},(o,t)=>[-4.7+t*.285,1.7+Math.sin(t*.5)*.3+S(t*.6,2,3)*1+t*.02,-2.6]);for(let o=1;o<n.length;o++)r.link(n[o-1],n[o],i(s,.8),.9);if(a){const o=[0,2.7,.3];_(r,o,
.85,2600,D("#A993FF"),g),P(r,o,d.filter((t,l)=>l%2===0&&!t[3]),i(s,.4),1),P(r,o,d.filter(t=>t[3]),g,5)}return H(r,m,s),r.done()}function B(m,A,a){const r=C(m,A),f=-2.8,s=T(
D("#FF93A6"),j,.5),d=[-3.4,f,-.6],x=[1.5,f+.2,.5],n=1.42,o=[];u(r,M.mast(),d,1.06,i(s,.85),5200),u(r,M.tv(),x,n,s,4600,{face:.12,turn:-.12});const t=[x[0],x[1]+1.75*n,x[2]+
.2];if(a)[.5,.75,.62,.9,1.2,1.05,1.5,1.8].forEach((e,c)=>u(r,U(0,e/2,0,.36,e,.04),[t[0]-2.1+c*.6,t[1]-1.25,t[2]],1,c===7?E:s,520,{face:.75,wire:.9})),O(r,"3 sec",[t[0]-1.2,
t[1]+.9,t[2]],.62,-.12,E,900);else{O(r,"0",t,2.3,-.12,L,2600);for(let e=0;e<6500;e++)r.dot(t[0]+(z()-.5)*5.2,t[1]+(z()-.5)*2.9,t[2]-.05,.03,i(s,z()*.5),.07)}for(let e=1;e<
6;e++)for(const c of[0,Math.PI])for(let h=0;h<12;h++){const F=c-.6+h/12*1.2,y=.3+e*.36,v=w=>[d[0]+Math.cos(w)*y,f+5.35+Math.sin(w)*y,d[2]];r.link(v(F),v(F+.1),i(s,1-e*.15),
.9)}for(let e=0;e<16;e++)o.push([-2.4+e%4*.72,f+.7+Math.floor(e/4)*.95+b(e,1,2)*.3,.9+b(e,3,4)*.7]);const l=[1,6,10,11];o.forEach((e,c)=>r.ball(e,a&&l.includes(c)?.16:.11,
130,a&&l.includes(c)?E:i(s,.6),.035)),o.forEach((e,c)=>o.forEach((h,F)=>{F>c&&Math.hypot(e[0]-h[0],e[1]-h[1])<1.3&&r.link(e,h,i(s,a?.22:.4),a?.4:-.6)}));const p=[[d[0],f+
4.6,d[2]],...l.map(e=>o[e]),[t[0]-2.4,t[1],t[2]]];if(a)for(let e=1;e<p.length;e++)for(let c=0;c<3;c++)r.curve(p[e-1],p[e],[0,(c-1)*.05,0],10,E,2.2);return H(r,m,s),r.done()}
function J(m,A,a){const r=C(m,A),f=-2.75,s=T(K,j,.6),d=T(E,j,.45),x=[0,f+.1,.8];if(u(r,M.person(),[-2.7,f,.3],1.4,a?T(g,j,.3):d,4300),u(r,M.person(),[1.7,f,-.3],1.32,i(s,
.9),3300),u(r,M.person(),[3.3,f,.1],1.26,i(s,.9),3300),u(r,Y(G(0,.9,0,1.5,"xz",48),G(0,.82,0,1.5,"xz",48),W([0,.85,0],[0,0,0]),G(0,0,0,.6,"xz")),[-.4,f,1.4],1,i(s,.8),1500),
a){const n=[.55,1.35,.7],o=1.28;u(r,M.sheet(),n,o,i(s,.8),3200,{face:.2});const t=n[1]+(1.05-4*.26)*o;for(let e=0;e<1500;e++)r.dot(n[0]+(-.84+z()*1.66)*o,t+(z()-.5)*.2,n[2]+
.09,.06,g,.008);const l=[n[0]-.84*o,t,n[2]+.1],p=[-2.55,f+2.5,.75];P(r,p,[l],g,9,.8),P(r,[n[0]+.82*o,t,n[2]+.1],[[1.7,f+2.2,0],[3.3,f+2.1,.3]],i(g,.6),3,.6)}else for(let n=0;n<
11;n++){const o=n/11*R;u(r,M.sheet(),[Math.cos(o)*3.6,1.75+Math.sin(n*2.1)*.7,Math.sin(o)*1.6-.8],.5,i(s,.65),620,{turn:o*.4,face:.15,wire:.5})}return H(r,m,K),r.done()}export{J as advice,q as street,B as studio};
