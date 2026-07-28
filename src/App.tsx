import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { auth } from './lib/firebase';
import {
  subscribeMatches,
  subscribeNews,
  subscribeAds,
  subscribeComments,
  subscribeSubscribers,
  seedInitialFirebaseData
} from './lib/firebaseData';
import { Match, NewsArticle, Advertisement, CommentItem, Subscriber } from './types';

import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { Hero } from './components/Hero';
import { TopPanel } from './components/TopPanel';
import { MatchesSection } from './components/MatchesSection';
import { MatchDetailModal } from './components/MatchDetailModal';
import { StandingsTable } from './components/StandingsTable';
import { CalendarSection } from './components/CalendarSection';
import { NewsSection } from './components/NewsSection';
import { NewsDetailModal } from './components/NewsDetailModal';
import { AdsSection } from './components/AdsSection';
import { CommentsSection } from './components/CommentsSection';
import { NewsletterBox } from './components/NewsletterBox';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(true); // Allow logged-in user or guest admin view

  // Firebase Realtime Collections
  const [matches, setMatches] = useState<Match[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  // Team History Modal
  const [historyTeamName, setHistoryTeamName] = useState<string | null>(null);

  // Theme Sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        setIsAdmin(true);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const handleLocalLogin = (email?: string) => {
    setCurrentUser({
      uid: 'local-admin',
      email: email || 'admin@zambezia.mz',
      displayName: 'Administrador Local',
      emailVerified: true,
    } as any);
    setIsAdmin(true);
  };

  // Seed Initial Data & Subscribe Realtime
  useEffect(() => {
    seedInitialFirebaseData();

    const unsubMatches = subscribeMatches(setMatches);
    const unsubNews = subscribeNews(setNews);
    const unsubAds = subscribeAds(setAds);
    const unsubComments = subscribeComments(setComments);
    const unsubSubscribers = subscribeSubscribers(setSubscribers);

    return () => {
      unsubMatches();
      unsubNews();
      unsubAds();
      unsubComments();
      unsubSubscribers();
    };
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const liveMatchesCount = matches.filter(m => m.status === 'Ao Vivo').length;
  const cancelledMatchesCount = matches.filter(m => m.matchState === 'Cancelado').length;

  const historyMatches = historyTeamName
    ? matches.filter(m => m.home === historyTeamName || m.away === historyTeamName)
    : [];

  return (
    <div className={`min-h-screen bg-[#0A0B0D] text-[#E0E0E0] font-sans transition-colors`}>
      
      {/* Navigation Header */}
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
        onSignOut={handleSignOut}
        liveMatchesCount={liveMatchesCount}
      />

      {/* Main Hero Banner */}
      <Hero
        liveCount={liveMatchesCount}
        cancelledCount={cancelledMatchesCount}
      />

      {/* Search & Stats Bar */}
      <TopPanel
        matches={matches}
        news={news}
        onSelectMatch={setSelectedMatch}
        onSelectNews={setSelectedNews}
      />

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Main Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Matches & Leagues Section */}
          <MatchesSection
            matches={matches}
            onSelectMatch={setSelectedMatch}
            onOpenTeamHistory={setHistoryTeamName}
          />

          {/* Standings Table */}
          <StandingsTable matches={matches} />

          {/* Community Comments */}
          <CommentsSection
            comments={comments}
            currentUser={currentUser}
          />

        </div>

        {/* Right Sidebar Column (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Upcoming Matches Calendar */}
          <CalendarSection
            matches={matches}
            onSelectMatch={setSelectedMatch}
          />

          {/* Advertisements & Sponsors */}
          <AdsSection ads={ads} />

          {/* News Feed */}
          <NewsSection
            news={news}
            onSelectNews={setSelectedNews}
          />

          {/* Newsletter Box */}
          <NewsletterBox />

        </div>

      </main>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLocalLogin={handleLocalLogin}
      />

      <MatchDetailModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />

      <NewsDetailModal
        article={selectedNews}
        onClose={() => setSelectedNews(null)}
      />

      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        matches={matches}
        news={news}
        ads={ads}
        subscribers={subscribers}
      />

      {/* Team History Modal */}
      {historyTeamName && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md bg-[#16191E] rounded-2xl shadow-2xl p-6 border border-[#1F2229]">
            <div className="flex items-center justify-between border-b border-[#1F2229] pb-3">
              <h3 className="font-extrabold text-base text-[#FFCA28]">
                Histórico de Confrontos: {historyTeamName}
              </h3>
              <button
                onClick={() => setHistoryTeamName(null)}
                className="text-gray-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3 max-h-72 overflow-y-auto">
              {historyMatches.length === 0 ? (
                <p className="text-xs text-gray-500 italic">Sem jogos anteriores registados para esta equipa.</p>
              ) : (
                historyMatches.map(m => (
                  <div key={m.id} className="p-3 bg-[#1F2229] rounded-xl text-xs space-y-1 border border-[#252A33]">
                    <div className="font-bold text-gray-100">
                      {m.home} <span className="text-[#FFCA28] font-mono">{m.score}</span> {m.away}
                    </div>
                    <div className="text-[11px] text-gray-400">
                      {m.leagueName} · {m.matchDate ? new Date(m.matchDate).toLocaleDateString('pt-PT') : ''}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}
