import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective } from 'primeng/button';
import { DataView } from 'primeng/dataview';
import { Dialog } from 'primeng/dialog';
import { Drawer } from 'primeng/drawer';
import { InputText } from 'primeng/inputtext';
import { MultiSelect } from 'primeng/multiselect';
import { Select } from 'primeng/select';
import { finalize } from 'rxjs';
import { Product, ProductSort } from '../../core/models';
import { MockProductService } from '../../core/services/mock-product.service';
import { SeoService } from '../../core/services/seo.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';

type CatalogLayout = 'grid' | 'list';

@Component({
  selector: 'app-produtos-page',
  imports: [
    NgOptimizedImage,
    FormsModule,
    ButtonDirective,
    DataView,
    Dialog,
    Drawer,
    InputText,
    MultiSelect,
    Select,
    BreadcrumbComponent,
  ],
  templateUrl: './produtos.page.html',
  styleUrl: './produtos.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProdutosPage {
  readonly products = inject(MockProductService);
  private readonly seo = inject(SeoService);

  readonly items = signal<Product[]>([]);
  readonly total = signal(0);
  readonly loading = signal(false);
  readonly category = signal('');
  readonly search = signal('');
  readonly selectedBrands = signal<readonly string[]>([]);
  readonly sort = signal<ProductSort>('mais-vendidos');
  readonly layout = signal<CatalogLayout>('grid');
  readonly categoryDrawer = signal(false);
  readonly dialogOpen = signal(false);
  readonly selectedProduct = signal<Product | null>(null);
  readonly zoom = signal(1);

  readonly allProductCount = computed(() =>
    this.products.categories().reduce((sum, item) => sum + item.count, 0),
  );
  readonly brandOptions = computed(() => [...this.products.brands()]);
  readonly selectedCategoryName = computed(() => {
    const product = this.selectedProduct();
    return this.products.categories().find((item) => item.id === product?.categoryId)?.name ?? '—';
  });
  readonly zoomPercent = computed(() => Math.round(this.zoom() * 100));

  readonly sortOptions: { label: string; value: ProductSort }[] = [
    { label: 'Mais vendidos', value: 'mais-vendidos' },
    { label: 'Novidades', value: 'novidades' },
    { label: 'Nome A–Z', value: 'nome-az' },
    { label: 'Nome Z–A', value: 'nome-za' },
  ];

  constructor() {
    this.load();
    this.seo.set({
      title: 'Produtos | DAG Distribuidor',
      description:
        'Explore o catálogo de higiene, beleza e cuidados pessoais da DAG Distribuidor por categoria e marca.',
      path: '/nossos-produtos',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Catálogo de produtos DAG Distribuidor',
      },
    });
  }

  load(): void {
    this.loading.set(true);
    this.products
      .getProducts({
        categoryId: this.category() || undefined,
        brandIds: this.selectedBrands(),
        search: this.search(),
        sort: this.sort(),
        pageSize: 48,
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((page) => {
        this.items.set([...page.items]);
        this.total.set(page.total);
      });
  }

  setCategory(id: string): void {
    this.category.set(id);
    this.load();
  }

  setCategoryFromDrawer(id: string): void {
    this.categoryDrawer.set(false);
    this.setCategory(id);
  }

  setSort(value: ProductSort): void {
    this.sort.set(value);
    this.load();
  }

  setBrands(value: readonly string[] | null | undefined): void {
    this.selectedBrands.set(value ?? []);
    this.load();
  }

  updateSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
    this.load();
  }

  clearFilters(): void {
    this.category.set('');
    this.search.set('');
    this.selectedBrands.set([]);
    this.sort.set('mais-vendidos');
    this.load();
  }

  openProduct(product: Product): void {
    this.selectedProduct.set(product);
    this.zoom.set(1);
    this.dialogOpen.set(true);
  }

  closeDialog(visible: boolean): void {
    this.dialogOpen.set(visible);
    if (!visible) {
      this.zoom.set(1);
      this.selectedProduct.set(null);
    }
  }

  changeZoom(delta: number): void {
    const next = Math.round((this.zoom() + delta) * 10) / 10;
    this.zoom.set(Math.min(2, Math.max(1, next)));
  }
}





