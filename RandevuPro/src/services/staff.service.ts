import type { Staff } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

async function getAll(): Promise<Staff[]> {
  const list = await mockStorage.getItem<Staff[]>(MOCK_KEYS.STAFF);
  return list ?? [];
}

export const staffService = {
  async list(businessId: string): Promise<Staff[]> {
    return (await getAll()).filter((s) => s.business === businessId);
  },

  async get(id: string): Promise<Staff | null> {
    const list = await getAll();
    return list.find((s) => s.id === id) ?? null;
  },

  async create(data: Omit<Staff, 'id'>): Promise<Staff> {
    const list = await getAll();
    const staff: Staff = { ...data, id: 'staff-' + Date.now() };
    list.push(staff);
    await mockStorage.setItem(MOCK_KEYS.STAFF, list);
    return staff;
  },

  async update(id: string, data: Partial<Staff>): Promise<Staff | null> {
    const list = await getAll();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...data };
    await mockStorage.setItem(MOCK_KEYS.STAFF, list);
    return list[idx];
  },

  async delete(id: string): Promise<boolean> {
    const list = await getAll();
    const next = list.filter((s) => s.id !== id);
    if (next.length === list.length) return false;
    await mockStorage.setItem(MOCK_KEYS.STAFF, next);
    return true;
  },
};
