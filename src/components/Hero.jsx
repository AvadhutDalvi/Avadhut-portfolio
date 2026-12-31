import React,{useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {nodes,profile} from '../data';
const cubic=(p0,p1,p2,p3,t)=>{let u=1-t;return u*u*u*p0+3*u*u*t*p1+3*u*t*t*p2+t*t*t*p3};
function Constellation({motion,theme}){
 const [active,setActive]=useState('backend');
 const selected=nodes.find(n=>n.id===active);
 const canvas=useRef(null),container=useRef(null),activeRef=useRef(active),pointer=useRef({x:0,y:0});
 activeRef.current=active;
 useEffect(()=>{
  const el=canvas.current,host=container.current,ctx=el.getContext('2d');if(!ctx)return;
  let w=0,h=0,raf=0,visible=true,last=0,px=0,py=0;
  const seed=(i,k)=>((Math.sin(i*12.9898+k*78.233)*43758.5453)%1+1)%1;
  function resize(){const r=el.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio||1,1.6);el.width=w*dpr;el.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw(0);}
  function draw(t){if(!w||!h)return;ctx.clearRect(0,0,w,h);
   px+=(pointer.current.x-px)*.06;py+=(pointer.current.y-py)*.06;
   const light=theme==='light',rect=host.getBoundingClientRect(),center=host.querySelector('.center-core').getBoundingClientRect(),cx=center.left-rect.left+center.width/2,cy=center.top-rect.top+center.height/2;
   // Independent star layers move gently with the pointer, while clickable nodes remain fixed.
   for(let i=0;i<75;i++){const x=seed(i,7)*w+(i%3+1)*px*1.3,y=seed(i,8)*h*.83+(i%3+1)*py;let a=(.18+seed(i,5)*.48)*(.7+.3*Math.sin(t/2200+i));ctx.fillStyle=light?'rgba(31,74,140,'+a*.6+')':'rgba(207,229,255,'+a+')';ctx.beginPath();ctx.arc(x,y,i%14===0?1.6:.65,0,Math.PI*2);ctx.fill();}
   for(let i=0;i<3;i++){ctx.strokeStyle=light?'rgba(55,101,162,.18)':'rgba(139,181,240,.16)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx+px*.4,cy+py*.4,70+i*39,52+i*28,-.55+i*.09,0,Math.PI*2);ctx.stroke();}
   if(motion){const r=60+(t%3400)/3400*42;ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.strokeStyle=light?'rgba(53,110,173,'+(.14*(1-(t%3400)/3400))+')':'rgba(143,217,255,'+(.25*(1-(t%3400)/3400))+')';ctx.stroke();}
   nodes.forEach((n,i)=>{const b=host.querySelector('[data-node="'+n.id+'"]').getBoundingClientRect(),x=b.left-rect.left+b.width/2,y=b.top-rect.top+b.height/2;const chosen=n.id===activeRef.current;
    const c1x=cx+(x-cx)*.34+(y-cy)*.12,c1y=cy+(y-cy)*.18,c2x=x-(x-cx)*.22,c2y=y-(y-cy)*.20;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.bezierCurveTo(c1x,c1y,c2x,c2y,x,y);
    ctx.lineWidth=chosen?1.8:1.05;ctx.strokeStyle=light?(chosen?'#427db8aa':'#7198b944'):(chosen?n.color+'ba':n.color+'50');ctx.stroke();
    for(let j=0;j<(chosen?3:1);j++){
      const p=motion?((t/(chosen?2900:5000)+i*.19+j*.23)%1):.6;
      const x2=cubic(cx,c1x,c2x,x,p),y2=cubic(cy,c1y,c2y,y,p),prev=Math.max(0,p-.045),x1=cubic(cx,c1x,c2x,x,prev),y1=cubic(cy,c1y,c2y,y,prev);
      const g=ctx.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,n.color+'00');g.addColorStop(1,chosen?'#ecfaff':n.color);
      ctx.strokeStyle=g;ctx.lineWidth=chosen?2.6:1.6;ctx.shadowColor=n.color;ctx.shadowBlur=chosen?13:7;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
      ctx.fillStyle=chosen?'#e9f8ff':n.color;ctx.beginPath();ctx.arc(x2,y2,chosen?2.5:1.65,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    }
   });
  }
  function tick(t){if(!visible||document.hidden){raf=0;return;}if(t-last>27){draw(t);last=t;}raf=requestAnimationFrame(tick)}
  function start(){if(motion&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick)}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop()});io.observe(host);
  const vis=()=>document.hidden?stop():start();document.addEventListener('visibilitychange',vis);start();
  return()=>{stop();io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',vis)}
 },[motion,theme,active]);
 function move(e){if(!motion||e.pointerType==='touch')return;let r=container.current.getBoundingClientRect();pointer.current={x:(e.clientX-r.left-r.width/2)/r.width*9,y:(e.clientY-r.top-r.height/2)/r.height*9}}
 return <div ref={container} onPointerMove={move} onPointerLeave={()=>pointer.current={x:0,y:0}} className="hero-visual v2-constellation" aria-label="Interactive engineering expertise constellation">
   <div className="visual-haze" aria-hidden="true"/><canvas ref={canvas} aria-hidden="true"/>
   <div className="constellation-label"><span className="signal-dot"/>ENGINEERING EXPERTISE</div>
   <div className="constellation-center"><div className="center-core"><span>AD</span></div><span>SOFTWARE DEVELOPMENT</span></div>
   {nodes.map((n,i)=><button key={n.id} type="button" className={'star-node '+(active===n.id?'is-active':'')} data-node={n.id} aria-pressed={active===n.id} style={{left:n.pos[0]+'%',top:n.pos[1]+'%','--node-color':n.color,'--node-delay':i*.23+'s'}} onClick={()=>setActive(n.id)}><span className="node-light"/><span>{n.label}</span></button>)}
   <div className="node-detail" aria-live="polite"><div key={selected.id} className="node-detail-content"><span className="node-detail-title">{selected.title}</span><p>{selected.desc}</p><div className="node-mini-tags">{selected.tech.map(x=><span key={x}>{x}</span>)}</div></div></div>
 </div>
}

