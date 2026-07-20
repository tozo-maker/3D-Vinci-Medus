import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { RealSpaceItem } from '../data';
import { Focus } from 'lucide-react';

interface SpatialGalleryProps {
  spaces: RealSpaceItem[];
}

export default function SpatialGallery({ spaces }: SpatialGalleryProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [maxTranslation, setMaxTranslation] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (!scrollContainerRef.current || !targetRef.current) return;
      const containerWidth = scrollContainerRef.current.scrollWidth;
      const viewportWidth = targetRef.current.clientWidth;
      setMaxTranslation(Math.max(0, containerWidth - viewportWidth));
    };

    updateWidth();
    
    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });
    
    if (scrollContainerRef.current) {
      resizeObserver.observe(scrollContainerRef.current);
    }

    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
      resizeObserver.disconnect();
    };
  }, [spaces]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, (v) => v * -maxTranslation);
  const springX = useSpring(x, { damping: 20, stiffness: 90, restDelta: 0.01 });

  return (
    <section ref={targetRef} className="relative bg-brand-bg w-full" style={{ height: maxTranslation > 0 ? `calc(100vh + ${maxTranslation}px)` : '400dvh' }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-12 md:pt-20">
        <div className="px-4 md:px-6 mb-12 flex flex-col md:flex-row md:justify-between items-start md:items-end border-b border-brand-border/50 pb-8 max-w-[1800px] mx-auto w-full gap-4 relative">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-brand-border via-brand-border/20 to-transparent" />
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-brand-text uppercase leading-none">Objects in<br/>Context.</h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted font-bold flex items-center gap-3">
            <span className="w-8 h-px bg-brand-border hidden md:block"></span>
            04 — Spatial Adaptability
          </p>
        </div>
        
        <div className="flex-1 min-h-0 relative flex items-center">
          <motion.div data-cursor="horizontal" ref={scrollContainerRef} style={{ x: springX }} className="flex gap-12 md:gap-24 px-4 md:px-6 w-max items-center pb-8">
            {spaces.map((space, i) => (
              <div key={space.id} className="w-[85vw] md:w-[60vw] lg:w-[45vw] flex flex-col gap-6 shrink-0 group cursor-pointer">
                <div className="aspect-[16/10] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-brand-surface relative ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
                  <div className="absolute inset-0 bg-brand-text/5 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
                  <img referrerPolicy="no-referrer" src={space.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" alt={space.title} />
                  
                  {/* High-tech reticle overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center pointer-events-none backdrop-blur-[2px]">
                    <div className="w-20 h-20 border border-white/30 rounded-full flex items-center justify-center relative">
                       <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/20" />
                       <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white/20" />
                       <Focus className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 border border-black/5 rounded-[2rem] md:rounded-[3rem] pointer-events-none z-30" />
                </div>
                
                <div className="flex justify-between items-start px-2 mt-2">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[9px] text-brand-muted tracking-[0.2em] uppercase font-bold">Location 0{i+1}</span>
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors leading-none">{space.title}</h3>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted font-bold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/50 animate-pulse" />
                      Featured Object
                    </p>
                    <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-brand-text max-w-[180px] font-bold border border-brand-border/60 px-3 py-1.5 rounded-sm bg-brand-surface group-hover:border-brand-text/30 transition-colors">
                      {space.productName}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
