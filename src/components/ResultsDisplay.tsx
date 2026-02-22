import React from 'react';
import { StyleRecommendation } from '../services/gemini';
import { Sparkles, TrendingUp, Palette, Shirt, ExternalLink, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface ResultsDisplayProps {
  result: StyleRecommendation;
}

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Analysis Section */}
      <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-100 p-2 rounded-full text-orange-600">
            <Sparkles size={20} />
          </div>
          <h2 className="text-xl font-serif font-medium">Style Analysis</h2>
        </div>
        <p className="text-gray-700 leading-relaxed">{result.analysis}</p>
      </section>

      {/* Color Palette */}
      <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-full text-blue-600">
            <Palette size={20} />
          </div>
          <h2 className="text-xl font-serif font-medium">Recommended Palette</h2>
        </div>
        <div className="flex flex-wrap gap-4">
          {result.colorPalette.map((color, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div 
                className="w-16 h-16 rounded-full shadow-inner border border-gray-200"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs font-mono text-gray-500 uppercase">{color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Outfits */}
      <section>
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
            <Shirt size={20} />
          </div>
          <h2 className="text-xl font-serif font-medium">Outfit Recommendations</h2>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {result.recommendations.map((outfit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <span className="font-serif text-8xl font-black">{index + 1}</span>
              </div>
              
              <h3 className="text-2xl font-serif font-medium mb-3 pr-12">{outfit.outfitName}</h3>
              <p className="text-gray-600 mb-6">{outfit.description}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <ShoppingBag size={14} className="text-gray-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Key Pieces & Shop</h4>
                  </div>
                  <ul className="space-y-4">
                    {outfit.items.map((item, i) => (
                      <li key={i} className="flex flex-col gap-2 text-sm text-gray-800">
                        <div className="flex items-start gap-2 font-medium">
                          <span className="text-gray-300 mt-0.5">•</span>
                          {item.name}
                        </div>
                        <div className="flex flex-wrap gap-2 pl-4">
                          <a href={`https://www.myntra.com/search?q=${encodeURIComponent(item.searchQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold bg-pink-50 text-pink-600 px-2 py-1 rounded hover:bg-pink-100 transition-colors">
                            Myntra <ExternalLink size={10} />
                          </a>
                          <a href={`https://www.amazon.in/s?k=${encodeURIComponent(item.searchQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                            Amazon.in <ExternalLink size={10} />
                          </a>
                          <a href={`https://www.flipkart.com/search?q=${encodeURIComponent(item.searchQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold bg-yellow-50 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-100 transition-colors">
                            Flipkart <ExternalLink size={10} />
                          </a>
                          <a href={`https://www.zara.com/in/en/search?searchTerm=${encodeURIComponent(item.searchQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold bg-gray-100 text-gray-800 px-2 py-1 rounded hover:bg-gray-200 transition-colors">
                            Zara <ExternalLink size={10} />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Styling Notes</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-2xl italic">
                    "{outfit.stylingTips}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trends */}
      <section className="bg-black text-white rounded-3xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-2 rounded-full text-white">
            <TrendingUp size={20} />
          </div>
          <h2 className="text-xl font-serif font-medium">Trend Insights</h2>
        </div>
        <p className="text-gray-300 leading-relaxed">{result.trendInsights}</p>
      </section>
    </motion.div>
  );
}
