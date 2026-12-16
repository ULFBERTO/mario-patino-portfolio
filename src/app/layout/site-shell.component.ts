import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SITE } from '../core/config/site';
import { IconComponent } from '../shared/components';

interface NavItem {
  label: string;
  id: string;
  index: string;
}

@Component({
  selector: 'app-site-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, IconComponent],
  templateUrl: './site-shell.component.html',
})
export class SiteShellComponent {
  readonly site = SITE;
  readonly menuOpen = signal(false);
  readonly activeSection = signal('');

  readonly navItems: NavItem[] = [
    { label: 'Problemas', id: 'problemas', index: '01' },
    { label: 'Servicios', id: 'servicios', index: '02' },
    { label: 'Proceso', id: 'proceso', index: '03' },
    { label: 'Paquetes', id: 'paquetes', index: '04' },
    { label: 'Experiencia', id: 'experiencia', index: '05' },
    { label: 'Sobre mí', id: 'sobre-mi', index: '06' },
    { label: 'Preguntas', id: 'preguntas', index: '07' },
  ];

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    effect((onCleanup) => {
      if (!this.menuOpen()) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = previous;
      });
    });

    afterNextRender(() => {
      const onScroll = () => this.updateActiveSection();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        document.body.style.overflow = '';
      });
      window.setTimeout(onScroll, 120);
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  navigateTo(id: string, event?: Event): void {
    event?.preventDefault();
    const wasOpen = this.menuOpen();
    this.menuOpen.set(false);

    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }
    };

    if (wasOpen) {
      window.setTimeout(scroll, 60);
    } else {
      scroll();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) this.menuOpen.set(false);
  }

  private updateActiveSection(): void {
    const threshold = 160;
    let current = '';
    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= threshold) {
        current = item.id;
      }
    }
    if (this.activeSection() !== current) {
      this.activeSection.set(current);
    }
  }
}
