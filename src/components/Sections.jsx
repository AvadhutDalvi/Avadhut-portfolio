import React from "react";

export function About() { return (
<section className="section shell" id="about">
 <div className="section-intro reveal"><p className="eyebrow"><span className="small-line"></span> ABOUT ME</p><h2>Software engineering<br /><em>with focus.</em></h2><p>I am a Computer Engineering undergraduate interested in backend development, scalable applications and building practical, well-engineered products.</p></div>
 <div className="about-grid">
  <article className="feature-card about-main reveal"><div className="card-tag">ENGINEERING APPROACH</div><h3>From problem<br />to solution.</h3><p>I approach development by understanding the problem, designing the right architecture, validating key decisions and building maintainable solutions.</p><div className="thought-constellation" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><span></span><span></span><span></span><span></span></div></article>
  <article className="feature-card reveal"><div className="mini-symbol">⌘</div><h3>Engineering focus</h3><p>Backend development, application architecture, secure APIs and end-to-end software systems.</p><div className="chip-row"><span>Java</span><span>Spring Boot</span><span>MERN</span></div></article>
  <article className="feature-card reveal"><div className="mini-symbol">✦</div><h3>Learning through building</h3><p>Every project is an opportunity to understand trade-offs, improve reliability and turn knowledge into something useful.</p></article>
  <article className="feature-card education-card reveal"><span className="card-tag">EDUCATION</span><h3>Rajarshi Shahu College of Engineering</h3><p>B.Tech in Computer Engineering · Tathwade, Pune</p><div className="education-footer"><span>2023 — 2027</span><span>CGPA <b>9.72 / 10</b></span></div></article>
 </div>
</section>
); }

export function Projects() { return (
<section className="section shell" id="projects">
 <div className="section-heading reveal"><div><p className="eyebrow"><span className="small-line"></span> SELECTED PROJECTS</p><h2>Selected <em>projects.</em></h2></div><p>Explore my applications, technical contributions and the engineering decisions behind each project.</p></div>
 <div className="project-grid">
  <article className="project-card project-featured reveal">
    <div className="project-visual coast-visual">
      <div className="preview-caption"><i></i> SYSTEM CONCEPT <span>COASTAL INTELLIGENCE</span></div>
      <div className="coast-map"><div className="map-grid"></div><div className="landmass land-one"></div><div className="landmass land-two"></div><div className="map-ring ring-1"></div><div className="map-ring ring-2"></div><div className="map-pin pin-a"></div><div className="map-pin pin-b"></div><div className="map-pin pin-c"></div><div className="map-label">Hazard signal</div></div>
      <div className="map-side"><span>Prioritization model</span><div><b>40%</b><small>Severity</small><i style={{"--fill": "40%"}}></i></div><div><b>40%</b><small>Text evidence</small><i style={{"--fill": "40%"}}></i></div><div><b>20%</b><small>Reporter trust</small><i style={{"--fill": "20%"}}></i></div></div>
      <div className="preview-foot">Conceptual visualization · not a product screenshot</div>
    </div>
    <div className="project-content"><div className="project-top"><span className="project-type">FINAL-YEAR TEAM PROJECT</span><span className="status-tag"><i></i> Prototype</span></div><h3>CoastalGuard</h3><p>Coastal hazard reporting and situational awareness, corroborating citizen reports with public social-media signals.</p><div className="project-insight"><strong>83% F1-score</strong><span>Report screening on a synthetic test dataset</span></div><div className="chip-row"><span>Node.js</span><span>MongoDB</span><span>Python</span><span>Flask</span><span>VADER</span></div><div className="project-links"><a className="btn btn-outline" href="/projects/coastalguard/">View case study</a></div></div>
  </article>
  <article className="project-card reveal">
    <div className="project-visual edu-visual"><div className="preview-caption"><i></i> SYSTEM CONCEPT <span>LEARNING PLATFORM</span></div><div className="edu-board"><div className="edu-sidebar"><span className="mini-square">E</span><i></i><i></i><i></i><i></i></div><div className="edu-main"><span>Course workspace</span><div className="course-tile"><div className="course-icon">▶</div><div><b>Learning resources</b><small>Course · Lectures · Progress</small><div className="course-progress"><i></i></div></div></div><div className="edu-mini"><span>Enrollment</span><span>Payments</span></div></div></div><div className="preview-foot">Conceptual visualization</div></div>
    <div className="project-content"><div className="project-top"><span className="project-type">MULTI-TENANT SAAS</span><span className="status-tag"><i></i> Core implemented</span></div><h3>EduSphere</h3><p>A role-based learning platform for educators to publish courses, manage enrollment and track learning progress.</p><div className="chip-row"><span>React</span><span>Express</span><span>MongoDB</span><span>Razorpay</span></div><div className="project-links"><a className="btn btn-outline" href="/projects/edusphere/">View case study</a></div></div>
  </article>
  <article className="project-card reveal">
    <div className="project-visual commerce-visual"><div className="preview-caption"><i></i> SYSTEM CONCEPT <span>BACKEND LIFECYCLE</span></div><div className="flow-graphic"><div className="flow-row"><div className="flow-node">Business</div><div className="flow-node">Creator</div></div><div className="flow-line"></div><div className="flow-main">Spring Boot API</div><div className="flow-line"></div><div className="flow-row"><div className="flow-node">Verification</div><div className="flow-node">Campaigns</div></div><div className="flow-line"></div><div className="flow-db">PostgreSQL · Flyway</div></div><div className="preview-foot">Conceptual architecture</div></div>
    <div className="project-content"><div className="project-top"><span className="project-type">BACKEND DEVELOPMENT</span><span className="status-tag status-progress"><i></i> In development</span></div><h3>Creator Commerce</h3><p>A platform connecting businesses and creators, engineered around verified access, controlled campaign lifecycles and reliable persistence.</p><div className="chip-row"><span>Java</span><span>Spring Boot</span><span>PostgreSQL</span><span>Flyway</span></div><div className="project-links"><a className="btn btn-outline" href="/projects/creator-commerce/">View case study</a><a className="text-link" href="https://github.com/AvadhutDalvi/creator-commerce-platform" target="_blank" rel="noopener noreferrer">Source code</a></div></div>
  </article>
 </div>
 <div className="more-work reveal"><div><span className="card-tag">ADDITIONAL PROJECT</span><h3>Retail Billing &amp; Customer Management System</h3><p>An academic software project focused on billing workflows and customer information management.</p></div><a className="btn btn-outline" href="https://github.com/AvadhutDalvi?tab=repositories" target="_blank" rel="noopener noreferrer">Explore repositories</a></div>
</section>
); }

