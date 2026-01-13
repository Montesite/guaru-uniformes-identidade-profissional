import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import logo from '@/assets/logo-guaru.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-section py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src={logo}
              alt="Guaru Uniformes"
              className="h-14 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-white/70 mb-6 max-w-md">
              Mais do que produzir uniformes, a Guaru existe para orientar, ajudar e 
              oferecer soluções têxteis inteligentes, honrando o passado e construindo 
              o futuro com responsabilidade, qualidade e propósito.
            </p>
            <p className="text-sm text-white/50">
              Guaru Uniformes Comercio e Importação LTDA<br />
              CNPJ: 50.433.743/0001-23
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Links rápidos</h4>
            <nav className="space-y-3">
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
            <h4 className="font-semibold text-lg mb-6">Contato</h4>
            <div className="space-y-4">
              <a 
                href="tel:1143783584" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                (11) 4378-3584
              </a>
              <a 
                href="mailto:felipe@guaruuniformes.com.br" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                felipe@guaruuniformes.com.br
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  Av. Otávio Braga de Mesquita, 1181<br />
                  Vila Florida - Guarulhos, SP
                </span>
              </div>
              <a 
                href="https://instagram.com/guaruuniformes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @guaruuniformes
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50 text-center md:text-left">
            © {currentYear} Guaru Uniformes. Todos os direitos reservados.
          </p>
          <p className="text-sm text-white/50">
            Um legado que se veste.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
