import { ArrowRight } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';
import { useEffect, useState, useCallback } from 'react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with parallax effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          transform: `scale(${isLoaded ? 1.1 : 1.2}) translateY(${scrollY * 0.4}px)`
        }}
      />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/90" />
      
      {/* Decorative floating elements with parallax - hidden on mobile for performance */}
      <div 
        className="hidden sm:block absolute top-1/4 left-4 md:left-10 w-32 md:w-64 h-32 md:h-64 rounded-full bg-primary/5 blur-3xl animate-float transition-transform duration-300"
        style={{ transform: `translateY(${scrollY * 0.2}px) translateX(${scrollY * 0.1}px)` }}
      />
      <div 
        className="hidden sm:block absolute bottom-1/4 right-4 md:right-10 w-48 md:w-96 h-48 md:h-96 rounded-full bg-primary/10 blur-3xl animate-float transition-transform duration-300"
        style={{ animationDelay: '1s', transform: `translateY(${scrollY * -0.15}px) translateX(${scrollY * -0.08}px)` }}
      />
      <div 
        className="hidden md:block absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-primary/8 blur-2xl animate-float transition-transform duration-300"
        style={{ animationDelay: '2s', transform: `translateY(${scrollY * 0.25}px)` }}
      />
      <div 
        className="hidden md:block absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-white/5 blur-2xl animate-float transition-transform duration-300"
        style={{ animationDelay: '1.5s', transform: `translateY(${scrollY * -0.3}px) translateX(${scrollY * 0.05}px)` }}
      />

      {/* Content */}
      <div className="relative z-10 container-section text-center pt-16 sm:pt-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass text-white/90 text-xs sm:text-sm mb-6 sm:mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-green-400 animate-pulse" />
            Mais de 3 gerações de tradição têxtil
          </div>

          {/* H1 - Company Name */}
          <h1 
            className={`font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 sm:mb-6 tracking-tight transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Guaru Uniformes
          </h1>

          {/* H2 - Slogan/Description */}
          <h2 
            className={`text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 font-light mb-3 sm:mb-4 transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Um legado que se veste
          </h2>

          <p 
            className={`text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 px-2 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Especialistas em uniformes profissionais personalizados. Consultoria têxtil, 
            qualidade e soluções sob medida para transformar a identidade da sua empresa.
          </p>

          {/* CTAs */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="https://wa.me/551143783584"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero group glow-primary-hover w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4"
            >
              Solicitar orçamento
              <ArrowRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#sobre" className="btn-hero-outline w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
              Conheça nossa história
            </a>
          </div>

          {/* Stats */}
          <div 
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-12 sm:mt-16 pt-8 sm:pt-16 border-t border-white/10 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { value: '3+', label: 'Gerações de tradição' },
              { value: '100%', label: 'Personalizado' },
              { value: 'SP', label: 'Guarulhos' },
              { value: '∞', label: 'Compromisso' },
            ].map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center stat-item group cursor-default"
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2 transition-transform duration-300 group-hover:scale-110">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;