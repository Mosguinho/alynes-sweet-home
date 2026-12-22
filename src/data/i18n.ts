import { Locale, OrderFormState, SelectedSweet } from '../types';
import { BRAND_INFO, SWEETS_CATALOG } from './catalog';

export const UI_COPY = {
  pt: {
    skipToContent: 'Pular para o conteúdo principal',
    nav: {
      signature: 'Assinatura',
      portfolio: 'Portfólio',
      about: 'A Alyne',
      faq: 'Dúvidas',
      menuBtn: 'Cardápio',
      orderBtn: 'Encomendar',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      langSwitch: 'Mudar idioma para Inglês',
    },
    hero: {
      eyebrow: 'Abington, MA · Homemade with love ♡',
      lead: 'Bolos, pudim cremoso, docinhos de Leite Ninho, bomba de morango, caixas presenteáveis e balas caramelizadas feitos em pequenos lotes para cada ocasião especial.',
      storySwitcherLabel: 'Escolha uma linha de doces',
      textureToggleLabel: 'Textura & detalhe',
      prev: 'Anterior',
      next: 'Próximo',
      pauseMotion: 'Pausar brilho',
      resumeMotion: 'Ativar brilho',
      viewDetails: 'Conhecer este doce',
      orderCta: 'Montar minha encomenda',
      exploreCta: 'Explorar criações',
    },
    showcase: {
      eyebrow: 'Curadoria da cozinha',
      titleStart: 'Destaques &',
      titleEnd: 'Lookbook',
      subtitle: 'Navegue no seu ritmo, abra cada foto para ver detalhes e selecione suas referências para levar direto ao WhatsApp.',
      viewMenuShort: 'Ver cardápio completo',
      lookbookEyebrow: 'Trilho manual',
      lookbookTitle: 'Mais criações artesanais',
      details: 'Ver detalhes',
      select: 'Selecionar',
      selected: 'Selecionado',
      scrollPrev: 'Ver criações anteriores',
      scrollNext: 'Ver próximas criações',
    },
    marquee: {
      eyebrow: 'Encante-se com nossos',
      titleStart: 'DOCES',
      titleEnd: 'ASSINATURA',
      subtitle: 'Escolha suas referências favoritas para incluir diretamente na sua mensagem de WhatsApp.',
      pause: 'Pausar esteira',
      resume: 'Retomar esteira',
      viewMenu: 'Ver Cardápio Completo (Sabores & Doces)',
      details: 'Ver detalhes',
      select: 'Selecionar',
      selected: 'Selecionado',
      scrollPrev: 'Rolar vitrine para esquerda',
      scrollNext: 'Rolar vitrine para direita',
    },
    editorial: {
      eyebrow: 'Confeitaria Afetiva Brasileira',
      headline: 'Sabor de verdade, feito à mão em pequenos lotes em Abington.',
      marqueeLine: 'HOMEMADE WITH LOVE · ABINGTON, MA · DOCES GOURMET · ',
      quote: '“Dos docinhos de Leite Ninho às bombas de morango, pudim e caixas presenteáveis — cada detalhe leva o cuidado que transforma um momento simples em lembrança.”',
      notes: [
        { label: 'Produção', value: 'Pequenos lotes frescos sob encomenda' },
        { label: 'Variedade', value: 'Bolos, docinhos, presentes e balas' },
        { label: 'Atendimento', value: 'Português & Inglês via WhatsApp' },
      ],
      cta: 'Montar minha encomenda',
    },
    differentials: {
      eyebrow: 'Pura Indulgência',
      titleStart: 'ESCOLHA COMO',
      titleEnd: 'ADOÇAR SEU DIA',
      orderThis: 'Selecionar esta opção',
      highlightsTitle: 'Por que escolher a Alyne’s Sweet Home',
      pillars: [
        {
          title: 'Produção Artesanal',
          text: 'Cada bala, docinho e sobremesa é preparado em pequenos lotes na cozinha da Alyne.',
        },
        {
          title: 'Caramelo no Ponto',
          text: 'Nossa assinatura: casquinha fina, brilhante e crocante por fora, cremosa por dentro.',
        },
        {
          title: 'Cuidado para Presentear',
          text: 'Caixas, laços de cetim e o selo oficial Alyne’s Sweet Home para ocasiões especiais.',
        },
        {
          title: 'Atendimento Bilíngue',
          text: 'Combinamos sabores, datas e retirada direto no WhatsApp em Português ou Inglês.',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Direto do nosso Instagram',
      titleStart: 'PORTFÓLIO',
      titleEnd: 'ARTESANAL',
      subtitle: 'Clique em qualquer doce para ver a foto ampliada, acessar a publicação original e incluir na sua solicitação.',
      filters: {
        all: 'Todos',
        balas: 'Balas Caramelizadas',
        bolos: 'Bolos & Sobremesas',
        docinhos: 'Docinhos & Presentes',
      },
      viewPost: 'Ver no Instagram',
      openLightbox: 'Ampliar foto',
    },
    about: {
      eyebrow: 'Quem faz cada doce',
      title: 'Uma apaixonada por doces vivendo nos EUA',
      bio: '“Levando sabor e um toque único de doçura pra cada ocasião.” Em Abington, Massachusetts, Alyne prepara artesanalmente balas caramelizadas, docinhos de Leite Ninho, bolos e sobremesas com o carinho das receitas brasileiras.',
      signature: 'ALYNE · ABINGTON, MA',
      highlightsLabel: 'Destaques no Instagram',
      followInstagram: 'Seguir @alynes_sweet_home',
    },
    proof: {
      eyebrow: 'Comunidade & Transparência',
      titleStart: 'PROVAS',
      titleEnd: 'REAIS',
      subtitle: 'Mantemos apenas registros verificáveis publicados no nosso Instagram. Confira os comentários reais e acesse os destaques salvos.',
      feedbackCardTitle: 'Destaque “Feedbacks”',
      feedbackCardDesc: 'Veja os relatos e reações de clientes salvos diretamente no perfil oficial @alynes_sweet_home.',
      openHighlights: 'Abrir destaque no Instagram',
      viewCommentPost: 'Ver publicação original',
      stats: [
        { value: '28', label: 'Publicações reais no feed' },
        { value: 'PT · EN', label: 'Atendimento bilíngue' },
        { value: 'Abington', label: 'Massachusetts · EUA' },
      ],
    },
    faq: {
      eyebrow: 'Tire suas dúvidas',
      titleStart: 'PERGUNTAS',
      titleEnd: 'FREQUENTES',
      items: [
        {
          q: 'Como funciona para fazer uma encomenda?',
          a: 'Escolha seus doces favoritos aqui no site (ou conte o que procura no formulário) e clique em “Solicitar no WhatsApp”. Combinamos sabores, quantidade, valor e retirada diretamente pela conversa.',
        },
        {
          q: 'Os preços estão listados no site?',
          a: 'Não publicamos tabela fixa online porque cada encomenda varia conforme sabores, formato (individual, bandeja ou caixa presente) e quantidade. Enviamos o orçamento personalizado rapidinho pelo WhatsApp.',
        },
        {
          q: 'Onde fica a Alyne’s Sweet Home?',
          a: 'Estamos em Abington, Massachusetts (EUA). Os detalhes de retirada ou disponibilidade para a região são combinados diretamente após o contato.',
        },
        {
          q: 'Vocês atendem em Português e em Inglês?',
          a: 'Sim! Você pode conversar conosco em Português ou Inglês tanto pelo WhatsApp (+1 857-272-6742) quanto pelo Direct do Instagram @alynes_sweet_home.',
        },
        {
          q: 'Quais sabores de Bala Caramelizada existem?',
          a: 'No nosso Instagram já produzimos Tradicional de Coco, Ninho com Nutella, Ninho com Doce de Leite e Limão — além de edições sazonais como Natal.',
        },
        {
          q: 'É possível encomendar para festas e datas comemorativas?',
          a: 'Sim! Preparamos balas e docinhos para eventos e caixas presenteáveis para datas especiais. Como produzimos em lotes artesanais, recomendamos consultar disponibilidade com antecedência.',
        },
      ],
    },
    order: {
      eyebrow: 'Orçamento personalizado',
      titleStart: 'FAÇA SEU',
      titleEnd: 'PEDIDO',
      subtitle: 'Encomendas sob medida em Abington, MA · Confirmação rápida e atendimento direto via WhatsApp.',
      selectedTitle: 'Doces selecionados',
      selectedEmpty: 'Nenhum doce selecionado ainda — você pode escolher na vitrine ou descrever abaixo.',
      addQuickLabel: 'Adicionar rápido:',
      removeItem: 'Remover',
      nameLabel: 'Seu nome *',
      namePlaceholder: 'Ex: Maria Silva',
      nameError: 'Por favor, informe seu nome para personalizar a mensagem.',
      occasionLabel: 'Tipo de encomenda',
      occasionPlaceholder: 'Selecione uma opção',
      occasionOptions: [
        'Balas Caramelizadas & Docinhos para Evento',
        'Sobremesas (Pudim / Bolo / Mousse)',
        'Caixa Presenteável / Data Especial',
        'Encomenda para Presente ou Degustação',
        'Outro pedido personalizado',
      ],
      dateLabel: 'Data desejada (opcional)',
      quantityLabel: 'Quantidade (opcional)',
      quantityPlaceholder: 'Ex: 25 unidades ou 1 pudim',
      notesLabel: 'Sabores, detalhes ou observações',
      notesPlaceholder: 'Conte os sabores preferidos, se prefere embalagens individuais ou para mesa de festa...',
      previewLabel: 'Prévia da mensagem para o WhatsApp',
      submitBtn: 'Solicitar no WhatsApp',
      copyBtn: 'Copiar mensagem',
      copiedBtn: 'Mensagem copiada!',
      confirmNote: 'Ao clicar acima, o WhatsApp abrirá com sua mensagem preenchida (incluindo os links dos posts escolhidos). A disponibilidade e o valor final são confirmados diretamente pela Alyne.',
    },
    footer: {
      subtitle: 'Doces Gourmet Brasileiros · Abington, MA · EUA',
      quickLinks: 'Navegação',
      contactTitle: 'Contato direto',
      rights: 'Feito artesanalmente em Abington, MA.',
      backToTop: 'Voltar ao topo',
      notePrice: 'Valores e retirada combinados via WhatsApp',
    },
    modals: {
      close: 'Fechar janela',
      selectFlavor: 'Escolha o sabor ou formato de referência',
      addToOrder: 'Selecionar para WhatsApp',
      alreadySelected: 'Remover da seleção',
      goToOrderForm: 'Finalizar no formulário',
      viewOriginalPost: 'Ver publicação original no Instagram',
      menuTitle: 'CARDÁPIO ARTESANAL',
      menuSubtitle: 'Todos os doces verificados do nosso Instagram · Valores sob consulta via WhatsApp',
      tabs: {
        all: 'Todos',
        balas: 'Balas Caramelizadas',
        bolos: 'Bolos & Sobremesas',
        docinhos: 'Docinhos & Presentes',
      },
      orderViaWhatsapp: 'Consultar no WhatsApp',
    },
    floating: {
      selectedCount: (n: number) => (n === 1 ? '1 doce selecionado' : `${n} doces selecionados`),
      reviewBtn: 'Ir para pedido',
      whatsappAria: 'Falar no WhatsApp da Alyne’s Sweet Home',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      signature: 'Signature',
      portfolio: 'Portfolio',
      about: 'About',
      faq: 'FAQ',
      menuBtn: 'Menu',
      orderBtn: 'Order',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langSwitch: 'Switch language to Portuguese',
    },
    hero: {
      eyebrow: 'Abington, MA · Homemade with love ♡',
      lead: 'Layered cakes, silky pudim, heart-stamped Leite Ninho sweets, strawberry chocolate bombs, gift boxes, and caramelized balas crafted in small batches.',
      storySwitcherLabel: 'Choose a sweet collection',
      textureToggleLabel: 'Texture & detail',
      prev: 'Previous',
      next: 'Next',
      pauseMotion: 'Pause glow',
      resumeMotion: 'Resume glow',
      viewDetails: 'Explore this sweet',
      orderCta: 'Start my inquiry',
      exploreCta: 'Explore creations',
    },
    showcase: {
      eyebrow: 'Kitchen curation',
      titleStart: 'Highlights &',
      titleEnd: 'Lookbook',
      subtitle: 'Browse at your own pace, open any photo for details, and pick your favorites to include in your WhatsApp message.',
      viewMenuShort: 'View full menu',
      lookbookEyebrow: 'Manual rail',
      lookbookTitle: 'More handcrafted treats',
      details: 'View details',
      select: 'Select',
      selected: 'Selected',
      scrollPrev: 'Previous creations',
      scrollNext: 'Next creations',
    },
    marquee: {
      eyebrow: 'Discover our',
      titleStart: 'SIGNATURE',
      titleEnd: 'SWEETS',
      subtitle: 'Pick your favorite treats to carry them right into your WhatsApp inquiry with original post links.',
      pause: 'Pause reel',
      resume: 'Resume reel',
      viewMenu: 'View Full Menu (Flavors & Treats)',
      details: 'View details',
      select: 'Select',
      selected: 'Selected',
      scrollPrev: 'Scroll showcase left',
      scrollNext: 'Scroll showcase right',
    },
    editorial: {
      eyebrow: 'Artisan Brazilian Confections',
      headline: 'Genuine flavor, handcrafted in small batches in Abington.',
      marqueeLine: 'HOMEMADE WITH LOVE · ABINGTON, MA · ARTISAN SWEETS · ',
      quote: '“From heart-stamped Leite Ninho sweets and strawberry bombs to pudim and ribboned gift boxes — every detail turns a gathering into a warm memory.”',
      notes: [
        { label: 'Craft', value: 'Fresh small batches made to order' },
        { label: 'Variety', value: 'Cakes, brigadeiros, gifts & balas' },
        { label: 'Service', value: 'English & Portuguese via WhatsApp' },
      ],
      cta: 'Build my inquiry',
    },
    differentials: {
      eyebrow: 'Pure Indulgence',
      titleStart: 'CHOOSE HOW TO',
      titleEnd: 'SWEETEN YOUR DAY',
      orderThis: 'Select this option',
      highlightsTitle: 'Why Alyne’s Sweet Home',
      pillars: [
        {
          title: 'Small-Batch Craft',
          text: 'Every bala, brigadeiro, and dessert is handmade fresh in Alyne’s kitchen.',
        },
        {
          title: 'Signature Caramel Crunch',
          text: 'Our trademark glossy amber shell: delicately crisp outside, soft and creamy inside.',
        },
        {
          title: 'Gift-Ready Presentation',
          text: 'Satin ribbons, crystal boxes, and the official Alyne’s Sweet Home seal.',
        },
        {
          title: 'Bilingual Care',
          text: 'Easy ordering in English or Portuguese directly on WhatsApp.',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Straight from Instagram',
      titleStart: 'ARTISAN',
      titleEnd: 'PORTFOLIO',
      subtitle: 'Click any treat to enlarge the photo, visit the original Instagram post, and add it to your WhatsApp request.',
      filters: {
        all: 'All',
        balas: 'Caramelized Balas',
        bolos: 'Cakes & Desserts',
        docinhos: 'Sweets & Gifts',
      },
      viewPost: 'View on Instagram',
      openLightbox: 'Enlarge photo',
    },
    about: {
      eyebrow: 'The maker behind every sweet',
      title: 'A dessert lover crafting Brazilian warmth in the USA',
      bio: '“Bringing flavor and a unique touch of sweetness to every occasion.” From Abington, Massachusetts, Alyne handcrafts caramelized balas, heart-stamped Leite Ninho sweets, cakes, and classic pudim with homemade Brazilian affection.',
      signature: 'ALYNE · ABINGTON, MA',
      highlightsLabel: 'Instagram Highlights',
      followInstagram: 'Follow @alynes_sweet_home',
    },
    proof: {
      eyebrow: 'Community & Authenticity',
      titleStart: 'VERIFIED',
      titleEnd: 'LOVE',
      subtitle: 'We only feature real, verifiable notes from our Instagram feed. Browse the original comments and visit our saved Feedbacks highlight.',
      feedbackCardTitle: '“Feedbacks” Highlight',
      feedbackCardDesc: 'Read customer messages and reactions saved directly on the official @alynes_sweet_home Instagram profile.',
      openHighlights: 'Open Instagram Highlight',
      viewCommentPost: 'View original post',
      stats: [
        { value: '28', label: 'Real feed posts' },
        { value: 'PT · EN', label: 'Bilingual service' },
        { value: 'Abington', label: 'Massachusetts · USA' },
      ],
    },
    faq: {
      eyebrow: 'Good to know',
      titleStart: 'FREQUENTLY',
      titleEnd: 'ASKED QUESTIONS',
      items: [
        {
          q: 'How do I place an order?',
          a: 'Select your favorite sweets anywhere on the site (or tell us what you have in mind in the form) and click “Send on WhatsApp”. We confirm flavors, quantity, pricing, and pickup directly in chat.',
        },
        {
          q: 'Are prices listed on the website?',
          a: 'We don’t publish fixed prices online since each order depends on flavors, packaging (individual vs. party tray vs. gift box), and quantity. We send a quick personalized quote via WhatsApp.',
        },
        {
          q: 'Where is Alyne’s Sweet Home located?',
          a: 'We are based in Abington, Massachusetts (USA). Pickup timing and local availability are arranged directly with you after messaging.',
        },
        {
          q: 'Do you speak both English and Portuguese?',
          a: 'Yes! Feel free to reach out in English or Portuguese on WhatsApp (+1 857-272-6742) or Instagram DM @alynes_sweet_home.',
        },
        {
          q: 'Which Caramelized Bala flavors do you make?',
          a: 'Our Instagram showcases Classic Coconut, Leite Ninho with Nutella, Leite Ninho with Dulce de Leche, and Lime — plus seasonal editions like holiday boxes.',
        },
        {
          q: 'Can I request sweets for parties and special holidays?',
          a: 'Yes! We craft event assortments and ribboned gift boxes for special occasions. Because everything is made in small batches, reaching out ahead of time is recommended.',
        },
      ],
    },
    order: {
      eyebrow: 'Personalized inquiry',
      titleStart: 'REQUEST',
      titleEnd: 'YOUR ORDER',
      subtitle: 'Made-to-order Brazilian sweets in Abington, MA · Fast confirmation directly on WhatsApp.',
      selectedTitle: 'Selected treats',
      selectedEmpty: 'No treats selected yet — feel free to pick from the showcase or describe what you’d like below.',
      addQuickLabel: 'Quick add:',
      removeItem: 'Remove',
      nameLabel: 'Your name *',
      namePlaceholder: 'e.g., Sarah Miller',
      nameError: 'Please enter your name so we can personalize your message.',
      occasionLabel: 'Order type',
      occasionPlaceholder: 'Choose an option',
      occasionOptions: [
        'Caramelized Balas & Event Sweets',
        'Desserts (Pudim / Cake / Mousse)',
        'Gift Box / Special Occasion',
        'Personal Treat or Tasting',
        'Other custom request',
      ],
      dateLabel: 'Preferred date (optional)',
      quantityLabel: 'Quantity (optional)',
      quantityPlaceholder: 'e.g., 25 pieces or 1 whole pudim',
      notesLabel: 'Flavors, notes or references',
      notesPlaceholder: 'Share favorite flavors, individual wrapping preference, or event details...',
      previewLabel: 'WhatsApp message preview',
      submitBtn: 'Request on WhatsApp',
      copyBtn: 'Copy message',
      copiedBtn: 'Message copied!',
      confirmNote: 'Clicking above opens WhatsApp with your message pre-filled (including the links to the posts you selected). Availability and final quote are confirmed directly with Alyne.',
    },
    footer: {
      subtitle: 'Brazilian Gourmet Sweets · Abington, MA · USA',
      quickLinks: 'Navigation',
      contactTitle: 'Direct contact',
      rights: 'Handcrafted with love in Abington, MA.',
      backToTop: 'Back to top',
      notePrice: 'Pricing & pickup confirmed via WhatsApp',
    },
    modals: {
      close: 'Close dialog',
      selectFlavor: 'Choose a flavor or reference style',
      addToOrder: 'Select for WhatsApp',
      alreadySelected: 'Remove selection',
      goToOrderForm: 'Go to order form',
      viewOriginalPost: 'View original Instagram post',
      menuTitle: 'ARTISAN MENU',
      menuSubtitle: 'All verified creations from our Instagram · Quotes confirmed via WhatsApp',
      tabs: {
        all: 'All',
        balas: 'Caramelized Balas',
        bolos: 'Cakes & Desserts',
        docinhos: 'Sweets & Gifts',
      },
      orderViaWhatsapp: 'Inquire on WhatsApp',
    },
    floating: {
      selectedCount: (n: number) => (n === 1 ? '1 sweet selected' : `${n} sweets selected`),
      reviewBtn: 'Review inquiry',
      whatsappAria: 'Message Alyne’s Sweet Home on WhatsApp',
    },
  },
} as const;

export function buildWhatsAppOrderMessage(
  locale: Locale,
  form: OrderFormState,
  selected: SelectedSweet[]
): string {
  const isPt = locale === 'pt';
  const lines: string[] = [];

  if (isPt) {
    lines.push(`Olá Alyne! Tudo bem? Gostaria de consultar uma encomenda na *Alyne's Sweet Home*.`);
    if (form.name.trim()) lines.push(`\n*Nome:* ${form.name.trim()}`);
    if (form.occasion) lines.push(`*Tipo de encomenda:* ${form.occasion}`);
    if (form.eventDate) lines.push(`*Data desejada:* ${form.eventDate}`);
    if (form.quantity.trim()) lines.push(`*Quantidade estimada:* ${form.quantity.trim()}`);
  } else {
    lines.push(`Hi Alyne! I would love to inquire about an order from *Alyne's Sweet Home*.`);
    if (form.name.trim()) lines.push(`\n*Name:* ${form.name.trim()}`);
    if (form.occasion) lines.push(`*Order type:* ${form.occasion}`);
    if (form.eventDate) lines.push(`*Preferred date:* ${form.eventDate}`);
    if (form.quantity.trim()) lines.push(`*Estimated quantity:* ${form.quantity.trim()}`);
  }

  if (selected.length > 0) {
    lines.push(isPt ? `\n*Doces selecionados:*` : `\n*Selected treats:*`);
    selected.forEach((sel) => {
      const sweet = SWEETS_CATALOG.find((item) => item.id === sel.id);
      if (!sweet) return;
      const flavorPart = sel.flavor ? ` (${sel.flavor})` : '';
      lines.push(`- ${sweet.name[locale]}${flavorPart}`);
      lines.push(`  ${sweet.instagramUrl}`);
    });
  }

  if (form.notes.trim()) {
    lines.push(isPt ? `\n*Detalhes:* ${form.notes.trim()}` : `\n*Details:* ${form.notes.trim()}`);
  }

  lines.push(
    isPt
      ? `\nPoderia confirmar disponibilidade, valores e retirada em Abington, MA? Obrigado(a)!`
      : `\nCould you please confirm availability, pricing, and pickup in Abington, MA? Thank you!`
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
