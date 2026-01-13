import { CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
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
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

  return (
    <section id="produtos" className="section-padding bg-gradient-section">
      <div className="container-section">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Nossos produtos
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Uniformes para todos os setores
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Desenvolvemos soluções têxteis personalizadas para cada ramo, departamento 
            e ambiente profissional, sempre unindo conforto, funcionalidade e identidade.
          </p>
        </div>

        {/* Products Grid */}
        <div 
          ref={gridRef}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-all duration-700 delay-100 ${
            gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {products.map((product, index) => (
            <div
              key={product.name}
              className="card-product group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6 md:p-8">
                {/* Product Image */}
                <div className="w-full h-40 rounded-xl overflow-hidden mb-6 bg-muted">
                  <img 
                    src={product.image} 
                    alt={`${product.name} profissionais - Guaru Uniformes`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div 
          ref={ctaRef}
          className={`text-center mt-12 transition-all duration-700 delay-200 ${
            ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-muted-foreground mb-6">
            Não encontrou o que procura? Desenvolvemos soluções personalizadas.
          </p>
          <a
            href="https://wa.me/551143783584"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-elegant"
          >
            Fale com um especialista
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
