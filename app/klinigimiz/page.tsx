import React from 'react';
import ClinicClient from './ClinicClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kliniğimiz | Neva Aesthetic Clinic',
  description: 'İstanbul Nişantaşı\'ndaki modern kliniğimiz, uzman doktor kadromuz ve Beverly Hills standartlarındaki hizmet anlayışımız hakkında bilgi edinin.',
};

export default function ClinicPage() {
  return <ClinicClient />;
}
