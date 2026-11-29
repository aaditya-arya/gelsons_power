"use client";

import { useEffect, useState } from "react";

const scenes = ["ups", "inverter", "service"];

export function HeroBackground() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    function update() {
      clearInterval(timer);
      if (motion.matches) { setActive(0); return; }
      timer = setInterval(() => {
        if (!document.hidden) setActive((current) => (current + 1) % scenes.length);
      }, 9000);
    }
    update();
    motion.addEventListener("change", update);
    return () => { clearInterval(timer); motion.removeEventListener("change", update); };
  }, []);
  return (
    <div className="hero-background" aria-hidden="true">
      {scenes.map((scene, index) => (
        <picture className="hero-slide" data-scene={scene} data-active={active === index} key={scene}>
          <source media="(max-width: 800px)" srcSet={`/images/hero/${scene}-mobile.webp`} />
          <img src={`/images/hero/${scene}.webp`} alt="" width="1672" height="941" fetchPriority={index === 0 ? "high" : "low"} loading={index === 0 ? "eager" : "lazy"} />
        </picture>
      ))}
    </div>
  );
}
