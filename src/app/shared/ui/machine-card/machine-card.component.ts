import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Machine } from '@core/data/machines.data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-machine-card',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card" [class.card--compact]="compact()">
      <a class="media" [routerLink]="['/maquinas', machine().slug]" [attr.aria-label]="'Ver detalhes de ' + machine().code + ' ' + machine().name">
        @if (machine().badge) { <span class="badge">{{ machine().badge }}</span> }
        <img [src]="machine().image" [alt]="machine().code + ' - ' + machine().name" loading="lazy" width="480" height="360">
      </a>
      <div class="body">
        <span class="cat">{{ machine().category }}</span>
        <p class="code">{{ machine().code }}</p>
        <h3>{{ machine().name }}</h3>
        <p class="desc">{{ machine().description }}</p>
        @if (!compact()) {
          <ul class="specs">
            @for (h of machine().highlights; track h) { <li>{{ h }}</li> }
          </ul>
        }
        <div class="foot">
          <a class="more" [routerLink]="['/maquinas', machine().slug]">Ver detalhes <app-icon name="arrow" [size]="14" /></a>
          <a class="quote" routerLink="/contato" [queryParams]="{ maquina: machine().code + ' - ' + machine().name }" aria-label="Solicitar orçamento">
            <app-icon name="file" [size]="15" />
          </a>
        </div>
      </div>
    </article>`,
  styles: `
    .card { display: flex; flex-direction: column; height: 100%; background: #fff; border: 1px solid #e6eaee; border-radius: 6px; overflow: hidden; transition: transform .2s, box-shadow .2s, border-color .2s;
      &:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(11,17,24,.08); border-color: #d2dae2; img { transform: scale(1.03); } } }
    .media { position: relative; display: grid; place-items: center; aspect-ratio: 4 / 3; background: #fff; padding: 14px; border-bottom: 1px solid #edf0f3; overflow: hidden; }
    img { width: 100%; height: 100%; object-fit: contain; transition: transform .3s ease; }
    .badge { position: absolute; top: 10px; left: 10px; z-index: 1; background: var(--c-accent); color: #151515; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 4px 8px; border-radius: 3px; }
    .body { display: flex; flex-direction: column; flex: 1; padding: 16px 18px 18px; }
    .cat { display: inline-block; align-self: flex-start; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--c-muted); background: var(--c-light); padding: 3px 8px; border-radius: 3px; margin-bottom: 10px; }
    .code { font-family: var(--font-display); font-size: 1rem; font-weight: 800; color: var(--c-ink); letter-spacing: .02em; }
    h3 { font-size: .92rem; font-weight: 600; color: var(--c-text); margin: 2px 0 8px; line-height: 1.3; }
    .desc { font-size: .8rem; color: var(--c-muted); line-height: 1.5; margin-bottom: 14px; }
    .specs { display: grid; gap: 6px; margin: 0 0 18px; padding-top: 12px; border-top: 1px solid #edf0f3; font-size: .78rem; color: #36414c;
      li { display: flex; align-items: center; gap: 8px; &::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--c-accent); flex: none; } } }
    .foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: auto; padding-top: 12px; border-top: 1px solid #edf0f3; }
    .more { display: inline-flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: var(--c-ink); border-bottom: 1px solid transparent;
      &:hover { border-bottom-color: var(--c-accent); } }
    .quote { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #dce2e8; display: grid; place-items: center; color: var(--c-ink); transition: background .2s, border-color .2s;
      &:hover { background: var(--c-accent); border-color: var(--c-accent); } }
    .card--compact { .media { padding: 10px; } .body { padding: 14px 16px 16px; } .desc { margin-bottom: 14px; } }`,
})
export class MachineCardComponent {
  readonly machine = input.required<Machine>();
  readonly compact = input(false);
}
