import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

export interface SeoConfig { title: string; description: string; path: string; image?: string; jsonLd?: object | object[]; }

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set(config: SeoConfig): void {
    const canonical = `${environment.siteUrl}${config.path}`;
    this.title.setTitle(config.title);
    const entries = [
      ['name', 'description', config.description], ['property', 'og:title', config.title],
      ['property', 'og:description', config.description], ['property', 'og:url', canonical],
      ['property', 'og:type', 'website'], ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', config.title], ['name', 'twitter:description', config.description],
    ];
    for (const [attr, key, content] of entries) this.meta.updateTag({ [attr]: key, content });
    if (config.image) this.meta.updateTag({ property: 'og:image', content: config.image });
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = this.document.createElement('link'); link.rel = 'canonical'; this.document.head.appendChild(link); }
    link.href = canonical;
    this.document.querySelectorAll('script[data-seo-jsonld]').forEach(node => node.remove());
    if (config.jsonLd) {
      const script = this.document.createElement('script');
      script.type = 'application/ld+json'; script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(config.jsonLd).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    }
  }

  breadcrumb(items: { label: string; path: string }[]): object {
    return { '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: `${environment.siteUrl}${item.path}` })) };
  }
}
