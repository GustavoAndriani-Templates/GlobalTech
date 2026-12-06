import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG_POSTS, findBlogPostBySlug } from '@core/data/blog.data';
import { findMachineBySlug } from '@core/data/machines.data';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { MachineCardComponent } from '@shared/ui/machine-card/machine-card.component';

@Component({
  selector: 'app-blog-post-page',
  imports: [RouterLink, IconComponent, MachineCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (post(); as p) {
      <section class="head">
        <div class="container">
          <nav class="crumbs" aria-label="Navegação">
            <a routerLink="/">Início</a><span>/</span>
            <a routerLink="/blog">Blog</a><span>/</span>
            <strong>{{ p.category }}</strong>
          </nav>
          <span class="tag">{{ p.category }}</span>
          <h1 class="title">{{ p.title }}</h1>
          <p class="excerpt">{{ p.excerpt }}</p>
          <div class="byline">
            <strong>{{ p.author }}</strong> · {{ p.role }} · {{ p.date }} · {{ p.readTime }}
          </div>
        </div>
      </section>

      <section class="content">
        <div class="container layout">
          <article class="article">
            <div class="cover" [class.cover--contain]="p.imageMode === 'contain'">
              <img [src]="p.image" [alt]="p.title" width="960" height="560">
            </div>

            @for (sec of p.sections; track sec.heading) {
              <section class="block">
                <h2>{{ sec.heading }}</h2>
                @for (par of sec.paragraphs; track par) { <p>{{ par }}</p> }
                @if (sec.bullets?.length) {
                  <ul>
                    @for (b of sec.bullets; track b) { <li>{{ b }}</li> }
                  </ul>
                }
              </section>
            }

            <div class="back-row">
              <a class="btn btn--dark btn--sm" routerLink="/blog"><app-icon name="arrow-left" [size]="14" /> Voltar para o blog</a>
              <a class="btn btn--primary btn--sm" routerLink="/contato" [queryParams]="{ maquina: 'Consultoria técnica - ' + p.category }">
                Falar com um engenheiro <app-icon name="arrow" [size]="14" />
              </a>
            </div>
          </article>

          <aside class="aside">
            @if (relatedMachine(); as m) {
              <div class="aside__box">
                <p class="aside__label">Equipamento relacionado</p>
                <app-machine-card [machine]="m" [compact]="true" />
              </div>
            }

            <div class="aside__box">
              <p class="aside__label">Continue lendo</p>
              <ul class="more-list">
                @for (other of relatedPosts(); track other.slug) {
                  <li>
                    <a [routerLink]="['/blog', other.slug]">
                      <span>{{ other.category }}</span>
                      <strong>{{ other.title }}</strong>
                    </a>
                  </li>
                }
              </ul>
            </div>
          </aside>
        </div>
      </section>
    } @else {
      <section class="container missing">
        <p class="eyebrow">Blog</p>
        <h1 class="title">Artigo não encontrado</h1>
        <p>O conteúdo solicitado não está disponível ou foi movido.</p>
        <a class="btn btn--primary" routerLink="/blog">Voltar ao blog <app-icon name="arrow" [size]="16" /></a>
      </section>
    }`,
  styles: `
    .head { background: var(--c-ink); color: #fff; padding: calc(var(--nav-h) + 36px) 0 48px; }
    .crumbs { display: flex; flex-wrap: wrap; gap: 8px; font-size: .78rem; color: rgba(255,255,255,.65); margin-bottom: 18px;
      a:hover { color: var(--c-accent); } strong { color: #fff; } }
    .tag { display: inline-block; background: var(--c-accent); color: #151515; font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 4px 10px; border-radius: 3px; margin-bottom: 14px; }
    .head h1 { font-size: clamp(1.6rem, 3.6vw, 2.4rem); max-width: 28ch; margin-bottom: 14px; }
    .excerpt { font-size: 1rem; color: rgba(255,255,255,.8); max-width: 66ch; margin-bottom: 18px; line-height: 1.6; }
    .byline { font-size: .8rem; color: rgba(255,255,255,.68); strong { color: #fff; } }
    .content { background: var(--c-light); padding: 48px 0 88px; }
    .layout { display: grid; grid-template-columns: 1.65fr .85fr; gap: 36px; align-items: start; }
    .article { background: #fff; border: 1px solid #e4e9ee; border-radius: 8px; padding: 32px; display: grid; gap: 26px; }
    .cover { border-radius: 6px; overflow: hidden; aspect-ratio: 16 / 9; background: var(--c-ink); display: grid; place-items: center;
      img { width: 100%; height: 100%; object-fit: cover; }
      &--contain { background: #fff; border: 1px solid #edf0f3; padding: 16px; img { object-fit: contain; } } }
    .block { display: grid; gap: 12px;
      h2 { font-size: 1.18rem; color: var(--c-ink); }
      p { font-size: .95rem; color: #36414c; line-height: 1.72; }
      ul { display: grid; gap: 8px; margin-top: 4px; padding: 16px 18px; background: var(--c-light); border-left: 3px solid var(--c-accent); border-radius: 4px;
        li { font-size: .88rem; color: var(--c-ink); line-height: 1.5; } } }
    .back-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-top: 20px; border-top: 1px solid #edf0f3; }
    .aside { display: grid; gap: 24px; position: sticky; top: calc(var(--nav-h) + 20px); }
    .aside__box { background: #fff; border: 1px solid #e4e9ee; border-radius: 8px; padding: 20px; display: grid; gap: 14px; }
    .aside__label { font-family: var(--font-display); font-size: .78rem; text-transform: uppercase; letter-spacing: .04em; color: var(--c-ink); border-left: 3px solid var(--c-accent); padding-left: 8px; }
    .more-list { display: grid; gap: 12px;
      a { display: grid; gap: 4px; padding-bottom: 12px; border-bottom: 1px solid #edf0f3;
        span { font-size: .68rem; font-weight: 700; text-transform: uppercase; color: var(--c-muted); }
        strong { font-size: .85rem; line-height: 1.35; color: var(--c-ink); }
        &:hover strong { color: #b58600; } }
      li:last-child a { padding-bottom: 0; border-bottom: 0; } }
    .missing { padding: calc(var(--nav-h) + 72px) 0 96px; p:not(.eyebrow) { color: var(--c-muted); margin: 14px 0 24px; } }
    @media (max-width: 960px) { .layout { grid-template-columns: 1fr; } .article { padding: 22px; } .aside { position: static; } }`,
})
export class BlogPostPage {
  readonly slug = input.required<string>();
  protected readonly post = computed(() => findBlogPostBySlug(this.slug()));
  protected readonly relatedMachine = computed(() => {
    const machineSlug = this.post()?.relatedMachineSlug;
    return machineSlug ? findMachineBySlug(machineSlug) : undefined;
  });
  protected readonly relatedPosts = computed(() =>
    BLOG_POSTS.filter((p) => p.slug !== this.slug()).slice(0, 3),
  );
}
