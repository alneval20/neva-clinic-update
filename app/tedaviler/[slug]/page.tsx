import React from 'react';
import { notFound } from 'next/navigation';
import { treatments } from '@/lib/data';
import TreatmentDetailClient from './TreatmentDetailClient';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = treatments.find((t) => t.slug === slug);

  if (!treatment) {
    return {
      title: 'Tedavi Bulunamadı',
    };
  }

  return {
    title: treatment.title.TR,
    description: treatment.description.TR,
    openGraph: {
      title: `${treatment.title.TR} | Neva Aesthetic Clinic`,
      description: treatment.description.TR,
      images: [
        {
          url: treatment.image,
          width: 800,
          height: 1000,
          alt: treatment.title.TR,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${treatment.title.TR} | Neva Aesthetic Clinic`,
      description: treatment.description.TR,
      images: [treatment.image],
    },
  };
}

export default async function TreatmentDetail({ params }: PageProps) {
  const { slug } = await params;
  const treatment = treatments.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const otherTreatments = treatments.filter((t) => t.slug !== slug).slice(0, 3);

  return <TreatmentDetailClient treatment={treatment} otherTreatments={otherTreatments} />;
}
