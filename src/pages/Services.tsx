import React from "react";
import { Box, Layers, Cpu, Wrench, GraduationCap, ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn, RevealText } from "../components/Awwwards";
import { SEO } from "../components/SEO";
import { HeroGraphic } from "../components/HeroGraphic";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      icon: (
        <Layers className="w-10 h-10 mb-8 text-brand-text group-hover:text-brand-accent transition-colors duration-500" />
      ),
      title: "3D Print on Demand",
      desc: "Professional-grade additive manufacturing tailored precisely to personalized needs. Perfect for individual creators, hobbyists, and unique projects requiring high-quality prints and fast turnaround.",
    },
    {
      icon: (
        <GraduationCap className="w-10 h-10 mb-8 text-brand-text group-hover:text-brand-accent transition-colors duration-500" />
      ),
      title: "Education & Integration",
      desc: "Creating interactive, project-based environments. We provide teacher training, curriculum integration, and hardware support to empower students to explore and learn with confidence.",
    },
    {
      icon: (
        <Cpu className="w-10 h-10 mb-8 text-brand-text group-hover:text-brand-accent transition-colors duration-500" />
      ),
      title: "Prototyping",
      desc: "Tailored for design studios and R&D teams. We bridge the gap between digital models and physical performance, enabling rapid iteration, design validation, and material testing.",
    },
    {
      icon: (
        <Box className="w-10 h-10 mb-8 text-brand-text group-hover:text-brand-accent transition-colors duration-500" />
      ),
      title: "Production Runs",
      desc: "Converting digital designs into commercially ready products. From bridge and low-volume production to custom tooling and jigs, we deliver quality parts at scale.",
    },
    {
      icon: (
        <Wrench className="w-10 h-10 mb-8 text-brand-text group-hover:text-brand-accent transition-colors duration-500" />
      ),
      title: "Consulting & Installation",
      desc: "Standalone consulting for clients who already own equipment. We refine models, optimize workflows, and deliver, install, and calibrate your 3D printing hardware.",
    },
  ];

  return (
    <>
      <SEO
        title="Professional 3D Printing & Industrial Design Services"
        description="Professional-grade additive manufacturing, rapid functional prototyping, custom CAD modeling, and industrial short-run production tailored to your engineering or aesthetic needs."
        canonical="https://3dvinci.space/services"
        type="service"
        serviceData={{
          name: "Industrial 3D Printing & Design Optimization",
          description: "High-precision additive manufacturing, structural testing, and custom material compounding for architectural, artistic, and functional projects.",
          providerName: "3D Vinci Studio",
          areaServed: "Tbilisi, Georgia & Caucasus Region"
        }}
        keywords={['3D Printing Services Georgia', 'Tbilisi FDM 3D printing', 'custom CAD prototyping', 'industrial design Tbilisi', 'rapid prototyping Georgia', 'material compounding']}
      />
      <div className="w-full flex flex-col pb-32 selection:bg-brand-accent selection:text-white">
        <section className="pt-32 pb-24 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
          <HeroGraphic type="services" className="text-brand-accent" />

          <FadeIn className="max-w-4xl mb-24 relative z-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-border"></span>
              Laboratory Capabilities
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.85] mb-8 relative">
              <RevealText text="Ready to Start" />
              <div className="flex flex-wrap items-baseline gap-4 md:gap-6 mt-2">
                <RevealText text="Your Project?" />
              </div>
            </h1>
            <p className="text-xl md:text-3xl text-brand-text/80 leading-snug mt-12 font-medium max-w-3xl">
              Take a look at our services and find out exactly what we can do
              for you. We provide end-to-end 3D printing integration and
              on-demand fabrication.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <FadeIn
                delay={i * 0.1}
                key={i}
                className="bg-brand-surface rounded-[2rem] p-10 hover:bg-[#18181B] hover:text-white transition-all duration-500 group flex flex-col justify-between ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] hover:shadow-2xl cursor-pointer relative overflow-hidden h-[400px]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="relative z-10">
                  {service.icon}
                  <h3 className="text-3xl lg:text-4xl font-bold tracking-tighter mb-4 leading-tight">
                    {service.title}
                  </h3>
                </div>
                <div className="relative z-10">
                  <p className="text-brand-muted group-hover:text-white/70 transition-colors leading-relaxed font-medium mb-6">
                    {service.desc}
                  </p>
                  <div className="w-12 h-12 rounded-full bg-brand-border/50 text-brand-text group-hover:bg-white/10 group-hover:text-white flex items-center justify-center transition-all duration-500 backdrop-blur-sm">
                    <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
          <FadeIn className="bg-brand-text text-white rounded-[3rem] p-12 md:p-24 lg:p-32 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-16 overflow-hidden relative group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-brand-accent/20 via-brand-text to-brand-text opacity-50 transition-opacity duration-1000 pointer-events-none"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay pointer-events-none"></div>
            
            <div className="max-w-2xl relative z-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-white/20"></span>
                Start Fabrication
              </span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase mb-8 group-hover:text-brand-accent transition-colors duration-700 leading-[0.9]">
                Initiate a <br />
                <span className="font-serif italic normal-case tracking-normal">
                  Commission
                </span>
              </h2>
              <p className="text-white/70 text-xl md:text-2xl leading-snug font-medium group-hover:text-white transition-colors duration-700">
                Send us your DXF, STL, or STEP files for an immediate
                consultation. We guarantee precision tolerance and ethical
                material sourcing. Your vision deserves more than a sketch.
                Let’s make it real together.
              </p>
            </div>
            <div className="relative z-10 flex flex-col gap-6">
              <a
                href="mailto:lab@3dvinci.space"
                className="group/btn relative flex items-center justify-center gap-3 overflow-hidden bg-white text-brand-text px-10 py-6 rounded-full font-bold tracking-[0.2em] hover:bg-brand-accent hover:text-white hover:shadow-[0_0_40px_-10px_rgba(0,68,255,0.5)] transition-all duration-500 uppercase text-xs font-mono w-max"
              >
                <span className="relative z-10">Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
              </a>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 text-center">
                Usually responds within 2 hours
              </p>
            </div>
          </FadeIn>
        </section>
      </div>
    </>
  );
}
