import { MessageCircle, Quote, X } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { useAnimationVariant, useStaggerAnimation } from '@/hooks/useScrollAnimation';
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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { ref: headerRef, className: headerClass } = useAnimationVariant('fadeUp');
  const { ref: gridRef, isVisible: gridVisible, getItemStyle } = useStaggerAnimation(testimonials.length, 120);
  const { ref: ctaRef, className: ctaClass } = useAnimationVariant('scaleUp', { delay: 200 });

  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 ${headerClass}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
            <MessageCircle className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            <span className="text-xs sm:text-sm font-medium">Depoimentos reais</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-3 sm:mb-4 px-2">
            O que nossos clientes dizem
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            A satisfação dos nossos clientes é o nosso maior orgulho. Veja o feedback de quem já vestiu a qualidade Guaru Uniformes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`group bg-card rounded-lg sm:rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-500 border border-border ${
                gridVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
              }`}
              style={getItemStyle(index)}
            >
              {/* Image Container */}
              <div 
                className="relative overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(testimonial.image)}
              >
                <img
                  src={testimonial.image}
                  alt={`Depoimento de ${testimonial.name} - ${testimonial.company}`}
                  className="w-full h-auto max-h-48 sm:max-h-64 object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* WhatsApp Badge */}
                <div className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 bg-green-500 text-white p-1 sm:p-1.5 rounded-full shadow-lg">
                  <MessageCircle className="w-2.5 sm:w-3 h-2.5 sm:h-3" />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs sm:text-sm font-medium bg-black/50 px-2 sm:px-3 py-1 rounded-full hidden sm:block">
                    Clique para ampliar
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-2 sm:p-3 bg-gradient-to-b from-card to-muted/20">
                <div className="flex items-start gap-1 sm:gap-1.5 mb-1.5 sm:mb-2">
                  <Quote className="w-3 sm:w-4 h-3 sm:h-4 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] sm:text-xs text-foreground font-medium italic line-clamp-2">
                    "{testimonial.highlight}"
                  </p>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 pt-1.5 sm:pt-2 border-t border-border">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-[10px] sm:text-xs">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-[8px] sm:text-[10px] text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className={`text-center mt-8 sm:mt-12 ${ctaClass}`}>
          <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 px-2">
            Quer fazer parte dessa lista de clientes satisfeitos?
          </p>
          <a
            href="https://wa.me/551143783584?text=Olá! Gostaria de solicitar um orçamento de uniformes."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5" />
            Solicite seu orçamento
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
          <DialogClose className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </DialogClose>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Depoimento ampliado"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg animate-scale-in"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Testimonials;
