import axios from "axios";

export type ClientPayload = {
     name: string;
     cpf: string;
     phone: string;
     postalCode: string;
     city: string;
     state: string;
     address: string;
     neighborhood: string;
     number: string;
     complement: string;
};

export type Client = ClientPayload & {
     id: number;
     active: boolean;
};

const api = axios.create({
     baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
});

export const clientsApi = {
     async list(): Promise<Client[]> {
          const response = await api.get<Client[]>("/clients");
          return response.data;
     },

     async create(client: ClientPayload): Promise<Client> {
          const response = await api.post<Client>("/clients", client);
          return response.data;
     },

     async update(id: number, client: ClientPayload): Promise<Client> {
          const response = await api.put<Client>(`/clients/${id}`, client);
          return response.data;
     },

     async deactivate(id: number): Promise<void> {
          await api.patch(`/clients/${id}/deactivate`);
     },
};
