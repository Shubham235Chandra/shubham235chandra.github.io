import{suit}from"./photos.js?v=9";import{hero,pad}from"./hero.js?v=9";import{valley}from"./valley.js?v=9";import{Color as V}from"three";import{TAU as d,rnd as c,gau as x,col as W,mul as p,blend as w,hash as F,noise as Y,ICE as B,WHITE as C,CORAL as v,SKY as A,set as y,brain as T,
T as Z,put as _}from"./kit.js";import{factory as k,twoViews as D,voice as I}from"./scenes1.js";import{street as z,studio as O,advice as R}from"./scenes2.js";import{archive as S,
dairy as j,stops as J}from"./scenes3.js";function G(n,r){const i=y(n,r),a=[];for(let e=0;e<330;e++){const t=c()*d,l=3.6+c()*3.6;a.push([Math.cos(t)*l,Math.sin(t)*l,9-e/330*
98])}for(J.forEach(e=>{const t=e.thing==="reel";_(i,Z[e.thing](),[e.at[0],e.at[1]+(t?1.6:.62),e.at[2]],e.k,w(e.c,C,.25),1150,{size:.03,wire:.9,turn:-e.at[0]*.16})}),a.forEach(
(e,t)=>i.ball(e,.12+F(t,1,1)*.2,28,p(w(t%5?A:v,C,.4),.7),.045));i.k<n;){const e=c()*d,t=3+c()*6;i.dot(Math.cos(e)*t,Math.sin(e)*t,10-c()*100,.025,p(B,.45),.3)}return a.forEach(
(e,t)=>{let l=0;for(let f=t+1;f<Math.min(330,t+30)&&l<4;f++){const s=a[f];Math.hypot(e[0]-s[0],e[1]-s[1],e[2]-s[2])<5&&(i.link(e,s,p(t%5?A:v,.45),1.2),l++)}}),i.done()}function H(n,r,i){
const a=y(n,r);for(let e=0;e<n;e++){const t=1-2*(e+.5)/n,l=e*2.399963,f=Math.sqrt(1-t*t),s=f*Math.cos(l),o=f*Math.sin(l),g=Y(s*1.6+4,t*1.6,o*1.6),b=w(w(A,v,Math.min(1,Math.
max(0,g*2.4-.7))),C,.25),m=i?3:2.6+(F(e,2,3)>.93?c()*1.5:0);a.dot(s*m,t*m,o*m,.034,p(i?b:w(b,W("#8996AD"),.7),.3+.6*g),0,4,i?.34:.85,i?1.1:2.6)}return a.done()}function K(n,r,i,a){
const e=y(n,r),t=7.9/a,l=[],f=i.length/6;for(let s=0;s<f;s++){const[o,g,b,m,u,L]=i.subarray(s*6,s*6+6),h=new V().setRGB(m/255,u/255,L/255,"srgb"),U=h.r*.3+h.g*.6+h.b*.1,M=Math.
max(0,.075-U)*1.1;s%11===0&&l.push(e.k),e.dot((o-a/2)*t,(a/2-g)*t-.55,b/230*1.75-1.1,t*1.12,[h.r*.95+M*.35,h.g*.95+M*.6,h.b*.95+M*1.15],.004,5)}for(;e.k<n;){const s=c()*d,
o=3.4+c()*3;e.dot(Math.cos(s)*o*1.1,Math.sin(s)*o*.8+.3,-1.5-c()*3,.03,p(B,.6),.3)}e.weave(l.filter((s,o)=>o%2),.3,1500,p(B,.16),.8);for(let s=0;s<170;s++){const o=c()*d,
g=3.2+c()*2.6,b=[Math.cos(o)*g,Math.sin(o)*g*.8+.3,-2.2-c()],m=o+x()*.35,u=g+x()*.9;e.link(b,[Math.cos(m)*u,Math.sin(m)*u*.8+.3,-2.2-c()],p(A,.4),1)}return e.done()}function P(n,r,i){
const{land:a,face:e}=n,t=T(r,i,!0);const all=[{...T(r,i,!1),bg:["#1A2740","#05070D"],cam:[0,.2,17],spin:[.12,-1.15],swirl:.2,fire:.25},{...t,bg:["#22365E","#060913"],cam:[0,.1,
14.2],spin:[.12,-1.32],swirl:.35,fire:1},{...k(r,i,!1),bg:["#0E5A41","#031A13"],cam:[0,1.5,17],spin:[.12,-.42],swirl:1,fire:.5,tag:["The parts are late",[.4,-1.35,1.9],
1]},{...k(r,i,!0),bg:["#12704F","#04231A"],cam:[0,1.3,16.4],spin:[.1,.2],swirl:.12,fire:1,tag:["Back on track",[.4,-1.35,1.9],0]},{...D(r,i,a,!1),bg:["#143C96","#04\
0E2B"],cam:[0,.6,15.4],spin:[.12,-.16],swirl:1,fire:.7,tag:["Something is slow",[3.1,1.25,2],1]},{...D(r,i,a,!0),bg:["#184AB8","#061339"],cam:[0,.4,14.6],spin:[.14,.12],swirl:.12,
fire:1,tag:["Found before anyone calls",[1.75,1.2,2.5],0]},{...I(r,i,!1),bg:["#8A2C0C","#1F0803"],cam:[0,.4,16],spin:[.06,-.22],swirl:1,fire:.7,tag:["Every call at once",
[1.4,1.9,0],1]},{...I(r,i,!0),bg:["#A63A12","#2A0C04"],cam:[0,.4,15.2],spin:[.08,.14],swirl:.3,fire:1,tag:["One calm voice",[1.4,1.5,0],0]},{...z(r,i,!1),bg:["#35238C","#\
0B0726"],cam:[0,1.4,16.4],spin:[.12,-.34],swirl:1,fire:.6,tag:["Something looks off",[1.22,3.15,.9],1]},{...z(r,i,!0),bg:["#4330A8","#100A33"],cam:[0,1.4,16],spin:[.14,.24],swirl:.1,
fire:1,tag:["Caught in time",[1.22,-.75,.9],0]},{...O(r,i,!1),bg:["#85122B","#1E040B"],cam:[0,.5,16.6],spin:[.05,-.26],swirl:1,fire:.6,tag:["Who’s watching?",[3.6,2.9,
.6],1]},{...O(r,i,!0),bg:["#9C1734","#26060F"],cam:[0,.5,16],spin:[.06,.16],swirl:.1,fire:1,tag:["Straight from the source",[-3.4,1.9,-.6],0]},{...R(r,i,!1),bg:["#1D4A6B","#0\
5121C"],cam:[0,.5,16.2],spin:[.06,.2],swirl:1,fire:.6,tag:["Where’s the answer?",[0,2.9,0],1]},{...R(r,i,!0),bg:["#22587F","#071823"],cam:[0,.4,15.4],spin:[.03,-.12],
swirl:.2,fire:1,tag:["Right here",[1.5,1.4,.8],0]},{...S(r,i,!1),bg:["#0B5563","#02161B"],cam:[0,.5,16],spin:[.06,-.2],swirl:1,fire:.6,tag:["Time to say goodbye",[-1.2,
2.9,.4],1]},{...S(r,i,!0),bg:["#0E6A7B","#041E25"],cam:[0,.4,15.6],spin:[.05,.22],swirl:.5,fire:1,tag:["Safe and sound",[0,1.7,.3],0]},{...G(r,i),bg:["#1B2A4A","#04060\
C"],cam:[0,0,7],spin:[0,0],swirl:1.2,flat:1,fire:1},{...G(r,i),bg:["#1B2A4A","#04060C"],cam:[0,0,-64],spin:[0,0],swirl:0,flat:1,fire:1},{...H(r,i,!1),bg:["#2B3547","#0709\
0E"],cam:[0,0,14.4],spin:[0,0],swirl:1,fire:.6},{...H(r,i,!0),bg:["#2A3F63","#070B14"],cam:[0,0,13.6],spin:[0,1.6],swirl:.1,fire:1},{...K(r,i,e,n.grid),bg:["#24477F","#06\
0D1C"],cam:[0,.1,13.8],spin:[.02,-.22],swirl:1,fire:0},{...K(r,i,e,n.grid),bg:["#2A5291","#081224"],cam:[0,.1,13.2],spin:[.02,.16],swirl:0,fire:0},{...t,bg:["#22365E","#0\
60913"],cam:[0,.1,14],spin:[.1,-2.1],swirl:.9,fire:1},{...j(r,i,!1),bg:["#143C74","#040E20"],cam:[.35,.8,18.8],spin:[.1,-.2],swirl:1,fire:.5,tag:["The race against time",[-.3,
.85,-.2],1]},{...j(r,i,!0),bg:["#1B5AA8","#071A38"],cam:[.3,.7,18.4],spin:[.08,.16],swirl:.15,fire:1,tag:["AI and its agents, end to end",[-.5,2.9,.2],0]}];
  const kit = {set:y,rnd:c,gau:x,col:W,mul:p,blend:w,noise:Y,hash:F};
  all[22] = { ...valley(kit,r,i, false), bg: ['#1B2C6E', '#04060F'], cam: [0, .2, 14.6], look: .5, spin: [.86, -.16], swirl: .8, fire: .7, lift: .09, far: 1.16, tag: ['Silicon Valley', [1.05, .2, .95], 0] };
  all[25] = { ...valley(kit,r,i, true), bg: ['#23368A', '#060816'], cam: [0, .6, 13.6], look: 1.1, spin: [.5, .1], swirl: .1, fire: 1, lift: .07, far: 1.12 };
  all[26] = { ...all[21], bg: ['#1F5A86', '#06151F'], cam: [0, .1, 12.6], spin: [.02, .34], swirl: .35, far: 1.42, lift: .11 };
  const mine = { bg: ['#6A4BFF', '#2A0E86'], glow: ['#FF5A66', 1], cam: [0, .1, 13.6], spin: [.02, -.14], swirl: .7, fire: .8, far: 1.26, lift: .035, bloom: .22 };
  const first = hero(kit, all[1], all[20], r, false), second = hero(kit, all[1], all[20], r, true);
  all[0] = { ...first, ...mine }; all[1] = { ...second, ...mine, bg: ['#7A55FF', '#30109A'], cam: [0, .1, 13.2], spin: [.02, .06], swirl: 0, fire: 1, tag: ['Already thinking about your AI', [2.2, 2.35, -1.6], 0] };
  all[0].photo = all[1].photo = 'portrait';
  const M = all[0].p.length / 4, me = suit(kit, n.photos, all[22], M, false), warm = { bg: ['#FF7F62', '#5E1470'], glow: ['#FFB648', .9], photo: 'campus', bloom: .2, far: 1.4, lift: .085 };
  all[20] = { ...me, ...warm, cam: [0, .1, 13.8], spin: [.02, -.2], swirl: 1, fire: .6 }; all[21] = { ...me, ...warm, cam: [0, .1, 13.2], spin: [.02, .1], swirl: 0, fire: .8 };
  all[26] = { ...suit(kit, n.photos, all[22], M, true), bg: ['#58B4FF', '#0D2F86'], glow: ['#FFC46B', .75], cam: [0, .1, 13.6], spin: [.02, .16], swirl: .25, fire: .4, photo: 'campus', bloom: .16, far: 1.42, lift: .1 };
return all.map((q)=>pad(q,r))}export{P as build};
