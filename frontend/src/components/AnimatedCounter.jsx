import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

export default function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    
    // Safety check
    if (isNaN(end)) {
      setCount(value);
      return;
    }
    
    if (start === end) return;
    
    const incrementTime = (duration / end) * 1000;
    
    const timer = setInterval(() => {
      start += 1;
      setCount(String(start) + value.toString().replace(/[0-9]/g, ''));
      if (start === end) clearInterval(timer);
    }, incrementTime > 10 ? incrementTime : 10);
    
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}
