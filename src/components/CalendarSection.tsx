import React from 'react';
import { Calendar as CalendarIcon, Clock, UserCheck } from 'lucide-react';
import { Match } from '../types';

interface CalendarSectionProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({ matches, onSelectMatch }) => {
  const upcomingMatches = matches
    .filter(m => m.status !== 'Finalizado')
    .sort((a, b) => {
      const da = new Date(`${a.matchDate || '2099-01-01'}T${a.matchTime || '00:00'}`).getTime();
      const db = new Date(`${b.matchDate || '2099-01-01'}T${b.matchTime || '00:00'}`).getTime();
      return da - db;
    });

  return (
    <section id="calendario" className="bg-[#16191E] rounded-2xl p-5 shadow-sm border border-[#1F2229] space-y-4">
      
      <div className="flex items-center justify-between border-b border-[#1F2229] pb-3">
        <h3 className="text-base font-black text-gray-100 flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-[#FFCA28]" />
          <span>Calendário de Próximos Jogos</span>
        </h3>
        <span className="text-xs text-gray-400 font-semibold">{upcomingMatches.length} agendados</span>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {upcomingMatches.length === 0 ? (
          <p className="text-xs text-gray-400 italic py-4 text-center">
            Sem jogos agendados no momento.
          </p>
        ) : (
          upcomingMatches.map((m) => (
            <div
              key={m.id}
              onClick={() => onSelectMatch(m)}
              className="p-3 rounded-xl border border-[#252A33] bg-[#1F2229] hover:border-[#FFCA28]/50 cursor-pointer transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs font-bold text-gray-100">
                <span>{m.home} vs {m.away}</span>
                <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-[#0A0B0D] border border-[#252A33] text-[#FFCA28]">
                  {m.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#FFCA28]" />
                  {m.matchDate ? new Date(m.matchDate).toLocaleDateString('pt-PT') : 'A definir'} · {m.matchTime || '--:--'}
                </span>

                {m.referee && (
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3 h-3 text-gray-500" />
                    {m.referee}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </section>
  );
};
