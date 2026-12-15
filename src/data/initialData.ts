import {
  AddonOption,
  MenuItem,
  Order,
  PaymentConfig,
  PrinterConfig,
  StoreConfig,
  TableInfo,
  WhatsAppAutomationConfig,
  WhatsAppThread,
} from '../types';

export const STITCH_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBbVvqvGSAm3lPEGQNVbEYB2IP0L0pQ6rhwVVneuSGX5js9s4QN3tsASits0pJhZMmokzUnYuhw3Q19V0bZZs29YlfgBofGldzCtzjXCYGz48sJZhUpdmyCvNvyjKV3NJ5g1-LJcKEtz4uG6AWrB9IHk4NAj-quN8QNhVZEkwi-un3ZG8fERpX97sECsrcKHH6S2h26dAAV4nRcKTLqRIeK_IUo0lghS-woAD8yuIgksMKdLY1YKXqU',
  heroBurger:
    'https://lh3.googleusercontent.com/aida/ALJJyrDu9crf4lcPNjcX85Oj1tHEJrGL2rZK_xwaevY5HSFaOldh2bcIyANd1fsMZbHtWSNpj8ef-HsmhKpg_4otRyucj-mU4nb-8XXFTo5xPcw3QF4z6PO0IUqetRpmzTrWJuvMQiYDq1D4FKWtAYUpYWv2emr8-bOt4iCFd79_TJ3Z891ARyVEqpmiWmARf9OyagRVfkEsBfGvy2_kva82YiXThj0NyXtOF4jkIPEfZ9U1i1KqBJm_wp6C4BEgLWPr',
  duploBacon:
    'https://lh3.googleusercontent.com/aida/ALJJyrDe9r8-V8Ux1UvZajsice9PHYaOY12bTUuLCUkzbT1UNEPJV9RFpFTs99TjTVGUlH3ZPwu-BNIIjb_p9w_crWXdGDiHtS1M-kNk1tQs_GzHM-h0ZcgEyHF2qH9hsc2Gd42lNgRFYpOIJrauuOLrNCA3-UAuHC1ghAIucmSufXPKWA8yhv5RfyBGXsKZSq9sLzfi0Kw1yPbxoGRWF9rlJU17_sU0ZGCNSvL_8tiesfi8DUltXqaBsGaU6jUwNw',
  smashClassico:
    'https://lh3.googleusercontent.com/aida/ALJJyrDXiMP7DTzhiGEk1Uj53DvYytGtZVS2scsvBS9ecN7Nw3FP3yC6F7SHfnHV0JoHIDAGJqrO-Y2k4cEyclf0AAbN3NsVQmvRb-YcIQzKTtJGSg8oG4sQxhEC-GprYaFoYcINdokhEFPGytOprGOnc9ujpkWD3MRUSmUYphA0mzEA3lnsK0KKWPLGxcwW00IGUWPFV81yhV1QcoJ6G0U5ip9UECk3jXiHT4EW-0252ppXsiC9yhZXSV-NxB9DT_jGwTc',
  costelaBbq:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6fNXV5Hx-vqaQUlV_BP0fWt6Rb5m8smfrEo3tldHvRBSu3UCZW3Hna4Li8hQZ4fz4i1ulTmG4jLdj8U01fxevKrxYBeq9O29yhHKpy8B0Bjn-b0H6w-hC9_hF_9qYsgSDx8b3f8tLPDemUUey2wYeUvJdeHn3InnMu65BP1p_jWbN92r9Sf0dyvhp7CBiIgayjp28qhJGHi_ONtPdMeg3FIm5ewfSabGKz244B5FYSlNsbdpLkfHEHPvtwdI',
  comboCasal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCfM698uwNqs6ANA0XsXTEGdqx0uu0_zUqt2qNLTwq7-ty6c4qAfDVYWOGbqtPtpxtEZjUXo-uV_0BJ5jL3iE_gOH1VE4fFZEk5AxdzuLdga4hAS5-o1m0u6LvyWccTIGe2mhVsKcYfzqIYiDQuQ5myZefn4Ut3En7jfCBL_42YYVVaE1uOIvgDv7o9y1fMiJ_4CGYtkR7FXyrj49_wC2UUhgBbErOR6Crhf7nfYzZ_0ImVmxwE',
  batataCheddar:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_76tX4KiJlBpR5ZzE7IqccS_2KpS0zTZadwGQIbvjCa5n1KPcWG8YRUD5Q_19gXl0jdVpENRwzpbqo4W7jkM8plpcW_0y4qM_3u0PKeQjztd9INcTIZtEKhtqlysOE4z-UlSRC8juuB7bC83cA3j6niHvWt2d6XiSTGxvkApjrLYW3AW2NoBT4ujiuNzojkA0nUXbWsYxeOC8wgqJxUiOaCmLQajVmWDJ-vDzMN1Nowh1WbFl4aDTz3j5vtZWTpA',
  acaiTigela:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-HAr9e0-wOIeWwTdtQjTCMFcYNw1p_bTKG7e8Q6JR3MMBzEHEbtsXHssfh71stoZ-NQDHX3FiyJeXQPlYi0ZoDtSIogegXwb_IGsV_C_-3yudv-a8VByImKu0_ZcFQRYnQPO-3Yrm2WRFEVXvjZBfeI05dkhJ3bACqISoH8W8yi6J7ofFyACLXaES-wG7rxcPUJORq4T42nwmJM7hnqD9O6NqMFQO5OG04qlgAs7ZQNgP1UQs',
};

