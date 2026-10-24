import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-about-page',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Sobre nós" title="Mais que máquinas, parceria" />
    <section class="container page-body"><p>A história, a equipe e os parceiros internacionais da GlobalTech. Conteúdo desta página em construção.</p></section>`,
})
export class AboutPage {}
