import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-blog-page',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Blog" title="Notícias e conteúdo técnico" />
    <section class="container page-body"><p>Artigos sobre tecnologia industrial e mercado. Conteúdo desta página em construção.</p></section>`,
})
export class BlogPage {}
