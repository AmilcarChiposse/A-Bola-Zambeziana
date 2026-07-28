import React, { useState } from 'react';
import { Newspaper, Share2, Clock, Sparkles } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsSectionProps {
  news: NewsArticle[];
  onSelectNews: (article: NewsArticle) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ news, onSelectNews }) => {
  return (
    <section id="noticias" className="bg-[#16191E] rounded-2xl p-6 shadow-sm border border-[#1F2229] space-y-4">
      
      <div className="flex items-center justify-between border-b border-[#1F2229] pb-3">
        <h3 className="text-lg font-black text-gray-100 flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-[#FFCA28]" />
          <span>Notícias & Destaques Desportivos</span>
        </h3>
        <span className="text-xs text-[#FFCA28] font-bold">
          {news.length} {news.length === 1 ? 'Artigo' : 'Artigos'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {news.length === 0 ? (
          <p className="text-xs text-gray-400 italic py-6 text-center col-span-2">
            Nenhuma notícia publicada no momento.
          </p>
        ) : (
          news.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between bg-[#1F2229] rounded-xl overflow-hidden border border-[#252A33] hover:border-[#FFCA28]/50 transition-all"
            >
              {item.img && (
                <div className="relative h-44 w-full overflow-hidden bg-[#0A0B0D]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.featured && (
                    <span className="absolute top-3 left-3 bg-[#FFCA28] text-[#0A0B0D] text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(255,202,40,0.4)] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Destaque
                    </span>
                  )}
                </div>
              )}

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-sm sm:text-base text-gray-100 line-clamp-2 leading-snug group-hover:text-[#FFCA28] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1.5 line-clamp-2">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between text-xs text-gray-400 border-t border-[#252A33]">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3 text-[#FFCA28]" />
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString('pt-PT') : 'Recente'}
                  </span>

                  <button
                    onClick={() => onSelectNews(item)}
                    className="text-[#FFCA28] font-bold hover:underline flex items-center gap-1 text-xs"
                  >
                    <span>Ler Artigo</span>
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </section>
  );
};
