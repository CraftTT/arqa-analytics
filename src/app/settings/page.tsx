'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { SettingsForm } from '@/components/settings/SettingsForm';
import { useTranslation } from 'react-i18next';
import '../../i18n';

export default function SettingsPage() {
  const { t } = useTranslation();
  
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">{t('settings')}</h1>
        <SettingsForm />
      </div>
    </div>
  );
}