export function Journey() { return (
<section className="section shell" id="journey">
 <div className="section-heading reveal"><div><p className="eyebrow"><span className="small-line"></span> MY ENGINEERING JOURNEY</p><h2>My engineering <em>journey.</em></h2></div><p>From my academic foundations to practical project development and research.</p></div>
 <div className="journey-grid">
  <div className="timeline">
   <article className="timeline-item reveal"><span className="timeline-dot"></span><span className="timeline-date">2023</span><div><h3>Engineering foundation</h3><p>Started my B.Tech in Computer Engineering. Built a strong foundation in programming, data structures, databases and computer science fundamentals.</p></div></article>
   <article className="timeline-item reveal"><span className="timeline-dot"></span><span className="timeline-date">2025–2026</span><div><h3>Learning by creating</h3><p>Moved from academic concepts to practical software, exploring full-stack development, real-world workflows and technical problem-solving.</p></div></article>
   <article className="timeline-item reveal"><span className="timeline-dot"></span><span className="timeline-date">2026</span><div><h3>Engineering with depth</h3><p>Developed CoastalGuard as a final-year team project, worked on EduSphere and started building the Creator Commerce backend with a focus on security and reliability.</p></div></article>
   <article className="timeline-item reveal"><span className="timeline-dot future"></span><span className="timeline-date">2027 · EXPECTED</span><div><h3>Next chapter</h3><p>Graduate and continue growing into a software engineer who can build technology with meaningful real-world impact.</p></div></article>
  </div>
  <aside className="journey-aside">
   <article className="feature-card research-card reveal"><div className="card-tag">RESEARCH</div><div className="research-glyph">✧</div><h3>IEEE paper accepted</h3><p>Research associated with CoastalGuard and community-driven coastal hazard monitoring.</p><span className="subtle">Publication details to be added when confirmed.</span></article>
   <article className="feature-card reveal"><span className="card-tag">LEARNING &amp; COMMUNITY</span><h3>Beyond the classroom</h3><ul className="clean-list"><li>HackerRank SQL (Basic) certification</li><li>NPTEL Public Speaking certification (2025)</li><li>ACM Student Chapter · Web &amp; Event Management</li></ul></article>
  </aside>
 </div>
</section>
); }

export function Contributions() { return (
<section className="section shell" id="contributions">
 <div className="section-heading reveal"><div><p className="eyebrow"><span className="small-line"></span> CONTINUOUS LEARNING</p><h2>Coding &amp;<br /><em>contributions.</em></h2></div><p>A record of my project development, public code and ongoing problem-solving practice.</p></div>
 <div className="contribution-grid">
   <article className="feature-card contribution-card reveal"><div className="contribution-symbol">⌘</div><span className="card-tag">PUBLIC CODE</span><h3>GitHub</h3><p>Explore my repositories and development journey, including full-stack applications and backend systems.</p><a className="btn btn-outline" href="https://github.com/AvadhutDalvi" target="_blank" rel="noopener noreferrer">View GitHub profile</a></article>
   <article className="feature-card contribution-card reveal"><div className="contribution-symbol">&lt;/&gt;</div><span className="card-tag">PROBLEM SOLVING</span><h3 className="metric-large">370<span>+</span></h3><p>LeetCode problems solved using C++ and Java, as recorded in my résumé.</p><div className="chip-row"><span>Data Structures</span><span>Algorithms</span><span>Java</span><span>C++</span></div></article>
 </div>
</section>
); }
