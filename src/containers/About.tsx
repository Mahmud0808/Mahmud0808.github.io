import { about } from '@/lib/content/about';
import { disciplines } from '@/lib/content/skills';
import { fillStats } from '@/lib/utils/github';

import WithAbbr from '@/components/WithAbbr';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-h">
    <h2 id="about-h">About</h2>
    <div className="about">
      <div className="prose">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>
            <WithAbbr text={fillStats(paragraph)} />
          </p>
        ))}
      </div>
      <dl className="toolbox">
        {disciplines.map((discipline) => (
          <div key={discipline.title}>
            <dt>{discipline.title}</dt>
            <dd>{discipline.stack.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
