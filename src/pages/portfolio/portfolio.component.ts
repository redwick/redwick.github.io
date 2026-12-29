import { Component, DestroyRef, ElementRef, Injectable, NgZone, effect, inject, viewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { LangService } from '../../app/lang.service';
import { Project, groups, projects } from '../../app/projects';
import { services, skills } from '../../app/services';

@Injectable({ providedIn: 'root' })
class ProjectSelection {
  filter: keyof typeof groups | '' = '';
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent {
  l = inject(LangService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  private params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  it = this.route.snapshot.routeConfig?.path === 'it';
  groups = groups;
  filters = Object.keys(groups) as (keyof typeof groups)[];
  selection = inject(ProjectSelection);
  get filter() { return this.selection.filter; }
  projects = projects;
  private films = projects.filter(project => project.video);
  featured = projects.slice(0,4);
  services = services;
  skills = skills;
  year = new Date().getFullYear();
  years = this.year - 2018 - (new Date().getMonth() < 1 ? 1 : 0);
  get project() { return projects.find(p => p.slug === this.params().get('slug')); }
  get visible() {
    return this.filter ? projects.filter(p => p.group === this.filter) : projects.slice(4);
  }
  get collections() {
    const more = { key: 'more', items: this.visible };
    return this.filter ? [more] : [{ key: 'featured', items: this.featured }, more];
  }
  private demoVideo = viewChild<ElementRef<HTMLVideoElement>>('demoVideo');
  playDemo() {
    const video = this.demoVideo()?.nativeElement;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => undefined);
  }
  playing?: Project;
  videoLabel(project: Project) {
    return project.recording?.[this.l.lang] ??
      (project.archive ? this.l.t('Архивная запись','Archive footage') : this.l.t('Демонстрация','Walkthrough'));
  }
  openFilm(project: Project, dialog: HTMLDialogElement, player: HTMLVideoElement) {
    this.playing = project;
    player.poster = 'media/' + project.slug + '-screen.webp';
    player.src = 'media/' + project.slug + '.mp4';
    player.muted = true;
    if (!dialog.open) dialog.showModal();
    player.play().catch(() => undefined);
  }
  stepFilm(delta: number, dialog: HTMLDialogElement, player: HTMLVideoElement) {
    const index = this.films.indexOf(this.playing!);
    this.openFilm(this.films[(index + delta + this.films.length) % this.films.length], dialog, player);
  }
  closeFilm(player: HTMLVideoElement) {
    player.pause();
    player.removeAttribute('src');
    player.load();
    this.playing = undefined;
  }
  get next() {
    return projects[(projects.indexOf(this.project!) + 1) % projects.length];
  }
  choose(value: keyof typeof groups | '') {
    this.selection.filter = value;
  }
  art(p: Project) {
    return p.video ? 'media/' + (p.cover || p.slug + '-screen') + '.webp' : 'media/' + p.cover + '.svg';
  }
  num(n: number) { return String(n + 1).padStart(2, '0'); }

  constructor() {
    effect(() => {
      const project = this.project;
      const lang = this.l.lang;
      if (!project && this.params().has('slug')) {
        this.router.navigate(['/'], { replaceUrl: true, queryParamsHandling: 'preserve', fragment: 'projects' });
        return;
      }
      const person = this.l.t('Богдан Исаев','Bogdan Isaev');
      const heading = this.it ? this.l.t('IT-инфраструктура для бизнеса под ключ','End-to-end IT for business') : project?.title[lang];
      const title = heading ? heading + ' | ' + person : person + ' | Lead / Senior Full-stack Developer';
      this.title.setTitle(title);
      this.meta.updateTag({property: 'og:title', content: title});
      const description = project ? project.summary[lang] + '. ' + project.task[lang] : (this.it
        ? this.l.t('Закупка и монтаж серверов, сети, резервное копирование, ERP, CRM и IT-обслуживание компаний.', 'Servers, networks, backups, ERP, CRM and managed IT for businesses.')
        : this.l.t('Разрабатываю ERP, системы поиска по фото и инженерные приложения. Интегрирую нейросети, настраиваю SEO и IT-инфраструктуру.', 'I build ERP, visual search and engineering software. I integrate AI, implement technical SEO and run IT infrastructure.'));
      const base = 'https://redwick.ru/cv/' + (project ? 'projects/' + project.slug : this.it ? 'it' : '');
      const url = base + (lang === 'en' ? '?lang=en' : '');
      const preview = project ? this.art(project) : this.it ? 'media/infrastructure.webp' : 'media/preview.jpg';
      this.meta.updateTag({name: 'description', content: description});
      this.meta.updateTag({property: 'og:description', content: description});
      this.meta.updateTag({property: 'og:url', content: url});
      this.meta.updateTag({property: 'og:image', content: 'https://redwick.ru/cv/' + preview});
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
      document.querySelector('link[hreflang="ru"]')?.setAttribute('href', base);
      document.querySelector('link[hreflang="en"]')?.setAttribute('href', base + '?lang=en');
    });
    const fragment = toSignal(this.route.fragment, { initialValue: this.route.snapshot.fragment });
    effect(() => {
      if (fragment() === 'demo' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.playDemo();
      }
    });
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    inject(NgZone).runOutsideAngular(() => {
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      let frame = 0;
      const draw = () => {
        frame = 0;
        const y = Math.max(0, Math.min(scrollY, innerHeight));
        el.style.setProperty('--shift', (motion.matches ? 0 : y * .13) + 'px');
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
      window.addEventListener('scroll', schedule, { passive: true });
      motion.addEventListener('change', schedule);
      draw();
      destroy.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        motion.removeEventListener('change', schedule);
        cancelAnimationFrame(frame);
      });
    });
  }
}
