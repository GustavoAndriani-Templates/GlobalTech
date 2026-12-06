import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { PageHeaderComponent } from '@shared/ui/page-header/page-header.component';

interface FlowStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  machineSlug: string;
  machineCode: string;
}

interface ServicePillar {
  icon: IconName;
  title: string;
  description: string;
  points: readonly string[];
}

interface IndustrySegment {
  title: string;
  description: string;
  profiles: string;
}

@Component({
  selector: 'app-solutions-page',
  imports: [RouterLink, PageHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header eyebrow="Soluções Industriais" title="Soluções completas para cada etapa da produção" />

    <section class="intro">
      <div class="container intro__grid">
        <div>
          <p class="eyebrow">ENGENHARIA APLICADA</p>
          <h2 class="title">Da bobina de aço ao perfil acabado com <span class="accent">eficiência contínua</span></h2>
          <p class="lead">
            Mais do que fornecer máquinas isoladas, desenhamos linhas integradas que equilibram velocidade, precisão dimensional e baixo custo operacional — da consultoria inicial ao pós-venda na sua fábrica.
          </p>
        </div>
        <div class="intro__actions">
          <a class="btn btn--primary" routerLink="/contato" [queryParams]="{ maquina: 'Projeto Sob Medida' }">
            Solicitar estudo técnico <app-icon name="arrow" [size]="16" />
          </a>
          <a class="btn btn--dark" routerLink="/maquinas">Explorar catálogo</a>
        </div>
      </div>
    </section>

    <section class="flow">
      <div class="container">
        <p class="eyebrow">FLUXO INTEGRADO</p>
        <h2 class="title">Equipamentos que trabalham em sincronia</h2>
        <div class="flow__grid">
          @for (s of stages; track s.step) {
            <article class="stage">
              <div class="stage__img">
                <span class="step">{{ s.step }}</span>
                <img [src]="s.image" [alt]="s.title" loading="lazy" width="480" height="360">
              </div>
              <div class="stage__body">
                <span class="sub">{{ s.subtitle }}</span>
                <h3>{{ s.title }}</h3>
                <p>{{ s.description }}</p>
                <a class="stage__link" [routerLink]="['/maquinas', s.machineSlug]">
                  Ver {{ s.machineCode }} <app-icon name="arrow" [size]="14" />
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="services">
      <div class="container">
        <div class="sec-head">
          <div>
            <p class="eyebrow">ACOMPANHAMENTO PONTA A PONTA</p>
            <h2 class="title">Como entregamos seu <span class="accent">projeto</span></h2>
          </div>
          <p class="tagline">Consultoria, importação, entrega técnica e suporte no Brasil inteiro.</p>
        </div>
        <div class="services__grid">
          @for (p of pillars; track p.title) {
            <article class="pillar">
              <div class="pillar__icon"><app-icon [name]="p.icon" [size]="28" /></div>
              <h3>{{ p.title }}</h3>
              <p>{{ p.description }}</p>
              <ul>
                @for (pt of p.points; track pt) { <li>{{ pt }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="segments">
      <div class="container">
        <p class="eyebrow">SETORES ATENDIDOS</p>
        <h2 class="title">Aplicações em toda a cadeia metalmecânica</h2>
        <div class="segments__grid">
          @for (seg of segments; track seg.title) {
            <article class="seg">
              <h3>{{ seg.title }}</h3>
              <p>{{ seg.description }}</p>
              <span class="seg__tag">{{ seg.profiles }}</span>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="cta">
      <div class="container cta__inner">
        <div>
          <p class="eyebrow">PROJETOS SOB MEDIDA</p>
          <h2 class="title">Tem um perfil especial ou meta de produção específica?</h2>
          <p>Envie o desenho do perfil ou sua demanda mensal e nossa engenharia prepara uma proposta técnica completa.</p>
        </div>
        <a class="btn btn--primary" routerLink="/contato" [queryParams]="{ maquina: 'Consultoria de Solução Industrial' }">
          Falar com a engenharia <app-icon name="arrow" [size]="16" />
        </a>
      </div>
    </section>`,
  styles: `
    .intro { padding: 64px 0; background: #fff; border-bottom: 1px solid #e7ecf0; }
    .intro__grid { display: grid; grid-template-columns: 1.5fr auto; gap: 36px; align-items: end; }
    .lead { color: var(--c-muted); font-size: .96rem; max-width: 64ch; margin-top: 16px; line-height: 1.65; }
    .intro__actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .flow { background: var(--c-light); padding: 68px 0; }
    .flow__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(255px, 1fr)); gap: 22px; margin-top: 32px; }
    .stage { background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; }
    .stage__img { position: relative; aspect-ratio: 4 / 3; background: #fff; padding: 14px; border-bottom: 1px solid #edf0f3; display: grid; place-items: center;
      img { width: 100%; height: 100%; object-fit: contain; } }
    .step { position: absolute; top: 10px; left: 10px; font-family: var(--font-display); font-size: .75rem; font-weight: 800; background: var(--c-ink); color: var(--c-accent); padding: 4px 8px; border-radius: 3px; }
    .stage__body { padding: 18px; display: flex; flex-direction: column; flex: 1; }
    .sub { font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--c-muted); margin-bottom: 6px; }
    .stage__body h3 { font-size: 1rem; margin-bottom: 8px; color: var(--c-ink); }
    .stage__body p { font-size: .84rem; color: var(--c-muted); margin-bottom: 16px; line-height: 1.55; }
    .stage__link { margin-top: auto; display: inline-flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: var(--c-ink);
      &:hover { color: #b58600; } }
    .services { background: var(--c-ink); color: #fff; padding: 72px 0; }
    .sec-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 36px; .tagline { max-width: 260px; } }
    .services__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px; }
    .pillar { background: var(--c-ink-2); border: 1px solid var(--c-line); border-radius: 6px; padding: 26px; display: grid; gap: 12px; align-content: start;
      h3 { font-size: 1rem; } p { font-size: .85rem; color: rgba(255,255,255,.76); line-height: 1.55; }
      ul { display: grid; gap: 6px; margin-top: 4px; padding-top: 12px; border-top: 1px solid var(--c-line); font-size: .8rem; color: rgba(255,255,255,.86);
        li { display: flex; gap: 8px; align-items: baseline; &::before { content: '•'; color: var(--c-accent); font-weight: 700; } } } }
    .pillar__icon { width: 46px; height: 46px; border-radius: 6px; background: rgba(246,184,0,.14); color: var(--c-accent); display: grid; place-items: center; }
    .segments { background: #fff; padding: 72px 0; }
    .segments__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 20px; margin-top: 32px; }
    .seg { background: var(--c-light); border: 1px solid #e4e9ee; border-radius: 6px; padding: 22px; display: flex; flex-direction: column; gap: 8px;
      h3 { font-size: .98rem; color: var(--c-ink); } p { font-size: .84rem; color: var(--c-muted); line-height: 1.5; } }
    .seg__tag { margin-top: auto; padding-top: 8px; font-size: .74rem; font-weight: 600; color: #31404e; }
    .cta { background: var(--c-ink-2); color: #fff; padding: 56px 0; }
    .cta__inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px;
      h2 { font-size: clamp(1.3rem, 2.6vw, 1.8rem); margin-bottom: 8px; } p:not(.eyebrow) { color: rgba(255,255,255,.78); font-size: .9rem; max-width: 56ch; } }
    @media (max-width: 900px) { .intro__grid { grid-template-columns: 1fr; } }`,
})
export class SolutionsPage {
  protected readonly stages: readonly FlowStage[] = [
    {
      step: '01',
      subtitle: 'Alimentação',
      title: 'Desbobinamento contínuo',
      description: 'Mandris hidráulicos duplos giratórios que permitem carregar a próxima bobina sem parar a produção.',
      image: 'images/machines/02_desbobinador_duplo_hidraulico.jpg',
      machineSlug: 'gt-db150',
      machineCode: 'GT-DB150',
    },
    {
      step: '02',
      subtitle: 'Conformação',
      title: 'Perfilação multiestação CNC',
      description: 'Castelos reforçados, eixos retificados e rolos Cr12MoV para máxima repetibilidade dimensional.',
      image: 'images/machines/01_perfiladeira_vista_diagonal.jpg',
      machineSlug: 'gt-pf300',
      machineCode: 'GT-PF300',
    },
    {
      step: '03',
      subtitle: 'Corte e Descarga',
      title: 'Corte sincronizado em linha',
      description: 'Serras voadoras CNC com painel IHM touch screen e mesas coletoras automatizadas.',
      image: 'images/machines/06_sistema_corte_serra_voadora.jpg',
      machineSlug: 'gt-sc100',
      machineCode: 'GT-SC100',
    },
    {
      step: '04',
      subtitle: 'Integração Total',
      title: 'Linhas completas chave na mão',
      description: 'Arquitetura integrada de conformação, solda, calibração e automação para alta escala industrial.',
      image: 'images/machines/04_linha_completa_perfiladeira.jpg',
      machineSlug: 'gt-lp500',
      machineCode: 'GT-LP500',
    },
  ];

  protected readonly pillars: readonly ServicePillar[] = [
    {
      icon: 'target',
      title: 'Consultoria & Dimensionamento',
      description: 'Analisamos seus desenhos de perfil, tipos de aço e metas de turno para especificar a linha exata.',
      points: ['Simulação de passes de conformação', 'Estudo de ROI e produtividade', 'Adequação à infraestrutura do galpão'],
    },
    {
      icon: 'tools',
      title: 'Projetos Sob Medida',
      description: 'Desenvolvimento de jogos de rolos especiais, furação em linha e automações exclusivas.',
      points: ['Perfis U, C, cartola, drywall e especiais', 'Sistemas de troca rápida de setup', 'Integração CLP + IHM personalizada'],
    },
    {
      icon: 'ship',
      title: 'Importação & Logística Segura',
      description: 'Cuidamos de toda a jornada internacional com inspeção técnica antes do embarque.',
      points: ['Testes em fábrica com relatório e vídeo', 'Gestão aduaneira e transporte nacional', 'Previsibilidade de custos e prazos'],
    },
    {
      icon: 'headset',
      title: 'Instalação & Pós-Venda',
      description: 'Suporte contínuo no Brasil para manter sua operação rodando com disponibilidade máxima.',
      points: ['Start-up assistido e treinamento operacional', 'Reposição ágil de rolos e componentes', 'Atendimento técnico consultivo'],
    },
  ];

  protected readonly segments: readonly IndustrySegment[] = [
    {
      title: 'Construção Civil & Steel Frame',
      description: 'Alta cadência para fabricação de guias, montantes, terças e perfis estruturais galvanizados.',
      profiles: 'Perfis U · Perfis C · Guias Drywall · Cartola',
    },
    {
      title: 'Galpões & Estruturas Metálicas',
      description: 'Equipamentos robustos para chapas mais espessas com alta rigidez e corte limpo sem rebarbas.',
      profiles: 'Terças enrijecidas · Vigas dobradas · Cantoneiras',
    },
    {
      title: 'Armazenagem & Logística',
      description: 'Conformação de alta precisão com furação sincronizada para montantes e longarinas.',
      profiles: 'Porta-paletes · Gôndolas · Racks industriais',
    },
    {
      title: 'Energia Solar Fotovoltaica',
      description: 'Linhas dedicadas para trilhos e estruturas de fixação de painéis solares com acabamento impecável.',
      profiles: 'Perfis C solares · Trilhos estruturais · Estacas',
    },
    {
      title: 'Tubos Industriais & Automotivo',
      description: 'Linhas contínuas de tubos redondos, quadrados e retangulares com controle dimensional rigoroso.',
      profiles: 'Tubos mecânicos · Metalon · Perfis fechados',
    },
    {
      title: 'Eletrocalhas & Projetos Especiais',
      description: 'Versatilidade para perfis customizados com rápida troca de ferramental e baixo desperdício.',
      profiles: 'Eletrocalhas · Perfilados · Perfis sob desenho',
    },
  ];
}
