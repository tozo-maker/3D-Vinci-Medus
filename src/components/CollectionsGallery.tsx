import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STUDIO_IMAGES } from '../data';

export default function CollectionsGallery() {
  const collections = [
    { title: 'Premium Gifts', subtitle: 'Objects that show you care. Uniquely designed items that are impossible to find in mass-produced retail showrooms.', label: 'Campaign 4', detail: 'Thoughtful Gestures', image: STUDIO_IMAGES.premiumGifts },
    { title: 'Desk Essentials', subtitle: 'Sleek pen holders, card racks, and stackable modular organization blocks that elevate your thinking space.', label: 'Campaign 5', detail: 'Productive Rituals', image: STUDIO_IMAGES.studioObjectVertical },
  ];

  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-brand-bg overflow-hidden relative">
      <div className="max-w-[1800px] mx-auto relative z-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between pb-12 gap-8 relative">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-brand-border via-brand-border/20 to-transparent" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-4 md:mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-border"></span>
              05 — Design Streams
            </p>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-brand-text leading-[1.1] uppercase">Explore</h2>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-brand-text leading-[1.1] uppercase">Signature Collections.</h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted md:text-right hidden md:block">
            Swipe or scroll horizontal →
          </p>
        </div>

        <div data-cursor="horizontal" className="flex gap-6 md:gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar pr-4 md:pr-12">
          {collections.map((col, i) => (
            <div key={i} tabIndex={0} role="button" className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[35vw] aspect-[3/4] md:aspect-[4/5] relative rounded-[2rem] overflow-hidden group snap-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/50 ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
              <div className="absolute inset-0 bg-brand-text/10 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
              <img referrerPolicy="no-referrer" src={col.image} alt={col.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 pointer-events-none" />
              
              <div className="absolute top-8 left-8 right-8 flex justify-between items-start z-20">
                <div className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full font-mono text-[9px] uppercase tracking-[0.2em] font-bold border border-white/20">
                  {col.label}
                </div>
                <div className="text-white/80 font-mono text-[10px] tracking-widest uppercase">
                  {col.detail}
                </div>
              </div>

              <div className="absolute bottom-8 left-8 right-8 z-20">
                 <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight drop-shadow-md">{col.title}</h3>
                 <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-sm">{col.subtitle}</p>
                 <div className="flex justify-between items-center border-t border-white/20 pt-6">
                    <span className="text-white font-mono text-[10px] uppercase tracking-[0.2em] font-bold">Explore Lineage</span>
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md text-white border border-white/20 group-hover:bg-brand-accent group-hover:text-white group-hover:border-brand-accent transition-all duration-500">
                      <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform duration-300" />
                    </div>
                 </div>
              </div>
            </div>
          ))}
          
          <div tabIndex={0} role="button" className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[35vw] aspect-[3/4] md:aspect-[4/5] relative rounded-[2rem] overflow-hidden bg-brand-surface flex flex-col justify-between p-8 md:p-12 snap-center cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/50 ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
             
             <div className="bg-brand-text text-white px-4 py-2 rounded-full font-mono text-[9px] uppercase tracking-[0.2em] font-bold w-max relative z-10">
               Lab Services
             </div>
             
             <div className="relative z-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-4 font-bold flex items-center gap-2">
                  <span className="w-4 h-px bg-brand-border"></span>
                  Bespoke Design
                </p>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text mb-6 tracking-tighter leading-[1] group-hover:text-brand-accent transition-colors duration-500 uppercase">Your vision,<br/>printed locally.</h3>
                <p className="text-brand-muted text-sm md:text-base leading-relaxed mb-12 max-w-sm">
                  We translate industrial prototypes, custom sizes, personalized corporate gifts, and bespoke homeware. Done right in Tbilisi laboratories.
                </p>
                
                <div className="border-t border-brand-border/50 pt-8 flex items-center justify-between">
                  <Link to="/services" className="text-brand-text font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold hover:text-brand-accent transition-colors">Start a commission for free</Link>
                  <ArrowRight className="w-4 h-4 text-brand-text group-hover:text-brand-accent group-hover:translate-x-1 transition-all" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
