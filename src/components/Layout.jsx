import React, { useEffect, useState } from 'react';
import { profile } from '../data';
const links=[['About','about'],['Projects','projects'],['Expertise','expertise'],['Journey','journey'],['Contact','contact']];
export function Layout({children,home,theme,setTheme,motion,setMotion}){
 const [menu,setMenu]=useState(false),[active,setActive]=useState('');
 useEffect(()=>{
   document.documentElement.dataset.theme=theme;
   try{localStorage.setItem('portfolio-theme',theme)}catch{}
 },[theme]);
 useEffect(()=>{
   if(!home)return;
   const observer=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:'-22% 0px -52% 0px'});
   document.querySelectorAll('main section[id]').forEach(x=>observer.observe(x));
   return ()=>observer.disconnect();
 },[home]);
 useEffect(()=>{const key=e=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 const path=id=>home?'#'+id:'/#'+id;
 const go=(e,id)=>{setMenu(false);if(!home||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;const target=document.getElementById(id);if(!target)return;e.preventDefault();history.pushState(null,'','#'+id);target.scrollIntoView({behavior:motion?'smooth':'instant',block:'start'});};
 return <>
  <a className="skip-link" href="#main">Skip to content</a>
  <header className="site-header"><nav className="nav shell" aria-label="Main navigation">
   <a className="brand" href={home?'#home':'/'} onClick={e=>go(e,'home')} aria-label="Avadhut Dalvi home"><span className="brand-mark">ad<span>.</span></span><span className="brand-name">AVADHUT DALVI</span></a>
   <button className="menu-toggle" onClick={()=>setMenu(x=>!x)} aria-expanded={menu} aria-controls="nav-links" aria-label={menu?'Close menu':'Open menu'}><span/><span/></button>
   <div className={'nav-links '+(menu?'open':'')} id="nav-links">{links.map(([label,id])=><a key={id} href={path(id)} className={active===id?'active':''} onClick={e=>go(e,id)}>{label}</a>)}</div>
   <div className="nav-actions"><button className="icon-btn motion-toggle" onClick={()=>setMotion(x=>!x)} aria-pressed={!motion} aria-label={motion?'Pause motion':'Play motion'} title={motion?'Pause animations':'Play animations'}>{motion?<span aria-hidden="true">Ⅱ</span>:<span aria-hidden="true">▶</span>}</button><button className="icon-btn theme-btn" onClick={()=>setTheme(x=>x==='dark'?'light':'dark')} aria-label={theme==='light'?'Switch to dark theme':'Switch to light theme'} title="Switch theme">◑</button><a className="btn btn-small btn-outline" href="/resume.html">Résumé</a></div>
  </nav><div className="reading-progress" aria-hidden="true"><i id="reading-progress"/></div></header>
  {children}
  <footer className="site-footer shell"><div><a className="brand" href={home?'#home':'/'}><span className="brand-mark">ad<span>.</span></span><span>Avadhut Dalvi</span></a><p>Software engineering · Backend development · Full-stack development</p></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="/resume.html">Résumé</a><a href={home?'#home':'/'}>Back to top</a></div><span>© {new Date().getFullYear()} Avadhut Dalvi</span></footer>
 </>;
}
