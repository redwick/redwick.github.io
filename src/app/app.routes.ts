import { inject } from '@angular/core';
import { RedirectFunction, Router, Routes } from '@angular/router';
import { PortfolioComponent } from '../pages/portfolio/portfolio.component';

function projectAlias(slug: string): RedirectFunction {
  return ({ queryParams, fragment }) =>
    inject(Router).createUrlTree(['/projects', slug], { queryParams, fragment: fragment ?? undefined });
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: PortfolioComponent },
  { path: 'it', component: PortfolioComponent },
  { path: 'projects/the-projects', redirectTo: projectAlias('charoit'), pathMatch: 'full' },
  { path: 'projects/autocad', redirectTo: projectAlias('mscad'), pathMatch: 'full' },
  { path: 'projects/:slug', component: PortfolioComponent },
  { path: '**', redirectTo: '' }
];
