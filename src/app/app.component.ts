import { Component, HostListener, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { LangService } from './lang.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html'
})
export class AppComponent {
  l = inject(LangService);
  router = inject(Router);
  menu = false;
  year = new Date().getFullYear();
  constructor() {
    inject(ViewportScroller).setOffset(() => [0, document.querySelector('header')?.offsetHeight ?? 0]);
    this.router.events.subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      this.closeMenu();
      const lang = this.router.parseUrl(event.urlAfterRedirects).queryParams['lang'];
      if (lang) this.l.set(lang);
    });
  }
  changeLanguage() {
    const url = this.router.parseUrl(this.router.url);
    url.queryParams['lang'] = this.l.en ? 'ru' : 'en';
    const y = window.scrollY;
    this.router.navigateByUrl(url, { replaceUrl: true }).then(() => {
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    });
  }
  @HostListener('document:keydown.escape')
  closeMenu() { this.menu = false; }
  top() { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
}
