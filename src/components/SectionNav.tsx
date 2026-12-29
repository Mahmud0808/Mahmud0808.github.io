'use client';

import { useEffect, useState } from 'react';

import { hero } from '@/lib/content/hero';
import { navLinks } from '@/lib/content/portfolio';

const groups: Record<string, string> = {
  work: 'work',
  about: 'about',
  experience: 'experience',
  testimonials: 'experience',
  contact: 'contact',
};

const SectionNav = () => {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const intro = document.getElementById('intro');
    if (!intro) return;

    const introObserver = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });
    introObserver.observe(intro);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(groups[entry.target.id] ?? '');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.keys(groups).forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => {
      introObserver.disconnect();
      spy.disconnect();
    };
  }, []);

  return (
    <nav
      className="dock"
      aria-label="Jump to section"
      data-state={visible ? 'shown' : 'hidden'}
      inert={!visible}
    >
      <div className="dock-inner">
        <a className="dock-name" href="#intro">
          {hero.firstName} <span>{hero.lastName}</span>
        </a>
        <div className="dock-links">
          {navLinks.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? 'true' : undefined}
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default SectionNav;
