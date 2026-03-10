'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-900 text-stone-400 py-32 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 items-start">
          {/* Brand */}
          <div className="space-y-10 col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="flex flex-col">
                <span className="text-4xl font-serif font-bold tracking-tighter text-white leading-none group-hover:text-rose-400 transition-colors">
                  neva
                </span>
                <span className="text-[10px] tracking-[0.4em] text-rose-400 font-bold leading-none mt-2 uppercase">
                  Aesthetic Clinic
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed font-light max-w-xs">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-8">
              <a href="#" className="text-stone-600 hover:text-rose-400 transition-all duration-500 transform hover:-translate-y-1"><Instagram size={22} /></a>
              <a href="#" className="text-stone-600 hover:text-rose-400 transition-all duration-500 transform hover:-translate-y-1"><Facebook size={22} /></a>
              <a href="#" className="text-stone-600 hover:text-rose-400 transition-all duration-500 transform hover:-translate-y-1"><Youtube size={22} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-10">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em]">{t('footer.corporate')}</h4>
            <ul className="grid grid-cols-1 gap-5 text-sm font-light">
              <li><Link href="/" className="hover:text-rose-400 transition-colors">{t('nav.home')}</Link></li>
              <li><Link href="/klinigimiz" className="hover:text-rose-400 transition-colors">{t('nav.clinic')}</Link></li>
              <li><Link href="/tedaviler" className="hover:text-rose-400 transition-colors">{t('nav.treatments')}</Link></li>
              <li><Link href="/blog" className="hover:text-rose-400 transition-colors">{t('nav.blog')}</Link></li>
              <li><Link href="/iletisim" className="hover:text-rose-400 transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="space-y-10">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em]">{t('footer.services')}</h4>
            <ul className="grid grid-cols-1 gap-5 text-sm font-light">
              <li><Link href="/tedaviler/sac-ekimi" className="hover:text-rose-400 transition-colors">{t('hairTransplant.title')}</Link></li>
              <li><Link href="/tedaviler/botoks" className="hover:text-rose-400 transition-colors">{t('treatmentsPage.botox') || 'Botoks'}</Link></li>
              <li><Link href="/tedaviler/lazer-tedavisi" className="hover:text-rose-400 transition-colors">{t('treatmentsPage.laser') || 'Lazer Tedavisi'}</Link></li>
              <li><Link href="/tedaviler/cilt-genclestirme" className="hover:text-rose-400 transition-colors">{t('treatmentsPage.rejuvenation') || 'Cilt Gençleştirme'}</Link></li>
              <li><Link href="/tedaviler/medikal-cilt-bakimi" className="hover:text-rose-400 transition-colors">{t('treatmentsPage.skincare') || 'Medikal Cilt Bakımı'}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-10">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em]">{t('footer.contact')}</h4>
            <ul className="space-y-8 text-sm font-light">
              <li className="flex items-start space-x-5">
                <MapPin size={20} className="text-rose-400 shrink-0 mt-1" />
                <span className="leading-relaxed">{t('contact.info.address.content')}</span>
              </li>
              <li className="flex items-center space-x-5">
                <Phone size={20} className="text-rose-400 shrink-0" />
                <span>{t('contact.info.phone.content')}</span>
              </li>
              <li className="flex items-center space-x-5">
                <Mail size={20} className="text-rose-400 shrink-0" />
                <span>{t('contact.info.email.content')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-stone-600 space-y-8 md:space-y-0">
          <p>{t('footer.copyright')}</p>
          <div className="flex space-x-12">
            <a href="#" className="hover:text-rose-400 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.kvkk')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
