import React from 'react';
import { m, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

export const WordReveal = ({
  text,
  accentWords = [],
  accentClassName = '',
  className = '',
  delay = 0,
  stagger = 0.06,
  duration = 0.42,
  as = 'p',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const accentSet = new Set(accentWords);
  const Component = m[as] || m.p;

  if (prefersReducedMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{text}</PlainTag>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {words.map((word, index) => {
        const isAccent = accentSet.has(index);
        return (
          <m.span
            key={`${word}-${index}`}
            variants={{
              hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration, ease: EASE_OUT },
              },
            }}
            className={`inline-block will-change-transform ${isAccent ? accentClassName : ''}`}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </m.span>
        );
      })}
    </Component>
  );
};
