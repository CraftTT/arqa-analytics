'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type DateRange = {
  startDate: string;
  endDate: string;
};

export type FilterState = {
  dateRange: DateRange;
  channel: string;
  city: string;
};

export type ThemeType = 'light' | 'dark';
export type LanguageType = 'ru' | 'en';

type AppContextType = {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  language: LanguageType;
  setLanguage: (language: LanguageType) => void;
};

const defaultDateRange = {
  startDate: '2025-08-01',
  endDate: '2025-08-15',
};

const defaultFilters: FilterState = {
  dateRange: defaultDateRange,
  channel: 'all',
  city: 'all',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  
  const [filters, setFilters] = useState<FilterState>(() => {
    if (typeof window !== 'undefined') {
      const savedFilters = localStorage.getItem('filters');
      return savedFilters ? JSON.parse(savedFilters) : defaultFilters;
    }
    return defaultFilters;
  });
  
  const [theme, setTheme] = useState<ThemeType>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as ThemeType) || 'light';
    }
    return 'light';
  });
  
  const [language, setLanguage] = useState<LanguageType>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('language') as LanguageType) || 'ru';
    }
    return 'ru';
  });
  
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('filters', JSON.stringify(filters));
    }
  }, [filters]);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme);
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  }, [theme]);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language);
    }
  }, [language]);

  return (
    <AppContext.Provider
      value={{
        filters,
        setFilters,
        theme,
        setTheme,
        language,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const getPresetDateRanges = () => {
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  
  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(today.getDate() - 30);
  
  const startOfQuarter = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1);
  const startOfYear = new Date(today.getFullYear(), 0, 1);
  
  return {
    '7d': {
      startDate: sevenDaysAgo.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
    },
    '30d': {
      startDate: thirtyDaysAgo.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
    },
    'qtd': {
      startDate: startOfQuarter.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
    },
    'ytd': {
      startDate: startOfYear.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
    },
    'custom': defaultDateRange,
  };
};