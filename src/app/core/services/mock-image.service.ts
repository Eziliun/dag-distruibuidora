import { Injectable } from '@angular/core';
import { ImageAsset } from '../models';

@Injectable({ providedIn: 'root' })
export class MockImageService {
  readonly heroBanners: readonly ImageAsset[] = [
    {
      url: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1600&q=85',
      alt: 'Corredor abastecido de loja de higiene e beleza',
      width: 1600,
      height: 800,
    },
    {
      url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
      alt: 'Operação logística em centro de distribuição',
      width: 1600,
      height: 800,
    },
    {
      url: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1600&q=85',
      alt: 'Seleção de produtos de cuidados pessoais e beleza',
      width: 1600,
      height: 800,
    },
  ];

  readonly storeImages: readonly ImageAsset[] = [
    {
      url: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=80',
      alt: 'Loja atacadista DAG, imagem ilustrativa',
      width: 1200,
      height: 800,
    },
    {
      url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      alt: 'Centro de distribuição DAG, imagem ilustrativa',
      width: 1200,
      height: 800,
    },
    {
      url: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80',
      alt: 'Unidade logística da Região Metropolitana, imagem ilustrativa',
      width: 1200,
      height: 800,
    },
  ];

  readonly brandLogos: Readonly<Record<string, string>> = {
    Unilever: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Unilever.svg',
    Colgate: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Colgate_logo.svg',
    Dove: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Dove_logo.svg',
    Rexona: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Rexona_logo.svg',
    Seda: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Sunsilk_logo.svg',
    TRESemmé: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Tresemme_logo.svg',
    Nivea: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Nivea_logo.svg',
    "L'Oréal": 'https://commons.wikimedia.org/wiki/Special:Redirect/file/L%27Or%C3%A9al_logo.svg',
    Bic: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Bic_logo.svg',
    Cless: 'https://placehold.co/320x120/ffffff/2b452e?text=CLESS',
    Davene: 'https://placehold.co/320x120/ffffff/2b452e?text=DAVENE',
  };

  readonly awardCertificates: readonly ImageAsset[] = [
    {
      url: 'https://picsum.photos/seed/dag-premio-abad/900/640',
      alt: 'Certificado ilustrativo do Ranking ABAD NielsenIQ',
      width: 900,
      height: 640,
    },
    {
      url: 'https://picsum.photos/seed/dag-premio-gptw/900/640',
      alt: 'Certificado ilustrativo GPTW Ceará 2018',
      width: 900,
      height: 640,
    },
    {
      url: 'https://picsum.photos/seed/dag-premio-uniforca/900/640',
      alt: 'Certificado ilustrativo do Prêmio Mais Uniforça 2023',
      width: 900,
      height: 640,
    },
  ];

  readonly magazineCoverImage: ImageAsset = {
    url: 'https://picsum.photos/seed/dag-revista-2026-42/720/960',
    alt: 'Capa ilustrativa da edição atual da Revista DAG',
    width: 720,
    height: 960,
  };

  readonly magazineCoverImages: readonly ImageAsset[] = Array.from({ length: 8 }, (_, index) => ({
    url: `https://picsum.photos/seed/dag-revista-${2026 - Math.floor(index / 4)}-${42 - index}/720/960`,
    alt: `Capa ilustrativa da Revista DAG, edição ${42 - index}`,
    width: 720,
    height: 960,
  }));

  productImages(productId: string): string {
    return `https://picsum.photos/seed/dag-${encodeURIComponent(productId)}/600/600`;
  }

  productImageAsset(productId: string): ImageAsset {
    return {
      url: this.productImages(productId),
      alt: `Imagem ilustrativa do produto DAG ${productId}`,
      width: 600,
      height: 600,
    };
  }
}
