/* Catálogo de produtos da Déli Gastronomia.
   Descrições são informações reais e conhecidas sobre cada doce/bolo,
   não texto de marketing inventado. */

const DELI_PRODUCTS = [
  // ---------- BOLOS ----------
  {
    id: 'bolo-banana',
    category: 'bolos',
    name: 'Bolo de Banana',
    tag: 'Clássico',
    tint: 'gold',
    icon: 'cake',
    description: 'Bolo caseiro feito com banana madura, o que deixa a massa úmida e naturalmente adocicada, geralmente com um toque de canela. Um clássico simples e reconfortante da cozinha brasileira, tradicional em café da tarde.',
    sizes: [{ label: 'Único (6 a 8 pessoas)', price: 25 }]
  },
  {
    id: 'bolo-maca-canela',
    category: 'bolos',
    name: 'Bolo de Maçã com Canela',
    tag: 'Clássico',
    tint: 'rose',
    icon: 'cake',
    description: 'Massa fofinha com pedaços de maçã e um toque de canela — combinação clássica que remete aos bolos de fazenda, com sabor equilibrado e pouco açucarado.',
    sizes: [{ label: 'Único (6 a 8 pessoas)', price: 20 }]
  },
  {
    id: 'bolo-chocolate',
    category: 'bolos',
    name: 'Bolo de Chocolate com Cobertura',
    tag: 'Mais pedido',
    tint: 'navy',
    icon: 'cake',
    images: ['assets/products/bolo-chocolate-1.jpg', 'assets/products/bolo-chocolate-2.jpg'],
    description: 'Massa de chocolate fofa coberta com uma camada generosa de chocolate, no estilo dos tradicionais bolos de aniversário brasileiros. Sabor intenso e textura macia.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 25 },
      { label: 'M — 10 a 12 pessoas', price: 35 },
      { label: 'G — 14 a 16 pessoas', price: 45 }
    ]
  },
  {
    id: 'bolo-cenoura',
    category: 'bolos',
    name: 'Bolo de Cenoura com Brigadeiro',
    tag: 'Mais pedido',
    tint: 'gold',
    icon: 'cake',
    description: 'A dupla mais clássica do Brasil: massa de cenoura, com doçura natural do vegetal, coberta com brigadeiro cremoso de chocolate.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 25 },
      { label: 'M — 10 a 12 pessoas', price: 35 },
      { label: 'G — 14 a 16 pessoas', price: 45 }
    ]
  },
  {
    id: 'bolo-ninho',
    category: 'bolos',
    name: 'Bolo de Ninho com Cobertura de Ninho',
    tag: 'Favorito',
    tint: 'rose',
    icon: 'cake',
    description: 'Massa amanteigada com leite Ninho, coberta com um creme cremoso do mesmo leite em pó — um dos sabores mais pedidos em festas por seu gosto suave e marcante.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 25 },
      { label: 'M — 10 a 12 pessoas', price: 35 },
      { label: 'G — 14 a 16 pessoas', price: 45 }
    ]
  },
  {
    id: 'bolo-mole',
    category: 'bolos',
    name: 'Bolo Mole com ou sem Coco',
    tag: 'Regional',
    tint: 'navy',
    icon: 'cake',
    description: 'Bolo típico nordestino, de massa baixa e bem molhadinha, tradicionalmente feito com ou sem coco ralado. Simples, popular e presente em quase toda mesa de café da manhã no Nordeste. Pode ser preparado com ou sem coco, a seu critério.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 22 },
      { label: 'M — 10 a 12 pessoas', price: 32 },
      { label: 'G — 14 a 16 pessoas', price: 42 }
    ]
  },
  {
    id: 'bolo-laranja-limao',
    category: 'bolos',
    name: 'Bolo de Laranja com Cobertura de Limão',
    tag: 'Refrescante',
    tint: 'gold',
    icon: 'cake',
    images: [
      'assets/products/bolo-laranja-limao-1.jpg',
      'assets/products/bolo-laranja-limao-2.jpg',
      'assets/products/bolo-laranja-limao-3.jpg'
    ],
    description: 'Massa fofinha de laranja com uma cobertura cítrica de limão, equilibrando o doce da laranja com a acidez do limão. Leve e perfumado.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 22 },
      { label: 'M — 10 a 12 pessoas', price: 32 },
      { label: 'G — 14 a 16 pessoas', price: 42 }
    ]
  },
  {
    id: 'bolo-pacoca',
    category: 'bolos',
    name: 'Bolo de Paçoca',
    tag: 'Festa Junina',
    tint: 'gold',
    icon: 'cake',
    images: ['assets/products/bolo-pacoca-1.jpg'],
    description: 'Bolo inspirado na paçoca, doce tradicional das festas juninas feito de amendoim moído, açúcar e sal. A massa ganha o sabor amendoado da paçoca, é coberta com um glacê cremoso e finalizada com paçoca triturada crocante por cima.',
    sizes: [
      { label: 'P — 6 a 8 pessoas', price: 25 },
      { label: 'M — 10 a 12 pessoas', price: 35 },
      { label: 'G — 14 a 16 pessoas', price: 45 }
    ]
  },

  // ---------- GELEIAS ----------
  {
    id: 'geleia-morango',
    category: 'geleias',
    name: 'Geleia de Morango',
    tag: 'Artesanal',
    tint: 'rose',
    icon: 'jar',
    description: 'Geleia artesanal de morango, cozida lentamente para preservar o sabor da fruta. Ótima para acompanhar pães, torradas e queijos.',
    sizes: [{ label: 'Pote', price: 30 }]
  },
  {
    id: 'geleia-frutas-vermelhas',
    category: 'geleias',
    name: 'Geleia de Frutas Vermelhas',
    tag: 'Artesanal',
    tint: 'navy',
    icon: 'jar',
    description: 'Mistura de frutas vermelhas (como morango, amora e framboesa) cozidas em geleia, com sabor mais intenso e levemente ácido.',
    sizes: [{ label: 'Pote', price: 35 }]
  },
  {
    id: 'geleia-maracuja',
    category: 'geleias',
    name: 'Geleia de Maracujá',
    tag: 'Artesanal',
    tint: 'gold',
    icon: 'jar',
    description: 'Geleia de maracujá com o equilíbrio característico entre doce e azedo da fruta — ótima para sobremesas e no café da manhã.',
    sizes: [{ label: 'Pote', price: 30 }]
  },
  {
    id: 'geleia-maracuja-manga',
    category: 'geleias',
    name: 'Geleia de Maracujá com Manga',
    tag: 'Tropical',
    tint: 'rose',
    icon: 'jar',
    description: 'Combinação tropical entre a acidez do maracujá e a doçura da manga, resultando em uma geleia frutada e aromática.',
    sizes: [{ label: 'Pote', price: 30 }]
  },
  {
    id: 'geleia-abacaxi-hortela',
    category: 'geleias',
    name: 'Geleia de Abacaxi com Hortelã',
    tag: 'Refrescante',
    tint: 'navy',
    icon: 'jar',
    description: 'Geleia refrescante que une a doçura do abacaxi ao aroma da hortelã — uma opção mais leve e diferente das geleias tradicionais.',
    sizes: [{ label: 'Pote', price: 28 }]
  },
  {
    id: 'geleia-abacaxi-pimenta',
    category: 'geleias',
    name: 'Geleia de Abacaxi com Pimenta',
    tag: 'Gourmet',
    tint: 'gold',
    icon: 'jar',
    description: 'Combinação agridoce e picante, muito usada para acompanhar queijos e carnes — uma opção gourmet para quem gosta de contrastes de sabor.',
    sizes: [{ label: 'Pote', price: 28 }]
  },

  // ---------- CENTOS DE DOCES (unidade vendável) ----------
  {
    id: 'cento-classico',
    category: 'doces-cento',
    name: 'Cento de Doces Clássicos',
    tag: 'Cento (100 un.)',
    tint: 'navy',
    icon: 'sweet',
    images: ['assets/products/doces-sortidos.jpg'],
    description: 'Cento com 100 docinhos sortidos entre os clássicos: brigadeiro, beijinho, docinho de ninho e churros. Os sabores e a proporção de cada um podem ser combinados com você no pedido.',
    sizes: [{ label: 'Cento (100 un. sortidas)', price: 120 }]
  },
  {
    id: 'cento-gourmet',
    category: 'doces-cento',
    name: 'Cento de Doces Gourmet',
    tag: 'Cento (100 un.)',
    tint: 'gold',
    icon: 'sweet',
    images: ['assets/products/doces-sortidos.jpg'],
    description: 'Cento com 100 docinhos sortidos na versão gourmet: brigadeiro gourmet, docinho de Ferrero Rocher, ninho com Nutella e churros gourmet. Os sabores e a proporção de cada um podem ser combinados com você no pedido.',
    sizes: [{ label: 'Cento (100 un. sortidas)', price: 160 }]
  },

  // ---------- SABORES (galeria informativa, sem preço individual) ----------
  {
    id: 'brigadeiro',
    category: 'doces',
    purchasable: false,
    name: 'Brigadeiro',
    tag: 'Clássico',
    tint: 'navy',
    icon: 'sweet',
    description: 'Doce brasileiro tradicional feito com leite condensado, manteiga e chocolate em pó, cozido até dar liga e enrolado em granulado. Criado no Brasil na década de 1940, é presença certa em festas de aniversário. Disponível no Cento de Doces Clássicos.'
  },
  {
    id: 'beijinho',
    category: 'doces',
    purchasable: false,
    name: 'Beijinho',
    tag: 'Clássico',
    tint: 'gold',
    icon: 'sweet',
    description: 'O "irmão branco" do brigadeiro, feito com leite condensado e coco ralado, enrolado em coco e finalizado com um cravo — outro clássico indispensável nas festas brasileiras. Disponível no Cento de Doces Clássicos.'
  },
  {
    id: 'ninho',
    category: 'doces',
    purchasable: false,
    name: 'Docinho de Ninho',
    tag: 'Clássico',
    tint: 'rose',
    icon: 'sweet',
    description: 'Docinho cremoso feito com leite em pó Ninho, de sabor mais suave e adocicado — muito popular entre os docinhos de festa. Disponível no Cento de Doces Clássicos.'
  },
  {
    id: 'churros-classico',
    category: 'doces',
    purchasable: false,
    name: 'Churros',
    tag: 'Clássico',
    tint: 'navy',
    icon: 'sweet',
    description: 'Massa frita crocante por fora e macia por dentro, polvilhada com açúcar e canela. De origem espanhola/latino-americana, é queridinho em festas e eventos no Brasil. Disponível no Cento de Doces Clássicos.'
  },
  {
    id: 'brigadeiro-gourmet',
    category: 'doces',
    purchasable: false,
    name: 'Brigadeiro Gourmet',
    tag: 'Gourmet',
    tint: 'gold',
    icon: 'sweet',
    description: 'Versão sofisticada do brigadeiro tradicional, com chocolate de maior qualidade e finalizações especiais, resultando em textura mais cremosa e sabor mais encorpado. Disponível no Cento de Doces Gourmet.'
  },
  {
    id: 'ferrero-rocher',
    category: 'doces',
    purchasable: false,
    name: 'Ferrero Rocher (docinho)',
    tag: 'Gourmet',
    tint: 'rose',
    icon: 'sweet',
    description: 'Docinho inspirado no famoso bombom italiano, com casquinha crocante de avelã, recheio cremoso de chocolate e uma avelã inteira no centro. Disponível no Cento de Doces Gourmet.'
  },
  {
    id: 'ninho-nutella',
    category: 'doces',
    purchasable: false,
    name: 'Ninho com Nutella',
    tag: 'Gourmet',
    tint: 'navy',
    icon: 'sweet',
    description: 'Combinação do tradicional docinho de leite Ninho com um recheio de Nutella, unindo o sabor do leite em pó ao avelã com cacau. Disponível no Cento de Doces Gourmet.'
  },
  {
    id: 'churros-gourmet',
    category: 'doces',
    purchasable: false,
    name: 'Churros Gourmet',
    tag: 'Gourmet',
    tint: 'gold',
    icon: 'sweet',
    description: 'Mesma receita do churros clássico, porém com recheios e coberturas mais elaborados, como doce de leite ou Nutella, na versão gourmet. Disponível no Cento de Doces Gourmet.'
  }
];

const DELI_CATEGORY_INFO = {
  bolos: {
    title: 'Bolos',
    subtitle: 'Feitos por encomenda',
    tagline: 'Fofinhos. Caseiros. Feitos na hora.',
    icon: 'cake'
  },
  geleias: {
    title: 'Geleias',
    subtitle: 'Artesanais',
    tagline: 'Fruta de verdade, sabor de casa.',
    icon: 'jar'
  },
  doces: {
    title: 'Doces',
    subtitle: 'Clássicos & Gourmet',
    tagline: 'Perfeitos para qualquer festa.',
    icon: 'sweet'
  }
};
