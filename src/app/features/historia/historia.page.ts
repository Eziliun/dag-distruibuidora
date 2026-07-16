import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Carousel } from 'primeng/carousel';
import { BRAND_STATS } from '../../core/config/brand-stats';
import { MockImageService } from '../../core/services/mock-image.service';
import { SeoService } from '../../core/services/seo.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';
import { StatCounterComponent } from '../../shared/ui/stat-counter.component';

interface Milestone {
  readonly year: number;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-historia-page',
  imports: [NgOptimizedImage, Carousel, BreadcrumbComponent, StatCounterComponent],
  templateUrl: './historia.page.html',
  styleUrl: './historia.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoriaPage {
  readonly stats = BRAND_STATS;
  readonly activeMilestone = signal(0);
  readonly breadcrumbs = [{ label: 'Nossa História' }];
  readonly milestones: readonly Milestone[] = [
    {
      year: 1961,
      title: 'Armazém Guarany',
      description:
        'Os irmãos abrem em Fortaleza o armazém que daria origem à trajetória empresarial do Grupo J. Sleiman.',
    },
    {
      year: 1991,
      title: 'Venda externa',
      description:
        'A empresa adota o conceito de distribuição com equipe comercial externa e amplia sua presença no varejo.',
    },
    {
      year: 1993,
      title: 'Criação da DAG',
      description:
        'Nasce a DAG Distribuidor, com foco especializado nas categorias de higiene, beleza e cuidados pessoais.',
    },
    {
      year: 1996,
      title: 'Parceria DEC',
      description:
        'Uma nova parceria fortalece o portfólio, a cobertura comercial e a capacidade de execução no mercado.',
    },
    {
      year: 2001,
      title: 'Expansão',
      description:
        'A estrutura cresce para acompanhar novos clientes, marcas e rotas de distribuição em todo o Ceará.',
    },
    {
      year: 2016,
      title: 'Pedidos conectados',
      description:
        'Um novo sistema de processamento de pedidos integra força de vendas, operação e inteligência comercial.',
    },
    {
      year: 2017,
      title: 'Merchant Distribuidora',
      description:
        'A Merchant Distribuidora passa a integrar o ecossistema, ampliando a atuação do Grupo J. Sleiman.',
    },
  ];
  readonly awardResponsiveOptions = [
    { breakpoint: '1100px', numVisible: 2, numScroll: 1 },
    { breakpoint: '700px', numVisible: 1, numScroll: 1 },
  ];

  private readonly images = inject(MockImageService);
  readonly awards = [
    {
      year: 'Múltiplas edições',
      title: 'Ranking ABAD / NielsenIQ',
      description:
        'Reconhecimento como distribuidor líder do Ceará em diferentes edições do ranking setorial.',
      image: this.images.awardCertificates[0],
    },
    {
      year: '2018',
      title: 'GPTW Ceará',
      description:
        'Certificação que reconhece a qualidade do ambiente de trabalho e a força da cultura organizacional.',
      image: this.images.awardCertificates[1],
    },
    {
      year: '2023',
      title: 'Prêmio Mais Uniforça',
      description:
        'Destaque na categoria Perfumaria pela parceria e pela excelência na execução comercial.',
      image: this.images.awardCertificates[2],
    },
  ];

  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.set({
      title: 'Nossa História | DAG Distribuidor',
      description:
        'Conheça a trajetória da DAG Distribuidor: do Armazém Guarany, em 1961, à distribuição de higiene e beleza em 184 municípios do Ceará.',
      path: '/nossa-historia',
      image:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          ...this.seo.breadcrumb([
            { label: 'Home', path: '/' },
            { label: 'Nossa História', path: '/nossa-historia' },
          ]),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'Nossa História — DAG Distribuidor',
          description:
            'Trajetória institucional da DAG Distribuidor, empresa do Grupo J. Sleiman S.A.',
        },
      ],
    });
  }

  selectMilestone(index: number): void {
    this.activeMilestone.set(index);
  }

  onTimelineKeydown(event: KeyboardEvent, index: number): void {
    const last = this.milestones.length - 1;
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;

    event.preventDefault();
    this.activeMilestone.set(next);
    const host = event.currentTarget as HTMLElement;
    host.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }
}





