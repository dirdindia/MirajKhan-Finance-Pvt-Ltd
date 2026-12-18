import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const directionConfig = {
  top: { prop: 'scaleY', origin: 'top center' },
  bottom: { prop: 'scaleY', origin: 'bottom center' },
  left: { prop: 'scaleX', origin: 'left center' },
  right: { prop: 'scaleX', origin: 'right center' },
};

export default function CurtainReveal({
  children,
  direction = 'top',
  delay = 0,
  className = '',
  curtainColor = 'bg-indigo-600',
}) {
  const wrapperRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const cfg = directionConfig[direction] || directionConfig.top;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        curtainRef.current,
        { [cfg.prop]: 1 },
        {
          [cfg.prop]: 0,
          transformOrigin: cfg.origin,
          duration: 0.9,
          delay,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={curtainRef}
        className={`absolute inset-0 z-20 pointer-events-none ${curtainColor}`}
      />
      {children}
    </div>
  );
}
