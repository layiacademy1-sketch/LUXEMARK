import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Check, Sparkles, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { CartItem, getProductUnitPrice } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  clearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  clearCart
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form states
  const [form, setForm] = useState({
    lastName: '',
    firstName: '',
    email: '',
    address: '',
    zipCode: '',
    city: '',
    country: 'France',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState('');

  // Computation
  const subtotal = cartItems.reduce((acc, curr) => acc + getProductUnitPrice(curr.product, curr.quantity) * curr.quantity, 0);
  const shipping = subtotal >= 150 ? 0 : 15;
  const grandTotal = subtotal + shipping;

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.lastName.trim()) errs.lastName = 'Nom requis';
    if (!form.firstName.trim()) errs.firstName = 'Prénom requis';
    if (!form.email.trim()) {
      errs.email = 'E-mail requis';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'E-mail au format incorrect';
    }
    if (!form.address.trim()) errs.address = 'Adresse requise';
    if (!form.zipCode.trim()) errs.zipCode = 'Code postal requis';
    if (!form.city.trim()) errs.city = 'Ville requise';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    const cardStrip = form.cardNumber.replace(/\s+/g, '');
    if (!form.cardNumber.trim()) {
      errs.cardNumber = 'Numéro de carte requis';
    } else if (cardStrip.length < 13 || cardStrip.length > 19) {
      errs.cardNumber = 'Numéro invalide (13 à 19 chiffres)';
    }

    if (!form.expiryDate.trim()) {
      errs.expiryDate = 'Date requise';
    } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(form.expiryDate)) {
      errs.expiryDate = 'Format requis (MM/AA)';
    }

    if (!form.cvv.trim()) {
      errs.cvv = 'CVV requis';
    } else if (form.cvv.length !== 3) {
      errs.cvv = 'CVV doit faire 3 chiffres';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      if (validateStep2()) {
        const generatedId = `LM-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
        setOrderId(generatedId);
        setStep(3);
      }
    }
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    setForm({ ...form, cardNumber: formatted });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    if (value.length > 0) {
      formatted += value.substring(0, 2);
      if (value.length > 2) {
        formatted += '/' + value.substring(2, 4);
      }
    }
    setForm({ ...form, expiryDate: formatted.substring(0, 5) });
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '').substring(0, 3);
    setForm({ ...form, cvv: value });
  };

  const handleFormChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
    if (errors[key]) {
      setErrors({ ...errors, [key]: '' });
    }
  };

  const handleSuccessClose = () => {
    clearCart();
    onClose();
    setStep(1);
    setForm({
      lastName: '',
      firstName: '',
      email: '',
      address: '',
      zipCode: '',
      city: '',
      country: 'France',
      cardNumber: '',
      expiryDate: '',
      cvv: ''
    });
  };

  return (
    <div className="fixed inset-0 z-55 overflow-y-auto" id="checkout-modal-overlay">
      {/* Backdrop */}
      <div 
        id="checkout-backdrop"
        onClick={step === 3 ? handleSuccessClose : onClose}
        className="fixed inset-0 bg-black/95 backdrop-blur-sm transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
        <div className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-900 rounded-3xl shadow-2xl overflow-hidden z-10">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-900 flex justify-between items-center bg-black">
            <div>
              <h3 className="font-display font-black text-base uppercase tracking-widest text-white">CONCIERGE DE COMMANDE</h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-0.5">ESPACE DE FACTURATION SÉCURISÉ</p>
            </div>
            <button
              id="close-checkout-btn"
              onClick={step === 3 ? handleSuccessClose : onClose}
              className="text-zinc-500 hover:text-white bg-zinc-900 p-2 rounded-full focus:outline-none"
            >
              <X size={16} />
            </button>
          </div>

          {/* Stepper Wizard Indicator */}
          {step !== 3 && (
            <div className="bg-zinc-900/40 border-b border-zinc-900 py-3 px-6 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[11px] ${step === 1 ? 'bg-yellow-500 text-black' : 'bg-green-600 text-white'}`}>
                  {step > 1 ? <Check size={11} /> : '1'}
                </span>
                <span className={step === 1 ? 'text-white font-bold' : 'text-zinc-500'}>Livraison</span>
              </div>
              <div className="h-px bg-zinc-850 flex-1 mx-4" />
              <div className="flex items-center gap-2">
                <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[11px] ${step === 2 ? 'bg-yellow-500 text-black' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'}`}>
                  2
                </span>
                <span className={step === 2 ? 'text-white font-bold' : 'text-zinc-500'}>Paiement Or</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Form Column */}
            <div className={`p-6 sm:p-8 ${step === 3 ? 'lg:col-span-12' : 'lg:col-span-7'} space-y-6 overflow-y-auto max-h-[70vh]`}>
              
              {/* Step 1: Livraison */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 text-yellow-500">
                    <MapPin size={16} />
                    <span className="text-xs uppercase tracking-widest font-bold">Informations de livraison express</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400">Prénom *</label>
                      <input
                        id="form-firstName"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => handleFormChange('firstName', e.target.value)}
                        className={`w-full bg-black border ${errors.firstName ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                        placeholder="Jean"
                      />
                      {errors.firstName && <span className="text-[10px] text-red-500">{errors.firstName}</span>}
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400">Nom *</label>
                      <input
                        id="form-lastName"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => handleFormChange('lastName', e.target.value)}
                        className={`w-full bg-black border ${errors.lastName ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                        placeholder="Dupont"
                      />
                      {errors.lastName && <span className="text-[10px] text-red-500">{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400">Adresse E-mail de contact *</label>
                    <input
                      id="form-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      className={`w-full bg-black border ${errors.email ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                      placeholder="jean.dupont@gmail.com"
                    />
                    {errors.email && <span className="text-[10px] text-red-500">{errors.email}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400">Adresse postale *</label>
                    <input
                      id="form-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => handleFormChange('address', e.target.value)}
                      className={`w-full bg-black border ${errors.address ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                      placeholder="42 Rue du Faubourg Saint-Honoré"
                    />
                    {errors.address && <span className="text-[10px] text-red-500">{errors.address}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400">Code postal *</label>
                      <input
                        id="form-zipCode"
                        type="text"
                        value={form.zipCode}
                        onChange={(e) => handleFormChange('zipCode', e.target.value)}
                        className={`w-full bg-black border ${errors.zipCode ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                        placeholder="75008"
                      />
                      {errors.zipCode && <span className="text-[10px] text-red-500">{errors.zipCode}</span>}
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400">Ville *</label>
                      <input
                        id="form-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => handleFormChange('city', e.target.value)}
                        className={`w-full bg-black border ${errors.city ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans`}
                        placeholder="Paris"
                      />
                      {errors.city && <span className="text-[10px] text-red-500">{errors.city}</span>}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400">Pays</label>
                    <select
                      id="form-country"
                      value={form.country}
                      onChange={(e) => handleFormChange('country', e.target.value)}
                      className="w-full bg-black border border-zinc-850 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-sans"
                    >
                      <option>France</option>
                      <option>Belgique</option>
                      <option>Suisse</option>
                      <option>Luxembourg</option>
                      <option>Monaco</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Paiement */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 text-yellow-500 mb-2">
                    <ShieldCheck size={16} />
                    <span className="text-xs uppercase tracking-widest font-bold">Transaction SSL Cryptée Sécurisée</span>
                  </div>

                  {/* interactive lux card */}
                  <div className="relative h-40 sm:h-44 w-full rounded-2xl bg-gradient-to-br from-yellow-600 via-yellow-400 to-amber-700 p-6 text-black flex flex-col justify-between shadow-xl overflow-hidden select-none">
                    <span className="absolute -bottom-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl" />
                    
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[9px] tracking-[0.25em] font-bold">LUXEMARK BLACK CARD</span>
                        <span className="text-[8px] font-mono font-medium -mt-1 opacity-65">EXCLUSIVE MEMBERSHIP</span>
                      </div>
                      <div className="h-6 w-9 bg-black/20 rounded-md flex items-center justify-center font-bold text-xs">
                        VISA
                      </div>
                    </div>

                    <div className="font-mono text-base sm:text-lg tracking-[0.18em] font-black py-2 text-center text-black/95">
                      {form.cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <span className="text-[7px] uppercase tracking-widest block opacity-75">Titulaire</span>
                        <span className="text-[10px] uppercase font-mono font-bold font-sans tracking-wide block">
                          {form.firstName || form.lastName ? `${form.firstName} ${form.lastName}` : 'MEMBRE SÉLECTION'}
                        </span>
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="space-y-0.5 text-center">
                          <span className="text-[7px] uppercase tracking-widest block opacity-75">Date</span>
                          <span className="text-[10px] font-mono font-bold block">{form.expiryDate || 'MM/AA'}</span>
                        </div>
                        <div className="space-y-0.5 text-center">
                          <span className="text-[7px] uppercase tracking-widest block opacity-75">CVV</span>
                          <span className="text-[10px] font-mono font-bold block">{form.cvv || '•••'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400">Numéro de Carte de Crédit *</label>
                      <input
                        id="form-cardNumber"
                        type="text"
                        value={form.cardNumber}
                        onChange={handleCardNumberChange}
                        className={`w-full bg-black border ${errors.cardNumber ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-mono`}
                        placeholder="4242 4242 4242 4242"
                      />
                      {errors.cardNumber && <span className="text-[10px] text-red-500">{errors.cardNumber}</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400">Date d’Expiration (MM/AA) *</label>
                        <input
                          id="form-expiryDate"
                          type="text"
                          value={form.expiryDate}
                          onChange={handleExpiryChange}
                          className={`w-full bg-black border ${errors.expiryDate ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-mono`}
                          placeholder="12/28"
                        />
                        {errors.expiryDate && <span className="text-[10px] text-red-500">{errors.expiryDate}</span>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400">Code de Sécurité (CVV) *</label>
                        <input
                          id="form-cvv"
                          type="text"
                          value={form.cvv}
                          onChange={handleCvvChange}
                          className={`w-full bg-black border ${errors.cvv ? 'border-red-500' : 'border-zinc-850'} rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 font-mono`}
                          placeholder="321"
                        />
                        {errors.cvv && <span className="text-[10px] text-red-500">{errors.cvv}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Success Confirmation */}
              {step === 3 && (
                <div className="text-center py-6 space-y-6 animate-fade-in flex flex-col items-center">
                  
                  {/* Big animated Gold check */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute -inset-1.5 bg-yellow-500 rounded-full blur-md opacity-40 animate-pulse" />
                    <div className="relative h-16 w-16 bg-yellow-500 text-black rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/25">
                      <Check size={32} strokeWidth={3} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-black tracking-widest text-white uppercase">COMMANDE CONFIRMÉE</h2>
                    <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-md mx-auto">
                      Merci pour votre commande, <strong>{form.firstName}</strong>. Notre atelier prépare actuellement votre colis de prestige.
                    </p>
                  </div>

                  {/* Fact sheet box */}
                  <div className="w-full max-w-md p-5 bg-zinc-900 border border-zinc-850 rounded-2xl text-left space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-zinc-800 text-xs font-mono">
                      <span className="text-zinc-500 uppercase">Numéro de suivi :</span>
                      <span className="text-[#eebe55] font-bold">{orderId}</span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between text-zinc-400">
                        <span>Montant débité :</span>
                        <span className="text-white font-mono font-bold">{(grandTotal).toFixed(2)}€</span>
                      </div>
                      <div className="flex justify-between text-zinc-400">
                        <span>Mode de paiement :</span>
                        <span className="text-white font-sans uppercase">Visa Gold finissant par •••• {form.cardNumber.slice(-4)}</span>
                      </div>
                      <div className="flex justify-between text-zinc-400">
                        <span>Livré sous :</span>
                        <span className="text-[#eebe55] font-sans font-bold">24h à 48h (Livraison Premium)</span>
                      </div>
                      <div className="flex justify-between text-zinc-400">
                        <span>Adresse de livraison :</span>
                        <span className="text-white font-sans text-right max-w-[200px] truncate">{form.address}, {form.city}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-800 flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                      <Mail size={12} className="text-yellow-500" />
                      <span>Un e-mail de confirmation détaillé a été envoyé à {form.email}.</span>
                    </div>
                  </div>

                  <button
                    id="finish-checkout-btn"
                    onClick={handleSuccessClose}
                    className="bg-[#eebe55] hover:bg-yellow-400 text-black font-black text-xs uppercase tracking-[0.25em] px-8 py-3.5 rounded-xl transition-all shadow-md mt-4"
                  >
                    CONTINUER MES ACHATS
                  </button>

                </div>
              )}

              {/* Navigation Back & Next for forms */}
              {step !== 3 && (
                <div className="flex justify-between items-center pt-6 border-t border-zinc-900/60 mt-6 gap-4">
                  {step === 2 ? (
                    <button
                      id="back-btn"
                      onClick={handleBack}
                      className="px-4 py-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-650 rounded-xl text-xs text-white uppercase tracking-widest font-mono flex items-center gap-1.5 transition-all"
                    >
                      <ArrowLeft size={12} />
                      <span>Retour</span>
                    </button>
                  ) : <div />}

                  <button
                    id="next-btn"
                    onClick={handleNext}
                    className="flex-1 sm:flex-initial px-6 py-3 bg-[#eebe55] hover:bg-yellow-400 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-yellow-500/10"
                  >
                    <span>{step === 1 ? 'Étape suivante' : 'Confirmer le paiement'}</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              )}

            </div>

            {/* Cart Summary Side panel (Only on Step 1 & 2) */}
            {step !== 3 && (
              <div className="lg:col-span-5 bg-zinc-900/40 p-6 sm:p-8 space-y-4 border-t lg:border-t-0 lg:border-l border-zinc-900">
                <span className="block text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Récapitulatif de commande :</span>
                
                {/* Scrollable list */}
                <div className="space-y-3 max-h-[180px] overflow-y-auto pr-2">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3 text-xs">
                      <div className="w-10 h-12 bg-black border border-zinc-800 rounded overflow-hidden shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white truncate">{item.product.name}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Taille: {item.selectedSize} • Qté: {item.quantity}</p>
                      </div>
                      <span className="font-mono text-zinc-300">{(getProductUnitPrice(item.product, item.quantity) * item.quantity).toFixed(2)}€</span>
                    </div>
                  ))}
                </div>

                {/* Totals computation */}
                <div className="space-y-2 border-t border-zinc-900 pt-4 text-xs">
                  <div className="flex justify-between text-zinc-500">
                    <span>Sous-total articles :</span>
                    <span className="font-mono text-white">{subtotal.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>Livraison express :</span>
                    <span className="font-mono text-white">
                      {shipping === 0 ? 'Offerte' : `${shipping.toFixed(2)}€`}
                    </span>
                  </div>
                  
                  {/* Big Total */}
                  <div className="flex justify-between items-baseline pt-4 border-t border-zinc-900">
                    <span className="font-bold text-white">Total à régler :</span>
                    <span className="text-xl font-bold text-[#eebe55] font-mono">{grandTotal.toFixed(2)}€</span>
                  </div>
                </div>

                <div className="p-3.5 bg-black rounded-xl border border-zinc-900 text-[10px] text-zinc-500 space-y-1.5 leading-relaxed font-sans">
                  <div className="flex gap-1.5 items-center font-bold text-zinc-400">
                    <ShieldCheck size={12} className="text-yellow-500" />
                    <span>LUXEMARK CONFIANCE</span>
                  </div>
                  <p>Matières authentiques traçables, emballage éco-responsable signature et service client premium après-vente ouvert à vie.</p>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
