import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-cta-banner',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta">
      <img src="images/home/cta.jpg" alt="Perfiladeira industrial com rolos conformadores de alta dureza" loading="lazy" width="1200" height="680">
      <div class="panel">
        <div class="copy">
          <h2 class="title">Vamos tirar seu projeto do papel?</h2>
          <p>Nossa equipe está pronta para entender sua necessidade e oferecer a solução ideal.</p>
          <a class="btn btn--dark" routerLink="/contato">Solicitar orçamento <app-icon name="arrow" [size]="16" /></a>
        </div>
        <ul>@for (i of items; track i.label) { <li><app-icon [name]="i.icon" [size]="26" />{{ i.label }}</li> }</ul>
      </div>
    </section>`,
  styles: `
    .cta { display: grid; grid-template-columns: 5fr 7fr; background: var(--c-accent); color: var(--c-ink); }
    img { width: 100%; height: 100%; min-height: 200px; object-fit: cover; }
    .panel { padding: 36px max(24px, calc((100vw - var(--container)) / 2)) 36px 48px; display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; }
    .copy { display: grid; gap: 14px; justify-items: start; max-width: 340px; } .title { font-size: 1.25rem; } .copy p { font-size: .82rem; }
    ul { display: grid; gap: 12px; border-left: 1px solid rgba(0,0,0,.25); padding-left: 28px; } li { display: flex; gap: 12px; align-items: center; font-size: .85rem; }
    @media (max-width: 900px) { .cta { grid-template-columns: 1fr; } }`,
})
export class CtaBannerComponent {
  protected readonly items: { icon: IconName; label: string }[] = [
    { icon: 'headset', label: 'Atendimento rápido' }, { icon: 'file', label: 'Propostas personalizadas' },
    { icon: 'shield', label: 'Compra segura' }, { icon: 'truck', label: 'Entrega em todo o Brasil' },
  ];
}
