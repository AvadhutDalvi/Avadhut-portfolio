import {useEffect} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function useMotion(enabled){
 useEffect(()=>{
  const progress=document.getElementById('reading-progress');
  function progressUpdate(){if(progress){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')'}}
  progressUpdate();window.addEventListener('scroll',progressUpdate,{passive:true});window.addEventListener('resize',progressUpdate);
  document.documentElement.classList.toggle('motion-paused',!enabled);
  if(!enabled){return()=>{window.removeEventListener('scroll',progressUpdate);window.removeEventListener('resize',progressUpdate)}}
  const cleanup=[];
  const ctx=gsap.context(()=>{
    const entrance=gsap.utils.toArray('.hero-entrance');
    if(entrance.length)gsap.fromTo(entrance,{y:16,opacity:.64},{y:0,opacity:1,duration:.7,stagger:.095,ease:'power3.out',clearProps:'transform,opacity'});
    if(document.querySelector('.v2-constellation'))gsap.fromTo('.v2-constellation',{opacity:.65,scale:.965},{opacity:1,scale:1,duration:1.2,ease:'power3.out',clearProps:'transform,opacity'});
    gsap.utils.toArray('.reveal,.case-block').forEach(el=>{
      gsap.fromTo(el,{y:18,opacity:.78},{y:0,opacity:1,duration:.72,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
    });
    const timeline=document.querySelector('.timeline');
    if(timeline){const line=document.createElement('div');line.className='timeline-trace';timeline.prepend(line);cleanup.push(()=>line.remove());gsap.fromTo(line,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:timeline,start:'top 74%',end:'bottom 60%',scrub:.65}});}
    gsap.utils.toArray('.case-flow').forEach(flow=>{
      gsap.fromTo(flow.querySelectorAll('.case-step'),{opacity:.72,y:10},{opacity:1,y:0,duration:.65,stagger:.17,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:flow,start:'top 90%',once:true}});
    });
    const visuals=gsap.utils.toArray('.project-visual,.expertise-visual,.tech-track-wrap');
    visuals.forEach(el=>{ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',onToggle:st=>el.classList.toggle('in-view',st.isActive)});});
  });
  const cards=[...document.querySelectorAll('.feature-card,.project-card')];
  const position=e=>{if(e.pointerType==='touch')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--spot-x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--spot-y',e.clientY-r.top+'px')};
  cards.forEach(c=>c.addEventListener('pointermove',position,{passive:true}));
  return()=>{ctx.revert();cleanup.forEach(f=>f());cards.forEach(c=>c.removeEventListener('pointermove',position));window.removeEventListener('scroll',progressUpdate);window.removeEventListener('resize',progressUpdate);};
 },[enabled]);
}
