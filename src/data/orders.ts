export interface OrderItem {
  sku: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  customerId: string;
  city: string;
  channel: string;
  status: string;
  total: number;
  items: OrderItem[];
  comment?: string;
}

export const orders: Order[] = [
  {
    id: "ORD-1001",
    date: "2025-08-01",
    customerId: "CUS-001",
    city: "Алматы",
    channel: "Web",
    status: "New",
    total: 52700,
    items: [
      { sku: "SKU-1", name: "Product A", qty: 2, price: 12000 },
      { sku: "SKU-2", name: "Product B", qty: 1, price: 28700 }
    ],
    comment: "Уточнить время доставки"
  },
  {
    id: "ORD-1002",
    date: "2025-08-02",
    customerId: "CUS-002",
    city: "Астана",
    channel: "Mobile",
    status: "Processing",
    total: 35000,
    items: [
      { sku: "SKU-3", name: "Product C", qty: 1, price: 35000 }
    ]
  },
  {
    id: "ORD-1003",
    date: "2025-08-03",
    customerId: "CUS-003",
    city: "Алматы",
    channel: "Offline",
    status: "Shipped",
    total: 64500,
    items: [
      { sku: "SKU-4", name: "Product D", qty: 3, price: 21500 }
    ]
  },
  {
    id: "ORD-1004",
    date: "2025-08-04",
    customerId: "CUS-001",
    city: "Алматы",
    channel: "Web",
    status: "Delivered",
    total: 42000,
    items: [
      { sku: "SKU-1", name: "Product A", qty: 1, price: 12000 },
      { sku: "SKU-5", name: "Product E", qty: 2, price: 15000 }
    ]
  },
  {
    id: "ORD-1005",
    date: "2025-08-05",
    customerId: "CUS-004",
    city: "Астана",
    channel: "Mobile",
    status: "New",
    total: 28700,
    items: [
      { sku: "SKU-2", name: "Product B", qty: 1, price: 28700 }
    ]
  },
  {
    id: "ORD-1006",
    date: "2025-08-06",
    customerId: "CUS-002",
    city: "Астана",
    channel: "Web",
    status: "Processing",
    total: 47000,
    items: [
      { sku: "SKU-6", name: "Product F", qty: 1, price: 47000 }
    ]
  },
  {
    id: "ORD-1007",
    date: "2025-08-07",
    customerId: "CUS-005",
    city: "Шымкент",
    channel: "Offline",
    status: "Shipped",
    total: 24000,
    items: [
      { sku: "SKU-1", name: "Product A", qty: 2, price: 12000 }
    ]
  },
  {
    id: "ORD-1008",
    date: "2025-08-08",
    customerId: "CUS-003",
    city: "Алматы",
    channel: "Mobile",
    status: "Delivered",
    total: 35000,
    items: [
      { sku: "SKU-3", name: "Product C", qty: 1, price: 35000 }
    ]
  },
  {
    id: "ORD-1009",
    date: "2025-08-09",
    customerId: "CUS-001",
    city: "Алматы",
    channel: "Web",
    status: "New",
    total: 57500,
    items: [
      { sku: "SKU-4", name: "Product D", qty: 1, price: 21500 },
      { sku: "SKU-6", name: "Product F", qty: 1, price: 36000 }
    ],
    comment: "Доставить до 18:00"
  },
  {
    id: "ORD-1010",
    date: "2025-08-10",
    customerId: "CUS-004",
    city: "Астана",
    channel: "Offline",
    status: "Processing",
    total: 30000,
    items: [
      { sku: "SKU-5", name: "Product E", qty: 2, price: 15000 }
    ]
  },
  {
    id: "ORD-1011",
    date: "2025-08-11",
    customerId: "CUS-005",
    city: "Шымкент",
    channel: "Mobile",
    status: "Shipped",
    total: 47000,
    items: [
      { sku: "SKU-6", name: "Product F", qty: 1, price: 47000 }
    ]
  },
  {
    id: "ORD-1012",
    date: "2025-08-12",
    customerId: "CUS-002",
    city: "Астана",
    channel: "Web",
    status: "Delivered",
    total: 43000,
    items: [
      { sku: "SKU-1", name: "Product A", qty: 1, price: 12000 },
      { sku: "SKU-3", name: "Product C", qty: 1, price: 31000 }
    ]
  },
  {
    id: "ORD-1013",
    date: "2025-08-13",
    customerId: "CUS-003",
    city: "Алматы",
    channel: "Offline",
    status: "New",
    total: 28700,
    items: [
      { sku: "SKU-2", name: "Product B", qty: 1, price: 28700 }
    ]
  },
  {
    id: "ORD-1014",
    date: "2025-08-14",
    customerId: "CUS-001",
    city: "Алматы",
    channel: "Mobile",
    status: "Processing",
    total: 43000,
    items: [
      { sku: "SKU-4", name: "Product D", qty: 2, price: 21500 }
    ]
  },
  {
    id: "ORD-1015",
    date: "2025-08-15",
    customerId: "CUS-004",
    city: "Астана",
    channel: "Web",
    status: "Shipped",
    total: 30000,
    items: [
      { sku: "SKU-5", name: "Product E", qty: 2, price: 15000 }
    ],
    comment: "Хрупкий товар"
  }
];

export const getOrdersByDateRange = (startDate: string, endDate: string) => {
  return orders.filter(order => {
    const orderDate = new Date(order.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return orderDate >= start && orderDate <= end;
  });
};

export const getOrdersByChannel = (channel: string) => {
  return orders.filter(order => order.channel === channel);
};

export const getOrdersByCity = (city: string) => {
  return orders.filter(order => order.city === city);
};

export const getOrdersByCustomerId = (customerId: string) => {
  return orders.filter(order => order.customerId === customerId);
};

export const getOrderById = (id: string) => {
  return orders.find(order => order.id === id);
};

export const getRevenueByDateRange = (startDate: string, endDate: string) => {
  const filteredOrders = getOrdersByDateRange(startDate, endDate);
  return filteredOrders.reduce((sum, order) => sum + order.total, 0);
};

export const getOrderCountByDateRange = (startDate: string, endDate: string) => {
  return getOrdersByDateRange(startDate, endDate).length;
};

export const getAverageOrderValue = (startDate: string, endDate: string) => {
  const filteredOrders = getOrdersByDateRange(startDate, endDate);
  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
  return filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;
};


export const visits: { [key: string]: number } = {
  "2025-08-01": 150,
  "2025-08-02": 180,
  "2025-08-03": 120,
  "2025-08-04": 200,
  "2025-08-05": 160,
  "2025-08-06": 190,
  "2025-08-07": 140,
  "2025-08-08": 170,
  "2025-08-09": 210,
  "2025-08-10": 130,
  "2025-08-11": 150,
  "2025-08-12": 180,
  "2025-08-13": 160,
  "2025-08-14": 190,
  "2025-08-15": 220
};

export const getVisitsByDateRange = (startDate: string, endDate: string) => {
  let totalVisits = 0;
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  for (const dateStr in visits) {
    const date = new Date(dateStr);
    if (date >= start && date <= end) {
      totalVisits += visits[dateStr];
    }
  }
  
  return totalVisits;
};

export const getConversionRate = (startDate: string, endDate: string) => {
  const orderCount = getOrderCountByDateRange(startDate, endDate);
  const visitCount = getVisitsByDateRange(startDate, endDate);
  return visitCount > 0 ? (orderCount / visitCount) * 100 : 0;
};