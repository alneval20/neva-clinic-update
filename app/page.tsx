'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Users, 
  Award, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Clock, 
  Send,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { treatments } from '@/lib/data';
import { useLanguage } from '@/context/LanguageContext';

// Before/After Data
const beforeAfterData = [
  {
    id: 1,
    before: 'https://i.pinimg.com/1200x/7f/da/8a/7fda8ac4f12cea3db5a40a654bf9595d.jpg',
    after: 'https://i.pinimg.com/1200x/78/26/2e/78262e752f8471c2fdf3af1a5731ff27.jpg',
    title: 'Saç Ekimi - 6. Ay Sonucu'
  },
  {
    id: 2,
    before: 'https://i.pinimg.com/736x/e4/09/4c/e4094c370f3828eaa729d0edfe9718a5.jpg',
    after: 'https://i.pinimg.com/1200x/a5/cd/6e/a5cd6e64f67098ffbb4b5fbe42fbe14a.jpg',
    title: 'DHI Tekniği - 12. Ay Sonucu'
  }
];

// Gallery Data
const galleryImages = [
  'https://i.pinimg.com/736x/5a/1d/4b/5a1d4b0b46987021026d8af37c962059.jpg', // Saç Ekimi
  'https://i.pinimg.com/736x/0a/d8/15/0ad8158f160e97cbccf6443a957d9593.jpg', // Botoks
  'https://i.pinimg.com/736x/a9/a2/65/a9a26517b99c4bf65e38683c4ae6c406.jpg', // Lazer
  'https://i.pinimg.com/736x/86/62/c4/8662c495499476417458bba348b76493.jpg', // Cilt Gençleştirme
];

