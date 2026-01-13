import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import logo from '@/assets/logo-guaru.png';

const Vitrine = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/#inicio', label: 'Início' },
    { href: '/#sobre', label: 'Sobre' },
    { href: '/#produtos', label: 'Produtos' },
    { href: '/#valores', label: 'Valores' },
    { href: '/#contato', label: 'Contato' },
  ];

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header - 80px */}
      <header className="h-20 w-full bg-white shadow-soft flex-shrink-0 z-50">
        <div className="container-section h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Guaru Uniformes - Logo"
                className="h-12 md:h-14 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link text-foreground hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:1143783584"
                className="flex items-center gap-2 text-sm font-medium transition-colors text-foreground hover:text-primary"
              >
                <Phone className="w-4 h-4" />
                (11) 4378-3584
              </a>
              <a
                href="https://wa.me/551143783584"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Solicitar orçamento
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-lg border-t z-50">
              <nav className="flex flex-col py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-6 py-3 text-foreground hover:bg-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="px-6 py-4 border-t mt-2">
                  <a
                    href="https://wa.me/551143783584"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-5 py-3 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Solicitar orçamento
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Iframe - Calculado dinamicamente: 100vh - 80px (header) - 63px (badge) */}
      <main className="flex-1 w-full" style={{ height: 'calc(100vh - 80px - 63px)' }}>
        <iframe
          src="https://guaruuniformes.egestor.com.br/vitrine/"
          className="w-full h-full border-none"
          title="Demonstração de Vitrine"
        />
      </main>

      {/* Badge inferior - 63px */}
      <div className="h-[63px] w-full bg-navy flex items-center justify-center flex-shrink-0">
        <p className="text-white/70 text-sm">
          © {new Date().getFullYear()} Guaru Uniformes. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
};

export default Vitrine;
