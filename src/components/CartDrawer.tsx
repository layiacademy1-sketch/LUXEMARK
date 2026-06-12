import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem, getProductUnitPrice } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (idx: number, change: number) => void;
  onRemoveItem: (idx: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Calculate base values
  const cartSubtotal = cartItems.reduce(
    (acc, curr) => acc + getProductUnitPrice(curr.product, curr.quantity) * curr.quantity,
    0
  );

  // Free shipping over 150€
  const freeShippingThreshold = 150;
  const rawShippingCost = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 15;
  
  // Promo calculation
  const promoDiscountVal = (cartSubtotal * discountPercent) / 100;
  const cartTotal = Math.max(0, cartSubtotal - promoDiscountVal + rawShippingCost);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    if (promoCode.trim().toUpperCase() === 'LUXURY10') {
      setDiscountPercent(10);
      setPromoSuccess('Code LUXURY10 appliqué : -10% de réduction !');
    } else if (promoCode.trim() === '') {
      setPromoError('Veuillez entrer un code.');
    } else {
      setPromoError('Code invalide. Essayez LUXURY10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
      
      {/* Backdrop */}
      <div 
        id="cart-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-900 flex flex-col justify-between shadow-2xl relative">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-black tracking-widest text-[#eebe55]">MON PANIER</span>
              <span className="text-zinc-500 text-xs font-mono">({cartItems.length} articles)</span>
            </div>
            <button
              id="close-cart-btn"
              onClick={onClose}
              className="text-zinc-400 hover:text-white bg-zinc-900 p-2 rounded-full focus:outline-none"
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart Content Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Free shipping meter */}
            {cartSubtotal > 0 && (
              <div className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-2">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Sparkles size={11} className="text-[#eebe55]" />
                    {cartSubtotal >= freeShippingThreshold 
                      ? 'Félicitations ! Livraison express offerte !' 
                      : `Plus que ${(freeShippingThreshold - cartSubtotal).toFixed(2)}€ pour la livraison gratuite`
                    }
                  </span>
                  <span className="font-bold">{cartSubtotal.toFixed(2)}€ / {freeShippingThreshold}€</span>
                </div>
                <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-yellow-600 via-yellow-400 to-amber-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* List of checkout items */}
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                <div className="p-5 bg-zinc-900 rounded-full text-zinc-600 border border-zinc-850">
                  <X size={32} />
                </div>
                <div>
                  <h3 className="font-display font-medium text-lg text-white">Votre panier est vide</h3>
                  <p className="text-zinc-500 text-xs mt-1 max-w-xs leading-relaxed">
                    Explorez nos collections Chaussures, Vêtements et Accessoires de prestige pour y ajouter vos pièces coup de coeur.
                  </p>
                </div>
                <button
                  id="cart-fill-shop"
                  onClick={onClose}
                  className="bg-zinc-900 hover:bg-[#ca8011] hover:text-black border border-zinc-850 hover:border-transparent text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xl transition-all"
                >
                  Continuer mes achats
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${idx}`}
                    id={`cart-item-${item.product.id}-${idx}`}
                    className="flex gap-4 p-3 bg-zinc-900/20 border border-zinc-900 rounded-2xl hover:border-zinc-800 transition-all group"
                  >
                    
                    {/* Item Image */}
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-black border border-zinc-900 shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Text & controls */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-sans font-bold text-sm tracking-wide text-white line-clamp-1 group-hover:text-yellow-500 transition-colors">
                            {item.product.name}
                          </h4>
                          <button
                            id={`remove-item-btn-${idx}`}
                            onClick={() => onRemoveItem(idx)}
                            className="text-zinc-500 hover:text-red-500 p-1 rounded-md transition-all self-start"
                            title="Supprimer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        
                        {/* Chosen properties */}
                        <div className="flex flex-wrap gap-x-2 text-[10px] text-zinc-500 font-mono mt-1">
                          <span>Taille: <strong>{item.selectedSize}</strong></span>
                          <span>•</span>
                          <span>Couleur: <strong>{item.selectedColor}</strong></span>
                        </div>
                      </div>

                      <div className="flex justify-between items-end mt-2">
                        {/* Numeric Counter */}
                        <div className="flex items-center bg-black border border-zinc-850 rounded-lg">
                          <button
                            id={`dec-qty-${idx}`}
                            onClick={() => onUpdateQuantity(idx, -1)}
                            className="p-1 px-2 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all size-7 flex items-center justify-center rounded-l-lg"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-xs font-mono font-bold text-white px-2.5">
                            {item.quantity}
                          </span>
                          <button
                            id={`inc-qty-${idx}`}
                            onClick={() => onUpdateQuantity(idx, 1)}
                            className="p-1 px-2 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all size-7 flex items-center justify-center rounded-r-lg"
                          >
                            <Plus size={10} />
                          </button>
                        </div>

                        {/* Price computation */}
                        <div className="text-right">
                          <span className="text-sm font-black text-white tracking-wide block">
                            {(getProductUnitPrice(item.product, item.quantity) * item.quantity).toFixed(2)}€
                          </span>
                          {item.product.bulkPricing && getProductUnitPrice(item.product, item.quantity) < item.product.price && (
                            <span className="text-[10px] text-[#eebe55] font-mono block">
                              ({getProductUnitPrice(item.product, item.quantity)}€ / unité)
                            </span>
                          )}
                        </div>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Computations & Coupon application */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-zinc-900 bg-black space-y-4">
              
              {/* Promo input form */}
              <form onSubmit={applyPromo} className="flex gap-2">
                <input
                  id="promo-input"
                  type="text"
                  placeholder="Code de réduction (Ex: LUXURY10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="bg-zinc-950 font-sans text-xs text-white border border-zinc-850 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500/80 w-full placeholder-zinc-650"
                />
                <button
                  id="apply-promo-btn"
                  type="submit"
                  className="bg-zinc-900 border border-zinc-800 hover:bg-[#eebe55] hover:text-black hover:border-transparent text-white font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all"
                >
                  Appliquer
                </button>
              </form>

              {/* Feedbacks */}
              {promoError && (
                <p className="text-[11px] text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  <span>{promoError}</span>
                </p>
              )}
              {promoSuccess && (
                <p className="text-[11px] text-green-400 flex items-center gap-1">
                  <Sparkles size={11} className="text-[#eebe55]" />
                  <span>{promoSuccess}</span>
                </p>
              )}

              {/* Accounting details */}
              <div className="space-y-2.5 text-xs text-zinc-400 font-sans border-b border-zinc-900 pb-4 pt-1">
                <div className="flex justify-between">
                  <span>Sous-total articles :</span>
                  <span className="text-white font-mono">{cartSubtotal.toFixed(2)}€</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Réduction promo ({discountPercent}%) :</span>
                    <span className="font-mono">-{promoDiscountVal.toFixed(2)}€</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Livraison express à domicile :</span>
                  <span className="text-white font-mono">
                    {rawShippingCost === 0 ? 'GRATUITE' : `${rawShippingCost.toFixed(2)}€`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>TVA incluse (20%) :</span>
                  <span className="text-zinc-500 font-mono">{(cartTotal * 0.2).toFixed(2)}€</span>
                </div>
              </div>

              {/* Final computation and Checkout button */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-display font-black text-white text-base uppercase tracking-widest">TOTAL</span>
                  <span className="text-2xl font-black text-[#eebe55] tracking-widest">
                    {cartTotal.toFixed(2)}€
                  </span>
                </div>

                <button
                  id="checkout-drawer-btn"
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-400 hover:to-amber-500 text-black font-black text-xs sm:text-sm uppercase tracking-[0.25em] py-4.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/10"
                >
                  <CreditCard size={18} />
                  <span>PASSER LA COMMANDE</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
