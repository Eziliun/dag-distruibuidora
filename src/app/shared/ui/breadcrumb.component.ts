import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Breadcrumb } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';

@Component({selector:'app-breadcrumb',imports:[Breadcrumb],templateUrl: './breadcrumb.component.html',changeDetection:ChangeDetectionStrategy.OnPush})
export class BreadcrumbComponent { readonly items=input.required<MenuItem[]>(); readonly home:MenuItem={icon:'pi pi-home',routerLink:'/'}; }


