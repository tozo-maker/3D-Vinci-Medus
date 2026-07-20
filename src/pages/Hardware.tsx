import React, { useState, useMemo, useRef } from "react";
import { useOutletContext } from "react-router-dom";

import { PRODUCTS, Product } from "../data";
import { useProducts } from "../lib/medusa";

import { RevealText } from "../components/Awwwards";
import { SEO } from "../components/SEO";
import { 
  Search, ChevronLeft, ChevronRight, 
  MessageCircle, Zap, ShieldCheck, Leaf, Package, RefreshCw,
  Printer, Dna, Mouse, PenTool, LayoutGrid, Smartphone, Laptop, AudioLines, Plus, Gift, CheckCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Subcomponents ---

const ScrollArrow = ({ direction, onClick, disabled }: { direction: 'left'|'right', onClick: () => void, disabled?: boolean }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`absolute top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#F5F5F7]/80 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-brand-border flex items-center justify-center text-brand-text hover:bg-white hover:scale-105 transition-all duration-300 disabled:opacity-0 disabled:pointer-events-none opacity-0 group-hover:opacity-100 focus:opacity-100 ${direction === 'left' ? 'left-4 md:left-8' : 'right-4 md:right-8'}`}
    aria-label={`Scroll ${direction}`}
  >
    {direction === 'left' ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
  </button>
);

const ProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    className="group cursor-pointer flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-full border border-brand-border/40 hover:border-brand-accent/30"
  >
    <div className="w-full aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-8 transition-colors duration-500">
      <img referrerPolicy="no-referrer"
        loading="lazy"
        src={product.image}
        alt={product.name}
        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
      />
    </div>
    <div className="p-6 md:p-8 flex flex-col flex-1">
      <div className="flex flex-col gap-1 mb-4">
         <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em]">{product.category}</span>
         <h3 className="text-xl md:text-2xl font-bold tracking-tight text-brand-text leading-tight group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>
      </div>
      <div className="mt-auto pt-4 flex flex-col items-start gap-4">
         <p className="font-mono text-sm font-bold text-brand-text">
          ₾{product.price.toFixed(2)}
        </p>
        <span className="text-xs font-mono uppercase tracking-widest font-bold border border-brand-border text-brand-text px-6 py-3 rounded-full group-hover:bg-brand-text group-hover:text-brand-surface transition-colors duration-300">
           Buy
        </span>
      </div>
    </div>
  </div>
);

