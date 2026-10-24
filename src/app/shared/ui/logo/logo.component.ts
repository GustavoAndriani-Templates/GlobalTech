import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="logo">
      <svg viewBox="0 0 40 44" width="38" height="42" aria-hidden="true"><path d="M20 2l16 9v22l-16 9-16-9V11z" fill="#f6b800"/><path d="M26 17h-8a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h6v-3h-6v-3h12v-1a4 4 0 0 0-4-3z" fill="#0b1118"/></svg>
      <span><strong>GLOBAL<em>TECH</em></strong><small>MÁQUINAS QUE TRANSFORMAM</small></span>
    </span>`,
  styles: `
    .logo { display: inline-flex; align-items: center; gap: 10px; color: #fff; }
    strong { display: block; font-family: var(--font-display); font-size: 1.25rem; line-height: 1; letter-spacing: .02em; }
    em { font-style: normal; color: var(--c-accent); }
    small { font-size: .52rem; letter-spacing: .08em; opacity: .75; }`,
})
export class LogoComponent {}
