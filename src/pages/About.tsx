import React from "react";
import { Heart, FastForward, Headphones, Lightbulb, ArrowRight, Compass, Settings, Zap } from "lucide-react";
import { FadeIn, RevealText } from "../components/Awwwards";
import { SEO } from "../components/SEO";
import { HeroGraphic } from "../components/HeroGraphic";
import { Link } from "react-router-dom";
import { STUDIO_IMAGES } from "../data";

export default function About() {
  return (
    <>
      <SEO
        title="About Our Studio | Additive Craftsmanship Manifesto"
        description="Learn about the 3D Vinci team, our specialized Tbilisi fabrication laboratory, our material compounding research, and our spatial philosophy."
        canonical="https://3dvinci.space/about"
        type="website"
        keywords={['About 3D Vinci', 'Fabrication laboratory Tbilisi', 'Georgia design collective', 'additive manufacturing craftsmanship', 'additive design manifesto']}
      />
      <div className="w-full pb-32 selection:bg-brand-accent selection:text-white">
        <section className="pt-32 pb-16 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
          <HeroGraphic type="about" className="text-brand-accent" />

          <FadeIn className="max-w-4xl relative z-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-border"></span>
              Discover Our Journey
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.85] mb-12 relative">
              <RevealText text="Making Ideas" />
              <div className="flex flex-wrap items-baseline gap-4 md:gap-6 mt-2">
                <RevealText text="Real." />
                <RevealText
                  text="Built to Last."
                  delay={0.1}
                  className="font-serif italic normal-case text-brand-accent tracking-normal"
                />
              </div>
            </h1>
            <p className="text-xl md:text-3xl text-brand-text/80 leading-snug font-medium max-w-3xl">
              3D Vinci is a creative 3D printing studio dedicated to making
              ideas real—accessible, functional, and built to last. We design
              and deliver innovative, design-focused solutions for homes,
              schools, and workplaces.
            </p>
          </FadeIn>
        </section>

        <section className="px-6 md:px-16 max-w-[1800px] mx-auto w-full py-16">
          <FadeIn
            delay={0.2}
            className="aspect-[16/9] md:aspect-[21/9] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-brand-surface relative group ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img referrerPolicy="no-referrer"
              src={STUDIO_IMAGES.designerWorkshop}
              alt="Laboratory"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
            />
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-y-4 group-hover:translate-y-0 text-white">
              <span className="font-mono text-[10px] uppercase tracking-widest border border-white/20 rounded-full px-4 py-2 backdrop-blur-md mb-4 inline-block">
                Laboratory 01
              </span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight drop-shadow-md">Tbilisi Prototyping Hub</h3>
            </div>
          </FadeIn>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto w-full py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
            <FadeIn className="sticky top-40">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-brand-border"></span>
                Our Ethos
              </span>
              <h3 className="text-5xl md:text-6xl font-bold tracking-tighter uppercase mb-8 leading-[0.9]">
                The Vinci <br />{" "}
                <span className="font-serif italic text-brand-accent normal-case tracking-normal">
                  Difference
                </span>
              </h3>
              <div className="space-y-6 text-xl md:text-2xl text-brand-text/80 leading-snug font-medium max-w-lg">
                <p>
                  3D Vinci isn’t a faceless tech company — it’s a family project
                  that grew into a shared mission. We’re a small, close-knit team
                  built on curiosity, persistence, and a lot of trial and error.
                </p>
                <p className="text-brand-muted">
                  That journey shapes how we work today, and it’s why we care as
                  much about the people behind the ideas as we do about the ideas
                  themselves.
                </p>
              </div>
              
              <div className="mt-12 flex gap-4">
                <Link
                  to="/services"
                  className="group relative flex items-center justify-center gap-3 overflow-hidden bg-brand-surface border border-brand-border/40 text-brand-text px-8 py-5 rounded-full font-bold tracking-[0.2em] hover:bg-brand-text hover:text-white transition-all duration-500 uppercase text-[10px] font-mono w-max shadow-sm"
                >
                  <span className="relative z-10">Explore Services</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </FadeIn>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-12 lg:pt-0">
              {[
                {
                  icon: Compass,
                  title: "Precision That Inspires",
                  desc: "Every print handled by experts, down to the finest detail.",
                  delay: 0.1
                },
                {
                  icon: Zap,
                  title: "Fast & Reliable",
                  desc: "A team that delivers seamlessly—with quality, consistency, and care.",
                  delay: 0.2
                },
                {
                  icon: Headphones,
                  title: "Always Supported",
                  desc: "We believe in responsive, human support—available when you need it.",
                  delay: 0.3
                },
                {
                  icon: Lightbulb,
                  title: "Focused on You",
                  desc: "Every product begins and ends with the user in mind.",
                  delay: 0.4
                }
              ].map((feature, i) => (
                <FadeIn
                  key={i}
                  delay={feature.delay}
                  className="bg-brand-surface rounded-[2rem] p-8 md:p-10 hover:bg-[#18181B] hover:text-white transition-all duration-500 group ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] hover:shadow-2xl cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <feature.icon className="w-8 h-8 md:w-10 md:h-10 text-brand-text group-hover:text-brand-accent mb-12 transition-colors duration-500" />
                    <div>
                      <h4 className="font-bold text-2xl tracking-tighter mb-4 leading-tight">
                        {feature.title}
                      </h4>
                      <p className="text-brand-muted group-hover:text-white/70 transition-colors font-medium">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto w-full py-16">
          <FadeIn className="bg-brand-text rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-accent/20 via-brand-text to-brand-text opacity-50"></div>
            <div className="relative z-10 text-white">
              <svg className="w-12 h-12 mx-auto mb-8 text-brand-accent/50" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="font-serif italic text-3xl md:text-5xl lg:text-6xl tracking-tight leading-snug max-w-4xl mx-auto mb-12">
                "3D Vinci consistently delivers high-quality designs that are
                both creative and practical. Their professionalism and
                reliability make them a trusted partner."
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-surface/20 border border-white/20"></div>
                <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-brand-muted">
                  <span className="text-white font-bold tracking-widest block mb-1">Mariam G.</span>
                  Customer
                </p>
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </>
  );
}