const LatestCard = ({ product, onClick, dark }: { product: any, onClick: () => void, dark?: boolean }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    className={`snap-start shrink-0 w-[320px] md:w-[400px] rounded-[2rem] p-8 md:p-10 flex flex-col h-[450px] md:h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer ${dark ? 'bg-brand-text text-brand-surface' : 'bg-white text-brand-text'}`}
  >
    <div className="z-10 relative flex flex-col items-start">
      <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ${dark ? 'text-brand-surface/70' : 'text-brand-muted'}`}>NEW</span>
      <h3 className={`text-2xl md:text-3xl font-bold tracking-tight group-hover:text-brand-accent transition-colors ${dark ? 'text-brand-surface' : 'text-brand-text'}`}>{product.name}</h3>
      <p className={`font-mono text-xs mt-2 font-bold uppercase ${dark ? 'text-brand-surface/70' : 'text-brand-muted'}`}>From ₾{product.price.toFixed(2)}</p>
    </div>
    <img referrerPolicy="no-referrer" loading="lazy" src={product.image} className="absolute bottom-0 right-0 w-[90%] h-[90%] object-contain translate-x-4 translate-y-12 group-hover:scale-105 transition-transform duration-700" alt={product.name} />
  </div>
);

const AppleProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    className="snap-start shrink-0 w-[280px] md:w-[320px] bg-white rounded-[2rem] p-8 flex flex-col h-[400px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer"
  >
    <div className="w-full h-[200px] relative mb-6">
      <img referrerPolicy="no-referrer" loading="lazy" src={product.image} className="absolute inset-0 w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" alt={product.name} />
    </div>
    <div className="flex flex-col flex-1 items-start justify-end text-left">
      <span className="font-mono text-[10px] font-bold text-[#FF5A00] uppercase tracking-[0.2em] mb-2">Free Engraving</span>
      <h3 className="text-lg md:text-xl font-bold text-brand-text tracking-tight group-hover:text-brand-accent transition-colors mb-2 line-clamp-2">{product.name}</h3>
      <p className="font-mono text-sm text-brand-text font-bold uppercase">₾{product.price.toFixed(2)}</p>
    </div>
  </div>
);

const ApplePromoCard = ({ title, subtitle, bgImage, textColor = 'text-brand-text' }: { title: string, subtitle: string, bgImage: string, textColor?: string }) => (
  <div
    className="snap-start shrink-0 w-[280px] md:w-[320px] bg-white rounded-[2rem] p-8 flex flex-col h-[400px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer"
  >
    <div className="z-10 relative flex flex-col items-start mb-auto">
      <h3 className={`text-2xl md:text-3xl font-bold tracking-tight mb-2 ${textColor}`}>{title}</h3>
      <p className={`text-sm font-medium ${textColor} opacity-80`}>{subtitle}</p>
    </div>
    <img referrerPolicy="no-referrer" loading="lazy" src={bgImage} className="absolute bottom-0 left-0 w-full h-[60%] object-contain group-hover:scale-105 transition-transform duration-700 pb-4 px-4" alt={title} />
  </div>
);

const CategoryNav = ({ active, onSelect }: { active: string, onSelect: (c: string) => void }) => {
  const categories = [
    { id: "All", name: "All", icon: <LayoutGrid className="w-8 h-8 md:w-10 md:h-10 mb-3" /> },
    { id: "3D Printers", name: "3D Printers", icon: <Printer className="w-8 h-8 md:w-10 md:h-10 mb-3" /> },
    { id: "Filaments", name: "Filaments", icon: <Dna className="w-8 h-8 md:w-10 md:h-10 mb-3" /> },
    { id: "Accessories", name: "Accessories", icon: <Mouse className="w-8 h-8 md:w-10 md:h-10 mb-3" /> },
    { id: "Tools", name: "Tools", icon: <PenTool className="w-8 h-8 md:w-10 md:h-10 mb-3" /> }
  ];

  return (
    <div className="flex gap-8 md:gap-12 overflow-x-auto pb-6 no-scrollbar snap-x px-6 md:px-16 max-w-[1800px] mx-auto pt-8 md:pt-16 items-start">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`snap-start shrink-0 flex flex-col items-center group focus:outline-none transition-all duration-300 ${active === cat.id ? 'text-brand-text scale-105' : 'text-brand-muted hover:text-brand-text'}`}
        >
          {cat.icon}
          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest">{cat.name}</span>
        </button>
      ))}
    </div>
  )
}

const ProductCarousel = ({ title, subtitle, children }: { title: string, subtitle: string, children: React.ReactNode }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'left'|'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 600 : 300;
      scrollRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-16 md:py-24 group relative">
       <div className="px-6 md:px-16 max-w-[1800px] mx-auto mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
          <span className="text-brand-text">{title}</span> <span className="text-brand-muted">{subtitle}</span>
        </h2>
      </div>
      <div className="relative">
        <ScrollArrow direction="left" onClick={() => scroll('left')} />
        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 md:px-16 pb-12 pt-4"
        >
          {children}
        </div>
        <ScrollArrow direction="right" onClick={() => scroll('right')} />
      </div>
    </div>
  )
}

const DifferenceSection = () => {
  const differences = [
    { title: "Custom manufacturing on demand.", icon: <Zap className="w-8 h-8 mb-4" />, color: "bg-[#CCFF00]", text: "text-black" },
    { title: "Fast and reliable shipping across Georgia.", icon: <Package className="w-8 h-8 mb-4" />, color: "bg-[#7C3AED]", text: "text-white" },
    { title: "Sustainable materials and eco-friendly packaging.", icon: <Leaf className="w-8 h-8 mb-4" />, color: "bg-[#F3F4F6]", text: "text-black" },
    { title: "Expert support and hardware consultation.", icon: <MessageCircle className="w-8 h-8 mb-4" />, color: "bg-[#111111]", text: "text-white" },
    { title: "Secure payments and buyer protection.", icon: <ShieldCheck className="w-8 h-8 mb-4" />, color: "bg-[#FF5A00]", text: "text-white" },
    { title: "Easy returns and replacements.", icon: <RefreshCw className="w-8 h-8 mb-4" />, color: "bg-white border border-brand-border", text: "text-brand-text" },
  ];

  return (
    <ProductCarousel title="The 3D Vinci difference." subtitle="Even more reasons to shop with us.">
      {differences.map((diff, i) => (
        <div key={i} className={`snap-start shrink-0 w-[280px] md:w-[320px] h-[300px] md:h-[320px] rounded-[2.5rem] p-8 md:p-10 flex flex-col shadow-sm ${diff.color} hover:scale-[1.02] hover:shadow-xl transition-all duration-300`}>
           <div className={diff.text}>{diff.icon}</div>
           <h3 className={`text-2xl md:text-3xl font-bold leading-tight mt-auto ${diff.text}`}>
             {diff.title}
           </h3>
        </div>
      ))}
    </ProductCarousel>
  )
}

export default function Hardware() {
  const { setSelectedObject } = useOutletContext<{
    setSelectedObject: (p: Product | null) => void;
  }>();
  const [shopFilter, setShopFilter] = useState("All");

  const { data: medusaProducts = [] } = useProducts();
  
  // Create mapping logic to fit the specific hardware categories requested
  const mappedProducts = useMemo(() => {
    if (medusaProducts.length > 0) {
      return medusaProducts.map((mp: any) => {
         let cat = mp.categories?.[0]?.name || 'Accessories';
         // Map generic medusa categories to our specific ones if needed, or assume they are mapped in Medusa.
         if (['Hardware', 'Organizers'].includes(cat)) cat = 'Accessories';
         return {
            id: mp.id,
            name: mp.title,
            price: mp.price?.calculated_price || 0,
            category: cat,
            image: mp.thumbnail,
            description: mp.description,
         };
      });
    }
    
    // Fallback static data mapping if Medusa is empty
    return PRODUCTS.map(p => {
       let cat: string = p.category;
       if (cat === 'Hardware') cat = 'Tools';
       if (cat === 'Decor') cat = 'Accessories';
       if (cat === 'Filament') cat = 'Filaments';
       return { ...p, category: cat };
    });
  }, [medusaProducts]);

  const filteredProducts = useMemo(() => {
    if (shopFilter === "All") return mappedProducts;
    return mappedProducts.filter((p: any) => p.category === shopFilter);
  }, [shopFilter, mappedProducts]);

  const latestProducts = useMemo(() => mappedProducts.slice(0, 5), [mappedProducts]);

  const scrollRefLatest = useRef<HTMLDivElement>(null);
  const scrollLatest = (dir: 'left'|'right') => {
    if (scrollRefLatest.current) {
      const scrollAmount = window.innerWidth > 768 ? 600 : 300;
      scrollRefLatest.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEO
        title="Store - Engineered Hardware & Parametric Organizers"
        description="Browse our curated collection of 3D Printers, Filaments, Accessories, and Tools."
        canonical="https://3dvinci.space/hardware"
        type="collection"
        collectionData={{
          name: "Engineered Hardware Catalog",
          description: "Browse our curated collection of 3D Printers, Filaments, Accessories, and Tools.",
          items: filteredProducts
        }}
        keywords={['3D Printers Georgia', 'Filaments Tbilisi', '3D Printed Desktop Accessories', 'Modular Hardware Designs', 'Generative Design Objects', '3D Vinci Catalog']}
      />
      <div className="w-full bg-[#F5F5F7] min-h-screen pb-32 font-sans text-brand-text selection:bg-brand-accent selection:text-white pt-24 md:pt-32 relative">
        <div className="absolute inset-0 bg-architectural-grid opacity-10 pointer-events-none" />
        
        {/* Hero Section */}
        <div className="pt-8 md:pt-16 pb-4 px-6 md:px-16 max-w-[1800px] mx-auto w-full relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-brand-text">
              Store.
            </h1>
            <div className="flex flex-col lg:items-end lg:text-right gap-2 max-w-sm">
               <p className="text-xl md:text-2xl font-semibold text-brand-text leading-snug">
                 Precision engineered for your workspace.
               </p>
               <div className="flex flex-col lg:items-end gap-1 mt-2 text-sm">
                 <a href="https://3dvinci.space/shop/" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline font-medium flex items-center gap-1"><MessageCircle className="w-4 h-4"/> Ask a Specialist</a>
                 <a href="https://3dvinci.space/shop/" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline font-medium flex items-center gap-1"><CheckCircle className="w-4 h-4"/> Book a consultation</a>
               </div>
            </div>
          </div>
        </div>

        {/* Categories Nav */}
        <div className="relative z-10">
          <CategoryNav active={shopFilter} onSelect={setShopFilter} />
        </div>

        {/* Content based on filter */}
        <div className="relative z-10">
          {shopFilter === "All" ? (
            <>
              {/* The Latest */}
              <div className="py-16 md:py-24 group relative">
                 <div className="px-6 md:px-16 max-w-[1800px] mx-auto mb-8 md:mb-12">
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                    <span className="text-brand-text">The latest.</span> <span className="text-brand-muted">Take a look at what's new, right now.</span>
                  </h2>
                </div>
                <div className="relative">
                  <ScrollArrow direction="left" onClick={() => scrollLatest('left')} />
                  <div 
                    ref={scrollRefLatest}
                    className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 md:px-16 pb-12 pt-4"
                  >
                    {latestProducts.map((p: any, i: number) => (
                      <LatestCard key={i} product={p} dark={i % 2 === 1} onClick={() => window.open('https://3dvinci.space/shop/', '_blank')} />
                    ))}
                  </div>
                  <ScrollArrow direction="right" onClick={() => scrollLatest('right')} />
                </div>
              </div>

              {/* Help is here */}
              <div className="py-16 md:py-24 group relative">
                 <div className="px-6 md:px-16 max-w-[1800px] mx-auto mb-8 md:mb-12">
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                    <span className="text-brand-text">Help is here.</span> <span className="text-brand-muted">Whenever and however you need it.</span>
                  </h2>
                </div>
                <div className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 md:px-16 pb-12 pt-4">
                   <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer justify-start items-start text-left">
                      <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Studio Specialist</span>
                      <h3 className="text-3xl md:text-4xl font-bold text-brand-text tracking-tight leading-tight">Shop one on one with a Specialist.</h3>
                      <p className="text-brand-text/80 mt-2 font-medium">Online or in the studio.</p>
                      <MessageCircle className="w-24 h-24 text-brand-text mt-auto group-hover:scale-110 transition-transform duration-500 self-center" />
                   </div>
                   <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer justify-start items-start text-left">
                      <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Today at 3D Vinci</span>
                      <h3 className="text-3xl md:text-4xl font-bold text-brand-text tracking-tight leading-tight">Join free sessions at the Studio.</h3>
                      <p className="text-brand-text/80 mt-2 font-medium">Learn about the latest features and how to use our devices.</p>
                      <Zap className="w-24 h-24 text-brand-accent mt-auto group-hover:scale-110 transition-transform duration-500 self-center" />
                   </div>
                   <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer justify-start items-start text-left">
                      <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Enterprise</span>
                      <h3 className="text-3xl md:text-4xl font-bold text-brand-text tracking-tight leading-tight">Hardware for your business.</h3>
                      <p className="text-brand-text/80 mt-2 font-medium">Explore bulk pricing and custom solutions.</p>
                      <ShieldCheck className="w-24 h-24 text-brand-text mt-auto group-hover:scale-110 transition-transform duration-500 self-center" />
                   </div>
                </div>
              </div>

              <DifferenceSection />

              <ProductCarousel title="Accessories." subtitle="Essentials that pair perfectly with your workspace.">
                <ApplePromoCard 
                   title="Here and wow." 
                   subtitle="The accessories you love. In a fresh mix of materials." 
                   bgImage={mappedProducts.find((p: any) => p.category === 'Accessories')?.image || ''} 
                />
                {mappedProducts.filter((p: any) => p.category === 'Accessories').map((p: any, i: number) => (
                  <AppleProductCard key={i} product={p} onClick={() => window.open('https://3dvinci.space/shop/', '_blank')} />
                ))}
              </ProductCarousel>

              <ProductCarousel title="Filaments." subtitle="Unparalleled choices for rich, high-quality prints.">
                <ApplePromoCard 
                   title="Get 3 months of Filament Club free." 
                   subtitle="Included with the purchase of select 3D Printers." 
                   bgImage={mappedProducts.find((p: any) => p.category === 'Filaments')?.image || ''} 
                />
                {mappedProducts.filter((p: any) => p.category === 'Filaments').map((p: any, i: number) => (
                  <AppleProductCard key={i} product={p} onClick={() => window.open('https://3dvinci.space/shop/', '_blank')} />
                ))}
              </ProductCarousel>

              <ProductCarousel title="The 3D Vinci experience." subtitle="Do even more with our products and services.">
                <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-white rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer text-center items-center justify-center">
                  <h3 className="text-3xl font-bold mb-4">Parametric Design.</h3>
                  <p className="text-lg text-brand-text/80">Create, communicate, and get things done effortlessly.</p>
                  <Dna className="w-32 h-32 text-brand-text mt-8 opacity-20 group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-white rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer text-center items-center justify-center">
                  <h3 className="text-3xl font-bold mb-4">Join the fun at 3D Vinci Camp.</h3>
                  <p className="text-lg text-brand-text/80">Create a helpful organizer in a free session.</p>
                  <Mouse className="w-32 h-32 text-brand-accent mt-8 opacity-20 group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="snap-start shrink-0 w-[300px] md:w-[480px] bg-brand-text text-brand-surface rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer text-center items-center justify-center">
                  <h3 className="text-3xl font-bold mb-4">Powerful alone. Superpowered together.</h3>
                  <p className="text-lg text-brand-surface/80">Combine our hardware and software.</p>
                  <Laptop className="w-32 h-32 text-brand-surface mt-8 opacity-20 group-hover:scale-110 transition-transform duration-700" />
                </div>
              </ProductCarousel>

              <ProductCarousel title="Savings and offers." subtitle="Exclusive deals, special services and more.">
                 <div className="snap-start shrink-0 w-[300px] md:w-[400px] bg-white rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer">
                    <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Trade-In</span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Get up to ₾1000 in credit on a new 3D Printer after trade-in.</h3>
                    <RefreshCw className="w-24 h-24 text-brand-text mt-auto self-center group-hover:rotate-180 transition-transform duration-700" />
                 </div>
                 <div className="snap-start shrink-0 w-[300px] md:w-[400px] bg-white rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer">
                    <span className="font-mono text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Education</span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Save on a new Printer with education pricing.</h3>
                    <PenTool className="w-24 h-24 text-brand-accent mt-auto self-center group-hover:-rotate-12 transition-transform duration-700" />
                 </div>
                 <div className="snap-start shrink-0 w-[300px] md:w-[400px] bg-brand-text text-brand-surface rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-border/40 hover:border-brand-accent/30 group relative overflow-hidden cursor-pointer">
                    <span className="font-mono text-[10px] font-bold text-brand-surface/70 uppercase tracking-[0.2em] mb-4">Certified Refurbished</span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Shop refurbished hardware backed by a one-year warranty.</h3>
                    <ShieldCheck className="w-24 h-24 text-brand-surface mt-auto self-center group-hover:scale-110 transition-transform duration-700" />
                 </div>
              </ProductCarousel>
              
              <div className="px-6 md:px-16 max-w-[1800px] mx-auto py-12 md:py-16">
                 <h3 className="text-2xl md:text-3xl font-bold mb-8 text-brand-text">Quick Links</h3>
                 <div className="flex flex-wrap gap-4">
                   {['Find a Store', 'Order Status', 'Shopping Help', 'Returns', 'Your Saves'].map(link => (
                     <button key={link} className="px-6 py-3 rounded-full border border-brand-border bg-white hover:bg-brand-text hover:text-brand-surface transition-colors font-medium text-sm">
                       {link}
                     </button>
                   ))}
                 </div>
              </div>

            </>
          ) : null}

          {/* Grid of Products */}
          <div className="py-16 md:py-24 px-6 md:px-16 max-w-[1800px] mx-auto border-t border-brand-border/40">
             {shopFilter !== "All" && (
               <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase mb-12">
                 <span className="text-brand-text">{shopFilter}.</span> <br className="hidden md:block" /><span className="text-brand-muted">Explore the collection.</span>
               </h2>
             )}
             
             {shopFilter === "All" && (
               <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase mb-12">
                 <span className="text-brand-text">All Objects.</span> <br className="hidden md:block" /><span className="text-brand-muted">Shop our full range.</span>
               </h2>
             )}

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                <AnimatePresence mode="popLayout">
                {filteredProducts.map((product: any, i: number) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={product.id}
                    className="h-full"
                  >
                    <ProductCard product={product} onClick={() => window.open('https://3dvinci.space/shop/', '_blank')} />
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-32 text-center flex flex-col items-center justify-center border border-dashed border-brand-border rounded-[2.5rem] mt-8 bg-white shadow-sm">
                  <Search className="w-12 h-12 text-brand-muted mb-6" />
                  <p className="text-brand-text text-2xl font-bold uppercase tracking-tight mb-2">No Objects Found</p>
                  <p className="text-brand-muted max-w-sm mb-8 font-medium">We couldn't find any objects matching the selected specification. Try adjusting your filters.</p>
                  <button 
                    onClick={() => setShopFilter("All")}
                    className="bg-brand-text text-brand-surface px-8 py-3.5 rounded-full font-mono font-bold uppercase tracking-widest text-xs hover:bg-brand-accent transition-all duration-300"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
          </div>
        </div>
      </div>
    </>
  );
}
