import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { Carousel } from 'primeng/carousel';
import { BRAND_STATS } from '../../core/config/brand-stats';
import { MockProductService } from '../../core/services/mock-product.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home-page',
  imports: [NgOptimizedImage, RouterLink, ButtonDirective, Carousel],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  readonly stats = BRAND_STATS;
  private readonly productService = inject(MockProductService);
  readonly featuredProducts = this.productService
    .products()
    .filter((product) => product.isOffer || product.isRecommended)
    .slice(0, 8);
  readonly featuredImages = [
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=720&q=85',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=720&q=85',
  ];
  readonly clientCount = Number(BRAND_STATS.clientes.match(/\d+/)?.[0] ?? 0);
  readonly heroSlides = [
    {
      image: '/assets/dag-hero-editorial.jpg',
      alt: 'Comerciante abastecendo uma loja de higiene e beleza durante uma entrega',
      eyebrow: 'Operação + varejo',
      title: 'Presença que dá resultado.',
    },
    {
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85',
      alt: 'Centro de distribuição preparado para expedição de mercadorias',
      eyebrow: 'Logística DAG',
      title: 'Escala para chegar mais longe.',
    },
    {
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1800&q=85',
      alt: 'Corredor de loja abastecido com produtos de consumo diário',
      eyebrow: 'Mix completo',
      title: 'Produtos que fazem a loja girar.',
    },
  ];
  readonly services = [
    { icon: 'pi-truck', title: 'Entrega garantida', description: 'Você recebe seus produtos em volumes fechados, dando mais agilidade na hora do recebimento.' },
    { icon: 'pi-box', title: 'Mix completo', description: 'Grande variedade de produtos para seu estoque com o maior portfólio do Estado.' },
    { icon: 'pi-users', title: 'Atendimento personalizado', description: 'Prestamos toda consultoria, desde o seu planejamento de seção até sua estratégia de vendas.' },
    { icon: 'pi-mobile', title: 'Tecnologia', description: 'Constante inovação e modernidade em processos voltados ao negócio e aos clientes.' },
    { icon: 'pi-warehouse', title: 'Logística avançada', description: 'Um moderno processo de separação e entrega de produtos.' },
    { icon: 'pi-chart-line', title: 'Trade Marketing', description: 'Nossa equipe de trade marketing é preparada para gerir os mais diversos tipos e tamanhos de clientes.' },
  ];
  readonly appBenefits = ['Pedidos 24 horas', 'Ofertas exclusivas', 'Revista digital', 'Leitor de código de barras'];
  readonly brands = ['Unilever', 'Colgate', 'Dove', 'Rexona', 'Seda', 'TRESemmé', 'Nivea', "L'Oréal", 'Bic', 'Cless', 'Davene'];
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.set({
      title: 'DAG Distribuidor | Higiene e beleza no Ceará',
      description: 'A DAG Distribuidor conecta marcas e mais de 12 mil clientes em 184 municípios do Ceará com logística, tecnologia e atendimento.',
      path: '/',
      image: '/assets/dag-hero-editorial.jpg',
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'Organization', name: 'DAG Distribuidor', parentOrganization: { '@type': 'Organization', name: 'Grupo J. Sleiman S.A.' }, url: 'https://www.dagdistribuidor.com.br', logo: 'https://www.dagdistribuidor.com.br/LogoDag.svg' },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'DAG Distribuidor', url: 'https://www.dagdistribuidor.com.br' },
      ],
    });
  }
}



