import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { IconComponent } from '@shared/ui/icon/icon.component';

interface Testimonial { quote: string; author: string; role: string; }

@Component({
  selector: 'app-testimonials',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="t">
      <div class="left">
        <p class="eyebrow">CASE DE SUCESSO</p>
        <blockquote>“{{ current().quote }}”</blockquote>
        <p class="author"><strong>{{ current().author }}</strong><span>{{ current().role }}</span></p>
        <div class="ctrl">
          <button type="button" (click)="go(-1)" aria-label="Depoimento anterior"><app-icon name="arrow-left" [size]="20" /></button>
          <span class="dots" aria-hidden="true">@for (_ of items; track $index) { <i [class.on]="$index === index()"></i> }</span>
          <button type="button" (click)="go(1)" aria-label="Próximo depoimento"><app-icon name="arrow" [size]="20" /></button>
        </div>
      </div>
      <div class="right">
        <img src="images/home/steel.jpg" alt="Detalhe de precisão dos eixos e rolos conformadores em aço" loading="lazy" width="1200" height="900">
        <p class="tagline">Produção mais eficiente. Negócios mais grandes.</p>
      </div>
    </section>`,
  styles: `
    .t { display: grid; grid-template-columns: 1fr 1fr; min-height: 300px; background: var(--c-ink); }
    .left { background: #fff; padding: 48px max(24px, calc((100vw - var(--container)) / 2)) 48px max(24px, calc((100vw - var(--container)) / 2)); clip-path: polygon(0 0, 100% 0, 92% 100%, 0 100%); display: grid; gap: 14px; align-content: center; }
    blockquote { margin: 0; font-size: 1.15rem; max-width: 34ch; min-height: 7.5em; }
    .author { display: grid; font-size: .8rem; span { color: var(--c-muted); font-size: .72rem; } }
    .ctrl { display: flex; align-items: center; gap: 14px; button { background: none; border: 0; display: inline-flex; padding: 2px; } }
    .dots i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #c9ced3; margin-inline: 3px; &.on { background: var(--c-accent); } }
    .right { position: relative; color: #fff; display: flex; align-items: center; padding: 40px; overflow: hidden; }
    .right img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
    .right::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(11,17,24,.78) 0%, rgba(11,17,24,.22) 60%, rgba(11,17,24,.08) 100%); }
    .right .tagline { position: relative; z-index: 1; max-width: 190px; }
    @media (max-width: 900px) { .t { grid-template-columns: 1fr; } .left { clip-path: none; } .right { min-height: 220px; } }`,
})
export class TestimonialsComponent {
  protected readonly items: Testimonial[] = [
    { quote: 'A GlobalTech foi essencial para expandirmos nossa capacidade produtiva. Equipamentos de alta qualidade e suporte que realmente faz a diferença.', author: 'Marcos Silva', role: 'Diretor Industrial' },
    { quote: 'Da escolha da máquina à entrega na fábrica, tivemos acompanhamento completo. A linha entrou em operação no prazo.', author: 'Cliente GlobalTech', role: 'Gerente de Produção' },
  ];
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.items[this.index()]);
  protected go(step: number): void { this.index.update((i) => (i + step + this.items.length) % this.items.length); }
}
