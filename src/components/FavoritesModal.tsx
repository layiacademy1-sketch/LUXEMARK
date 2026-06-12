import React from 'react';
import { X, Heart, ShoppingBag, Eye, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  onToggleFavorite: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
}

export default function FavoritesModal({
  isOpen,
  onClose,
  favorites,
  onToggleFavorite,
  onSelectProduct
}: FavoritesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" id="favorites-modal">
      {/* Backdrop */}
      <div 
        id="fav-modal-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
        <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-900 rounded-3xl shadow-2xl overflow-hidden z-10 transition-all">
          
          {/* Close button */}
          <button
            id="close-favorites-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 text-zinc-400 hover:text-white bg-zinc-900 p-2 rounded-full focus:outline-none"
            aria-label="Fermer"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-900 flex items-center gap-2 bg-black">
            <Heart size={18} className="text-[#eebe55] fill-yellow-500" />
            <h3 className="font-display font-black text-base uppercase tracking-widest text-white">MES ARTICLES FAVORIS</h3>
            <span className="text-zinc-500 text-xs font-mono font-bold">({favorites.length})</span>
          </div>

          {/* Content Area */}
          <div className="p-6 space-y-4 max-h-[350px] overflow-y-auto">
            {favorites.length === 0 ? (
              <div className="text-center py-12 space-y-4 flex flex-col items-center">
                <Heart size={32} className="text-zinc-700" />
                <p className="text-sm font-light text-zinc-500 max-w-xs leading-relaxed">
                  Vous n'avez pas encore d'articles favoris dans votre sélection privée. Complétez votre vestiaire en ajoutant des pièces coup de coeur.
                </p>
                <button
                  id="favorites-close-shop"
                  onClick={onClose}
                  className="bg-zinc-900 hover:bg-[#ca8011] text-white hover:text-black border border-zinc-850 hover:border-transparent text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all"
                >
                  Découvrir les pièces
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {favorites.map((product) => (
                  <div
                    key={product.id}
                    id={`fav-item-${product.id}`}
                    className="flex justify-between items-center gap-4 p-3 bg-zinc-900/20 border border-zinc-900 rounded-2xl group hover:border-zinc-800 transition-all"
                  >
                    
                    {/* Image and short info */}
                    <div className="flex gap-3 items-center min-w-0">
                      <div className="w-12 h-15 bg-black border border-zinc-800 rounded overflow-hidden shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm text-white truncate font-display tracking-wide">{product.name}</h4>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono font-bold mt-0.5">{product.category} • {product.pricePrefix || ''}{product.price}€</p>
                      </div>
                    </div>

                    {/* Actions on item */}
                    <div className="flex items-center gap-2">
                      <button
                        id={`fav-detail-view-${product.id}`}
                        onClick={() => {
                          onSelectProduct(product);
                          onClose();
                        }}
                        className="p-2 bg-zinc-900 border border-zinc-850 hover:border-yellow-500/50 text-zinc-400 hover:text-yellow-500 rounded-lg transition-all"
                        title="Détails"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        id={`fav-remove-${product.id}`}
                        onClick={() => onToggleFavorite(product)}
                        className="p-2 bg-zinc-900/40 border border-zinc-900 hover:bg-red-950/20 text-zinc-500 hover:text-red-500 rounded-lg transition-all"
                        title="Supprimer des favoris"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
