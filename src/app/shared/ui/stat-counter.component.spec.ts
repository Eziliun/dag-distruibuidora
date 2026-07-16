import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCounterComponent } from './stat-counter.component';

describe('StatCounterComponent', () => {
  let fixture: ComponentFixture<StatCounterComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [StatCounterComponent] }).compileComponents();
    fixture = TestBed.createComponent(StatCounterComponent);
    fixture.componentRef.setInput('value', 184);
    fixture.componentRef.setInput('label', 'municípios');
    fixture.detectChanges();
  });
  it('expõe o rótulo acessível', () => expect(fixture.nativeElement.textContent).toContain('municípios'));
});
