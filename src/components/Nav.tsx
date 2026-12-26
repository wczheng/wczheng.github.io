'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/** The sections of the page. The one that is being read is black. */
export default function Nav({ items }: { items: { title: string; target: string }[] }) {
  const [current, setCurrent] = useState('');
  const picked = useRef(false); // after a click its section stays marked until the reader scrolls, even if the page ends before it reaches the top

  useEffect(() => {
    const sections = items.flatMap(({ target }) => document.getElementById(target) ?? []);
    const update = () => {
      if (picked.current) return;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const line = 120 + (room > 0 ? window.scrollY / room : 0) * window.innerHeight; // moves down the window as the page passes, so that the short last sections get their turn
      setCurrent(sections.findLast(section => section.getBoundingClientRect().top < line)?.id ?? '');
    };
    const release = () => { picked.current = false; };
    const moves = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
    update();
    window.addEventListener('scroll', update, { passive: true });
    moves.forEach(move => window.addEventListener(move, release, { passive: true }));
    return () => {
      window.removeEventListener('scroll', update);
      moves.forEach(move => window.removeEventListener(move, release));
    };
  }, [items]);

  return (
    <nav>
      {items.map(({ title, target }) => (
        <Link key={target} href={`/#${target}`} aria-current={target === current || undefined} onClick={() => { picked.current = true; setCurrent(target); }}>{title}</Link>
      ))}
    </nav>
  );
}