export const BURGER_ADDONS: AddonOption[] = [
  { id: 'bacon-extra', name: 'Bacon extra crocante', price: 5.0 },
  { id: 'cheddar-extra', name: 'Cheddar cremoso extra', price: 4.5 },
  { id: 'catupiry', name: 'Catupiry original', price: 5.0 },
  { id: 'batata-palha', name: 'Batata palha', price: 3.0 },
  { id: 'milho-verde', name: 'Milho verde', price: 2.5 },
];

export const INITIAL_STORE_CONFIG: StoreConfig = {
  name: 'Braseiro Burger',
  tagline: 'Na brasa desde 2019',
  hoursSummary: 'Hoje até 23:30',
  hoursRange: 'Seg a Dom • 18:00 às 23:30',
  address: 'Rua das Palmeiras, 412 • Centro',
  minOrder: 20,
  deliveryFee: 6.0,
  deliveryEta: '30–45 min',
  pickupEta: '15–20 min',
  isOpen: true,
  theme: 'dark',
  whatsappNumber: '5511999990128',
  phoneNumber: '+551133445566',
  logoUrl: STITCH_IMAGES.logo,
  heroImageUrl: STITCH_IMAGES.heroBurger,
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'smash-classico',
    name: 'Smash Clássico Americano',
    description:
      'Blend 100g prensado na chapa, queijo prato derretido, picles artesanal e molho especial.',
    price: 27.9,
    category: 'hamburgueres',
    categoryLabel: 'Hambúrgueres',
    image: STITCH_IMAGES.smashClassico,
    stock: 4,
    status: 'low',
    addons: BURGER_ADDONS,
  },
  {
    id: 'smash-duplo-salad',
    name: 'Smash Duplo Salada',
    description:
      'Dois smashes 90g na chapa, queijo cheddar, alface americana crocante, tomate fresco e maionese da casa.',
    price: 31.9,
    category: 'hamburgueres',
    categoryLabel: 'Hambúrgueres',
    image: STITCH_IMAGES.heroBurger,
    stock: 22,
    status: 'active',
    addons: BURGER_ADDONS,
  },
  {
    id: 'braseiro-duplo-bacon',
    name: 'Braseiro Duplo Bacon',
    description:
      'Dois blends 160g grelhados na brasa, queijo cheddar cremoso derretido, bacon em tiras crocantes, cebola caramelizada e maionese defumada da casa no pão brioche selado.',
    price: 36.9,
    category: 'artesanais',
    categoryLabel: 'Artesanais',
    image: STITCH_IMAGES.duploBacon,
    stock: 42,
    status: 'active',
    addons: BURGER_ADDONS,
  },
  {
    id: 'costela-bbq',
    name: 'Costela BBQ Artesanal',
    description:
      'Costela bovina desfiada 8h, barbecue rústico, cebola crispy e queijo muçarela.',
    price: 39.9,
    category: 'artesanais',
    categoryLabel: 'Artesanais',
    image: STITCH_IMAGES.costelaBbq,
    stock: 0,
    status: 'paused',
    addons: BURGER_ADDONS,
  },
  {
    id: 'combo-casal',
    name: 'Combo Casal Braseiro',
    description:
      '2 Smash Clássicos + Batata Média + 2 Refrigerantes lata 350ml.',
    price: 79.9,
    category: 'combos',
    categoryLabel: 'Combos',
    image: STITCH_IMAGES.comboCasal,
    stock: 15,
    status: 'active',
    addons: BURGER_ADDONS.slice(0, 3),
  },
  {
    id: 'batata-cheddar-bacon',
    name: 'Batata Cheddar & Bacon',
    description:
      'Porção 400g crocante coberta com cheddar cremoso e cubos de bacon.',
    price: 24.9,
    category: 'porcoes',
    categoryLabel: 'Porções',
    image: STITCH_IMAGES.batataCheddar,
    stock: 18,
    status: 'active',
    addons: [
      { id: 'cheddar-extra', name: 'Cheddar cremoso extra', price: 4.5 },
      { id: 'bacon-extra', name: 'Bacon extra crocante', price: 5.0 },
    ],
  },
  {
    id: 'acai-500ml',
    name: 'Açaí Completo 500ml',
    description:
      'Açaí puro batido com morango fresco, banana, granola crocante e leite condensado.',
    price: 22.0,
    category: 'acai',
    categoryLabel: 'Açaí',
    image: STITCH_IMAGES.acaiTigela,
    stock: 26,
    status: 'active',
    addons: [
      { id: 'leite-ninho', name: 'Leite em pó extra', price: 3.5 },
      { id: 'nutella', name: 'Creme de avelã', price: 6.0 },
      { id: 'morango-extra', name: 'Morango fresco extra', price: 4.0 },
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 128,
    timeLabel: 'AGORA',
    createdAt: '14/12/2026 às 20:14',
    customerName: 'Mariana Oliveira',
    customerPhone: '(11) 98765-4321',
    fulfillment: 'delivery',
    address: 'Rua das Acácias, 245',
    complement: 'Apto 32, Bloco B',
    neighborhood: 'Jardim Paulista',
    paymentMethod: 'pix',
    paymentLabel: 'Pix pago',
    items: [
      {
        name: 'Braseiro Duplo Bacon',
        quantity: 1,
        unitPrice: 46.4,
        details: '+ Bacon extra crocante, + Cheddar cremoso extra',
      },
      {
        name: 'Smash Clássico Americano',
        quantity: 1,
        unitPrice: 27.9,
      },
    ],
    subtotal: 74.3,
    deliveryFee: 6.0,
    total: 80.3,
    status: 'new',
    printed: true,
  },
  {
    id: 129,
    timeLabel: '2 min',
    createdAt: '14/12/2026 às 20:12',
    customerName: 'Bruno Ferreira',
    customerPhone: '(11) 99123-8840',
    fulfillment: 'pickup',
    paymentMethod: 'card',
    paymentLabel: 'Cartão',
    items: [
      {
        name: 'Costela BBQ Artesanal',
        quantity: 1,
        unitPrice: 39.9,
      },
    ],
    subtotal: 39.9,
    deliveryFee: 0,
    total: 39.9,
    status: 'new',
    printed: false,
  },
  {
    id: 127,
    timeLabel: '8 min',
    createdAt: '14/12/2026 às 20:06',
    customerName: 'Lucas Mendes',
    customerPhone: '(11) 97412-3390',
    fulfillment: 'pickup',
    paymentMethod: 'card',
    paymentLabel: 'Cartão',
    items: [
      {
        name: 'Combo Casal Braseiro',
        quantity: 1,
        unitPrice: 79.9,
        details: 'Sem picles',
      },
    ],
    subtotal: 79.9,
    deliveryFee: 0,
    total: 79.9,
    status: 'preparing',
    printed: true,
  },
  {
    id: 126,
    timeLabel: '16 min',
    createdAt: '14/12/2026 às 19:52',
    customerName: 'Carla Souza',
    customerPhone: '(11) 98221-1044',
    fulfillment: 'delivery',
    address: 'Av. Brasil, 890',
    neighborhood: 'Centro',
    paymentMethod: 'pix',
    paymentLabel: 'Pix pago',
    items: [
      { name: 'Batata Cheddar & Bacon', quantity: 1, unitPrice: 24.9 },
      { name: 'Açaí Completo 500ml', quantity: 1, unitPrice: 22.0 },
    ],
    subtotal: 46.9,
    deliveryFee: 6.0,
    total: 52.9,
    status: 'ready',
    printed: true,
  },
  {
    id: 125,
    timeLabel: '34 min',
    createdAt: '14/12/2026 às 19:34',
    customerName: 'Rafael Lima',
    customerPhone: '(11) 99544-7712',
    fulfillment: 'delivery',
    address: 'Rua XV de Novembro, 118',
    neighborhood: 'Vila Nova',
    paymentMethod: 'cash',
    paymentLabel: 'Dinheiro',
    items: [
      { name: 'Combo Casal Braseiro', quantity: 1, unitPrice: 79.9 },
      { name: 'Taxa de entrega', quantity: 1, unitPrice: 6.1 },
    ],
    subtotal: 86.0,
    deliveryFee: 6.0,
    total: 92.0,
    status: 'delivered',
    printed: true,
  },
];

