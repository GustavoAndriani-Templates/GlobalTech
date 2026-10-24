import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Erro 404" title="Página não encontrada" />
    <section class="container page-body"><p>O endereço que você acessou não existe ou foi movido.</p><br><a class="btn btn--dark" routerLink="/">Voltar ao início</a></section>`,
})
export class NotFoundPage {}
