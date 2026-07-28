import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { addSubscriber } from '../lib/firebaseData';

export const NewsletterBox: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setStatus(null);

    try {
      await addSubscriber(email.trim().toLowerCase());
      setStatus('Inscrição efetuada com sucesso! Guardado no Firebase.');
      setEmail('');
    } catch (err: any) {
      console.error("Error subscribing:", err);
      setStatus('Ocorreu um erro ao registar a subscrição.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#16191E] text-gray-100 rounded-2xl p-6 shadow-sm border border-[#1F2229] space-y-3">
      <div className="flex items-center gap-2 text-[#FFCA28] font-extrabold text-sm uppercase tracking-wider">
        <Mail className="w-4 h-4" />
        <span>Boletim Informativo</span>
      </div>

      <h4 className="text-lg font-black leading-snug text-gray-100">
        Receba Resultados & Novidades em Primeira Mão
      </h4>

      <p className="text-xs text-gray-400 leading-relaxed">
        Subscreva para receber relatórios de jornadas, resultados ao vivo e artigos desportivos diretamente no seu email.
      </p>

      {status && (
        <div className="p-2.5 rounded-lg bg-[#1F2229] text-[#FFCA28] text-xs font-semibold flex items-center gap-2 border border-[#FFCA28]/30">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FFCA28]" />
          <span>{status}</span>
        </div>
      )}

      <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu-email@dominio.com"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#1F2229] text-gray-100 placeholder-gray-500 border border-[#252A33] text-xs focus:outline-none focus:ring-2 focus:ring-[#FFCA28]"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-black text-xs rounded-xl transition-all shadow-[0_0_12px_rgba(255,202,40,0.25)]"
        >
          {loading ? 'A Registar...' : 'Subscrever Notificações'}
        </button>
      </form>
    </section>
  );
};
