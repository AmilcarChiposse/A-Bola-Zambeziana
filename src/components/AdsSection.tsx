import React from 'react';
import { Megaphone, ExternalLink, Star } from 'lucide-react';
import { Advertisement } from '../types';
import { updateAd } from '../lib/firebaseData';

interface AdsSectionProps {
  ads: Advertisement[];
}

export const AdsSection: React.FC<AdsSectionProps> = ({ ads }) => {
  const handleRate = async (ad: Advertisement, newStars: number) => {
    if (!ad.id) return;
    try {
      await updateAd(ad.id, { stars: newStars });
    } catch (err) {
      console.error("Error rating ad:", err);
    }
  };

  return (
    <section className="bg-[#16191E] rounded-2xl p-5 shadow-sm border border-[#1F2229] space-y-4">
      
      <div className="flex items-center justify-between border-b border-[#1F2229] pb-2">
        <h3 className="text-base font-black text-gray-100 flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-[#FFCA28]" />
          <span>Espaço Publicitário & Patrocinadores</span>
        </h3>
        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#FFCA28] text-[#0A0B0D]">
          Oficial
        </span>
      </div>

      <div className="space-y-3">
        {ads.length === 0 ? (
          <p className="text-xs text-gray-400 italic py-4 text-center">
            Nenhum anúncio ativo no momento.
          </p>
        ) : (
          ads.map((ad) => (
            <div
              key={ad.id}
              className="bg-[#1F2229] p-4 rounded-xl shadow-sm border border-[#252A33] space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-extrabold text-sm text-gray-100">
                  {ad.title}
                </h4>

                {/* Star rating display */}
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRate(ad, star)}
                      className="p-0.5 hover:scale-110 transition-transform focus:outline-none"
                      title={`Avaliar com ${star} estrelas`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          star <= (ad.stars || 0)
                            ? 'text-[#FFCA28] fill-[#FFCA28]'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {ad.imageUrl && (
                <div className="h-28 w-full rounded-lg overflow-hidden bg-[#0A0B0D]">
                  <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />
                </div>
              )}

              <p className="text-xs text-gray-300">
                {ad.desc}
              </p>

              {ad.url && (
                <a
                  href={ad.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFCA28] text-[#0A0B0D] font-bold text-xs hover:bg-[#ffd54f] transition-colors shadow-[0_0_12px_rgba(255,202,40,0.2)]"
                >
                  <span>{ad.linkText || 'Saber Mais'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))
        )}
      </div>

    </section>
  );
};
