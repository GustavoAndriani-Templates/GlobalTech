import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-features-bar',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bar"><ul class="container">
      @for (f of items; track f.label) { <li><app-icon [name]="f.icon" [size]="34" /><span>{{ f.label }}</span></li> }
    </ul></section>`,
  styles: `
    .bar { background: var(--c-light); padding: 28px 0; }
    ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 20px; }
    li { display: flex; align-items: center; gap: 14px; font-size: .82rem; line-height: 1.3; &:not(:last-child) { border-right: 1px solid #d9dee3; } }
    @media (max-width: 700px) { li { border: 0 !important; } }`,
})
export class FeaturesBarComponent {
  protected readonly items: { icon: IconName; label: string }[] = [
    { icon: 'gear', label: 'Alta produtividade' }, { icon: 'target', label: 'Precisão dimensional' }, { icon: 'shield', label: 'Estrutura robusta e durável' },
    { icon: 'globe', label: 'Suporte técnico global' }, { icon: 'tools', label: 'Soluções personalizadas' },
  ];
}
