import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="ph"><div class="container">
      <p class="eyebrow">{{ eyebrow() }}</p>
      <h1 class="title">{{ title() }}</h1>
    </div></section>`,
  styles: `.ph { background: var(--c-ink); color: #fff; padding: calc(var(--nav-h) + 64px) 0 56px; } h1 { font-size: clamp(1.8rem, 4vw, 2.8rem); }`,
})
export class PageHeaderComponent {
  readonly eyebrow = input('GlobalTech');
  readonly title = input.required<string>();
}