function Stat({value,suffix,label,motion}){
 const ref=useRef(null),holder=useRef(null);let decimals=Number.isInteger(value)?0:2;
 useEffect(()=>{
   const el=ref.current;if(!motion){el.textContent=value.toFixed(decimals);return}
   let played=false,animation;const io=new IntersectionObserver(es=>{if(played||!es[0].isIntersecting)return;played=true;const o={n:Math.max(0,value===2027?2020:0)};animation=gsap.to(o,{n:value,duration:1.25,ease:'power3.out',onUpdate:()=>el.textContent=o.n.toFixed(decimals)});io.disconnect();},{threshold:.55});io.observe(holder.current);
   return()=>{io.disconnect();animation?.kill();el.textContent=value.toFixed(decimals)}
 },[value,decimals,motion])
 return <div className="stat" ref={holder}><strong aria-label={String(value)+suffix}><span className="stat-number" ref={ref} aria-hidden="true">{value.toFixed(decimals)}</span><span aria-hidden="true">{suffix}</span></strong><span>{label}</span></div>;
}
export function Hero({motion,theme}){
 return <section className="hero hero-v2 shell" id="home">
 <div className="hero-copy">
  <div className="eyebrow hero-entrance"><span className="small-line"/>BACKEND &amp; FULL-STACK DEVELOPER</div>
  <h1 className="hero-entrance">Hi, I'm<br/><span className="gradient-text">Avadhut Dalvi.</span></h1>
  <h2 className="hero-claim hero-entrance">Building reliable, scalable software.</h2>
  <p className="hero-description hero-entrance">Computer Engineering undergraduate focused on Java, Spring Boot and MERN full-stack development. I build practical software solutions with an emphasis on reliable systems and thoughtful engineering.</p>
  <div className="hero-specialties hero-entrance"><span>Java &amp; Spring Boot</span><span>MERN development</span><span>Problem solving</span></div>
  <div className="hero-actions hero-entrance"><a className="btn btn-primary" href="#projects">Explore my projects</a><a className="btn btn-outline" href="#contact">Let's connect</a></div>
  <div className="social-row hero-entrance"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="/resume.html">Résumé</a></div>
 </div>
 <Constellation motion={motion} theme={theme}/>
 <div className="hero-bottom"><Stat value={profile.cgpa} suffix="/10" label="Academic CGPA" motion={motion}/><Stat value={profile.solved} suffix="+" label="LeetCode problems solved" motion={motion}/><Stat value={profile.graduation} suffix="" label="Expected graduation" motion={motion}/><div className="stat stat-research"><span className="research-mark">✧</span><div><strong>Accepted</strong><span>IEEE research paper</span></div></div></div>
 </section>;
}
