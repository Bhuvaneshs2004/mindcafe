import React, { useEffect, useRef } from 'react';
import '../styles/About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const values = [
    { icon: '🌿', label: 'Stigma-Free' },
    { icon: '☕', label: 'Café Comfort' },
    { icon: '🤍', label: 'Human-First' },
    { icon: '🔒', label: 'Private & Safe' },
  ];

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container about__container">
        <div className="about__visual">
          <div className="about__image-frame">
            <div className="about__image-placeholder">
              <div className="about__image-icon">🌱</div>
              <p>A place where healing feels like home.</p>
            </div>
            <div className="about__badge about__badge--mission">
              <span className="about__badge-icon">🎯</span>
              <div>
                <span className="about__badge-title">Our Mission</span>
                <span className="about__badge-desc">Normalize mental wellness</span>
              </div>
            </div>
            <div className="about__badge about__badge--founded">
              <span>Est. 2022 · Chennai</span>
            </div>
          </div>
        </div>

        <div className="about__content">
          <div className="section-label">Our Story</div>

          <h2 className="about__heading">
            Where Wellness Meets
            <span className="about__heading-accent"> Warmth.</span>
          </h2>

          <p className="about__lead">
            MindCafe was born from a simple truth: <em>mental health struggles are
            human, not shameful.</em> Yet so many people in Chennai — and across India —
            never seek help because therapy feels clinical, expensive, or stigmatising.
          </p>

          <p className="about__body">
            We created a different kind of space. One that looks and feels like your
            favourite café — warm lighting, good coffee, comfortable corners — while
            offering professional emotional support, mindfulness sessions, and community
            healing programs. Here, your well-being is the menu.
          </p>

          <div className="about__values">
            {values.map((v) => (
              <div className="about__value-item" key={v.label}>
                <span className="about__value-icon">{v.icon}</span>
                <span className="about__value-label">{v.label}</span>
              </div>
            ))}
          </div>

          <a href="#services" className="about__link">
            Explore our services
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;