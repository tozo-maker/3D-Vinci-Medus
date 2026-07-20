import React from 'react';
import { STUDIO_IMAGES } from '../data';

const MAKERS_MARK = "DESIGNED & FORMED IN TBILISI, GEORGIA // 41°43′N 44°47′E";

export default function EthosSection() {
  return (
    <section className="bg-brand-surface py-20 md:py-32 px-4 md:px-12 md:mx-6 rounded-[2rem] lg:rounded-[3rem] overflow-hidden mb-24 relative ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] group">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        <div className="flex flex-col gap-10 md:gap-12 max-w-xl">
          <div className="border border-brand-border rounded-full px-4 py-2 w-max bg-brand-bg/50 backdrop-blur-sm">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted">03 — Ethical Locality</p>
          </div>
          <div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-brand-text mb-2 leading-[0.9] uppercase">Designed Here.<br/>Made Here.</h2>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-brand-text leading-[0.9] uppercase text-transparent bg-clip-text bg-gradient-to-r from-brand-text to-brand-muted/50">Delivered Here.</h2>
          </div>
          <p className="text-brand-text/80 text-lg md:text-xl leading-snug font-medium">
             Every single product we sell is manufactured in Tbilisi. By relying on state-of-the-art additive biopolymer techniques and sourcing solid mountain timber locally, we generate beautiful modular interior objects with zero manufacturing waste.
          </p>
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-brand-border/50">
            <div>
              <p className="text-3xl font-bold text-brand-text mb-2 tracking-tighter">0%</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted font-bold">Plastic Waste</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-brand-text mb-2 tracking-tighter">100%</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted font-bold">Bio-Polymer</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-brand-text mb-2 tracking-tighter">Local</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted font-bold">Dwell Sourced</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-brand-bg ring-1 ring-brand-border/40 group/img cursor-pointer">
          <div className="absolute inset-0 bg-brand-text/5 group-hover/img:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
          <img referrerPolicy="no-referrer" src={STUDIO_IMAGES.designerWorkshop} alt="Studio" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover/img:scale-105 transition-transform duration-[2s]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20">
             <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 mb-2">Currently Firing</p>
                <p className="text-white text-lg font-bold tracking-wide uppercase drop-shadow-md">No. 12 Wedding Pleats Series</p>
             </div>
             <div className="border border-white/20 rounded-full px-4 py-2 bg-white/10 backdrop-blur-md">
                <p className="font-mono text-[9px] uppercase tracking-widest text-white font-bold">Tbilisi Lab 1</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
