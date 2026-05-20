import React, { useEffect, useRef } from 'react';
import '../styles/SafeSpace.css';

const pillars = [
  {
    icon: '🔒',
    title: 'Complete Privacy',
    desc: 'Your sessions and conversations are entirely confidential. We never share, record, or disclose anything without your explicit consent.',
  },
  {
    icon: '🚪',
    title: 'Walk-In Welcome',
    desc: 'No appointment needed for your first visit. Simply walk in, have a cup of something warm, and let us know when you\'re ready.',
  },
  {
    icon: '🌿',
    title: 'Non-Judgmental Space',
    desc: 'There\'s no "normal" here. Whatever you\'re feeling — grief, anxiety, numbness, confusion — all of it is welcome, as-is.',
  },
  {
    icon: '✨',
    title: 'Calm Atmosphere',
    desc: 'Our space is carefully designed with soft lighting, natural textures, and quiet corners to help your nervous system truly relax.',
  },
];

const SafeSpace = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('safe-space--visible');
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
    <section className="safe-space" id="safe-space" ref={sectionRef}>
      <div className="safe-space__bg-orb" aria-hidden="true" />

      <div className="container safe-space__container">
        <div className="safe-space__header">
          <div className="section-label">Our Promise</div>
          <h2 className="safe-space__heading">
            You Are Safe Here.
            <span className="safe-space__heading-sub"> Always.</span>
          </h2>
          <p className="safe-space__intro">
            MindCafe is built on one fundamental belief: every human being deserves
            a space where they can breathe freely, speak honestly, and heal at their
            own pace — without fear.
          </p>
        </div>

        <div className="safe-space__pillars">
          {pillars.map((pillar, i) => (
            <div
              className="safe-pillar"
              key={pillar.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="safe-pillar__icon-wrap">
                <span className="safe-pillar__icon">{pillar.icon}</span>
              </div>
              <div className="safe-pillar__body">
                <h3 className="safe-pillar__title">{pillar.title}</h3>
                <p className="safe-pillar__desc">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="safe-space__quote-block">
          <div className="safe-space__quote-line" />
          <blockquote className="safe-space__quote">
            "Healing doesn't mean the damage never existed. It means the damage 
            no longer controls your life."
          </blockquote>
          <p className="safe-space__quote-attr">— A guiding principle at MindCafe</p>
        </div>
      </div>
    </section>
  );
};

export default SafeSpace;