export const INITIAL_TABLES: TableInfo[] = [
  { number: '01', seats: 4, status: 'free', items: [] },
  {
    number: '02',
    seats: 4,
    status: 'occupied',
    occupiedMinutes: 22,
    guestsCount: 3,
    items: [
      { id: 't2-1', name: 'Smash Clássico Americano', quantity: 2, unitPrice: 27.9 },
      { id: 't2-2', name: 'Batata Cheddar & Bacon', quantity: 1, unitPrice: 24.9 },
      { id: 't2-3', name: 'Suco Natural 300ml', quantity: 1, unitPrice: 5.7 },
    ],
  },
  { number: '03', seats: 2, status: 'free', items: [] },
  {
    number: '04',
    seats: 4,
    status: 'occupied',
    occupiedMinutes: 38,
    guestsCount: 4,
    items: [
      {
        id: 't4-1',
        name: 'Braseiro Duplo Bacon',
        quantity: 2,
        unitPrice: 36.9,
        note: 'Sem cebola',
      },
      { id: 't4-2', name: 'Batata Cheddar & Bacon', quantity: 1, unitPrice: 24.9 },
      { id: 't4-3', name: 'Refrigerante Lata 350ml', quantity: 2, unitPrice: 8.0 },
    ],
  },
  { number: '05', seats: 4, status: 'free', items: [] },
  {
    number: '06',
    seats: 2,
    status: 'occupied',
    occupiedMinutes: 14,
    guestsCount: 2,
    items: [
      { id: 't6-1', name: 'Braseiro Duplo Bacon', quantity: 1, unitPrice: 36.9 },
      { id: 't6-2', name: 'Batata Cheddar & Bacon', quantity: 1, unitPrice: 25.1 },
    ],
  },
  { number: '07', seats: 6, status: 'free', items: [] },
  { number: '08', seats: 4, status: 'free', items: [] },
  {
    number: '09',
    seats: 6,
    status: 'occupied',
    occupiedMinutes: 51,
    guestsCount: 5,
    items: [
      { id: 't9-1', name: 'Combo Casal Braseiro', quantity: 1, unitPrice: 79.9 },
      { id: 't9-2', name: 'Braseiro Duplo Bacon', quantity: 1, unitPrice: 36.9 },
      { id: 't9-3', name: 'Açaí Completo 500ml', quantity: 1, unitPrice: 28.7 },
    ],
  },
  { number: '10', seats: 4, status: 'free', items: [] },
  {
    number: '11',
    seats: 4,
    status: 'occupied',
    occupiedMinutes: 19,
    guestsCount: 2,
    items: [
      { id: 't11-1', name: 'Braseiro Duplo Bacon', quantity: 2, unitPrice: 37.0 },
    ],
  },
  { number: '12', seats: 8, status: 'free', items: [] },
];

