'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Shield, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ClinicClient() {
  const { t } = useLanguage();
  
  return (
    <div className="pt-40 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center space-x-2">
              <div className="h-px w-8 bg-rose-300"></div>
              <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('clinicPage.badge')}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-tight">
              {t('clinicPage.title')} <br /> <span className="italic font-light text-rose-400">{t('clinicPage.italicTitle')}</span>
            </h1>
            
            <p className="text-xl text-stone-600 leading-relaxed font-light">
              {t('clinicPage.desc1')}
            </p>
            
            <div className="space-y-6 text-stone-500 leading-relaxed font-light">
              <p>
                {t('clinicPage.desc2')}
              </p>
              <p>
                {t('clinicPage.desc3')}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            <div className="rounded-[60px] overflow-hidden aspect-[4/5] shadow-2xl border border-stone-100">
              <Image
                src="https://i.pinimg.com/736x/3b/f0/88/3bf088c2b314bbc40974f7b668944c2f.jpg"
                alt="Clinic Interior"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[40px] shadow-2xl hidden md:block border border-stone-50">
              <div className="flex items-center space-x-6">
                <div className="bg-rose-50 p-4 rounded-2xl text-rose-500">
                  <Sparkles size={32} />
                </div>
                <div>
                  <div className="text-lg font-bold text-stone-900">{t('clinicPage.premiumTitle')}</div>
                  <div className="text-sm text-stone-400 uppercase tracking-widest">{t('clinicPage.premiumSubtitle')}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
          {(Array.isArray(t('clinicPage.values')) ? t('clinicPage.values') : []).map((value: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-stone-50 p-12 rounded-[40px] hover:bg-white hover:shadow-2xl hover:shadow-stone-200 transition-all duration-700 text-center space-y-8"
            >
              <div className="inline-flex p-5 rounded-2xl bg-white text-rose-500 shadow-sm">
                {i === 0 ? <Heart size={36} /> : i === 1 ? <Shield size={36} /> : <Sparkles size={36} />}
              </div>
              <h3 className="text-2xl font-bold text-stone-900">{value.title}</h3>
              <p className="text-stone-500 leading-relaxed font-light">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center mb-24">
          <h2 className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase mb-6">{t('clinicPage.teamBadge')}</h2>
          <h3 className="text-4xl md:text-6xl font-serif font-bold text-stone-900">{t('clinicPage.teamTitle')} <span className="italic font-light">{t('clinicPage.teamItalicTitle')}</span></h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { name: 'Dr. Selin Yılmaz', role: 'Medikal Estetik Uzmanı', img: 'https://i.pinimg.com/736x/97/54/d2/9754d24994e34480c63ea527e6b779c3.jpg' },
            { name: 'Dr. Ahmet Kaya', role: 'Plastik Cerrah', img: 'https://i.pinimg.com/1200x/32/c3/dd/32c3dda07789b98ea5363820a629f9f3.jpg' },
            { name: 'Dr. Elif Demir', role: 'Dermatolog', img: 'https://i.pinimg.com/736x/72/dd/3b/72dd3b10449a9896abb97a5f399bf4b5.jpg' },
            { name: 'Dr. Murat Can', role: 'Saç Ekimi Uzmanı', img: 'https://i.pinimg.com/1200x/80/8b/d2/808bd2bc6e98d4405f90c87531b21cc5.jpg' },
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-8 shadow-lg">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-2xl font-bold text-stone-900 mb-2">{member.name}</h4>
              <p className="text-xs text-rose-500 font-bold uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
