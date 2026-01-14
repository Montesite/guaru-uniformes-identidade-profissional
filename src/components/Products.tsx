import { CheckCircle } from 'lucide-react';
import { useAnimationVariant, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import productCamiseta from '@/assets/product-camiseta.jpg';
import productCamisa from '@/assets/product-camisa.jpg';
import productCalca from '@/assets/product-calca.jpg';
import productAvental from '@/assets/product-avental.jpg';
import productJaleco from '@/assets/product-jaleco.jpg';
import productBermuda from '@/assets/product-bermuda.jpg';

const products = [
  {
    name: 'Camisetas',
    description: 'Camisetas profissionais em diversos tecidos e acabamentos.',
    features: ['Personalizáveis', 'Diversos tecidos', 'Bordado ou silk'],
    image: productCamiseta,
  },
  {
    name: 'Camisas',
    description: 'Camisas sociais e casuais para ambientes corporativos.',
    features: ['Manga curta ou longa', 'Tecidos premium', 'Modelagem ajustada'],
    image: productCamisa,
  },
  {
    name: 'Calças',
    description: 'Calças para diferentes setores e tipos de trabalho.',
    features: ['Alta durabilidade', 'Conforto térmico', 'Bolsos funcionais'],
    image: productCalca,
  },
  {
    name: 'Aventais',
    description: 'Aventais para cozinhas, restaurantes e indústrias.',
    features: ['Proteção adequada', 'Fácil lavagem', 'Personalização'],
    image: productAvental,
  },
  {
    name: 'Jalecos',
    description: 'Jalecos para área da saúde e laboratórios.',
    features: ['Tecido antialérgico', 'Confortáveis', 'Fácil manutenção'],
    image: productJaleco,
  },
  {
    name: 'Bermudas',
    description: 'Bermudas para ambientes informais ou externos.',
    features: ['Tecido resistente', 'Conforto térmico', 'Personalização'],
    image: productBermuda,
  },
];

const Products = () => {
  const { ref: headerRef, className: headerClass } = useAnimationVariant('fadeUp');
  const { ref: gridRef, isVisible: gridVisible, getItemStyle } = useStaggerAnimation(products.length, 100);
  const { ref: ctaRef, className: ctaClass } = useAnimationVariant('scaleUp', { delay: 200 });

  return (
    <section id="produtos" className="section-padding bg-gradient-section">
      <div className="container-section">
        {/* Section Header */}
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 ${headerClass}`}>
          <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-3 sm:mb-4">
            Nossos produtos
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            Uniformes para todos os setores
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-2">
            Desenvolvemos soluções têxteis personalizadas para cada ramo, departamento 
            e ambiente profissional, sempre unindo conforto, funcionalidade e identidade.
          </p>
        </div>

        {/* Products Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`card-product card-gradient-border group transition-all duration-700 ${
                gridVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={getItemStyle(index)}
            >
              <div className="p-4 sm:p-6 md:p-8">
                {/* Product Image */}
                <div className="w-full h-32 sm:h-40 rounded-lg sm:rounded-xl overflow-hidden mb-4 sm:mb-6 bg-muted relative">
                  <img 
                    src={product.image} 
                    alt={`${product.name} profissionais - Guaru Uniformes`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Image overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 sm:space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <li 
                      key={feature} 
                      className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                      style={{ transitionDelay: `${featureIndex * 50}ms` }}
                    >
                      <CheckCircle className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className={`text-center mt-8 sm:mt-12 ${ctaClass}`}>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 px-2">
            Não encontrou o que procura? Desenvolvemos soluções personalizadas.
          </p>
          <a
            href="https://wa.me/551143783584"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-sm sm:text-base hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-elegant glow-primary-hover hover:-translate-y-1"
          >
            Fale com um especialista
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
