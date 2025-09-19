'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Order, getOrdersByDateRange } from '@/data/orders';
import { useAppContext } from '@/context/AppContext';
import { getCustomerById } from '@/data/customers';

type SortField = 'date' | 'total' | 'status';
type SortDirection = 'asc' | 'desc';

export function OrdersTable() {
  const { t } = useTranslation();
  const { filters } = useAppContext();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  const itemsPerPage = 10;
  
  
  const orders = getOrdersByDateRange(
    filters.dateRange.startDate,
    filters.dateRange.endDate
  );
  
  
  const filteredByFilters = orders.filter(order => {
    const channelMatch = filters.channel === 'all' || order.channel.toLowerCase() === filters.channel;
    const cityMatch = filters.city === 'all' || order.city.toLowerCase() === filters.city.toLowerCase();
    return channelMatch && cityMatch;
  });
  
  
  const filteredOrders = filteredByFilters.filter(order => {
    const customer = getCustomerById(order.customerId);
    const searchLower = searchQuery.toLowerCase();
    
    return (
      order.id.toLowerCase().includes(searchLower) ||
      (customer?.name.toLowerCase().includes(searchLower)) ||
      order.city.toLowerCase().includes(searchLower) ||
      order.channel.toLowerCase().includes(searchLower) ||
      order.status.toLowerCase().includes(searchLower)
    );
  });
  
  
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortField === 'date') {
      return sortDirection === 'asc'
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    
    if (sortField === 'total') {
      return sortDirection === 'asc' ? a.total - b.total : b.total - a.total;
    }
    
    if (sortField === 'status') {
      return sortDirection === 'asc'
        ? a.status.localeCompare(b.status)
        : b.status.localeCompare(a.status);
    }
    
    return 0;
  });
  
  
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const paginatedOrders = sortedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  const handleStatusChange = (order: Order, newStatus: string) => {
    
    console.log(`Changing order ${order.id} status from ${order.status} to ${newStatus}`);
    
    setSelectedOrder(null);
  };
  
  const exportToCSV = () => {
    const headers = ['Order ID', 'Date', 'Customer', 'City', 'Channel', 'Status', 'Total'];
    
    const csvData = filteredOrders.map(order => {
      const customer = getCustomerById(order.customerId);
      return [
        order.id,
        order.date,
        customer?.name || '',
        order.city,
        order.channel,
        order.status,
        order.total
      ].join(',');
    });
    
    const csv = [headers.join(','), ...csvData].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Input
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64"
          />
        </div>
        <Button onClick={exportToCSV}>{t('export')}</Button>
      </div>
      
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead onClick={() => handleSort('date')} className="cursor-pointer">
                {t('date')} {sortField === 'date' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead>{t('customer')}</TableHead>
              <TableHead>{t('city')}</TableHead>
              <TableHead>{t('channel')}</TableHead>
              <TableHead onClick={() => handleSort('status')} className="cursor-pointer">
                {t('status')} {sortField === 'status' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead onClick={() => handleSort('total')} className="cursor-pointer text-right">
                {t('total')} {sortField === 'total' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedOrders.map((order) => {
              const customer = getCustomerById(order.customerId);
              return (
                <TableRow 
                  key={order.id} 
                  className="cursor-pointer hover:bg-muted"
                  onClick={() => setSelectedOrder(order)}
                >
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{new Date(order.date).toLocaleDateString('ru-RU', {day: '2-digit', month: '2-digit', year: 'numeric'}).replace(/\
                  <TableCell>{customer?.name}</TableCell>
                  <TableCell>{order.city}</TableCell>
                  <TableCell>{order.channel}</TableCell>
                  <TableCell>{t(order.status.toLowerCase())}</TableCell>
                  <TableCell className="text-right">{order.total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center space-x-2 mt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            {t('previous')}
          </Button>
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                onClick={() => setCurrentPage(page)}
                className="w-8 h-8 p-0"
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            {t('next')}
          </Button>
        </div>
      )}
      
      {}
      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        {selectedOrder && (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{t('orderDetails')} - {selectedOrder.id}</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <h3 className="font-medium">{t('orderInfo')}</h3>
                <div className="mt-2 space-y-1">
                  <p><span className="text-muted-foreground">{t('date')}:</span> {new Date(selectedOrder.date).toLocaleDateString()}</p>
                  <p><span className="text-muted-foreground">{t('customer')}:</span> {getCustomerById(selectedOrder.customerId)?.name}</p>
                  <p><span className="text-muted-foreground">{t('city')}:</span> {selectedOrder.city}</p>
                  <p><span className="text-muted-foreground">{t('channel')}:</span> {selectedOrder.channel}</p>
                  <p>
                    <span className="text-muted-foreground">{t('status')}:</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="ml-2 h-8 px-2">
                          {t(selectedOrder.status.toLowerCase())}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder, 'New')}>
                          {t('new')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder, 'Processing')}>
                          {t('processing')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder, 'Shipped')}>
                          {t('shipped')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder, 'Delivered')}>
                          {t('delivered')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </p>
                  {selectedOrder.comment && (
                    <p><span className="text-muted-foreground">{t('comment')}:</span> {selectedOrder.comment}</p>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium">{t('items')}</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('product')}</TableHead>
                      <TableHead className="text-right">{t('qty')}</TableHead>
                      <TableHead className="text-right">{t('price')}</TableHead>
                      <TableHead className="text-right">{t('subtotal')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item) => (
                      <TableRow key={item.sku}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell className="text-right">{item.qty}</TableCell>
                        <TableCell className="text-right">{item.price.toLocaleString()} ₸</TableCell>
                        <TableCell className="text-right">{(item.price * item.qty).toLocaleString()} ₸</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell colSpan={3} className="text-right font-medium">{t('total')}:</TableCell>
                      <TableCell className="text-right font-medium">{selectedOrder.total.toLocaleString()} ₸</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}