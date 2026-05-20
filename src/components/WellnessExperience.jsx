import React, { useEffect, useRef } from 'react';
import '../styles/WellnessExperience.css';

const experiences = [
  {
    emoji: '☕',
    label: 'Café Conversations',
    desc: 'Connect over a warm cup in a space designed for honest dialogue.',
    accent: '#8FAF8A',
  },
  {
    emoji: '🌿',
    label: 'Nature-Inspired Interiors',
    desc: 'Soft greens, warm woods, and living plants create a naturally calming environment.',
    accent: '#7A8C6A',
  },
  {
    emoji: '🎵',
    label: 'Curated Soundscapes',
    desc: 'Gentle ambient music tuned to lower cortisol and ease anxious thoughts.',
    accent: '#C4785A',
  },
  {
    emoji: '🧘',
    label: 'Mindfulness Corners',
    desc: 'Quiet alcoves for breathwork, journaling, or simply being still.',
    accent: '#B89880',
  },
  {
    emoji: '📓',
    label: 'Journaling Sessions',
    desc: 'Guided prompts and free-write time to help you process and reflect.',
    accent: '#8B6F5E',
  },
  {
    emoji: '🌸',
    label: 'Seasonal Wellness Rituals',
    desc: 'Monthly themed experiences aligned with emotional seasons and collective needs.',
    accent: '#D4935A',
  },
];

const WellnessExperience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('wellness-exp--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="wellness-exp" id="wellness" ref={sectionRef}>
      <div className="container">
        <div className="wellness-exp__header">
          <div className="section-label">The Experience</div>
          <h2 className="wellness-exp__heading">
            Healing Feels Like
            <em className="wellness-exp__heading-em"> This.</em>
          </h2>
          <p className="wellness-exp__subtext">
            Every element of MindCafe — from the scent in the air to the texture of the cushions —
            is intentionally chosen to help your body and mind feel truly safe.
          </p>
        </div>

        <div className="wellness-exp__grid">
          {experiences.map((exp, i) => (
            <div
              key={exp.label}
              className="wellness-card"
              style={{
                '--accent': exp.accent,
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              <div className="wellness-card__emoji">{exp.emoji}</div>
              <div className="wellness-card__body">
                <h3 className="wellness-card__label">{exp.label}</h3>
                <p className="wellness-card__desc">{exp.desc}</p>
              </div>
              <div className="wellness-card__bar" />
            </div>
          ))}
        </div>

        <div className="wellness-exp__banner">
          <div className="wellness-exp__banner-inner">
            <span className="wellness-exp__banner-emoji">🌿</span>
            <div>
              <h3 className="wellness-exp__banner-title">Visit us in Chennai</h3>
              <p className="wellness-exp__banner-sub">Nungambakkam · Mon–Sat, 9 AM – 8 PM</p>
            </div>
            <a href="#booking" className="wellness-exp__banner-btn">
              Reserve Your Spot
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WellnessExperience;