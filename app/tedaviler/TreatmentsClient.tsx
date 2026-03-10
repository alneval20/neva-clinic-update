'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TreatmentsClientProps {
  treatments: any[];
}

export default function TreatmentsClient({ treatments }: TreatmentsClientProps) {
  const { language, t } = useLanguage();
  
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
            <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('treatmentsPage.badge')}</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-8"
          >
            {t('treatmentsPage.title')} <br /> <span className="italic font-light text-rose-400">{t('treatmentsPage.italicTitle')}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-stone-600 leading-relaxed font-light"
          >
            {t('treatmentsPage.desc')}
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {treatments.map((treatment: any, i: number) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative bg-stone-50 rounded-[40px] overflow-hidden hover:bg-white hover:shadow-2xl hover:shadow-stone-200 transition-all duration-700 flex flex-col h-full border border-stone-100"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={treatment.image}
                  alt={treatment.title[language]}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors duration-700"></div>
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-stone-900 mb-4 group-hover:text-rose-500 transition-colors">{treatment.title[language]}</h3>
                <p className="text-stone-500 text-sm mb-10 leading-relaxed flex-grow font-light">
                  {treatment.description[language]}
                </p>
                <Link
                  href={`/tedaviler/${treatment.slug}`}
                  className="inline-flex items-center justify-center w-full bg-white text-stone-900 border border-stone-200 py-5 rounded-full font-bold text-xs tracking-widest hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-500 uppercase"
                >
                  {t('treatmentsPage.cta')} <ArrowRight className="ml-2" size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
