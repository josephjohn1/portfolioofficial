import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import portrait from '../assets/joseph-john.png';
import exterior from '../assets/portfolio-experiment-exterior.jpg';
import interior from '../assets/portfolio-experiment-interior.jpg';
import '../style.css';
import { projects } from './projects.js';

const email = 'josephjohnpowath@gmail.com';
const experiment = 'https://josephjportfolioexp1.vercel.app/';
const filters = [
  ['all', 'All projects'],
  ['professional', 'Professional'],
  ['academic', 'Academic'],
];
const developmentProjects = projects.filter(project => project.group === 'development');
const otherProjects = projects.filter(project => project.group !== 'development');

function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function ProjectArtwork({ style }) {
  return <div className={`project-art ${style}`} aria-hidden="true">
    <div className="art-orbit" />
    <div className="art-device">
      <div className="art-bar"><i /><i /><i /></div>
      <div className="art-screen">
        <div className="art-block" /><div className="art-lines"><i /><i /><i /></div>
        <div className="art-tiles"><i /><i /><i /></div>
      </div>
    </div>
  </div>;
}

function ProjectCard({ project }) {
  const artwork = project.group === 'academic' ? 'academic' : project.tools.includes('React Native') ? 'mobile' : 'web';
  return (
    <article className="project-card">
      <ProjectArtwork style={artwork} />
      <div className="card-copy">
        <p className="eyebrow">{project.type}{project.team && <> <span /> {project.team}</>}</p>
        <h4>{project.title}</h4>
        <p>{project.summary}</p>
        <Tags items={project.tools} />
        <details><summary>Project context</summary><p>{project.context}</p></details>
      </div>
    </article>
  );
}

function App() {
  const main = useRef(null);
  const [filter, setFilter] = useState('all');
  const visibleProjects = filter === 'all' ? otherProjects : otherProjects.filter(project => project.group === filter);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });
    main.current.querySelectorAll('[data-motion]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Analytics />
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell header" id="top">
        <a className="brand" href="#top">Joseph John<span>.</span></a>
        <nav aria-label="Portfolio sections">
          <a href="#recent-works">Work</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="#contact">Get in touch</a>
      </header>

      <main id="main" ref={main}>
        <section className="shell hero" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer <span /> Kerala, India</p>
            <h1 id="intro-title">Building for<br /> <em>web &amp; mobile.</em></h1>
            <p className="hero-description">I’m Joseph John. I’ve helped ship React Native apps, Angular and React products, and client platforms powered by custom APIs.</p>
            <div className="actions">
              <a className="button primary" href="#recent-works">Explore my work</a>
              <a className="button secondary" href={'mailto:' + email}>Email me</a>
            </div>
          </div>
          <figure className="hero-art">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="portrait"><img src={portrait} alt="Joseph John" width="800" height="800" fetchPriority="high" /></div>
          </figure>
        </section>

        <section className="work-section" id="recent-works" aria-labelledby="work-title">
          <div className="shell">
            <h2 id="work-title">Recent Works<span>.</span></h2>
            <a className="feature" href={experiment} aria-labelledby="project-title project-action" data-motion>
              <div className="feature-copy">
                <p className="eyebrow">Interactive experiment</p>
                <h3 id="project-title">Portfolio Home</h3>
                <p>A Three.js portfolio you can walk into. Open the door, explore the study, and browse my work on the TV.</p>
                <Tags items={['Three.js', 'WebGL']} />
                <span id="project-action" className="project-action">Explore the live site</span>
              </div>
              <div className="preview" aria-hidden="true">
                <img src={exterior} alt="" width="1536" height="1024" />
                <img className="preview-interior" src={interior} alt="" width="1536" height="1024" />
              </div>
            </a>
            <section className="development-projects" aria-labelledby="development-title">
              <div className="projects-header"><h3 id="development-title">Under Development Projects</h3></div>
              <div className="project-grid">
                {developmentProjects.map(project => <ProjectCard key={project.id} project={project} />)}
              </div>
            </section>
            <div className="projects-header">
              <h3>More projects</h3>
              <div className="filters" role="group" aria-label="Filter projects">
                {filters.map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}
              </div>
            </div>
            <div className="project-grid">
              {visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        </section>

        <section id="about" className="shell about" aria-labelledby="about-title" data-motion>
          <h2 id="about-title">About me<span>.</span></h2>
          <div className="about-content">
            <p>I enjoy taking an idea from a first build to something people can use. At Infospica, I helped ship five products across web and mobile. At Studio137, I built client sites and assessment tools.</p>
            <p>My background includes a Master of Computer Applications from Saintgits College of Engineering. I’m currently exploring machine learning and computer vision alongside web and mobile development.</p>
            <Tags items={['React', 'Next.js', 'Angular', 'React Native', 'Flutter', 'Python', 'REST APIs']} />
          </div>
        </section>
      </main>

      <footer className="shell contact" id="contact">
        <div><h2>Let’s talk<span>.</span></h2><a className="email" href={'mailto:' + email}>{email}</a></div>
        <a className="button secondary" href="https://www.josephjp.wordpress.com">Visit my blog</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
