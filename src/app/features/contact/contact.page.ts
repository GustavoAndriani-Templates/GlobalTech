import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Contato" title="Vamos tirar seu projeto do papel?" />
    <section class="container wrap">
      @if (sent()) {
        <p class="ok" role="status">Recebemos sua solicitação. Nossa equipe entrará em contato em breve.</p>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <label>Nome <input formControlName="name" autocomplete="name"></label>
          <label>E-mail <input type="email" formControlName="email" autocomplete="email"></label>
          <label>Máquina de interesse <input formControlName="machine"></label>
          <label>Mensagem <textarea rows="5" formControlName="message"></textarea></label>
          @if (form.touched && form.invalid) { <p class="err" role="alert">Preencha nome, e-mail válido e mensagem.</p> }
          <button class="btn btn--primary" type="submit">Solicitar orçamento</button>
        </form>
      }
    </section>`,
  styles: `
    .wrap { padding: 56px 0 96px; max-width: 640px; } form { display: grid; gap: 18px; justify-items: start; }
    label { display: grid; gap: 6px; font-size: .85rem; font-weight: 600; width: 100%; }
    input, textarea { font: inherit; padding: 12px; border: 1px solid #cfd5db; border-radius: 3px; }
    .err { color: #b3261e; font-size: .85rem; } .ok { font-weight: 600; }`,
})
export class ContactPage {
  /** Preenchido por `?maquina=` graças ao withComponentInputBinding(). */
  readonly maquina = input<string>();
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly sent = signal(false);
  protected readonly form = this.fb.group({
    name: ['', Validators.required], email: ['', [Validators.required, Validators.email]],
    machine: [''], message: ['', Validators.required],
  });

  constructor() { queueMicrotask(() => this.maquina() && this.form.patchValue({ machine: this.maquina()! })); }

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    // TODO: enviar para a API (HttpClient) quando o backend estiver disponível.
    this.sent.set(true);
  }
}
