'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Client } from '@/types';
import { ClientForm } from './ClientForm';
import { clientsAPI } from '@/lib/api';
import { CreateClientDto, UpdateClientDto } from '@/types';

interface ClientsTableProps {
  clients: Client[];
  onRefresh: () => void;
}

export function ClientsTable({ clients, onRefresh }: ClientsTableProps) {
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = async (data: CreateClientDto) => {
    await clientsAPI.create(data);
    onRefresh();
  };

  const handleUpdate = async (data: UpdateClientDto) => {
    if (editingClient) {
      await clientsAPI.update(editingClient.id, data);
      setEditingClient(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Ви впевнені, що хочете видалити цього клієнта? Всі його угоди також будуть видалені.')) {
      setDeletingId(id);
      try {
        await clientsAPI.delete(id);
        onRefresh();
      } catch (error) {
        console.error('Error deleting client:', error);
        alert('Помилка при видаленні клієнта');
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingClient(null);
  };

  return (
    <>
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Клієнти</h2>
        <Button onClick={() => setIsFormOpen(true)}>Додати клієнта</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ім'я</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Телефон</TableHead>
              <TableHead>Дата створення</TableHead>
              <TableHead className="text-right">Дії</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  Немає клієнтів
                </TableCell>
              </TableRow>
            ) : (
              clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.phone || '-'}</TableCell>
                  <TableCell>
                    {new Date(client.createdAt).toLocaleDateString('uk-UA')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(client)}
                      >
                        Редагувати
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(client.id)}
                        disabled={deletingId === client.id}
                      >
                        {deletingId === client.id ? 'Видалення...' : 'Видалити'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ClientForm
        open={isFormOpen}
        onOpenChange={handleFormClose}
        onSubmit={editingClient ? handleUpdate : handleCreate}
        client={editingClient}
      />
    </>
  );
}

