import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, IconComponent, LogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="nav" [class.nav--solid]="scrolled() || open()">
      <div class="container nav__inner">
        <a routerLink="/" aria-label="GlobalTech - página inicial"><app-logo /></a>

        <nav id="menu" class="nav__menu" [class.is-open]="open()" aria-label="Principal">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: link.path === '/' }" (click)="open.set(false)">{{ link.label }}</a>
          }
        </nav>

        <div class="nav__actions">
          <button type="button" class="icon-btn" aria-label="Buscar"><app-icon name="search" [size]="20" /></button>
          <label class="lang"><app-icon name="globe" [size]="18" />
            <select aria-label="Idioma"><option>PT</option><option>EN</option><option>ES</option></select>
          </label>
          <a class="btn btn--primary btn--sm quote" routerLink="/contato">Solicitar orçamento <app-icon name="arrow" [size]="14" /></a>
          <button type="button" class="icon-btn toggle" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="menu" aria-label="Abrir menu">
            <app-icon [name]="open() ? 'close' : 'menu'" [size]="24" />
          </button>
        </div>
      </div>
    </header>`,
  styles: `
    .nav { position: fixed; inset: 0 0 auto; z-index: 50; height: var(--nav-h); color: #fff; transition: background .25s;
      &--solid { background: rgba(11,17,24,.94); backdrop-filter: blur(8px); } }
    .nav__inner { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .nav__menu { display: flex; gap: 28px; font-size: .84rem; a { padding: 8px 0; border-bottom: 2px solid transparent; &:hover { color: var(--c-accent); } &.active { color: var(--c-accent); border-color: var(--c-accent); } } }
    .nav__actions { display: flex; align-items: center; gap: 18px; }
    .icon-btn { background: none; border: 0; color: inherit; padding: 4px; display: inline-flex; }
    .lang { display: inline-flex; align-items: center; gap: 4px; font-size: .8rem; select { background: none; color: inherit; border: 0; font: inherit; option { color: #000; } } }
    .toggle { display: none; }
    @media (max-width: 1000px) {
      .toggle { display: inline-flex; } .lang, .quote { display: none; }
      .nav__menu { position: absolute; top: var(--nav-h); inset-inline: 0; flex-direction: column; gap: 0; padding: 8px 24px 20px; background: var(--c-ink); display: none;
        &.is-open { display: flex; } a { padding: 14px 0; border-bottom: 1px solid var(--c-line); } }
    }`,
})
export class NavbarComponent {
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly links = [
    { path: '/', label: 'Início' }, { path: '/maquinas', label: 'Máquinas' }, { path: '/solucoes', label: 'Soluções' },
    { path: '/sobre-nos', label: 'Sobre nós' }, { path: '/cases', label: 'Cases' }, { path: '/blog', label: 'Blog' }, { path: '/contato', label: 'Contato' },
  ];

  @HostListener('window:scroll')
  onScroll(): void { this.scrolled.set(window.scrollY > 24); }
}
