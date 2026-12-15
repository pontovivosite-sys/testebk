import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_PAYMENT_CONFIG,
  INITIAL_PRINTER_CONFIG,
  INITIAL_STORE_CONFIG,
  INITIAL_TABLES,
  INITIAL_WHATSAPP_AUTOMATION,
  INITIAL_WHATSAPP_THREADS,
} from '../data/initialData';
import {
  AddonOption,
  AdminView,
  AppMode,
  CartItem,
  FulfillmentType,
  MenuItem,
  Order,
  OrderStatus,
  PaymentConfig,
  PaymentMethod,
  PrinterConfig,
  StoreConfig,
  StoreTheme,
  StoreView,
  TableInfo,
  WhatsAppAutomationConfig,
  WhatsAppThread,
} from '../types';

interface AppContextValue {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  storeView: StoreView;
  setStoreView: (view: StoreView) => void;
  adminView: AdminView;
  setAdminView: (view: AdminView) => void;

  storeConfig: StoreConfig;
  updateStoreConfig: (patch: Partial<StoreConfig>) => void;
  toggleStoreTheme: (theme?: StoreTheme) => void;

  menuItems: MenuItem[];
  toggleMenuItemStatus: (id: string) => void;
  restockMenuItem: (id: string, amount?: number) => void;
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;

  selectedDetailItem: MenuItem | null;
  openItemDetail: (item: MenuItem) => void;
  closeItemDetail: () => void;

