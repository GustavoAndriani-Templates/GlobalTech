import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-solutions-page',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Soluções" title="Soluções para cada etapa da produção" />
    <section class="container page-body"><p>Consultoria, projetos personalizados, logística e pós-venda. Conteúdo desta página em construção.</p></section>`,
})
export class SolutionsPage {}
