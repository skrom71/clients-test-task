"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Deal,
  Client,
  DealStatus,
  CreateDealDto,
  UpdateDealDto,
} from "@/types";
import { DealForm } from "./DealForm";
import { dealsAPI } from "@/lib/api";

interface DealsTableProps {
  deals: Deal[];
  clients: Client[];
  onRefresh: () => void;
  onFilterChange: (filters: { status?: DealStatus; clientId?: string }) => void;
  currentFilters: { status?: DealStatus; clientId?: string };
}

const statusLabels: Record<DealStatus, string> = {
  [DealStatus.NEW]: "Нова",
  [DealStatus.IN_PROGRESS]: "В роботі",
  [DealStatus.WON]: "Виграна",
  [DealStatus.LOST]: "Програна",
};

export function DealsTable({
  deals,
  clients,
  onRefresh,
  onFilterChange,
  currentFilters,
}: DealsTableProps) {
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = async (data: CreateDealDto | UpdateDealDto) => {
    await dealsAPI.create(data as CreateDealDto);
    onRefresh();
  };

  const handleUpdate = async (data: CreateDealDto | UpdateDealDto) => {
    if (editingDeal) {
      await dealsAPI.update(editingDeal.id, data as UpdateDealDto);
      setEditingDeal(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Ви впевнені, що хочете видалити цю угоду?")) {
      setDeletingId(id);
      try {
        await dealsAPI.delete(id);
        onRefresh();
      } catch (error) {
        console.error("Error deleting deal:", error);
        alert("Помилка при видаленні угоди");
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleEdit = (deal: Deal) => {
    setEditingDeal(deal);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingDeal(null);
  };

  const getClientName = (clientId: string) => {
    const client = clients.find((c) => c.id === clientId);
    return client ? client.name : "Невідомий клієнт";
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Угоди</h2>
          <Button
            onClick={() => setIsFormOpen(true)}
            disabled={clients.length === 0}
          >
            Додати угоду
          </Button>
        </div>

        <div className="flex gap-4 items-center">
          <Select
            value={currentFilters.status || "all"}
            onValueChange={(value) =>
              onFilterChange({
                ...currentFilters,
                status: value === "all" ? undefined : (value as DealStatus),
              })
            }
          >
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Фільтр за статусом" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Всі статуси</SelectItem>
              <SelectItem value={DealStatus.NEW}>Нова</SelectItem>
              <SelectItem value={DealStatus.IN_PROGRESS}>В роботі</SelectItem>
              <SelectItem value={DealStatus.WON}>Виграна</SelectItem>
              <SelectItem value={DealStatus.LOST}>Програна</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={currentFilters.clientId || "all"}
            onValueChange={(value) =>
              onFilterChange({
                ...currentFilters,
                clientId: value === "all" ? undefined : value,
              })
            }
          >
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Фільтр за клієнтом" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Всі клієнти</SelectItem>
              {clients.map((client) => (
                <SelectItem key={client.id} value={client.id}>
                  {client.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Назва</TableHead>
              <TableHead>Сума</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Клієнт</TableHead>
              <TableHead>Дата створення</TableHead>
              <TableHead className="text-right">Дії</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  Немає угод
                </TableCell>
              </TableRow>
            ) : (
              deals.map((deal) => (
                <TableRow key={deal.id}>
                  <TableCell className="font-medium">{deal.title}</TableCell>
                  <TableCell>{deal.amount.toFixed(2)} ₴</TableCell>
                  <TableCell>{statusLabels[deal.status]}</TableCell>
                  <TableCell>{getClientName(deal.clientId)}</TableCell>
                  <TableCell>
                    {new Date(deal.createdAt).toLocaleDateString("uk-UA")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(deal)}
                      >
                        Редагувати
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(deal.id)}
                        disabled={deletingId === deal.id}
                      >
                        {deletingId === deal.id ? "Видалення..." : "Видалити"}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <DealForm
        open={isFormOpen}
        onOpenChange={handleFormClose}
        onSubmit={editingDeal ? handleUpdate : handleCreate}
        deal={editingDeal}
        clients={clients}
      />
    </>
  );
}
