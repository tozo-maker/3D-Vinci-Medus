import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { ArrowLeftRight, Crosshair } from 'lucide-react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState('default');
  const [cursorColor, setCursorColor] = useState('');
  
  const springX = useSpring(0, { stiffness: 500, damping: 28 });
  const springY = useSpring(0, { stiffness: 500, damping: 28 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      springX.set(e.clientX);
      springY.set(e.clientY);

      const target = e.target as HTMLElement;
      
      // Traverse up to find data-cursor attribute
      let el: HTMLElement | null = target;
      let foundType = 'default';
      let foundColor = '';
      
      while (el && el !== document.body) {
        if (el.getAttribute('data-cursor')) {
          foundType = el.getAttribute('data-cursor') || 'default';
          foundColor = el.getAttribute('data-cursor-color') || '';
          break;
        }
        el = el.parentElement;
      }
      
      setCursorType(foundType);
      setCursorColor(foundColor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center mix-blend-difference text-white hidden md:flex"
      style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
    >
      {cursorType === 'default' && (
        <div className="w-4 h-4 bg-white rounded-full transition-all duration-300" />
      )}
      {cursorType === 'horizontal' && (
        <div className="bg-white text-black px-3 py-1.5 rounded-full flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase shadow-lg transition-all duration-300 font-bold border border-white/20">
          <ArrowLeftRight className="w-4 h-4" />
          <span>Drag</span>
        </div>
      )}
      {cursorType === 'crosshair' && (
        <Crosshair className="w-8 h-8 text-white animate-spin-slow transition-all duration-300" />
      )}
      {cursorType === 'material' && (
        <div 
          className="w-10 h-10 rounded-full border border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
          style={{ backgroundColor: cursorColor || '#fff' }}
        />
      )}
    </motion.div>
  );
}
