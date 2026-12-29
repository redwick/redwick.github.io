import { Injectable, signal } from '@angular/core';
import type { Language } from './projects';

@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly current = signal<Language>('ru');
  get lang() { return this.current(); }
  get en() { return this.lang === 'en'; }
  get cv() { return this.en ? 'Isaev_Bogdan' : 'Исаев_Богдан'; }
  t(ru: string, en: string) { return this.en ? en : ru; }
  constructor() {
    const param = new URLSearchParams(location.search).get('lang');
    let cached: string | null = null;
    try { cached = localStorage.getItem('lang'); } catch { /* Storage is optional. */ }
    this.set(param ?? cached ?? 'ru');
  }
  set(value: string) {
    this.current.set(value === 'en' ? 'en' : 'ru');
    document.documentElement.lang = this.lang;
    try { localStorage.setItem('lang', this.lang); } catch { /* Private browsing. */ }
  }
}
