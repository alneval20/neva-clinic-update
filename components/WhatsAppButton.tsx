'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const phoneNumber = '905000000000'; // Örnek numara
  const message = 'Merhaba, tedavi seçenekleri hakkında bilgi almak istiyorum.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-10 right-10 z-50 bg-rose-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(244,63,94,0.3)] flex items-center justify-center hover:bg-rose-600 transition-all duration-500 group"
      aria-label="WhatsApp ile iletişime geçin"
    >
      <MessageCircle size={28} />
      <div className="absolute right-full mr-6 bg-white text-stone-900 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap hidden md:block border border-stone-100 translate-x-4 group-hover:translate-x-0">
        Bize Yazın
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
