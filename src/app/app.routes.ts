import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'GlobalTech | Máquinas industriais importadas', loadComponent: () => import('@features/home/home.page').then((m) => m.HomePage) },
  { path: 'maquinas', title: 'Máquinas | GlobalTech', loadComponent: () => import('@features/machines/machines.page').then((m) => m.MachinesPage) },
  { path: 'maquinas/:slug', title: 'Detalhes da Máquina | GlobalTech', loadComponent: () => import('@features/machines/machine-detail.page').then((m) => m.MachineDetailPage) },
  { path: 'solucoes', title: 'Soluções | GlobalTech', loadComponent: () => import('@features/solutions/solutions.page').then((m) => m.SolutionsPage) },
  { path: 'sobre-nos', title: 'Sobre nós | GlobalTech', loadComponent: () => import('@features/about/about.page').then((m) => m.AboutPage) },
  { path: 'cases', title: 'Cases | GlobalTech', loadComponent: () => import('@features/cases/cases.page').then((m) => m.CasesPage) },
  { path: 'blog', title: 'Blog | GlobalTech', loadComponent: () => import('@features/blog/blog.page').then((m) => m.BlogPage) },
  { path: 'blog/:slug', title: 'Artigo | GlobalTech', loadComponent: () => import('@features/blog/blog-post.page').then((m) => m.BlogPostPage) },
  { path: 'contato', title: 'Contato | GlobalTech', loadComponent: () => import('@features/contact/contact.page').then((m) => m.ContactPage) },
  { path: '**', title: 'Página não encontrada | GlobalTech', loadComponent: () => import('@features/not-found/not-found.page').then((m) => m.NotFoundPage) },
];