export const INITIAL_WHATSAPP_THREADS: WhatsAppThread[] = [
  {
    id: 'wa-128',
    customerName: 'Mariana Oliveira',
    customerPhone: '(11) 98765-4321',
    orderNumber: 128,
    previewText: 'Pedido #128 • R$ 80,30',
    lastTime: '20:14',
    messages: [
      {
        id: 'm-128-1',
        sender: 'system',
        title: 'Novo pedido #128 recebido',
        text: 'Cliente: Mariana Oliveira\nEntrega: Rua das Acácias, 245, Apto 32 — Jardim Paulista\nItens:\n• 1x Braseiro Duplo Bacon (+ Bacon extra, + Cheddar)\n• 1x Smash Clássico Americano\nPagamento: Pix pago\nTotal: R$ 80,30',
        time: '20:14',
      },
      {
        id: 'm-128-2',
        sender: 'merchant',
        text: 'Olá, Mariana! Recebemos o seu pedido #128 (R$ 80,30) no Braseiro Burger. Já foi para a chapa! Previsão de entrega: 30–45 min.',
        time: '20:14',
        meta: 'Enviado automaticamente',
      },
    ],
  },
  {
    id: 'wa-127',
    customerName: 'Lucas Mendes',
    customerPhone: '(11) 97412-3390',
    orderNumber: 127,
    previewText: 'Pedido #127 • Preparando',
    lastTime: '20:06',
    messages: [
      {
        id: 'm-127-1',
        sender: 'system',
        title: 'Novo pedido #127 recebido',
        text: 'Cliente: Lucas Mendes\nRetirada no balcão\nItens:\n• 1x Combo Casal Braseiro (Sem picles)\nPagamento: Cartão\nTotal: R$ 79,90',
        time: '20:06',
      },
      {
        id: 'm-127-2',
        sender: 'merchant',
        text: 'Olá, Lucas! Seu pedido #127 (R$ 79,90) está em preparo na chapa. Previsão de retirada: 15–20 min.',
        time: '20:06',
        meta: 'Enviado automaticamente',
      },
    ],
  },
  {
    id: 'wa-126',
    customerName: 'Carla Souza',
    customerPhone: '(11) 98221-1044',
    orderNumber: 126,
    previewText: 'Pedido #126 • Saiu para entrega',
    lastTime: '19:52',
    messages: [
      {
        id: 'm-126-1',
        sender: 'system',
        title: 'Novo pedido #126 recebido',
        text: 'Cliente: Carla Souza\nEntrega: Av. Brasil, 890 — Centro\nItens:\n• 1x Batata Cheddar & Bacon\n• 1x Açaí Completo 500ml\nPagamento: Pix pago\nTotal: R$ 52,90',
        time: '19:52',
      },
      {
        id: 'm-126-2',
        sender: 'merchant',
        text: 'Carla, boas notícias! Seu pedido #126 acabou de sair para entrega.',
        time: '20:05',
        meta: 'Enviado automaticamente',
      },
    ],
  },
];

