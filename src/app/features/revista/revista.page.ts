import { isPlatformBrowser, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { MagazineEdition } from '../../core/models';
import { MagazineService } from '../../core/services/magazine.service';
import { SeoService } from '../../core/services/seo.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';

@Component({
  selector: 'app-revista-page',
  imports: [NgOptimizedImage, TitleCasePipe, ButtonDirective, BreadcrumbComponent],
  templateUrl: './revista.page.html',
  styleUrl: './revista.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RevistaPage {
  private readonly magazineService = inject(MagazineService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly seo = inject(SeoService);

  readonly breadcrumbs = [{ label: 'Revista' }];
  readonly editions = this.magazineService.editions;
  readonly currentEdition = this.magazineService.currentEdition;
  readonly selectedEditionId = signal(this.currentEdition()?.id ?? '');
  readonly selectedEdition = computed(
    () =>
      this.editions().find((edition) => edition.id === this.selectedEditionId()) ??
      this.editions()[0],
  );
  readonly shareStatus = signal('');

  constructor() {
    this.seo.set({
      title: 'Revista DAG | Ofertas e novidades para o varejo',
      description:
        'Leia a Revista DAG e acompanhe lançamentos, oportunidades comerciais e novidades de higiene e beleza para o varejo cearense.',
      path: '/revista',
      image: this.currentEdition()?.cover.url,
      jsonLd: {
        '@context': 'https://schema.org',
        ...this.seo.breadcrumb([
          { label: 'Home', path: '/' },
          { label: 'Revista', path: '/revista' },
        ]),
      },
    });
  }

  openEdition(edition: MagazineEdition): void {
    this.selectedEditionId.set(edition.id);
    if (isPlatformBrowser(this.platformId)) {
      document.querySelector('#leitor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async share(edition: MagazineEdition): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;

    const url = new URL(edition.shareUrl, window.location.origin).toString();
    const shareData = { title: edition.title, text: `Confira a ${edition.title}.`, url };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        this.shareStatus.set('Edição compartilhada.');
      } else {
        await navigator.clipboard.writeText(url);
        this.shareStatus.set('Link copiado para a área de transferência.');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      this.shareStatus.set('Não foi possível compartilhar. Copie o endereço desta página.');
    }
  }
}





