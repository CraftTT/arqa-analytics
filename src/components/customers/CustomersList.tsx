'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Customer, customers, getCustomersByCity, searchCustomers } from '@/data/customers';
import { getOrdersByCustomerId } from '@/data/orders';

export function CustomersList() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  const cities = ['all', 'almaty', 'astana', 'shymkent'];
  
  
  let filteredCustomers = cityFilter === 'all' 
    ? customers 
    : getCustomersByCity(cityFilter);
  
  if (searchQuery) {
    filteredCustomers = searchCustomers(searchQuery);
    if (cityFilter !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => 
        customer.city.toLowerCase() === cityFilter
      );
    }
  }
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Input
          placeholder={t('search')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-64"
        />
        <div className="flex space-x-2">
          {cities.map((city) => (
            <Button
              key={city}
              variant={cityFilter === city ? 'default' : 'outline'}
              onClick={() => setCityFilter(city)}
            >
              {t(city)}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => (
          <Card 
            key={customer.id} 
            className="cursor-pointer hover:bg-accent/50 transition-colors"
            onClick={() => setSelectedCustomer(customer)}
          >
            <CardHeader className="pb-2">
              <CardTitle>{customer.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <p><span className="text-muted-foreground">{t('email')}:</span> {customer.email}</p>
                <p><span className="text-muted-foreground">{t('city')}:</span> {customer.city}</p>
                <div className="flex justify-between mt-4">
                  <div>
                    <p className="text-muted-foreground">{t('ltv')}</p>
                    <p className="text-lg font-medium">{customer.ltv.toLocaleString()} ₸</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{t('orders')}</p>
                    <p className="text-lg font-medium">{customer.ordersCount}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {}
      <Dialog open={!!selectedCustomer} onOpenChange={(open) => !open && setSelectedCustomer(null)}>
        {selectedCustomer && (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{t('customerDetails')} - {selectedCustomer.name}</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <h3 className="font-medium">{t('customerInfo')}</h3>
                <div className="mt-2 space-y-1">
                  <p><span className="text-muted-foreground">{t('email')}:</span> {selectedCustomer.email}</p>
                  <p><span className="text-muted-foreground">{t('city')}:</span> {selectedCustomer.city}</p>
                  <p><span className="text-muted-foreground">{t('ltv')}:</span> {selectedCustomer.ltv.toLocaleString()} ₸</p>
                  <p><span className="text-muted-foreground">{t('orders')}:</span> {selectedCustomer.ordersCount}</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium">{t('orderHistory')}</h3>
                <div className="mt-2">
                  {(() => {
                    const customerOrders = getOrdersByCustomerId(selectedCustomer.id);
                    return customerOrders.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t('orderId')}</TableHead>
                            <TableHead>{t('date')}</TableHead>
                            <TableHead>{t('status')}</TableHead>
                            <TableHead className="text-right">{t('total')}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {customerOrders.map((order) => (
                            <TableRow key={order.id}>
                              <TableCell>{order.id}</TableCell>
                              <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                              <TableCell>{t(order.status.toLowerCase())}</TableCell>
                              <TableCell className="text-right">{order.total.toLocaleString()} ₸</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <p className="text-muted-foreground">{t('noOrders')}</p>
                    );
                  })()} 
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}