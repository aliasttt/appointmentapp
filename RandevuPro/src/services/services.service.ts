import type { Service } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

async function getAll(): Promise<Service[]> {
  const list = await mockStorage.getItem<Service[]>(MOCK_KEYS.SERVICES);
  return list ?? [];
}

export const servicesService = {
  async list(businessId: string): Promise<Service[]> {
    return (await getAll()).filter((s) => s.business === businessId);
  },

  async get(id: string): Promise<Service | null> {
    const list = await getAll();
    return list.find((s) => s.id === id) ?? null;
  },

  async create(data: Omit<Service, 'id'>): Promise<Service> {
    const list = await getAll();
    const service: Service = { ...data, id: 'svc-' + Date.now() };
    list.push(service);
    await mockStorage.setItem(MOCK_KEYS.SERVICES, list);
    return service;
  },

  async update(id: string, data: Partial<Service>): Promise<Service | null> {
    const list = await getAll();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...data };
    await mockStorage.setItem(MOCK_KEYS.SERVICES, list);
    return list[idx];
  },

  async delete(id: string): Promise<boolean> {
    const list = await getAll();
    const next = list.filter((s) => s.id !== id);
    if (next.length === list.length) return false;
    await mockStorage.setItem(MOCK_KEYS.SERVICES, next);
    return true;
  },
};
