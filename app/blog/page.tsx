'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

import { useLanguage } from '@/context/LanguageContext';

export default function BlogPage() {
  const { t } = useLanguage();
  const blogPosts = Array.isArray(t('blogPage.posts')) ? t('blogPage.posts') : [];

  return (
    <div className="pt-40 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <div className="h-px w-8 bg-rose-300"></div>
            <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">{t('blogPage.badge')}</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-8"
          >
            {t('blogPage.title')} <br /> <span className="italic font-light text-rose-400">{t('blogPage.italicTitle')}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-stone-600 leading-relaxed font-light"
          >
            {t('blogPage.desc')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {blogPosts.map((post: any, i: number) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/9] rounded-[40px] overflow-hidden mb-10 shadow-2xl shadow-stone-200">
                <Image
                  src={post.image || `https://picsum.photos/seed/blog${post.id}/800/600`}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 left-8">
                  <span className="bg-white/90 backdrop-blur-sm text-stone-900 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="space-y-6 px-4">
                <div className="flex items-center space-x-8 text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em]">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} className="text-rose-400" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User size={14} className="text-rose-400" />
                    <span>{post.author}</span>
                  </div>
                </div>
                <h2 className="text-3xl font-serif font-bold text-stone-900 group-hover:text-rose-500 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-stone-500 leading-relaxed text-lg font-light line-clamp-2">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-xs font-bold tracking-widest text-stone-900 hover:text-rose-500 transition-colors pt-4 uppercase group/link"
                >
                  {t('blogPage.readMore')} <ArrowRight className="ml-2 group-hover/link:translate-x-2 transition-transform" size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
