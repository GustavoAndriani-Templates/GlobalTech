import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, IconComponent, LogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <div class="container inner">
        <a routerLink="/" aria-label="GlobalTech"><app-logo /></a>
        <nav aria-label="Rodapé">@for (l of links; track l.path) { <a [routerLink]="l.path">{{ l.label }}</a> }</nav>
        <div class="social">
          @for (s of socials; track s.label) { <a href="#" [attr.aria-label]="s.label"><app-icon [name]="s.icon" [size]="22" /></a> }
        </div>
        <p>Indústria hoje.<br>Grandes resultados amanhã.</p>
      </div>
    </footer>`,
  styles: `
    footer { background: var(--c-ink); color: #fff; padding: 36px 0; }
    .inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
    nav { display: flex; gap: 24px; font-size: .78rem; a:hover { color: var(--c-accent); } }
    .social { display: flex; gap: 14px; } p { font-size: .72rem; line-height: 1.4; }`,
})
export class FooterComponent {
  protected readonly links = [
    { path: '/', label: 'Início' }, { path: '/maquinas', label: 'Máquinas' }, { path: '/solucoes', label: 'Soluções' },
    { path: '/sobre-nos', label: 'Sobre nós' }, { path: '/cases', label: 'Cases' }, { path: '/blog', label: 'Blog' }, { path: '/contato', label: 'Contato' },
  ];
  protected readonly socials: { label: string; icon: IconName }[] = [
    { label: 'LinkedIn', icon: 'linkedin' }, { label: 'YouTube', icon: 'youtube' }, { label: 'Instagram', icon: 'instagram' },
  ];
}
