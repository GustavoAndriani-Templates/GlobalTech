import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <img class="hero__bg" src="images/home/hero.jpg" alt="Linha industrial de perfiladeira GlobalTech" width="1600" height="960" fetchpriority="high">
      <div class="container hero__inner">
        <p class="eyebrow">MÁQUINAS INDUSTRIAIS IMPORTADAS</p>
        <h1 class="title">Força<br>Tecnologia<br><span class="accent">Resultados</span></h1>
        <p class="lead">Soluções globais em maquinários industriais para impulsionar a sua produção.</p>
        <div class="actions">
          <a class="btn btn--primary" routerLink="/maquinas">Conheça nossas máquinas <app-icon name="arrow" [size]="16" /></a>
          <button type="button" class="btn btn--outline"><app-icon name="play" [size]="20" /> Assistir ao vídeo</button>
        </div>
        <ul class="stats">
          @for (s of stats; track s.label) { <li><strong>{{ s.value }}</strong><span>{{ s.label }}</span></li> }
        </ul>
        <p class="tagline hero__tag">Produzindo soluções para um mundo mais forte.</p>
      </div>
    </section>`,
  styles: `
    .hero { position: relative; background: var(--c-ink); color: #fff; min-height: 720px; padding: calc(var(--nav-h) + 56px) 0 48px; overflow: hidden; display: flex; }
    .hero__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right; }
    .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, var(--c-ink) 12%, rgba(11,17,24,.75) 42%, rgba(11,17,24,.05) 75%); }
    .hero__inner { position: relative; z-index: 1; }
    .title { font-size: clamp(2.6rem, 6vw, 4.2rem); margin-bottom: 24px; }
    .lead { max-width: 440px; font-size: 1.1rem; margin-bottom: 32px; }
    .actions { display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 56px; }
    .stats { display: flex; flex-wrap: wrap; gap: 36px; strong { display: block; font-family: var(--font-display); color: var(--c-accent); font-size: 1.15rem; } span { font-size: .68rem; text-transform: uppercase; opacity: .85; display: block; max-width: 110px; } }
    .hero__tag { position: absolute; top: 0; right: 0; max-width: 190px; }
    @media (max-width: 900px) { .hero__tag { display: none; } .hero::after { background: rgba(11,17,24,.8); } }`,
})
export class HeroComponent {
  protected readonly stats = [
    { value: '+500', label: 'Máquinas entregues no Brasil' }, { value: '+30', label: 'Parceiros internacionais' },
    { value: '+10', label: 'Anos de experiência no mercado' }, { value: '100%', label: 'Foco no seu resultado' },
  ];
}
