import React, { useState, useEffect } from 'react';

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    // Check for prefers-reduced-motion system preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setDisplayValue(value);
      return;
    }

    let start = displayValue;
    const end = value;
    if (start === end) return;

    const duration = 400; // Total animation time in ms
    const range = end - start;
    const minStepTime = 20; // 50 fps max
    let steps = Math.min(Math.abs(range), 20); // max 20 steps
    let stepTime = Math.max(Math.floor(duration / steps), minStepTime);
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // Linear ease-out transition approximation
      const currentVal = Math.round(start + range * progress);
      setDisplayValue(currentVal);

      if (currentStep >= steps) {
        setDisplayValue(end);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue}</span>;
};

export default AnimatedNumber;
