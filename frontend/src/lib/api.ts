import {
  Client,
  Deal,
  CreateClientDto,
  UpdateClientDto,
  CreateDealDto,
  UpdateDealDto,
  PaginationQuery,
  FilterDealsQuery,
  PaginatedResponse,
} from "@/types";

const API_BASE_URL = process.env.SERVER_URL || "http://localhost:4000/api";

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "An error occurred" }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Clients API
export const clientsAPI = {
  getAll: async (
    query?: PaginationQuery
  ): Promise<PaginatedResponse<Client>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append("page", query.page.toString());
    if (query?.limit) params.append("limit", query.limit.toString());
    const queryString = params.toString();
    const response = await fetchAPI<{
      data: Client[];
      meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    }>(`/clients${queryString ? `?${queryString}` : ""}`);

    // Трансформуємо відповідь з backend у формат, який очікує frontend
    return {
      data: response.data,
      total: response.meta.total,
      page: response.meta.page,
      limit: response.meta.limit,
      totalPages: response.meta.totalPages,
    };
  },

  getOne: async (id: string): Promise<Client> => {
    return fetchAPI<Client>(`/clients/${id}`);
  },

  create: async (data: CreateClientDto): Promise<Client> => {
    return fetchAPI<Client>("/clients", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: UpdateClientDto): Promise<Client> => {
    return fetchAPI<Client>(`/clients/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<void> => {
    return fetchAPI<void>(`/clients/${id}`, {
      method: "DELETE",
    });
  },
};

// Deals API
export const dealsAPI = {
  getAll: async (
    query?: FilterDealsQuery
  ): Promise<PaginatedResponse<Deal>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append("page", query.page.toString());
    if (query?.limit) params.append("limit", query.limit.toString());
    if (query?.status) params.append("status", query.status);
    if (query?.clientId) params.append("clientId", query.clientId);
    const queryString = params.toString();
    const response = await fetchAPI<{
      data: Deal[];
      meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    }>(`/deals${queryString ? `?${queryString}` : ""}`);

    // Трансформуємо відповідь з backend у формат, який очікує frontend
    return {
      data: response.data,
      total: response.meta.total,
      page: response.meta.page,
      limit: response.meta.limit,
      totalPages: response.meta.totalPages,
    };
  },

  create: async (data: CreateDealDto): Promise<Deal> => {
    return fetchAPI<Deal>("/deals", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: UpdateDealDto): Promise<Deal> => {
    return fetchAPI<Deal>(`/deals/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<void> => {
    return fetchAPI<void>(`/deals/${id}`, {
      method: "DELETE",
    });
  },
};