export const INITIAL_PAYMENT_CONFIG: PaymentConfig = {
  pixEnabled: true,
  cardEnabled: true,
  cashEnabled: true,
  pixKey: 'pix@braseiroburger.com.br',
};

export const INITIAL_PRINTER_CONFIG: PrinterConfig = {
  name: 'Impressora Térmica 80mm',
  location: 'Cozinha Principal • USB / Rede Local',
  online: true,
  autoPrint: true,
  recentLogs: [
    { orderId: 128, time: '20:14', status: 'Impresso' },
    { orderId: 127, time: '20:06', status: 'Impresso' },
    { orderId: 126, time: '19:52', status: 'Impresso' },
  ],
};

export const INITIAL_WHATSAPP_AUTOMATION: WhatsAppAutomationConfig = {
  connected: true,
  autoConfirm: true,
  notifyOutForDelivery: true,
  sendLinkAfterHours: false,
  template:
    'Olá, {cliente}! Recebemos seu pedido #{numero} ({total}). Previsão: {tempo}.',
};

export const HOURLY_SALES_DATA = [
  { hour: '18h', value: 210, heightPx: 56, opacityClass: 'bg-light-primary/25', peak: false },
  { hour: '19h', value: 390, heightPx: 96, opacityClass: 'bg-light-primary/45', peak: false },
  { hour: '20h', value: 740, heightPx: 152, opacityClass: 'bg-light-primary', peak: true },
  { hour: '21h', value: 820, heightPx: 168, opacityClass: 'bg-light-primary', peak: true },
  { hour: '22h', value: 460, heightPx: 112, opacityClass: 'bg-light-primary/60', peak: false },
  { hour: '23h', value: 225, heightPx: 64, opacityClass: 'bg-light-primary/30', peak: false },
];

