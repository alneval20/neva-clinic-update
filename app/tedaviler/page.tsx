import React from 'react';
import { treatments } from '@/lib/data';
import TreatmentsClient from './TreatmentsClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tedavilerimiz | Saç Ekimi, Botoks, Medikal Estetik',
  description: 'Neva Aesthetic Clinic tarafından sunulan profesyonel estetik tedavileri. Saç ekimi, botoks, dolgu, lazer tedavileri ve daha fazlası.',
};

export default function TreatmentsPage() {
  return <TreatmentsClient treatments={treatments} />;
}
