import React, { useState } from 'react';
import { Mail, Sparkles, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail('');
    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <footer id="luxemark-footer" className="bg-[#050505] border-t border-zinc-900 text-zinc-400 text-xs sm:text-sm font-sans relative z-10">
      
      {/* Extreme Bottom Bar */}
      <div className="bg-black py-8 border-t border-zinc-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-650 text-[11px] font-mono">
          <span>&copy; {new Date().getFullYear()} LUXEMARK INTERNATIONALE. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex gap-4 items-center flex-wrap justify-center">
            <span className="border border-zinc-900 px-2 py-0.5 rounded text-[9px]">VISA SECURE</span>
            <span className="border border-zinc-900 px-2 py-0.5 rounded text-[9px]">MASTERCARD IDENTITY</span>
            <span className="border border-zinc-900 px-2 py-0.5 rounded text-[9px]">3D SECURE v2</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
