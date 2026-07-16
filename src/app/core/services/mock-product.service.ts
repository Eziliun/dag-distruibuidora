import { Injectable, signal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { MOCK_BRANDS, MOCK_CATEGORIES, MOCK_PRODUCTS } from '../data/mock-products';
import { Brand, CatalogQuery, Category, Product, ProductPage } from '../models';

const normalize = (value: string): string =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');

@Injectable({ providedIn: 'root' })
export class MockProductService {
  private readonly productsSignal = signal<readonly Product[]>(MOCK_PRODUCTS);

  readonly products = this.productsSignal.asReadonly();
  readonly categories = signal<readonly Category[]>(MOCK_CATEGORIES).asReadonly();
  readonly brands = signal<readonly Brand[]>(MOCK_BRANDS).asReadonly();

  getProducts(query: CatalogQuery = {}): Observable<ProductPage> {
    const page = Math.max(1, query.page ?? 1);
    const pageSize = Math.min(48, Math.max(1, query.pageSize ?? 12));
    let products = [...this.productsSignal()];

    if (query.categoryId) {
      products = products.filter((product) => product.categoryId === query.categoryId);
    }
    if (query.brandIds?.length) {
      const selectedBrands = new Set(query.brandIds);
      products = products.filter((product) => selectedBrands.has(product.brand.id));
    }
    if (query.search?.trim()) {
      const term = normalize(query.search.trim());
      products = products.filter((product) =>
        normalize(`${product.name} ${product.brand.name} ${product.code}`).includes(term),
      );
    }
    if (query.offerOnly) {
      products = products.filter((product) => product.isOffer);
    }
    if (query.recommendedOnly) {
      products = products.filter((product) => product.isRecommended);
    }

    products.sort((a, b) => {
      switch (query.sort ?? 'mais-vendidos') {
        case 'novidades':
          return Number(b.isNew) - Number(a.isNew) || a.salesRank - b.salesRank;
        case 'nome-az':
          return a.name.localeCompare(b.name, 'pt-BR');
        case 'nome-za':
          return b.name.localeCompare(a.name, 'pt-BR');
        case 'mais-vendidos':
          return a.salesRank - b.salesRank;
      }
    });

    const start = (page - 1) * pageSize;
    return of({
      items: products.slice(start, start + pageSize),
      total: products.length,
      page,
      pageSize,
    }).pipe(delay(220));
  }

  getProductById(id: string): Observable<Product | undefined> {
    return of(this.productsSignal().find((product) => product.id === id)).pipe(delay(120));
  }

  getOffers(limit = 10): Observable<readonly Product[]> {
    return of(this.productsSignal().filter((product) => product.isOffer).slice(0, limit)).pipe(delay(180));
  }

  getRecommended(limit = 10): Observable<readonly Product[]> {
    return of(this.productsSignal().filter((product) => product.isRecommended).slice(0, limit)).pipe(delay(180));
  }
}
