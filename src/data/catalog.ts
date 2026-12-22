import { HeroSlide, InstagramHighlight, OrderOption, SweetItem, VerifiedComment } from '../types';

export const BRAND_INFO = {
  name: "Alyne's Sweet Home",
  tagline: 'Homemade with love',
  instagramHandle: '@alynes_sweet_home',
  instagramUrl: 'https://www.instagram.com/alynes_sweet_home',
  whatsappNumber: '18572726742',
  whatsappDisplay: '+1 (857) 272-6742',
  whatsappUrl: 'https://wa.me/18572726742',
  location: {
    pt: 'Abington, MA · EUA',
    en: 'Abington, MA · USA',
  },
  postsCount: '28',
  followersCount: '295',
};

export const SWEETS_CATALOG: SweetItem[] = [
  {
    id: 'bala-coco-tradicional',
    category: 'balas',
    image: '/images/instagram/bala-coco-macro.jpg',
    secondaryImage: '/images/instagram/bala-coco-aberta.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/C1YaMZmIEXP/',
    imageAlt: {
      pt: 'Bala Baiana de coco caramelizada brilhante em forminha branca da Alyne’s Sweet Home',
      en: 'Glossy golden caramelized coconut Bala Baiana in a white ruffled liner by Alyne’s Sweet Home',
    },
    badge: { pt: 'Mais Pedido', en: 'Best Seller' },
    name: { pt: 'Bala Baiana Tradicional', en: 'Classic Caramelized Bala' },
    shortDescription: {
      pt: 'Casquinha fina de caramelo âmbar crocante por fora e recheio macio de coco por dentro.',
      en: 'Crisp mirror-gloss amber caramel shell with a soft, creamy coconut center.',
    },
    fullDescription: {
      pt: 'Nosso clássico mais pedido em Abington: brigadeiro artesanal de coco envolvido em caramelo dourado artesanal que entrega o contraste perfeito — macia por dentro e crocante por fora.',
      en: 'Our most requested signature in Abington: handmade coconut brigadeiro coated in golden caramelized sugar for the unmistakable contrast — crisp outside, soft and velvety inside.',
    },
    flavors: {
      pt: ['Tradicional de Coco', 'Embalagem individual ou bandeja', 'Edição de festas'],
      en: ['Classic Coconut', 'Individually wrapped or tray', 'Party edition'],
    },
    servingNote: {
      pt: 'Ideal para festas, presentes e mesa de café',
      en: 'Perfect for celebrations, gifts & coffee tables',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 52%',
    featuredInMarquee: true,
  },
  {
    id: 'bala-ninho-nutella',
    category: 'balas',
    image: '/images/instagram/bala-nutella-clean.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/DBCvL2qtl5J/',
    imageAlt: {
      pt: 'Bala caramelizada de Leite Ninho com recheio cremoso de Nutella partida ao meio',
      en: 'Caramelized Leite Ninho bala cracked open revealing creamy Nutella filling',
    },
    badge: { pt: 'Especial', en: 'Signature' },
    name: { pt: 'Bala Ninho & Nutella', en: 'Ninho & Nutella Bala' },
    shortDescription: {
      pt: 'Crocância do caramelo com cremosidade de Leite Ninho e coração generoso de Nutella.',
      en: 'Crisp caramel shell, creamy Leite Ninho brigadeiro, and a generous Nutella center.',
    },
    fullDescription: {
      pt: 'Explosão de sabor: a delicadeza do brigadeiro de Leite Ninho recheado com Nutella ou doce de leite, selado com nossa casquinha brilhante de caramelo artesanal.',
      en: 'A bold favorite combining creamy Leite Ninho brigadeiro filled with Nutella or dulce de leche, sealed inside our signature glossy amber caramel shell.',
    },
    flavors: {
      pt: ['Ninho com Nutella', 'Ninho com Doce de Leite'],
      en: ['Ninho with Nutella', 'Ninho with Dulce de Leche'],
    },
    servingNote: {
      pt: 'Feita fresca sob encomenda',
      en: 'Made fresh to order',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 42%',
    featuredInMarquee: true,
  },
  {
    id: 'bala-limao',
    category: 'balas',
    image: '/images/instagram/bala-limao.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/DAzrb7itouh/',
    imageAlt: {
      pt: 'Balas caramelizadas sabor limão verde brilhante com detalhe de estrela ao lado das tradicionais douradas',
      en: 'Emerald-green glossy lime caramelized balas alongside classic golden coconut balas',
    },
    badge: { pt: 'Novidade', en: 'Citrus Twist' },
    name: { pt: 'Bala Caramelizada de Limão', en: 'Lime Caramelized Bala' },
    shortDescription: {
      pt: 'Toque cítrico e refrescante com cobertura verde brilhante que ilumina qualquer mesa.',
      en: 'Bright, refreshing citrus note under a jewel-green glossy caramel shell.',
    },
    fullDescription: {
      pt: 'Além das tradicionais douradas, preparamos a versão de limão para trazer cor, frescor e um equilíbrio delicado entre o azedinho suave e a crocância doce do caramelo.',
      en: 'Alongside our golden classics, our lime edition adds vibrant color and a delicate balance between gentle citrus freshness and crisp caramel sweetness.',
    },
    flavors: {
      pt: ['Limão', 'Combinado Limão + Coco'],
      en: ['Lime', 'Mixed Lime + Coconut'],
    },
    servingNote: {
      pt: 'Destaque visual em festas e presentes',
      en: 'Eye-catching centerpiece for parties & gifts',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 45%',
    featuredInMarquee: true,
  },
  {
    id: 'caixa-coracao-presente',
    category: 'docinhos',
    image: '/images/instagram/caixa-coracao-logo.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/DX2sSk6mvsm/',
    imageAlt: {
      pt: 'Caixa presenteável da Alyne’s Sweet Home com coração lapidado vermelho, três corações trufados e laço de cetim',
      en: 'Alyne’s Sweet Home gift box featuring a ruby faceted chocolate heart, three truffled hearts, and satin ribbon',
    },
    badge: { pt: 'Presenteável', en: 'Gift Box' },
    name: { pt: 'Caixa Corações Lapidados', en: 'Faceted Heart Gift Box' },
    shortDescription: {
      pt: 'Coração lapidado de chocolate com delicados corações trufados em embalagem de cetim.',
      en: 'Faceted ruby chocolate heart paired with delicate truffled hearts in gift packaging.',
    },
    fullDescription: {
      pt: 'Criada para transformar carinho em lembrança: um coração lapidado artesanal acompanhado de corações trufados, finalizado com fita de cetim e cuidado em cada detalhe para datas especiais.',
      en: 'Crafted to turn affection into a keepsake: an artisanal faceted chocolate heart accompanied by delicate truffled hearts, finished with satin ribbon for special dates and gifting.',
    },
    flavors: {
      pt: ['Coração lapidado + trufados', 'Edição Datas Especiais'],
      en: ['Faceted heart + truffled trio', 'Special Occasion Edition'],
    },
    servingNote: {
      pt: 'Consulte disponibilidade para datas comemorativas',
      en: 'Ask about availability for special occasions',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 16%',
    featuredInMarquee: true,
  },
  {
    id: 'bolo-nuvem',
    category: 'bolos',
    image: '/images/instagram/bolo-nuvem.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/Dg2woyIEV5B/',
    imageAlt: {
      pt: 'Fatias de Bolo Nuvem cobertas com creme generoso de Leite Ninho e brigadeiro',
      en: 'Slices of fluffy Bolo Nuvem topped with generous Leite Ninho cream and brigadeiro',
    },
    badge: { pt: 'Lote Limitado', en: 'Small Batch' },
    name: { pt: 'Bolo Nuvem Ninho & Brigadeiro', en: 'Cloud Cake Ninho & Brigadeiro' },
    shortDescription: {
      pt: 'Massa leve com cobertura aveludada de Leite Ninho e brigadeiro cremoso.',
      en: 'Airy cake slice combining velvety Leite Ninho cream and classic brigadeiro.',
    },
    fullDescription: {
      pt: 'A combinação brasileira que dispensa apresentações: bolo macio, brigadeiro artesanal e cobertura generosa de Leite Ninho polvilhado. Produzido em pequenos lotes semanais.',
      en: 'The beloved Brazilian pairing: pillowy cake, artisanal brigadeiro, and a generous blanket of creamy Leite Ninho. Prepared in small fresh batches.',
    },
    flavors: {
      pt: ['Brigadeiro & Leite Ninho'],
      en: ['Brigadeiro & Leite Ninho'],
    },
    servingNote: {
      pt: 'Fatias individuais ou consulte encomenda especial',
      en: 'Individual slices or ask for custom batches',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 48%',
    featuredInMarquee: true,
  },
  {
    id: 'bomba-morango',
    category: 'docinhos',
    image: '/images/instagram/bomba-morango.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/Dc6jcErJfa9/',
    imageAlt: {
      pt: 'Bomba de morango partida ao meio mostrando morango inteiro, brigadeiro branco e casquinha de chocolate',
      en: 'Bomba de Morango sliced open showing whole strawberry, creamy brigadeiro, and chocolate shell',
    },
    badge: { pt: 'Favorito', en: 'Fan Favorite' },
    name: { pt: 'Bomba de Morango', en: 'Strawberry Chocolate Bomb' },
    shortDescription: {
      pt: 'Morango fresco inteiro envolvido em brigadeiro cremoso e banhado no chocolate.',
      en: 'Whole fresh strawberry wrapped in creamy brigadeiro and dipped in rich chocolate.',
    },
    fullDescription: {
      pt: 'Nosso doce de morango mais amado: fruta fresca suculenta, camada generosa de brigadeiro branco artesanal e cobertura lisa de chocolate ao leite.',
      en: 'Our beloved strawberry indulgence: juicy whole strawberry cradled in smooth homemade white brigadeiro and encased in milk chocolate.',
    },
    flavors: {
      pt: ['Morango com brigadeiro branco e chocolate'],
      en: ['Fresh strawberry, white brigadeiro & chocolate'],
    },
    servingNote: {
      pt: 'Encomendas para saborear fresco',
      en: 'Prepared fresh to order',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 46%',
    featuredInMarquee: true,
  },
  {
    id: 'bolo-chocolate-ninho',
    category: 'bolos',
    image: '/images/instagram/bolo-chocolate-ninho.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/DZ77nRnkT1L/',
    imageAlt: {
      pt: 'Bolo de pote de chocolate com camadas generosas de creme de Leite Ninho e raspas de chocolate',
      en: 'Layered chocolate cake cup with rich Leite Ninho cream and milk chocolate curls',
    },
    badge: { pt: 'Sobremesa', en: 'Layered Treat' },
    name: { pt: 'Bolo de Chocolate com Ninho', en: 'Chocolate & Ninho Cake Cup' },
    shortDescription: {
      pt: 'Camadas de bolo úmido de chocolate, creme de Leite Ninho, ganache e raspas.',
      en: 'Moist chocolate cake layers, creamy Leite Ninho filling, chocolate glaze & curls.',
    },
    fullDescription: {
      pt: 'Feito para os amantes de chocolate: massa macia de cacau, recheio espesso de creme de Leite Ninho, cobertura cremosa e raspas delicadas de chocolate.',
      en: 'Crafted for chocolate lovers: moist cocoa cake base, generous Leite Ninho cream layer, silky chocolate topping, and chocolate curls.',
    },
    flavors: {
      pt: ['Chocolate com Creme de Leite Ninho'],
      en: ['Chocolate with Leite Ninho Cream'],
    },
    servingNote: {
      pt: 'Disponível em potes/travessas sob consulta',
      en: 'Available in individual containers upon request',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 55%',
    featuredInMarquee: true,
  },
  {
    id: 'pudim-leite-condensado',
    category: 'bolos',
    image: '/images/instagram/pudim-caramelo.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/DZvLnN8mrEj/',
    imageAlt: {
      pt: 'Pudim de leite condensado brasileiro inteiro coberto com calda âmbar brilhante',
      en: 'Classic Brazilian condensed-milk caramel pudim gleaming with amber syrup',
    },
    badge: { pt: 'Clássico', en: 'Brazilian Classic' },
    name: { pt: 'Pudim de Leite Condensado', en: 'Caramel Flan (Pudim)' },
    shortDescription: {
      pt: 'O autêntico pudim brasileiro de textura aveludada e calda dourada de caramelo.',
      en: 'Authentic Brazilian condensed-milk flan with velvety texture and amber caramel syrup.',
    },
    fullDescription: {
      pt: 'A melhor sobremesa para o fim de semana em família: pudim macio, liso e cremoso, finalizado com calda generosa de caramelo artesanal.',
      en: 'The centerpiece dessert for your weekend gathering: silky, smooth Brazilian pudim generously glazed in homemade golden caramel.',
    },
    flavors: {
      pt: ['Tradicional de Leite Condensado'],
      en: ['Classic Condensed Milk & Caramel'],
    },
    servingNote: {
      pt: 'Sobremesa inteira para compartilhar',
      en: 'Whole dessert sized for sharing',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 48%',
    featuredInMarquee: true,
  },
  {
    id: 'docinho-ninho-coracao',
    category: 'docinhos',
    image: '/images/instagram/docinho-ninho.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/p/DIXoy7aNTkl/',
    imageAlt: {
      pt: 'Caixa de docinhos gourmet de Leite Ninho carimbados com coração em forminhas cor-de-rosa',
      en: 'Box of heart-stamped Leite Ninho gourmet brigadeiros in pink ruffled paper liners',
    },
    badge: { pt: 'Eventos', en: 'Events' },
    name: { pt: 'Docinhos de Leite Ninho', en: 'Heart-Stamped Ninho Sweets' },
    shortDescription: {
      pt: 'Brigadeiros delicados de Leite Ninho com carimbo artesanal de coração.',
      en: 'Delicate powdered-milk brigadeiros finished with an artisanal heart stamp.',
    },
    fullDescription: {
      pt: 'Delicadeza e sabor em cada mordida. Feitos à mão e finalizados em forminhas delicadas para aniversários, chás, confraternizações e lembranças inesquecíveis.',
      en: 'Delicate beauty and flavor in every bite. Hand-rolled and presented in ruffled liners for birthdays, showers, gatherings, and thoughtful keepsakes.',
    },
    flavors: {
      pt: ['Leite Ninho tradicional', 'Com carimbo de coração'],
      en: ['Classic Leite Ninho', 'Artisanal heart stamp'],
    },
    servingNote: {
      pt: 'Consulte caixas para festas e eventos',
      en: 'Ask about party boxes & event quantities',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 50%',
  },
  {
    id: 'mousses-verao',
    category: 'bolos',
    image: '/images/instagram/mousse-morango.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/DZm-lWaxm4N/',
    imageAlt: {
      pt: 'Taça de mousse cremosa de morango da linha de verão da Alyne’s Sweet Home',
      en: 'Cup of creamy strawberry mousse from Alyne’s Sweet Home summer dessert line',
    },
    badge: { pt: 'Refrescante', en: 'Refreshing' },
    name: { pt: 'Mousses de Verão', en: 'Summer Mousses' },
    shortDescription: {
      pt: 'Textura leve e aerada em três sabores irresistíveis: morango, maracujá e limão.',
      en: 'Light, airy cups in three irresistible flavors: strawberry, passion fruit & lime.',
    },
    fullDescription: {
      pt: 'Criados para refrescar os dias quentes em Massachusetts com sabor autêntico de fruta e cremosidade na medida certa.',
      en: 'Crafted to refresh warm Massachusetts days with real fruit flavor and a light, velvety spoonable texture.',
    },
    flavors: {
      pt: ['Morango', 'Maracujá', 'Limão'],
      en: ['Strawberry', 'Passion Fruit', 'Lime'],
    },
    servingNote: {
      pt: 'Porções individuais para sobremesa ou eventos',
      en: 'Individual cups for desserts or events',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 42%',
  },
  {
    id: 'barra-chocolate-coco',
    category: 'docinhos',
    image: '/images/instagram/barra-coco.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/DZiN6Q_xhbA/',
    imageAlt: {
      pt: 'Preparo artesanal de barra de chocolate recheada com creme de coco da Alyne’s Sweet Home',
      en: 'Artisanal preparation of stuffed chocolate bar piped with creamy coconut filling',
    },
    badge: { pt: 'Artesanal', en: 'Handcrafted' },
    name: { pt: 'Barra Recheada de Coco', en: 'Coconut-Stuffed Chocolate Bar' },
    shortDescription: {
      pt: 'Casca de chocolate personalizada generosamente recheada com creme de coco.',
      en: 'Custom chocolate bar shell generously filled with velvety coconut cream.',
    },
    fullDescription: {
      pt: 'Chocolate já é bom — recheado com coco cremoso artesanal fica irresistível. Excelente opção para presentear ou dividir em momentos especiais.',
      en: 'Chocolate is always lovely — filled with homemade creamy coconut it becomes unforgettable. Wonderful for gifting or sharing.',
    },
    flavors: {
      pt: ['Chocolate com recheio cremoso de coco'],
      en: ['Chocolate with creamy coconut filling'],
    },
    servingNote: {
      pt: 'Sob encomenda personalizada',
      en: 'Made to order upon request',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 52%',
  },
  {
    id: 'embalagens-personalizadas',
    category: 'balas',
    image: '/images/instagram/embalagem-adesivo-clean.jpg',
    instagramUrl: 'https://www.instagram.com/alynes_sweet_home/reel/DVB8WlWkcCV/',
    imageAlt: {
      pt: 'Caixas e pacotinhos de balas caramelizadas com adesivo oficial Alyne’s Sweet Home e fita vermelha',
      en: 'Boxes and ribbon bags of caramelized balas sealed with official Alyne’s Sweet Home stickers',
    },
    badge: { pt: 'Para Presentear', en: 'Ready to Gift' },
    name: { pt: 'Caixas & Pacotinhos de Balas', en: 'Gift Bags & Boxes of Balas' },
    shortDescription: {
      pt: 'Apresentação impecável com fita de cetim e selo Alyne’s Sweet Home pronta para presentear.',
      en: 'Thoughtfully packaged with satin ribbon and our official seal, ready for gifting.',
    },
    fullDescription: {
      pt: 'Nossas balas caramelizadas saem embaladas com carinho em caixas transparentes ou pacotinhos com laço de cetim e nosso selo oficial Homemade with love ♡.',
      en: 'Our caramelized balas leave our kitchen wrapped in crystal boxes or ribboned bags sealed with our official Homemade with love ♡ sticker.',
    },
    flavors: {
      pt: ['Coco tradicional', 'Mistas sob consulta'],
      en: ['Classic coconut', 'Custom mix upon request'],
    },
    servingNote: {
      pt: 'Ótima lembrancinha para clientes, amigos e festas',
      en: 'Lovely favor for hosts, friends & celebrations',
    },
    priceNote: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Price upon request via WhatsApp',
    },
    objectPosition: 'center 42%',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-balas',
    linkedSweetId: 'bala-coco-tradicional',
    title: {
      pt: 'Balas Baianas Caramelizadas',
      en: 'Caramelized Balas Baianas',
    },
    subtitle: {
      pt: 'Crocantes por fora, macias por dentro — nossa assinatura em Abington.',
      en: 'Crisp amber caramel outside, soft coconut inside — our Abington signature.',
    },
    archText: {
      pt: 'HOMEMADE WITH LOVE • BALAS BAIANAS • ',
      en: 'HOMEMADE WITH LOVE • CARAMEL BALAS • ',
    },
    mainImage: '/images/instagram/bala-coco-macro.jpg',
    mainImageAlt: {
      pt: 'Bala Baiana de coco caramelizada brilhante da Alyne’s Sweet Home',
      en: 'Glossy golden caramelized Bala Baiana by Alyne’s Sweet Home',
    },
    objectPosition: 'center 52%',
    orbitTopLeft: {
      image: '/images/instagram/bala-coco-aberta.jpg',
      alt: { pt: 'Recheio macio de coco', en: 'Soft coconut center' },
      label: { pt: 'Coco macio', en: 'Soft coconut' },
    },
    orbitBottomRight: {
      image: '/images/instagram/bala-limao.jpg',
      alt: { pt: 'Bala de limão brilhante', en: 'Glossy lime bala' },
      label: { pt: 'Sabor limão', en: 'Lime glaze' },
    },
    palette: {
      bg: '#FBF5EC',
      circleBg: '#EFE0C6',
      archColor: '#9E590D',
      pillBg: '#3B2219',
      pillText: '#FBF7F2',
      haloColor: 'rgba(217, 147, 43, 0.24)',
    },
  },
  {
    id: 'slide-presentes',
    linkedSweetId: 'caixa-coracao-presente',
    title: {
      pt: 'Caixas Presente & Corações',
      en: 'Gift Boxes & Truffled Hearts',
    },
    subtitle: {
      pt: 'Carinho em cada detalhe para datas especiais e lembranças inesquecíveis.',
      en: 'Thoughtful chocolate keepsakes crafted for special dates and gifting.',
    },
    archText: {
      pt: 'HOMEMADE WITH LOVE • DOCES GOURMET • ',
      en: 'CRAFTED WITH LOVE • ARTISAN GIFTS • ',
    },
    mainImage: '/images/instagram/caixa-coracao-logo.jpg',
    mainImageAlt: {
      pt: 'Caixa presenteável com coração lapidado vermelho e logo oficial Alyne’s Sweet Home',
      en: 'Gift box with ruby faceted chocolate heart and Alyne’s Sweet Home seal',
    },
    objectPosition: 'center 55%',
    orbitTopLeft: {
      image: '/images/instagram/docinho-ninho.jpg',
      alt: { pt: 'Docinhos de Leite Ninho com coração', en: 'Heart-stamped Ninho sweets' },
      label: { pt: 'Ninho coração', en: 'Heart Ninho' },
    },
    orbitBottomRight: {
      image: '/images/instagram/bomba-morango.jpg',
      alt: { pt: 'Bomba de morango com chocolate', en: 'Strawberry chocolate bomb' },
      label: { pt: 'Bomba morango', en: 'Berry bomb' },
    },
    palette: {
      bg: '#F8EEF0',
      circleBg: '#EBD3D0',
      archColor: '#9E2335',
      pillBg: '#7A1F2D',
      pillText: '#FBF7F2',
      haloColor: 'rgba(158, 35, 53, 0.20)',
    },
  },
  {
    id: 'slide-sobremesas',
    linkedSweetId: 'pudim-leite-condensado',
    title: {
      pt: 'Pudim & Bolos Brasileiros',
      en: 'Pudim & Brazilian Cakes',
    },
    subtitle: {
      pt: 'O sabor de memória que transforma qualquer mesa em celebração.',
      en: 'Comforting Brazilian classics that turn every table into a celebration.',
    },
    archText: {
      pt: 'SABOR BRASILEIRO • ABINGTON, MA • ',
      en: 'BRAZILIAN SWEETS • ABINGTON, MA • ',
    },
    mainImage: '/images/instagram/pudim-caramelo.jpg',
    mainImageAlt: {
      pt: 'Pudim de leite condensado brasileiro com calda de caramelo brilhante',
      en: 'Classic Brazilian caramel flan pudim glistening with amber syrup',
    },
    objectPosition: 'center 50%',
    orbitTopLeft: {
      image: '/images/instagram/bolo-chocolate-ninho.jpg',
      alt: { pt: 'Bolo de chocolate com Leite Ninho', en: 'Chocolate & Ninho cake cup' },
      label: { pt: 'Choc & Ninho', en: 'Choc & Ninho' },
    },
    orbitBottomRight: {
      image: '/images/instagram/bolo-nuvem.jpg',
      alt: { pt: 'Bolo Nuvem de Ninho', en: 'Bolo Nuvem slice' },
      label: { pt: 'Bolo Nuvem', en: 'Cloud cake' },
    },
    palette: {
      bg: '#F6EDE6',
      circleBg: '#DFC7B8',
      archColor: '#5B3426',
      pillBg: '#3B2219',
      pillText: '#FBF7F2',
      haloColor: 'rgba(108, 74, 61, 0.24)',
    },
  },
];

export const ORDER_OPTIONS: OrderOption[] = [
  {
    id: 'option-sobremesa',
    eyebrow: { pt: 'Para o Dia a Dia', en: 'For Your Table' },
    title: { pt: 'Sobremesas & Pequenos Lotes', en: 'Desserts & Small Batches' },
    description: {
      pt: 'Pudim de leite condensado, Bolo Nuvem, bolo de pote e mousses para adoçar seu fim de semana.',
      en: 'Silky caramel pudim, cloud cake slices, layered cake cups, and summer mousses for your weekend.',
    },
    includes: {
      pt: [
        'Sabores frescos conforme agenda da semana',
        'Retirada combinada em Abington, MA',
        'Atendimento direto em Português ou Inglês',
      ],
      en: [
        'Fresh weekly flavors by availability',
        'Convenient pickup arranged in Abington, MA',
        'Bilingual support in Portuguese or English',
      ],
    },
    image: '/images/instagram/bolo-chocolate-ninho.jpg',
    imageAlt: {
      pt: 'Bolo de chocolate com creme de Leite Ninho',
      en: 'Layered chocolate cake with Leite Ninho cream',
    },
    formOptionValue: 'Sobremesas (Pudim / Bolo / Mousse)',
    suggestedSweetId: 'bolo-chocolate-ninho',
    objectPosition: 'center 52%',
  },
  {
    id: 'option-eventos',
    eyebrow: { pt: 'Mais Procurado', en: 'Most Requested' },
    title: { pt: 'Festas & Eventos', en: 'Parties & Celebrations' },
    description: {
      pt: 'Mesa marcante com nossas Balas Baianas caramelizadas e docinhos gourmet de Leite Ninho.',
      en: 'A memorable dessert table featuring caramelized Balas Baianas and heart-stamped Ninho sweets.',
    },
    includes: {
      pt: [
        'Tradicional de Coco, Ninho com Nutella, Doce de Leite ou Limão',
        'Forminhas delicadas ou embrulho individual',
        'Quantidades sob medida para a sua celebração',
      ],
      en: [
        'Classic Coconut, Ninho & Nutella, Dulce de Leche or Lime',
        'Ruffled party liners or individual wrappers',
        'Custom quantities tailored to your guest list',
      ],
    },
    image: '/images/instagram/bala-bandeja-clean.jpg',
    imageAlt: {
      pt: 'Balas caramelizadas douradas em forminhas brancas prontas para festas',
      en: 'Golden caramelized balas arranged in white ruffled liners ready for events',
    },
    formOptionValue: 'Balas Caramelizadas & Docinhos para Evento',
    suggestedSweetId: 'bala-coco-tradicional',
    objectPosition: 'center 45%',
  },
  {
    id: 'option-presentes',
    eyebrow: { pt: 'Datas Especiais', en: 'Special Occasions' },
    title: { pt: 'Caixas Presenteáveis', en: 'Artisan Gift Boxes' },
    description: {
      pt: 'Corações lapidados, bombas de morango e embalagens com fita de cetim e selo oficial.',
      en: 'Faceted chocolate hearts, strawberry bombs, and satin-ribbon boxes sealed with our brand mark.',
    },
    includes: {
      pt: [
        'Apresentação cuidadosa com laço de cetim',
        'Adesivo oficial Alyne’s Sweet Home',
        'Ideal para Dia das Mães, Natal e agradecimentos',
      ],
      en: [
        'Carefully presented with satin ribbon',
        'Official Alyne’s Sweet Home seal',
        'Thoughtful for holidays, birthdays & thank-yous',
      ],
    },
    image: '/images/instagram/caixa-coracao-logo.jpg',
    imageAlt: {
      pt: 'Caixa presente com coração lapidado vermelho e laço de cetim',
      en: 'Gift box with ruby faceted chocolate heart and satin ribbon',
    },
    formOptionValue: 'Caixa Presenteável / Data Especial',
    suggestedSweetId: 'caixa-coracao-presente',
    objectPosition: 'center 52%',
  },
];

export const VERIFIED_COMMENTS: VerifiedComment[] = [
  {
    id: 'comment-anna',
    handle: '@annakarollynearaujo',
    text: 'Que delícia! Envia um aqui pro Brasil?😍😍',
    postUrl: 'https://www.instagram.com/alynes_sweet_home/p/Dg2woyIEV5B/',
    postLabel: {
      pt: 'Comentário no post Bolo Nuvem',
      en: 'Comment on Cloud Cake post',
    },
    dateLabel: {
      pt: 'Instagram · 12 dez 2026',
      en: 'Instagram · Dec 12, 2026',
    },
  },
  {
    id: 'comment-janini',
    handle: '@janinitailor',
    text: 'Humm quando tiver me fala',
    postUrl: 'https://www.instagram.com/alynes_sweet_home/p/DZ77nRnkT1L/',
    postLabel: {
      pt: 'Comentário no post Bolo de Chocolate com Ninho',
      en: 'Comment on Chocolate & Ninho Cake post',
    },
    dateLabel: {
      pt: 'Instagram · 23 jun 2026',
      en: 'Instagram · Jun 23, 2026',
    },
  },
];

export const INSTAGRAM_HIGHLIGHTS: InstagramHighlight[] = [
  {
    id: 'hl-feedbacks',
    title: { pt: 'Feedbacks', en: 'Feedbacks' },
    url: 'https://www.instagram.com/stories/highlights/17989752329702623/',
    coverImage: '/images/instagram/caixa-coracao-logo.jpg',
  },
  {
    id: 'hl-balas',
    title: { pt: 'Balas', en: 'Balas' },
    url: 'https://www.instagram.com/stories/highlights/18119905354372681/',
    coverImage: '/images/instagram/bala-coco-macro.jpg',
  },
  {
    id: 'hl-docinhos',
    title: { pt: 'Docinhos', en: 'Sweets' },
    url: 'https://www.instagram.com/stories/highlights/17919457400763819/',
    coverImage: '/images/instagram/docinho-ninho.jpg',
  },
  {
    id: 'hl-preparando',
    title: { pt: 'Preparando', en: 'Kitchen' },
    url: 'https://www.instagram.com/stories/highlights/18069222832912938/',
    coverImage: '/images/instagram/bala-calda.jpg',
  },
  {
    id: 'hl-receitas',
    title: { pt: 'Novas receitas', en: 'New treats' },
    url: 'https://www.instagram.com/stories/highlights/18028989010890691/',
    coverImage: '/images/instagram/pudim-caramelo.jpg',
  },
];
