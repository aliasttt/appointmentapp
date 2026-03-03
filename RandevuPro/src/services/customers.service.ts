import type { Customer } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

async function getAll(): Promise<Customer[]> {
  const list = await mockStorage.getItem<Customer[]>(MOCK_KEYS.CUSTOMERS);
  return list ?? [];
}

export const customersService = {
  async list(businessId: string, search?: string): Promise<Customer[]> {
    let list = (await getAll()).filter((c) => c.business === businessId);
    if (search?.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.first_name.toLowerCase().includes(q) ||
          c.last_name.toLowerCase().includes(q) ||
          (c.email ?? '').toLowerCase().includes(q) ||
          (c.phone ?? '').includes(q)
      );
    }
    return list.sort((a, b) => (a.last_name + a.first_name).localeCompare(b.last_name + b.first_name));
  },

  async get(id: string): Promise<Customer | null> {
    const list = await getAll();
    return list.find((c) => c.id === id) ?? null;
  },

  async create(data: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> {
    const list = await getAll();
    const now = new Date().toISOString();
    const customer: Customer = {
      ...data,
      id: 'cust-' + Date.now(),
      created_at: now,
      updated_at: now,
    };
    list.push(customer);
    await mockStorage.setItem(MOCK_KEYS.CUSTOMERS, list);
    return customer;
  },

  async update(id: string, data: Partial<Customer>): Promise<Customer | null> {
    const list = await getAll();
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...data, updated_at: new Date().toISOString() };
    await mockStorage.setItem(MOCK_KEYS.CUSTOMERS, list);
    return list[idx];
  },

  async delete(id: string): Promise<boolean> {
    const list = await getAll();
    const next = list.filter((c) => c.id !== id);
    if (next.length === list.length) return false;
    await mockStorage.setItem(MOCK_KEYS.CUSTOMERS, next);
    return true;
  },
};
