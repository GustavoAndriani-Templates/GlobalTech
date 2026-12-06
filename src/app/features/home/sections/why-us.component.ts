import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-why-us',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="why">
      <div class="main">
        <img src="images/home/worker.jpg" alt="Engenheiro industrial GlobalTech acompanhando linha de produção" loading="lazy" width="1200" height="900">
        <div class="content">
          <p class="eyebrow">POR QUE ESCOLHER A GLOBALTECH</p>
          <h2 class="title">Mais que máquinas, parceria para o seu <span class="accent">crescimento</span></h2>
          <p>Trabalhamos para ser mais do que um fornecedor. Oferecemos consultoria especializada, suporte contínuo e soluções sob medida para que a sua empresa produza mais, com mais qualidade e segurança.</p>
          <a class="btn btn--primary" routerLink="/sobre-nos">Conheça nossa história <app-icon name="arrow" [size]="16" /></a>
        </div>
      </div>
      <aside class="side">
        <ul>@for (i of items; track i.label) { <li><app-icon [name]="i.icon" [size]="28" />{{ i.label }}</li> }</ul>
        <p class="tagline">Seu projeto nas mãos de quem entende de indústria.</p>
      </aside>
    </section>`,
  styles: `
    .why { display: grid; grid-template-columns: 3fr 1fr; background: var(--c-ink); color: #fff; }
    .main { position: relative; min-height: 440px; display: flex; align-items: center; overflow: hidden; }
    .main img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; }
    .main::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, var(--c-ink) 20%, rgba(11,17,24,.1) 70%); }
    .content { position: relative; z-index: 1; max-width: 520px; padding: 56px 0 56px max(24px, calc((100vw - var(--container)) / 2)); display: grid; gap: 18px; justify-items: start; }
    .content p:not(.eyebrow) { font-size: .9rem; }
    .side { background: #d7dade; color: var(--c-text); padding: 40px 28px; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; }
    .side ul { display: grid; gap: 18px; } .side li { display: flex; gap: 14px; align-items: center; font-size: .85rem; }
    @media (max-width: 900px) { .why { grid-template-columns: 1fr; } .content { padding: 48px 24px; } }`,
})
export class WhyUsComponent {
  protected readonly items: { icon: IconName; label: string }[] = [
    { icon: 'headset', label: 'Atendimento consultivo e especializado' }, { icon: 'file', label: 'Projetos personalizados' },
    { icon: 'truck', label: 'Logística segura e acompanhamento total' }, { icon: 'file', label: 'Pós-venda de excelência' },
  ];
}
