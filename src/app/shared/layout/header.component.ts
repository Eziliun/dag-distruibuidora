import { DOCUMENT, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Drawer } from 'primeng/drawer';

@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, Drawer],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly drawer = signal(false); readonly compact = signal(false); readonly hidden = signal(false);
  readonly nav = [
    { label: 'Home', path: '/', external: false }, { label: 'Nossa História', path: '/nossa-historia', external: false },
    { label: 'Revista', path: '/revista', external: false }, { label: 'Produtos', path: '/nossos-produtos', external: false },
    { label: 'Trabalhe Conosco', path: 'https://trabalheconosco.guarany.com.br/', external: true },
    { label: 'Merchant', path: 'https://merchantdistribuidora.com.br/', external: true },
  ];
  private lastY = 0; private readonly platformId = inject(PLATFORM_ID); private readonly document = inject(DOCUMENT);
  @HostListener('window:scroll') onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const y = this.document.defaultView?.scrollY ?? 0;
    this.compact.set(y > 56); this.hidden.set(y > this.lastY && y > 180); this.lastY = y;
  }
}



