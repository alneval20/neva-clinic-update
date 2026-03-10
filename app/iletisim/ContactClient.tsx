'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactClient() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <div className="pt-40 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <div className="h-px w-8 bg-rose-300"></div>
            <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('contact.badge')}</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-8"
          >
            {t('contact.title')} <br /> <span className="italic font-light text-rose-400">{t('contact.italicTitle')}</span>
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="bg-stone-50 p-5 rounded-2xl w-fit text-rose-500">
                  <MapPin size={28} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">{t('contact.info.address.title')}</h3>
                <p className="text-stone-500 font-light leading-relaxed">
                  {t('contact.info.address.content')}
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-stone-50 p-5 rounded-2xl w-fit text-rose-500">
                  <Phone size={28} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">{t('contact.info.phone.title')}</h3>
                <p className="text-stone-500 font-light leading-relaxed">
                  {t('contact.info.phone.content')}
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-stone-50 p-5 rounded-2xl w-fit text-rose-500">
                  <Mail size={28} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">{t('contact.info.email.title')}</h3>
                <p className="text-stone-500 font-light leading-relaxed">
                  {t('contact.info.email.content')}
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-stone-50 p-5 rounded-2xl w-fit text-rose-500">
                  <Clock size={28} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif">{t('contact.info.hours.title')}</h3>
                <p className="text-stone-500 font-light leading-relaxed">
                  {t('contact.info.hours.content')}
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-80 rounded-[40px] overflow-hidden shadow-xl border border-stone-100">
              <div className="absolute inset-0 bg-stone-100 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <MapPin className="mx-auto text-stone-300" size={48} />
                  <p className="text-stone-400 font-bold text-xs uppercase tracking-widest">{t('contact.mapPlaceholder')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="bg-stone-50 p-12 md:p-16 rounded-[60px] border border-stone-100"
          >
            {formState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-8"
              >
                <div className="bg-white p-6 rounded-full w-fit mx-auto shadow-xl text-rose-500">
                  <CheckCircle2 size={64} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-serif font-bold text-stone-900">{t('contact.form.successTitle')}</h3>
                  <p className="text-stone-500 font-light">{t('contact.form.successDesc')}</p>
                </div>
                <button
                  onClick={() => setFormState('idle')}
                  className="text-xs font-bold text-rose-500 uppercase tracking-widest hover:text-stone-900 transition-colors"
                >
                  {t('contact.form.newMsg')}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-4">{t('contact.form.name')}</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-white border border-stone-200 rounded-full px-8 py-5 text-sm focus:outline-none focus:border-rose-300 transition-colors font-light"
                      placeholder={t('contact.form.namePlaceholder')}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-4">{t('contact.form.email')}</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-white border border-stone-200 rounded-full px-8 py-5 text-sm focus:outline-none focus:border-rose-300 transition-colors font-light"
                      placeholder={t('contact.form.emailPlaceholder')}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-4">{t('contact.form.phone')}</label>
                  <input
                    required
                    type="tel"
                    className="w-full bg-white border border-stone-200 rounded-full px-8 py-5 text-sm focus:outline-none focus:border-rose-300 transition-colors font-light"
                    placeholder={t('contact.form.phonePlaceholder')}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-4">{t('contact.form.message')}</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-white border border-stone-200 rounded-[32px] px-8 py-6 text-sm focus:outline-none focus:border-rose-300 transition-colors font-light resize-none"
                    placeholder={t('contact.form.messagePlaceholder')}
                  ></textarea>
                </div>
                <button
                  disabled={formState === 'submitting'}
                  type="submit"
                  className="w-full bg-stone-900 text-white py-6 rounded-full font-bold text-xs tracking-[0.2em] uppercase hover:bg-rose-500 transition-all duration-500 shadow-xl shadow-stone-200 flex items-center justify-center disabled:opacity-50"
                >
                  {formState === 'submitting' ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <span className="flex items-center">{t('contact.form.submit')} <Send className="ml-3" size={16} /></span>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
