export interface Brand {
  readonly id: string;
  readonly name: string;
}

export interface Category {
  readonly id: string;
  readonly name: string;
  readonly count: number;
}

export type PackageUnit = 'CX' | 'PT' | 'FD' | 'UN';

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly brand: Brand;
  readonly categoryId: string;
  readonly code: string;
  readonly packageLabel: string;
  readonly packageUnit: PackageUnit;
  readonly price: number;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly isOffer: boolean;
  readonly isRecommended: boolean;
  readonly isNew: boolean;
  readonly salesRank: number;
}

export type ProductSort = 'mais-vendidos' | 'novidades' | 'nome-az' | 'nome-za';

export interface CatalogQuery {
  readonly categoryId?: string;
  readonly brandIds?: readonly string[];
  readonly search?: string;
  readonly sort?: ProductSort;
  readonly page?: number;
  readonly pageSize?: number;
  readonly offerOnly?: boolean;
  readonly recommendedOnly?: boolean;
}

export interface ProductPage {
  readonly items: readonly Product[];
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
}
