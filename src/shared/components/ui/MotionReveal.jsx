import React from 'react';
import { m } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

export const MotionReveal = ({
  children,
  className = '',
  delay = 0,
  y = 20,
}) => (
  <m.div
    className={className}
    initial={{ opacity: 0.01, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{
      duration: 0.55,
      delay,
      ease: EASE_OUT,
    }}
  >
    {children}
  </m.div>
);
