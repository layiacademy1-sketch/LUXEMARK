import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, SlidersHorizontal, Heart, Sparkles } from 'lucide-react';
import { Category } from '../types';

interface HeaderProps {
  activeCategory: Category | 'All';
  setActiveCategory: (cat: Category | 'All') => void;
  cartCount: number;
  openCartDrawer: () => void;
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
  favoritesCount: number;
  openFavoritesModal: () => void;
}

export default function Header({
  activeCategory,
  setActiveCategory,
  cartCount,
  openCartDrawer,
  searchKeyword,
  setSearchKeyword,
  favoritesCount,
  openFavoritesModal
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const categories: { label: string; value: Category | 'All' }[] = [
    { label: 'Collection', value: 'All' },
    { label: 'Chaussures', value: 'Chaussures' },
    { label: 'Vêtements', value: 'Vêtements' },
    { label: 'Accessoires', value: 'Accessoires' }
  ];

  const handleCategoryClick = (cat: Category | 'All') => {
    setActiveCategory(cat);
    setMobileMenuOpen(false);
    // Scroll smoothly to shop section
    const shopSection = document.getElementById('luxemark-shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-xl border-b border-zinc-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-400 hover:text-white focus:outline-none p-1.5 rounded-md"
              aria-label="Menu principal"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Luxury Brand Name/Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <button 
              id="logo-home-btn"
              onClick={() => {
                setActiveCategory('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex flex-col items-center select-none"
            >
              <span className="font-display text-2xl sm:text-3xl font-black tracking-[0.25em] text-white group-hover:text-yellow-500 transition-colors duration-300">
                LUXEMARK
              </span>
            </button>
          </div>

          {/* Central Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`nav-${cat.value}`}
                onClick={() => handleCategoryClick(cat.value)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 border-b-2 hover:text-[#eebe55] ${
                  (activeCategory === cat.value)
                    ? 'text-[#eebe55] border-[#eebe55]'
                    : 'text-zinc-400 border-transparent hover:border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons: Search, Wishlist, Cart */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Search Input trigger */}
            <div className={`relative flex items-center ${searchOpen ? 'w-48 sm:w-64' : 'w-auto'}`}>
              <button
                id="search-toggle-btn"
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-900/50 transition-all"
                aria-label="Rechercher"
              >
                <Search size={20} />
              </button>
              {searchOpen && (
                <input
                  id="search-input"
                  type="text"
                  placeholder="Rechercher un modèle..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="absolute right-10 bg-zinc-950 font-sans text-xs text-white border border-zinc-800 rounded-full px-4.5 py-1.5 focus:outline-none focus:border-[#eebe55] focus:ring-1 focus:ring-[#eebe55] w-36 sm:w-52 transition-all duration-300 placeholder-zinc-500"
                  autoFocus
                />
              )}
            </div>

            {/* Wishlist Button */}
            <button
              id="favorites-modal-btn"
              onClick={openFavoritesModal}
              className="relative text-zinc-400 hover:text-[#eebe55] p-2 rounded-full hover:bg-zinc-900/50 transition-all hidden sm:flex"
              aria-label="Mes favoris"
            >
              <Heart size={20} className={favoritesCount > 0 ? 'fill-yellow-500 text-yellow-500' : ''} />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-yellow-500 text-black text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-black animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-zinc-950 border-b border-zinc-900 py-4 px-4 space-y-2 animate-fade-in">
          <div className="flex items-center border border-zinc-850 bg-black rounded-lg px-3 py-2 mb-4">
            <Search size={16} className="text-zinc-500 mr-2" />
            <input
              id="mobile-search-input"
              type="text"
              placeholder="Rechercher sur LUXEMARK..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none w-full font-sans"
            />
          </div>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`mobile-nav-${cat.value}`}
                onClick={() => handleCategoryClick(cat.value)}
                className={`w-full text-left px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] rounded-md transition-all ${
                  activeCategory === cat.value
                    ? 'bg-[#eebe55]/10 text-[#eebe55] pl-6'
                    : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <button
              id="mobile-nav-wishlist"
              onClick={() => {
                setMobileMenuOpen(false);
                openFavoritesModal();
              }}
              className="w-full text-left px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] rounded-md text-zinc-400 hover:bg-zinc-900/50 hover:text-white flex items-center gap-2"
            >
              <Heart size={16} className={favoritesCount > 0 ? 'fill-yellow-500 text-[#eebe55]' : ''} />
              Favoris ({favoritesCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
