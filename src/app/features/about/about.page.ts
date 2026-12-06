import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

interface TimelineMilestone {
  year: string;
  label: string;
  highlight?: boolean;
}

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <img class="hero__bg" src="images/home/worker.jpg" alt="Engenharia e parceria GlobalTech" width="1200" height="900" fetchpriority="high">
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="eyebrow">SOBRE NÓS</p>
          <h1 class="title">Muito mais que máquinas. <span class="accent">Parceria para o seu crescimento.</span></h1>
          <p class="lead">
            A GlobalTech é especializada no desenvolvimento, importação e fornecimento de máquinas e linhas industriais que aumentam a produtividade, a precisão e a competitividade dos nossos clientes em todo o Brasil.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" routerLink="/maquinas">Conheça nossas máquinas <app-icon name="arrow" [size]="16" /></a>
            <a class="btn btn--outline" routerLink="/contato">Falar com um consultor</a>
          </div>
        </div>
        <aside class="hero__stats" aria-label="Destaques da GlobalTech">
          <ul>
            @for (h of heroHighlights; track h.title) {
              <li>
                <span class="hi-icon"><app-icon [name]="h.icon" [size]="22" /></span>
                <div><strong>{{ h.title }}</strong><span>{{ h.sub }}</span></div>
              </li>
            }
          </ul>
          <p class="tagline">Tecnologia, pessoas e propósito em movimento.</p>
        </aside>
      </div>
    </section>

    <section class="essence">
      <div class="container essence__grid">
        <div class="essence__story">
          <p class="eyebrow">NOSSA ESSÊNCIA</p>
          <h2 class="title">Propósito em transformar a indústria</h2>
          <p>
            Acreditamos no poder da engenharia aplicada para construir uma indústria mais eficiente, precisa e sustentável. Atuamos todos os dias para conectar empresas brasileiras às melhores tecnologias de conformação e corte do mundo.
          </p>
          <p class="tagline essence__tag">Transformar hoje. Construir o amanhã.</p>
        </div>

        <figure class="essence__media">
          <img src="images/home/steel.jpg" alt="Precisão mecânica em eixos e rolos conformadores" loading="lazy" width="1200" height="900">
          <figcaption>Precisão que impulsiona o seu futuro.</figcaption>
        </figure>

        <div class="essence__mvv">
          <div class="mvv">
            <h3><app-icon name="target" [size]="20" /> Visão</h3>
            <p>Ser referência em soluções industriais na América Latina, reconhecida pela inovação, qualidade técnica e parceria duradoura com nossos clientes.</p>
          </div>
          <div class="mvv">
            <h3><app-icon name="gear" [size]="20" /> Missão</h3>
            <p>Desenvolver e fornecer máquinas e linhas industriais de alto desempenho que gerem produtividade, confiabilidade e crescimento sustentável.</p>
          </div>
          <div class="mvv">
            <h3><app-icon name="shield" [size]="20" /> Valores</h3>
            <ul>
              @for (v of values; track v) { <li>{{ v }}</li> }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="numbers">
      <img class="numbers__bg" src="images/brand/sede.jpg" alt="Sede e showroom GlobalTech" loading="lazy" width="1280" height="720">
      <div class="container numbers__inner">
        <p class="eyebrow">NÚMEROS QUE CONSTROEM CONFIANÇA</p>
        <h2 class="title">Resultados que falam por nós</h2>
        <ul class="numbers__grid">
          @for (n of numbers; track n.label) {
            <li><strong>{{ n.value }}</strong><span>{{ n.label }}</span></li>
          }
        </ul>
      </div>
    </section>

    <section class="timeline">
      <div class="container">
        <p class="eyebrow">NOSSA TRAJETÓRIA</p>
        <h2 class="title">Uma história em constante evolução</h2>
        <ol class="track">
          @for (m of milestones; track m.year) {
            <li [class.future]="m.highlight">
              <span class="dot" aria-hidden="true"></span>
              <strong>{{ m.year }}</strong>
              <p>{{ m.label }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="team">
      <div class="container team__grid">
        <figure class="team__media">
          <img src="images/brand/equipe.jpg" alt="Engenheiros GlobalTech inspecionando rolos conformadores" loading="lazy" width="1280" height="720">
        </figure>
        <div>
          <p class="eyebrow">PESSOAS QUE FAZEM A DIFERENÇA</p>
          <h2 class="title">Nossa equipe, nossa força</h2>
          <p class="team__desc">
            Contamos com engenheiros, técnicos de campo e consultores especializados que acompanham cada projeto da especificação à operação plena em fábrica.
          </p>
          <a class="btn btn--primary" routerLink="/contato">Falar com nossa equipe <app-icon name="arrow" [size]="16" /></a>
        </div>
        <ul class="team__list">
          @for (item of teamStrengths; track item.label) {
            <li><app-icon [name]="item.icon" [size]="22" /><span>{{ item.label }}</span></li>
          }
        </ul>
      </div>
    </section>

    <section class="reach">
      <img class="reach__map" src="images/home/map.jpg" alt="Atuação nacional e parcerias internacionais" loading="lazy" width="1280" height="720">
      <div class="container reach__inner">
        <div>
          <p class="eyebrow">PRESENÇA NACIONAL E GLOBAL</p>
          <h2 class="title">Atendemos todo o Brasil e novos horizontes</h2>
          <p>Nossas máquinas estão presentes em indústrias de todas as regiões do país, conectadas aos principais polos fabricantes mundiais.</p>
          <a class="btn btn--primary" routerLink="/contato">Solicitar atendimento consultivo <app-icon name="arrow" [size]="16" /></a>
        </div>
        <figure class="reach__truck">
          <img src="images/brand/logistica.jpg" alt="Logística de entrega de máquinas industriais em todo o Brasil" loading="lazy" width="1280" height="720">
          <figcaption class="tagline">Do Brasil para o mundo, com entrega segura.</figcaption>
        </figure>
      </div>
    </section>`,
  styles: `
    .hero { position: relative; background: var(--c-ink); color: #fff; padding: calc(var(--nav-h) + 56px) 0 64px; overflow: hidden; }
    .hero__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; opacity: .52; }
    .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, var(--c-ink) 26%, rgba(11,17,24,.76) 62%, rgba(11,17,24,.88) 100%); }
    .hero__grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.35fr .85fr; gap: 40px; align-items: center; }
    .hero__copy h1 { font-size: clamp(1.9rem, 4.2vw, 3rem); margin-bottom: 18px; }
    .lead { font-size: .98rem; color: rgba(255,255,255,.84); max-width: 56ch; margin-bottom: 28px; line-height: 1.65; }
    .hero__actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .hero__stats { background: rgba(16,27,38,.82); border: 1px solid var(--c-line); border-radius: 8px; padding: 26px; display: grid; gap: 22px; backdrop-filter: blur(6px);
      ul { display: grid; gap: 16px; }
      li { display: flex; align-items: center; gap: 14px; strong { display: block; font-family: var(--font-display); font-size: .92rem; color: var(--c-accent); } span { font-size: .76rem; color: rgba(255,255,255,.8); text-transform: uppercase; letter-spacing: .04em; } } }
    .hi-icon { width: 40px; height: 40px; border-radius: 6px; background: rgba(246,184,0,.14); color: var(--c-accent); display: grid; place-items: center; flex: none; }
    .essence { background: #fff; padding: 76px 0; }
    .essence__grid { display: grid; grid-template-columns: 1fr 1fr 1.1fr; gap: 32px; align-items: stretch; }
    .essence__story { display: flex; flex-direction: column; justify-content: center; gap: 16px; p:not(.eyebrow):not(.tagline) { font-size: .9rem; color: var(--c-muted); line-height: 1.65; } }
    .essence__tag { margin-top: 8px; color: var(--c-ink); }
    .essence__media { position: relative; margin: 0; border-radius: 8px; overflow: hidden; min-height: 360px; background: var(--c-ink);
      img { width: 100%; height: 100%; object-fit: cover; }
      figcaption { position: absolute; inset: auto 0 0; padding: 22px; background: linear-gradient(transparent, rgba(11,17,24,.92)); color: #fff; font-family: var(--font-display); font-size: .92rem; text-transform: uppercase; } }
    .essence__mvv { display: grid; gap: 18px; align-content: center; }
    .mvv { background: var(--c-light); border: 1px solid #e6eaee; border-radius: 6px; padding: 18px 20px;
      h3 { display: flex; align-items: center; gap: 8px; font-family: var(--font-display); font-size: .88rem; text-transform: uppercase; color: var(--c-ink); margin-bottom: 8px; app-icon { color: #c49000; } }
      p { font-size: .83rem; color: var(--c-muted); line-height: 1.55; }
      ul { display: grid; gap: 5px; font-size: .82rem; color: var(--c-muted); li { display: flex; gap: 8px; &::before { content: '•'; color: var(--c-accent); font-weight: 700; } } } }
    .numbers { position: relative; background: var(--c-ink); color: #fff; padding: 72px 0; overflow: hidden; }
    .numbers__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .34; }
    .numbers::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(11,17,24,.94) 15%, rgba(11,17,24,.74) 65%, rgba(11,17,24,.88) 100%); }
    .numbers__inner { position: relative; z-index: 1; }
    .numbers__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 18px; margin-top: 28px;
      li { background: rgba(16,27,38,.82); border: 1px solid var(--c-line); border-radius: 6px; padding: 22px 20px; backdrop-filter: blur(4px);
        strong { display: block; font-family: var(--font-display); font-size: 1.65rem; color: var(--c-accent); margin-bottom: 4px; }
        span { font-size: .82rem; color: rgba(255,255,255,.85); } } }
    .timeline { background: var(--c-light); padding: 72px 0; }
    .track { list-style: none; margin: 36px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 18px;
      li { position: relative; background: #fff; border: 1px solid #e4e9ee; border-radius: 6px; padding: 20px 16px; display: grid; gap: 8px; align-content: start;
        strong { font-family: var(--font-display); font-size: .95rem; color: var(--c-ink); }
        p { font-size: .8rem; color: var(--c-muted); line-height: 1.45; }
        &.future { background: var(--c-ink); color: #fff; border-color: var(--c-ink); strong { color: var(--c-accent); } p { color: rgba(255,255,255,.82); } .dot { background: var(--c-accent); box-shadow: 0 0 0 4px rgba(246,184,0,.25); } } } }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--c-ink); }
    .team { background: var(--c-ink-2); color: #fff; padding: 68px 0; }
    .team__grid { display: grid; grid-template-columns: 1.1fr 1fr .95fr; gap: 28px; align-items: center; }
    .team__media { margin: 0; border-radius: 8px; overflow: hidden; aspect-ratio: 16 / 10; border: 1px solid var(--c-line);
      img { width: 100%; height: 100%; object-fit: cover; } }
    .team__desc { color: rgba(255,255,255,.8); font-size: .92rem; margin: 16px 0 26px; max-width: 52ch; line-height: 1.65; }
    .team__list { display: grid; gap: 10px;
      li { display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: rgba(255,255,255,.04); border: 1px solid var(--c-line); border-radius: 6px; font-size: .84rem; app-icon { color: var(--c-accent); } } }
    .reach { position: relative; background: var(--c-ink); color: #fff; padding: 68px 0; overflow: hidden; }
    .reach__map { position: absolute; left: 32%; top: 50%; transform: translateY(-50%); width: 42%; height: 92%; object-fit: contain; mix-blend-mode: screen; opacity: .55; pointer-events: none; }
    .reach__inner { position: relative; z-index: 1; display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; gap: 36px;
      p:not(.eyebrow):not(.tagline) { color: rgba(255,255,255,.8); font-size: .92rem; max-width: 48ch; margin: 14px 0 24px; } }
    .reach__truck { position: relative; margin: 0; border-radius: 8px; overflow: hidden; aspect-ratio: 16 / 10; border: 1px solid var(--c-line);
      img { width: 100%; height: 100%; object-fit: cover; }
      figcaption { position: absolute; inset: auto 16px 16px; color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,.85); } }
    @media (max-width: 960px) { .hero__grid, .essence__grid, .team__grid, .reach__inner { grid-template-columns: 1fr; } .reach__map { display: none; } }`,
})
export class AboutPage {
  protected readonly heroHighlights: readonly { icon: IconName; title: string; sub: string }[] = [
    { icon: 'gear', title: '+10 anos', sub: 'De experiência industrial' },
    { icon: 'truck', title: '+500', sub: 'Máquinas entregues' },
    { icon: 'globe', title: 'Todo o Brasil', sub: 'Atendimento nacional' },
    { icon: 'chart', title: 'Multi-segmentos', sub: 'Soluções sob medida' },
  ];

  protected readonly values: readonly string[] = [
    'Compromisso com o resultado do cliente',
    'Inovação técnica com propósito prático',
    'Qualidade e precisão em cada detalhe',
    'Ética, clareza e transparência comercial',
    'Pessoas especializadas que fazem a diferença',
  ];

  protected readonly numbers: readonly { value: string; label: string }[] = [
    { value: '+10', label: 'anos de experiência no setor' },
    { value: '+500', label: 'máquinas entregues' },
    { value: '+30', label: 'parceiros internacionais' },
    { value: '+1.000', label: 'clientes e projetos atendidos' },
    { value: '100%', label: 'foco na satisfação do cliente' },
  ];

  protected readonly milestones: readonly TimelineMilestone[] = [
    { year: '2014', label: 'Fundação da GlobalTech com foco em máquinas industriais importadas.' },
    { year: '2016', label: 'Primeiras perfiladeiras e linhas contínuas instaladas no Brasil.' },
    { year: '2018', label: 'Expansão da operação para múltiplos segmentos metalmecânicos.' },
    { year: '2020', label: 'Ampliação do portfólio com automação CLP + IHM e serras voadoras.' },
    { year: '2022', label: 'Consolidação de +30 parcerias estratégicas com fabricantes globais.' },
    { year: '2024', label: 'Marca de +500 máquinas entregues e estrutura reforçada de pós-venda.' },
    { year: 'O Futuro', label: 'Mais automação, produtividade e projetos sob medida para sua indústria.', highlight: true },
  ];

  protected readonly teamStrengths: readonly { icon: IconName; label: string }[] = [
    { icon: 'gear', label: 'Engenharia especializada em conformação e corte' },
    { icon: 'headset', label: 'Suporte técnico dedicado em território nacional' },
    { icon: 'tools', label: 'Treinamento prático e capacitação de operadores' },
    { icon: 'file', label: 'Atendimento consultivo do estudo à proposta final' },
    { icon: 'shield', label: 'Pós-venda de excelência com reposição garantida' },
  ];
}
