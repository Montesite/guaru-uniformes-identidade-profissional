import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import whatsappIcon from '@/assets/whatsapp-icon.png';

const Contact = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container-section">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Contato
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Fale conosco
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Estamos prontos para ajudar sua empresa a encontrar a solução ideal em uniformes.
          </p>
        </div>

        <div 
          ref={contentRef}
          className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 delay-100 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Contact Info */}
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">
              Informações de contato
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <MapPin className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Endereço</h4>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Avenida Otávio Braga de Mesquita, 1181 (Sala 1)<br />
                    Vila Florida - Guarulhos, SP
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Phone className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Telefone</h4>
                  <a 
                    href="tel:1143783584" 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    (11) 4378-3584
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Mail className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">E-mail</h4>
                  <a 
                    href="mailto:felipe@guaruuniformes.com.br" 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    felipe@guaruuniformes.com.br
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Clock className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Horário de funcionamento</h4>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Segunda a Quinta: 8h às 18h<br />
                    Sexta: 8h às 17h
                  </p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Instagram className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Instagram</h4>
                  <a 
                    href="https://instagram.com/guaruuniformes" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    @guaruuniformes
                  </a>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="https://wa.me/551143783584"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-elegant glow-primary-hover hover:-translate-y-1"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
                Solicitar orçamento pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden shadow-elegant">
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
