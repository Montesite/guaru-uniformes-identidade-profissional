import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import logo from '@/assets/logo-guaru.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
<footer className="bg-navy text-white">
      <div className="container-section py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <img
              src={logo}
              alt="Guaru Uniformes"
              className="h-10 sm:h-14 w-auto mb-4 sm:mb-6 brightness-0 invert"
            />
            <p className="text-sm sm:text-base text-white/70 mb-4 sm:mb-6 max-w-md">
              Mais do que produzir uniformes, a Guaru existe para orientar, ajudar e 
              oferecer soluções têxteis inteligentes, honrando o passado e construindo 
              o futuro com responsabilidade, qualidade e propósito.
            </p>
            <p className="text-xs sm:text-sm text-white/50">
              Guaru Uniformes Comercio e Importação LTDA<br />
              CNPJ: 50.433.743/0001-23
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-4 sm:mb-6">Links rápidos</h4>
            <nav className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <a href="#inicio" className="block text-white/70 hover:text-white transition-colors">
                Início
              </a>
              <a href="#sobre" className="block text-white/70 hover:text-white transition-colors">
                Sobre nós
              </a>
              <a href="#produtos" className="block text-white/70 hover:text-white transition-colors">
                Produtos
              </a>
              <a href="#valores" className="block text-white/70 hover:text-white transition-colors">
                Nossos valores
              </a>
              <a href="#contato" className="block text-white/70 hover:text-white transition-colors">
                Contato
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-4 sm:mb-6">Contato</h4>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <a 
                href="tel:1143783584" 
                className="flex items-center gap-2 sm:gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Phone className="w-4 sm:w-5 h-4 sm:h-5" />
                (11) 4378-3584
              </a>
              <a 
                href="mailto:felipe@guaruuniformes.com.br" 
                className="flex items-center gap-2 sm:gap-3 text-white/70 hover:text-white transition-colors text-xs sm:text-base break-all"
              >
                <Mail className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
                <span className="truncate">felipe@guaruuniformes.com.br</span>
              </a>
              <div className="flex items-start gap-2 sm:gap-3 text-white/70">
                <MapPin className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-base">
                  Av. Otávio Braga de Mesquita, 1181<br />
                  Vila Florida - Guarulhos, SP
                </span>
              </div>
              <a 
                href="https://instagram.com/guaruuniformes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 sm:gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Instagram className="w-4 sm:w-5 h-4 sm:h-5" />
                @guaruuniformes
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-white/50 text-center md:text-left">
            © {currentYear} Guaru Uniformes. Todos os direitos reservados.
          </p>
          <p className="text-xs sm:text-sm text-white/50">
            Um legado que se veste.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
