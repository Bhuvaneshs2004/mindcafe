import React, { useState, useRef, useEffect } from 'react';
import '../styles/Booking.css';

const sessionTypes = [
  'Emotional Support Session',
  'Counseling Guidance',
  'Mindfulness Program',
  'Wellness Workshop',
  'Community Healing Session',
  'Stress Relief Program',
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM',
];

const Booking = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    session: '',
    date: '',
    time: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('booking--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="booking" id="booking" ref={sectionRef}>
      <div className="container booking__container">
        <div className="booking__info">
          <div className="section-label">Book a Session</div>
          <h2 className="booking__heading">
            Take the First
            <span className="booking__heading-accent"> Step.</span>
          </h2>
          <p className="booking__subtext">
            Reaching out is the hardest part. We'll take care of everything else.
            Sessions are available Monday through Saturday.
          </p>

          <div className="booking__assurances">
            {[
              { icon: '🔒', text: 'Completely confidential' },
              { icon: '🤝', text: 'No prior experience needed' },
              { icon: '💬', text: 'Talk at your own pace' },
              { icon: '☕', text: 'Café comfort included' },
            ].map((item) => (
              <div key={item.text} className="booking__assurance">
                <span className="booking__assurance-icon">{item.icon}</span>
                <span className="booking__assurance-text">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="booking__contact">
            <p className="booking__contact-label">Or reach us directly</p>
            <a href="tel:+919876543210" className="booking__contact-link">
              📞 +91 98765 43210
            </a>
            <a href="mailto:hello@mindcafechennai.com" className="booking__contact-link">
              ✉️ hello@mindcafechennai.com
            </a>
          </div>
        </div>

        <div className="booking__form-wrap">
          {submitted ? (
            <div className="booking__success">
              <div className="booking__success-icon">🌿</div>
              <h3 className="booking__success-title">Request Received!</h3>
              <p className="booking__success-text">
                Thank you, {form.name}. We'll confirm your session within 2 hours.
                We're looking forward to welcoming you to MindCafe.
              </p>
              <button
                className="booking__success-reset"
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', session: '', date: '', time: '', message: '' }); }}
              >
                Book another session
              </button>
            </div>
          ) : (
            <form className="booking__form" onSubmit={handleSubmit}>
              <div className="booking__form-row">
                <div className="booking__field">
                  <label className="booking__label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="booking__input"
                  />
                </div>
                <div className="booking__field">
                  <label className="booking__label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    required
                    className="booking__input"
                  />
                </div>
              </div>

              <div className="booking__field">
                <label className="booking__label">Session Type</label>
                <select
                  name="session"
                  value={form.session}
                  onChange={handleChange}
                  required
                  className="booking__input booking__select"
                >
                  <option value="">Choose a session type...</option>
                  {sessionTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="booking__form-row">
                <div className="booking__field">
                  <label className="booking__label">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    required
                    className="booking__input"
                  />
                </div>
                <div className="booking__field">
                  <label className="booking__label">Preferred Time</label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="booking__input booking__select"
                  >
                    <option value="">Select time...</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="booking__field">
                <label className="booking__label">
                  Message <span className="booking__label-optional">(optional)</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Anything you'd like us to know before your session..."
                  rows={4}
                  className="booking__input booking__textarea"
                />
              </div>

              <button type="submit" className="booking__submit">
                <span>Confirm Booking</span>
                <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <p className="booking__disclaimer">
                Your information is private and will never be shared. We'll reach out
                within 2 hours to confirm.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;