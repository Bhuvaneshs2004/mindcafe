import React, { useState, useEffect, useRef } from 'react';
import '../styles/Testimonials.css';

const testimonials = [
  {
    name: 'Ananya R.',
    role: 'Software Engineer',
    location: 'Anna Nagar, Chennai',
    avatar: 'A',
    color: '#8FAF8A',
    text: 'I walked in expecting something like a counselor\'s office. Instead I found warmth, coffee, and someone who actually listened. MindCafe changed how I see asking for help.',
    sessions: '12 Sessions',
  },
  {
    name: 'Karthik M.',
    role: 'Marketing Professional',
    location: 'T. Nagar, Chennai',
    avatar: 'K',
    color: '#C4785A',
    text: 'After months of burnout I didn\'t know what to do. The stress relief program here gave me tools I still use every day. The atmosphere makes such a huge difference.',
    sessions: 'Wellness Program',
  },
  {
    name: 'Divya S.',
    role: 'College Student',
    location: 'Adyar, Chennai',
    avatar: 'D',
    color: '#B89880',
    text: 'I was scared to talk about anxiety — worried about being judged. Here, I felt like I could say anything. The counselors are genuinely kind and patient.',
    sessions: '8 Sessions',
  },
  {
    name: 'Rajan P.',
    role: 'Entrepreneur',
    location: 'Velachery, Chennai',
    avatar: 'R',
    color: '#7A8C6A',
    text: 'The community healing sessions showed me I wasn\'t alone. Sitting with others who understand you, over good coffee — it\'s powerful in a way I didn\'t expect.',
    sessions: 'Community Sessions',
  },
  {
    name: 'Meera T.',
    role: 'Teacher',
    location: 'Mylapore, Chennai',
    avatar: 'M',
    color: '#8B6F5E',
    text: 'MindCafe doesn\'t feel like therapy. It feels like visiting a friend\'s home where someone really understands emotions. I recommend it to everyone I care about.',
    sessions: '20 Sessions',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('testimonials--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials__header">
          <div className="section-label">Real Stories</div>
          <h2 className="testimonials__heading">
            Words from Our
            <em className="testimonials__heading-em"> Community.</em>
          </h2>
        </div>

        <div className="testimonials__layout">
          {/* Featured */}
          <div className="testimonials__featured">
            <div className="testimonials__quote-mark">"</div>
            <p className="testimonials__text" key={active}>
              {t.text}
            </p>
            <div className="testimonials__author">
              <div
                className="testimonials__avatar"
                style={{ background: `linear-gradient(135deg, ${t.color}99, ${t.color})` }}
              >
                {t.avatar}
              </div>
              <div className="testimonials__author-info">
                <span className="testimonials__author-name">{t.name}</span>
                <span className="testimonials__author-role">{t.role} · {t.location}</span>
              </div>
              <div className="testimonials__sessions-badge">{t.sessions}</div>
            </div>
          </div>

          {/* Side list */}
          <div className="testimonials__list">
            {testimonials.map((item, i) => (
              <button
                key={i}
                className={`testimonials__list-item ${i === active ? 'testimonials__list-item--active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--dot-color': item.color }}
              >
                <div
                  className="testimonials__list-avatar"
                  style={{ background: `linear-gradient(135deg, ${item.color}88, ${item.color})` }}
                >
                  {item.avatar}
                </div>
                <div className="testimonials__list-info">
                  <span className="testimonials__list-name">{item.name}</span>
                  <span className="testimonials__list-role">{item.role}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;