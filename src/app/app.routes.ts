import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'DAG Distribuidor | Higiene e beleza no Ceará', loadComponent: () => import('./features/home/home.page').then(m => m.HomePage) },
  { path: 'nossa-historia', title: 'Nossa História | DAG Distribuidor', loadComponent: () => import('./features/historia/historia.page').then(m => m.HistoriaPage) },
  { path: 'revista', title: 'Revista DAG | Ofertas e novidades', loadComponent: () => import('./features/revista/revista.page').then(m => m.RevistaPage) },
  { path: 'nossos-produtos', title: 'Produtos | DAG Distribuidor', loadComponent: () => import('./features/produtos/produtos.page').then(m => m.ProdutosPage) },
  { path: 'nossas-lojas', title: 'Nossas Lojas | DAG Distribuidor', loadComponent: () => import('./features/lojas/lojas.page').then(m => m.LojasPage) },
  { path: '**', redirectTo: '' },
];
