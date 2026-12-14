import React, { useState } from 'react';
import { Minus, Plus, Trash2, X, CheckCircle2 } from 'lucide-react';
import {
  FINISH_SPECS,
  MouseFinishId,
  PAD_SPECS,
  PadOptionId,
  calculateBundlePricing,
  formatTry,
} from '../utils/powerLogic';

export interface CartItem {
  id: string;
  finish: MouseFinishId;
  pad: PadOptionId;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);

  if (!open) return null;

  const grandTotal = items.reduce((sum, item) => {
    const bundle = calculateBundlePricing(item.finish, item.pad, item.quantity);
    return sum + bundle.totalPriceTry;
  }, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setCheckoutError('Lütfen ad soyad bilginizi girin.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setCheckoutError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setCheckoutError('');
    setOrderCompleted(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ön Sipariş Sepeti"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0B0D13] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-white">Ön Sipariş Sepeti</h2>
          <button
            type="button"
            onClick={() => {
              setOrderCompleted(false);
              onClose();
            }}
            aria-label="Sepeti kapat"
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {orderCompleted ? (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-amber-400" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">
                Ön Sipariş Talebiniz Oluşturuldu
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {`Sayın ${customerName}, sipariş özetiniz ${customerEmail} adresine iletildi. 2 yıl birebir değişim garantisi ve ücretsiz kargo hakkınız tanımlandı.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderCompleted(false);
                  onClose();
                }}
                className="mt-5 w-full rounded-xl bg-white py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer"
              >
                Alışverişe Dön
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-base font-semibold text-zinc-200">
                Sepetiniz şu an boş
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                Sayfadan STATIC ST-01 mouse veya şarj pad setlerinden birini ekleyebilirsiniz.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const finish = FINISH_SPECS[item.finish];
                const pad = PAD_SPECS[item.pad];
                const pricing = calculateBundlePricing(item.finish, item.pad, item.quantity);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-[#12151E] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          {`ST-01 · ${finish.name}`}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-400">{pad.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`${finish.name} ${pad.shortLabel} ürününü sepetten çıkar`}
                        className="rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#07080B] p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`${finish.name} adet azalt`}
                          className="rounded p-1 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[20px] text-center font-mono text-xs font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`${finish.name} adet artır`}
                          className="rounded p-1 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold text-white">
                        {formatTry(pricing.totalPriceTry)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Checkout Footer */}
        {items.length > 0 && !orderCompleted && (
          <form
            onSubmit={handleCheckout}
            noValidate
            className="border-t border-white/10 bg-[#07080B] p-6 space-y-3"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Toplam (Ücretsiz Kargo)</span>
              <span data-testid="cart-grand-total" className="font-mono text-xl font-bold text-white">
                {formatTry(grandTotal)}
              </span>
            </div>

            <div>
              <label htmlFor="checkout-name" className="sr-only">
                Ad Soyad
              </label>
              <input
                id="checkout-name"
                type="text"
                placeholder="Ad Soyad"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#12151E] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-email" className="sr-only">
                E-posta Adresi
              </label>
              <input
                id="checkout-email"
                type="email"
                placeholder="E-posta adresiniz"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#12151E] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
              />
            </div>

            {checkoutError && (
              <p role="alert" className="text-xs font-medium text-rose-400">
                {checkoutError}
              </p>
            )}

            <button
              type="submit"
              className="btn-shimmer w-full rounded-xl bg-[#EF233C] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D91E36] cursor-pointer"
            >
              {`Ön Siparişi Onayla — ${formatTry(grandTotal)}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
