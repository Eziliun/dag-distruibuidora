import { computed, Injectable, signal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { MOCK_MAGAZINES } from '../data/mock-magazines';
import { MagazineEdition } from '../models';

@Injectable({ providedIn: 'root' })
export class MagazineService {
  private readonly editionsSignal = signal<readonly MagazineEdition[]>(MOCK_MAGAZINES);

  readonly editions = this.editionsSignal.asReadonly();
  readonly currentEdition = computed(
    () => this.editionsSignal().find((edition) => edition.isCurrent) ?? this.editionsSignal()[0],
  );
  readonly pastEditions = computed(() => this.editionsSignal().filter((edition) => !edition.isCurrent));

  getEditions(): Observable<readonly MagazineEdition[]> {
    return of(this.editionsSignal()).pipe(delay(160));
  }

  getEdition(id: string): Observable<MagazineEdition | undefined> {
    return of(this.editionsSignal().find((edition) => edition.id === id)).pipe(delay(100));
  }
}
