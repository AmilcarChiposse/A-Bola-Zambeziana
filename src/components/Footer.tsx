import React from 'react';
import { Trophy, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0B0D] text-gray-300 mt-16 pt-12 pb-8 border-t border-[#1F2229]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1 */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2 text-gray-100 font-extrabold text-lg">
            <Trophy className="w-5 h-5 text-[#FFCA28]" />
            <span>A Bola Zambéziana</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Portal oficial do desporto na Província da Zambézia. Cobertura de Quelimane, Mocuba, Gurué, Milange e todos os distritos com base de dados Firebase em tempo real.
          </p>
        </div>

        {/* Col 2 */}
        <div className="space-y-2 text-xs">
          <h4 className="font-extrabold text-gray-100 uppercase text-[11px] tracking-wider mb-2">Links Rápidos</h4>
          <ul className="space-y-1.5 text-gray-400 font-medium">
            <li><a href="#inicio" className="hover:text-[#FFCA28] transition-colors">Início</a></li>
            <li><a href="#ligas" className="hover:text-[#FFCA28] transition-colors">Confrontos & Jornadas</a></li>
            <li><a href="#classificacao" className="hover:text-[#FFCA28] transition-colors">Tabela de Classificação</a></li>
            <li><a href="#noticias" className="hover:text-[#FFCA28] transition-colors">Notícias Recentes</a></li>
            <li><a href="#comentarios" className="hover:text-[#FFCA28] transition-colors">Comentários da Comunidade</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="space-y-2 text-xs">
          <h4 className="font-extrabold text-gray-100 uppercase text-[11px] tracking-wider mb-2">Contacto & Redes</h4>
          <div className="space-y-2 text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FFCA28] shrink-0" />
              <span>Quelimane, Província da Zambézia, Moçambique</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#FFCA28] shrink-0" />
              <span>contacto@abola-zambeziana.mz</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#FFCA28] shrink-0" />
              <span>+258 84 000 0000</span>
            </div>
          </div>
        </div>

        {/* Col 4 */}
        <div className="space-y-2 text-xs">
          <h4 className="font-extrabold text-gray-100 uppercase text-[11px] tracking-wider mb-2">Tecnologia & Infraestrutura</h4>
          <p className="text-gray-400 text-[11px]">
            Base de dados gerida via <strong className="text-gray-200">Google Firebase Firestore</strong> e <strong className="text-gray-200">Firebase Authentication</strong> com atualizações em tempo real (`onSnapshot`).
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#1F2229] text-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} A Bola Zambéziana. Todos os direitos reservados. Plataforma otimizada com Firebase.</p>
      </div>
    </footer>
  );
};
