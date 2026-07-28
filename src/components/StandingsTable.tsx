import React, { useState } from 'react';
import { ListOrdered } from 'lucide-react';
import { Match, StandingRow } from '../types';
import { LEAGUES } from './MatchesSection';

interface StandingsTableProps {
  matches: Match[];
}

export const StandingsTable: React.FC<StandingsTableProps> = ({ matches }) => {
  const [selectedLeagueKey, setSelectedLeagueKey] = useState('provincial-a');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const leagueInfo = LEAGUES.find(l => l.key === selectedLeagueKey) || LEAGUES[0];

  // Compute standings table from finished/score-valid matches in this league
  const computeStandings = (): StandingRow[] => {
    const table = new Map<string, StandingRow>();

    const filtered = matches.filter(m => {
      if (m.leagueKey !== selectedLeagueKey) return false;
      if (selectedGroup !== 'all' && (m.group || 'Sem Grupo') !== selectedGroup) return false;
      return true;
    });

    filtered.forEach(m => {
      if (!m.score) return;
      const matchScore = m.score.match(/(\d+)\s*[-xX]\s*(\d+)/);
      if (!matchScore) return;

      const homeGoals = parseInt(matchScore[1], 10);
      const awayGoals = parseInt(matchScore[2], 10);

      const getOrCreate = (team: string): StandingRow => {
        if (!table.has(team)) {
          table.set(team, { team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 });
        }
        return table.get(team)!;
      };

      const home = getOrCreate(m.home);
      const away = getOrCreate(m.away);

      home.p += 1;
      away.p += 1;
      home.gf += homeGoals;
      home.ga += awayGoals;
      away.gf += awayGoals;
      away.ga += homeGoals;

      if (homeGoals > awayGoals) {
        home.w += 1;
        home.pts += 3;
        away.l += 1;
      } else if (homeGoals < awayGoals) {
        away.w += 1;
        away.pts += 3;
        home.l += 1;
      } else {
        home.d += 1;
        home.pts += 1;
        away.d += 1;
        away.pts += 1;
      }
    });

    return Array.from(table.values())
      .map(r => ({ ...r, gd: r.gf - r.ga }))
      .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || a.team.localeCompare(b.team));
  };

  const standings = computeStandings();

  // Get distinct groups available for selected league
  const leagueMatches = matches.filter(m => m.leagueKey === selectedLeagueKey);
  const groups = Array.from(new Set(leagueMatches.map(m => m.group || 'Sem Grupo')));

  return (
    <section id="classificacao" className="bg-[#16191E] rounded-2xl p-6 shadow-sm border border-[#1F2229] space-y-4">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F2229] pb-3">
        <h3 className="text-lg font-black text-gray-100 flex items-center gap-2">
          <ListOrdered className="w-5 h-5 text-[#FFCA28]" />
          <span>Tabela Classificativa Oficial</span>
        </h3>

        {/* Select League Dropdown */}
        <div className="flex items-center gap-2">
          <select
            value={selectedLeagueKey}
            onChange={(e) => {
              setSelectedLeagueKey(e.target.value);
              setSelectedGroup('all');
            }}
            className="px-3.5 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-xs font-bold focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
          >
            {LEAGUES.map(l => (
              <option key={l.key} value={l.key}>{l.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Group Selector if any */}
      {groups.length > 0 && groups[0] !== 'Sem Grupo' && (
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="text-gray-400">Grupo:</span>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-[#252A33] bg-[#1F2229] text-xs text-gray-200"
          >
            <option value="all">Todos os Grupos</option>
            {groups.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      )}

      {/* Table Component */}
      <div className="overflow-x-auto rounded-xl border border-[#1F2229]">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#12141A] text-gray-400 font-semibold uppercase tracking-wider text-[11px] border-b border-[#1F2229]">
            <tr>
              <th className="py-3 px-3 text-center">#</th>
              <th className="py-3 px-3">Equipa</th>
              <th className="py-3 px-2 text-center" title="Jogos">J</th>
              <th className="py-3 px-2 text-center" title="Vitórias">V</th>
              <th className="py-3 px-2 text-center" title="Empates">E</th>
              <th className="py-3 px-2 text-center" title="Derrotas">D</th>
              <th className="py-3 px-2 text-center" title="Golos Marcados">GM</th>
              <th className="py-3 px-2 text-center" title="Golos Sofridos">GS</th>
              <th className="py-3 px-2 text-center" title="Diferença de Golos">DG</th>
              <th className="py-3 px-3 text-center bg-[#0A0B0D] text-[#FFCA28] font-black">PTS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F2229] font-medium text-gray-300">
            {standings.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-6 text-center text-gray-500 italic">
                  Sem dados de classificação suficientes para esta seleção.
                </td>
              </tr>
            ) : (
              standings.map((row, idx) => {
                const pos = idx + 1;
                const isLeader = pos === 1;
                const isTop = pos <= 2;

                return (
                  <tr
                    key={row.team}
                    className={`hover:bg-[#1F2229] transition-colors ${
                      isLeader
                        ? 'bg-[#FFCA28]/10 font-bold'
                        : isTop
                        ? 'bg-[#1F2229]/50'
                        : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 text-center font-bold">
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] ${
                        isLeader
                          ? 'bg-[#FFCA28] text-[#0A0B0D] font-black shadow-[0_0_8px_rgba(255,202,40,0.4)]'
                          : isTop
                          ? 'bg-[#252A33] text-[#FFCA28] font-bold'
                          : 'bg-[#1F2229] text-gray-400'
                      }`}>
                        {pos}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-extrabold text-gray-100">
                      {row.team}
                    </td>
                    <td className="py-2.5 px-2 text-center">{row.p}</td>
                    <td className="py-2.5 px-2 text-center text-green-400 font-bold">{row.w}</td>
                    <td className="py-2.5 px-2 text-center text-gray-400">{row.d}</td>
                    <td className="py-2.5 px-2 text-center text-red-400">{row.l}</td>
                    <td className="py-2.5 px-2 text-center">{row.gf}</td>
                    <td className="py-2.5 px-2 text-center">{row.ga}</td>
                    <td className="py-2.5 px-2 text-center font-semibold">{row.gd > 0 ? `+${row.gd}` : row.gd}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-black text-[#FFCA28] bg-[#12141A]">
                      {row.pts}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
};
