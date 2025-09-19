'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useAppContext } from '@/context/AppContext';
import { getOrdersByDateRange } from '@/data/orders';

type ChartType = 'bar' | 'line';
type GroupBy = 'day' | 'week';

export function RevenueChart() {
  const { t } = useTranslation();
  const { filters } = useAppContext();
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [groupBy, setGroupBy] = useState<GroupBy>('day');
  
  const orders = getOrdersByDateRange(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  
  const filteredOrders = orders.filter(order => {
    const channelMatch = filters.channel === 'all' || order.channel.toLowerCase() === filters.channel;
    const cityMatch = filters.city === 'all' || order.city.toLowerCase() === filters.city;
    return channelMatch && cityMatch;
  });
  
  
  const groupedData = filteredOrders.reduce((acc, order) => {
    const date = new Date(order.date);
    let key;
    
    if (groupBy === 'day') {
      key = order.date;
    } else {
      
      const dayOfWeek = date.getDay();
      const firstDayOfWeek = new Date(date);
      firstDayOfWeek.setDate(date.getDate() - dayOfWeek);
      key = firstDayOfWeek.toISOString().split('T')[0];
    }
    
    if (!acc[key]) {
      acc[key] = {
        date: key,
        revenue: 0,
        orders: 0,
      };
    }
    
    acc[key].revenue += order.total;
    acc[key].orders += 1;
    
    return acc;
  }, {} as Record<string, { date: string; revenue: number; orders: number }>);
  
  
  const chartData = Object.values(groupedData).sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  
  const formattedData = chartData.map(item => ({
    ...item,
    formattedDate: new Date(item.date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: 'short',
    }),
  }));
  
  return (
    <Card className="col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{t('revenue')}</CardTitle>
        <div className="flex space-x-2">
          <Tabs defaultValue="bar" value={chartType} onValueChange={(value) => setChartType(value as ChartType)}>
            <TabsList>
              <TabsTrigger value="bar">{t('barChart')}</TabsTrigger>
              <TabsTrigger value="line">{t('lineChart')}</TabsTrigger>
            </TabsList>
          </Tabs>
          <Tabs defaultValue="day" value={groupBy} onValueChange={(value) => setGroupBy(value as GroupBy)}>
            <TabsList>
              <TabsTrigger value="day">{t('daily')}</TabsTrigger>
              <TabsTrigger value="week">{t('weekly')}</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={formattedData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="formattedDate" />
              <YAxis />
              <Tooltip 
                formatter={(value) => [`${value.toLocaleString()} ₸`, t('revenue')]}
                labelFormatter={(label) => label}
              />
              <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={formattedData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="formattedDate" />
              <YAxis />
              <Tooltip 
                formatter={(value) => [`${value.toLocaleString()} ₸`, t('revenue')]}
                labelFormatter={(label) => label}
              />
              <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}