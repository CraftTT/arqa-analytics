'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FilterState, DateRange, useAppContext, getPresetDateRanges } from '@/context/AppContext';

const channels = ['all', 'web', 'mobile', 'offline'];
const cities = ['all', 'almaty', 'astana', 'shymkent'];

export function FilterSheet() {
  const { t } = useTranslation();
  const { filters, setFilters } = useAppContext();
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);
  const [activePreset, setActivePreset] = useState('custom');
  
  const presetDateRanges = getPresetDateRanges();
  
  const handlePresetChange = (preset: string) => {
    setActivePreset(preset);
    setLocalFilters(prev => ({
      ...prev,
      dateRange: presetDateRanges[preset as keyof typeof presetDateRanges],
    }));
  };
  
  const handleChannelChange = (channel: string) => {
    setLocalFilters(prev => ({ ...prev, channel }));
  };
  
  const handleCityChange = (city: string) => {
    setLocalFilters(prev => ({ ...prev, city }));
  };
  
  const handleApply = () => {
    setFilters(localFilters);
  };
  
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{t('filters')}</Button>
      </SheetTrigger>
      <SheetContent className="p-6">
        <SheetHeader>
          <SheetTitle>{t('filters')}</SheetTitle>
        </SheetHeader>
        <div className="py-4 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-medium">{t('period')}</h3>
            <Tabs defaultValue="custom" value={activePreset} onValueChange={handlePresetChange}>
              <TabsList className="grid grid-cols-5 w-full">
                <TabsTrigger value="7d">7d</TabsTrigger>
                <TabsTrigger value="30d">30d</TabsTrigger>
                <TabsTrigger value="qtd">QTD</TabsTrigger>
                <TabsTrigger value="ytd">YTD</TabsTrigger>
                <TabsTrigger value="custom">{t('custom')}</TabsTrigger>
              </TabsList>
              <TabsContent value="custom" className="mt-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs">{t('startDate')}</label>
                    <input
                      type="date"
                      value={localFilters.dateRange.startDate}
                      onChange={(e) => setLocalFilters(prev => ({
                        ...prev,
                        dateRange: {
                          ...prev.dateRange,
                          startDate: e.target.value,
                        },
                      }))}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="text-xs">{t('endDate')}</label>
                    <input
                      type="date"
                      value={localFilters.dateRange.endDate}
                      onChange={(e) => setLocalFilters(prev => ({
                        ...prev,
                        dateRange: {
                          ...prev.dateRange,
                          endDate: e.target.value,
                        },
                      }))}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">{t('channel')}</h3>
            <div className="grid grid-cols-4 gap-2">
              {channels.map((channel) => (
                <Button
                  key={channel}
                  variant={localFilters.channel === channel ? 'default' : 'outline'}
                  onClick={() => handleChannelChange(channel)}
                  className="w-full"
                >
                  {t(channel)}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">{t('city')}</h3>
            <div className="grid grid-cols-4 gap-2">
              {cities.map((city) => (
                <Button
                  key={city}
                  variant={localFilters.city === city ? 'default' : 'outline'}
                  onClick={() => handleCityChange(city)}
                  className="w-full"
                >
                  {t(city)}
                </Button>
              ))}
            </div>
          </div>
          
          <Button onClick={handleApply} className="w-full">
            {t('apply')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}