import React from 'react';
import { Calendar, Newspaper, Flame } from 'lucide-react';

interface HeroProps {
  liveCount: number;
  cancelledCount: number;
}

export const Hero: React.FC<HeroProps> = ({ liveCount, cancelledCount }) => {
  return (
    <section id="inicio" className="relative bg-[#12141A] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-[#1F2229] overflow-hidden">
      
      {/* Subtle Dark Grid Pattern */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3A414D_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="relative max-w-4xl mx-auto text-center space-y-5">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F2229] text-[#FFCA28] border border-yellow-500/20 text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(255,202,40,0.1)]">
          <Flame className="w-4 h-4 text-[#FFCA28] animate-bounce" />
          <span>Em Direto · Firebase Realtime Stream</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
          O Coração do Desporto <span className="bg-gradient-to-r from-[#FFCA28] to-amber-500 bg-clip-text text-transparent">Zambéziano</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Acompanhe em tempo real os confrontos, jornadas, tabelas classificativas e novidades de Quelimane, Mocuba, Gurué, Milange e todos os distritos da Província da Zambézia.
        </p>

        {/* Hero CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#ligas"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFCA28] text-[#0A0B0D] font-bold text-sm hover:bg-[#ffd54f] transition-all shadow-[0_0_20px_rgba(255,202,40,0.25)]"
          >
            <Calendar className="w-4 h-4 text-[#0A0B0D]" />
            <span>Ver Jornadas</span>
          </a>
          <a
            href="#noticias"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1F2229] hover:bg-[#252A33] text-gray-200 font-bold text-sm border border-[#252A33] transition-all"
          >
            <Newspaper className="w-4 h-4 text-[#FFCA28]" />
            <span>Ler Notícias</span>
          </a>
        </div>

        {/* Dynamic Firebase Alerts */}
        <div className="pt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold">
          {liveCount > 0 && (
            <span className="px-3.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              {liveCount} {liveCount === 1 ? 'partida ao vivo agora' : 'partidas ao vivo agora'}
            </span>
          )}
          {cancelledCount > 0 && (
            <span className="px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
              ⚠️ {cancelledCount} {cancelledCount === 1 ? 'jogo adiado ou cancelado' : 'jogos adiados/cancelados'}
            </span>
          )}
          <span className="px-3.5 py-1 rounded-full bg-[#1F2229] text-gray-400 border border-[#252A33]">
            ⚡ Atualizações em tempo real ativas
          </span>
        </div>

      </div>

      {/* Quick Nav Pills */}
      <div className="relative max-w-7xl mx-auto mt-10 pt-6 border-t border-[#1F2229] flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold">
        <a href="#ligas" className="px-4 py-2 rounded-xl bg-[#16191E] hover:bg-[#1F2229] text-gray-300 hover:text-[#FFCA28] border border-[#1F2229] transition-all">
          Jogos Ao Vivo
        </a>
        <a href="#classificacao" className="px-4 py-2 rounded-xl bg-[#16191E] hover:bg-[#1F2229] text-gray-300 hover:text-[#FFCA28] border border-[#1F2229] transition-all">
          Tabela Classificativa
        </a>
        <a href="#noticias" className="px-4 py-2 rounded-xl bg-[#16191E] hover:bg-[#1F2229] text-gray-300 hover:text-[#FFCA28] border border-[#1F2229] transition-all">
          Notícias Recentes
        </a>
        <a href="#comentarios" className="px-4 py-2 rounded-xl bg-[#16191E] hover:bg-[#1F2229] text-gray-300 hover:text-[#FFCA28] border border-[#1F2229] transition-all">
          Comentários
        </a>
      </div>

    </section>
  );
};
