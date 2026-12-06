import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory } from '@core/data/blog.data';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-blog-page',
  imports: [RouterLink, PageHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Blog Técnico" title="Notícias, engenharia e produtividade industrial" />

    <section class="blog">
      <div class="container">
        @if (featuredPost && !hasFilters()) {
          <article class="featured">
            <a class="featured__img" [routerLink]="['/blog', featuredPost.slug]">
              <img [src]="featuredPost.image" [alt]="featuredPost.title" width="960" height="600">
            </a>
            <div class="featured__body">
              <div class="meta">
                <span class="tag tag--accent">Destaque</span>
                <span class="tag">{{ featuredPost.category }}</span>
                <span class="date">{{ featuredPost.date }} · {{ featuredPost.readTime }}</span>
              </div>
              <h2><a [routerLink]="['/blog', featuredPost.slug]">{{ featuredPost.title }}</a></h2>
              <p>{{ featuredPost.excerpt }}</p>
              <div class="featured__foot">
                <span class="author">{{ featuredPost.author }}</span>
                <a class="btn btn--primary btn--sm" [routerLink]="['/blog', featuredPost.slug]">
                  Ler artigo completo <app-icon name="arrow" [size]="14" />
                </a>
              </div>
            </div>
          </article>
        }

        <div class="toolbar">
          <div class="pills" role="tablist" aria-label="Filtrar por categoria">
            <button type="button" [class.active]="selectedCategory() === null" (click)="selectedCategory.set(null)">Todos</button>
            @for (cat of categories; track cat) {
              <button type="button" [class.active]="selectedCategory() === cat" (click)="selectedCategory.set(cat)">{{ cat }}</button>
            }
          </div>
          <label class="search">
            <app-icon name="search" [size]="16" />
            <input type="search" placeholder="Buscar artigos técnicos..." [value]="query()" (input)="onQuery($event)">
          </label>
        </div>

        @if (filteredPosts().length) {
          <div class="grid">
            @for (post of filteredPosts(); track post.slug) {
              <article class="card">
                <a class="card__media" [class.card__media--contain]="post.imageMode === 'contain'" [routerLink]="['/blog', post.slug]">
                  <img [src]="post.image" [alt]="post.title" loading="lazy" width="480" height="320">
                </a>
                <div class="card__body">
                  <div class="meta">
                    <span class="tag">{{ post.category }}</span>
                    <span class="date">{{ post.readTime }}</span>
                  </div>
                  <h3><a [routerLink]="['/blog', post.slug]">{{ post.title }}</a></h3>
                  <p>{{ post.excerpt }}</p>
                  <div class="card__foot">
                    <span class="date">{{ post.date }}</span>
                    <a class="read" [routerLink]="['/blog', post.slug]">Ler artigo <app-icon name="arrow" [size]="14" /></a>
                  </div>
                </div>
              </article>
            }
          </div>
        } @else {
          <div class="empty">
            <h3>Nenhum artigo encontrado</h3>
            <p>Tente outro termo ou volte para visualizar todos os conteúdos técnicos.</p>
            <button type="button" class="btn btn--primary btn--sm" (click)="clearFilters()">Ver todos os artigos</button>
          </div>
        }
      </div>
    </section>`,
  styles: `
    .blog { background: var(--c-light); padding: 48px 0 88px; }
    .featured { display: grid; grid-template-columns: 1.15fr 1fr; background: var(--c-ink); color: #fff; border-radius: 8px; overflow: hidden; margin-bottom: 36px; }
    .featured__img { display: block; min-height: 300px; overflow: hidden; img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s; }
      &:hover img { transform: scale(1.03); } }
    .featured__body { padding: 34px; display: flex; flex-direction: column; justify-content: center; gap: 14px;
      h2 { font-family: var(--font-display); font-size: clamp(1.2rem, 2.2vw, 1.55rem); line-height: 1.25; a:hover { color: var(--c-accent); } }
      p { font-size: .9rem; color: rgba(255,255,255,.8); line-height: 1.6; } }
    .featured__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 8px; }
    .author { font-size: .8rem; color: rgba(255,255,255,.72); }
    .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .tag { font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 4px 8px; border-radius: 3px; background: var(--c-light); color: var(--c-ink);
      &--accent { background: var(--c-accent); color: #151515; } }
    .featured .tag:not(.tag--accent) { background: rgba(255,255,255,.12); color: #fff; }
    .date { font-size: .76rem; color: var(--c-muted); }
    .featured .date { color: rgba(255,255,255,.68); }
    .toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 28px; }
    .pills { display: flex; flex-wrap: wrap; gap: 8px;
      button { padding: 8px 14px; border: 1px solid #d5dce3; border-radius: 999px; background: #fff; color: var(--c-text); font-size: .8rem; font-weight: 600;
        &:hover { border-color: var(--c-ink); } &.active { background: var(--c-ink); border-color: var(--c-ink); color: var(--c-accent); } } }
    .search { display: flex; align-items: center; gap: 8px; padding: 0 12px; background: #fff; border: 1px solid #d5dce3; border-radius: 4px; color: var(--c-muted); min-width: 240px;
      input { border: 0; background: transparent; padding: 9px 0; font: inherit; font-size: .84rem; color: var(--c-text); width: 100%; outline: none; } }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 22px; }
    .card { background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; transition: transform .2s, box-shadow .2s;
      &:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(11,17,24,.08); } }
    .card__media { display: grid; place-items: center; aspect-ratio: 16 / 10; background: var(--c-ink); overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; }
      &--contain { background: #fff; padding: 12px; border-bottom: 1px solid #edf0f3; img { object-fit: contain; } } }
    .card__body { padding: 20px; display: flex; flex-direction: column; flex: 1; gap: 10px;
      h3 { font-size: 1rem; line-height: 1.35; color: var(--c-ink); a:hover { color: #b58600; } }
      p { font-size: .84rem; color: var(--c-muted); line-height: 1.55; } }
    .card__foot { margin-top: auto; padding-top: 12px; border-top: 1px solid #edf0f3; display: flex; align-items: center; justify-content: space-between; }
    .read { display: inline-flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: var(--c-ink); }
    .empty { background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; padding: 48px 24px; text-align: center;
      p { color: var(--c-muted); margin: 8px 0 20px; font-size: .9rem; } }
    @media (max-width: 900px) { .featured { grid-template-columns: 1fr; } .search { width: 100%; } }`,
})
export class BlogPage {
  protected readonly categories = BLOG_CATEGORIES;
  protected readonly featuredPost = BLOG_POSTS.find((p) => p.featured);
  protected readonly selectedCategory = signal<BlogCategory | null>(null);
  protected readonly query = signal('');

  protected readonly hasFilters = computed(() => this.selectedCategory() !== null || this.query().trim().length > 0);

  protected readonly filteredPosts = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.selectedCategory();
    return BLOG_POSTS.filter((p) => {
      if (!this.hasFilters() && p.featured) return false;
      if (cat && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  });

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected clearFilters(): void {
    this.query.set('');
    this.selectedCategory.set(null);
  }
}
