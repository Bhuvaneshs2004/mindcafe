import React, { useEffect, useRef } from 'react';
import '../styles/Services.css';

const services = [
  {
    icon: '🤝',
    title: 'Emotional Support Sessions',
    description: 'One-on-one guided conversations in a private, non-judgmental environment. Talk freely about anything that weighs on your mind.',
    tag: 'Most Popular',
    color: 'sage',
  },
  {
    icon: '🧠',
    title: 'Counseling Guidance',
    description: 'Structured sessions with trained wellness counselors to help navigate anxiety, stress, relationships, and life transitions.',
    tag: null,
    color: 'terracotta',
  },
  {
    icon: '🧘',
    title: 'Mindfulness Programs',
    description: '4-week mindfulness courses combining breathing techniques, meditation, and body-awareness practices for lasting calm.',
    tag: 'New',
    color: 'olive',
  },
  {
    icon: '🌸',
    title: 'Wellness Workshops',
    description: 'Group sessions exploring emotional intelligence, self-compassion, resilience, and the science of happiness.',
    tag: null,
    color: 'brown',
  },
  {
    icon: '☕',
    title: 'Community Healing Sessions',
    description: 'Small-group circles where people share, listen, and support each other — over a warm cup, in a safe setting.',
    tag: null,
    color: 'warm',
  },
  {
    icon: '🌬️',
    title: 'Stress Relief Programs',
    description: 'Personalized 6-week journeys with somatic techniques, journaling prompts, and weekly check-ins to reset your nervous system.',
    tag: 'Recommended',
    color: 'sage',
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('service-card--visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <div className="section-label">What We Offer</div>
          <h2 className="services__heading">
            Wellness, Your Way.
          </h2>
          <p className="services__subtext">
            Every service is designed to meet you where you are — not where we think you should be.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`service-card service-card--${service.color}`}
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {service.tag && (
                <span className="service-card__tag">{service.tag}</span>
              )}
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <a href="#booking" className="service-card__link">
                Book this session
                <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                  <path d="M3 8h10M8 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;