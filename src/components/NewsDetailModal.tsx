import React, { useState } from 'react';
import { X, Share2, Clock, Sparkles, Copy, Check } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsDetailModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ article, onClose }) => {
  const [fontSize, setFontSize] = useState(1); // rem scale
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleShare = (network: string) => {
    const url = window.location.href;
    const text = encodeURIComponent(`${article.title} - A Bola Zambéziana`);
    const encodedUrl = encodeURIComponent(url);

    if (network === 'whatsapp') {
      window.open(`https://wa.me/?text=${text}%20${encodedUrl}`, '_blank');
    } else if (network === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, '_blank');
    } else if (network === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}`, '_blank');
    } else if (network === 'telegram') {
      window.open(`https://t.me/share/url?url=${encodedUrl}&text=${text}`, '_blank');
    } else if (network === 'copy') {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#12141A] rounded-2xl shadow-2xl overflow-y-auto border border-[#1F2229]">
        
        {/* Header */}
        <div className="relative bg-[#0A0B0D] text-gray-100 p-6 border-b border-[#1F2229]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#1F2229] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {article.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFCA28] text-[#0A0B0D] font-extrabold text-[10px] uppercase mb-2 shadow-[0_0_8px_rgba(255,202,40,0.3)]">
              <Sparkles className="w-3 h-3" /> Notícia em Destaque
            </span>
          )}

          <h3 className="text-xl sm:text-2xl font-black text-gray-100 leading-tight">
            {article.title}
          </h3>

          <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {article.createdAt ? new Date(article.createdAt).toLocaleDateString('pt-PT') : 'Recente'}
            </span>
          </div>
        </div>

        {/* Banner image if present */}
        {article.img && (
          <div className="w-full h-56 bg-[#16191E] overflow-hidden">
            <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Font Controls and Body */}
        <div className="p-6 space-y-6">
          
          {/* Font Controls */}
          <div className="flex items-center justify-between p-3 bg-[#16191E] border border-[#1F2229] rounded-xl text-xs font-bold text-gray-300">
            <span>Tamanho do Texto:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFontSize(prev => Math.max(0.85, prev - 0.1))}
                className="px-2.5 py-1 rounded bg-[#1F2229] border border-[#252A33] hover:bg-[#252A33] text-gray-200 transition-colors"
              >
                A-
              </button>
              <span className="text-[#FFCA28] font-extrabold min-w-[40px] text-center">
                {Math.round(fontSize * 100)}%
              </span>
              <button
                onClick={() => setFontSize(prev => Math.min(1.5, prev + 0.1))}
                className="px-2.5 py-1 rounded bg-[#1F2229] border border-[#252A33] hover:bg-[#252A33] text-gray-200 transition-colors"
              >
                A+
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div
            style={{ fontSize: `${fontSize}rem` }}
            className="text-gray-300 leading-relaxed space-y-4 font-normal"
          >
            <p className="font-semibold text-gray-100 italic text-base">
              {article.desc}
            </p>

            {article.content ? (
              article.content.split('\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            ) : (
              <p>Conteúdo completo do artigo estará disponível em breve no portal.</p>
            )}
          </div>

          {/* Social Share Buttons */}
          <div className="pt-4 border-t border-[#1F2229] space-y-2">
            <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5" /> Partilhar esta Notícia:
            </span>

            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <button
                onClick={() => handleShare('whatsapp')}
                className="px-3 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                WhatsApp
              </button>
              <button
                onClick={() => handleShare('facebook')}
                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Facebook
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="px-3 py-1.5 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors"
              >
                Twitter / X
              </button>
              <button
                onClick={() => handleShare('telegram')}
                className="px-3 py-1.5 rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors"
              >
                Telegram
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="px-3 py-1.5 rounded-lg bg-[#1F2229] border border-[#252A33] text-gray-200 hover:bg-[#252A33] transition-colors flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#FFCA28]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado!' : 'Copiar Link'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
