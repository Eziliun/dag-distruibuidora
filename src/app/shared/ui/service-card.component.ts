import { ChangeDetectionStrategy, Component, input } from '@angular/core';
@Component({selector:'app-service-card',templateUrl: './service-card.component.html',styleUrl: './service-card.component.scss',changeDetection:ChangeDetectionStrategy.OnPush})
export class ServiceCardComponent{readonly icon=input.required<string>();readonly title=input.required<string>();readonly description=input.required<string>();}


