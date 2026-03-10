'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageCircle, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useLanguage } from '@/context/LanguageContext';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.clinic'), href: '/klinigimiz' },
    { name: t('nav.treatments'), href: '/tedaviler' },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/iletisim' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 md:h-32 transition-all duration-500">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-serif font-bold tracking-tighter text-stone-900 leading-none group-hover:text-rose-500 transition-colors">
                neva
              </span>
              <span className="text-[10px] tracking-[0.4em] font-bold leading-none mt-2 text-rose-400 uppercase">
                Aesthetic Clinic
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] font-bold tracking-[0.2em] transition-all duration-300 hover:text-rose-500 relative group ${
                  pathname === link.href ? 'text-rose-500' : 'text-stone-900'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 h-px bg-rose-300 transition-all duration-500 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-4 text-stone-400">
              <a href="#" className="hover:text-rose-500 transition-colors"><Instagram size={18} /></a>
              <div className="h-4 w-px bg-stone-200"></div>
              <div className="flex items-center space-x-2 text-[11px] font-bold tracking-widest">
                <button 
                  onClick={() => setLanguage('TR')}
                  className={`transition-colors hover:text-rose-500 ${language === 'TR' ? 'text-rose-500' : 'text-stone-900'}`}
                >
                  TR
                </button>
                <span className="text-stone-200">/</span>
                <button 
                  onClick={() => setLanguage('EN')}
                  className={`transition-colors hover:text-rose-500 ${language === 'EN' ? 'text-rose-500' : 'text-stone-900'}`}
                >
                  EN
                </button>
              </div>
            </div>
            <Link
              href="/iletisim"
              className="bg-stone-900 text-white px-10 py-4 rounded-full text-[11px] font-bold tracking-widest hover:bg-rose-500 transition-all duration-500 shadow-xl shadow-stone-100 uppercase"
            >
              {t('nav.appointment')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[10px] font-bold tracking-widest mr-2">
              <button 
                onClick={() => setLanguage('TR')}
                className={`transition-colors ${language === 'TR' ? 'text-rose-500' : 'text-stone-400'}`}
              >
                TR
              </button>
              <span className="text-stone-200">/</span>
              <button 
                onClick={() => setLanguage('EN')}
                className={`transition-colors ${language === 'EN' ? 'text-rose-500' : 'text-stone-400'}`}
              >
                EN
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-900 p-2 focus:outline-none hover:text-rose-500 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-stone-100 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-12 space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-2xl font-serif font-bold ${
                    pathname === link.href ? 'text-rose-500' : 'text-stone-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-stone-100">
                <Link
                  href="/iletisim"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-stone-900 text-white px-8 py-5 rounded-full text-sm font-bold tracking-widest uppercase"
                >
                  {t('nav.appointment').toUpperCase()}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
