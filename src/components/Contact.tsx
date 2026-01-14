import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import { useAnimationVariant, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import whatsappIcon from '@/assets/whatsapp-icon.png';

const Contact = () => {
  const { ref: headerRef, className: headerClass } = useAnimationVariant('fadeUp');
  const { ref: infoRef, isVisible: infoVisible, getItemStyle } = useStaggerAnimation(5, 100);
  const { ref: mapRef, className: mapClass } = useAnimationVariant('fadeLeft', { delay: 300 });
  const { ref: ctaRef, className: ctaClass } = useAnimationVariant('scaleUp', { delay: 400 });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: (
        <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
          Avenida Otávio Braga de Mesquita, 1181 (Sala 1)<br />
          Vila Florida - Guarulhos, SP
        </p>
      ),
    },
    {
      icon: Phone,
      title: 'Telefone',
      content: (
        <a href="tel:1143783584" className="text-muted-foreground hover:text-primary transition-colors">
          (11) 4378-3584
        </a>
      ),
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: (
        <a href="mailto:felipe@guaruuniformes.com.br" className="text-muted-foreground hover:text-primary transition-colors">
          felipe@guaruuniformes.com.br
        </a>
      ),
    },
    {
      icon: Clock,
      title: 'Horário de funcionamento',
      content: (
        <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
          Segunda a Quinta: 8h às 18h<br />
          Sexta: 8h às 17h
        </p>
      ),
    },
    {
      icon: Instagram,
      title: 'Instagram',
      content: (
        <a 
          href="https://instagram.com/guaruuniformes" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          @guaruuniformes
        </a>
      ),
    },
  ];

  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container-section">
        {/* Section Header */}
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 ${headerClass}`}>
          <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-3 sm:mb-4">
            Contato
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            Fale conosco
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-2">
            Estamos prontos para ajudar sua empresa a encontrar a solução ideal em uniformes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-6 sm:mb-8">
              Informações de contato
            </h3>

            <div ref={infoRef} className="space-y-4 sm:space-y-6">
              {contactInfo.map((item, index) => (
                <div 
                  key={item.title}
                  className={`flex items-start gap-3 sm:gap-4 group cursor-default transition-all duration-500 ${
                    infoVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={getItemStyle(index)}
                >
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <item.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <div className="text-sm sm:text-base">
                    <h4 className="font-semibold text-foreground mb-0.5 sm:mb-1 group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h4>
                    {item.content}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div ref={ctaRef} className={`mt-8 sm:mt-10 ${ctaClass}`}>
              <a
                href="https://wa.me/551143783584"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-sm sm:text-base hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-elegant glow-primary-hover hover:-translate-y-1 w-full sm:w-auto"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="w-5 sm:w-6 h-5 sm:h-6" />
                Solicitar orçamento pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div ref={mapRef} className={`h-[300px] sm:h-[400px] lg:h-auto min-h-[300px] sm:min-h-[400px] rounded-xl sm:rounded-2xl overflow-hidden shadow-elegant ${mapClass}`}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.2584073974677!2d-46.51113728502575!3d-23.454739084731377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef5468014cdcd%3A0xe07185dd148d98ab!2sAv.%20Ot%C3%A1vio%20Braga%20de%20Mesquita%2C%201187%20-%20Vila%20Florida%2C%20Guarulhos%20-%20SP%2C%2007191-000!5e0!3m2!1spt-BR!2sbr!4v1704903276342!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Guaru Uniformes"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
