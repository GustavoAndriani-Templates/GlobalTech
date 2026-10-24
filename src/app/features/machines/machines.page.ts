import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MACHINES } from '@core/data/machines.data';
import { MachineCardComponent } from '@shared/ui/machine-card/machine-card.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-machines-page',
  imports: [PageHeaderComponent, MachineCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Máquinas" title="Linha completa de equipamentos" />
    <section class="container list">@for (m of machines; track m.slug) { <app-machine-card [machine]="m" /> }</section>`,
  styles: `.list { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; padding: 56px 0 96px; }`,
})
export class MachinesPage { protected readonly machines = MACHINES; }
