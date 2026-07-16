import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

declare global { interface Window { dataLayer?: Record<string, unknown>[]; } }

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private initialized = false;

  initialize(): void {
    if (this.initialized || !isPlatformBrowser(this.platformId)) return;
    this.initialized = true;
    afterNextRender(() => this.injectClarity(environment.clarityProjectId));
  }

  push(event: string, data: Record<string, unknown> = {}): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.dataLayer ??= [];
    window.dataLayer.push({ event, ...data });
  }

  /** Hotjar-ready seam: add the official snippet here when hotjarSiteId is configured. */
  initializeHotjar(): void { /* intentionally inactive in the mock frontend */ }

  private injectClarity(projectId: string): void {
    if (!projectId || this.document.querySelector('[data-clarity]')) return;
    const script = this.document.createElement('script');
    script.async = true;
    script.dataset['clarity'] = projectId;
    script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
    this.document.head.appendChild(script);
  }
}
