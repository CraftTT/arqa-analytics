'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Sidebar } from '@/components/layout/Sidebar';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { FilterSheet } from '@/components/dashboard/FilterSheet';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { OrdersTable } from '@/components/dashboard/OrdersTable';
import { useAppContext } from '@/context/AppContext';
import { getRevenueByDateRange, getOrderCountByDateRange, getAverageOrderValue, getConversionRate } from '@/data/orders';
import '../i18n';

export default function Home() {
  const { t } = useTranslation();
  const { filters } = useAppContext();
  
  
  const revenue = getRevenueByDateRange(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  const orderCount = getOrderCountByDateRange(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  const aov = getAverageOrderValue(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  const conversionRate = getConversionRate(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 p-8 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
          <FilterSheet />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <MetricCard 
            title="revenue" 
            value={`${revenue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`} 
          />
          <MetricCard 
            title="orders" 
            value={orderCount} 
          />
          <MetricCard 
            title="aov" 
            value={`${Math.round(aov).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`} 
          />
          <MetricCard 
            title="conversionRate" 
            value={`${conversionRate.toFixed(2)}%`} 
          />
        </div>
        
        <div className="mb-6">
          <RevenueChart />
        </div>
        
        <div>
          <h2 className="text-2xl font-bold mb-4">{t('orders')}</h2>
          <OrdersTable />
        </div>
      </div>
    </div>
  );
}
