'use client';
import { useEffect, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

// "What's included": a sticky phase index on the left follows the item being read on the right.
export default function IncludedList({ groups }) {
  const items = groups.flatMap((g, gi) => g.items.map((item) => ({ ...item, phase: g.phase, gi })));
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const refs = useRef([]);

  useEffect(() => {
    setLive(true);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.n)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const activeGroup = items[active]?.gi ?? 0;

  return (
    <div className={`aie-inc${live ? ' is-live' : ''}`}>
      <div className="aie-inc-nav" aria-hidden="true">
        <ol>
          {groups.map((g, gi) => <li key={g.phase} className={gi === activeGroup ? 'on' : ''}>{g.phase}</li>)}
        </ol>
        <p className="aie-inc-count">
          <span>{pad(active + 1)} / {pad(items.length)}</span>
          <i><b style={{ width: `${((active + 1) / items.length) * 100}%` }} /></i>
        </p>
      </div>
      <ol className="aie-inc-items">
        {items.map((item, n) => (
          <li
            key={item.title}
            data-n={n}
            ref={(el) => { refs.current[n] = el; }}
            className={n === active ? 'on' : ''}
          >
            <span className="aie-inc-n">{pad(n + 1)}</span>
            <div>
              <p className="aie-inc-phase">{item.phase}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
