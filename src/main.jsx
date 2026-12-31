import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Layout} from './components/Layout';
import {Starfield} from './components/Starfield';
import {Hero} from './components/Hero';
import {Expertise} from './components/Expertise';
import {About,Projects,Journey,Contributions} from './components/Sections';
import {Contact} from './components/Contact';
import {CoastalGuard,EduSphere,CreatorCommerce,Resume} from './pages/CaseStudies';
import {useMotion} from './components/useMotion';
import './style.css';

function readTheme(){try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{return 'dark'}}
function initialMotion(){try{return !matchMedia('(prefers-reduced-motion: reduce)').matches&&localStorage.getItem('portfolio-motion')!=='off'}catch{return true}}
function App(){
 const [theme,setTheme]=useState(readTheme),[motion,setMotion]=useState(initialMotion);
 const path=location.pathname.replace(/\/index\.html$/,'/').replace(/\/$/,'')||'/';
 const map={'/projects/coastalguard':CoastalGuard,'/projects/edusphere':EduSphere,'/projects/creator-commerce':CreatorCommerce,'/resume.html':Resume};
 const Page=map[path],home=!Page;
 useEffect(()=>{try{localStorage.setItem('portfolio-motion',motion?'on':'off')}catch{}},[motion]);
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),handler=e=>{if(e.matches)setMotion(false)};mq.addEventListener('change',handler);return()=>mq.removeEventListener('change',handler)},[]);
 useEffect(()=>{if(home&&location.hash){const id=location.hash.slice(1);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));}},[home]);
 useEffect(()=>{if(Page===Resume)document.body.classList.add('resume-body');return()=>document.body.classList.remove('resume-body')},[Page]);
 useMotion(motion);
 return <><Starfield theme={theme} motion={motion}/><Layout home={home} theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion}>{home?<main id="main"><Hero motion={motion} theme={theme}/><About/><Projects/><Expertise/><Journey/><Contributions/><Contact motion={motion} theme={theme}/></main>:<Page/>}</Layout></>;
}
createRoot(document.getElementById('root')).render(<App/>);
