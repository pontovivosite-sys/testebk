export type StoreTheme = 'dark' | 'light';

export type AppMode = 'store' | 'admin' | 'onboarding';

export type StoreView = 'home' | 'menu' | 'marmita' | 'checkout' | 'confirmation' | 'states';

export type AdminView =
  | 'dashboard'
  | 'orders'
  | 'tables'
  | 'inventory'
  | 'whatsapp'
  | 'payments'
  | 'printer'
  | 'customization';

export type MenuCategoryId =
  | 'hamburgueres'
  | 'artesanais'
  | 'combos'
  | 'porcoes'
  | 'acai';

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  categoryLabel: string;
  image: string;
  stock: number;
  status: 'active' | 'low' | 'paused';
  addons?: AddonOption[];
}

export interface CartItem {
  uid: string;
  itemId: string;
  name: string;
  basePrice: number;
  addons: AddonOption[];
  note?: string;
  quantity: number;
  unitPrice: number;
  marmitaSummary?: string;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'pix' | 'card' | 'cash';
export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';

export interface OrderItemLine {
  name: string;
  quantity: number;
  unitPrice: number;
  details?: string;
}

export interface Order {
  id: number;
  timeLabel: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentType;
  address?: string;
  neighborhood?: string;
  complement?: string;
  paymentMethod: PaymentMethod;
  paymentLabel: string;
  changeFor?: string;
  items: OrderItemLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  printed?: boolean;
}

export interface TableItemLine {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  note?: string;
}

export interface TableInfo {
  number: string;
  seats: number;
  status: 'free' | 'occupied';
  occupiedMinutes?: number;
  guestsCount?: number;
  items: TableItemLine[];
}

export interface WhatsAppMessage {
  id: string;
  sender: 'system' | 'merchant' | 'customer';
  title?: string;
  text: string;
  time: string;
  meta?: string;
}

export interface WhatsAppThread {
  id: string;
  customerName: string;
  customerPhone: string;
  orderNumber: number;
  previewText: string;
  lastTime: string;
  messages: WhatsAppMessage[];
}

export interface StoreConfig {
  name: string;
  tagline: string;
  hoursSummary: string;
  hoursRange: string;
  address: string;
  minOrder: number;
  deliveryFee: number;
  deliveryEta: string;
  pickupEta: string;
  isOpen: boolean;
  theme: StoreTheme;
  whatsappNumber: string;
  phoneNumber: string;
  logoUrl: string;
  heroImageUrl: string;
}

export interface PaymentConfig {
  pixEnabled: boolean;
  cardEnabled: boolean;
  cashEnabled: boolean;
  pixKey: string;
}

export interface PrinterConfig {
  name: string;
  location: string;
  online: boolean;
  autoPrint: boolean;
  recentLogs: { orderId: number; time: string; status: 'Impresso' | 'Teste' }[];
}

export interface WhatsAppAutomationConfig {
  connected: boolean;
  autoConfirm: boolean;
  notifyOutForDelivery: boolean;
  sendLinkAfterHours: boolean;
  template: string;
}
