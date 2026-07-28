import React, { useState } from 'react';
import { X, Shield, Plus, Edit2, Trash2, Trophy, Newspaper, Megaphone, Users, Save } from 'lucide-react';
import { Match, NewsArticle, Advertisement, Subscriber, MatchStatus, MatchState } from '../types';
import {
  addMatch, updateMatch, deleteMatch,
  addNews, updateNews, deleteNews,
  addAd, updateAd, deleteAd
} from '../lib/firebaseData';
import { LEAGUES } from './MatchesSection';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  matches: Match[];
  news: NewsArticle[];
  ads: Advertisement[];
  subscribers: Subscriber[];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  matches,
  news,
  ads,
  subscribers
}) => {
  const [activeTab, setActiveTab] = useState<'matches' | 'news' | 'ads' | 'subscribers'>('matches');

  // Match Form state
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const [score, setScore] = useState('0 - 0');
  const [leagueKey, setLeagueKey] = useState('provincial-a');
  const [matchStatus, setMatchStatus] = useState<MatchStatus>('Por Realizar');
  const [matchState, setMatchState] = useState<MatchState>('Ativo');
  const [matchDate, setMatchDate] = useState('');
  const [matchTime, setMatchTime] = useState('');
  const [referee, setReferee] = useState('');
  const [matchJornada, setMatchJornada] = useState('Jornada 1');
  const [group, setGroup] = useState('Grupo A');

  // Stats & Cards
  const [homePossession, setHomePossession] = useState('50');
  const [awayPossession, setAwayPossession] = useState('50');
  const [homeYellowCards, setHomeYellowCards] = useState('0');
  const [homeRedCards, setHomeRedCards] = useState('0');
  const [awayYellowCards, setAwayYellowCards] = useState('0');
  const [awayRedCards, setAwayRedCards] = useState('0');
  const [homeScorers, setHomeScorers] = useState('');
  const [awayScorers, setAwayScorers] = useState('');
  const [timePlayed, setTimePlayed] = useState("90'");
  const [shots, setShots] = useState('0 - 0');
  const [corners, setCorners] = useState('0 - 0');
  const [fouls, setFouls] = useState('0 - 0');

  // Home Team Lineup by Position
  const [homeGk, setHomeGk] = useState('');
  const [homeDef, setHomeDef] = useState('');
  const [homeMid, setHomeMid] = useState('');
  const [homeFwd, setHomeFwd] = useState('');
  const [homeSubs, setHomeSubs] = useState('');

  // Away Team Lineup by Position
  const [awayGk, setAwayGk] = useState('');
  const [awayDef, setAwayDef] = useState('');
  const [awayMid, setAwayMid] = useState('');
  const [awayFwd, setAwayFwd] = useState('');
  const [awaySubs, setAwaySubs] = useState('');

  const [notes, setNotes] = useState('');

  // News Form state
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDesc, setNewsDesc] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImg, setNewsImg] = useState('');
  const [newsFeatured, setNewsFeatured] = useState(false);

  // Ad Form state
  const [editingAdId, setEditingAdId] = useState<string | null>(null);
  const [adTitle, setAdTitle] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adImgUrl, setAdImgUrl] = useState('');
  const [adLinkText, setAdLinkText] = useState('Saber Mais');
  const [adUrl, setAdUrl] = useState('https://');
  const [adStars, setAdStars] = useState(5);

  if (!isOpen) return null;

  // Save / Update Match
  const handleSaveMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedLeague = LEAGUES.find(l => l.key === leagueKey);

    const matchPayload: Omit<Match, 'id'> = {
      home: homeTeam.trim(),
      away: awayTeam.trim(),
      score: score.trim(),
      leagueKey,
      leagueName: selectedLeague?.name || 'Liga Provincial',
      status: matchStatus,
      matchState,
      matchDate,
      matchTime,
      referee,
      matchJornada,
      group,
      lineup: {
        gk: homeGk,
        def: homeDef,
        mid: homeMid,
        fwd: homeFwd,
        subs: homeSubs,
        homeLineup: {
          gk: homeGk.trim(),
          def: homeDef.trim(),
          mid: homeMid.trim(),
          fwd: homeFwd.trim(),
          subs: homeSubs.trim(),
        },
        awayLineup: {
          gk: awayGk.trim(),
          def: awayDef.trim(),
          mid: awayMid.trim(),
          fwd: awayFwd.trim(),
          subs: awaySubs.trim(),
        }
      },
      matchDetails: {
        timePlayed,
        possession: `${homePossession}% - ${awayPossession}%`,
        homePossession,
        awayPossession,
        shots,
        corners,
        fouls,
        cards: `Casa (${homeYellowCards}A, ${homeRedCards}V) vs Fora (${awayYellowCards}A, ${awayRedCards}V)`,
        homeYellowCards,
        homeRedCards,
        awayYellowCards,
        awayRedCards,
        homeScorers: homeScorers.trim(),
        awayScorers: awayScorers.trim(),
        notes: notes.trim()
      }
    };

    try {
      if (editingMatchId) {
        await updateMatch(editingMatchId, matchPayload);
      } else {
        await addMatch(matchPayload);
      }
      resetMatchForm();
    } catch (err) {
      console.error("Error saving match:", err);
    }
  };

  const handleEditMatch = (m: Match) => {
    setEditingMatchId(m.id || null);
    setHomeTeam(m.home);
    setAwayTeam(m.away);
    setScore(m.score);
    setLeagueKey(m.leagueKey);
    setMatchStatus(m.status);
    setMatchState(m.matchState);
    setMatchDate(m.matchDate || '');
    setMatchTime(m.matchTime || '');
    setReferee(m.referee || '');
    setMatchJornada(m.matchJornada || 'Jornada 1');
    setGroup(m.group || '');

    setHomePossession(m.matchDetails?.homePossession || '50');
    setAwayPossession(m.matchDetails?.awayPossession || '50');
    setHomeYellowCards(m.matchDetails?.homeYellowCards || '0');
    setHomeRedCards(m.matchDetails?.homeRedCards || '0');
    setAwayYellowCards(m.matchDetails?.awayYellowCards || '0');
    setAwayRedCards(m.matchDetails?.awayRedCards || '0');
    setHomeScorers(m.matchDetails?.homeScorers || '');
    setAwayScorers(m.matchDetails?.awayScorers || '');
    setTimePlayed(m.matchDetails?.timePlayed || "90'");
    setShots(m.matchDetails?.shots || '0 - 0');
    setCorners(m.matchDetails?.corners || '0 - 0');
    setFouls(m.matchDetails?.fouls || '0 - 0');

    setHomeGk(m.lineup?.homeLineup?.gk || m.lineup?.gk || '');
    setHomeDef(m.lineup?.homeLineup?.def || m.lineup?.def || '');
    setHomeMid(m.lineup?.homeLineup?.mid || m.lineup?.mid || '');
    setHomeFwd(m.lineup?.homeLineup?.fwd || m.lineup?.fwd || '');
    setHomeSubs(m.lineup?.homeLineup?.subs || m.lineup?.subs || '');

    setAwayGk(m.lineup?.awayLineup?.gk || '');
    setAwayDef(m.lineup?.awayLineup?.def || '');
    setAwayMid(m.lineup?.awayLineup?.mid || '');
    setAwayFwd(m.lineup?.awayLineup?.fwd || '');
    setAwaySubs(m.lineup?.awayLineup?.subs || '');

    setNotes(m.matchDetails?.notes || '');
  };

  const resetMatchForm = () => {
    setEditingMatchId(null);
    setHomeTeam('');
    setAwayTeam('');
    setScore('0 - 0');
    setMatchDate('');
    setMatchTime('');
    setReferee('');
    setHomePossession('50');
    setAwayPossession('50');
    setHomeYellowCards('0');
    setHomeRedCards('0');
    setAwayYellowCards('0');
    setAwayRedCards('0');
    setHomeScorers('');
    setAwayScorers('');
    setTimePlayed("90'");
    setShots('0 - 0');
    setCorners('0 - 0');
    setFouls('0 - 0');
    setHomeGk('');
    setHomeDef('');
    setHomeMid('');
    setHomeFwd('');
    setHomeSubs('');
    setAwayGk('');
    setAwayDef('');
    setAwayMid('');
    setAwayFwd('');
    setAwaySubs('');
    setNotes('');
  };

  // Save / Update News
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const newsPayload: Omit<NewsArticle, 'id'> = {
      title: newsTitle.trim(),
      desc: newsDesc.trim(),
      content: newsContent.trim(),
      img: newsImg.trim(),
      featured: newsFeatured
    };

    try {
      if (editingNewsId) {
        await updateNews(editingNewsId, newsPayload);
      } else {
        await addNews(newsPayload);
      }
      resetNewsForm();
    } catch (err) {
      console.error("Error saving news:", err);
    }
  };

  const handleEditNews = (n: NewsArticle) => {
    setEditingNewsId(n.id || null);
    setNewsTitle(n.title);
    setNewsDesc(n.desc);
    setNewsContent(n.content || '');
    setNewsImg(n.img || '');
    setNewsFeatured(Boolean(n.featured));
  };

  const resetNewsForm = () => {
    setEditingNewsId(null);
    setNewsTitle('');
    setNewsDesc('');
    setNewsContent('');
    setNewsImg('');
    setNewsFeatured(false);
  };

  // Save / Update Ad
  const handleSaveAd = async (e: React.FormEvent) => {
    e.preventDefault();
    const adPayload: Omit<Advertisement, 'id'> = {
      title: adTitle.trim(),
      desc: adDesc.trim(),
      imageUrl: adImgUrl.trim(),
      linkText: adLinkText.trim(),
      url: adUrl.trim(),
      stars: adStars
    };

    try {
      if (editingAdId) {
        await updateAd(editingAdId, adPayload);
      } else {
        await addAd(adPayload);
      }
      resetAdForm();
    } catch (err) {
      console.error("Error saving ad:", err);
    }
  };

  const handleEditAd = (a: Advertisement) => {
    setEditingAdId(a.id || null);
    setAdTitle(a.title);
    setAdDesc(a.desc);
    setAdImgUrl(a.imageUrl || '');
    setAdLinkText(a.linkText || 'Saber Mais');
    setAdUrl(a.url || '');
    setAdStars(a.stars || 5);
  };

  const resetAdForm = () => {
    setEditingAdId(null);
    setAdTitle('');
    setAdDesc('');
    setAdImgUrl('');
    setAdLinkText('Saber Mais');
    setAdUrl('https://');
    setAdStars(5);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#12141A] rounded-2xl shadow-2xl overflow-y-auto border border-[#1F2229] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#0A0B0D] text-gray-100 p-6 relative flex items-center justify-between shrink-0 border-b border-[#1F2229]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#16191E] border border-[#252A33] flex items-center justify-center text-[#FFCA28]">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black">Painel de Administração Firebase</h3>
              <p className="text-xs text-gray-400">
                Gestão centralizada de partidas, notícias, anúncios e subscritores em tempo real
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#1F2229] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="bg-[#16191E] p-2 flex gap-2 border-b border-[#1F2229] text-xs font-extrabold shrink-0">
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
              activeTab === 'matches'
                ? 'bg-[#FFCA28] text-[#0A0B0D] shadow-[0_0_12px_rgba(255,202,40,0.25)]'
                : 'text-gray-400 hover:bg-[#1F2229]'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Jogos ({matches.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
              activeTab === 'news'
                ? 'bg-[#FFCA28] text-[#0A0B0D] shadow-[0_0_12px_rgba(255,202,40,0.25)]'
                : 'text-gray-400 hover:bg-[#1F2229]'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Notícias ({news.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('ads')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
              activeTab === 'ads'
                ? 'bg-[#FFCA28] text-[#0A0B0D] shadow-[0_0_12px_rgba(255,202,40,0.25)]'
                : 'text-gray-400 hover:bg-[#1F2229]'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>Publicidades ({ads.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscribers')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
              activeTab === 'subscribers'
                ? 'bg-[#FFCA28] text-[#0A0B0D] shadow-[0_0_12px_rgba(255,202,40,0.25)]'
                : 'text-gray-400 hover:bg-[#1F2229]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Subscritores ({subscribers.length})</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* TAB 1: MATCHES */}
          {activeTab === 'matches' && (
            <div className="space-y-6">
              
              {/* Form */}
              <form onSubmit={handleSaveMatch} className="p-4 bg-[#16191E] rounded-2xl border border-[#1F2229] space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-[#FFCA28]">
                    {editingMatchId ? 'Editar Confronto Existente' : 'Inserir Novo Confronto'}
                  </h4>
                  {editingMatchId && (
                    <button
                      type="button"
                      onClick={resetMatchForm}
                      className="text-xs text-gray-400 hover:underline"
                    >
                      Cancelar Edição
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Liga / Campeonato</label>
                    <select
                      value={leagueKey}
                      onChange={(e) => setLeagueKey(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    >
                      {LEAGUES.map(l => (
                        <option key={l.key} value={l.key}>{l.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Estado do Jogo</label>
                    <select
                      value={matchStatus}
                      onChange={(e) => setMatchStatus(e.target.value as MatchStatus)}
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    >
                      <option value="Por Realizar">Por Realizar</option>
                      <option value="Ao Vivo">Ao Vivo (Live)</option>
                      <option value="Finalizado">Finalizado</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Situação do Confronto</label>
                    <select
                      value={matchState}
                      onChange={(e) => setMatchState(e.target.value as MatchState)}
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    >
                      <option value="Ativo">Ativo</option>
                      <option value="Cancelado">Cancelado</option>
                      <option value="Por Definir">Por Definir</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Equipa da Casa</label>
                    <input
                      type="text"
                      required
                      value={homeTeam}
                      onChange={(e) => setHomeTeam(e.target.value)}
                      placeholder="Ex: Ferroviário de Quelimane"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Resultado (Golos)</label>
                    <input
                      type="text"
                      required
                      value={score}
                      onChange={(e) => setScore(e.target.value)}
                      placeholder="2 - 1"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-[#FFCA28] font-mono text-center font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Equipa de Fora</label>
                    <input
                      type="text"
                      required
                      value={awayTeam}
                      onChange={(e) => setAwayTeam(e.target.value)}
                      placeholder="Ex: Matchedje de Mocuba"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Data</label>
                    <input
                      type="date"
                      value={matchDate}
                      onChange={(e) => setMatchDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Hora</label>
                    <input
                      type="time"
                      value={matchTime}
                      onChange={(e) => setMatchTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Jornada</label>
                    <input
                      type="text"
                      value={matchJornada}
                      onChange={(e) => setMatchJornada(e.target.value)}
                      placeholder="Jornada 1"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Grupo / Fase</label>
                    <input
                      type="text"
                      value={group}
                      onChange={(e) => setGroup(e.target.value)}
                      placeholder="Grupo A"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                </div>

                {/* Secção 1: Marcadores de Golos & Árbitro */}
                <div className="p-3 bg-[#111318] rounded-xl border border-[#1F2229] space-y-3">
                  <h5 className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider">
                    ⚽ Golos Marcados & Marcadores Individuais
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">Marcadores (Equipa Casa)</label>
                      <input
                        type="text"
                        value={homeScorers}
                        onChange={(e) => setHomeScorers(e.target.value)}
                        placeholder="Ex: Santos 14', Mateus 72'"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">Marcadores (Equipa Fora)</label>
                      <input
                        type="text"
                        value={awayScorers}
                        onChange={(e) => setAwayScorers(e.target.value)}
                        placeholder="Ex: António 45'"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">Árbitro do Encontro</label>
                      <input
                        type="text"
                        value={referee}
                        onChange={(e) => setReferee(e.target.value)}
                        placeholder="Ex: Alberto Macuácua"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Secção 2: Posse de Bola & Cartões Disciplinares */}
                <div className="p-3 bg-[#111318] rounded-xl border border-[#1F2229] space-y-3">
                  <h5 className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider">
                    🟨 Cartões Aplicados & Posse de Bola (%)
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">Posse Casa (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={homePossession}
                        onChange={(e) => setHomePossession(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">Posse Fora (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={awayPossession}
                        onChange={(e) => setAwayPossession(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-yellow-400 mb-1">🟨 Amarelos Casa</label>
                      <input
                        type="number"
                        min="0"
                        value={homeYellowCards}
                        onChange={(e) => setHomeYellowCards(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-red-500 mb-1">🟥 Vermelhos Casa</label>
                      <input
                        type="number"
                        min="0"
                        value={homeRedCards}
                        onChange={(e) => setHomeRedCards(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-yellow-400 mb-1">🟨 Amarelos Fora</label>
                      <input
                        type="number"
                        min="0"
                        value={awayYellowCards}
                        onChange={(e) => setAwayYellowCards(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-red-500 mb-1">🟥 Vermelhos Fora</label>
                      <input
                        type="number"
                        min="0"
                        value={awayRedCards}
                        onChange={(e) => setAwayRedCards(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-center font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* Secção 3: Estatísticas Gerais de Jogo */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Tempo de Jogo Decorrido</label>
                    <input
                      type="text"
                      value={timePlayed}
                      onChange={(e) => setTimePlayed(e.target.value)}
                      placeholder="90' ou 45'+2"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Remates (Casa - Fora)</label>
                    <input
                      type="text"
                      value={shots}
                      onChange={(e) => setShots(e.target.value)}
                      placeholder="12 - 8"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Cantos (Casa - Fora)</label>
                    <input
                      type="text"
                      value={corners}
                      onChange={(e) => setCorners(e.target.value)}
                      placeholder="6 - 3"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">Faltas (Casa - Fora)</label>
                    <input
                      type="text"
                      value={fouls}
                      onChange={(e) => setFouls(e.target.value)}
                      placeholder="10 - 14"
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                </div>

                {/* Secção 4: Jogadores por Posição em Campo - Equipa Casa */}
                <div className="p-3 bg-[#111318] rounded-xl border border-[#1F2229] space-y-3">
                  <h5 className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider">
                    👕 Jogadores por Posição em Campo — Equipa da Casa ({homeTeam || 'Casa'})
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">🧤 Guarda-Redes (GK)</label>
                      <input
                        type="text"
                        value={homeGk}
                        onChange={(e) => setHomeGk(e.target.value)}
                        placeholder="Ex: 1. Manuel Silva"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">🛡️ Defesas (DEF)</label>
                      <input
                        type="text"
                        value={homeDef}
                        onChange={(e) => setHomeDef(e.target.value)}
                        placeholder="Ex: 2. Carlos, 3. Pedro, 4. André, 5. João"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">⚙️ Médios (MID)</label>
                      <input
                        type="text"
                        value={homeMid}
                        onChange={(e) => setHomeMid(e.target.value)}
                        placeholder="Ex: 6. Lucas, 8. Miguel, 10. Santos"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">⚡ Avançados (FWD)</label>
                      <input
                        type="text"
                        value={homeFwd}
                        onChange={(e) => setHomeFwd(e.target.value)}
                        placeholder="Ex: 7. Rafael, 9. Mateus, 11. David"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-gray-300 mb-1">🔁 Suplentes / Reservas</label>
                      <input
                        type="text"
                        value={homeSubs}
                        onChange={(e) => setHomeSubs(e.target.value)}
                        placeholder="Ex: 12. José, 14. Tomas, 17. Nelson"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Secção 5: Jogadores por Posição em Campo - Equipa Fora */}
                <div className="p-3 bg-[#111318] rounded-xl border border-[#1F2229] space-y-3">
                  <h5 className="text-xs font-bold text-[#FFCA28] uppercase tracking-wider">
                    👕 Jogadores por Posição em Campo — Equipa de Fora ({awayTeam || 'Fora'})
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">🧤 Guarda-Redes (GK)</label>
                      <input
                        type="text"
                        value={awayGk}
                        onChange={(e) => setAwayGk(e.target.value)}
                        placeholder="Ex: 12. Joaquim Mário"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">🛡️ Defesas (DEF)</label>
                      <input
                        type="text"
                        value={awayDef}
                        onChange={(e) => setAwayDef(e.target.value)}
                        placeholder="Ex: 2. Daniel, 3. Vasco, 4. Inácio, 5. Sérgio"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">⚙️ Médios (MID)</label>
                      <input
                        type="text"
                        value={awayMid}
                        onChange={(e) => setAwayMid(e.target.value)}
                        placeholder="Ex: 6. Filipe, 8. Bernardo, 10. António"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-300 mb-1">⚡ Avançados (FWD)</label>
                      <input
                        type="text"
                        value={awayFwd}
                        onChange={(e) => setAwayFwd(e.target.value)}
                        placeholder="Ex: 9. Bruno, 11. Gabriel"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-gray-300 mb-1">🔁 Suplentes / Reservas</label>
                      <input
                        type="text"
                        value={awaySubs}
                        onChange={(e) => setAwaySubs(e.target.value)}
                        placeholder="Ex: 13. Marcos, 15. Tiago, 18. Duarte"
                        className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Secção 6: Observações do Jogo */}
                <div className="text-xs">
                  <label className="block font-semibold text-gray-300 mb-1">Observações do Encontro</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Notas táticas, incidentes ou destaques do jogo..."
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 placeholder-gray-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-bold text-xs rounded-xl transition-all shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingMatchId ? 'Atualizar Jogo no Firebase' : 'Guardar Novo Jogo'}</span>
                </button>
              </form>

              {/* Match List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Jogos Registados em Tempo Real</h4>
                {matches.map(m => (
                  <div key={m.id} className="p-3 bg-[#16191E] rounded-xl border border-[#1F2229] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-gray-100">
                        {m.home} <span className="text-[#FFCA28]">{m.score}</span> {m.away}
                      </div>
                      <div className="text-gray-400 text-[11px]">
                        {m.leagueName} · {m.status} · {m.matchJornada}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditMatch(m)}
                        className="p-1.5 bg-[#FFCA28] text-[#0A0B0D] rounded-lg hover:bg-[#ffd54f]"
                        title="Editar"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => m.id && deleteMatch(m.id)}
                        className="p-1.5 bg-red-600/80 text-white rounded-lg hover:bg-red-600"
                        title="Eliminar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 2: NEWS */}
          {activeTab === 'news' && (
            <div className="space-y-6">
              
              <form onSubmit={handleSaveNews} className="p-4 bg-[#16191E] rounded-2xl border border-[#1F2229] space-y-4 text-xs">
                <h4 className="text-sm font-extrabold text-[#FFCA28]">
                  {editingNewsId ? 'Editar Notícia' : 'Publicar Nova Notícia'}
                </h4>

                <div>
                  <label className="block font-semibold mb-1 text-gray-300">Título da Notícia</label>
                  <input
                    type="text"
                    required
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="Ex: Liderança no Campeonato Provincial..."
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-gray-300">Resumo / Descrição Curta</label>
                  <textarea
                    required
                    rows={2}
                    value={newsDesc}
                    onChange={(e) => setNewsDesc(e.target.value)}
                    placeholder="Síntese da notícia..."
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-gray-300">Conteúdo Completo do Artigo</label>
                  <textarea
                    rows={4}
                    value={newsContent}
                    onChange={(e) => setNewsContent(e.target.value)}
                    placeholder="Escreva o artigo detalhado..."
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-gray-300">URL da Imagem de Capa</label>
                    <input
                      type="url"
                      value={newsImg}
                      onChange={(e) => setNewsImg(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>

                  <div className="flex items-center pt-5">
                    <label className="inline-flex items-center gap-2 cursor-pointer font-bold text-gray-300">
                      <input
                        type="checkbox"
                        checked={newsFeatured}
                        onChange={(e) => setNewsFeatured(e.target.checked)}
                        className="rounded text-[#FFCA28] focus:ring-[#FFCA28] w-4 h-4 bg-[#1F2229]"
                      />
                      <span>Marcar como Notícia em Destaque</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-bold text-xs rounded-xl transition-all shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingNewsId ? 'Atualizar Notícia' : 'Publicar Notícia'}</span>
                </button>
              </form>

              {/* News List */}
              <div className="space-y-2">
                {news.map(n => (
                  <div key={n.id} className="p-3 bg-[#16191E] rounded-xl border border-[#1F2229] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-gray-100">
                        {n.title} {n.featured && <span className="text-[#FFCA28] font-normal">★ Destaque</span>}
                      </div>
                      <div className="text-gray-400 text-[11px] line-clamp-1">{n.desc}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditNews(n)} className="p-1.5 bg-[#FFCA28] text-[#0A0B0D] rounded-lg"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => n.id && deleteNews(n.id)} className="p-1.5 bg-red-600/80 text-white rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: ADS */}
          {activeTab === 'ads' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveAd} className="p-4 bg-[#16191E] rounded-2xl border border-[#1F2229] space-y-4 text-xs">
                <h4 className="text-sm font-extrabold text-[#FFCA28]">
                  {editingAdId ? 'Editar Anúncio' : 'Inserir Anúncio Publicitário'}
                </h4>

                <div>
                  <label className="block font-semibold mb-1 text-gray-300">Título do Patrocinador</label>
                  <input
                    type="text"
                    required
                    value={adTitle}
                    onChange={(e) => setAdTitle(e.target.value)}
                    placeholder="Ex: Banco Comercial de Moçambique"
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-gray-300">Descrição Curta</label>
                  <input
                    type="text"
                    required
                    value={adDesc}
                    onChange={(e) => setAdDesc(e.target.value)}
                    placeholder="Ex: Apoie o desporto provincial..."
                    className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-gray-300">URL da Imagem do Anúncio</label>
                    <input
                      type="url"
                      value={adImgUrl}
                      onChange={(e) => setAdImgUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-gray-300">URL do Link de Destino</label>
                    <input
                      type="url"
                      value={adUrl}
                      onChange={(e) => setAdUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-bold text-xs rounded-xl transition-all shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAdId ? 'Atualizar Anúncio' : 'Guardar Anúncio'}</span>
                </button>
              </form>

              <div className="space-y-2">
                {ads.map(a => (
                  <div key={a.id} className="p-3 bg-[#16191E] rounded-xl border border-[#1F2229] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-gray-100">{a.title}</div>
                      <div className="text-gray-400 text-[11px]">{a.desc}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditAd(a)} className="p-1.5 bg-[#FFCA28] text-[#0A0B0D] rounded-lg"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => a.id && deleteAd(a.id)} className="p-1.5 bg-red-600/80 text-white rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SUBSCRIBERS */}
          {activeTab === 'subscribers' && (
            <div className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#FFCA28]">
                Subscritores do Boletim Informativo (Firebase Firestore)
              </h4>

              <div className="divide-y divide-[#1F2229] bg-[#16191E] rounded-xl border border-[#1F2229] p-2">
                {subscribers.length === 0 ? (
                  <p className="text-xs text-gray-400 p-4 text-center">Nenhum subscritor de email registado ainda.</p>
                ) : (
                  subscribers.map(s => (
                    <div key={s.id} className="p-3 flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-100">{s.email}</span>
                      <span className="text-gray-400 text-[11px]">
                        {s.createdAt ? new Date(s.createdAt).toLocaleDateString('pt-PT') : ''}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
