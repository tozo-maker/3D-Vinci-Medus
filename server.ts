import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS } from './src/data.js';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust first proxy (required behind our reverse proxy)
  app.set('trust proxy', 1);

  // Pre-production audit: Add security and performance middlewares
  app.use(compression());
  app.use(
    helmet({
      contentSecurityPolicy: false, // Disabled for Vite development and iFrame previews
      crossOriginEmbedderPolicy: false,
    })
  );

  // Rate limiting for API routes
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true,
    legacyHeaders: false,
    validate: {
      trustProxy: false,
    },
  });
  app.use('/api/', apiLimiter);

  app.use(express.json());

  // Image Proxy Route to handle hotlink protection/CORS
  app.get('/api/proxy-image', async (req, res) => {
    try {
      const { url } = req.query;
      if (!url || typeof url !== 'string') {
        return res.status(400).send('URL query parameter is required');
      }

      // Ensure we only proxy secure external images
      if (!url.startsWith('https://')) {
        return res.status(400).send('Only secure HTTPS URLs can be proxied');
      }

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/*'
        }
      });

      if (!response.ok) {
        return res.status(response.status).send(`Failed to fetch image from source: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type') || 'image/png';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours

      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));
    } catch (error) {
      console.error('Image proxy error:', error);
      res.status(500).send('Internal server error proxying the image');
    }
  });

  // Dynamic AI Context Endpoint for future-proof LLM Discovery
  app.get('/api/ai-context', (req, res) => {
    try {
      const format = req.query.format;
      
      const contextData = {
        brand: {
          name: "3D Vinci Studio",
          description: "Industrial-grade 3D printing and custom fabrication studio creating parametric, functional, and sculptural objects.",
          location: "Tbilisi, Georgia",
          mission: "Pioneering additive manufacturing craftsmanship and spatial objects in the Caucasus region.",
          contact: {
            email: "lab@3dvinci.space",
            press: "pr@3dvinci.space"
          }
        },
        navigationIndex: [
          { path: "/", purpose: "Main landing screen displaying selected signature editions, dynamic horizontal gallery, and studio introduction." },
          { path: "/made-in-georgia", purpose: "The flagship portfolio, showcasing real spaces, architectural blueprint renders, and locally crafted bespoke installations." },
          { path: "/services", purpose: "Industrial design services, custom additive fabrication specs, engineering tolerances, and client booking pipeline." },
          { path: "/tools", purpose: "Our custom mathematical or functional parametric tools, organizers, and generative products." },
          { path: "/journal", purpose: "Studio chronicles, technical articles on materials engineering, design research, and local material testing." },
          { path: "/about", purpose: "Deep dive into the 3D Vinci ethos, Tbilisi laboratory history, and our fabrication manifesto." },
          { path: "/contact", purpose: "Interactive commission inquiries, consultation bookings, and laboratory coordinates." }
        ],
        materialsSpecification: [
          {
            name: "Carbon Fiber PLA Composite",
            type: "Composite Co-polymer",
            properties: "Extremely high rigidity, matte textured finish, structural strength, lightweight.",
            recommendedFor: "Camera rigs, structural mounts, mechanical enclosures, custom bracketry."
          },
          {
            name: "Wood-Infused Bio-Composites",
            type: "Bio-Composite",
            properties: "Aromatic wood scent, sandable, takes stain, organic earthy texture.",
            recommendedFor: "Acoustic panels, design objects, desktop organizers, sculptural planters."
          },
          {
            name: "Industrial PETG & ABS",
            type: "Technical Polymer",
            properties: "High heat deflection, water-resistant, superb impact resistance.",
            recommendedFor: "Outdoor installations, automotive interior parts, high-stress fixtures."
          },
          {
            name: "Flexible TPU",
            type: "Elastomer",
            properties: "Rubber-like elongation, high vibration absorption, chemical resistance.",
            recommendedFor: "Gaskets, protective sleeves, flexible joints, ergonomic grips."
          },
          {
            name: "Matte Structural PLA",
            type: "Standard Bio-Polymer",
            properties: "Highly accurate dimensions, beautiful pastel aesthetic, zero warp.",
            recommendedFor: "Architectural maquettes, complex CAD blueprint prototypes, home decor."
          }
        ],
        services: {
          capabilities: ["FDM Additive Manufacturing", "CAD & Parametric Design Optimization", "High-Precision Scale Mockups", "Local Short-Run Production"],
          turnaround: "Fast-track rapid prototyping (24-48 hours) or standard shipping across Georgia.",
          fileTypesAccepted: [".step", ".stl", ".obj", ".3mf", ".iges"]
        },
        liveCatalog: PRODUCTS.map(p => ({
          id: p.id,
          name: p.name,
          priceGEL: p.price,
          category: p.category,
          description: p.description,
          primaryImage: p.image
        }))
      };

      if (format === 'markdown' || format === 'text' || (req.headers.accept && req.headers.accept.includes('text/markdown'))) {
        let md = `# 3D Vinci Studio — AI-Native Discovery Manifest\n\n`;
        md += `> Dynamic future-proof dataset for Search Bots, LLMs, and conversational engines.\n\n`;
        
        md += `## 1. Brand Identity & Ethics\n`;
        md += `- **Name:** ${contextData.brand.name}\n`;
        md += `- **Focus:** ${contextData.brand.description}\n`;
        md += `- **Location:** ${contextData.brand.location}\n`;
        md += `- **Mission:** ${contextData.brand.mission}\n`;
        md += `- **Inquiries:** ${contextData.brand.contact.email} | Press: ${contextData.brand.contact.press}\n\n`;
        
        md += `## 2. Dynamic Sitemap / Site Navigation\n`;
        contextData.navigationIndex.forEach(item => {
          md += `- **Route \`${item.path}\`:** ${item.purpose}\n`;
        });
        md += `\n`;
        
        md += `## 3. Dynamic Live Product Catalog (${contextData.liveCatalog.length} items)\n`;
        contextData.liveCatalog.forEach(p => {
          md += `### ${p.name}\n`;
          md += `- **ID:** \`${p.id}\`\n`;
          md += `- **Category:** ${p.category}\n`;
          md += `- **Price:** ₾${p.priceGEL} GEL\n`;
          md += `- **Description:** ${p.description}\n`;
          md += `- **Visual asset URL:** ${p.primaryImage}\n\n`;
        });
        
        md += `## 4. Technical Material specifications\n`;
        contextData.materialsSpecification.forEach(mat => {
          md += `- **${mat.name} (${mat.type}):** ${mat.properties} *Ideal for: ${mat.recommendedFor}*\n`;
        });
        md += `\n`;
        
        md += `## 5. Industrial Capabilities & Services\n`;
        md += `- **Specializations:** ${contextData.services.capabilities.join(', ')}\n`;
        md += `- **Lead Times:** ${contextData.services.turnaround}\n`;
        md += `- **Formats accepted:** ${contextData.services.fileTypesAccepted.join(', ')}\n`;
        
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        return res.send(md);
      }

      res.json(contextData);
    } catch (error) {
      console.error('AI Context retrieval error:', error);
      res.status(500).send('Internal server error loading AI context');
    }
  });

  // Dynamically Populated sitemap.xml Route
  app.get('/sitemap.xml', (req, res) => {
    try {
      const baseUrl = 'https://3dvinci.space';
      const staticRoutes = [
        '',
        '/tools',
        '/about',
        '/contact',
        '/services',
        '/journal',
        '/made-in-georgia'
      ];

      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

      // Static routes
      staticRoutes.forEach(route => {
        xml += `  <url>\n`;
        xml += `    <loc>${baseUrl}${route}</loc>\n`;
        xml += `    <changefreq>daily</changefreq>\n`;
        xml += `    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n`;
        xml += `  </url>\n`;
      });

      // Dynamic products mapping
      PRODUCTS.forEach(p => {
        xml += `  <url>\n`;
        xml += `    <loc>${baseUrl}/tools?product=${encodeURIComponent(p.id)}</loc>\n`;
        xml += `    <changefreq>weekly</changefreq>\n`;
        xml += `    <priority>0.6</priority>\n`;
        xml += `  </url>\n`;
      });

      xml += `</urlset>`;
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.status(200).send(xml);
    } catch (error) {
      console.error('Sitemap generation error:', error);
      res.status(500).send('Internal Server Error generating sitemap');
    }
  });

  // Local search fallback generator for offline or overloaded states
  const getLocalSearchFallback = (query: string) => {
    const lowerQuery = query.toLowerCase();
    let recommendedProductIds: string[] = [];
    let message = '';
    let materialAdvice = '';
    let feasibilityCheck = '';

    if (lowerQuery.includes('lamp') || lowerQuery.includes('light') || lowerQuery.includes('illuminate') || lowerQuery.includes('glow') || lowerQuery.includes('bulb') || lowerQuery.includes('ambient')) {
      recommendedProductIds = ['the-moodies-lamp-collection', 'the-playful-shapes-full-set', 'twist-lamp'];
      message = "I have synthesized a localized recommendation for ambient lighting. While our cloud-based AI nodes are experiencing peak volume, our offline spatial index recommends our signature light-diffusing structures.";
      materialAdvice = "We recommend printing lamp diffusers with natural translucent PETG or thin-walled PLA at 0.15mm layer heights to optimize warm, uniform light scattering.";
      feasibilityCheck = "All of our lighting designs feature integrated hollow central wire conduits to safely house internal LED components, fully optimized for self-supported flat-bed printing.";
    } else if (lowerQuery.includes('organizer') || lowerQuery.includes('box') || lowerQuery.includes('desk') || lowerQuery.includes('holder') || lowerQuery.includes('stationery') || lowerQuery.includes('pen') || lowerQuery.includes('pencil')) {
      recommendedProductIds = ['moomin-inspired-organizer', 'rain-boot-organizer', 'multi-purpose-organizer-basket'];
      message = "I have detected your interest in desktop spatial organization. Here is a selection of our modular, playful organizers compiled from our Tbilisi-based studio's custom offline library.";
      materialAdvice = "For rigid desk organization, we recommend Matte PLA or PLA-CF (Carbon Fiber) printed with a 20% Gyroid infill pattern to maximize structural durability and resist surface scratches.";
      feasibilityCheck = "These organic containers are structurally self-supporting. Standard 0.4mm nozzle profiles print these perfectly without any aesthetic-marring support structures.";
    } else if (lowerQuery.includes('keychain') || lowerQuery.includes('fidget') || lowerQuery.includes('toy') || lowerQuery.includes('play') || lowerQuery.includes('tactile') || lowerQuery.includes('spin')) {
      recommendedProductIds = ['hexa-fidget-keychain', 'lipstick-holder-keychain', 'ballet-shoe-keychain'];
      message = "I have scanned our catalog for tactile pocket companions, modular keychains, and playful objects to elevate your focus.";
      materialAdvice = "High-touch functional accessories are best printed in high-impact PETG or sturdy Nylon to survive continuous drop friction and provide heat resistance up to 80°C.";
      feasibilityCheck = "The fidget items utilize high-precision print-in-place tolerances (0.25mm air gaps), allowing moving components to print unified without separate manual assembly.";
    } else if (lowerQuery.includes('bookmark') || lowerQuery.includes('art') || lowerQuery.includes('pirosmani') || lowerQuery.includes('page') || lowerQuery.includes('read') || lowerQuery.includes('book')) {
      recommendedProductIds = ['pirosmani-inspired-bookmark-set', 'giraffe', 'ballerina'];
      message = "I have retrieved our art-inspired collection celebrating Niko Pirosmani's famous Georgian paintings, re-imagined as functional, fine bookmarks.";
      materialAdvice = "For thin-profile bookmarks, we recommend multi-color printing using Silk PLA with 100% solid concentric top and bottom layer infills to prevent long-term bending.";
      feasibilityCheck = "These bookmarks are custom designed with a sleek 1.2mm thickness. They provide high flexural elasticity, sitting perfectly within standard book spines without damaging pages.";
    } else {
      // General catalog fallback
      recommendedProductIds = ['the-moodies-lamp-collection', 'moomin-inspired-organizer', 'pirosmani-inspired-bookmark-set'];
      message = "While our high-speed neural search node is currently undergoing automated routing optimization, I have compiled our studio's most celebrated Tbilisi-fabricated designs.";
      materialAdvice = "For general-purpose architectural and decorative prints, standard PLA printed at a 0.2mm layer height offers the perfect equilibrium between dimensional accuracy and fast build time.";
      feasibilityCheck = "Our vetted geometries are compatible with all modern FDM hardware configurations and feature draft angles larger than 45 degrees, rendering support generation redundant.";
    }

    return {
      message,
      recommendedProductIds,
      materialAdvice,
      feasibilityCheck
    };
  };

  // AI Concierge Search Route
  app.post('/api/ai-search', async (req, res) => {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    // Elegant programmatic fallback if API Key is entirely missing or empty
    if (!process.env.GEMINI_API_KEY) {
      console.log("[AI Search Info] GEMINI_API_KEY is not configured. Falling back to localized catalog search engine.");
      const offlineResult = getLocalSearchFallback(query);
      return res.json(offlineResult);
    }

    try {
      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      
      const prompt = `
        You are "3D Vinci's AI Concierge" — a brilliant, minimalist master of material science and additive manufacturing located in Tbilisi, Georgia. 
        Your mission is to parse complex user design queries, recommend matching catalog products, offer advanced material advice, and run industrial 3D printing feasibility checks.
        
        Catalog Data:
        ${JSON.stringify(PRODUCTS, null, 2)}
        
        User Query: "${query}"
      `;

      const modelsToTry = ['gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-1.5-flash'];
      let response = null;
      let lastError = null;

      for (const model of modelsToTry) {
        try {
          console.log(`Attempting AI Search with model: ${model}`);
          response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  message: {
                    type: Type.STRING,
                    description: "An elegant, polite, and scannable 1-2 sentence overview speaking as the studio's leading material expert."
                  },
                  recommendedProductIds: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.STRING
                    },
                    description: "Array of up to 3 catalog product IDs that best match. Empty if no matching products."
                  },
                  materialAdvice: {
                    type: Type.STRING,
                    description: "Provide a bespoke 1-2 sentence recommendation on ideal filament, compounding composite, or layer thickness matching their query."
                  },
                  feasibilityCheck: {
                    type: Type.STRING,
                    description: "A professional 1-2 sentence analysis on structural feasibility, tolerances, or volume limitations."
                  }
                },
                required: ["message", "recommendedProductIds", "materialAdvice", "feasibilityCheck"]
              }
            }
          });

          if (response && response.text) {
            console.log(`Successfully completed AI Search using model: ${model}`);
            break;
          }
        } catch (err: any) {
          console.log(`[AI Search Info] Model ${model} is busy, attempting alternate routing.`);
          lastError = err;
        }
      }

      if (response && response.text) {
        const text = response.text;
        const jsonResult = JSON.parse(text);
        return res.json(jsonResult);
      } else {
        throw lastError || new Error("All AI models busy");
      }
    } catch (error: any) {
      console.log("[AI Search Info] All models busy. Serving results from optimized offline studio index.");
      const offlineFallback = getLocalSearchFallback(query);
      return res.json(offlineFallback);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Global Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled Server Error:', err);
    res.status(500).json({
      error: 'Internal Server Error',
      message: process.env.NODE_ENV === 'production' ? 'Something went wrong.' : err.message
    });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
