import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../data';
import { ArrowRight, Box } from 'lucide-react';

export const MasonryCatalog = ({ products, setSelectedObject }: { products: Product[], setSelectedObject: (p: Product) => void }) => {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
      {products.map((product) => (
        <motion.div 
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          className="break-inside-avoid bg-brand-surface border border-brand-border/60 rounded-[2rem] overflow-hidden group flex flex-col hover:border-brand-text/30 transition-all duration-500 relative ring-1 ring-brand-border/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]"
        >
          <div className="relative aspect-[4/5] bg-brand-bg overflow-hidden">
            <div className="absolute inset-0 bg-brand-text/5 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
            <img referrerPolicy="no-referrer" 
              src={product.image} 
              alt={product.name} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
            />
            {/* Technical Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6 z-10 pointer-events-none">
              <div className="w-full h-full border border-white/20 relative backdrop-blur-[1px]">
                <div className="absolute top-0 left-1/2 w-[1px] h-3 bg-white/50 -translate-y-full" />
                <div className="absolute top-1/2 left-0 w-3 h-[1px] bg-white/50 -translate-x-full" />
                <div className="absolute top-1/2 right-0 w-3 h-[1px] bg-white/50 translate-x-full" />
                <div className="absolute bottom-0 left-1/2 w-[1px] h-3 bg-white/50 translate-y-full" />
                
                {/* Dimensions text */}
                <div className="absolute top-2 left-2 font-mono text-[9px] text-white tracking-[0.2em] bg-black/60 backdrop-blur-md px-2 py-1 rounded-sm border border-white/10 uppercase">
                  DIM_240x180x{Math.floor(Math.random() * 200 + 100)}
                </div>
                <div className="absolute bottom-2 right-2 font-mono text-[9px] text-white tracking-[0.2em] bg-black/60 backdrop-blur-md px-2 py-1 rounded-sm border border-white/10 uppercase">
                  TOL_±0.05
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div className="flex flex-col gap-1 mb-2">
               <div className="flex justify-between items-start">
                 <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted font-bold flex items-center gap-1.5">
                   <Box className="w-3 h-3" />
                   {product.category}
                 </p>
                 <span className="text-[11px] font-mono tracking-widest text-brand-text font-bold">₾{product.price.toFixed(2)}</span>
               </div>
               <h3 className="text-xl md:text-2xl font-bold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors leading-tight mt-2">{product.name}</h3>
            </div>
            <p className="text-sm text-brand-muted line-clamp-2 leading-relaxed font-medium mb-4">{product.description}</p>
            
            <button
              onClick={() => setSelectedObject(product)}
              className="mt-auto pt-4 flex items-center justify-between text-[10px] font-mono font-bold tracking-[0.2em] uppercase border-t border-brand-border/50 group/btn text-brand-text hover:text-brand-accent transition-colors"
            >
              <span>View Specifications</span>
              <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
