export type MachineCategory =
  | 'Perfiladeiras'
  | 'Conformadoras'
  | 'Linhas de Produção'
  | 'Desbobinadores'
  | 'Sistemas de Corte';

export interface MachineGalleryItem {
  src: string;
  caption: string;
}

export interface MachineSpec {
  label: string;
  value: string;
}

export interface Machine {
  slug: string;
  code: string;
  name: string;
  category: MachineCategory;
  badge?: string;
  description: string;
  summary: string;
  image: string;
  gallery: readonly MachineGalleryItem[];
  highlights: readonly string[];
  specs: readonly MachineSpec[];
  applications: readonly string[];
}

export const MACHINE_CATEGORIES: readonly MachineCategory[] = [
  'Perfiladeiras',
  'Conformadoras',
  'Linhas de Produção',
  'Desbobinadores',
  'Sistemas de Corte',
];

export const MACHINES: readonly Machine[] = [
  {
    slug: 'gt-pf300',
    code: 'GT-PF300',
    name: 'Perfiladeira de Alta Precisão',
    category: 'Perfiladeiras',
    badge: 'Mais vendida',
    description: 'Produção contínua de perfis metálicos com estabilidade dimensional e acabamento superior.',
    summary:
      'Projetada para operações industriais contínuas, a GT-PF300 combina múltiplos cabeçotes de conformação, eixos retificados de alta rigidez e ajuste individual por volantes micrométricos para máxima precisão em cada perfil.',
    image: 'images/machines/01_perfiladeira_vista_diagonal.jpg',
    gallery: [
      { src: 'images/machines/01_perfiladeira_vista_diagonal.jpg', caption: 'Vista diagonal da linha de estações de conformação' },
      { src: 'images/machines/03_perfiladeira_detalhe_rolos_frontal.jpg', caption: 'Detalhe frontal do alinhamento de eixos e colunas guia' },
      { src: 'images/machines/05_perfiladeira_lateral_com_rolos.jpg', caption: 'Vista lateral com conjunto de rolos conformadores' },
    ],
    highlights: ['10 – 30 m/min', '12 – 18 estações', 'Ajuste micrométrico'],
    specs: [
      { label: 'Modelo', value: 'GT-PF300' },
      { label: 'Velocidade de produção', value: '10 – 30 m/min (ajustável)' },
      { label: 'Estações de conformação', value: '12 – 18 passes (conforme perfil)' },
      { label: 'Potência do motor principal', value: '11 kW – 15 kW' },
      { label: 'Material processado', value: 'Aço galvanizado, aço carbono e inox' },
      { label: 'Espessura da chapa', value: '0,4 – 3,0 mm' },
      { label: 'Automação', value: 'CLP industrial + IHM Touch Screen' },
    ],
    applications: ['Construção Civil', 'Galpões Industriais', 'Sistemas de Armazenagem', 'Estruturas Fotovoltaicas'],
  },
  {
    slug: 'gt-db150',
    code: 'GT-DB150',
    name: 'Desbobinador Duplo Hidráulico',
    category: 'Desbobinadores',
    badge: 'Alta capacidade',
    description: 'Alimentação contínua com mandril duplo giratório e unidade hidráulica independente.',
    summary:
      'O GT-DB150 elimina paradas de troca de bobina graças ao cabeçote duplo giratório de 180°. Enquanto uma bobina alimenta a linha, a segunda é carregada com segurança, acompanhado de unidade hidráulica e painel elétrico dedicados.',
    image: 'images/machines/02_desbobinador_duplo_hidraulico.jpg',
    gallery: [
      { src: 'images/machines/02_desbobinador_duplo_hidraulico.jpg', caption: 'Conjunto completo com unidade hidráulica e painel de comando' },
      { src: 'images/machines/desbobinador.png', caption: 'Detalhe do cabeçote duplo expansivo com duas bobinas carregadas' },
    ],
    highlights: ['Duplo cabeçote 180°', 'Expansão hidráulica', 'Troca rápida de bobina'],
    specs: [
      { label: 'Modelo', value: 'GT-DB150' },
      { label: 'Capacidade de carga', value: 'Até 5 – 15 toneladas por lado' },
      { label: 'Expansão do mandril', value: 'Hidráulica automática' },
      { label: 'Giro do cabeçote', value: '180° com travamento mecânico/hidráulico' },
      { label: 'Controle de tensão', value: 'Sensor de laço e inversor de frequência' },
      { label: 'Unidade auxiliar', value: 'Central hidráulica + painel elétrico dedicado' },
    ],
    applications: ['Linhas Contínuas de Tubos', 'Perfiladeiras de Alta Velocidade', 'Estamparia Pesada', 'Centros de Serviço de Aço'],
  },
  {
    slug: 'gt-lp500',
    code: 'GT-LP500',
    name: 'Linha Completa de Perfilação e Tubos',
    category: 'Linhas de Produção',
    badge: 'Linha completa',
    description: 'Integração completa da entrada à conformação final com painel centralizado para alta produtividade.',
    summary:
      'Solução industrial chave na mão para fabricação contínua de tubos e perfis fechados. Integra unidade de conformação multiestação, gabinete central de potência e solda, quadro de comando lateral e sistema de exaustão dedicado.',
    image: 'images/machines/04_linha_completa_perfiladeira.jpg',
    gallery: [
      { src: 'images/machines/04_linha_completa_perfiladeira.jpg', caption: 'Vista panorâmica da linha de produção integrada' },
      { src: 'images/machines/01_perfiladeira_vista_diagonal.jpg', caption: 'Detalhe das estações de conformação em linha' },
      { src: 'images/machines/06_sistema_corte_serra_voadora.jpg', caption: 'Integração com estação de corte por serra voadora' },
    ],
    highlights: ['30 – 60 m/min', 'Operação contínua', 'Integração total'],
    specs: [
      { label: 'Modelo', value: 'GT-LP500' },
      { label: 'Velocidade de linha', value: '30 – 60 m/min' },
      { label: 'Arquitetura', value: 'Conformação + Solda + Calibração + Corte' },
      { label: 'Potência instalada', value: '22 kW – 45 kW (conforme configuração)' },
      { label: 'Sistema de comando', value: 'CLP sincronizado com monitoramento central' },
      { label: 'Estrutura', value: 'Base monobloco soldada e usinada em CNC' },
    ],
    applications: ['Fábricas de Tubos Industriais', 'Indústria Automotiva', 'Estruturas Metálicas Pesadas', 'Projetos Sob Medida'],
  },
  {
    slug: 'gt-sc100',
    code: 'GT-SC100',
    name: 'Sistema de Corte Serra Voadora CNC',
    category: 'Sistemas de Corte',
    description: 'Corte sincronizado em movimento com painel IHM touch screen e mesa de saída automatizada.',
    summary:
      'O sistema GT-SC100 acompanha a velocidade da linha para executar cortes limpos e precisos sem interromper a produção. Inclui carro de corte sobre guias lineares, console ergonômico em inox com IHM, reservatório pneumático e mesa coletora.',
    image: 'images/machines/06_sistema_corte_serra_voadora.jpg',
    gallery: [
      { src: 'images/machines/06_sistema_corte_serra_voadora.jpg', caption: 'Estação de corte sincronizado com painel IHM e mesa de saída' },
    ],
    highlights: ['Corte sincronizado', 'IHM Touch Screen', 'Mesa de saída inclusa'],
    specs: [
      { label: 'Modelo', value: 'GT-SC100' },
      { label: 'Tipo de corte', value: 'Serra voadora sincronizada por servo/encoder' },
      { label: 'Precisão de comprimento', value: '± 0,5 mm a ± 1,0 mm' },
      { label: 'Painel de operação', value: 'Console independente com IHM Touch Screen' },
      { label: 'Fixação da peça', value: 'Morsa pneumática de acionamento rápido' },
      { label: 'Descarga', value: 'Mesa de saída com descarregamento lateral' },
    ],
    applications: ['Linhas de Tubos Soldados', 'Corte de Perfis Estruturais', 'Serralheria Industrial', 'Automação de Fim de Linha'],
  },
  {
    slug: 'gt-cf350',
    code: 'GT-CF350',
    name: 'Conformadora com Rolos de Alta Dureza',
    category: 'Conformadoras',
    description: 'Conformadora robusta em base cinza reforçada equipada com jogos de rolos tratados de longa vida útil.',
    summary:
      'Construída sobre chassi pesado com reforço estrutural e fácil movimentação, a GT-CF350 vem equipada com jogos de rolos usinados e tratados superficialmente para reduzir atrito, evitar riscos na chapa e prolongar intervalos de manutenção.',
    image: 'images/machines/07_perfiladeira_rolos_dourados.jpg',
    gallery: [
      { src: 'images/machines/07_perfiladeira_rolos_dourados.jpg', caption: 'Conformadora equipada com rolos conformadores tratados' },
      { src: 'images/machines/03_perfiladeira_detalhe_rolos_frontal.jpg', caption: 'Alinhamento de precisão entre castelos' },
    ],
    highlights: ['Rolos tratados Cr12MoV', 'Base monobloco pesada', 'Baixa manutenção'],
    specs: [
      { label: 'Modelo', value: 'GT-CF350' },
      { label: 'Material dos rolos', value: 'Aço ferramenta Cr12MoV temperado e revestido' },
      { label: 'Velocidade de conformação', value: '10 – 35 m/min' },
      { label: 'Potência do acionamento', value: '18,5 kW – 22 kW' },
      { label: 'Base estrutural', value: 'Chassi monobloco com pontos de içamento' },
      { label: 'Espessura atendida', value: '0,5 – 3,5 mm' },
    ],
    applications: ['Perfis Especiais', 'Tubos Redondos e Quadrados', 'Equipamentos Agrícolas', 'Estruturas Metálicas'],
  },
  {
    slug: 'gt-pf450',
    code: 'GT-PF450',
    name: 'Perfiladeira Pesada com Ferramental Completo',
    category: 'Perfiladeiras',
    description: 'Linha industrial para perfis estruturais fornecida com jogos completos de rolos intercambiáveis.',
    summary:
      'Desenvolvida para empresas que precisam alternar entre diferentes bitolas e perfis com agilidade. A GT-PF450 alia estrutura reforçada a conjuntos completos de rolos retificados em aço temperado para rápida troca de setup.',
    image: 'images/machines/05_perfiladeira_lateral_com_rolos.jpg',
    gallery: [
      { src: 'images/machines/05_perfiladeira_lateral_com_rolos.jpg', caption: 'Linha de conformação acompanhada dos jogos de rolos usinados' },
      { src: 'images/machines/04_linha_completa_perfiladeira.jpg', caption: 'Visão geral da linha instalada' },
    ],
    highlights: ['Jogos de rolos extras', 'Setup ágil', 'Alta rigidez estrutural'],
    specs: [
      { label: 'Modelo', value: 'GT-PF450' },
      { label: 'Velocidade de produção', value: '15 – 45 m/min' },
      { label: 'Potência principal', value: '18 kW – 30 kW' },
      { label: 'Ferramental', value: 'Rolos conformadores em aço temperado e retificado' },
      { label: 'Troca de formato', value: 'Estações modulares com ajuste rápido' },
      { label: 'Lubrificação', value: 'Sistema de refrigeração integrado na base' },
    ],
    applications: ['Perfis Estruturais U e C', 'Tubos de Grande Diâmetro', 'Infraestrutura', 'Indústria Metalmecânica'],
  },
  {
    slug: 'gt-cf200',
    code: 'GT-CF200',
    name: 'Cabeçote Conformador de Precisão Modular',
    category: 'Conformadoras',
    description: 'Conjunto de eixos retificados, chavetas de alto torque e guias verticais para projetos sob medida.',
    summary:
      'Ideal para modernização de linhas existentes ou projetos customizados, o conjunto GT-CF200 oferece castelos usinados em CNC, eixos maciços retificados com rasgos de chaveta de alta resistência e regulagem sincronizada de folga.',
    image: 'images/machines/03_perfiladeira_detalhe_rolos_frontal.jpg',
    gallery: [
      { src: 'images/machines/03_perfiladeira_detalhe_rolos_frontal.jpg', caption: 'Vista frontal do canal de eixos, colunas guia e reguladores' },
      { src: 'images/machines/01_perfiladeira_vista_diagonal.jpg', caption: 'Montagem sequencial em linha de conformação' },
    ],
    highlights: ['Eixos retificados CNC', 'Regulagem sincronizada', 'Configuração modular'],
    specs: [
      { label: 'Modelo', value: 'GT-CF200' },
      { label: 'Diâmetro dos eixos', value: 'Ø 50 mm a Ø 90 mm (conforme projeto)' },
      { label: 'Transmissão', value: 'Caixas de engrenagens e redutores de alto torque' },
      { label: 'Guias verticais', value: 'Colunas cilíndricas retificadas com buchas de precisão' },
      { label: 'Ajuste superior', value: 'Fuso trapezoidal com indicador de posição' },
      { label: 'Customização', value: 'Sob medida para perfis especiais' },
    ],
    applications: ['Projetos Especiais', 'Retrofit de Linhas', 'Perfis Sob Medida', 'Indústria Moveleira e Eletrocalhas'],
  },
];

export function findMachineBySlug(slug: string): Machine | undefined {
  return MACHINES.find((m) => m.slug === slug);
}
