import React,{useState,useRef} from 'react';
import {skills,stack} from '../data';
export function Expertise(){
 const [selected,setSelected]=useState(0),tabRefs=useRef([]);
 const skill=skills[selected];
 const onKey=(e,i)=>{let next=i;if(e.key==='ArrowRight')next=(i+1)%skills.length;else if(e.key==='ArrowLeft')next=(i+skills.length-1)%skills.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=skills.length-1;else return;e.preventDefault();setSelected(next);tabRefs.current[next]?.focus()};
 return <section className="section shell" id="expertise">
  <div className="section-heading reveal"><div><p className="eyebrow"><span className="small-line"/>TECHNICAL EXPERTISE</p><h2>Technical <em>expertise.</em></h2></div><p>Explore the technologies and engineering disciplines I apply across backend systems, full-stack projects and problem-solving.</p></div>
  <div className="tech-track-wrap reveal" aria-label="Core technologies"><div className="tech-track">{[0,1].map((copy)=><div className="tech-group" key={copy} aria-hidden={copy===1?true:undefined}>{stack.map((t,i)=><span key={t}><i style={{'--tech-color':['#91c8ff','#a4e3b9','#c2afff','#8de4f3'][i%4]}}/>{t}</span>)}</div>)}</div></div>
  <div className="expertise-layout">
   <div className="expertise-visual feature-card reveal"><div className="expertise-orbit" aria-hidden="true"><div className="orbit-track track-a"/><div className="orbit-track track-b"/><div className="orbit-track track-c"/><div className="orbit-center">ENGINEERING</div><span className="orbit-item oi-1">Java</span><span className="orbit-item oi-2">React</span><span className="orbit-item oi-3">SQL</span><span className="orbit-item oi-4">APIs</span><span className="orbit-item oi-5">Git</span></div><p>Technologies working together across the application stack.</p></div>
   <div className="expertise-detail"><div className="skill-tabs" role="tablist" aria-label="Technical expertise">{skills.map((s,i)=><button ref={el=>tabRefs.current[i]=el} key={s.id} className={'skill-tab '+(i===selected?'active':'')} role="tab" id={'tab-'+s.id} aria-selected={i===selected} aria-controls="skill-panel" tabIndex={i===selected?0:-1} onKeyDown={e=>onKey(e,i)} onClick={()=>setSelected(i)}>{s.label}</button>)}</div>
   <article className="feature-card skill-panel" id="skill-panel" role="tabpanel" aria-labelledby={'tab-'+skill.id}><div key={skill.id} className="skill-panel-content"><span className="card-tag">{skill.kicker}</span><h3>{skill.title}</h3><p>{skill.desc}</p><div className="skill-list">{skill.list.map(t=><span key={t}>{t}</span>)}</div><div className="skill-proof">{skill.proof}</div></div></article></div>
  </div>
 </section>
}
