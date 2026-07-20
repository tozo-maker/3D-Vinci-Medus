import React from "react";

import { MapPin, Mail, Phone } from "lucide-react";

import { FadeIn, RevealText } from "../components/Awwwards";
import { SEO } from "../components/SEO";
import { HeroGraphic } from "../components/HeroGraphic";
import { ArrowRight } from "lucide-react";
import { STUDIO_IMAGES } from "../data";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Our Laboratory | Start Your Project"
        description="Get in touch with 3D Vinci's Tbilisi laboratory. Request FDM printing quotas, custom composite compounding, design consulting, or order inquiries."
        canonical="https://3dvinci.space/contact"
        type="website"
        keywords={['Contact 3D printing Tbilisi', 'request FDM quota Georgia', 'additive lab location', 'Tbilisi maker contact', 'industrial design quote']}
      />
      <div className="w-full pb-32 selection:bg-brand-accent selection:text-white">
        <section className="pt-32 pb-16 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
<HeroGraphic type="contact" className="text-brand-accent" />

          <FadeIn className="max-w-4xl mb-24 relative z-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-border"></span>
              Contact
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.85] relative">
              <RevealText text="Access the" />
              <div className="flex flex-wrap items-baseline gap-4 md:gap-6 mt-2">
                <RevealText text="Laboratory." />
              </div>
            </h1>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
            {/* Form */}
            <FadeIn
              delay={0.1}
              className="bg-brand-surface rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 group transition-all duration-700 relative overflow-hidden ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-100 pointer-events-none" />
              <div className="relative z-10">
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-brand-text mb-8">
                  Request a Quote
                </h2>
                <form
                  className="flex flex-col gap-6"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="group/input">
                    <label
                      htmlFor="company"
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted block mb-3 group-focus-within/input:text-brand-accent transition-colors"
                    >
                      Who are you and how can we reach you? (Company Name)
                    </label>
                    <input
                      id="company"
                      type="text"
                      className="w-full bg-brand-bg/50 border border-brand-border/60 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/50 transition-all hover:border-brand-border"
                    />
                  </div>
                  <div className="group/input">
                    <label
                      htmlFor="email"
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted block mb-3 group-focus-within/input:text-brand-accent transition-colors"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full bg-brand-bg/50 border border-brand-border/60 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/50 transition-all hover:border-brand-border"
                    />
                  </div>
                  <div className="group/input">
                    <label
                      htmlFor="service"
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted block mb-3 group-focus-within/input:text-brand-accent transition-colors"
                    >
                      What are you looking for?
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        className="w-full bg-brand-bg/50 border border-brand-border/60 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/50 transition-all appearance-none hover:border-brand-border cursor-pointer"
                      >
                        <option value="">Select a Service...</option>
                        <option value="print">3D Print on Demand</option>
                        <option value="integration">
                          3D Printing Integration
                        </option>
                        <option value="prototyping">Prototyping</option>
                        <option value="production">Production</option>
                        <option value="consulting">Consulting</option>
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                        <svg
                          className="w-4 h-4 text-brand-muted"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="group/input">
                    <label
                      htmlFor="message"
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted block mb-3 group-focus-within/input:text-brand-accent transition-colors"
                    >
                      Additional notes
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full bg-brand-bg/50 border border-brand-border/60 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/50 transition-all resize-none hover:border-brand-border"
                    ></textarea>
                  </div>
                  <button className="group/btn relative flex items-center justify-center gap-3 overflow-hidden bg-brand-text text-white py-5 rounded-xl font-bold tracking-[0.2em] uppercase text-[10px] font-mono hover:bg-brand-accent hover:shadow-[0_0_40px_-10px_rgba(0,68,255,0.5)] transition-all duration-500 mt-6 w-full">
                    <span className="relative z-10">Send Transmission</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </form>
              </div>
            </FadeIn>

            {/* Details */}
            <FadeIn
              delay={0.2}
              className="flex flex-col justify-between gap-16"
            >
              <div className="space-y-12">
                <div className="group">
                  <div className="flex items-center gap-3 text-brand-text mb-4 group-hover:text-brand-accent transition-colors duration-500">
                    <MapPin className="w-6 h-6" />
                    <h3 className="text-2xl font-bold tracking-tighter">
                      Tbilisi Node 01 (Vake)
                    </h3>
                  </div>
                  <p className="text-brand-muted leading-relaxed max-w-sm font-medium">
                    12 Abashidze Street
                    <br />
                    Tbilisi 0179, Georgia
                    <br />
                    (Visits by appointment only)
                  </p>
                </div>
                <div className="group">
                  <div className="flex items-center gap-3 text-brand-text mb-4 group-hover:text-brand-accent transition-colors duration-500">
                    <Mail className="w-6 h-6" />
                    <h3 className="text-2xl font-bold tracking-tighter">
                      Digital Routing
                    </h3>
                  </div>
                  <p className="text-brand-muted leading-relaxed font-medium">
                    Commissions: lab@3dvinci.space
                    <br />
                    Press: pr@3dvinci.space
                  </p>
                </div>
                <div className="group">
                  <div className="flex items-center gap-3 text-brand-text mb-4 group-hover:text-brand-accent transition-colors duration-500">
                    <Phone className="w-6 h-6" />
                    <h3 className="text-2xl font-bold tracking-tighter">
                      Direct Line
                    </h3>
                  </div>
                  <p className="text-brand-muted leading-relaxed font-medium">
                    +995 555 123 456
                  </p>
                </div>
              </div>

              <div className="aspect-[16/9] rounded-[2.5rem] bg-brand-surface relative overflow-hidden group ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
                <div className="absolute inset-0 bg-brand-text/10 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
                <img referrerPolicy="no-referrer"
                  src={STUDIO_IMAGES.studioObjectVertical}
                  alt="Tbilisi Map"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg flex items-center gap-3 border border-white/50">
                    <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-text">
                      41°43′N 44°47′E
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>
    </>
  );
}
