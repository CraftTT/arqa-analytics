import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
      'metrics': 'Метрики',
      'revenue': 'Выручка',
      'orders': 'Заказы',
      'aov': 'Средний чек',
      'conversionRate': 'Конверсия',
      'dashboard': 'Дашборд',
      'customers': 'Клиенты',
      'settings': 'Настройки',
      'apply': 'Применить',
      'export': 'Экспорт',
      'search': 'Поиск',
      'channel': 'Канал',
      'city': 'Город',
      'period': 'Период',
      'all': 'Все',
      'web': 'Веб',
      'mobile': 'Мобильный',
      'offline': 'Оффлайн',
      'almaty': 'Алматы',
      'astana': 'Астана',
      'shymkent': 'Шымкент',
      'orderDetails': 'Детали заказа',
      'customerDetails': 'Информация о клиенте',
      'status': 'Статус',
      'new': 'Новый',
      'processing': 'В обработке',
      'shipped': 'Отправлен',
      'delivered': 'Доставлен',
      'theme': 'Тема',
      'light': 'Светлая',
      'dark': 'Темная',
      'language': 'Язык',
      'email': 'Email',
      'ltv': 'Сумма покупок',
      'ordersCount': 'Кол-во заказов',
      'customerInfo': 'Информация о клиенте',
      'orderHistory': 'История заказов',
      'orderId': 'ID заказа',
      'date': 'Дата',
      'total': 'Сумма',
      'noOrders': 'Нет заказов',
      'startDate': 'Начальная дата',
      'endDate': 'Конечная дата',
      'custom': 'Свой период',
      'orderInfo': 'Информация о заказе',
      'items': 'Товары',
      'product': 'Товар',
      'qty': 'Кол-во',
      'price': 'Цена',
      'subtotal': 'Подытог',
      'comment': 'Комментарий',
      'customer': 'Клиент',
      'next': 'Далее',
      'previous': 'Назад',
    }
  },
  en: {
    translation: {
      'metrics': 'Metrics',
      'revenue': 'Revenue',
      'orders': 'Orders',
      'aov': 'AOV',
      'conversionRate': 'Conversion Rate',
      'dashboard': 'Dashboard',
      'customers': 'Customers',
      'settings': 'Settings',
      'apply': 'Apply',
      'export': 'Export',
      'search': 'Search',
      'channel': 'Channel',
      'city': 'City',
      'period': 'Period',
      'all': 'All',
      'web': 'Web',
      'mobile': 'Mobile',
      'offline': 'Offline',
      'almaty': 'Almaty',
      'astana': 'Astana',
      'shymkent': 'Shymkent',
      'orderDetails': 'Order Details',
      'customerDetails': 'Customer Details',
      'status': 'Status',
      'new': 'New',
      'processing': 'Processing',
      'shipped': 'Shipped',
      'delivered': 'Delivered',
      'theme': 'Theme',
      'light': 'Light',
      'dark': 'Dark',
      'language': 'Language',
      'email': 'Email',
      'ltv': 'Lifetime Value',
      'ordersCount': 'Order Count',
      'customerInfo': 'Customer Information',
      'orderHistory': 'Order History',
      'orderId': 'Order ID',
      'date': 'Date',
      'total': 'Total',
      'noOrders': 'No orders',
      'startDate': 'Start Date',
      'endDate': 'End Date',
      'custom': 'Custom Period',
      'orderInfo': 'Order Information',
      'items': 'Items',
      'product': 'Product',
      'qty': 'Qty',
      'price': 'Price',
      'subtotal': 'Subtotal',
      'comment': 'Comment',
      'customer': 'Customer',
      'next': 'Next',
      'previous': 'Previous',
    }
  }
};


const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('language') || 'ru';
  }
  return 'ru';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;