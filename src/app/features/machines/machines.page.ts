import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MACHINE_CATEGORIES, MACHINES, MachineCategory } from '@core/data/machines.data';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { MachineCardComponent } from '@shared/ui/machine-card/machine-card.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-machines-page',
  imports: [RouterLink, PageHeaderComponent, MachineCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Catálogo de Máquinas" title="Soluções para cada produção" />
    <section class="catalog"><div class="container layout">
      <aside class="filters" aria-label="Filtros do catálogo">
        <div class="filters__head">Encontre a máquina ideal</div>
        <div class="filters__body">
          <label class="search">
            <app-icon name="search" [size]="16" />
            <input type="search" placeholder="Buscar modelo ou máquina..." [value]="query()" (input)="onQuery($event)">
          </label>
          <div class="group">
            <p class="group__title">Categorias</p>
            <button type="button" class="cat-btn" [class.active]="selectedCategory() === null" (click)="selectCategory(null)">
              <span>Todas as máquinas</span><span class="count">{{ totalCount }}</span>
            </button>
            @for (cat of categories; track cat.name) {
              <button type="button" class="cat-btn" [class.active]="selectedCategory() === cat.name" (click)="selectCategory(cat.name)">
                <span>{{ cat.name }}</span><span class="count">{{ cat.count }}</span>
              </button>
            }
          </div>
          @if (hasFilters()) {
            <button type="button" class="clear" (click)="clearFilters()">Limpar filtros</button>
          }
        </div>
      </aside>

      <div class="results">
        <div class="bar">
          <p class="bar__count">
            <strong>{{ filteredMachines().length }}</strong>
            {{ filteredMachines().length === 1 ? 'máquina encontrada' : 'máquinas encontradas' }}
          </p>
          @if (selectedCategory()) { <span class="active-tag">{{ selectedCategory() }}</span> }
        </div>

        @if (filteredMachines().length) {
          <div class="grid">
            @for (m of filteredMachines(); track m.slug) { <app-machine-card [machine]="m" /> }
          </div>
        } @else {
          <div class="empty">
            <h3>Nenhuma máquina encontrada</h3>
            <p>Tente outro termo de busca ou limpe os filtros para ver todo o catálogo.</p>
            <button type="button" class="btn btn--primary btn--sm" (click)="clearFilters()">Ver todas as máquinas</button>
          </div>
        }

        <div class="cta-box">
          <div>
            <p class="eyebrow">PROJETOS SOB MEDIDA</p>
            <h3>Precisa de uma configuração específica para o seu perfil?</h3>
            <p>Nossa engenharia dimensiona linhas completas, jogos de rolos e sistemas de corte conforme o seu projeto.</p>
          </div>
          <a class="btn btn--primary" routerLink="/contato">Falar com um especialista <app-icon name="arrow" [size]="16" /></a>
        </div>
      </div>
    </div></section>`,
  styles: `
    .catalog { background: var(--c-light); padding: 48px 0 88px; }
    .layout { display: grid; grid-template-columns: 270px 1fr; gap: 32px; align-items: start; }
    .filters { background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; overflow: hidden; position: sticky; top: calc(var(--nav-h) + 20px); }
    .filters__head { background: var(--c-ink); color: #fff; font-family: var(--font-display); font-size: .8rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 14px 18px; }
    .filters__body { padding: 18px; display: grid; gap: 20px; }
    .search { display: flex; align-items: center; gap: 8px; padding: 0 12px; border: 1px solid #d5dce3; border-radius: 4px; background: #fafbfc; color: var(--c-muted);
      &:focus-within { border-color: var(--c-ink); background: #fff; }
      input { width: 100%; border: 0; background: transparent; padding: 10px 0; font: inherit; font-size: .85rem; color: var(--c-text); outline: none; } }
    .group { display: grid; gap: 6px; }
    .group__title { font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--c-muted); margin-bottom: 6px; }
    .cat-btn { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 9px 12px; border: 1px solid transparent; border-radius: 4px; background: transparent; color: var(--c-text); font-size: .84rem; font-weight: 500; text-align: left; transition: background .15s, border-color .15s;
      &:hover { background: var(--c-light); }
      &.active { background: var(--c-ink); color: #fff; .count { background: var(--c-accent); color: #151515; } } }
    .count { font-size: .72rem; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: var(--c-light); color: var(--c-muted); }
    .clear { padding: 9px 12px; border: 1px solid #d5dce3; border-radius: 4px; background: #fff; font-size: .8rem; font-weight: 600; color: var(--c-ink);
      &:hover { background: var(--c-light); } }
    .bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 20px; }
    .bar__count { font-size: .86rem; color: var(--c-muted); strong { font-family: var(--font-display); color: var(--c-ink); } }
    .active-tag { font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; background: var(--c-accent); color: #151515; padding: 4px 10px; border-radius: 3px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 22px; }
    .empty { background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; padding: 48px 24px; text-align: center;
      h3 { margin-bottom: 8px; } p { color: var(--c-muted); font-size: .9rem; margin-bottom: 20px; } }
    .cta-box { margin-top: 40px; background: var(--c-ink); color: #fff; border-radius: 6px; padding: 28px 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px;
      h3 { font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 6px; } p:not(.eyebrow) { color: rgba(255,255,255,.78); font-size: .88rem; max-width: 56ch; } }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } .filters { position: static; } }`,
})
export class MachinesPage {
  protected readonly totalCount = MACHINES.length;
  protected readonly categories = MACHINE_CATEGORIES.map((name) => ({
    name,
    count: MACHINES.filter((m) => m.category === name).length,
  }));

  protected readonly query = signal('');
  protected readonly selectedCategory = signal<MachineCategory | null>(null);
  protected readonly hasFilters = computed(() => this.selectedCategory() !== null || this.query().trim().length > 0);

  protected readonly filteredMachines = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.selectedCategory();
    return MACHINES.filter((m) => {
      if (cat && m.category !== cat) return false;
      if (!q) return true;
      return (
        m.code.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.applications.some((a) => a.toLowerCase().includes(q))
      );
    });
  });

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected selectCategory(category: MachineCategory | null): void {
    this.selectedCategory.set(category);
  }

  protected clearFilters(): void {
    this.query.set('');
    this.selectedCategory.set(null);
  }
}
