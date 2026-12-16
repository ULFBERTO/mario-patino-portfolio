import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/site-shell.component').then((m) => m.SiteShellComponent),
    children: [
      {
        path: '',
        title: 'Mario Patiño — Automatización e IA aplicada para empresas',
        loadComponent: () =>
          import('./features/portfolio/portfolio.component').then((m) => m.PortfolioComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
