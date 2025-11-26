'use client';

import { useState, useEffect } from 'react';
import { ClientsTable } from '@/components/clients/ClientsTable';
import { clientsAPI } from '@/lib/api';
import { Client, PaginatedResponse } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, setLimit] = useState(10);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const response: PaginatedResponse<Client> = await clientsAPI.getAll({
        page,
        limit,
      });
      setClients(response.data);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Error fetching clients:', error);
      alert('Помилка при завантаженні клієнтів');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, [page, limit]);

  const handleLimitChange = (newLimit: string) => {
    setLimit(Number(newLimit));
    setPage(1); // Скидаємо на першу сторінку при зміні limit
  };

  if (loading && clients.length === 0) {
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
          <CardTitle>Управління клієнтами</CardTitle>
          <CardDescription>Створюйте, редагуйте та видаляйте клієнтів</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span>Показувати на сторінці:</span>
              <Select value={limit.toString()} onValueChange={handleLimitChange}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="30">30</SelectItem>
                  <SelectItem value="40">40</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <ClientsTable clients={clients} onRefresh={fetchClients} />

          <div className="mt-4 flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Попередня
            </Button>
            <span className="flex items-center px-4">
              Сторінка {page} з {totalPages}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Наступна
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

