'use client';

import { useId, useState } from 'react';

import { withTransition } from '@/lib/utils/transition';

type Props = {
  excerpt: string;
  full: string;
};

const ExpandableQuote = ({ excerpt, full }: Props) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="quote-body">
      <blockquote id={id} className={open ? 'expanded' : undefined}>
        <p>{open ? full : excerpt}</p>
      </blockquote>
      <button
        type="button"
        className="quote-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => withTransition(() => setOpen((value) => !value))}
      >
        {open ? 'See less' : 'See more'}
      </button>
    </div>
  );
};

export default ExpandableQuote;
