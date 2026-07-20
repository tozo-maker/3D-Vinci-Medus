import React from 'react';
import { Link } from 'react-router-dom';

export default function FooterSection() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border/40 selection:bg-brand-accent selection:text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent opacity-50" />
      <div className="max-w-[1800px] mx-auto px-6 md:px-16 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8">
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-brand-text mb-6">3D Vinci.</h2>
            <p className="text-brand-muted max-w-sm text-lg leading-relaxed mb-12">
              Transforming <span className="font-serif italic text-brand-text">imagination</span> into reality. Industrial grade additive manufacturing and parametric design, engineered in Tbilisi.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 animate-pulse" />
              <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text font-bold">
                Status: Online <br />
                <span className="text-brand-muted font-normal mt-1 block">Tbilisi Lab 01</span>
              </p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted/50 mt-8">
              © {new Date().getFullYear()} 3D Vinci. All rights reserved.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
           <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-text mb-4">Ecosystem</h4>
           <Link to="/services" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Capabilities</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
           <Link to="/hardware" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Studio Hardware</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
           <Link to="/journal" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Case Studies</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
           <Link to="/made-in-georgia" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Made in Georgia</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
           <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-text mb-4">Connect</h4>
           <Link to="/about" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">About Us</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
           <Link to="/contact" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Contact</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </Link>
           <a href="#" className="text-brand-muted hover:text-brand-text transition-colors text-lg py-1 -my-1 inline-block w-max relative group">
             <span className="relative z-10">Instagram</span>
             <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-text transition-all duration-300 group-hover:w-full" />
           </a>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-text mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
            Vinci Transmission
          </h4>
          <p className="text-brand-muted text-lg leading-relaxed">Join our dispatch for insights into additive manufacturing, parametric design drops, and lab updates.</p>
          <form className="flex border-b border-brand-border/80 pb-4 focus-within:border-brand-text transition-colors duration-300" onSubmit={(e) => e.preventDefault()}>
             <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
             <input id="newsletter-email" type="email" placeholder="Enter your email" required className="w-full bg-transparent outline-none placeholder:text-brand-muted/50 text-brand-text text-lg focus:ring-0 transition-all" />
             <button type="submit" className="text-brand-text font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:text-brand-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/50 rounded px-2">Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  );
}
