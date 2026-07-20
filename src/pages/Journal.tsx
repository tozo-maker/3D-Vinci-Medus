import React from "react";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn, RevealText } from "../components/Awwwards";
import { SEO } from "../components/SEO";
import { HeroGraphic } from "../components/HeroGraphic";
import { proxyImageUrl } from "../data";

export default function Journal() {
  const articles = [
    {
      id: 1,
      title:
        "Global Hype vs. Georgian Reality: Why the Anycubic Kobra S1 Combo is the Smartest Choice",
      category: "Product Recommendation",
      date: "NOVEMBER 21, 2025",
      author: "Alex",
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200",
      excerpt:
        "An honest look at the hardware making waves globally, and why it perfectly aligns with the manufacturing needs of our local creators and businesses.",
    },
    {
      id: 2,
      title:
        "Creating Truly Inclusive Classrooms: The Potential of 3D Printing for Special Needs Students",
      category: "Integration Recommendation",
      date: "JANUARY 22, 2026",
      author: "Natia",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200",
      excerpt:
        "How custom-designed, 3D printed manipulatives and sensory tools are changing the way educators build accessible environments for all students.",
    },
    {
      id: 3,
      title:
        "Fast Fashion’s New Accomplice: When 3D Printing Learns to Move Fast",
      category: "3D Printing in Media",
      date: "MARCH 20, 2026",
      author: "Ana",
      image:
        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200",
      excerpt:
        "Examining the intersection of rapid additive manufacturing and the fashion industry, and the environmental implications of high-speed printing.",
    },
    {
      id: 4,
      title:
        "A Practical Guide to TPU Filament: Pros, Cons, and How It Compares",
      category: "Product Review",
      date: "NOVEMBER 16, 2025",
      author: "Niku",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
      excerpt:
        "Everything you need to know about printing with flexible materials. From bed adhesion tricks to designing for flexibility.",
    },
    {
      id: 5,
      title: "Women in 3D Printing and STEM",
      category: "Personal Story",
      date: "MARCH 7, 2026",
      author: "Ana",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200",
      excerpt:
        "Highlighting the voices and innovations of women leading the charge in additive manufacturing and engineering.",
    },
  ];

  return (
    <>
      <SEO
        title="Journal, Material Science Insights & Chronicles"
        description="Technical articles, structural testing diaries, material compound breakdowns, and studio stories from the cutting edge of additive manufacturing in Tbilisi, Georgia."
        canonical="https://3dvinci.space/journal"
        type="article"
        keywords={['Material Science Blog', '3D Printing Chronicles', 'Additive Manufacturing Tbilisi Research', 'PLA Carbon Fiber Testing', 'Studio Diaries Georgia', '3D Vinci Journal']}
      />
      <div className="w-full pb-32 selection:bg-brand-accent selection:text-white">
        <section className="pt-32 pb-16 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
<HeroGraphic type="journal" className="text-brand-accent" />

          <FadeIn className="mb-24 relative z-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-border"></span>
              The Journal
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.85] relative">
              <RevealText text="Thoughts on" />
              <div className="flex flex-wrap items-baseline gap-4 md:gap-6 mt-2">
                <RevealText text="Design & Tech." />
              </div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-text/80 leading-snug mt-12 max-w-3xl font-medium">
              Here, we explore the fascinating world of 3D printing, design
              innovations, and other related stuff together. Whether you're a
              seasoned expert or just starting your journey, you and your
              opinions are very welcome.
            </p>
          </FadeIn>

          <div className="flex flex-col gap-24 md:gap-32">
            {articles.map((article, i) => (
              <FadeIn delay={i * 0.1} key={article.id}>
                <article className="flex flex-col md:flex-row gap-12 lg:gap-24 group cursor-pointer items-center bg-brand-surface/30 md:bg-transparent rounded-[2rem] md:rounded-none p-6 md:p-0 ring-1 ring-brand-border/20 md:ring-0">
                  <div
                    className={`w-full md:w-[45%] ${i % 2 !== 0 ? "md:order-2" : ""}`}
                  >
                    <div className="aspect-[4/3] rounded-[2rem] md:rounded-[3rem] bg-brand-surface overflow-hidden relative shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] ring-1 ring-brand-border/40 group-hover:shadow-2xl transition-all duration-700">
                      <div className="absolute inset-0 bg-brand-text/5 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
                      <img referrerPolicy="no-referrer"
                        src={proxyImageUrl(article.image)}
                        alt={article.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
                      />
                    </div>
                  </div>
                  <div
                    className={`w-full md:w-[55%] flex flex-col justify-center ${i % 2 !== 0 ? "md:order-1" : ""}`}
                  >
                    <div className="flex flex-wrap items-center gap-4 mb-8">
                      <span className="bg-brand-text text-white px-4 py-2 rounded-full font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
                        {article.category}
                      </span>
                      <span className="font-mono text-[10px] text-brand-muted uppercase tracking-[0.2em] font-bold">
                        {article.date} · BY {article.author}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text mb-8 group-hover:text-brand-accent transition-colors duration-500 leading-[1.1] uppercase">
                      {article.title}
                    </h2>
                    <p className="text-xl text-brand-muted leading-relaxed max-w-xl mb-10 font-medium group-hover:text-brand-text transition-colors duration-500">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-brand-text font-bold text-[10px] tracking-[0.2em] uppercase font-mono group-hover:text-brand-accent transition-colors duration-500 bg-brand-surface/50 w-max px-6 py-3 rounded-full border border-brand-border/50 group-hover:border-brand-accent/30">
                      Read Dispatch{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
