import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Check, Truck, Shield, MessageSquare, Plus } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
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
              <div className="space-y-8 my-auto">
                
                {/* Product Name Title Header */}
                <div className="space-y-3">
                  <span className="text-[10px] text-[#eebe55] font-mono tracking-[0.25em] font-semibold uppercase">
                    Catégorie : {product.category}
                  </span>
                  
                  <h2 className="font-display text-2xl sm:text-4xl font-black tracking-wider text-white">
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

                {/* Price block */}
                <div className="flex items-baseline gap-3 p-5 bg-zinc-900/30 border border-zinc-900 rounded-2xl">
                  <span className="text-3xl sm:text-4xl font-black tracking-wide text-white">
                    {product.pricePrefix || ''}{product.price}€
                  </span>
                  {product.oldPrice && (
                    <>
                      <span className="text-lg text-zinc-500 line-through font-light">
                        {product.oldPrice}€
                      </span>
                      <span className="text-xs bg-red-600/10 border border-red-600/30 text-red-500 font-bold px-2 py-1 rounded-md">
                        Économisez {product.oldPrice - product.price}€ (-{calculateDiscount()}%)
                      </span>
                    </>
                  )}
                </div>

                {/* Main Action Buy Button directly inside Details Panel */}
                <div className="space-y-4 pt-4 border-t border-zinc-900/60">
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={() => onAddToCart(product, product.sizes[0] || 'Standard', product.colors[0]?.name || 'Onyx')}
                    className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-black text-sm uppercase tracking-[0.2em] py-4.5 rounded-2xl shadow-lg shadow-yellow-500/10 hover:shadow-yellow-500/25 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                  >
                    <ShoppingBag size={18} />
                    <span>Acheter • {product.pricePrefix || ''}{(product.price).toFixed(2)}€</span>
                  </button>

                  <div className="flex gap-4 text-xs text-zinc-500 justify-center">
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
