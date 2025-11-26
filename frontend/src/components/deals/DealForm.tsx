"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Deal,
  CreateDealDto,
  UpdateDealDto,
  DealStatus,
  Client,
} from "@/types";

interface DealFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateDealDto | UpdateDealDto) => Promise<void>;
  deal?: Deal | null;
  clients: Client[];
}

export function DealForm({
  open,
  onOpenChange,
  onSubmit,
  deal,
  clients,
}: DealFormProps) {
  const [formData, setFormData] = useState<CreateDealDto>({
    title: "",
    amount: 0,
    status: DealStatus.NEW,
    clientId: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (deal) {
      setFormData({
        title: deal.title,
        amount: deal.amount,
        status: deal.status,
        clientId: deal.clientId,
      });
    } else {
      setFormData({
        title: "",
        amount: 0,
        status: DealStatus.NEW,
        clientId: clients.length > 0 ? clients[0].id : "",
      });
    }
  }, [deal, open, clients]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientId) {
      alert("Будь ласка, виберіть клієнта");
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      onOpenChange(false);
      setFormData({
        title: "",
        amount: 0,
        status: DealStatus.NEW,
        clientId: clients.length > 0 ? clients[0].id : "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(
        error instanceof Error ? error.message : "Помилка при збереженні угоди"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {deal ? "Редагувати угоду" : "Створити угоду"}
          </DialogTitle>
          <DialogDescription>
            {deal
              ? "Внесіть зміни до інформації про угоду."
              : "Заповніть форму для створення нової угоди."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Назва *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">Сума *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: parseFloat(e.target.value) || 0,
                  })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Статус *</Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData({ ...formData, status: value as DealStatus })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={DealStatus.NEW}>Нова</SelectItem>
                  <SelectItem value={DealStatus.IN_PROGRESS}>
                    В роботі
                  </SelectItem>
                  <SelectItem value={DealStatus.WON}>Виграна</SelectItem>
                  <SelectItem value={DealStatus.LOST}>Програна</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="clientId">Клієнт *</Label>
              <Select
                value={formData.clientId}
                onValueChange={(value) =>
                  setFormData({ ...formData, clientId: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Виберіть клієнта" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name} ({client.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Скасувати
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Збереження..." : deal ? "Оновити" : "Створити"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
