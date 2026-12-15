import React, { useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { FulfillmentType, PaymentMethod } from '../../types';
import { AnimatedPrice } from '../ui/MotionPrimitives';
import { getStoreThemeClasses } from './storeTheme';

interface FormErrors {
  name?: string;
  whatsapp?: string;
  neighborhood?: string;
  street?: string;
}

export const StoreCheckout: React.FC = () => {
  const {
    storeConfig,
    paymentConfig,
    cart,
    cartSubtotal,
    updateCartItemQty,
    removeCartItem,
    submitCustomerOrder,
    setStoreView,
    activeOrder,
  } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [customerName, setCustomerName] = useState('Mariana Oliveira');
  const [customerPhone, setCustomerPhone] = useState('(11) 98765-4321');
  const [neighborhood, setNeighborhood] = useState('Jardim Paulista');
  const [street, setStreet] = useState('Rua das Acácias, 245');
  const [complement, setComplement] = useState('Apto 32, Bloco B');
  const [changeFor, setChangeFor] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeFields, setShakeFields] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const neighborhoodRef = useRef<HTMLInputElement | null>(null);
  const streetRef = useRef<HTMLInputElement | null>(null);

  // Empty Cart View (faithful to Checkout___Carrinho_Vazio.html)
  if (cart.length === 0) {
    return (
      <div
        className={`min-h-screen max-w-md mx-auto flex flex-col sp-theme-transition ${t.surface}`}
      >
        <header className={`px-4 py-3 border-b flex items-center gap-3 ${t.outline}`}>
          <button
            type="button"
            onClick={() => setStoreView('menu')}
            aria-label="Voltar para o cardápio"
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${t.surfaceContainer}`}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div>
            <h1 className="font-headline text-headline-lg-mobile">Seu pedido</h1>
            <p className={`font-body text-body-sm ${t.textMuted}`}>{storeConfig.name}</p>
          </div>
        </header>

        <main className="flex-1 px-4 flex flex-col items-center justify-center text-center gap-4 py-8 animate-sp-enter">
          <div
            className={`w-24 h-24 rounded-full border flex items-center justify-center ${t.surfaceContainer}`}
          >
            <span
              className={`material-symbols-outlined text-display-lg ${t.primaryText}`}
              aria-hidden="true"
            >
              shopping_bag
            </span>
          </div>

          <div className="flex flex-col gap-2 max-w-xs">
            <h2 className="font-headline text-headline-md">Seu pedido está vazio</h2>
            <p className={`font-body text-body-md text-pretty ${t.textMuted}`}>
              Adicione hambúrgueres artesanais, combos ou porções do cardápio para montar seu pedido.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setStoreView('menu')}
            className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full font-headline text-label-lg sp-press ${t.primaryBg}`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              restaurant_menu
            </span>
            <span>Explorar cardápio</span>
          </button>
        </main>
      </div>
    );
  }

  const deliveryFee = fulfillment === 'delivery' ? storeConfig.deliveryFee : 0;
  const total = cartSubtotal + deliveryFee;

  const triggerValidation = (): boolean => {
    const nextErrors: FormErrors = {};
    const toShake: Record<string, boolean> = {};
    let firstInvalidRef: React.RefObject<HTMLInputElement | null> | null = null;

    if (!customerName.trim()) {
      nextErrors.name = 'Informe seu nome para identificar o pedido.';
      toShake.name = true;
      firstInvalidRef = nameRef;
    }

    const digits = customerPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD.';
      toShake.whatsapp = true;
      if (!firstInvalidRef) firstInvalidRef = phoneRef;
    }

    if (fulfillment === 'delivery') {
      if (!neighborhood.trim()) {
        nextErrors.neighborhood = 'Informe o bairro para entrega.';
        toShake.neighborhood = true;
        if (!firstInvalidRef) firstInvalidRef = neighborhoodRef;
      }
      if (!street.trim()) {
        nextErrors.street = 'Informe a rua e número para entrega.';
        toShake.street = true;
        if (!firstInvalidRef) firstInvalidRef = streetRef;
      }
    }

    setErrors(nextErrors);
    setShakeFields(toShake);

    if (Object.keys(nextErrors).length > 0) {
      window.setTimeout(() => setShakeFields({}), 450);
      firstInvalidRef?.current?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!storeConfig.isOpen || isSubmitting) return;
    if (!triggerValidation()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      submitCustomerOrder({
        customerName,
        customerPhone,
        fulfillment,
        neighborhood,
        address: street,
        complement,
        paymentMethod,
        changeFor: paymentMethod === 'cash' ? changeFor : undefined,
      });
      setIsSubmitting(false);
      setStoreView('confirmation');
    }, 680);
  };

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col pb-28 sp-theme-transition ${t.surface}`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-20 border-b px-4 py-3 flex items-center justify-between gap-3 sp-theme-transition ${t.surface} ${t.outline}`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStoreView('menu')}
            aria-label="Voltar para o cardápio"
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${t.surfaceContainer}`}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div>
            <h1 className="font-headline text-headline-lg-mobile">Seu pedido</h1>
            <p className={`font-body text-body-sm ${t.textMuted}`}>
              {storeConfig.name} • Sem cadastro
            </p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full border font-mono text-mono-md tabular-nums ${t.surfaceContainer} ${t.primaryText}`}
        >
          #{activeOrder.id}
        </span>
      </header>

      <main className="px-4 pt-4 flex flex-col gap-6">
        {/* Cart Items Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg uppercase tracking-wide">Itens do pedido</h2>
            <button
              type="button"
              onClick={() => setStoreView('menu')}
              className={`font-label text-label-md hover:underline ${t.primaryText}`}
            >
              + Adicionar mais itens
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {cart.map((item) => (
              <article
                key={item.uid}
                className={`rounded-lg border p-3 flex flex-col gap-2 sp-theme-transition ${t.surfaceContainer}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headline text-title-md">{item.name}</h3>
                    {item.addons.length > 0 ? (
                      <p className={`font-body text-body-sm mt-1 ${t.textMuted}`}>
                        {item.addons.map((a) => (
                          <span key={a.id} className="block">
                            + {a.name} ({formatBRL(a.price)})
                          </span>
                        ))}
                      </p>
                    ) : item.marmitaSummary ? (
                      <p className={`font-body text-body-sm mt-1 ${t.textMuted}`}>
                        {item.marmitaSummary}
                      </p>
                    ) : (
                      <p className={`font-body text-body-sm mt-1 ${t.textMuted}`}>Sem adicionais</p>
                    )}
                    {item.note && (
                      <p className={`font-body text-label-sm mt-1 italic ${t.textMuted}`}>
                        Obs.: {item.note}
                      </p>
                    )}
                  </div>

                  <AnimatedPrice
                    value={item.unitPrice * item.quantity}
                    className={`font-price text-price-md shrink-0 ${t.primaryText}`}
                  />
                </div>

                <div className={`flex items-center justify-between pt-2 border-t ${t.outline}`}>
                  <button
                    type="button"
                    onClick={() => removeCartItem(item.uid)}
                    className={`inline-flex items-center gap-1 min-h-[44px] px-2 font-label text-label-md sp-press ${t.textMuted}`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      delete
                    </span>
                    <span>Remover</span>
                  </button>

                  <div className={`inline-flex items-center gap-2 rounded-full border p-1 ${t.inputInner}`}>
                    <button
                      type="button"
                      onClick={() => updateCartItemQty(item.uid, -1)}
                      aria-label="Diminuir quantidade"
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full sp-press ${t.surfaceContainerHigh}`}
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="font-headline text-label-lg px-1 tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartItemQty(item.uid, 1)}
                      aria-label="Aumentar quantidade"
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full sp-press ${t.surfaceContainerHigh}`}
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Delivery vs Pickup Cards */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-title-lg uppercase tracking-wide">Como quer receber?</h2>
          <div className="grid grid-cols-2 gap-3 items-stretch">
            <button
              type="button"
              aria-pressed={fulfillment === 'delivery'}
              onClick={() => setFulfillment('delivery')}
              className={`h-full text-left rounded-lg p-3 flex flex-col justify-between gap-2 sp-press transition-all duration-200 ${
                fulfillment === 'delivery'
                  ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                  : `${t.surfaceContainer} border`
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`material-symbols-outlined ${
                    fulfillment === 'delivery' ? t.primaryText : t.textMuted
                  }`}
                  aria-hidden="true"
                >
                  two_wheeler
                </span>
                {fulfillment === 'delivery' && (
                  <span
                    className={`material-symbols-outlined animate-sp-pop ${t.primaryText}`}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                )}
              </div>
              <div>
                <span className="font-headline text-title-md block">Entrega</span>
                <span className={`font-body text-body-sm block tabular-nums ${t.textMuted}`}>
                  {storeConfig.deliveryEta} • {formatBRL(storeConfig.deliveryFee)}
                </span>
              </div>
            </button>

            <button
              type="button"
              aria-pressed={fulfillment === 'pickup'}
              onClick={() => setFulfillment('pickup')}
              className={`h-full text-left rounded-lg p-3 flex flex-col justify-between gap-2 sp-press transition-all duration-200 ${
                fulfillment === 'pickup'
                  ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                  : `${t.surfaceContainer} border`
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`material-symbols-outlined ${
                    fulfillment === 'pickup' ? t.primaryText : t.textMuted
                  }`}
                  aria-hidden="true"
                >
                  storefront
                </span>
                {fulfillment === 'pickup' && (
                  <span
                    className={`material-symbols-outlined animate-sp-pop ${t.primaryText}`}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                )}
              </div>
              <div>
                <span className="font-headline text-title-md block">Retirar no balcão</span>
                <span className="font-body text-body-sm text-success block tabular-nums">
                  {storeConfig.pickupEta} • Grátis
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Customer Form (No Login Required) */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-title-lg uppercase tracking-wide">Seus dados</h2>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="cust-name" className={`font-label text-label-md ${t.textMuted}`}>
                Seu nome
              </label>
              <input
                ref={nameRef}
                id="cust-name"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Nome completo"
                className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md ${
                  shakeFields.name ? 'animate-sp-shake border-error' : ''
                } ${errors.name ? 'border-error' : ''} ${t.input}`}
              />
              {errors.name && (
                <p role="alert" className="font-label text-label-sm text-error animate-sp-fade">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="cust-whatsapp" className={`font-label text-label-md ${t.textMuted}`}>
                WhatsApp
              </label>
              <input
                ref={phoneRef}
                id="cust-whatsapp"
                type="tel"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: undefined }));
                }}
                placeholder="(11) 99999-9999"
                className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md tabular-nums ${
                  shakeFields.whatsapp ? 'animate-sp-shake border-error' : ''
                } ${errors.whatsapp ? 'border-error' : ''} ${t.input}`}
              />
              {errors.whatsapp && (
                <p role="alert" className="font-label text-label-sm text-error animate-sp-fade">
                  {errors.whatsapp}
                </p>
              )}
            </div>

            {/* Smooth height/opacity collapse for Delivery Address */}
            <div className="sp-collapse" data-collapsed={fulfillment === 'pickup'}>
              <div>
                <div className="flex flex-col gap-3 pt-1">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-neighborhood"
                      className={`font-label text-label-md ${t.textMuted}`}
                    >
                      Bairro
                    </label>
                    <input
                      ref={neighborhoodRef}
                      id="cust-neighborhood"
                      type="text"
                      value={neighborhood}
                      onChange={(e) => {
                        setNeighborhood(e.target.value);
                        if (errors.neighborhood)
                          setErrors((p) => ({ ...p, neighborhood: undefined }));
                      }}
                      placeholder="Ex.: Centro"
                      className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md ${
                        shakeFields.neighborhood ? 'animate-sp-shake border-error' : ''
                      } ${errors.neighborhood ? 'border-error' : ''} ${t.input}`}
                    />
                    {errors.neighborhood && (
                      <p role="alert" className="font-label text-label-sm text-error animate-sp-fade">
                        {errors.neighborhood}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-street"
                      className={`font-label text-label-md ${t.textMuted}`}
                    >
                      Rua e número
                    </label>
                    <input
                      ref={streetRef}
                      id="cust-street"
                      type="text"
                      value={street}
                      onChange={(e) => {
                        setStreet(e.target.value);
                        if (errors.street) setErrors((p) => ({ ...p, street: undefined }));
                      }}
                      placeholder="Rua, avenida e número"
                      className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md ${
                        shakeFields.street ? 'animate-sp-shake border-error' : ''
                      } ${errors.street ? 'border-error' : ''} ${t.input}`}
                    />
                    {errors.street && (
                      <p role="alert" className="font-label text-label-sm text-error animate-sp-fade">
                        {errors.street}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-comp"
                      className={`font-label text-label-md ${t.textMuted}`}
                    >
                      Complemento (opcional)
                    </label>
                    <input
                      id="cust-comp"
                      type="text"
                      value={complement}
                      onChange={(e) => setComplement(e.target.value)}
                      placeholder="Apto, bloco, referência"
                      className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md ${t.input}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-title-lg uppercase tracking-wide">
            Forma de pagamento
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {paymentConfig.pixEnabled && (
              <button
                type="button"
                aria-pressed={paymentMethod === 'pix'}
                onClick={() => setPaymentMethod('pix')}
                className={`min-h-[48px] rounded-lg px-2 flex items-center justify-center gap-1.5 text-label-md sp-press ${
                  paymentMethod === 'pix'
                    ? `${t.primaryBg} font-headline`
                    : `${t.surfaceContainer} border font-label`
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  qr_code_2
                </span>
                <span>Pix</span>
              </button>
            )}
            {paymentConfig.cardEnabled && (
              <button
                type="button"
                aria-pressed={paymentMethod === 'card'}
                onClick={() => setPaymentMethod('card')}
                className={`min-h-[48px] rounded-lg px-2 flex items-center justify-center gap-1.5 text-label-md sp-press ${
                  paymentMethod === 'card'
                    ? `${t.primaryBg} font-headline`
                    : `${t.surfaceContainer} border font-label`
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  credit_card
                </span>
                <span>Cartão</span>
              </button>
            )}
            {paymentConfig.cashEnabled && (
              <button
                type="button"
                aria-pressed={paymentMethod === 'cash'}
                onClick={() => setPaymentMethod('cash')}
                className={`min-h-[48px] rounded-lg px-2 flex items-center justify-center gap-1.5 text-label-md sp-press ${
                  paymentMethod === 'cash'
                    ? `${t.primaryBg} font-headline`
                    : `${t.surfaceContainer} border font-label`
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  payments
                </span>
                <span>Dinheiro</span>
              </button>
            )}
          </div>

          <div className="sp-collapse" data-collapsed={paymentMethod !== 'cash'}>
            <div>
              <div className="flex flex-col gap-1 pt-1">
                <label htmlFor="cash-change" className={`font-label text-label-md ${t.textMuted}`}>
                  Precisa de troco para quanto? (opcional)
                </label>
                <input
                  id="cash-change"
                  type="text"
                  value={changeFor}
                  onChange={(e) => setChangeFor(e.target.value)}
                  placeholder="Ex.: R$ 100,00"
                  className={`w-full min-h-[48px] rounded-lg border px-3 font-body text-body-md ${t.input}`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <section
          className={`rounded-lg border p-4 flex flex-col gap-2 sp-theme-transition ${t.surfaceContainer}`}
        >
          <div className="flex items-center justify-between">
            <span className={`font-body text-body-md ${t.textMuted}`}>Subtotal</span>
            <AnimatedPrice value={cartSubtotal} className="font-body text-body-md" />
          </div>
          <div className="flex items-center justify-between">
            <span className={`font-body text-body-md ${t.textMuted}`}>Taxa de entrega</span>
            <span className="font-body text-body-md tabular-nums">
              {deliveryFee === 0 ? 'Grátis' : formatBRL(deliveryFee)}
            </span>
          </div>
          <div className={`border-t pt-2 mt-1 flex items-center justify-between ${t.outline}`}>
            <span className="font-headline text-title-lg">Total</span>
            <AnimatedPrice value={total} className={`font-price text-price-lg ${t.primaryText}`} />
          </div>
        </section>
      </main>

      {/* Fixed Bottom Submit CTA */}
      <aside
        aria-label="Finalizar pedido"
        className={`fixed bottom-0 left-0 right-0 z-30 border-t sp-theme-transition ${t.surfaceContainer}`}
      >
        <div className="max-w-md mx-auto px-4 py-3">
          <button
            type="button"
            disabled={!storeConfig.isOpen || isSubmitting}
            onClick={handleSubmit}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-2 rounded-full font-headline text-label-lg tabular-nums sp-press disabled:opacity-70 ${t.primaryBg}`}
          >
            {isSubmitting ? (
              <>
                <span
                  className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin"
                  aria-hidden="true"
                />
                <span>Enviando pedido...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  send
                </span>
                <span>Enviar pedido • {formatBRL(total)}</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
};
