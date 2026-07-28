import React, { useState } from 'react';
import { Trophy, ChevronLeft, ChevronRight, Calendar, User, Radio, Info, History } from 'lucide-react';
import { Match } from '../types';

interface MatchesSectionProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
  onOpenTeamHistory: (teamName: string) => void;
}

export const LEAGUES = [
  { key: 'provincial-a', name: 'Campeonato Provincial - Série A' },
  { key: 'provincial-b', name: 'Campeonato Provincial - Série B' },
  { key: 'taca-cidade', name: 'Taça da Cidade de Quelimane' },
  { key: 'distritais', name: 'Campeonatos Distritais' },
  { key: 'recreativo', name: 'Ligas de Bairro & Recreativo' },
  { key: 'formacao', name: 'Torneios de Formação' },
  { key: 'futsal', name: 'Futsal Provincial' },
  { key: 'feminino', name: 'Futebol Feminino' },
];

export const MatchesSection: React.FC<MatchesSectionProps> = ({
  matches,
  onSelectMatch,
  onOpenTeamHistory
}) => {
  const [selectedLeagueKey, setSelectedLeagueKey] = useState('provincial-a');
  const [selectedJornadaIndex, setSelectedJornadaIndex] = useState(0);
  const [selectedGroup, setSelectedGroup] = useState('all');

  // Filter matches for selected league
  const leagueMatches = matches.filter(m => m.leagueKey === selectedLeagueKey);

  // Get distinct jornadas available
  const jornadas = Array.from(new Set(leagueMatches.map(m => m.matchJornada || 'Jornada 1')));
  const currentJornada = jornadas[selectedJornadaIndex] || jornadas[0] || 'Jornada 1';

  // Get distinct groups available for current jornada
  const jornadaMatches = leagueMatches.filter(m => (m.matchJornada || 'Jornada 1') === currentJornada);
  const groups = Array.from(new Set(jornadaMatches.map(m => m.group || 'Sem Grupo')));

  // Filter final list based on group
  const filteredMatches = selectedGroup === 'all'
    ? jornadaMatches
    : jornadaMatches.filter(m => (m.group || 'Sem Grupo') === selectedGroup);

  const handleNextJornada = () => {
    if (jornadas.length <= 1) return;
    setSelectedJornadaIndex((prev) => (prev + 1) % jornadas.length);
    setSelectedGroup('all');
  };

  const handlePrevJornada = () => {
    if (jornadas.length <= 1) return;
    setSelectedJornadaIndex((prev) => (prev - 1 + jornadas.length) % jornadas.length);
    setSelectedGroup('all');
  };

  return (
    <section id="ligas" className="bg-[#16191E] rounded-2xl p-6 shadow-sm border border-[#1F2229] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F2229] pb-4">
        <div>
          <h3 className="text-lg font-black text-gray-100 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FFCA28]" />
            <span>Campeonatos Provinciais · Zambézia</span>
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Dados sincronizados em tempo real via Firebase Firestore
          </p>
        </div>
      </div>

      {/* League Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {LEAGUES.map((l) => {
          const isActive = l.key === selectedLeagueKey;
          return (
            <button
              key={l.key}
              onClick={() => {
                setSelectedLeagueKey(l.key);
                setSelectedJornadaIndex(0);
                setSelectedGroup('all');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#FFCA28] text-[#0A0B0D] shadow-[0_0_12px_rgba(255,202,40,0.25)]'
                  : 'bg-[#1F2229] text-gray-300 border border-[#252A33] hover:bg-[#252A33] hover:text-white'
              }`}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      {/* Jornada Navigation Bar */}
      <div className="bg-[#1F2229] border border-[#252A33] text-gray-100 rounded-xl p-3 flex items-center justify-between shadow-sm">
        <button
          onClick={handlePrevJornada}
          disabled={jornadas.length <= 1}
          className="p-1.5 rounded-lg hover:bg-[#252A33] text-gray-300 hover:text-white disabled:opacity-30 transition-colors"
          title="Jornada anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="font-extrabold text-sm sm:text-base tracking-wide text-[#FFCA28]">
          {currentJornada}
        </span>

        <button
          onClick={handleNextJornada}
          disabled={jornadas.length <= 1}
          className="p-1.5 rounded-lg hover:bg-[#252A33] text-gray-300 hover:text-white disabled:opacity-30 transition-colors"
          title="Próxima jornada"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Group Selector if multiple groups exist */}
      {groups.length > 0 && groups[0] !== 'Sem Grupo' && (
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="text-gray-400">Filtrar por Grupo:</span>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-[#252A33] bg-[#1F2229] text-gray-200 text-xs focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
          >
            <option value="all">Todos os Grupos</option>
            {groups.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      )}

      {/* Matches Grid */}
      <div className="space-y-4">
        {filteredMatches.length === 0 ? (
          <div className="p-8 text-center bg-[#1F2229] rounded-xl border border-dashed border-[#252A33]">
            <p className="text-sm font-semibold text-gray-400">
              Sem confrontos registados para esta jornada ou seleção.
            </p>
          </div>
        ) : (
          filteredMatches.map((m) => {
            const isLive = m.status === 'Ao Vivo';
            const isCancelled = m.matchState === 'Cancelado';

            return (
              <div
                key={m.id}
                className={`p-4 rounded-xl border transition-all hover:border-[#FFCA28]/40 ${
                  isLive
                    ? 'border-red-500/50 bg-red-950/20'
                    : isCancelled
                    ? 'border-amber-500/30 bg-amber-950/20'
                    : 'border-[#252A33] bg-[#1F2229]'
                }`}
              >
                {/* Match Top Bar */}
                <div className="flex flex-wrap items-center justify-between text-xs text-gray-400 mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    {isLive ? (
                      <span className="flex items-center gap-1 font-extrabold text-red-400">
                        <Radio className="w-3.5 h-3.5 animate-pulse" />
                        <span>AO VIVO</span>
                      </span>
                    ) : (
                      <span className="font-semibold text-gray-300">
                        {m.status}
                      </span>
                    )}

                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {m.matchDate ? new Date(m.matchDate).toLocaleDateString('pt-PT') : 'A definir'}{' '}
                      {m.matchTime && `às ${m.matchTime}`}
                    </span>
                  </div>

                  {m.referee && (
                    <div className="flex items-center gap-1 text-gray-400">
                      <User className="w-3.5 h-3.5 text-[#FFCA28]" />
                      <span>Árbitro: {m.referee}</span>
                    </div>
                  )}
                </div>

                {/* Score Line */}
                <div className="flex items-center justify-between gap-2 my-2">
                  
                  {/* Home Team */}
                  <button
                    onClick={() => onOpenTeamHistory(m.home)}
                    className="flex-1 text-right font-extrabold text-sm sm:text-base text-gray-100 hover:text-[#FFCA28] transition-colors flex items-center justify-end gap-1.5"
                    title="Ver histórico da equipa"
                  >
                    <span>{m.home}</span>
                    <History className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                  </button>

                  {/* Score Box */}
                  <div className="px-4 py-1.5 rounded-lg bg-[#0A0B0D] border border-[#252A33] text-[#FFCA28] font-mono font-black text-sm sm:text-base tracking-widest shadow-inner shrink-0">
                    {m.score}
                  </div>

                  {/* Away Team */}
                  <button
                    onClick={() => onOpenTeamHistory(m.away)}
                    className="flex-1 text-left font-extrabold text-sm sm:text-base text-gray-100 hover:text-[#FFCA28] transition-colors flex items-center justify-start gap-1.5"
                    title="Ver histórico da equipa"
                  >
                    <History className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                    <span>{m.away}</span>
                  </button>

                </div>

                {/* Bottom Details Action */}
                <div className="mt-3 pt-2 border-t border-[#252A33] flex items-center justify-between text-xs">
                  <span className="text-gray-400">
                    {m.group && m.group !== 'Sem Grupo' ? m.group : m.leagueName}
                  </span>

                  <button
                    onClick={() => onSelectMatch(m)}
                    className="flex items-center gap-1 text-[#FFCA28] font-bold hover:underline"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Detalhes & Ficha de Jogo</span>
                  </button>
                </div>

              </div>
            );
          })
        )}
      </div>

    </section>
  );
};
