import React, { useState } from 'react';
import { X, Lock, Mail, UserPlus, LogIn, ShieldAlert, Globe } from 'lucide-react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLocalLogin?: (email?: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLocalLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showLocalFallback, setShowLocalFallback] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLocalAdminLogin = () => {
    if (onLocalLogin) {
      onLocalLogin(email || 'admin@zambezia.mz');
    }
    onClose();
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    setShowLocalFallback(false);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onClose();
    } catch (err: any) {
      console.error("Google Auth error:", err);
      if (err.code === 'auth/operation-not-allowed') {
        setErrorMsg('O login com Google não está ativo na Consola do Firebase. Ative-o em Firebase Console -> Authentication -> Sign-in method, ou aceda via Modo Local.');
        setShowLocalFallback(true);
      } else if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg('A janela de autenticação foi fechada.');
      } else {
        setErrorMsg(err.message || 'Erro ao iniciar sessão com a conta Google.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setShowLocalFallback(false);
    setLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onClose();
    } catch (err: any) {
      console.error("Auth error:", err);
      if (err.code === 'auth/operation-not-allowed') {
        setErrorMsg('O método Email/Password não está ativado no Firebase Console para este projeto. Ative-o em "Authentication -> Sign-in method", ou continue no Modo Administrador Local abaixo.');
        setShowLocalFallback(true);
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setErrorMsg('Credenciais incorretas. Verifique o email e palavra-passe.');
      } else if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('Este email já se encontra registado.');
      } else if (err.code === 'auth/weak-password') {
        setErrorMsg('A palavra-passe deve ter pelo menos 6 caracteres.');
      } else {
        setErrorMsg(err.message || 'Erro ao efetuar autenticação no Firebase.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    setShowLocalFallback(false);
    try {
      await signInAnonymously(auth);
      onClose();
    } catch (err: any) {
      if (err.code === 'auth/operation-not-allowed') {
        setErrorMsg('O acesso Anónimo não está ativo no Firebase. Pode aceder diretamente via Modo Local abaixo.');
        setShowLocalFallback(true);
      } else {
        setErrorMsg('Erro ao entrar como visitante.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-[#12141A] rounded-2xl shadow-2xl overflow-hidden border border-[#1F2229]">
        
        {/* Header */}
        <div className="bg-[#0A0B0D] text-gray-100 p-6 relative border-b border-[#1F2229]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#1F2229] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1 text-[#FFCA28] text-xs font-bold uppercase tracking-wider">
            <Lock className="w-4 h-4" /> Autenticação Firebase
          </div>
          <h3 className="text-xl font-extrabold text-gray-100">
            {isSignUp ? 'Criar Conta de Utilizador' : 'Acesso ao Painel & Conta'}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Gira os conteúdos do portal ou interaja com a comunidade.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-lg bg-red-950/60 text-red-300 text-xs font-medium space-y-2 border border-red-900/60 leading-relaxed">
              <div className="flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                <div>{errorMsg}</div>
              </div>
              {showLocalFallback && (
                <button
                  type="button"
                  onClick={handleLocalAdminLogin}
                  className="w-full mt-2 py-2 px-3 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-extrabold text-xs rounded-lg transition-all shadow flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Continuar como Administrador Local (Acesso Direto)</span>
                </button>
              )}
            </div>
          )}

          {/* Quick Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full mb-4 py-2.5 px-4 bg-[#1F2229] hover:bg-[#252A33] border border-[#2A2E38] text-gray-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Globe className="w-4 h-4 text-[#FFCA28]" />
            <span>Entrar com a Conta Google</span>
          </button>

          <div className="relative flex items-center justify-center mb-4">
            <div className="border-t border-[#1F2229] w-full"></div>
            <span className="bg-[#12141A] px-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider shrink-0">
              ou com email
            </span>
            <div className="border-t border-[#1F2229] w-full"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Endereço de Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zambezia.mz"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-sm focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
                />
                <Mail className="w-4 h-4 absolute left-3.5 top-3 text-gray-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Palavra-passe
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-[#252A33] bg-[#1F2229] text-gray-100 text-sm focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
                />
                <Lock className="w-4 h-4 absolute left-3.5 top-3 text-gray-500" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-bold text-sm rounded-xl transition-all shadow-[0_0_12px_rgba(255,202,40,0.25)] flex items-center justify-center gap-2"
            >
              {isSignUp ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              <span>{loading ? 'A processar...' : isSignUp ? 'Registar Conta' : 'Iniciar Sessão'}</span>
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-[#1F2229] flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#FFCA28] font-bold hover:underline"
            >
              {isSignUp ? 'Já tem conta? Iniciar Sessão' : 'Não tem conta? Criar Conta'}
            </button>
            <button
              type="button"
              onClick={handleGuestLogin}
              className="text-gray-400 hover:text-gray-200"
            >
              Entrar como Visitante
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
