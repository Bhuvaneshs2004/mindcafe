import React, { useEffect, useRef } from 'react';
import '../styles/Blog.css';

const posts = [
  {
    tag: 'Anxiety',
    tagColor: 'terracotta',
    title: '7 Gentle Ways to Quiet an Anxious Mind',
    excerpt: 'When anxiety peaks, the last thing you need is another to-do list. Here are grounded, science-backed techniques that actually calm the nervous system.',
    readTime: '5 min read',
    date: 'May 2025',
    icon: '🌬️',
  },
  {
    tag: 'Burnout',
    tagColor: 'olive',
    title: 'You\'re Not Lazy — You\'re Exhausted. Here\'s the Difference.',
    excerpt: 'Emotional burnout is real and it\'s treatable. Learn to recognise the signs before your body forces you to stop.',
    readTime: '7 min read',
    date: 'Apr 2025',
    icon: '🕯️',
  },
  {
    tag: 'Self-Care',
    tagColor: 'sage',
    title: 'The Self-Care Myth We All Need to Unlearn',
    excerpt: 'Self-care isn\'t bubble baths and scented candles. It\'s the hard, unglamorous daily practice of meeting your own needs.',
    readTime: '4 min read',
    date: 'Apr 2025',
    icon: '🪞',
  },
  {
    tag: 'Relationships',
    tagColor: 'brown',
    title: 'Why Emotional Intimacy Is Harder Than Physical Intimacy',
    excerpt: 'Most of us were never taught how to be emotionally vulnerable. But it\'s the one skill that transforms every relationship in your life.',
    readTime: '6 min read',
    date: 'Mar 2025',
    icon: '🤝',
  },
  {
    tag: 'Mindfulness',
    tagColor: 'warm',
    title: 'A 5-Minute Morning Ritual That Actually Sticks',
    excerpt: 'Ditch the hour-long routine. This simple 5-minute anchor practice has helped hundreds of our members start their days with intention.',
    readTime: '3 min read',
    date: 'Mar 2025',
    icon: '🌅',
  },
  {
    tag: 'Healing',
    tagColor: 'terracotta',
    title: 'Grief Has No Timeline — And That\'s Okay',
    excerpt: 'The "stages of grief" model often makes us feel broken when healing doesn\'t go to plan. Here\'s what grief actually looks like.',
    readTime: '8 min read',
    date: 'Feb 2025',
    icon: '🌊',
  },
];

const tagColorMap = {
  terracotta: '#C4785A',
  olive: '#7A8C6A',
  sage: '#8FAF8A',
  brown: '#8B6F5E',
  warm: '#D4B896',
};

const Blog = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('blog-card--visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => { if (card) observer.observe(card); });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="blog__header">
          <div>
            <div className="section-label">Wellness Reads</div>
            <h2 className="blog__heading">
              Nourish Your Mind
              <em className="blog__heading-em"> Daily.</em>
            </h2>
          </div>
          <a href="#" className="blog__view-all">
            View all articles
            <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
              <path d="M3 8h10M8 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        <div className="blog__grid">
          {posts.map((post, i) => (
            <article
              key={post.title}
              className="blog-card"
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div
                className="blog-card__icon-wrap"
                style={{ background: `${tagColorMap[post.tagColor]}18` }}
              >
                <span className="blog-card__icon">{post.icon}</span>
              </div>
              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <span
                    className="blog-card__tag"
                    style={{ color: tagColorMap[post.tagColor], background: `${tagColorMap[post.tagColor]}18` }}
                  >
                    {post.tag}
                  </span>
                  <span className="blog-card__date">{post.date}</span>
                </div>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__footer">
                  <span className="blog-card__read-time">
                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M8 5v3.5l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    {post.readTime}
                  </span>
                  <a href="#" className="blog-card__link">Read →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;