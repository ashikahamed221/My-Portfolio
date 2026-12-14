'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export type MenuItem = {
  label: string;
  href: string;
  rotation?: number;
  color?: string;
};

type BubbleMenuProps = {
  logo: ReactNode;
  items: MenuItem[];
};

export default function BubbleMenu({ logo, items }: BubbleMenuProps) {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Open / close animation
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const bubbles = overlay.querySelectorAll('[data-bubble]');
    gsap.killTweensOf([overlay, ...bubbles]);

    if (open) {
      gsap.to(overlay, { autoAlpha: 1, duration: 0.2 });
      gsap.fromTo(
        bubbles,
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(1.5)' }
      );
    } else {
      gsap.to(overlay, { autoAlpha: 0, duration: 0.2 });
    }
  }, [open]);

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      {/* Top bar: logo and toggle only */}
      <nav
        aria-label="Main navigation"
        className="pointer-events-none fixed left-4 right-4 top-4 z-[1001] flex items-center justify-between md:left-8 md:right-8"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="pointer-events-auto flex h-12 items-center rounded-full bg-white px-5 text-black shadow-lg"
        >
          {logo}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="pointer-events-auto relative h-12 w-12 cursor-pointer rounded-full bg-black shadow-lg"
        >
          <span
            className={`absolute left-3 top-[19px] h-0.5 w-6 rounded bg-white transition-transform ${
              open ? 'translate-y-1 rotate-45' : ''
            }`}
          />
          <span
            className={`absolute left-3 top-[27px] h-0.5 w-6 rounded bg-white transition-transform ${
              open ? '-translate-y-1 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Full-screen overlay with the links */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        className="invisible fixed inset-0 z-[1000] overflow-y-auto bg-white/80 opacity-0 backdrop-blur-md"
      >
        <div className="flex min-h-full items-center justify-center px-6 py-24">
          <ul className="m-0 grid w-full max-w-xs list-none grid-cols-1 gap-3 p-0 sm:max-w-2xl sm:grid-cols-3 sm:gap-5">
            {items.map((item) => (
              <li key={item.href} data-bubble>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={
                    {
                      '--rot': `${item.rotation ?? 0}deg`,
                      '--hover-bg': item.color ?? '#111111',
                    } as CSSProperties
                  }
                  className="flex h-14 items-center justify-center rounded-full bg-white text-lg font-medium text-black no-underline shadow-lg transition duration-200 hover:scale-105 hover:bg-[var(--hover-bg)] hover:text-white sm:h-16 sm:rotate-[var(--rot)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
