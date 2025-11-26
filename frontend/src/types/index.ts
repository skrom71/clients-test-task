export enum DealStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  WON = 'WON',
  LOST = 'LOST',
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
  deals?: Deal[];
}

export interface Deal {
  id: string;
  title: string;
  amount: number;
  status: DealStatus;
  clientId: string;
  createdAt: string;
  updatedAt: string;
  client?: Client;
}

export interface CreateClientDto {
  name: string;
  email: string;
  phone?: string;
}

export interface UpdateClientDto {
  name?: string;
  email?: string;
  phone?: string;
}

export interface CreateDealDto {
  title: string;
  amount: number;
  status: DealStatus;
  clientId: string;
}

export interface UpdateDealDto {
  title?: string;
  amount?: number;
  status?: DealStatus;
  clientId?: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface FilterDealsQuery extends PaginationQuery {
  status?: DealStatus;
  clientId?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

