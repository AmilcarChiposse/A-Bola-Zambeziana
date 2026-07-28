import React from 'react';
import { Trophy, Shield, Moon, Sun, Lock, UserCheck, LogOut, Radio } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onOpenAuthModal: () => void;
  onOpenAdminPanel: () => void;
  onSignOut: () => void;
  liveMatchesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleTheme,
  currentUser,
  isAdmin,
  onOpenAuthModal,
  onOpenAdminPanel,
  onSignOut,
  liveMatchesCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0E1015] shadow-md transition-colors border-b border-[#1F2229]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 text-white font-extrabold text-xl tracking-tight">
          <div className="w-10 h-10 rounded-xl bg-[#FFCA28] text-[#0A0B0D] flex items-center justify-center font-black text-xl shadow-[0_0_15px_rgba(255,202,40,0.3)]">
            F
          </div>
          <div className="flex flex-col">
            <span className="leading-none text-lg">A Bola <span className="text-[#FFCA28]">Zambéziana</span></span>
            <span className="text-[10px] text-gray-500 tracking-widest uppercase font-semibold mt-1">Portal Desportivo</span>
          </div>
        </a>

        {/* Live Badge if any live games */}
        {liveMatchesCount > 0 && (
          <a
            href="#ligas"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/10 text-red-400 font-bold text-xs animate-pulse border border-red-500/20"
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{liveMatchesCount} {liveMatchesCount === 1 ? 'Jogo Ao Vivo' : 'Jogos Ao Vivo'}</span>
          </a>
        )}

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 font-medium text-sm text-gray-300">
          <a href="#inicio" className="hover:text-[#FFCA28] transition-colors">Início</a>
          <a href="#ligas" className="hover:text-[#FFCA28] transition-colors">Confrontos</a>
          <a href="#classificacao" className="hover:text-[#FFCA28] transition-colors">Classificação</a>
          <a href="#noticias" className="hover:text-[#FFCA28] transition-colors">Notícias</a>
          <a href="#comentarios" className="hover:text-[#FFCA28] transition-colors">Comunidade</a>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-gray-400 hover:text-[#FFCA28] hover:bg-[#1F2229] transition-colors"
            title="Alternar tema"
          >
            {darkMode ? <Sun className="w-5 h-5 text-[#FFCA28]" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User Auth or Admin Panel */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  onClick={onOpenAdminPanel}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFCA28] text-[#0A0B0D] font-bold text-xs hover:bg-[#ffd54f] transition-all shadow-[0_0_12px_rgba(255,202,40,0.25)]"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Painel Admin</span>
                </button>
              )}
              <div className="flex items-center gap-1.5 bg-[#1F2229] text-gray-200 px-3 py-2 rounded-xl text-xs font-semibold border border-[#252A33]">
                <UserCheck className="w-3.5 h-3.5 text-[#FFCA28]" />
                <span className="max-w-[100px] truncate">{currentUser.email?.split('@')[0]}</span>
              </div>
              <button
                onClick={onSignOut}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-[#1F2229] rounded-xl transition-colors"
                title="Sair da conta"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1F2229] hover:bg-[#252A33] text-gray-200 font-semibold text-xs sm:text-sm border border-[#252A33] transition-all"
            >
              <Lock className="w-3.5 h-3.5 text-[#FFCA28]" />
              <span>Entrar / Admin</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
