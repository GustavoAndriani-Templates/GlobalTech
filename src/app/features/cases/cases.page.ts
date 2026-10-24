import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-cases-page',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Cases de sucesso" title="Resultados que falam por nós" />
    <section class="container page-body"><p>Projetos entregues e depoimentos de clientes. Conteúdo desta página em construção.</p></section>`,
})
export class CasesPage {}
