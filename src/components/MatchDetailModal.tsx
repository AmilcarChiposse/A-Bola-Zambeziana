import React, { useState } from 'react';
import { X, Trophy, Users, Activity, UserCheck, Calendar, Clock, AlertCircle, Shield, Award, Target, Flame } from 'lucide-react';
import { Match } from '../types';

interface MatchDetailModalProps {
  match: Match | null;
  onClose: () => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({ match, onClose }) => {
  const [activeTeamTab, setActiveTeamTab] = useState<'home' | 'away'>('home');

  if (!match) return null;

  const lineup = match.lineup || {};
  const details = match.matchDetails || {};

  const homeLineup = lineup.homeLineup || {
    gk: lineup.gk,
    def: lineup.def,
    mid: lineup.mid,
    fwd: lineup.fwd,
    subs: lineup.subs
  };

  const awayLineup = lineup.awayLineup || {};

  const homePossession = parseInt(details.homePossession || '50', 10);
  const awayPossession = parseInt(details.awayPossession || '50', 10);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[92vh] bg-[#12141A] rounded-2xl shadow-2xl overflow-y-auto border border-[#1F2229]">
        
        {/* Modal Header */}
        <div className="bg-[#0A0B0D] text-gray-100 p-6 relative border-b border-[#1F2229]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#1F2229] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Trophy className="w-4 h-4" />
            <span>{match.leagueName} · {match.matchJornada || 'Jornada'}</span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="text-left flex-1">
              <h3 className="text-lg sm:text-xl font-black text-gray-100">{match.home}</h3>
            </div>
            <div className="px-4 py-1.5 bg-[#16191E] border border-[#252A33] rounded-xl text-center shrink-0 mx-2">
              <span className="text-xl sm:text-2xl font-extrabold text-[#FFCA28] tracking-wider">{match.score}</span>
            </div>
            <div className="text-right flex-1">
              <h3 className="text-lg sm:text-xl font-black text-gray-100">{match.away}</h3>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {match.matchDate ? new Date(match.matchDate).toLocaleDateString('pt-PT') : 'A definir'}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {match.matchTime || '--:--'} {details.timePlayed ? `(${details.timePlayed})` : ''}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#16191E] border border-[#252A33] text-[#FFCA28] font-bold">
              {match.status}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 text-sm">
          
          {/* Referee */}
          {match.referee && (
            <div className="flex items-center gap-2 p-3 bg-[#16191E] border border-[#1F2229] rounded-xl text-gray-300 text-xs">
              <UserCheck className="w-4 h-4 text-[#FFCA28]" />
              <span><strong>Árbitro do Encontro:</strong> {match.referee}</span>
            </div>
          )}

          {/* Individual Goal Scorers */}
          {(details.homeScorers || details.awayScorers) && (
            <div className="p-4 bg-[#16191E] border border-[#1F2229] rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-4 h-4" /> Golos & Marcadores Individuais
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-bold text-gray-200 block mb-1">{match.home}</span>
                  {details.homeScorers ? (
                    <div className="text-gray-300 bg-[#1F2229] p-2 rounded-lg border border-[#252A33]">
                      ⚽ {details.homeScorers}
                    </div>
                  ) : (
                    <span className="text-gray-500 italic">Sem golos assinalados</span>
                  )}
                </div>
                <div>
                  <span className="font-bold text-gray-200 block mb-1">{match.away}</span>
                  {details.awayScorers ? (
                    <div className="text-gray-300 bg-[#1F2229] p-2 rounded-lg border border-[#252A33]">
                      ⚽ {details.awayScorers}
                    </div>
                  ) : (
                    <span className="text-gray-500 italic">Sem golos assinalados</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Match Statistics & Cards */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-[#FFCA28] flex items-center gap-2 border-b pb-1 border-[#1F2229]">
              <Activity className="w-4 h-4 text-[#FFCA28]" />
              <span>Domínio de Jogo, Posse & Cartões Disciplinares</span>
            </h4>

            {/* Possession Bar */}
            <div className="p-4 bg-[#16191E] border border-[#1F2229] rounded-xl space-y-2">
              <div className="flex justify-between text-xs font-bold text-gray-200">
                <span>{match.home} ({homePossession}%)</span>
                <span>Posse de Bola</span>
                <span>{match.away} ({awayPossession}%)</span>
              </div>
              <div className="w-full h-3 bg-[#1F2229] rounded-full overflow-hidden flex border border-[#252A33]">
                <div style={{ width: `${homePossession}%` }} className="bg-[#FFCA28] h-full"></div>
                <div style={{ width: `${awayPossession}%` }} className="bg-gray-600 h-full"></div>
              </div>
            </div>

            {/* Cards Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#16191E] border border-[#1F2229] rounded-xl space-y-1">
                <span className="font-bold text-gray-200 block border-b border-[#252A33] pb-1">
                  Cartões - {match.home}
                </span>
                <div className="flex items-center gap-4 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-4 bg-yellow-400 rounded-sm inline-block shadow"></span>
                    <span className="text-gray-300 font-bold">{details.homeYellowCards || '0'} Amarelos</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-4 bg-red-600 rounded-sm inline-block shadow"></span>
                    <span className="text-gray-300 font-bold">{details.homeRedCards || '0'} Vermelhos</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#16191E] border border-[#1F2229] rounded-xl space-y-1">
                <span className="font-bold text-gray-200 block border-b border-[#252A33] pb-1">
                  Cartões - {match.away}
                </span>
                <div className="flex items-center gap-4 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-4 bg-yellow-400 rounded-sm inline-block shadow"></span>
                    <span className="text-gray-300 font-bold">{details.awayYellowCards || '0'} Amarelos</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-4 bg-red-600 rounded-sm inline-block shadow"></span>
                    <span className="text-gray-300 font-bold">{details.awayRedCards || '0'} Vermelhos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* General Stats Grid */}
            <div className="grid grid-cols-3 gap-3 text-xs text-center">
              <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                <span className="text-gray-400 block text-[11px]">Remates</span>
                <span className="font-bold text-gray-100">{details.shots || '0 - 0'}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                <span className="text-gray-400 block text-[11px]">Cantos</span>
                <span className="font-bold text-gray-100">{details.corners || '0 - 0'}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                <span className="text-gray-400 block text-[11px]">Faltas</span>
                <span className="font-bold text-gray-100">{details.fouls || '0 - 0'}</span>
              </div>
            </div>

            {details.notes && (
              <div className="p-3 bg-[#16191E] border border-[#FFCA28]/30 text-gray-300 rounded-xl text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#FFCA28] mt-0.5" />
                <div>
                  <span className="font-bold text-[#FFCA28] block">Observações do Encontro:</span>
                  <span>{details.notes}</span>
                </div>
              </div>
            )}
          </div>

          {/* Lineups by Team & Position */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b pb-2 border-[#1F2229]">
              <h4 className="font-extrabold text-[#FFCA28] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#FFCA28]" />
                <span>Escalações Táticas por Posição</span>
              </h4>

              {/* Team Selector Buttons */}
              <div className="flex gap-1 bg-[#16191E] p-1 rounded-xl border border-[#252A33] text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTeamTab('home')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    activeTeamTab === 'home'
                      ? 'bg-[#FFCA28] text-[#0A0B0D]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {match.home}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTeamTab('away')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    activeTeamTab === 'away'
                      ? 'bg-[#FFCA28] text-[#0A0B0D]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {match.away}
                </button>
              </div>
            </div>

            {activeTeamTab === 'home' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">🧤 Guarda-Redes (GK):</span>
                  <span className="text-gray-300">{homeLineup.gk || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">🛡️ Defesas (DEF):</span>
                  <span className="text-gray-300">{homeLineup.def || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">⚙️ Médios (MID):</span>
                  <span className="text-gray-300">{homeLineup.mid || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">⚡ Avançados (FWD):</span>
                  <span className="text-gray-300">{homeLineup.fwd || 'Não especificado'}</span>
                </div>
                {homeLineup.subs && (
                  <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229] sm:col-span-2">
                    <span className="font-bold text-gray-400 block mb-0.5">🔁 Suplentes / Reservas:</span>
                    <span className="text-gray-300">{homeLineup.subs}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">🧤 Guarda-Redes (GK):</span>
                  <span className="text-gray-300">{awayLineup.gk || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">🛡️ Defesas (DEF):</span>
                  <span className="text-gray-300">{awayLineup.def || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">⚙️ Médios (MID):</span>
                  <span className="text-gray-300">{awayLineup.mid || 'Não especificado'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229]">
                  <span className="font-bold text-[#FFCA28] block mb-0.5">⚡ Avançados (FWD):</span>
                  <span className="text-gray-300">{awayLineup.fwd || 'Não especificado'}</span>
                </div>
                {awayLineup.subs && (
                  <div className="p-2.5 rounded-xl bg-[#16191E] border border-[#1F2229] sm:col-span-2">
                    <span className="font-bold text-gray-400 block mb-0.5">🔁 Suplentes / Reservas:</span>
                    <span className="text-gray-300">{awayLineup.subs}</span>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
