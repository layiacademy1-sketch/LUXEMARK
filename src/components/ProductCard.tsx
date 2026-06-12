import React from 'react';
import { ShoppingBag, Eye, Star, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (p: Product, size?: string, color?: string) => void;
  onSelectProduct: (p: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (p: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
  isFavorite,
  onToggleFavorite
}: ProductCardProps) {
  // calculate discount if oldPrice is present
  const discount = product.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-[#09090b] border border-zinc-900 rounded-2xl overflow-hidden hover:border-[#eebe55]/60 transition-all duration-500 hover:shadow-[0_4px_25px_rgba(238,190,85,0.08)] flex flex-col justify-between"
    >
      
      {/* Upper Media Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
        
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-gradient-to-r from-yellow-500 to-amber-500 text-black text-[10px] font-black tracking-widest px-3 py-1 rounded-md uppercase font-sans shadow-md">
              Nouveau
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-600 text-white text-[10px] font-black tracking-widest px-3 py-1 rounded-md uppercase font-sans shadow-md">
              -{discount}%
            </span>
          )}
          {product.isPopular && (
            <span className="bg-zinc-900 text-yellow-500 border border-yellow-500/30 text-[10px] font-bold tracking-widest px-3 py-1 rounded-md uppercase font-mono shadow-md">
              Populaire
            </span>
          )}
        </div>

        {/* Favorite toggle overlay */}
        <button
          id={`fav-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product);
          }}
          className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md p-2.5 rounded-full text-zinc-400 hover:text-red-500 border border-zinc-800/60 hover:bg-zinc-900/80 transition-all duration-300"
          aria-label="Ajouter aux favoris"
        >
          <Heart size={16} className={isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'transition-transform duration-300'} />
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform scale-100 group-hover:scale-106 transition-all duration-700 ease-out cursor-pointer"
          referrerPolicy="no-referrer"
          id={`product-image-${product.id}`}
          onClick={() => onSelectProduct(product)}
        />

        {/* Quick specs for tech feel */}
        <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded border border-zinc-850/60 text-[9px] font-mono text-zinc-400 tracking-wider">
          {product.category}
        </div>
      </div>

      {/* Info Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-mono">
              LUXEMARK Couture
            </span>
            <div className="flex items-center gap-1">
              <div className="flex text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={10} className="fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <span className="text-[10px] font-mono text-zinc-400 font-bold ml-1">
                5/5
              </span>
            </div>
          </div>

          <button
            id={`product-title-btn-${product.id}`}
            onClick={() => onSelectProduct(product)}
            className="block text-left group-hover:text-[#eebe55] transition-colors focus:outline-none w-full"
          >
            <h3 className="font-display font-bold text-base sm:text-lg tracking-wider text-white line-clamp-1">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-zinc-950">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-white tracking-wide">
              {product.pricePrefix || ''}{product.price}€
            </span>
            {product.oldPrice && (
              <span className="text-xs text-zinc-500 line-through font-light">
                {product.oldPrice}€
              </span>
            )}
          </div>
          
          <div className="flex gap-1">
            {/* Color preview indicators */}
            {product.colors.map((c) => (
              <span
                key={c.name}
                className="w-2.5 h-2.5 rounded-full border border-zinc-800"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Visible buttons for quick action */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            id={`card-view-btn-${product.id}`}
            onClick={() => onSelectProduct(product)}
            className="flex items-center justify-center gap-1.5 bg-zinc-900 border border-zinc-800 hover:border-[#eebe55] text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            <Eye size={13} />
            <span>Détails</span>
          </button>
          <button
            id={`card-add-btn-${product.id}`}
            onClick={() => onAddToCart(product, product.sizes[0], product.colors[0]?.name)}
            className="flex items-center justify-center gap-1.5 bg-yellow-500 hover:bg-yellow-400 text-black py-2.5 px-3 rounded-lg text-xs font-black transition-all cursor-pointer"
          >
            <ShoppingBag size={13} />
            <span>Acheter</span>
          </button>
        </div>

      </div>
    </div>
  );
}
