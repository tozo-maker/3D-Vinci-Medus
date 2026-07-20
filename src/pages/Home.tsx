import React, { useRef, useEffect, useState } from "react";

import { motion, useScroll, useTransform, useSpring } from "motion/react";

import {
  ArrowRight,
  Target,
  Zap,
  HeartHandshake,
  Award,
  Cpu,
} from "lucide-react";

import { Link, useOutletContext } from "react-router-dom";

import { PRODUCTS, STUDIO_IMAGES } from "../data";
import { useProducts } from "../lib/medusa";

import { FadeIn, RevealText } from "../components/Awwwards";

import { SEO } from "../components/SEO";

import { HeroGraphic } from "../components/HeroGraphic";

const HorizontalGallery = ({ products, onSelect }: { products: any[]; onSelect: (p: any) => void }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [maxTranslation, setMaxTranslation] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (!scrollContainerRef.current || !targetRef.current) return;
      const containerWidth = scrollContainerRef.current.scrollWidth;
      const viewportWidth = targetRef.current.clientWidth;
      // Allow scroll padding and spacing to align perfectly to the right border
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
  }, [products]);

  // Framer Motion native useScroll bound to sticky container trigger
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Transform scroll progress (0 to 1) directly into translation coordinate (0 to -maxTranslation)
  const x = useTransform(scrollYProgress, (v) => v * -maxTranslation);
  // Smoothly damp the motion to create a buttery dynamic transition
  const springX = useSpring(x, { damping: 20, stiffness: 90, restDelta: 0.01 });

  return (
    <section
      ref={targetRef}
      className="relative bg-brand-surface w-full"
      style={{ height: maxTranslation > 0 ? `calc(100vh + ${maxTranslation}px)` : '300dvh' }}
    >
      <div className="sticky top-0 h-[100dvh] flex flex-col pt-24 md:pt-32 pb-12 overflow-hidden">
        <div className="max-w-[1800px] mx-auto w-full px-6 md:px-16 mb-8 flex justify-between items-end shrink-0">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase text-brand-text leading-[0.9]">
              Made In <br />{" "}
              <span className="font-serif italic font-normal text-brand-accent">
                Georgia.
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} className="hidden md:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted">
              Scroll horizontally →
            </p>
          </FadeIn>
        </div>

        <div className="flex-1 min-h-0 relative flex items-center">
          <motion.div
            ref={scrollContainerRef}
            style={{ x: springX }}
            className="flex gap-8 md:gap-12 px-6 md:px-16 w-max py-4"
          >
            {products.map((p, i) => (
              <button
                onClick={() => onSelect(p)}
                key={p.id}
                className="group relative shrink-0 text-left flex flex-col w-[75vw] sm:w-[50vw] md:w-[35vw] lg:w-[22vw] max-w-[360px]"
              >
                <div className="relative aspect-[3/4] w-full rounded-[2rem] overflow-hidden mb-6 bg-[#E8E8E8] shadow-sm group-hover:shadow-2xl transition-all duration-700">
                  <img referrerPolicy="no-referrer"
                    src={p.image}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700" />
                </div>
                <div className="flex justify-between items-start w-full px-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted mb-1">
                      0{i + 1} — {p.category}
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold text-brand-text tracking-tight group-hover:text-brand-accent transition-colors truncate max-w-[180px] sm:max-w-[240px]">
                      {p.name}
                    </h3>
                  </div>
                  <div className="text-right pl-4 font-mono">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted mb-1">
                      Price
                    </p>
                    <p className="font-medium text-sm">₾{p.price}</p>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const { setSelectedObject } = useOutletContext<{
    setSelectedObject: (p: any) => void;
  }>();
  const { data: medusaProducts = [] } = useProducts();
  const mappedProducts = React.useMemo(() => {
    if (medusaProducts.length > 0) {
      return medusaProducts.map((mp: any) => ({
        id: mp.id,
        name: mp.title,
        price: mp.price?.calculated_price || 0,
        category: mp.categories?.[0]?.name || 'Hardware',
        image: mp.thumbnail,
        description: mp.description,
      }));
    }
    return PRODUCTS;
  }, [medusaProducts]);

  const galleryProducts = mappedProducts.slice(0, 6);

  return (
    <>
      <SEO
        title="Industrial Grade 3D Printing & Custom Fabrication"
        description="Precision engineered objects for modern spaces. Discover our latest collection of architectural and industrial designs, crafted locally in Tbilisi, Georgia."
        canonical="https://3dvinci.space/"
        type="website"
        keywords={['3D Printing Georgia', 'Additive Manufacturing Tbilisi', '3D Vinci Studio', 'Parametric Design Objects', 'Industrial 3D Printing', 'Bespoke Fabrication Caucasus']}
      />
      <div className="w-full flex flex-col font-sans selection:bg-brand-accent selection:text-white">
        {/* 1. Hero Section - Asymmetrical Typography & Images */}
        <section className="min-h-[100dvh] pt-32 pb-24 px-6 md:px-16 max-w-[1800px] mx-auto w-full flex flex-col justify-between relative">
          <HeroGraphic type="home" className="text-brand-accent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12 md:mt-24">
            <div className="lg:col-span-8 z-10 relative">
              <h1 className="text-10xl font-bold tracking-tighter leading-[0.85] uppercase selection:bg-brand-accent selection:text-white">
                <RevealText text="Print" />
                <RevealText
                  text="The Future"
                  delay={0.1}
                  className="text-brand-muted/20"
                />
                <div className="flex items-center gap-6 md:gap-8 mt-2 md:mt-4">
                  <RevealText text="Today." delay={0.2} />
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 1, type: "spring", damping: 15, stiffness: 100 }}
                    className="hidden md:flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white transition-colors duration-500 cursor-pointer"
                  >
                    <ArrowRight className="w-8 h-8 md:w-10 md:h-10 -rotate-45" />
                  </motion.div>
                </div>
              </h1>
            </div>

            <div className="lg:col-span-4 mt-8 lg:mt-0 flex flex-col gap-10 justify-end h-full md:pb-12">
              <FadeIn delay={0.6}>
                <p className="text-xl md:text-2xl lg:text-[1.75rem] font-medium leading-snug max-w-sm text-brand-text/90">
                  From classrooms to startups, we transform imagination into
                  reality with{" "}
                  <span className="font-serif italic text-brand-accent tracking-wide">
                    uncompromising
                  </span>{" "}
                  3D printing.
                </p>
              </FadeIn>
              <FadeIn delay={0.8} className="flex gap-4">
                <Link
                  to="/services"
                  className="group relative flex items-center justify-center gap-3 overflow-hidden bg-brand-text text-white px-8 py-5 rounded-full font-bold tracking-[0.2em] hover:bg-brand-accent hover:shadow-[0_0_40px_-10px_rgba(0,68,255,0.5)] transition-all duration-500 uppercase text-[10px] font-mono w-max"
                >
                  <span className="relative z-10">Bring Idea to Life</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </FadeIn>
            </div>
          </div>
          <div className="mt-24 w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-12 h-[50dvh] md:h-[65dvh]">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                delay: 0.4,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="md:col-span-2 relative rounded-[2.5rem] overflow-hidden bg-brand-surface group"
            >
              <img referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                src={STUDIO_IMAGES.heroWorkspace}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                alt="Workspace"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-700" />
            </motion.div>

            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                delay: 0.6,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="hidden md:block relative rounded-[2.5rem] overflow-hidden bg-brand-surface group"
            >
              <img referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                src={STUDIO_IMAGES.printerVertical}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                alt="Printer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent p-8 flex flex-col justify-between text-white">
                <div className="font-mono text-[10px] uppercase tracking-widest border border-white/20 rounded-full px-4 py-2 w-max backdrop-blur-md">
                  Equipment
                </div>
                <div className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
                  Next-gen Additive Manufacturing.
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Asymmetric Bento Box Services */}
        <section className="py-32 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 uppercase">
              Capabilities. <br />
              <span className="font-serif italic font-normal text-brand-muted">
                Designed for scale.
              </span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[400px]">
            <FadeIn
              delay={0.1}
              className="md:col-span-8 bg-[#FF5A00] text-white rounded-[2.5rem] p-12 flex flex-col justify-between group hover:scale-[0.98] transition-transform duration-500 relative overflow-hidden cursor-pointer"
            >
              <Link to="/services" className="absolute inset-0 z-20" />
              <div className="z-10 relative">
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-80 bg-white/20 px-4 py-2 rounded-full">
                  Services
                </span>
                <h3 className="text-4xl lg:text-6xl font-bold tracking-tight mt-6 max-w-lg leading-tight">
                  Prototyping to Production Runs.
                </h3>
              </div>
              <div className="z-10 relative flex justify-between items-end">
                <p className="max-w-sm font-medium opacity-90 text-lg leading-relaxed">
                  We deliver precision, speed, and quality with advanced material options.
                </p>
                <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center transition-transform duration-500 group-hover:-rotate-45 shadow-xl">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
              {/* Decorative graphic */}
              <Target className="absolute -right-12 -bottom-12 w-96 h-96 text-white opacity-10 pointer-events-none" />
            </FadeIn>

            <FadeIn
              delay={0.2}
              className="md:col-span-4 bg-[#CCFF00] text-black rounded-[2.5rem] p-12 flex flex-col justify-between group hover:scale-[0.98] transition-transform duration-500 cursor-pointer relative overflow-hidden"
            >
              <Link to="/hardware" className="absolute inset-0 z-20" />
              <div className="absolute top-0 right-0 p-8">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#CCFF00]" />
                </div>
              </div>
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-70 bg-black/10 px-4 py-2 rounded-full border border-black/10">
                  Hardware
                </span>
                <h3 className="text-4xl lg:text-5xl font-bold tracking-tight mt-6 leading-tight">
                  Professional
                  <br />
                  3D Printers.
                </h3>
              </div>
              <p className="font-medium opacity-80 relative z-10 leading-relaxed text-lg">
                Access equipment trusted by specialists.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.3}
              className="md:col-span-4 bg-[#111111] text-white rounded-[2.5rem] overflow-hidden relative group cursor-pointer hover:scale-[0.98] transition-transform duration-500"
            >
              <img referrerPolicy="no-referrer"
                src={STUDIO_IMAGES.materialsLibrary}
                className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"
                alt="Material"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
                <span className="font-mono text-[10px] uppercase tracking-widest bg-white/10 px-4 py-2 rounded-full w-max backdrop-blur-md">
                  Materials
                </span>
                <h3 className="text-3xl font-bold tracking-tight drop-shadow-md">
                  50+ Engineering Polymers
                </h3>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.4}
              className="md:col-span-8 bg-[#7C3AED] text-white rounded-[2.5rem] p-12 flex flex-col justify-between group hover:scale-[0.98] transition-transform duration-500 cursor-pointer relative overflow-hidden"
            >
              <Link to="/hardware" className="absolute inset-0 z-20" />
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-80 bg-white/20 px-4 py-2 rounded-full">
                  Decor
                </span>
                <h3 className="text-4xl lg:text-6xl font-bold tracking-tight mt-6 max-w-lg leading-[1.1]">
                  Parametric Decor.
                </h3>
              </div>
              <div className="relative z-10 flex justify-between items-end">
                <p className="max-w-md font-medium opacity-90 text-lg leading-relaxed">
                  Enhance your space with our collection of mathematically generated, ready-to-print objects.
                </p>
                <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center transition-transform duration-500 group-hover:-rotate-45 shadow-xl">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 3. Horizontal Scroll Gallery */}
        <HorizontalGallery products={galleryProducts} onSelect={setSelectedObject} />

        {/* 3.5. Hands-On Education Section */}
        <section className="py-32 bg-brand-surface text-brand-text border-y border-brand-border/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-architectural-grid opacity-10 pointer-events-none" />
          <div className="max-w-[1800px] mx-auto px-6 md:px-16 w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <FadeIn>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-accent mb-6 block font-bold">
                    04 — STEM & IMPACT
                  </span>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.9] mb-8 text-brand-text">
                    The Power of <br />
                    <span className="font-serif italic font-normal text-brand-accent normal-case">Hands-On</span> <br />
                    Education.
                  </h2>
                  <p className="text-2xl font-serif italic text-brand-accent/95 mb-8 max-w-md">
                    "Real-World Learning, Real-World Results"
                  </p>
                  <p className="text-lg text-brand-muted leading-relaxed font-medium mb-10 max-w-lg">
                    We believe the classroom of tomorrow isn't defined by virtual screens, but by tangible creation. By embedding additive manufacturing into Georgian schools, we bridge the gap between abstract equations and physical realization.
                  </p>
                  <div>
                    <Link
                      to="/journal"
                      className="inline-flex items-center gap-4 border-b-2 border-brand-text pb-2 text-xl font-bold hover:text-brand-accent hover:border-brand-accent transition-colors group"
                    >
                      Read Our Story <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                    </Link>
                  </div>
                </FadeIn>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                <FadeIn delay={0.2} className="bg-white border border-brand-border/60 p-10 rounded-[2.5rem] hover:border-brand-accent/30 hover:shadow-xl transition-all duration-500 flex flex-col justify-between min-h-[380px]">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent font-bold border border-brand-accent/20 px-3 py-1.5 rounded-full">
                      Inclusive Access
                    </span>
                    <h3 className="text-3xl font-bold tracking-tighter uppercase mt-8 mb-4 text-brand-text">
                      Sensory Learning
                    </h3>
                    <p className="text-brand-muted font-medium text-sm leading-relaxed">
                      Custom-designed, 3D printed manipulatives and tactile tools help students with special needs comprehend geometry, architectural spatial scales, and scientific compound structures.
                    </p>
                  </div>
                  <div className="font-mono text-[10px] text-brand-muted uppercase tracking-widest mt-8 font-bold">
                    Active in Tbilisi Classrooms
                  </div>
                </FadeIn>

                <FadeIn delay={0.4} className="bg-white border border-brand-border/60 p-10 rounded-[2.5rem] hover:border-brand-accent/30 hover:shadow-xl transition-all duration-500 flex flex-col justify-between min-h-[380px]">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent font-bold border border-brand-accent/20 px-3 py-1.5 rounded-full">
                      STEM Methodologies
                    </span>
                    <h3 className="text-3xl font-bold tracking-tighter uppercase mt-8 mb-4 text-brand-text">
                      Iterative Physics
                    </h3>
                    <p className="text-brand-muted font-medium text-sm leading-relaxed">
                      Students design, fail, refine, and print architectural models and mechanical components. Seeing a mathematical formula solidify in plastic drives deep mechanical appreciation.
                    </p>
                  </div>
                  <div className="font-mono text-[10px] text-brand-muted uppercase tracking-widest mt-8 font-bold">
                    Next-Gen Skillsets
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Large Text Immersive Section */}
        <section className="py-32 px-6 md:px-16 max-w-[1800px] mx-auto w-full text-center flex flex-col items-center">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-muted mb-8">
              The Vinci Difference
            </p>
          </FadeIn>
          <h2 className="text-8xl font-bold tracking-tighter leading-[0.9] uppercase max-w-6xl">
            <RevealText text="Small Team." />
            <RevealText
              text="Huge Impact."
              delay={0.1}
              className="font-serif italic text-brand-accent normal-case"
            />
          </h2>
          <FadeIn delay={0.4} className="mt-16">
            <Link
              to="/about"
              className="inline-flex items-center gap-4 border-b-2 border-brand-text pb-2 text-xl font-bold hover:text-brand-accent hover:border-brand-accent transition-colors"
            >
              Read Our Story <ArrowRight className="w-6 h-6" />
            </Link>
          </FadeIn>
        </section>

        {/* 5. Minimalist Footer Teaser */}
        <section className="border-t border-brand-border bg-brand-surface py-32 px-6 md:px-16">
          <div className="max-w-[1800px] mx-auto flex flex-col items-center text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase">
                Ready to create?
              </h2>
              <p className="mt-8 text-xl text-brand-muted font-medium max-w-2xl mx-auto">
                Your vision deserves more than a sketch. Let's engineer it into
                reality.
              </p>
              <div className="mt-12">
                <Link
                  to="/contact"
                  className="bg-brand-text text-white px-10 py-5 rounded-full font-bold tracking-wide hover:bg-brand-accent transition-colors duration-300 shadow-lg text-lg uppercase font-mono text-xs"
                >
                  Initiate Project
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>
    </>
  );
}
