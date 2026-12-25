import*as a from"three";import"three/addons/environments/RoomEnvironment.js";import{EffectComposer as Oe}from"three/addons/postprocessing/EffectComposer.js";import{RenderPass as $e}from"three/addons/postprocessing/RenderPass.js";
import{UnrealBloomPass as Ye}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as De}from"three/addons/postprocessing/OutputPass.js";import{loadData as Ue}from"./data.js";
import{build as je}from"./world.js";import{stops as Ie}from"./scenes3.js";const W=(e,r=document)=>r.querySelector(e),O=(e,r=document)=>[...r.querySelectorAll(e)],f=(e,r=0,m=1)=>Math.
min(m,Math.max(r,e)),n=(e,r,m)=>e+(r-e)*m,we=e=>e*e*(3-2*e),z=matchMedia("(prefers-reduced-motion: reduce)"),$=document.documentElement;O("[data-words]").forEach(e=>{e.setAttribute(
"aria-label",e.textContent),e.innerHTML=e.textContent.trim().split(/\s+/).map(r=>`<span aria-hidden="true">${r}</span>`).join(" ")});const Y=O("section[data-at]").map(e=>({
el:e,inner:W(".pin",e),words:O("[data-words] span",e),soft:O("[data-soft]",e),at:e.dataset.at.split(",").map(Number),name:e.dataset.name})),Ne=W("#rail");Y.forEach(e=>{const r=document.
createElement("a");r.href="#"+e.el.id,r.innerHTML=`<span>${e.name}</span>`,Ne.append(r),e.link=r});let k=innerHeight,E=[];function Ee(){k=innerHeight,E=[];for(const e of Y)
e.top=e.el.offsetTop,e.pin=Math.max(1,e.el.offsetHeight-k),e.end=e.top+e.pin,e.at.length===1?E.push([e.top,e.at[0]],[e.end,e.at[0]]):e.el.dataset.run?E.push([e.top,e.at[0]],
[e.end,e.at[1]]):E.push([e.top,e.at[0]],[e.top+e.pin*.3,e.at[0]],[e.top+e.pin*.68,e.at[1]],[e.end,e.at[1]])}let x=scrollY;function ye(){let e=0;Y.forEach((i,c)=>{const M=f(
(x+k-i.top)/k),P=f((x-i.end)/(k*.7));if(x+k*.5>=i.top&&(e=c),M<=0||P>=1)return;const u=i.words.length;i.words.forEach((v,R)=>{const q=z.matches||c===0?1:we(f((M-.5-R/u*.22)/
.28));v.style.opacity=q,v.style.transform=q<1?`perspective(6em) translateY(${(1-q)*.5}em) rotateX(${(1-q)*-80}deg)`:""}),i.soft.forEach((v,R)=>{v.style.opacity=c===0?1:f(
(M-.7-R*.025)/.18)}),i.inner.style.opacity=z.matches?1:1-P}),Y.forEach((i,c)=>i.link.toggleAttribute("data-on",c===e));const r=x/Math.max(1,$.scrollHeight-k);$.style.setProperty(
"--p",r);const m=Y[0];W("#two").style.opacity=.28+.72*we(f((x-m.pin*.3)/(m.pin*.35)));const V=W("#answers");if(V){const i=Y.find(M=>M.el===V),c=f((x-i.top)/i.pin);O("li",
V).forEach((M,P,u)=>M.toggleAttribute("data-on",c*u.length>=P-.35))}}O("[data-copy]").forEach(e=>e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(
e.dataset.copy),e.textContent="Copied"}catch{e.textContent=e.dataset.copy}setTimeout(()=>{e.textContent="Copy address"},2200)})),Ee(),ye(),addEventListener("resize",()=>{
Ee(),ye()});const Be=`
uniform float uT,uTime,uSwirl,uPush,uBurst; uniform vec3 uRo,uRd;
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec3 wob(vec3 p,float s){return vec3(sin(p.y*1.7+uTime*.7+s*9.),sin(p.z*1.9+uTime*.6+s*17.),sin(p.x*1.8+uTime*.8+s*5.));}
float stage(float r){float t=clamp(uT*1.5-r*.5,0.,1.);return t*t*(3.-2.*t);}
vec3 fly(vec3 p,float t,float r){float b=sin(3.14159*t)*uSwirl;p=ry(p,b*1.7)*(1.+b*.25);p+=vec3(sin(r*91.7),sin(r*47.3+1.),sin(r*153.1+2.))*b*1.5+wob(p*.6,r)*b*.8;
 vec3 d=p-uRo,o=d-uRd*dot(d,uRd);float l=length(o)+.001;p+=o/l*smoothstep(1.6,0.,l)*uPush*(.3+.7*r)*.7;p+=(o/l)*uBurst*exp(-l*.4)*2.2;return p;}
`,d={uT:{value:0},uTime:{value:0},uSwirl:{value:0},uPush:{value:0},uBurst:{value:0},uFire:{value:1},uGlow:{value:1},uPx:{value:900},uRes:{value:new a.Vector2(1,1)},uFog:{
value:new a.Vector2(20,60)},uRo:{value:new a.Vector3},uRd:{value:new a.Vector3(0,0,-1)}};async function Xe(){const e=W("#stage"),r=innerWidth<800;let m;try{m=new a.WebGLRenderer(
{canvas:e,antialias:!1,powerPreference:"high-performance"})}catch{$.dataset.flat="";return}const[V]=await Promise.all([Ue(),document.fonts.load('800 100px "Schibsted Grot\
esk"').catch(()=>0)]),i=Math.ceil(V.n*1.12),c=5200,M=je(V,i,c),P=new a.Scene,u=new a.PerspectiveCamera(34,1,.1,120),v=new a.Group;P.add(v);const R=new a.Mesh(new a.PlaneGeometry(
2,2),new a.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new a.Color},b:{value:new a.Color},c:{value:new a.Vector2(.65,.5)},uTime:d.uTime},vertexShader:"v\
arying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 v;uniform vec3 a,b;uniform vec2 c;uniform float uTime;void main(){vec2 \
p=v+vec2(sin(v.y*3.+uTime*.12),cos(v.x*3.-uTime*.1))*.05;float d=length((p-c)*vec2(1.25,1.));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_F\
ragColor=vec4(mix(a,b,smoothstep(0.,.85,d+(n-.5)*.03)),1.);}"}));R.frustumCulled=!1,R.renderOrder=-10,P.add(R);const q=new Float32Array(i);for(let t=0;t<i;t++)q[t]=t*.6180339%
1;const Q=new a.BufferGeometry,re={},Z=(t,o,b,s,g)=>{const F=g?new a.InstancedBufferAttribute(new Float32Array(s*b),b):new a.BufferAttribute(new Float32Array(s*b),b);return F.
setUsage(a.DynamicDrawUsage),t.setAttribute(o,F),F};for(const t of[0,1])for(const o of["P","C","M"])re[o+t]=Z(Q,"a"+o+t,4,i);Q.setAttribute("position",new a.BufferAttribute(
new Float32Array(i*3),3)),Q.setAttribute("aR",new a.BufferAttribute(q,1));const xe={transparent:!0,depthWrite:!1,depthTest:!1,blending:a.CustomBlending,blendSrc:a.OneFactor,
blendDst:a.OneMinusSrcAlphaFactor},ie=new a.Points(Q,new a.ShaderMaterial({...xe,uniforms:d,vertexShader:Be+`
    attribute vec4 aP0,aP1,aC0,aC1,aM0,aM1;attribute float aR;uniform float uPx,uFire;uniform vec2 uFog;varying vec4 vC;varying float vS;
    vec3 move(vec4 P,vec4 M){vec3 p=P.xyz;
      if(M.y>4.5)return p;
      if(M.y>3.5){vec3 n=normalize(p);float w=sin(n.y*3.+uTime*M.w)+sin(n.x*4.-uTime*M.w*.8)+sin(n.z*5.+uTime*M.w*1.2+n.y*2.);return p*(1.+M.z*.16*w)+0.;}
      if(M.y>2.5)return ry(p,uTime*M.z)+wob(p,aR)*M.x;
      if(M.y>1.5){float e=cos(p.x/8.6*3.14159);p.y+=e*(sin(p.x*(2.+M.w*.13)+uTime*(3.+sin(M.w*7.)*2.)+M.w*3.)*1.3+sin(p.x*5.3-uTime*4.+M.w*5.)*.6)*(.4+.6*sin(M.w*2.7));re\
turn p;}
      if(M.y>.5){float e=pow(cos(p.x/8.6*3.14159),1.5);float s=sin(p.x*1.15-uTime*1.7)*1.05+sin(p.x*2.6-uTime*2.5)*.42*sin(uTime*.7+p.x*.3);p.y+=e*s*(1.+M.z*1.3);p.z+=e*c\
os(p.x*.9-uTime+M.z*2.)*.5;return p;}
      return p+wob(p,aR)*M.x;}
    void main(){float t=stage(aR);vec3 p=mix(move(aP0,aM0),move(aP1,aM1),t);p=fly(p,t,aR);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      float lit=pow(max(0.,sin(uTime*(.6+aR*1.7)+aR*63.+p.z*.8-p.y*.5)),14.)*uFire,face=mix(step(4.5,aM0.y),step(4.5,aM1.y),t);float sz=mix(aP0.w,aP1.w,t);
      vS=face;float fog=smoothstep(uFog.y,uFog.x,-mv.z)*smoothstep(.9,4.2,-mv.z);vC=vec4(mix(aC0.rgb,aC1.rgb,t)*(1.+lit*2.2*(1.-face)),fog);
      gl_PointSize=min(90.,max(1.,sz*(1.+lit*.8*(1.-face))*uPx*2.1/-mv.z));if(sz<.0001)gl_Position=vec4(9.);}`,fragmentShader:"varying vec4 vC;varying float vS;uniform fl\
oat uGlow;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;if(d>1.)discard;float core=smoothstep(.42,.2,d),halo=pow(1.-d,2.6)*.55;float soft=core+halo;float disc=\
smoothstep(.92,.7,d);float a=mix(soft*.75,disc,vS)*vC.a;gl_FragColor=vec4(vC.rgb*a*uGlow,a*mix(.12,.92,vS));}"}));ie.frustumCulled=!1,ie.renderOrder=2,v.add(ie);const B=new a.
InstancedBufferGeometry;B.setAttribute("position",new a.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),B.setIndex([0,1,2,0,2,3]),B.instanceCount=c;const D={};for(const t of[
0,1])D["a"+t]=Z(B,"a"+t,3,c,1),D["b"+t]=Z(B,"b"+t,3,c,1),D["l"+t]=Z(B,"l"+t,4,c,1);const ge=new Float32Array(c);for(let t=0;t<c;t++)ge[t]=t*.7548777%1;B.setAttribute("aR",
new a.InstancedBufferAttribute(ge,1));const se=new a.Mesh(B,new a.ShaderMaterial({...xe,side:a.DoubleSide,uniforms:d,vertexShader:Be+`
    attribute vec3 a0,a1,b0,b1;attribute vec4 l0,l1;attribute float aR;uniform vec2 uRes,uFog;uniform float uFire;varying vec4 vC;varying vec2 q;varying float sp;varying \
float ph;
    void main(){float t=smoothstep(.0,1.,uT);vec3 A=fly(mix(a0,a1,t),t,.5),B=fly(mix(b0,b1,t),t,.5);vec4 a=projectionMatrix*modelViewMatrix*vec4(A,1.),b=projectionMatrix*\
modelViewMatrix*vec4(B,1.);
      float bad=step(a.w,.3)+step(b.w,.3);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+.0001);vec4 p=mix(a,b,position.x);p.xy+=vec2(-d.y,d.x)*position.y*3.2/uRes*2.*p.w;\
gl_Position=bad>.5?vec4(9.):p;
      vec4 l=mix(l0,l1,t);float hide=1.-.93*sin(3.14159*t)*min(1.,uSwirl*1.3);float w=mix(a.w,b.w,position.x);vC=vec4(l.rgb*hide,smoothstep(uFog.y,uFog.x,w)*smoothstep(.9\
,4.2,w));q=vec2(position.x,position.y);sp=t<.5?l0.w:l1.w;ph=aR;}`,fragmentShader:"varying vec4 vC;varying vec2 q;varying float sp,ph;uniform float uTime;void main(){float\
 w=exp(-q.y*q.y*9.),g=exp(-q.y*q.y*2.2);float s=abs(sp),x=sp<0.?1.-q.x:q.x;float h=fract(uTime*s*.42+ph)*1.7-.35;float p=s<.01?0.:exp(-pow((x-h)*4.5,2.));vec3 c=vC.rgb*(w\
*.42+p*(w*2.6+g*.8));float al=w*.05;gl_FragColor=vec4(c*vC.a,al*vC.a);}"}));se.frustumCulled=!1,se.renderOrder=1,v.add(se);const Me=[-1,-1],be=(t,o)=>{if(Me[t]===o)return;
Me[t]=o;const b=M[o];for(const[s,g]of[["P","p"],["C","c"],["M","m"]])re[s+t].array.set(b[g]),re[s+t].needsUpdate=!0;for(const s of["a","b","l"])D[s+t].array.set(b[s]),D[s+
t].needsUpdate=!0},Ce=new a.BufferGeometry,U=new Float32Array(1400*3);for(let t=0;t<U.length;t+=3)U[t]=(Math.random()-.5)*44,U[t+1]=(Math.random()-.5)*26,U[t+2]=-6-Math.random()*
22;Ce.setAttribute("position",new a.BufferAttribute(U,3));const le=new a.Points(Ce,new a.PointsMaterial({color:"#BFD4FF",size:.045,transparent:!0,opacity:.4,depthWrite:!1}));
P.add(le);const ee=new a.Group;v.add(ee),Ie.forEach(({name:t,at:o},b)=>{const s=document.createElement("canvas"),g=s.getContext("2d");s.width=1024,s.height=200,g.fillStyle=
"#fff",g.textAlign="center",g.textBaseline="middle";let F=150;do g.font=`800 ${F}px "Schibsted Grotesk", Arial, sans-serif`,F-=4;while(g.measureText(t).width>990);g.fillText(
t,512,108);const h=new a.CanvasTexture(s);h.colorSpace=a.SRGBColorSpace,h.anisotropy=8;const l=new a.Mesh(new a.PlaneGeometry(5.4,1.05),new a.MeshBasicMaterial({map:h,transparent:!0,
depthWrite:!1,depthTest:!1}));l.position.set(o[0]*.62,o[1],o[2]),l.scale.setScalar(.78),l.renderOrder=6,ee.add(l)});const ke=new a.WebGLRenderTarget(4,4,{type:a.HalfFloatType}),
H=new Oe(m,ke),ce=new Ye(new a.Vector2(4,4),.4,.55,.75);H.addPass(new $e(P,u)),H.addPass(ce),H.addPass(new De),m.toneMapping=a.NeutralToneMapping,m.toneMappingExposure=1;
let w=1,y=1,S=Math.min(devicePixelRatio||1,r?1.6:1.75),j=0;const te=()=>{w=innerWidth,y=innerHeight,m.setPixelRatio(S),m.setSize(w,y,!1),H.setPixelRatio(S),H.setSize(w,y),
ce.resolution.set(w/2,y/2),u.aspect=w/y,d.uPx.value=y*S,d.uRes.value.set(w*S,y*S)};te(),addEventListener("resize",te);const I=new a.Vector2(9,9),L=new a.Vector2(0,0),ue=new a.
Raycaster,pe=new a.Matrix4;let N=0,fe=0;addEventListener("pointermove",t=>{t.pointerType!=="touch"&&(I.set(t.clientX/innerWidth*2-1,1-t.clientY/innerHeight*2),N=1)},{passive:!0}),
document.addEventListener("pointerleave",()=>{N=0}),addEventListener("pointerdown",t=>{t.target.closest("a,button")||z.matches||(I.set(t.clientX/innerWidth*2-1,1-t.clientY/
innerHeight*2),fe=1)});const ae=W("#tag"),Te=W("#tag b"),qe=new a.Color,Ge=new a.Color,de=new a.Vector3,me={bg:[new a.Color,new a.Color]};let X=0,oe=0,Pe=-1;function Re(t){
t=Math.min(t,.05),z.matches||(X+=t),oe=Math.min(1,oe+t/1.6),x=z.matches||Math.abs(scrollY-x)<.3?scrollY:n(x,scrollY,1-Math.exp(-t*7)),ye();let o=0;for(;o<E.length-2&&x>=E[o+
1][0];)o++;const[b,s]=E[o],[g,F]=E[Math.min(o+1,E.length-1)];let h=f((x-b)/Math.max(1,g-b));s===F&&(h=0),z.matches&&(h=Math.round(h));const l=M[s],p=M[F],Ae=p.flat&&l.flat,
C=Ae?h:we(h);be(0,s),be(1,F),d.uT.value=Ae?0:h,d.uTime.value=X,d.uSwirl.value=z.matches?0:p.swirl,fe*=Math.exp(-t*2.6),d.uBurst.value=fe+(z.matches?0:Math.pow(1-oe,3)*3);
for(const A of[0,1])me.bg[A].copy(qe.set(l.bg[A])).lerp(Ge.set(p.bg[A]),C);R.material.uniforms.a.value.copy(me.bg[0]),R.material.uniforms.b.value.copy(me.bg[1]),d.uFire.value=
n(l.fire,p.fire,C),le.rotation.y=-x/k*.012+X*.004,le.visible=!p.flat;const T=n(l.flat||0,p.flat||0,C);d.uFog.value.set(n(20,14,T),n(60,46,T));const G=w>860,We=f((1.25-w/y)/
.8),Ve=1.09+We*1.02*(1-T),J=n(l.cam[2],p.cam[2],C)*Ve,He=n(l.look||0,p.look||0,C);u.position.set(n(l.cam[0],p.cam[0],C),n(l.cam[1],p.cam[1],C),J),T>.5?u.lookAt(0,0,J-10):
u.lookAt(0,n(He,0,T),n(0,J-10,T));const _=1-T;u.setViewOffset(w,y,G?-w*.215*_:0,G?0:y*.2*_,w,y),R.material.uniforms.c.value.set(G?.5+.215*_:.5,G?.5:.5+.215*_),u.updateProjectionMatrix(),
L.x=n(L.x,N?I.x:0,1-Math.exp(-t*3)),L.y=n(L.y,N?I.y:0,1-Math.exp(-t*3)),v.rotation.set(n(l.spin[0],p.spin[0],C)-L.y*.1*_,n(l.spin[1],p.spin[1],C)+(L.x*.22+Math.sin(X*.25)*
.06)*_,0),v.updateMatrixWorld(!0),u.updateMatrixWorld(!0),ue.setFromCamera(I,u),pe.copy(v.matrixWorld).invert(),d.uRo.value.copy(ue.ray.origin).applyMatrix4(pe),d.uRd.value.
copy(ue.ray.direction).transformDirection(pe),d.uPush.value=n(d.uPush.value,N&&!z.matches?.85:0,1-Math.exp(-t*5)),ee.visible=T>.02,v.scale.set(G?1:n(1,.56,T),G?1:n(1,.56,
T),1),ee.children.forEach(A=>{A.material.opacity=f((T-.6)*3)*f((J-A.position.z-2.8)/2.4)*f((17-(J-A.position.z))/6)});const he=n(l.light||0,p.light||0,C)>.5?1:0;he!==Pe&&
(Pe=he,$.dataset.tone=he?"light":"dark");const Le=h<.5?l:p,ze=h<.5?f(1-h*7):f((h-.86)*7),K=Le.tag;if(K&&ze>.01){de.set(...K[1]).applyMatrix4(v.matrixWorld).project(u);const A=f(
(de.x+1)/2*w,120,w-130),_e=f((1-de.y)/2*y,G?142:160,y-60);Te.textContent!==K[0]&&(Te.textContent=K[0]),ae.dataset.bad=K[2],ae.style.transform=`translate(${A.toFixed(1)}px\
,${_e.toFixed(1)}px)`,ae.style.opacity=ze}else ae.style.opacity=0;ce.strength=n(l.fire?.4:.1,p.fire?.4:.1,C),j<2?H.render():m.render(P,u)}if(window.__at=(t,o=3)=>{scrollTo(
0,t),x=t,oe=1,X=o,Re(1e-4)},$.dataset.ready="",location.hash==="#still")return;let Fe=performance.now(),ne=0,ve=0;const Se=t=>{const o=(t-Fe)/1e3;Fe=t,document.hidden||Re(
o),o<.2&&++ve>40&&(ne=n(ne,o,.04),ne>.027&&j<4&&ve>110&&(j++,ve=45,ne=.016,j===1&&(S=Math.min(S,1),te()),j>2&&(S=Math.max(.6,S*.75),te()))),requestAnimationFrame(Se)};requestAnimationFrame(
Se)}Xe().catch(e=>{console.error(e),$.dataset.flat=""});
