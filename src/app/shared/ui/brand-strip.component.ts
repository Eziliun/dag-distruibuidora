import { ChangeDetectionStrategy, Component, input } from '@angular/core';
@Component({selector:'app-brand-strip',templateUrl: './brand-strip.component.html',styleUrl: './brand-strip.component.scss',changeDetection:ChangeDetectionStrategy.OnPush})
export class BrandStripComponent{readonly brands=input.required<string[]>();doubled(){return[...this.brands(),...this.brands()]}}


