import React,{useState} from 'react';
import {profile} from '../data';
import {Starfield} from './Starfield';
export function Contact({motion,theme}){
 const [copy,setCopy]=useState(false);
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopy(true);setTimeout(()=>setCopy(false),2500)}catch{setCopy('fallback')}};
 return <section className="section contact-section shell" id="contact"><div className="contact-panel reveal"><Starfield motion={motion} theme={theme} local/><div className="contact-inner"><p className="eyebrow"><span className="small-line"/>CONTACT</p><h2>Let's <em>connect.</em></h2><p>I'm interested in software engineering, backend development and opportunities to build practical technology. Feel free to connect with me about projects, collaborations or professional opportunities.</p><div className="hero-actions"><a href={'mailto:'+profile.email} className="btn btn-primary">Send an email</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Connect on LinkedIn</a></div><button className="copy-email" onClick={copyEmail}>{copy===true?'Email copied':copy==='fallback'?profile.email:'Copy email address'}</button><span className="sr-only" aria-live="polite">{copy===true?'Email copied to clipboard':''}</span></div></div></section>
}
