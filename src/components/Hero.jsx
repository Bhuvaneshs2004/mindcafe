import React, { useEffect, useRef } from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('hero--visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Background texture layers */}
      <div className="hero__bg-layer hero__bg-layer--1" />
      <div className="hero__bg-layer hero__bg-layer--2" />

      {/* Floating botanical elements */}
      <div className="hero__botanical hero__botanical--tl" aria-hidden="true">🌿</div>
      <div className="hero__botanical hero__botanical--br" aria-hidden="true">🍃</div>
      <div className="hero__botanical hero__botanical--tr" aria-hidden="true">✦</div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            Mental Wellness · Chennai
          </div>

          <h1 className="hero__headline">
            A Safe Space
            <span className="hero__headline-italic"> For Your </span>
            <span className="hero__headline-highlight">Mind.</span>
          </h1>

          <p className="hero__subtext">
            Emotional wellness, mindful conversations, and peaceful healing
            experiences — in a café that truly understands you.
          </p>

          <div className="hero__cta-group">
            <a href="#booking" className="hero__btn hero__btn--primary">
              <span>Book a Session</span>
              <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#services" className="hero__btn hero__btn--ghost">
              Explore Wellness
            </a>
          </div>

          <div className="hero__trust">
            <div className="hero__trust-item">
              <span className="hero__trust-number">500+</span>
              <span className="hero__trust-label">Minds Supported</span>
            </div>
            <div className="hero__trust-divider" />
            <div className="hero__trust-item">
              <span className="hero__trust-number">8+</span>
              <span className="hero__trust-label">Wellness Programs</span>
            </div>
            <div className="hero__trust-divider" />
            <div className="hero__trust-item">
              <span className="hero__trust-number">100%</span>
              <span className="hero__trust-label">Non-Judgmental</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--main">
            <div className="hero__card-inner">
              <div className="hero__card-emoji">☕</div>
              <p className="hero__card-quote">
                "This place made me feel heard for the first time."
              </p>
              <div className="hero__card-author">
                <div className="hero__card-avatar">P</div>
                <div>
                  <span className="hero__card-name">Priya S.</span>
                  <span className="hero__card-tag">Wellness Member</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero__card hero__card--floating">
            <div className="hero__session-badge">
              <span className="hero__session-dot" />
              <span>Session Available Today</span>
            </div>
          </div>

          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />

          <div className="hero__feature-pills">
            {['Calm Environment', 'Private & Safe', 'Walk-in Welcome'].map((pill) => (
              <span key={pill} className="hero__pill">{pill}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;