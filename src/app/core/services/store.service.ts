import { Injectable, signal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { MOCK_STORES } from '../data/mock-stores';
import { Store } from '../models';

@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly storesSignal = signal<readonly Store[]>(MOCK_STORES);

  readonly stores = this.storesSignal.asReadonly();

  getStores(): Observable<readonly Store[]> {
    return of(this.storesSignal()).pipe(delay(140));
  }

  getStore(id: string): Observable<Store | undefined> {
    return of(this.storesSignal().find((store) => store.id === id)).pipe(delay(100));
  }
}
