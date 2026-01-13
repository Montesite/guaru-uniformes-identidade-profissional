import { MessageCircle, Quote } from 'lucide-react';
import { useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import depoimento1 from '@/assets/depoimento-1.jpg';
import depoimento2 from '@/assets/depoimento-2.jpg';
import depoimento3 from '@/assets/depoimento-3.jpg';
import depoimento4 from '@/assets/depoimento-4.jpg';

const testimonials = [
  {
    id: 1,
    image: depoimento1,
    name: "Priscilla",
    company: "RE Gráfica",
    highlight: "Ficou show! Era bem o que nós queríamos"
  },
  {
    id: 2,
    image: depoimento2,
    name: "Priscilla",
    company: "RE Gráfica",
    highlight: "Recebi as camisas, ficaram ótimas, adorei!"
  },
  {
    id: 3,
    image: depoimento3,
    name: "Karol",
    company: "Cosmol",
    highlight: "Gostei sim, ficou ótimo. Muito obrigada!"
  },
  {
    id: 4,
    image: depoimento4,
    name: "Henrique",
    company: "Editora Sol",
    highlight: "Pessoal gostou demais das camisas. Fez mo sucesso!"
  }
];

const Testimonials = () => {
  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Depoimentos reais</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A satisfação dos nossos clientes é o nosso maior orgulho. Veja o feedback de quem já vestiu a qualidade Guaru Uniformes.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-6xl mx-auto"
          opts={{
            align: "start",
            loop: true,
          }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-border h-full">
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={`Depoimento de ${testimonial.name} - ${testimonial.company}`}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* WhatsApp Badge */}
                    <div className="absolute top-3 right-3 bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 bg-gradient-to-b from-card to-muted/20">
                    <div className="flex items-start gap-2 mb-3">
                      <Quote className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <p className="text-sm text-foreground font-medium italic">
                        "{testimonial.highlight}"
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-border">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-bold text-sm">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-card border-border hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="hidden md:flex -right-12 bg-card border-border hover:bg-primary hover:text-primary-foreground" />
        </Carousel>

        {/* Carousel Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-primary/30"
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Quer fazer parte dessa lista de clientes satisfeitos?
          </p>
          <a
            href="https://wa.me/551143783584?text=Olá! Gostaria de solicitar um orçamento de uniformes."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Solicite seu orçamento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
