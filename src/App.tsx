import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ArrowUpDown, Sparkles, Filter, Info, CheckCircle, Heart, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Core imports
import { Product, CartItem, Category } from './types';
import { PRODUCTS } from './data';

// Components
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import FavoritesModal from './components/FavoritesModal';
import Footer from './components/Footer';

export default function App() {
  // Persistence Loading from localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('luxemark_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('luxemark_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Navigation Filter and Search States
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');

  // Modals Visibility
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Toasts
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'info' });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('luxemark_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('luxemark_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  // Add Item to Cart (UX Fallbacks on default size/color)
  const handleAddToCart = (product: Product, size?: string, color?: string, qtyToAdd: number = 1) => {
    const finalSize = size || product.sizes[0] || 'Taille Unique';
    const finalColor = color || product.colors[0]?.name || 'Couleur Signature';

    setCartItems((prevItems) => {
      // Check if product with exact same size and color already exists in cart
      const existingIdx = prevItems.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === finalSize &&
          item.selectedColor === finalColor
      );

      if (existingIdx > -1) {
        const copy = [...prevItems];
        copy[existingIdx].quantity += qtyToAdd;
        triggerToast(`Quantité mise à jour : ${product.name} (${finalSize}) x${copy[existingIdx].quantity} au panier !`);
        return copy;
      } else {
        triggerToast(`Ajouté au panier : ${product.name} (${finalSize}, ${finalColor}) x${qtyToAdd} !`);
        return [...prevItems, { product, quantity: qtyToAdd, selectedSize: finalSize, selectedColor: finalColor }];
      }
    });
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (index: number, change: number) => {
    setCartItems((prev) => {
      const copy = [...prev];
      const newQty = copy[index].quantity + change;
      if (newQty <= 0) {
        // Remove item safely
        const itemToRemove = copy[index];
        triggerToast(`Retiré du panier : ${itemToRemove.product.name}`);
        copy.splice(index, 1);
      } else {
        copy[index].quantity = newQty;
      }
      return copy;
    });
  };

  // Remove Item directly
  const handleRemoveItem = (index: number) => {
    const itemToRemove = cartItems[index];
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
    triggerToast(`Retiré : ${itemToRemove.product.name}`);
  };

  // Toggle item in Wishlist
  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        triggerToast(`Favori retiré de votre vestiaire : ${product.name}`, 'info');
        return prev.filter((p) => p.id !== product.id);
      } else {
        triggerToast(`Ajouté à votre vestiaire de favoris : ${product.name}`);
        return [...prev, product];
      }
    });
  };

  // Filter and Sort Computing
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      product.tagline.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      product.category.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default order
  });

  // Calculate cart counts
  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);



  return (
    <div id="luxemark-app-root" className="min-h-screen bg-black text-white font-sans flex flex-col justify-between selection:bg-yellow-500 selection:text-black">
      
      {/* 1. STICKY TOP NAVIGATION BAR */}
      <Header
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          setSearchKeyword(''); // Clear search on tab click to avoid empty list
        }}
        cartCount={totalCartCount}
        openCartDrawer={() => setCartOpen(true)}
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        favoritesCount={favorites.length}
        openFavoritesModal={() => setFavoritesOpen(true)}
      />



      {/* 3. CORE E-COMMERCE STOREFRONT PANEL */}
      <main id="luxemark-shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20 flex-1 w-full space-y-12">
        


        {/* Filters control & quick sorting bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-zinc-950/40 p-4 border border-zinc-900 rounded-2xl">
          
          {/* Quick category chips within storefront */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {(['All', 'Chaussures', 'Vêtements', 'Accessoires'] as const).map((cat) => (
              <button
                key={cat}
                id={`chip-${cat}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchKeyword('');
                }}
                className={`py-2 px-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#eebe55] text-black font-extrabold'
                    : 'bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat === 'All' ? 'TOUT' : cat}
              </button>
            ))}
          </div>

          {/* Search feedback details if search active */}
          {searchKeyword && (
            <div className="text-xs text-zinc-400 bg-zinc-950 border border-zinc-900 py-1.5 px-3.5 rounded-xl font-mono">
              Recherche : "<span className="text-yellow-500 font-bold">{searchKeyword}</span>" 
              <button onClick={() => setSearchKeyword('')} className="ml-2.5 text-zinc-650 hover:text-white font-sans font-bold">×</button>
            </div>
          )}

          {/* Sorting Select drop-down */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto justify-end">
            <span className="text-[11px] uppercase font-mono font-semibold text-zinc-500 flex items-center gap-1 shrink-0">
              <ArrowUpDown size={12} /> Trier par :
            </span>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-black border border-zinc-850 hover:border-zinc-700 text-zinc-300 font-medium text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-yellow-500 font-sans"
            >
              <option value="default">Recommandé</option>
              <option value="price-asc">Prix : Croissant</option>
              <option value="price-desc">Prix : Décroissant</option>
              <option value="rating">Meilleures Notes</option>
            </select>
          </div>

        </div>

        {/* Product Cards Interactive Grid */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-24 bg-zinc-950/20 border border-zinc-900/60 rounded-3xl p-8 space-y-4 max-w-xl mx-auto flex flex-col items-center">
            <p className="text-zinc-600 text-base font-light">Aucun article ne correspond à votre sélection de filtres.</p>
            <p className="text-xs text-zinc-500">Essayez de réinitialiser la recherche ou de changer de catégorie pour voir nos créations.</p>
            <button
              id="reset-filters-btn"
              onClick={() => {
                setActiveCategory('All');
                setSearchKeyword('');
                setSortBy('default');
              }}
              className="px-6 py-2.5 bg-zinc-900 border border-zinc-850 hover:border-transparent hover:bg-[#eebe55] hover:text-black transition-all rounded-lg text-xs font-bold uppercase tracking-widest font-mono"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProducts.map((p, index) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={handleAddToCart}
                onSelectProduct={(product) => setSelectedProduct(product)}
                isFavorite={favorites.some((fav) => fav.id === p.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}

      </main>

      {/* 5. BRAND EMBELLISHING FOOTER */}
      <Footer />

      {/* =======================================================
          MODALS & OVERLAYS DECLARATION
         ======================================================= */}

      {/* A. Product Quick View detailed Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            isFavorite={favorites.some((fav) => fav.id === selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </AnimatePresence>

      {/* B. Floating Wishlist favorites detailed Modal */}
      <AnimatePresence>
        {favoritesOpen && (
          <FavoritesModal
            isOpen={favoritesOpen}
            onClose={() => setFavoritesOpen(false)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}
      </AnimatePresence>

      {/* C. Slide-out Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* D. Multi-step Checkout secure payment Process Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <CheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            cartItems={cartItems}
            clearCart={() => setCartItems([])}
          />
        )}
      </AnimatePresence>

      {/* E. Floating Premium Toast notification banner */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            id="app-toast-alert"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-100 max-w-sm w-full bg-zinc-900 border border-[#eebe55]/40 rounded-2xl p-4 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 font-sans select-none"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-yellow-500 rounded-lg flex items-center justify-center text-black shadow-md">
                <CheckCircle size={18} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white text-xs font-bold leading-relaxed">{toast.message}</p>
                <span className="text-[9px] text-[#eebe55] uppercase tracking-wider font-mono font-medium">Panier LUXEMARK mis à jour</span>
              </div>
            </div>
            <button
              id="close-toast-btn"
              onClick={() => setToast((prev) => ({ ...prev, show: false }))}
              className="text-zinc-500 hover:text-white font-bold ml-1 text-base focus:outline-none"
            >
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
