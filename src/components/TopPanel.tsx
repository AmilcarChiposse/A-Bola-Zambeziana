import React, { useState } from 'react';
import { Search, Trophy, Radio, CheckCircle2, Newspaper } from 'lucide-react';
import { Match, NewsArticle } from '../types';

interface TopPanelProps {
  matches: Match[];
  news: NewsArticle[];
  onSelectMatch: (match: Match) => void;
  onSelectNews: (article: NewsArticle) => void;
}

export const TopPanel: React.FC<TopPanelProps> = ({
  matches,
  news,
  onSelectMatch,
  onSelectNews
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const finishedCount = matches.filter(m => m.status === 'Finalizado').length;
  const liveCount = matches.filter(m => m.status === 'Ao Vivo').length;
  const pendingCount = matches.filter(m => m.status === 'Por Realizar').length;
  const featuredNewsCount = news.filter(n => n.featured).length;

  const filteredMatches = searchTerm.trim()
    ? matches.filter(m =>
        `${m.home} ${m.away} ${m.leagueName} ${m.referee || ''}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : [];

  const filteredNews = searchTerm.trim()
    ? news.filter(n =>
        `${n.title} ${n.desc} ${n.content || ''}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Search Input Card */}
      <div className="lg:col-span-6 bg-[#16191E] rounded-2xl p-5 border border-[#1F2229] relative shadow-sm">
        <label className="block text-xs font-bold text-[#FFCA28] mb-2 uppercase tracking-wider flex items-center gap-1.5">
          <Search className="w-4 h-4 text-[#FFCA28]" /> Pesquisar Equipas, Jogos ou Notícias
        </label>
        
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ex: Ferroviário, Mocuba, Gurué, Taça..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500 text-sm focus:ring-2 focus:ring-[#FFCA28] focus:border-transparent focus:outline-none transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-white font-bold"
            >
              Limpar
            </button>
          )}
        </div>

        {/* Realtime Search Results Dropdown */}
        {searchTerm.trim() !== '' && (
          <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#16191E] rounded-2xl shadow-2xl border border-[#1F2229] max-h-72 overflow-y-auto p-2 divide-y divide-[#1F2229]">
            {filteredMatches.length === 0 && filteredNews.length === 0 ? (
              <div className="p-4 text-center text-xs text-gray-400">
                Nenhum resultado encontrado para "{searchTerm}".
              </div>
            ) : (
              <>
                {filteredMatches.map(m => (
                  <button
                    key={m.id}
                    onClick={() => {
                      onSelectMatch(m);
                      setSearchTerm('');
                    }}
                    className="w-full text-left p-2.5 hover:bg-[#1F2229] rounded-xl transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-gray-100">
                        {m.home} <span className="text-[#FFCA28] font-black">{m.score}</span> {m.away}
                      </div>
                      <div className="text-xs text-gray-400">
                        {m.leagueName} · {m.matchJornada || 'Jornada'}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#1F2229] border border-[#252A33] text-[#FFCA28]">
                      {m.status}
                    </span>
                  </button>
                ))}

                {filteredNews.map(n => (
                  <button
                    key={n.id}
                    onClick={() => {
                      onSelectNews(n);
                      setSearchTerm('');
                    }}
                    className="w-full text-left p-2.5 hover:bg-[#1F2229] rounded-xl transition-colors"
                  >
                    <div className="text-sm font-bold text-gray-100 line-clamp-1">
                      {n.title}
                    </div>
                    <div className="text-xs text-gray-400 line-clamp-1">
                      {n.desc}
                    </div>
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Stats Cards Grid */}
      <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#16191E] p-4 rounded-2xl border border-[#1F2229] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Total</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-mono font-bold text-[#E0E0E0]">{finishedCount}</div>
            <div className="text-xs text-gray-400 font-medium">Finalizados</div>
          </div>
        </div>

        <div className="bg-[#16191E] p-4 rounded-2xl border border-[#1F2229] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-red-400">
            <Radio className="w-5 h-5 animate-pulse" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-red-400/80">Direto</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-mono font-bold text-red-400">{liveCount}</div>
            <div className="text-xs text-gray-400 font-medium">Ao Vivo</div>
          </div>
        </div>

        <div className="bg-[#16191E] p-4 rounded-2xl border border-[#1F2229] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#FFCA28]">
            <Trophy className="w-5 h-5" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Agendados</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-mono font-bold text-[#E0E0E0]">{pendingCount}</div>
            <div className="text-xs text-gray-400 font-medium">Por Realizar</div>
          </div>
        </div>

        <div className="bg-[#16191E] p-4 rounded-2xl border border-[#1F2229] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-400">
            <Newspaper className="w-5 h-5" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Notícias</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-mono font-bold text-[#E0E0E0]">{featuredNewsCount}</div>
            <div className="text-xs text-gray-400 font-medium">Destaques</div>
          </div>
        </div>
      </div>

    </div>
  );
};
