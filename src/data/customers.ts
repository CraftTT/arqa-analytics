export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  ltv: number;
  ordersCount: number;
}

export const customers: Customer[] = [
  { 
    id: "CUS-001", 
    name: "Aigerim K.", 
    email: "aigerim@example.com", 
    city: "Алматы", 
    ltv: 245000, 
    ordersCount: 6 
  },
  { 
    id: "CUS-002", 
    name: "Bolat M.", 
    email: "bolat@example.com", 
    city: "Астана", 
    ltv: 125000, 
    ordersCount: 3 
  },
  { 
    id: "CUS-003", 
    name: "Dinara S.", 
    email: "dinara@example.com", 
    city: "Алматы", 
    ltv: 128200, 
    ordersCount: 3 
  },
  { 
    id: "CUS-004", 
    name: "Erlan T.", 
    email: "erlan@example.com", 
    city: "Астана", 
    ltv: 58700, 
    ordersCount: 2 
  },
  { 
    id: "CUS-005", 
    name: "Gaukhar Z.", 
    email: "gaukhar@example.com", 
    city: "Шымкент", 
    ltv: 71000, 
    ordersCount: 2 
  }
];

export const getCustomerById = (id: string) => {
  return customers.find(customer => customer.id === id);
};

export const getCustomersByCity = (city: string) => {
  
  const cityMap: Record<string, string> = {
    'almaty': 'Алматы',
    'astana': 'Астана',
    'shymkent': 'Шымкент'
  };
  
  const targetCity = cityMap[city] || city;
  return customers.filter(customer => customer.city === targetCity);
};

export const searchCustomers = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return customers.filter(customer => 
    customer.name.toLowerCase().includes(lowerQuery) || 
    customer.email.toLowerCase().includes(lowerQuery)
  );
};