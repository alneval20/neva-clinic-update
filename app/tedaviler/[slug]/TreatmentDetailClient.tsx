'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TreatmentDetailClientProps {
  treatment: any;
  otherTreatments: any[];
}

export default function TreatmentDetailClient({ treatment, otherTreatments }: TreatmentDetailClientProps) {
  const { language, t } = useLanguage();

  return (
    <div className="pt-40 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back */}
        <Link
          href="/tedaviler"
          className="inline-flex items-center text-xs font-bold tracking-widest text-rose-500 hover:text-stone-900 transition-colors mb-16 uppercase"
        >
          <ArrowLeft size={14} className="mr-2" /> {t('treatmentDetail.back')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-40">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="sticky top-40"
          >
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl border border-stone-100">
              <Image
                src={treatment.image}
                alt={treatment.title[language]}
                fill
                className="object-cover"
                priority
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-900/5"></div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2">
                <div className="h-px w-8 bg-rose-300"></div>
                <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('treatmentDetail.badge')}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-tight">
                {treatment.title[language]}
              </h1>
              <p className="text-2xl text-stone-600 leading-relaxed font-light italic">
                {treatment.description[language]}
              </p>
            </div>

            <div className="prose prose-stone max-w-none">
              <h3 className="text-2xl font-bold text-stone-900 mb-6 font-serif">{t('treatmentDetail.aboutTitle')}</h3>
              <p className="text-stone-500 leading-relaxed text-lg font-light">
                {treatment.details[language]}
              </p>
            </div>

            <div className="bg-stone-50 p-12 rounded-[40px] space-y-8 border border-stone-100">
              <h4 className="text-xl font-bold text-stone-900 font-serif italic">{t('treatmentDetail.whyTitle')}</h4>
              <ul className="space-y-5">
                {(Array.isArray(t('treatmentDetail.reasons')) ? t('treatmentDetail.reasons') : []).map((item: string, i: number) => (
                  <li key={i} className="flex items-start space-x-4">
                    <div className="bg-white p-1 rounded-full shadow-sm mt-1">
                      <CheckCircle2 className="text-rose-500 shrink-0" size={18} />
                    </div>
                    <span className="text-stone-600 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Link
                href="/iletisim"
                className="flex-1 bg-stone-900 text-white px-10 py-6 rounded-full font-bold text-xs tracking-widest text-center hover:bg-rose-500 transition-all duration-500 flex items-center justify-center uppercase shadow-xl shadow-stone-200"
              >
                <Calendar className="mr-3" size={18} /> {t('treatmentDetail.bookBtn')}
              </Link>
              <a
                href="https://wa.me/905000000000"
                className="flex-1 bg-white text-stone-900 border border-stone-200 px-10 py-6 rounded-full font-bold text-xs tracking-widest text-center hover:bg-stone-50 transition-all duration-500 flex items-center justify-center uppercase"
              >
                <MessageCircle className="mr-3" size={18} /> {t('treatmentDetail.whatsappBtn')}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Other Treatments */}
        <div className="mt-32 pt-32 border-t border-stone-100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase">{t('treatmentDetail.otherBadge')}</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">{t('treatmentDetail.otherTitle')} <span className="italic font-light">{t('treatmentDetail.otherItalicTitle')}</span></h3>
            </div>
            <Link href="/tedaviler" className="text-xs font-bold tracking-widest text-stone-900 hover:text-rose-500 transition-colors uppercase flex items-center">
              {t('treatmentDetail.viewAll')} <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {otherTreatments.map((t: any) => (
              <Link key={t.id} href={`/tedaviler/${t.slug}`} className="group">
                <div className="relative h-80 rounded-[40px] overflow-hidden mb-8 shadow-lg">
                  <Image
                    src={t.image}
                    alt={t.title[language]}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors duration-700"></div>
                </div>
                <h3 className="text-2xl font-bold text-stone-900 group-hover:text-rose-500 transition-colors mb-2">
                  {t.title[language]}
                </h3>
                <p className="text-sm text-stone-500 font-light line-clamp-2 leading-relaxed">{t.description[language]}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
