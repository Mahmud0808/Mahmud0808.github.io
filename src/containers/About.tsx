import { about } from '@/lib/content/about';

import WithAbbr from '@/components/WithAbbr';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-h">
    <h2 id="about-h">About</h2>
    <div className="about">
      <div className="prose">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>
            <WithAbbr text={paragraph} />
          </p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
