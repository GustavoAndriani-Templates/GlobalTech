import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

interface CaseStudy {
  segment: string;
  title: string;
  client: string;
  location: string;
  image: string;
  imageMode?: 'cover' | 'contain';
  challenge: string;
  result: string;
  metric: string;
  machineSlug: string;
  machineCode: string;
}

@Component({
  selector: 'app-cases-page',
  imports: [RouterLink, PageHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Cases de Sucesso" title="Resultados reais em operação industrial" />

    <section class="cases">
      <div class="container">
        <div class="intro">
          <div>
            <p class="eyebrow">PROJETOS ENTREGUES</p>
            <h2 class="title">Linhas em operação em todo o <span class="accent">Brasil</span></h2>
          </div>
          <p class="intro__copy">
            Conheça projetos reais de modernização, ampliação de capacidade produtiva e automação implantados pela engenharia da GlobalTech.
          </p>
        </div>

        <div class="grid">
          @for (c of cases; track c.title) {
            <article class="card">
              <div class="card__media" [class.card__media--contain]="c.imageMode === 'contain'">
                <span class="metric">{{ c.metric }}</span>
                <img [src]="c.image" [alt]="c.title" loading="lazy" width="640" height="400">
              </div>
              <div class="card__body">
                <div class="meta">
                  <span class="tag">{{ c.segment }}</span>
                  <span class="loc">{{ c.location }}</span>
                </div>
                <h3>{{ c.title }}</h3>
                <p class="client">{{ c.client }}</p>
                <p><strong>Desafio:</strong> {{ c.challenge }}</p>
                <p><strong>Resultado:</strong> {{ c.result }}</p>
                <div class="foot">
                  <a class="link" [routerLink]="['/maquinas', c.machineSlug]">
                    Equipamento: {{ c.machineCode }} <app-icon name="arrow" [size]="14" />
                  </a>
                </div>
              </div>
            </article>
          }
        </div>

        <div class="banner">
          <img src="images/brand/logistica.jpg" alt="Entrega e implantação GlobalTech" loading="lazy" width="1280" height="720">
          <div class="banner__copy">
            <p class="eyebrow">PRÓXIMO CASE DE SUCESSO</p>
            <h2 class="title">Quer alcançar resultados semelhantes na sua planta?</h2>
            <p>Nossa equipe avalia sua operação atual e projeta a linha ideal com previsibilidade de prazo e retorno.</p>
            <a class="btn btn--primary" routerLink="/contato" [queryParams]="{ maquina: 'Estudo de Caso Industrial' }">
              Solicitar diagnóstico técnico <app-icon name="arrow" [size]="16" />
            </a>
          </div>
        </div>
      </div>
    </section>`,
  styles: `
    .cases { background: var(--c-light); padding: 56px 0 88px; }
    .intro { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 36px; }
    .intro__copy { max-width: 48ch; font-size: .92rem; color: var(--c-muted); line-height: 1.6; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-bottom: 48px; }
    .card { background: #fff; border: 1px solid #e4e9ee; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; }
    .card__media { position: relative; aspect-ratio: 16 / 10; background: var(--c-ink); display: grid; place-items: center; overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; }
      &--contain { background: #fff; border-bottom: 1px solid #edf0f3; padding: 14px; img { object-fit: contain; } } }
    .metric { position: absolute; top: 12px; left: 12px; z-index: 1; background: var(--c-accent); color: #151515; font-family: var(--font-display); font-size: .74rem; font-weight: 800; padding: 5px 10px; border-radius: 3px; }
    .card__body { padding: 22px; display: flex; flex-direction: column; flex: 1; gap: 10px;
      h3 { font-size: 1.05rem; color: var(--c-ink); line-height: 1.35; }
      p { font-size: .85rem; color: var(--c-muted); line-height: 1.55; strong { color: var(--c-ink); } } }
    .meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .tag { font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; background: var(--c-light); color: var(--c-ink); padding: 4px 8px; border-radius: 3px; }
    .loc { font-size: .76rem; color: var(--c-muted); }
    .client { font-size: .8rem !important; font-weight: 600; color: #31404e !important; }
    .foot { margin-top: auto; padding-top: 14px; border-top: 1px solid #edf0f3; }
    .link { display: inline-flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: var(--c-ink); &:hover { color: #b58600; } }
    .banner { position: relative; border-radius: 8px; overflow: hidden; background: var(--c-ink); color: #fff; min-height: 280px; display: flex; align-items: center;
      img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .48; }
      &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, var(--c-ink) 28%, rgba(11,17,24,.65) 68%, rgba(11,17,24,.35) 100%); } }
    .banner__copy { position: relative; z-index: 1; padding: 38px; max-width: 58ch; display: grid; gap: 12px; justify-items: start;
      h2 { font-size: clamp(1.3rem, 2.5vw, 1.75rem); } p:not(.eyebrow) { color: rgba(255,255,255,.82); font-size: .9rem; margin-bottom: 6px; } }`,
})
export class CasesPage {
  protected readonly cases: readonly CaseStudy[] = [
    {
      segment: 'Construção Civil',
      title: 'Ampliação de capacidade em perfis estruturais galvanizados',
      client: 'Metalúrgica Sulamericana · Marcos Silva (Diretor Industrial)',
      location: 'Joinville · SC',
      image: 'images/home/steel.jpg',
      imageMode: 'cover',
      metric: '+65% de produtividade',
      challenge: 'Gargalo no abastecimento de perfis U e C para obras de galpões e steel frame com alta exigência dimensional.',
      result: 'Implantação da perfiladeira GT-PF300 em 18 estações, reduzindo refugos a menos de 0,4% e elevando o ritmo para 28 m/min.',
      machineSlug: 'gt-pf300',
      machineCode: 'GT-PF300',
    },
    {
      segment: 'Tubos Industriais',
      title: 'Operação contínua sem paradas de troca de bobina',
      client: 'Tubos & Perfis Centro-Oeste',
      location: 'Goiânia · GO',
      image: 'images/machines/02_desbobinador_duplo_hidraulico.jpg',
      imageMode: 'contain',
      metric: '-70% tempo de setup',
      challenge: 'Paradas frequentes de 25 minutos a cada troca manual de bobina na linha de tubos soldados.',
      result: 'Integração do desbobinador duplo hidráulico GT-DB150 e corte sincronizado GT-SC100 com retorno de investimento em 9 meses.',
      machineSlug: 'gt-db150',
      machineCode: 'GT-DB150',
    },
    {
      segment: 'Energia Solar',
      title: 'Linha dedicada para trilhos e estruturas fotovoltaicas',
      client: 'SolarTech Estruturas Metálicas',
      location: 'Campinas · SP',
      image: 'images/home/hero.jpg',
      imageMode: 'cover',
      metric: '±0,5 mm de precisão',
      challenge: 'Necessidade de corte limpo em alta velocidade e troca ágil entre três bitolas de trilhos estruturais.',
      result: 'Comissionamento completo com treinamento operacional na planta e entrega técnica dentro do cronograma contratado.',
      machineSlug: 'gt-lp500',
      machineCode: 'GT-LP500',
    },
  ];
}
