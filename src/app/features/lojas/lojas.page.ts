import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ButtonDirective } from 'primeng/button';
import { BRAND_STATS } from '../../core/config/brand-stats';
import { Store } from '../../core/models';
import { SeoService } from '../../core/services/seo.service';
import { StoreService } from '../../core/services/store.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';
import { StatCounterComponent } from '../../shared/ui/stat-counter.component';

@Component({
  selector: 'app-lojas-page',
  imports: [ButtonDirective, BreadcrumbComponent, StatCounterComponent],
  templateUrl: './lojas.page.html',
  styleUrl: './lojas.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LojasPage {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly seo = inject(SeoService);

  readonly stats = BRAND_STATS;
  readonly clientCount = Number(BRAND_STATS.clientes.match(/\d+/)?.[0] ?? 0);
  readonly stores = inject(StoreService);
  readonly selectedStore = signal<Store>(this.stores.stores()[0]);
  readonly mapUrl = computed(() => {
    const store = this.selectedStore();
    const query = encodeURIComponent(`${store.name}, ${this.fullAddress(store)}`);
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.google.com/maps?q=${query}&z=16&output=embed`,
    );
  });
  readonly dots = [
    [180, 80],
    [150, 130],
    [235, 155],
    [110, 190],
    [285, 210],
    [165, 245],
    [230, 275],
    [130, 315],
    [270, 335],
    [205, 370],
  ];

  constructor() {
    const businesses = this.stores.stores().map((store) => ({
      '@type': 'LocalBusiness',
      name: `DAG Distribuidor - ${store.name}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: store.streetAddress,
        addressLocality: store.city,
        addressRegion: store.state,
        postalCode: store.postalCode,
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: store.latitude,
        longitude: store.longitude,
      },
      telephone: store.phone,
      openingHours: store.hours.schemaValue,
    }));

    this.seo.set({
      title: 'Nossas Lojas | DAG Distribuidor',
      description:
        'Encontre as unidades DAG em Fortaleza, horários, WhatsApp e rotas. Atendimento para o varejo cearense.',
      path: '/nossas-lojas',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          this.seo.breadcrumb([
            { label: 'Home', path: '/' },
            { label: 'Nossas Lojas', path: '/nossas-lojas' },
          ]),
          ...businesses,
        ],
      },
    });
  }

  selectStore(store: Store): void {
    this.selectedStore.set(store);
  }

  fullAddress(store: Store): string {
    return `${store.streetAddress} - ${store.district}, ${store.city} - ${store.state}, ${store.postalCode}`;
  }

  whatsappUrl(store: Store): string {
    return `https://api.whatsapp.com/send?phone=${store.whatsapp}`;
  }
}
