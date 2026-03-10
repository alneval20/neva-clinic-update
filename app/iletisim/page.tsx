import React from 'react';
import ContactClient from './ContactClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'İletişim | Neva Aesthetic Clinic',
  description: 'Bizimle iletişime geçin. İstanbul Nişantaşı\'ndaki kliniğimiz için randevu alın veya hizmetlerimiz hakkında bilgi isteyin.',
};

export default function ContactPage() {
  return <ContactClient />;
}
