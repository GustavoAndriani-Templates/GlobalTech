import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-global-reach',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="reach">
      <img class="map" src="images/home/map.jpg" alt="Mapa global com rotas de importação convergindo para o Brasil" loading="lazy" width="1280" height="720">
      <div class="container grid">
        <div class="text">
          <p class="eyebrow">ATUAÇÃO GLOBAL</p>
          <h2 class="title">Do mundo para a sua <span class="accent">produção</span></h2>
          <p>Importamos o que há de mais moderno em tecnologia industrial, conectando sua empresa aos principais fabricantes globais.</p>
          <ul>@for (i of items; track i.label) { <li><app-icon [name]="i.icon" [size]="30" />{{ i.label }}</li> }</ul>
        </div>
        <div class="side">
          <p class="tagline">Máquinas de qualidade em qualquer lugar do Brasil.</p>
          <a class="btn btn--primary" routerLink="/contato">Falar com um especialista <app-icon name="arrow" [size]="16" /></a>
        </div>
      </div>
    </section>`,
  styles: `
    .reach { position: relative; background: var(--c-ink-2); color: #fff; padding: 56px 0; overflow: hidden; }
    .map { position: absolute; right: 6%; top: 50%; transform: translateY(-50%); width: 58%; height: 92%; object-fit: contain; mix-blend-mode: screen; opacity: .92; pointer-events: none; }
    .grid { position: relative; display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; }
    .text { max-width: 420px; display: grid; gap: 16px; } .text p:not(.eyebrow) { font-size: .88rem; }
    ul { display: flex; gap: 24px; flex-wrap: wrap; margin-top: 8px; } li { display: flex; gap: 8px; align-items: center; font-size: .72rem; color: var(--c-accent); }
    .side { display: grid; gap: 40px; justify-items: start; max-width: 230px; }`,
})
export class GlobalReachComponent {
  protected readonly items: { icon: IconName; label: string }[] = [
    { icon: 'globe', label: 'Parcerias estratégicas' }, { icon: 'ship', label: 'Logística internacional' }, { icon: 'chart', label: 'Tecnologia de ponta' },
  ];
}
