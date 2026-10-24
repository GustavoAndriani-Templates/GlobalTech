export interface Machine { slug: string; name: string; description: string; image: string; }

export const MACHINES: readonly Machine[] = [
  { slug: 'perfiladeiras', name: 'Perfiladeiras', description: 'Produção de perfis metálicos com alta precisão.', image: 'images/machine-1.svg' },
  { slug: 'conformadoras', name: 'Conformadoras', description: 'Soluções versáteis para diferentes aplicações.', image: 'images/machine-2.svg' },
  { slug: 'linhas-de-producao', name: 'Linhas de Produção', description: 'Integração completa para alta produtividade.', image: 'images/machine-3.svg' },
  { slug: 'sob-medida', name: 'Máquinas Sob Medida', description: 'Projetos exclusivos para o seu negócio.', image: 'images/machine-4.svg' },
];