  cart: CartItem[];
  addToCart: (
    item: Pick<MenuItem, 'id' | 'name' | 'price'>,
    addons?: AddonOption[],
    note?: string,
    quantity?: number,
    marmitaSummary?: string,
  ) => void;
  updateCartItemQty: (uid: string, delta: number) => void;
  removeCartItem: (uid: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  orders: Order[];
  activeOrder: Order;
  advanceOrderStatus: (orderId: number) => void;
  markOrderPrinted: (orderId: number) => void;
  submitCustomerOrder: (payload: {
    customerName: string;
    customerPhone: string;
    fulfillment: FulfillmentType;
    neighborhood?: string;
    address?: string;
    complement?: string;
    paymentMethod: PaymentMethod;
    changeFor?: string;
  }) => Order;

  tables: TableInfo[];
  addTableItem: (tableNumber: string, item: { name: string; unitPrice: number; quantity?: number }) => void;
  closeTableBill: (tableNumber: string) => void;
  openTable: (tableNumber: string, guestsCount?: number) => void;

  whatsappThreads: WhatsAppThread[];
  sendWhatsAppMessage: (threadId: string, text: string) => void;
  whatsappAutomation: WhatsAppAutomationConfig;
  updateWhatsAppAutomation: (patch: Partial<WhatsAppAutomationConfig>) => void;

  paymentConfig: PaymentConfig;
  updatePaymentConfig: (patch: Partial<PaymentConfig>) => void;

  printerConfig: PrinterConfig;
  updatePrinterConfig: (patch: Partial<PrinterConfig>) => void;
  triggerTestPrint: () => void;
}

const INITIAL_CART: CartItem[] = [
  {
    uid: 'init-1',
    itemId: 'braseiro-duplo-bacon',
    name: 'Braseiro Duplo Bacon',
    basePrice: 36.9,
    addons: [
      { id: 'bacon-extra', name: 'Bacon extra crocante', price: 5.0 },
      { id: 'cheddar-extra', name: 'Cheddar cremoso extra', price: 4.5 },
    ],
    quantity: 1,
    unitPrice: 46.4,
  },
  {
    uid: 'init-2',
    itemId: 'smash-classico',
    name: 'Smash Clássico Americano',
    basePrice: 27.9,
    addons: [],
    quantity: 1,
    unitPrice: 27.9,
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<AppMode>('store');
  const [storeView, setStoreView] = useState<StoreView>('home');
  const [adminView, setAdminView] = useState<AdminView>('dashboard');

  const [storeConfig, setStoreConfig] = useState<StoreConfig>(INITIAL_STORE_CONFIG);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedDetailItem, setSelectedDetailItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [lastSubmittedOrderId, setLastSubmittedOrderId] = useState<number>(128);

  const [tables, setTables] = useState<TableInfo[]>(INITIAL_TABLES);
  const [whatsappThreads, setWhatsappThreads] = useState<WhatsAppThread[]>(INITIAL_WHATSAPP_THREADS);
  const [whatsappAutomation, setWhatsappAutomation] = useState<WhatsAppAutomationConfig>(
    INITIAL_WHATSAPP_AUTOMATION,
  );
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(INITIAL_PAYMENT_CONFIG);
  const [printerConfig, setPrinterConfig] = useState<PrinterConfig>(INITIAL_PRINTER_CONFIG);

  const updateStoreConfig = useCallback((patch: Partial<StoreConfig>) => {
    setStoreConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleStoreTheme = useCallback((theme?: StoreTheme) => {
    setStoreConfig((prev) => ({
      ...prev,
      theme: theme ?? (prev.theme === 'dark' ? 'light' : 'dark'),
    }));
  }, []);

  const toggleMenuItemStatus = useCallback((id: string) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'paused') {
          const nextStock = item.stock > 0 ? item.stock : 15;
          return {
            ...item,
            stock: nextStock,
            status: nextStock <= 5 ? 'low' : 'active',
          };
        }
        return { ...item, status: 'paused' };
      }),
    );
  }, []);

  const restockMenuItem = useCallback((id: string, amount = 20) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStock = item.stock + amount;
        return {
          ...item,
          stock: nextStock,
          status: nextStock <= 5 ? 'low' : 'active',
        };
      }),
    );
  }, []);

  const updateMenuItem = useCallback((id: string, patch: Partial<MenuItem>) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }, []);

  const addMenuItem = useCallback((item: Omit<MenuItem, 'id'>) => {
    const id = 'item-' + Date.now();
    setMenuItems((prev) => [{ ...item, id }, ...prev]);
  }, []);

  const openItemDetail = useCallback((item: MenuItem) => {
    setSelectedDetailItem(item);
  }, []);

  const closeItemDetail = useCallback(() => {
    setSelectedDetailItem(null);
  }, []);

  const addToCart = useCallback(
    (
      item: Pick<MenuItem, 'id' | 'name' | 'price'>,
      addons: AddonOption[] = [],
      note?: string,
      quantity = 1,
      marmitaSummary?: string,
    ) => {
      const addonsTotal = addons.reduce((acc, a) => acc + a.price, 0);
      const unitPrice = item.price + addonsTotal;
      setCart((prev) => {
        // Merge if exact same item, addons, and no custom note
        const addonKey = addons
          .map((a) => a.id)
          .sort()
          .join(',');
        const existingIndex = prev.findIndex((c) => {
          const cKey = c.addons
            .map((a) => a.id)
            .sort()
            .join(',');
          return (
            c.itemId === item.id &&
            cKey === addonKey &&
            (c.note || '') === (note || '') &&
            (c.marmitaSummary || '') === (marmitaSummary || '')
          );
        });

        if (existingIndex >= 0) {
          return prev.map((c, idx) =>
            idx === existingIndex ? { ...c, quantity: c.quantity + quantity } : c,
          );
        }

        return [
          ...prev,
          {
            uid: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            itemId: item.id,
            name: item.name,
            basePrice: item.price,
            addons,
            note,
            quantity,
            unitPrice,
            marmitaSummary,
          },
        ];
      });
    },
    [],
  );

  const updateCartItemQty = useCallback((uid: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.uid === uid ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    );
  }, []);

  const removeCartItem = useCallback((uid: string) => {
    setCart((prev) => prev.filter((c) => c.uid !== uid));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart],
  );

  const advanceOrderStatus = useCallback((orderId: number) => {
    const nextMap: Record<OrderStatus, OrderStatus> = {
      new: 'preparing',
      preparing: 'ready',
      ready: 'delivered',
      delivered: 'delivered',
    };
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const nextStatus = nextMap[o.status];
        return {
          ...o,
          status: nextStatus,
          printed: nextStatus === 'preparing' ? true : o.printed,
        };
      }),
    );
  }, []);

  const markOrderPrinted = useCallback((orderId: number) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, printed: true } : o)));
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setPrinterConfig((prev) => ({
      ...prev,
      recentLogs: [{ orderId, time: hhmm, status: 'Impresso' }, ...prev.recentLogs.slice(0, 5)],
    }));
  }, []);

  const submitCustomerOrder = useCallback(
    (payload: {
      customerName: string;
      customerPhone: string;
      fulfillment: FulfillmentType;
      neighborhood?: string;
      address?: string;
      complement?: string;
      paymentMethod: PaymentMethod;
      changeFor?: string;
    }): Order => {
      const fee = payload.fulfillment === 'delivery' ? storeConfig.deliveryFee : 0;
      const subtotal = cart.reduce((acc, c) => acc + c.unitPrice * c.quantity, 0);
      const total = subtotal + fee;
      const paymentLabels: Record<PaymentMethod, string> = {
        pix: 'Pix pago',
        card: 'Cartão',
        cash: payload.changeFor ? `Dinheiro (troco p/ ${payload.changeFor})` : 'Dinheiro',
      };

      const maxId = orders.reduce((m, o) => Math.max(m, o.id), 129);
      const isDefaultMariana =
        payload.customerName.trim() === 'Mariana Oliveira' &&
        Math.abs(total - 80.3) < 0.05 &&
        orders.some((o) => o.id === 128);

      const orderId = isDefaultMariana ? 128 : maxId + 1;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const newOrder: Order = {
        id: orderId,
        timeLabel: 'AGORA',
        createdAt: `14/12/2026 às ${hhmm}`,
        customerName: payload.customerName.trim(),
        customerPhone: payload.customerPhone.trim(),
        fulfillment: payload.fulfillment,
        address: payload.address?.trim(),
        neighborhood: payload.neighborhood?.trim(),
        complement: payload.complement?.trim(),
        paymentMethod: payload.paymentMethod,
        paymentLabel: paymentLabels[payload.paymentMethod],
        changeFor: payload.changeFor,
        items: cart.map((c) => ({
          name: c.name,
          quantity: c.quantity,
          unitPrice: c.unitPrice,
          details:
            [
              ...c.addons.map((a) => `+ ${a.name}`),
              c.marmitaSummary,
              c.note ? `Obs: ${c.note}` : undefined,
            ]
              .filter(Boolean)
              .join(', ') || undefined,
        })),
        subtotal,
        deliveryFee: fee,
        total,
        status: 'new',
        printed: printerConfig.autoPrint,
      };

      setOrders((prev) => {
        const filtered = isDefaultMariana ? prev.filter((o) => o.id !== 128) : prev;
        return [newOrder, ...filtered];
      });
      setLastSubmittedOrderId(orderId);

      // Sync to WhatsApp threads
      const itemsText = newOrder.items
        .map((i) => `• ${i.quantity}x ${i.name}${i.details ? ` (${i.details})` : ''}`)
        .join('\n');

      const newThread: WhatsAppThread = {
        id: `wa-${orderId}`,
        customerName: newOrder.customerName,
        customerPhone: newOrder.customerPhone,
        orderNumber: orderId,
        previewText: `Pedido #${orderId} • R$ ${total.toFixed(2).replace('.', ',')}`,
        lastTime: hhmm,
        messages: [
          {
            id: `m-${orderId}-1`,
            sender: 'system',
            title: `Novo pedido #${orderId} recebido`,
            text: `Cliente: ${newOrder.customerName}\n${
              newOrder.fulfillment === 'delivery'
                ? `Entrega: ${newOrder.address || ''}${newOrder.complement ? `, ${newOrder.complement}` : ''} — ${newOrder.neighborhood || ''}`
                : 'Retirada no balcão'
            }\nItens:\n${itemsText}\nPagamento: ${newOrder.paymentLabel}\nTotal: R$ ${total.toFixed(2).replace('.', ',')}`,
            time: hhmm,
          },
          ...(whatsappAutomation.autoConfirm
            ? [
                {
                  id: `m-${orderId}-2`,
                  sender: 'merchant' as const,
                  text: `Olá, ${newOrder.customerName.split(' ')[0]}! Recebemos o seu pedido #${orderId} (R$ ${total.toFixed(2).replace('.', ',')}) no ${storeConfig.name}. Já foi para a chapa! Previsão: ${
                    newOrder.fulfillment === 'delivery' ? storeConfig.deliveryEta : storeConfig.pickupEta
                  }.`,
                  time: hhmm,
                  meta: 'Enviado automaticamente',
                },
              ]
            : []),
        ],
      };

      setWhatsappThreads((prev) => [
        newThread,
        ...prev.filter((t) => t.orderNumber !== orderId),
      ]);

      if (printerConfig.autoPrint) {
        setPrinterConfig((prev) => ({
          ...prev,
          recentLogs: [
            { orderId, time: hhmm, status: 'Impresso' },
            ...prev.recentLogs.filter((l) => l.orderId !== orderId).slice(0, 5),
          ],
        }));
      }

      return newOrder;
    },
    [cart, orders, printerConfig.autoPrint, storeConfig, whatsappAutomation.autoConfirm],
  );

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === lastSubmittedOrderId) || orders[0],
    [orders, lastSubmittedOrderId],
  );

  const addTableItem = useCallback(
    (tableNumber: string, item: { name: string; unitPrice: number; quantity?: number }) => {
      const qty = item.quantity ?? 1;
      setTables((prev) =>
        prev.map((t) => {
          if (t.number !== tableNumber) return t;
          const existing = t.items.find((i) => i.name === item.name);
          const nextItems = existing
            ? t.items.map((i) =>
                i.name === item.name ? { ...i, quantity: i.quantity + qty } : i,
              )
            : [
                ...t.items,
                {
                  id: `ti-${Date.now()}`,
                  name: item.name,
                  quantity: qty,
                  unitPrice: item.unitPrice,
                },
              ];
          return {
            ...t,
            status: 'occupied',
            occupiedMinutes: t.occupiedMinutes ?? 1,
            guestsCount: t.guestsCount ?? t.seats,
            items: nextItems,
          };
        }),
      );
    },
    [],
  );

  const closeTableBill = useCallback((tableNumber: string) => {
    setTables((prev) =>
      prev.map((t) =>
        t.number === tableNumber
          ? {
              ...t,
              status: 'free',
              occupiedMinutes: undefined,
              guestsCount: undefined,
              items: [],
            }
          : t,
      ),
    );
  }, []);

  const openTable = useCallback((tableNumber: string, guestsCount = 2) => {
    setTables((prev) =>
      prev.map((t) =>
        t.number === tableNumber
          ? {
              ...t,
              status: 'occupied',
              occupiedMinutes: 1,
              guestsCount,
            }
          : t,
      ),
    );
  }, []);

  const sendWhatsAppMessage = useCallback((threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setWhatsappThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastTime: hhmm,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'merchant',
                  text: trimmed,
                  time: hhmm,
                  meta: 'Enviado manualmente',
                },
              ],
            }
          : t,
      ),
    );
  }, []);

  const updateWhatsAppAutomation = useCallback((patch: Partial<WhatsAppAutomationConfig>) => {
    setWhatsappAutomation((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePaymentConfig = useCallback((patch: Partial<PaymentConfig>) => {
    setPaymentConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePrinterConfig = useCallback((patch: Partial<PrinterConfig>) => {
    setPrinterConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const triggerTestPrint = useCallback(() => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setPrinterConfig((prev) => ({
      ...prev,
      recentLogs: [
        { orderId: activeOrder.id, time: hhmm, status: 'Teste' },
        ...prev.recentLogs.slice(0, 5),
      ],
    }));
  }, [activeOrder.id]);

  const value = useMemo<AppContextValue>(
    () => ({
      mode,
      setMode,
      storeView,
      setStoreView,
      adminView,
      setAdminView,
      storeConfig,
      updateStoreConfig,
      toggleStoreTheme,
      menuItems,
      toggleMenuItemStatus,
      restockMenuItem,
      updateMenuItem,
      addMenuItem,
      selectedDetailItem,
      openItemDetail,
      closeItemDetail,
      cart,
      addToCart,
      updateCartItemQty,
      removeCartItem,
      clearCart,
      cartCount,
      cartSubtotal,
      orders,
      activeOrder,
      advanceOrderStatus,
      markOrderPrinted,
      submitCustomerOrder,
      tables,
      addTableItem,
      closeTableBill,
      openTable,
      whatsappThreads,
      sendWhatsAppMessage,
      whatsappAutomation,
      updateWhatsAppAutomation,
      paymentConfig,
      updatePaymentConfig,
      printerConfig,
      updatePrinterConfig,
      triggerTestPrint,
    }),
    [
      mode,
      storeView,
      adminView,
      storeConfig,
      updateStoreConfig,
      toggleStoreTheme,
      menuItems,
      toggleMenuItemStatus,
      restockMenuItem,
      updateMenuItem,
      addMenuItem,
      selectedDetailItem,
      openItemDetail,
      closeItemDetail,
      cart,
      addToCart,
      updateCartItemQty,
      removeCartItem,
      clearCart,
      cartCount,
      cartSubtotal,
      orders,
      activeOrder,
      advanceOrderStatus,
      markOrderPrinted,
      submitCustomerOrder,
      tables,
      addTableItem,
      closeTableBill,
      openTable,
      whatsappThreads,
      sendWhatsAppMessage,
      whatsappAutomation,
      updateWhatsAppAutomation,
      paymentConfig,
      updatePaymentConfig,
      printerConfig,
      updatePrinterConfig,
      triggerTestPrint,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
