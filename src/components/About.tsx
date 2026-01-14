import { Users, Award, Lightbulb } from 'lucide-react';
import { useAnimationVariant, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import aboutImage from '@/assets/about-image.jpg';

const About = () => {
  const { ref: headerRef, className: headerClass } = useAnimationVariant('fadeUp');
  const { ref: imageRef, className: imageClass } = useAnimationVariant('fadeRight', { delay: 100 });
  const { ref: textRef, className: textClass } = useAnimationVariant('fadeLeft', { delay: 200 });
  const { ref: legacyRef, className: legacyClass } = useAnimationVariant('scaleUp', { delay: 100 });
  const { ref: timelineRef, isVisible: timelineVisible, getItemStyle } = useStaggerAnimation(3, 150);

  const timelineItems = [
    { icon: Users, name: 'Manoela Panhotta', description: 'Avó de Felipe, deu o pontapé inicial no ramo têxtil no Bom Retiro, SP.' },
    { icon: Award, name: 'Emilia de Fátima', description: 'Fundou a Confecções Panhotta, transformando talento em sustento.' },
    { icon: Lightbulb, name: 'Felipe Panhotta', description: 'CEO da Guaru Uniformes, unindo tradição e inovação.' },
  ];

  return (
    <section id="sobre" className="section-padding bg-background">
      <div className="container-section">
        {/* Section Header */}
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 ${headerClass}`}>
          <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-3 sm:mb-4">
            Nossa história
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            Tradição que atravessa gerações
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-2">
            Uma jornada de dedicação, trabalho e amor pelo setor têxtil que começou 
            há décadas e continua evoluindo.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-20">
          {/* Image Side */}
          <div ref={imageRef} className={`relative group ${imageClass}`}>
            <div className="aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-elegant transition-all duration-500 group-hover:shadow-xl">
              <img 
                src={aboutImage} 
                alt="Costureira trabalhando em máquina de costura - tradição têxtil familiar"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Decorative element with animation - hidden on mobile */}
            <div className="hidden sm:block absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 w-20 sm:w-32 h-20 sm:h-32 bg-primary/10 rounded-xl sm:rounded-2xl -z-10 transition-all duration-500 group-hover:bg-primary/20 group-hover:-bottom-6 sm:group-hover:-bottom-8 group-hover:-right-6 sm:group-hover:-right-8" />
            {/* Additional decorative element - hidden on mobile */}
            <div className="hidden sm:block absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-16 sm:w-24 h-16 sm:h-24 bg-navy/5 rounded-full -z-10 transition-all duration-500 group-hover:bg-navy/10 group-hover:-top-4 sm:group-hover:-top-6 group-hover:-left-4 sm:group-hover:-left-6" />
            {/* Badge overlay with glass effect */}
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 glass bg-white/90 backdrop-blur-md rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-lg transition-all duration-300 group-hover:translate-y-1">
              <p className="font-display text-sm sm:text-lg font-semibold text-foreground">Fundada com paixão</p>
              <p className="text-xs sm:text-sm text-muted-foreground">25 de abril de 2023</p>
            </div>
          </div>

          {/* Text Side */}
          <div ref={textRef} className={textClass}>
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6">
              O início de tudo
            </h3>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
              <p>
                A Guaru Uniformes nasceu oficialmente em 25 de abril de 2023, a mesma data de 
                nascimento de seu CEO, Felipe Panhotta Parente. Uma coincidência simbólica que 
                reforça o propósito da marca: continuar um legado construído com trabalho, 
                coragem e dedicação ao setor têxtil.
              </p>
              <p>
                Antes de se chamar Guaru Uniformes, a empresa era conhecida como Confecções 
                Panhotta, onde começou a se formar a base de tudo o que existe hoje. O grande 
                destaque dessa trajetória é <strong>Emilia de Fátima Panhotta Neves</strong>, 
                mãe de Felipe e fundadora da Confecções Panhotta.
              </p>
              <p>
                Autodidata, aprendeu sozinha a costurar e cortar, transformando habilidade em 
                sustento. A família morava em uma casa simples, com uma edícula nos fundos, que 
                se tornou sua pequena oficina — o verdadeiro berço da confecção.
              </p>
            </div>
          </div>
        </div>

        {/* Legacy Section */}
        <div ref={legacyRef} className={`bg-muted/50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 ${legacyClass}`}>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                Um legado de família
              </h3>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
                <p>
                  Felipe conta que, desde garoto, acompanhava de perto toda essa jornada. 
                  Madrugadas que começavam às 2, 3 ou 4 horas da manhã, sempre com sua mãe 
                  já de pé, trabalhando incansavelmente para garantir o sustento da casa.
                </p>
                <p>
                  Ao lado de Emilia, esteve sempre <strong>Glaudenir de Freitas Parente</strong>, 
                  pai de Felipe, grande apoiador e parceiro nessa caminhada. E antes mesmo dessa 
                  geração, a história já era escrita por <strong>Manoela Panhotta</strong>, avó de 
                  Felipe, que prestava serviços de costura para grandes lojistas do Bom Retiro.
                </p>
                <p>
                  Hoje, Felipe assume esse legado com uma nova visão: mais estrutura, processos 
                  modernos, ferramentas digitais, automação e uma mentalidade voltada ao 
                  crescimento sustentável.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div ref={timelineRef} className="space-y-4 sm:space-y-6 mt-4 md:mt-0">
              {timelineItems.map((item, index) => (
                <div 
                  key={item.name}
                  className={`flex items-start gap-3 sm:gap-4 group cursor-default transition-all duration-700 ${
                    timelineVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={getItemStyle(index)}
                >
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <item.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-foreground mb-0.5 sm:mb-1 group-hover:text-primary transition-colors duration-300">{item.name}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
