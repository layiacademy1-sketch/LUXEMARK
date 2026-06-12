import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Check, Truck, Shield, MessageSquare, Plus } from 'lucide-react';
import { Product, Review, getProductUnitPrice } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, color: string, qty: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (p: Product) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite
}: ProductDetailModalProps) {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  const [selectedQty, setSelectedQty] = useState(1);

  // Review states
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);

  const calculateDiscount = () => {
    if (!product.oldPrice) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;

    const added: Review = {
      id: `r-user-${Date.now()}`,
      user: newReviewName,
      rating: newReviewRating,
      date: 'Aujourd’hui',
      comment: newReviewComment
    };

    setReviewsList([added, ...reviewsList]);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setShowReviewSuccess(true);
    setTimeout(() => {
      setShowReviewSuccess(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" id="product-detail-modal">
      
      {/* Backdrop */}
      <div 
        id="modal-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
      />

      {/* Frame Container */}
      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-900 rounded-3xl shadow-2xl overflow-hidden z-10 transition-all">
          
          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 z-20 text-zinc-400 hover:text-white bg-black/60 backdrop-blur-md p-2.5 rounded-full hover:bg-zinc-900 border border-zinc-800 transition-all focus:outline-none"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Visual Section (Gallery) */}
            <div className="lg:col-span-6 p-6 sm:p-8 bg-zinc-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-900">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black border border-zinc-900">
                  <img
                    id="modal-main-image"
                    src={activeImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {product.isNew && (
                    <span className="absolute top-4 left-4 bg-yellow-500 text-black text-[10px] font-black tracking-widest px-3 py-1 rounded">
                      NOUVEAUTÉ
                    </span>
                  )}
                </div>

                {/* Gallery Selectors */}
                {product.gallery && product.gallery.length > 1 && (
                  <div className="grid grid-cols-3 gap-2">
                    {product.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        id={`gallery-thumb-${idx}`}
                        onClick={() => setActiveImage(img)}
                        className={`aspect-[4/3] rounded-lg overflow-hidden bg-black border transition-all ${
                          activeImage === img ? 'border-yellow-500 scale-102 ring-1 ring-yellow-500' : 'border-zinc-850 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt="Miniature" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Guarantees short text */}
              <div className="hidden lg:grid grid-cols-2 gap-4 pt-6 border-t border-zinc-900/60 mt-6 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <Truck size={14} className="text-yellow-500" />
                  <span>Livraison express premium</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-yellow-500" />
                  <span>Garantie authenticité 100%</span>
                </div>
              </div>
            </div>

            {/* Config & Purchase Section */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] lg:max-h-[85vh]">
              <div className="space-y-6 my-auto">
                
                {/* Product Name Title Header */}
                <div className="space-y-3">
                  <span className="text-[10px] text-[#eebe55] font-mono tracking-[0.25em] font-semibold uppercase">
                    Catégorie : {product.category}
                  </span>
                  
                  <h2 className="font-display text-2xl sm:text-3.5xl font-black tracking-wider text-white">
                    {product.name}
                  </h2>
                  
                  <div className="flex items-center gap-4 pt-1">
                    <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-850 px-3 py-1.5 rounded-lg">
                      <div className="flex text-yellow-500 gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className="fill-yellow-500 text-yellow-500"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-white font-mono leading-none pt-0.5">
                        5/5
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Product Description */}
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed border-t border-zinc-900/60 pt-4">
                  {product.description}
                </p>



                {/* Size Selector */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider block">Sélectionner la Taille :</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map(sz => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition-all text-center select-none cursor-pointer ${
                            selectedSize === sz
                              ? 'bg-[#eebe55] border-transparent text-black font-extrabold'
                              : 'bg-zinc-950 border-zinc-850 text-zinc-300 hover:text-white hover:border-zinc-700'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Specifications Features Grid */}
                {product.features && product.features.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider block">Spécifications & Atouts :</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-zinc-400 font-medium">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 bg-zinc-900/40 border border-zinc-900 p-2 rounded-xl">
                          <span className="text-yellow-500 font-bold shrink-0">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bulk Pricing Grid */}
                {product.bulkPricing && product.bulkPricing.length > 0 && (
                  <div className="space-y-3 bg-zinc-900/20 p-4 border border-zinc-900 rounded-2xl">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-yellow-500 font-black uppercase tracking-wider flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                        </span>
                        Tarifs De Gros Dégressifs :
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                      {product.bulkPricing.map((tier) => {
                        const basePrice = product.bulkPricing ? product.bulkPricing[0].unitPrice : product.price;
                        const discountPercent = basePrice > tier.unitPrice ? Math.round((1 - tier.unitPrice / basePrice) * 100) : 0;
                        const isMatched = selectedQty >= tier.quantity && (!product.bulkPricing?.some(other => other.quantity > tier.quantity && selectedQty >= other.quantity));
                        return (
                          <button
                            key={tier.quantity}
                            onClick={() => setSelectedQty(tier.quantity)}
                            type="button"
                            className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                              isMatched 
                                ? 'bg-yellow-500 border-transparent text-black shadow-md shadow-yellow-500/10'
                                : 'bg-zinc-950 border-zinc-850 text-zinc-300 hover:border-zinc-700'
                            }`}
                          >
                            <span className="font-mono text-[9px] uppercase tracking-wider block opacity-70">
                              {tier.quantity === 1 ? '1 pièce' : `${tier.quantity} pièces+`}
                            </span>
                            <span className="text-base font-black tracking-tight block mt-0.5">
                              {tier.unitPrice}€/u
                            </span>
                            {discountPercent > 0 && (
                              <span className={`text-[8px] font-mono leading-none block font-black mt-0.5 ${isMatched ? 'text-black opacity-80' : 'text-[#eebe55]'}`}>
                                -{discountPercent}%
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pricing & Quantity selection calculator block */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-zinc-950 border border-zinc-900 rounded-2xl">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider block">Ajuster la Quantité :</span>
                    <div className="flex items-center bg-black border border-zinc-850 rounded-xl w-fit">
                      <button
                        onClick={() => setSelectedQty(prev => Math.max(1, prev - 1))}
                        className="p-1 px-3.5 text-zinc-400 hover:text-white transition-all hover:bg-zinc-900 rounded-l-xl font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-mono font-bold text-white px-2 w-10 text-center select-none pt-0.5">
                        {selectedQty}
                      </span>
                      <button
                        onClick={() => setSelectedQty(prev => prev + 1)}
                        className="p-1 px-3.5 text-zinc-400 hover:text-white transition-all hover:bg-zinc-900 rounded-r-xl font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Calculations breakdown dynamically displayed */}
                  <div className="text-left sm:text-right space-y-0.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-500 block">Total Estimé :</span>
                    <div className="flex items-baseline sm:justify-end gap-1.5">
                      <span className="text-2xl sm:text-3xl font-black tracking-wide text-[#eebe55]">
                        {(getProductUnitPrice(product, selectedQty) * selectedQty).toFixed(2)}€
                      </span>
                    </div>
                    {product.bulkPricing && (
                      <div className="text-[10px] text-zinc-400 font-mono">
                        Prix Appliqué : <span className="text-white font-bold">{getProductUnitPrice(product, selectedQty)}€ la paire</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Main Action Buy Button directly inside Details Panel */}
                <div className="space-y-4 pt-4 border-t border-zinc-900/60">
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={() => {
                      onAddToCart(product, selectedSize || product.sizes[0] || 'Taille Unique', selectedColor || product.colors[0]?.name || 'Couleur Signature', selectedQty);
                    }}
                    className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-black text-xs sm:text-sm uppercase tracking-[0.2em] py-4 rounded-2xl shadow-lg shadow-yellow-500/10 hover:shadow-yellow-500/25 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                  >
                    <ShoppingBag size={18} />
                    <span>Ajouter au panier • {(getProductUnitPrice(product, selectedQty) * selectedQty).toFixed(2)}€</span>
                  </button>

                  <div className="flex gap-4 text-[11px] text-zinc-500 justify-center">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      En stock d'exception
                    </span>
                    <span>•</span>
                    <span>Expédition sécurisée sous 24h</span>
                  </div>
                </div>

              </div>

              {/* Actions Area */}
              <div className="flex gap-3 pt-6 border-t border-zinc-900 mt-6 shrink-0">
                
                {/* Wishlist Toggle Button */}
                <button
                  id="modal-toggle-fav"
                  onClick={() => onToggleFavorite(product)}
                  className={`px-5 py-4 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                    isFavorite 
                      ? 'bg-red-950/20 border-red-500 text-red-500 hover:bg-red-900/30' 
                      : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                  aria-label="Toggle Favoris"
                >
                  <Heart size={20} className={isFavorite ? 'fill-red-500' : ''} />
                </button>

                {/* Close Button */}
                <button
                  id="modal-close-bottom-btn"
                  onClick={onClose}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-white font-bold text-xs uppercase tracking-widest py-4.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Fermer
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
