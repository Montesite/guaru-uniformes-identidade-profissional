import { 
  Headphones, 
  Microscope, 
  Ruler, 
  Eye, 
  Cog, 
  BadgeCheck, 
  ShieldCheck 
} from 'lucide-react';
import { useAnimationVariant, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const values = [
  {
    icon: Headphones,
    title: 'Consultoria antes da venda',
    description: 'Entender o problema do cliente vem antes de oferecer qualquer produto.',
  },
  {
    icon: Microscope,
    title: 'Conhecimento têxtil aplicado',
    description: 'Usamos técnica e experiência para indicar o tecido, modelo e acabamento mais adequados.',
  },
  {
    icon: Ruler,
    title: 'Soluções sob medida',
    description: 'Cada empresa é única. Cada uniforme também deve ser.',
  },
  {
    icon: Eye,
    title: 'Transparência e confiança',
    description: 'Falamos a verdade, orientamos com clareza e criamos relações duradouras.',
  },
  {
    icon: Cog,
    title: 'Funcionalidade e conforto',
    description: 'O uniforme precisa funcionar no dia a dia real do trabalho.',
  },
  {
    icon: BadgeCheck,
    title: 'Identidade profissional',
    description: 'Vestir bem também comunica valores, organização e profissionalismo.',
  },
  {
    icon: ShieldCheck,
    title: 'Compromisso e qualidade',
    description: 'Do atendimento à entrega, qualidade não é opção — é padrão.',
  },
];

const Values = () => {
  const { ref: headerRef, className: headerClass } = useAnimationVariant('fadeUp');
  const { ref: missionRef, className: missionClass } = useAnimationVariant('fadeRight', { delay: 100 });
  const { ref: visionRef, className: visionClass } = useAnimationVariant('fadeLeft', { delay: 200 });
  const { ref: valuesRef, isVisible: valuesVisible, getItemStyle } = useStaggerAnimation(values.length, 80);

  return (
    <section id="valores" className="section-padding bg-navy text-white">
      <div className="container-section">
        {/* Section Header */}
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 ${headerClass}`}>
          <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-3 sm:mb-4">
            Nossos valores
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2">
            O que nos guia
          </h2>
          <p className="text-base sm:text-lg text-white/70 max-w-3xl mx-auto px-2">
            Nossa missão é ajudar empresas a resolverem seus desafios antes da compra, 
            oferecendo orientação técnica e soluções têxteis adequadas.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-8 mb-10 sm:mb-16">
          <div ref={missionRef} className={`bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-8 border border-white/10 ${missionClass}`}>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Missão</h3>
            <p className="text-sm sm:text-base text-white/80">
              Ajudar empresas a resolverem seus desafios antes da compra, oferecendo 
              orientação técnica, esclarecimento de dúvidas e soluções têxteis adequadas 
              a cada ramo, departamento e ambiente profissional, entregando uniformes 
              que unem conforto, funcionalidade, identidade e qualidade.
            </p>
          </div>
          <div ref={visionRef} className={`bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-8 border border-white/10 ${visionClass}`}>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Visão</h3>
            <p className="text-sm sm:text-base text-white/80">
              Ser referência em uniformes profissionais personalizados, reconhecida pela 
              consultoria têxtil, pela proximidade com o cliente e pela capacidade de 
              transformar necessidades reais em soluções inteligentes, funcionais e duráveis.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div ref={valuesRef} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`group p-4 sm:p-6 rounded-lg sm:rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 ${
                valuesVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-3'
              }`}
              style={getItemStyle(index)}
            >
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                <value.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <h3 className="font-semibold text-sm sm:text-lg mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300">{value.title}</h3>
              <p className="text-white/60 text-xs sm:text-sm group-hover:text-white/80 transition-colors duration-300">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