export default function Home() {
  const { language, t } = useLanguage();
  const [sliderIndex, setSliderIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-rose-50/30 -skew-x-12 transform translate-x-20"></div>
          <div className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-rose-100/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-2 mb-6"
            >
              <div className="h-px w-8 bg-rose-300"></div>
              <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('hero.badge')}</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-stone-900 leading-[1.1] mb-8">
              {t('hero.title')} <br />
              <span className="text-rose-400 italic font-light">{t('hero.italicTitle')}</span>
            </h1>
            
            <p className="text-xl text-stone-600 mb-12 leading-relaxed max-w-lg font-light">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                href="/iletisim"
                className="bg-stone-900 text-white px-12 py-5 rounded-full font-bold text-sm tracking-widest hover:bg-rose-500 transition-all duration-500 shadow-xl shadow-stone-200 flex items-center justify-center group"
              >
                {t('hero.cta1')} <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link
                href="/tedaviler"
                className="bg-white text-stone-900 border border-stone-200 px-12 py-5 rounded-full font-bold text-sm tracking-widest hover:bg-stone-50 transition-all duration-500 flex items-center justify-center"
              >
                {t('hero.cta2')}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[600px] md:h-[750px] w-full"
          >
            <div className="absolute -inset-4 border border-rose-100 rounded-[40px] -z-10"></div>
            <div className="relative h-full w-full rounded-[32px] overflow-hidden shadow-2xl">
              <Image
                src="https://i.pinimg.com/1200x/ea/63/67/ea6367da9b8016e175e8d16b70f02421.jpg"
                alt="Neva Aesthetic Clinic"
                fill
                className="object-cover object-center"
                priority
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-rose-50 p-3 rounded-2xl text-rose-500">
                  <Sparkles size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-stone-900">{t('hero.floatingCard.title')}</div>
                  <div className="text-xs text-stone-400 uppercase tracking-wider">{t('hero.floatingCard.subtitle')}</div>
                </div>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed">
                {t('hero.floatingCard.desc')}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase mb-6"
            >
              {t('services.badge')}
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-8"
            >
              {t('services.title')} <br /> <span className="italic font-light">{t('services.italicTitle')}</span>
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((treatment, i) => (
              <motion.div
                key={treatment.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-stone-50 rounded-[40px] p-10 hover:bg-white hover:shadow-2xl hover:shadow-stone-200 transition-all duration-700 cursor-pointer overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100/20 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="relative z-10">
                  <div className="relative w-20 h-20 mb-10 rounded-3xl overflow-hidden shadow-lg">
                    <Image 
                      src={treatment.image}
                      alt={treatment.title[language]}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-stone-900 mb-4 group-hover:text-rose-500 transition-colors">{treatment.title[language]}</h4>
                  <p className="text-stone-500 leading-relaxed mb-8 font-light">
                    {treatment.description[language]}
                  </p>
                  
                  <Link 
                    href={`/tedaviler/${treatment.slug}`}
                    className="inline-flex items-center text-xs font-bold tracking-widest text-stone-900 group-hover:text-rose-500 transition-colors uppercase"
                  >
                    {t('services.cta')} <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hair Transplant Before/After Slider */}
      <section className="py-32 bg-rose-50/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-rose-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></div>
                <span className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">{t('hairTransplant.badge')}</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 leading-tight">
                {t('hairTransplant.title')} <br /> <span className="italic font-light text-rose-400">{t('hairTransplant.italicTitle')}</span>
              </h2>
              
              <p className="text-lg text-stone-600 leading-relaxed font-light">
                {t('hairTransplant.desc')}
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-stone-900">25k+</div>
                  <div className="text-xs text-stone-400 uppercase tracking-widest">{t('hairTransplant.stat1')}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-stone-900">%98</div>
                  <div className="text-xs text-stone-400 uppercase tracking-widest">{t('hairTransplant.stat2')}</div>
                </div>
              </div>

              <Link
                href="/tedaviler/sac-ekimi"
                className="inline-block bg-stone-900 text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest hover:bg-rose-500 transition-all duration-500 uppercase"
              >
                {t('hairTransplant.cta')}
              </Link>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div 
                ref={sliderRef}
                className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl cursor-ew-resize select-none"
                onMouseMove={handleMouseMove}
                onTouchMove={handleMouseMove}
              >
                {/* After Image */}
                <Image 
                  src={beforeAfterData[sliderIndex].after}
                  alt="After"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Before Image (Clipped) */}
                <div 
                  className="absolute inset-0 z-10"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <Image 
                    src={beforeAfterData[sliderIndex].before}
                    alt="Before"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute inset-y-0 z-20 w-1 bg-white shadow-xl"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center">
                    <div className="flex space-x-1">
                      <ChevronLeft size={16} className="text-stone-400" />
                      <ChevronRight size={16} className="text-stone-400" />
                    </div>
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute bottom-8 left-8 z-30 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-bold tracking-widest text-stone-900 uppercase">{t('hairTransplant.before')}</div>
                <div className="absolute bottom-8 right-8 z-30 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-bold tracking-widest text-stone-900 uppercase">{t('hairTransplant.after')}</div>
              </div>
              
              <div className="mt-8 flex justify-center space-x-4">
                {beforeAfterData.map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setSliderIndex(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${sliderIndex === i ? 'bg-rose-400 w-8' : 'bg-stone-300'}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase mb-6">{t('gallery.badge')}</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold text-stone-900">{t('gallery.title')} <span className="italic font-light">{t('gallery.italicTitle')}</span></h3>
            </div>
            <p className="text-stone-500 max-w-sm font-light leading-relaxed">
              {t('gallery.desc')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {galleryImages.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-[3/4] rounded-[40px] overflow-hidden shadow-xl"
            >
              <Image 
                src={img}
                alt={`Gallery ${i}`}
                fill
                className="object-cover hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-32 bg-rose-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-[60px] overflow-hidden aspect-[4/5] shadow-2xl">
                <Image 
                  src="https://i.pinimg.com/1200x/3b/f0/88/3bf088c2b314bbc40974f7b668944c2f.jpg"
                  alt="About Neva Aesthetic Clinic"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-rose-100/50 rounded-full -z-0 blur-2xl opacity-50"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-rose-200/20 rounded-full -z-0 blur-3xl opacity-30"></div>
            </motion.div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase">{t('aboutUs.badge')}</h2>
                <h3 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 leading-tight">
                  {t('aboutUs.title')} <br /> <span className="italic font-light">{t('aboutUs.italicTitle')}</span>
                </h3>
              </div>
              
              <div className="space-y-8 text-lg text-stone-600 font-light leading-relaxed">
                <p>
                  {t('aboutUs.desc1')}
                </p>
                <p>
                  {t('aboutUs.desc2')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                {(Array.isArray(t('aboutUs.features')) ? t('aboutUs.features') : []).map((item: any, i: number) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-white p-2 rounded-xl shadow-sm">
                      <CheckCircle2 className="text-rose-400" size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900">{item.title}</div>
                      <div className="text-sm text-stone-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-16">
              <div className="space-y-8">
                <h2 className="text-xs font-bold text-rose-500 tracking-[0.4em] uppercase">{t('contact.badge')}</h2>
                <h3 className="text-4xl font-serif font-bold text-stone-900">{t('contact.title')} <br /> <span className="italic font-light">{t('contact.italicTitle')}</span></h3>
                <p className="text-stone-500 font-light leading-relaxed">
                  {t('contact.desc')}
                </p>
              </div>

              <div className="space-y-10">
                {[
                  { icon: MapPin, title: t('contact.info.address.title'), content: t('contact.info.address.content') },
                  { icon: Phone, title: t('contact.info.phone.title'), content: t('contact.info.phone.content') },
                  { icon: Mail, title: t('contact.info.email.title'), content: t('contact.info.email.content') },
                  { icon: Clock, title: t('contact.info.hours.title'), content: t('contact.info.hours.content') }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6">
                    <div className="bg-rose-50 p-4 rounded-2xl text-rose-500 shadow-sm">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">{item.title}</div>
                      <div className="text-stone-900 font-medium">{item.content}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <a
                  href="https://wa.me/905000000000"
                  className="flex items-center justify-center space-x-3 bg-rose-500 hover:bg-rose-600 text-white py-5 rounded-full font-bold transition-all shadow-xl shadow-rose-100 group"
                >
                  <MessageCircle size={24} />
                  <span>{t('contact.whatsapp')}</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-stone-50 p-12 md:p-16 rounded-[60px] shadow-sm border border-stone-100">
                <form className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-2">{t('contact.form.name')}</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white border border-stone-200 rounded-3xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all placeholder:text-stone-300"
                        placeholder={t('contact.form.namePlaceholder')}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-2">{t('contact.form.email')}</label>
                      <input
                        type="email"
                        required
                        className="w-full bg-white border border-stone-200 rounded-3xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all placeholder:text-stone-300"
                        placeholder={t('contact.form.emailPlaceholder')}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-2">{t('contact.form.phone')}</label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-white border border-stone-200 rounded-3xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all placeholder:text-stone-300"
                      placeholder={t('contact.form.phonePlaceholder')}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-2">{t('contact.form.message')}</label>
                    <textarea
                      rows={6}
                      required
                      className="w-full bg-white border border-stone-200 rounded-3xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all resize-none placeholder:text-stone-300"
                      placeholder={t('contact.form.messagePlaceholder')}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-stone-900 text-white py-6 rounded-full font-bold text-lg hover:bg-rose-500 transition-all shadow-2xl shadow-stone-200 flex items-center justify-center space-x-3 group"
                  >
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    <span>{t('contact.form.submit')}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
