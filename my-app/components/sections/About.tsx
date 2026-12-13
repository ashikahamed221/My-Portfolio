
"use client";

import { useEffect, useRef, useState } from "react";

function Counter({
  target,
  suffix = "+",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    const element = counterRef.current;

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let animationFrame: number;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [started, target]);

  return (
    <div ref={counterRef}>
      <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {count}{suffix}
      </h3>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-white px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* LEFT: Profile Image */}
        <div className="relative mx-auto w-full max-w-[480px]">
          {/* Background cards */}
          <div className="absolute inset-4 rotate-[-8deg] rounded-[35px] bg-gray-200" />
          <div className="absolute inset-4 rotate-[7deg] rounded-[35px] bg-gray-100" />

          {/* Main image */}
          <div className="relative aspect-[4/5] rotate-[-3deg] overflow-hidden rounded-[35px] border border-gray-200 bg-gray-100 shadow-xl transition-transform duration-500 hover:rotate-0">
            <img
              src="/images/Programmer.jpg"
              alt="Ashik Ahamed"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating label */}
          <div className="absolute bottom-10 -left-4 flex items-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-lg sm:-left-8">
            <span className="text-2xl font-bold">&lt;/&gt;</span>
            <span className="text-sm font-semibold">
              Full Stack
              <br />
              Developer
            </span>
          </div>
        </div>

        {/* RIGHT: About Content */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-black" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em]">
              About Me
            </p>
          </div>

          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Designing & Building
            <br />
            for the <span className="text-gray-400">Web.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            I'm <strong className="text-black">Ashik Ahamed</strong>, a
            Full Stack Developer who enjoys turning ideas into modern,
            responsive and interactive web applications. I love working
            across frontend and backend development, building useful
            features and continuously learning new technologies.
          </p>

          {/* Animated Counters */}
          <div className="mt-12 grid grid-cols-2 divide-x divide-gray-200 border-y border-gray-200 py-8">

            <div className="pr-5">
              <Counter target={9} />
              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Months of Experience
              </p>
            </div>

            <div className="pl-6">
              <Counter target={8} />
              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Projects
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
