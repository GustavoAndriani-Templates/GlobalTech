import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Machine } from '@core/data/machines.data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-machine-card',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <img [src]="machine().image" [alt]="machine().name" loading="lazy" width="400" height="300">
      <div class="body">
        <h3>{{ machine().name }}</h3>
        <p>{{ machine().description }}</p>
        <a routerLink="/contato" [queryParams]="{ maquina: machine().slug }">Saiba mais <app-icon name="arrow" [size]="14" /></a>
      </div>
    </article>`,
  styles: `
    .card { background: #fff; height: 100%; border-radius: 4px; overflow: hidden; box-shadow: 0 1px 0 rgba(0,0,0,.06); }
    img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; background: var(--c-ink); }
    .body { padding: 16px; } h3 { font-size: .95rem; margin-bottom: 4px; } p { font-size: .8rem; color: var(--c-muted); margin-bottom: 18px; }
    a { display: inline-flex; gap: 6px; align-items: center; font-size: .8rem; font-weight: 600; }`,
})
export class MachineCardComponent { readonly machine = input.required<Machine>(); }
