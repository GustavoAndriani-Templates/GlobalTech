import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, PageHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Contato" title="Vamos conversar sobre o seu projeto?" />

    <section class="contact">
      <div class="container grid">
        <div class="card">
          <p class="eyebrow">ENVIE UMA MENSAGEM</p>
          <h2>Solicite uma proposta técnica</h2>
          <p class="sub">Preencha os dados abaixo e nossa equipe de engenharia retornará com o dimensionamento ideal.</p>

          @if (sent()) {
            <div class="ok" role="status">
              <h3>Solicitação recebida com sucesso</h3>
              <p>Nossa equipe comercial e técnica analisará sua demanda e entrará em contato em breve.</p>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <label>Nome completo * <input formControlName="name" autocomplete="name" placeholder="Seu nome"></label>
              <label>E-mail corporativo * <input type="email" formControlName="email" autocomplete="email" placeholder="voce@empresa.com.br"></label>
              <label>Máquina ou solução de interesse <input formControlName="machine" placeholder="Ex.: GT-PF300, Desbobinador, Linha Completa"></label>
              <label>Mensagem * <textarea rows="5" formControlName="message" placeholder="Conte-nos sobre o perfil, espessura de chapa ou meta produtiva..."></textarea></label>
              @if (form.touched && form.invalid) {
                <p class="err" role="alert">Preencha nome, e-mail válido e mensagem.</p>
              }
              <button class="btn btn--primary" type="submit">Solicitar orçamento <app-icon name="arrow" [size]="16" /></button>
            </form>
          }
        </div>

        <aside class="side">
          <div class="channels">
            <p class="eyebrow">CANAIS DE ATENDIMENTO</p>
            <h3>Fale conosco do seu jeito</h3>
            <ul class="channel-list">
              <li>
                <span class="c-icon"><app-icon name="headset" [size]="20" /></span>
                <div><strong>Telefone Comercial</strong><span>+55 (11) 3456-7890 · Seg. a Sex. das 8h às 18h</span></div>
              </li>
              <li>
                <span class="c-icon"><app-icon name="file" [size]="20" /></span>
                <div><strong>E-mail Comercial</strong><span>comercial&#64;globaltech.com.br</span></div>
              </li>
              <li>
                <span class="c-icon"><app-icon name="tools" [size]="20" /></span>
                <div><strong>Suporte Técnico</strong><span>suporte&#64;globaltech.com.br · Assistência especializada</span></div>
              </li>
            </ul>
          </div>

          <div class="hq">
            <img src="images/brand/sede.jpg" alt="Showroom e sede industrial GlobalTech" loading="lazy" width="1280" height="720">
            <div class="hq__body">
              <p class="eyebrow">VENHA NOS CONHECER</p>
              <h3>Conheça de perto a nossa estrutura</h3>
              <p>Agende uma visita ao nosso showroom para acompanhar demonstrações técnicas e conversar com nossos especialistas.</p>
              <span class="addr">Av. das Indústrias, 1000 · Distrito Industrial · São Paulo - SP</span>
            </div>
          </div>
        </aside>
      </div>
    </section>`,
  styles: `
    .contact { background: var(--c-light); padding: 56px 0 92px; }
    .grid { display: grid; grid-template-columns: 1.15fr .95fr; gap: 32px; align-items: start; }
    .card, .channels { background: #fff; border: 1px solid #e4e9ee; border-radius: 8px; padding: 30px; }
    .card h2 { font-size: 1.35rem; color: var(--c-ink); margin-bottom: 6px; }
    .sub { font-size: .88rem; color: var(--c-muted); margin-bottom: 24px; }
    form { display: grid; gap: 16px; justify-items: start; }
    label { display: grid; gap: 6px; font-size: .84rem; font-weight: 600; width: 100%; color: var(--c-ink); }
    input, textarea { font: inherit; font-weight: 400; padding: 11px 13px; border: 1px solid #cfd5db; border-radius: 4px; background: #fafbfc;
      &:focus { outline: none; border-color: var(--c-ink); background: #fff; } }
    .err { color: #b3261e; font-size: .84rem; }
    .ok { background: var(--c-light); border-left: 3px solid var(--c-accent); padding: 20px; border-radius: 4px;
      h3 { margin-bottom: 6px; font-size: 1rem; } p { font-size: .88rem; color: var(--c-muted); } }
    .side { display: grid; gap: 24px; }
    .channels h3 { font-size: 1.1rem; margin-bottom: 18px; }
    .channel-list { display: grid; gap: 14px;
      li { display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--c-light); border-radius: 6px;
        strong { display: block; font-size: .86rem; color: var(--c-ink); }
        span { font-size: .78rem; color: var(--c-muted); } } }
    .c-icon { width: 38px; height: 38px; border-radius: 6px; background: var(--c-ink); color: var(--c-accent); display: grid; place-items: center; flex: none; }
    .hq { background: var(--c-ink); color: #fff; border-radius: 8px; overflow: hidden;
      img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; } }
    .hq__body { padding: 24px; display: grid; gap: 10px;
      h3 { font-size: 1.1rem; } p:not(.eyebrow) { font-size: .85rem; color: rgba(255,255,255,.8); line-height: 1.55; } }
    .addr { font-size: .78rem; color: var(--c-accent); font-weight: 600; margin-top: 4px; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }`,
})
export class ContactPage {
  /** Preenchido por `?maquina=` graças ao withComponentInputBinding(). */
  readonly maquina = input<string>();
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly sent = signal(false);
  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    machine: [''],
    message: ['', Validators.required],
  });

  constructor() { queueMicrotask(() => this.maquina() && this.form.patchValue({ machine: this.maquina()! })); }

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.sent.set(true);
  }
}
