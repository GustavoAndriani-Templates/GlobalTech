export type BlogCategory =
  | 'Engenharia'
  | 'Produtividade'
  | 'Automação'
  | 'Manutenção'
  | 'Mercado & Logística';

export interface BlogSection {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  role: string;
  image: string;
  imageMode?: 'cover' | 'contain';
  excerpt: string;
  featured?: boolean;
  relatedMachineSlug?: string;
  sections: readonly BlogSection[];
}

export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  'Engenharia',
  'Produtividade',
  'Automação',
  'Manutenção',
  'Mercado & Logística',
];

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'como-dimensionar-perfiladeira-industrial',
    title: 'Como dimensionar uma perfiladeira industrial para máxima produtividade',
    category: 'Engenharia',
    date: '18 Nov 2026',
    readTime: '6 min de leitura',
    author: 'Eng. Ricardo Mendes',
    role: 'Engenharia de Aplicação · GlobalTech',
    image: 'images/home/hero.jpg',
    imageMode: 'cover',
    excerpt:
      'Entenda os critérios técnicos essenciais — espessura de chapa, número de passes, potência de acionamento e tipo de corte — antes de investir em uma nova perfiladeira.',
    featured: true,
    relatedMachineSlug: 'gt-pf300',
    sections: [
      {
        heading: '1. Defina com clareza o mix de perfis e espessuras',
        paragraphs: [
          'O erro mais comum na aquisição de uma perfiladeira é subdimensionar a faixa de espessura ou tentar concentrar perfis geometricamente incompatíveis em um único conjunto de rolos sem planejamento modular.',
          'Antes de fechar a especificação, mapeie a largura desenvolvida da tira, o limite de escoamento do aço (galvanizado, carbono ou inox) e o volume mensal previsto para cada perfil.',
        ],
        bullets: [
          'Chapas acima de 2,0 mm exigem eixos de maior diâmetro e castelos com maior rigidez.',
          'Perfis com dobras fechadas demandam mais estações de conformação para evitar ondulações nas bordas.',
          'Projetos com trocas frequentes se beneficiam de conjuntos de rolos intercambiáveis ou ajuste rápido.',
        ],
      },
      {
        heading: '2. Número de estações e precisão dimensional',
        paragraphs: [
          'Cada estação (passe) aplica uma fração controlada da deformação plástica. Reduzir excessivamente o número de passes para baratear a máquina aumenta o retorno elástico (springback) e gera torção no perfil acabado.',
          'Em linhas profissionais como a GT-PF300, o cálculo progressivo em software de conformação garante distribuição uniforme de tensão ao longo de 12 a 18 estações.',
        ],
      },
      {
        heading: '3. Integração entre alimentação, conformação e corte',
        paragraphs: [
          'A velocidade nominal da perfiladeira só se converte em toneladas por turno quando desbobinador, acionamento principal e sistema de corte trabalham sincronizados via CLP.',
          'Avaliar o gargalo da linha como um todo — e não apenas a velocidade do motor principal — evita investimentos desequilibrados e maximiza o retorno sobre o capital.',
        ],
      },
    ],
  },
  {
    slug: 'desbobinador-duplo-hidraulico-troca-rapida',
    title: 'Desbobinador duplo hidráulico: como eliminar paradas na troca de bobina',
    category: 'Produtividade',
    date: '05 Nov 2026',
    readTime: '4 min de leitura',
    author: 'Carlos Eduardo Lima',
    role: 'Especialista em Linhas Contínuas',
    image: 'images/machines/02_desbobinador_duplo_hidraulico.jpg',
    imageMode: 'contain',
    excerpt:
      'Veja como o giro de 180° com mandril expansivo hidráulico reduz em até 70% o tempo improdutivo de abastecimento em linhas de tubos e perfis.',
    relatedMachineSlug: 'gt-db150',
    sections: [
      {
        heading: 'O custo oculto das paradas de abastecimento',
        paragraphs: [
          'Em fábricas que operam em dois ou três turnos, cada troca manual de bobina com ponte rolante pode consumir de 15 a 30 minutos de máquina parada. Ao longo do mês, isso representa dezenas de horas perdidas de produção.',
          'Com um desbobinador duplo hidráulico, o operador carrega e centraliza a próxima bobina no lado ocioso enquanto a linha continua rodando em velocidade plena.',
        ],
      },
      {
        heading: 'Segurança e controle de tensão da tira',
        paragraphs: [
          'Além do ganho de produtividade, a expansão hidráulica assegura fixação uniforme do diâmetro interno da bobina, eliminando deslizamentos e trancos na entrada da perfiladeira.',
        ],
        bullets: [
          'Giro de 180° com travamento mecânico e hidráulico de segurança.',
          'Sensor de laço integrado ao inversor de frequência para alimentação suave.',
          'Central hidráulica independente com manutenção simplificada.',
        ],
      },
    ],
  },
  {
    slug: 'serra-voadora-cnc-vs-corte-estacionario',
    title: 'Serra voadora CNC vs. corte estacionário: qual escolher para sua linha?',
    category: 'Automação',
    date: '24 Out 2026',
    readTime: '5 min de leitura',
    author: 'Eng. Fernanda Rocha',
    role: 'Automação Industrial · GlobalTech',
    image: 'images/machines/06_sistema_corte_serra_voadora.jpg',
    imageMode: 'contain',
    excerpt:
      'Compare produtividade, acabamento de corte e precisão de comprimento entre sistemas de corte em movimento e prensas de corte parado.',
    relatedMachineSlug: 'gt-sc100',
    sections: [
      {
        heading: 'Quando o corte em movimento faz diferença real',
        paragraphs: [
          'No corte estacionário, toda a perfiladeira precisa desacelerar e parar a cada peça cortada. Para peças curtas ou velocidades acima de 20 m/min, as acelerações constantes derrubam a eficiência e aumentam o desgaste mecânico.',
          'A serra voadora CNC sincroniza o avanço do carro de corte exatamente à velocidade instantânea da tira, realizando o corte sem interromper o fluxo produtivo.',
        ],
      },
      {
        heading: 'Precisão via encoder e operação em IHM Touch Screen',
        paragraphs: [
          'Com leitura direta por encoder industrial e receitas programáveis na IHM, o operador altera comprimentos e lotes em segundos, mantendo tolerâncias típicas de ± 0,5 mm a ± 1,0 mm.',
        ],
        bullets: [
          'Ideal para linhas contínuas de tubos soldados e perfis de alta cadência.',
          'Menor esforço térmico e mecânico nos motores e redutores da linha.',
          'Integração direta com mesas de saída e empilhamento automático.',
        ],
      },
    ],
  },
  {
    slug: 'rolos-conformadores-cr12mov-manutencao',
    title: 'Rolos conformadores em Cr12MoV: cuidados que triplicam a vida útil do ferramental',
    category: 'Manutenção',
    date: '11 Out 2026',
    readTime: '5 min de leitura',
    author: 'Marcos Antônio Souza',
    role: 'Coordenação de Pós-Venda e Assistência',
    image: 'images/machines/07_perfiladeira_rolos_dourados.jpg',
    imageMode: 'contain',
    excerpt:
      'Boas práticas de lubrificação, alinhamento de folgas e inspeção periódica para preservar o acabamento superficial e a geometria dos perfis.',
    relatedMachineSlug: 'gt-cf350',
    sections: [
      {
        heading: 'Por que o aço ferramenta e o tratamento superficial importam',
        paragraphs: [
          'Os rolos são o coração de qualquer perfiladeira ou conformadora. Aços ferramenta como o Cr12MoV temperado e retificado em CNC oferecem elevada resistência ao desgaste abrasivo causado pela carepa e pelo zinco da chapa galvanizada.',
          'Revestimentos de alta dureza reduzem o coeficiente de atrito, impedem o acúmulo de zinco nos canais e mantêm o acabamento espelhado mesmo em campanhas longas.',
        ],
      },
      {
        heading: 'Rotina preventiva recomendada pela equipe técnica',
        paragraphs: [
          'Pequenos desalinhamentos ou excesso de aperto nos fusos superiores aceleram o desgaste prematuro dos rolamentos e marcam a superfície do perfil.',
        ],
        bullets: [
          'Verifique a folga entre rolos superiores e inferiores sempre que trocar a espessura da bobina.',
          'Mantenha o fluido refrigerante filtrado e livre de limalhas no reservatório da base.',
          'Registre as posições dos indicadores numéricos de cada castelo para repetir o setup com exatidão.',
        ],
      },
    ],
  },
  {
    slug: 'guia-importacao-maquinas-industriais-brasil',
    title: 'Guia completo para importar máquinas industriais ao Brasil sem surpresas',
    category: 'Mercado & Logística',
    date: '29 Set 2026',
    readTime: '7 min de leitura',
    author: 'Equipe Comercial GlobalTech',
    role: 'Comércio Exterior e Projetos',
    image: 'images/home/map.jpg',
    imageMode: 'cover',
    excerpt:
      'Da validação técnica na fábrica de origem ao Ex-Tarifário, logística marítima e entrega técnica: como conduzir uma importação segura.',
    relatedMachineSlug: 'gt-lp500',
    sections: [
      {
        heading: 'Validação técnica antes do embarque',
        paragraphs: [
          'Importar maquinário industrial exige muito mais do que comparar cotações. A validação do projeto mecânico, dos componentes elétricos (CLP, inversores e motores com reposição local) e dos testes de aprovação com chapa real (FAT) garante que a máquina chegue pronta para operar.',
        ],
      },
      {
        heading: 'Planejamento tributário, NR-12 e logística integrada',
        paragraphs: [
          'Um acompanhamento consultivo abrange classificação fiscal correta (NCM), estudo de enquadramento em Ex-Tarifário quando aplicável, adequação às normas brasileiras de segurança e coordenação completa entre embarque marítimo, desembaraço e transporte rodoviário até o galpão.',
        ],
        bullets: [
          'Inspeção de fábrica e teste em vídeo antes da liberação do embarque.',
          'Previsibilidade total de prazos, custos portuários e cronograma de entrega.',
          'Instalação assistida e treinamento operacional diretamente na planta do cliente.',
        ],
      },
    ],
  },
  {
    slug: 'checklist-implantacao-linha-producao-galpao',
    title: 'Checklist de implantação: prepare seu galpão antes de receber sua linha',
    category: 'Produtividade',
    date: '14 Set 2026',
    readTime: '4 min de leitura',
    author: 'Eng. Ricardo Mendes',
    role: 'Engenharia de Aplicação · GlobalTech',
    image: 'images/home/worker.jpg',
    imageMode: 'cover',
    excerpt:
      'Piso industrial, carga elétrica, ar comprimido e movimentação de bobinas: organize os pré-requisitos para acelerar o start-up da sua nova máquina.',
    relatedMachineSlug: 'gt-pf450',
    sections: [
      {
        heading: 'Infraestrutura civil e utilidades',
        paragraphs: [
          'Uma linha bem preparada entra em produção em poucos dias após o descarregamento. Confirmar o nivelamento do piso, a capacidade de carga e o trajeto de acesso do caminhão e empilhadeira evita retrabalhos caros no dia da montagem.',
        ],
        bullets: [
          'Ponto de energia trifásico dimensionado com quadro de proteção exclusivo e aterramento.',
          'Linha de ar comprimido seco e filtrado para sistemas pneumáticos e corte.',
          'Espaço livre nas extremidades para carga de bobinas e retirada dos feixes prontos.',
        ],
      },
      {
        heading: 'Treinamento da equipe e estoque inicial de insumos',
        paragraphs: [
          'Garanta bobinas de teste na especificação de projeto e envolva operadores e manutentores desde o primeiro dia de comissionamento junto aos técnicos da GlobalTech.',
        ],
      },
    ],
  },
];

export function findBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
