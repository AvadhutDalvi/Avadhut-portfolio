import React,{useEffect,useRef} from 'react';
export function Starfield({motion,theme,local=false}){
 const canvas=useRef(null);
 useEffect(()=>{
  const el=canvas.current,ctx=el.getContext('2d');if(!ctx)return;
  let w=1,h=1,stars=[],raf=0,visible=true,last=0;
  const seed=(i,k)=>((Math.sin(i*12.9898+k*78.233)*43758.5453)%1+1)%1;
  function resize(){const b=el.getBoundingClientRect();w=Math.max(b.width,1);h=Math.max(b.height,1);const dpr=Math.min(devicePixelRatio||1,1.6);el.width=w*dpr;el.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(local?80:130,Math.max(20,Math.round(w*h/9000)))},(_,i)=>({x:seed(i,1)*w,y:seed(i,2)*h,r:.45+seed(i,3)*.75,b:.1+seed(i,4)*.45,p:seed(i,5)*Math.PI*2}));draw(0);}
  function draw(t){ctx.clearRect(0,0,w,h);for(const s of stars){const a=s.b*(.72+.28*Math.sin(t/3400+s.p));ctx.fillStyle=theme==='light'?'rgba(30,76,130,'+a*.65+')':'rgba(198,223,255,'+a+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}
    if(motion&&!local&&theme==='dark'){const cycle=t%22000;if(cycle<1400){let f=cycle/1400,x=w*.73+f*w*.17,y=h*.08+f*h*.21;let grad=ctx.createLinearGradient(x-52,y-32,x,y);grad.addColorStop(0,'rgba(120,180,255,0)');grad.addColorStop(1,'rgba(225,242,255,.45)');ctx.strokeStyle=grad;ctx.beginPath();ctx.moveTo(x-52,y-32);ctx.lineTo(x,y);ctx.stroke();}}}
  function tick(t){if(!visible||document.hidden){raf=0;return;}if(t-last>44){draw(t);last=t;}raf=requestAnimationFrame(tick);}
  function start(){if(motion&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick);}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop();});io.observe(el);const vis=()=>document.hidden?stop():start();document.addEventListener('visibilitychange',vis);start();
  return()=>{stop();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',vis);};
 },[motion,theme,local]);
 return <canvas ref={canvas} id={local?'contact-stars':'starfield'} aria-hidden="true"/>;
}
