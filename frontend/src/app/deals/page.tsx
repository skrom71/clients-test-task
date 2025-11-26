'use client';

import { useState, useEffect } from 'react';
import { DealsTable } from '@/components/deals/DealsTable';
import { dealsAPI, clientsAPI } from '@/lib/api';
import { Deal, Client, PaginatedResponse, DealStatus } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<{ status?: DealStatus; clientId?: string }>({});

  const fetchDeals = async () => {
    setLoading(true);
    try {
      // Завантажуємо всі угоди без пагінації
      const response: PaginatedResponse<Deal> = await dealsAPI.getAll({
        limit: 10000, // Велике значення для отримання всіх угод
        ...filters,
      });
      setDeals(response.data);
    } catch (error) {
      console.error('Error fetching deals:', error);
      alert('Помилка при завантаженні угод');
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      const response: PaginatedResponse<Client> = await clientsAPI.getAll({ limit: 1000 });
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    fetchDeals();
  }, [filters]);

  const handleFilterChange = (newFilters: { status?: DealStatus; clientId?: string }) => {
    setFilters(newFilters);
  };

  if (loading && deals.length === 0) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center">Завантаження...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Управління угодами</CardTitle>
          <CardDescription>Створюйте, редагуйте та видаляйте угоди</CardDescription>
        </CardHeader>
        <CardContent>
          <DealsTable
            deals={deals}
            clients={clients}
            onRefresh={fetchDeals}
            onFilterChange={handleFilterChange}
            currentFilters={filters}
          />
        </CardContent>
      </Card>
    </div>
  );
}