export const MARMITA_SIZES = [
  { id: 'P', name: 'Pequena (400g)', desc: 'Ideal para uma refeição leve', price: 22.9 },
  { id: 'M', name: 'Média (600g)', desc: 'A mais pedida do dia', price: 27.9 },
  { id: 'G', name: 'Grande (800g)', desc: 'Caprichada com porção extra', price: 33.9 },
];

export const MARMITA_BASES = [
  { id: 'branco-carioca', name: 'Arroz branco + Feijão carioca', desc: 'Tempero caseiro na hora' },
  { id: 'integral-preto', name: 'Arroz integral + Feijão preto', desc: 'Leve e nutritivo' },
  { id: 'baiao', name: 'Baião de dois cremoso', desc: 'Com queijo coalho e cheiro-verde' },
  { id: 'sem-feijao', name: 'Apenas arroz branco soltinho', desc: 'Sem feijão' },
];

export const MARMITA_PROTEINS = [
  { id: 'contra-file', name: 'Contra-filé na brasa', desc: '150g suculento com sal de parrilla', extra: 4.0 },
  { id: 'frango-grelhado', name: 'Filé de frango grelhado', desc: 'Marinado no limão e ervas', extra: 0 },
  { id: 'bife-acebolado', name: 'Bife acebolado na chapa', desc: 'Cebola caramelizada no shoyu', extra: 2.0 },
  { id: 'cupim-desfiado', name: 'Cupim assado lentamente', desc: 'Desfiando no próprio molho', extra: 5.0 },
];

export const MARMITA_SIDES = [
  { id: 'batata-frita', name: 'Batata frita rústica' },
  { id: 'farofa-bacon', name: 'Farofa crocante com bacon' },
  { id: 'pure-batata', name: 'Purê de batata cremoso' },
  { id: 'salada-mix', name: 'Salada verde + tomate' },
  { id: 'ovo-frito', name: 'Ovo frito gema mole' },
  { id: 'banana-milanesa', name: 'Banana à milanesa' },
];

export function formatBRL(value: number): string {
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}
