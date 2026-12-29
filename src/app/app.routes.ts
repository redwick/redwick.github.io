import { Routes } from '@angular/router';
import { PortfolioComponent } from '../pages/portfolio/portfolio.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: PortfolioComponent },
  { path: 'it', component: PortfolioComponent },
  { path: 'projects/the-projects', redirectTo: 'projects/charoit', pathMatch: 'full' },
  { path: 'projects/:slug', component: PortfolioComponent },
  { path: '**', redirectTo: '' }
];
