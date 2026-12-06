import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findMachineBySlug, MACHINES } from '@core/data/machines.data';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { MachineCardComponent } from '@shared/ui/machine-card/machine-card.component';

@Component({
  selector: 'app-machine-detail-page',
  imports: [RouterLink, IconComponent, MachineCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (machine(); as m) {
      <section class="hero">
        <div class="container">
          <nav class="crumbs" aria-label="Navegação">
            <a routerLink="/">Início</a><span>/</span>
            <a routerLink="/maquinas">Máquinas</a><span>/</span>
            <span>{{ m.category }}</span><span>/</span>
            <strong>{{ m.code }}</strong>
          </nav>

          <div class="top-grid">
            <div class="gallery">
              <div class="stage">
                @if (m.badge) { <span class="badge">{{ m.badge }}</span> }
                <img [src]="activePhoto().src" [alt]="m.code + ' - ' + activePhoto().caption" width="960" height="720">
              </div>
              <p class="caption">{{ activePhoto().caption }}</p>
              @if (m.gallery.length > 1) {
                <div class="thumbs" role="list">
                  @for (img of m.gallery; track img.src; let i = $index) {
                    <button type="button" class="thumb" [class.active]="i === activeIndex()" (click)="activeIndex.set(i)" [attr.aria-label]="'Visualizar foto ' + (i + 1)">
                      <img [src]="img.src" [alt]="img.caption" width="160" height="120">
                    </button>
                  }
                </div>
              }
            </div>

            <div class="info">
              <p class="eyebrow">{{ m.category }}</p>
              <h1 class="title">{{ m.code }}</h1>
              <h2>{{ m.name }}</h2>
              <p class="summary">{{ m.summary }}</p>

              <ul class="chips">
                @for (h of m.highlights; track h) { <li>{{ h }}</li> }
              </ul>

              <div class="actions">
                <a class="btn btn--primary" routerLink="/contato" [queryParams]="{ maquina: m.code + ' - ' + m.name }">
                  Solicitar orçamento <app-icon name="arrow" [size]="16" />
                </a>
                <a class="btn btn--dark" routerLink="/maquinas">
                  <app-icon name="arrow-left" [size]="16" /> Voltar ao catálogo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="details">
        <div class="container details__grid">
          <div class="panel">
            <h3>Especificações Técnicas</h3>
            <dl class="specs">
              @for (s of m.specs; track s.label) {
                <div class="spec-row"><dt>{{ s.label }}</dt><dd>{{ s.value }}</dd></div>
              }
            </dl>
          </div>

          <div class="panel">
            <h3>Aplicações</h3>
            <ul class="apps">
              @for (app of m.applications; track app) { <li><app-icon name="shield" [size]="18" /> {{ app }}</li> }
            </ul>
            <div class="support">
              <h4>Suporte técnico especializado</h4>
              <p>Acompanhamos da especificação do projeto à instalação, treinamento da equipe e fornecimento de peças.</p>
              <a class="support__link" routerLink="/contato" [queryParams]="{ maquina: m.code + ' - ' + m.name }">
                Falar com um especialista <app-icon name="arrow" [size]="14" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="related">
        <div class="container">
          <div class="related__head">
            <h3 class="title">Outros equipamentos do catálogo</h3>
            <a routerLink="/maquinas">Ver catálogo completo <app-icon name="arrow" [size]="14" /></a>
          </div>
          <div class="related__grid">
            @for (item of related(); track item.slug) { <app-machine-card [machine]="item" [compact]="true" /> }
          </div>
        </div>
      </section>
    } @else {
      <section class="not-found container">
        <p class="eyebrow">Catálogo</p>
        <h1 class="title">Equipamento não encontrado</h1>
        <p>O modelo informado não está disponível no catálogo atual.</p>
        <a class="btn btn--primary" routerLink="/maquinas">Voltar ao catálogo <app-icon name="arrow" [size]="16" /></a>
      </section>
    }`,
  styles: `
    .hero { background: var(--c-light); padding: calc(var(--nav-h) + 28px) 0 56px; border-bottom: 1px solid #e4e9ee; }
    .crumbs { display: flex; flex-wrap: wrap; gap: 8px; font-size: .8rem; color: var(--c-muted); margin-bottom: 24px;
      a:hover { color: var(--c-ink); text-decoration: underline; } strong { color: var(--c-ink); } }
    .top-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 40px; align-items: start; }
    .stage { position: relative; background: #fff; border: 1px solid #e2e7ec; border-radius: 8px; aspect-ratio: 4 / 3; padding: 20px; display: grid; place-items: center; overflow: hidden;
      img { width: 100%; height: 100%; object-fit: contain; } }
    .badge { position: absolute; top: 14px; left: 14px; background: var(--c-accent); color: #151515; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 5px 10px; border-radius: 3px; }
    .caption { font-size: .8rem; color: var(--c-muted); margin-top: 10px; text-align: center; }
    .thumbs { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
    .thumb { width: 92px; aspect-ratio: 4 / 3; padding: 6px; background: #fff; border: 2px solid #dfe5eb; border-radius: 5px; overflow: hidden; display: grid; place-items: center;
      img { width: 100%; height: 100%; object-fit: contain; }
      &.active, &:hover { border-color: var(--c-accent); } }
    .info { h1 { font-size: clamp(2rem, 4vw, 2.8rem); color: var(--c-ink); }
      h2 { font-size: 1.2rem; font-weight: 600; color: #2b3640; margin: 8px 0 16px; } }
    .summary { font-size: .95rem; color: var(--c-muted); line-height: 1.65; margin-bottom: 22px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px;
      li { background: #fff; border: 1px solid #dde3e9; border-radius: 4px; padding: 6px 12px; font-size: .8rem; font-weight: 600; color: var(--c-ink); } }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .details { padding: 56px 0; background: #fff; }
    .details__grid { display: grid; grid-template-columns: 1.35fr 1fr; gap: 32px; align-items: start; }
    .panel { background: #fff; border: 1px solid #e6eaee; border-radius: 6px; padding: 26px;
      h3 { font-family: var(--font-display); font-size: 1rem; text-transform: uppercase; margin-bottom: 18px; border-left: 3px solid var(--c-accent); padding-left: 10px; } }
    .specs { margin: 0; }
    .spec-row { display: grid; grid-template-columns: 1fr 1.2fr; gap: 12px; padding: 11px 0; border-bottom: 1px solid #edf0f3; font-size: .88rem;
      &:last-child { border-bottom: 0; } dt { color: var(--c-muted); font-weight: 500; } dd { margin: 0; font-weight: 600; color: var(--c-ink); } }
    .apps { display: grid; gap: 10px; margin-bottom: 24px;
      li { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--c-light); border-radius: 4px; font-size: .88rem; font-weight: 500; color: var(--c-ink); } }
    .support { background: var(--c-ink); color: #fff; border-radius: 6px; padding: 20px;
      h4 { margin: 0 0 8px; font-size: .95rem; } p { font-size: .84rem; color: rgba(255,255,255,.78); margin-bottom: 14px; } }
    .support__link { display: inline-flex; align-items: center; gap: 6px; font-size: .84rem; font-weight: 600; color: var(--c-accent); }
    .related { background: var(--c-light); padding: 56px 0 84px; }
    .related__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 24px;
      h3 { font-size: 1.25rem; } a { display: inline-flex; align-items: center; gap: 6px; font-size: .85rem; font-weight: 600; } }
    .related__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 22px; }
    .not-found { padding: calc(var(--nav-h) + 72px) 0 96px; p:not(.eyebrow) { color: var(--c-muted); margin: 14px 0 24px; } }
    @media (max-width: 900px) { .top-grid, .details__grid { grid-template-columns: 1fr; } }`,
})
export class MachineDetailPage {
  readonly slug = input.required<string>();
  protected readonly machine = computed(() => findMachineBySlug(this.slug()));
  protected readonly activeIndex = signal(0);

  protected readonly activePhoto = computed(() => {
    const m = this.machine();
    if (!m) return { src: '', caption: '' };
    return m.gallery[this.activeIndex()] ?? { src: m.image, caption: m.name };
  });

  protected readonly related = computed(() => {
    const current = this.slug();
    return MACHINES.filter((m) => m.slug !== current).slice(0, 3);
  });

  constructor() {
    effect(() => {
      this.slug();
      this.activeIndex.set(0);
    });
  }
}
