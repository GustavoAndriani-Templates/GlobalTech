import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MACHINES } from '@core/data/machines.data';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { MachineCardComponent } from '@shared/ui/machine-card/machine-card.component';

@Component({
  selector: 'app-machines-showcase',
  imports: [RouterLink, IconComponent, MachineCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sec"><div class="container grid">
      <div class="intro">
        <p class="eyebrow">SOLUÇÕES PARA CADA ETAPA DA SUA PRODUÇÃO</p>
        <h2 class="title">Máquinas que atendem grandes <span class="accent">desafios</span></h2>
        <p>Uma linha completa de equipamentos industriais importados, desenvolvidos para oferecer eficiência, qualidade e alto desempenho em diferentes segmentos da indústria.</p>
        <a class="link" routerLink="/maquinas">Ver todas as máquinas <app-icon name="arrow" [size]="16" /></a>
      </div>
      <div class="carousel">
        <div class="track" #track tabindex="0" aria-label="Linhas de máquinas">
          @for (m of machines; track m.slug) { <app-machine-card [machine]="m" [compact]="true" /> }
        </div>
        <button type="button" class="next" (click)="scroll()" aria-label="Próximas máquinas"><app-icon name="arrow" [size]="18" /></button>
      </div>
    </div></section>`,
  styles: `
    .sec { background: var(--c-light); padding: 64px 0; }
    .grid { display: grid; grid-template-columns: minmax(260px, 1fr) 2fr; gap: 48px; align-items: center; }
    .intro p:not(.eyebrow) { font-size: .85rem; color: var(--c-muted); margin: 18px 0 26px; }
    .title { font-size: 1.7rem; margin-bottom: 4px; }
    .link { display: inline-flex; gap: 8px; align-items: center; font-weight: 600; font-size: .85rem; border-bottom: 1px solid; padding-bottom: 2px; }
    .carousel { position: relative; min-width: 0; }
    .track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(240px, 268px); gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; > * { scroll-snap-align: start; } }
    .next { position: absolute; right: -16px; top: 35%; width: 40px; height: 40px; border-radius: 50%; border: 1px solid #cfd5db; background: #fff; display: grid; place-items: center; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .next { right: 4px; } }`,
})
export class MachinesShowcaseComponent {
  protected readonly machines = MACHINES;
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  protected scroll(): void { this.track().nativeElement.scrollBy({ left: 284, behavior: 'smooth' }); }
}
