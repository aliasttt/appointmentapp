import type { Appointment, AppointmentStatus } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

function sortByStart(a: Appointment[]) {
  return [...a].sort((x, y) => new Date(x.start_at).getTime() - new Date(y.start_at).getTime());
}

async function getAll(): Promise<Appointment[]> {
  const list = await mockStorage.getItem<Appointment[]>(MOCK_KEYS.APPOINTMENTS);
  return list ?? [];
}

// API-like interface: list, get, create, update, delete
export const appointmentsService = {
  async list(businessId: string, params?: { from?: string; to?: string; status?: AppointmentStatus }): Promise<Appointment[]> {
    const list = await getAll();
    let filtered = list.filter((a) => a.business === businessId);
    if (params?.from) {
      const from = new Date(params.from).getTime();
      filtered = filtered.filter((a) => new Date(a.start_at).getTime() >= from);
    }
    if (params?.to) {
      const to = new Date(params.to).getTime();
      filtered = filtered.filter((a) => new Date(a.start_at).getTime() <= to);
    }
    if (params?.status) filtered = filtered.filter((a) => a.status === params.status);
    return sortByStart(filtered);
  },

  async get(id: string): Promise<Appointment | null> {
    const list = await getAll();
    return list.find((a) => a.id === id) ?? null;
  },

  async create(data: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>): Promise<Appointment> {
    const list = await getAll();
    const now = new Date().toISOString();
    const id = 'apt-' + Date.now();
    const start = new Date(data.start_at);
    const end = data.end_at ? new Date(data.end_at) : new Date(start.getTime() + 60 * 60 * 1000);
    const appointment: Appointment = {
      ...data,
      id,
      start_at: data.start_at,
      end_at: end.toISOString(),
      created_at: now,
      updated_at: now,
    };
    list.push(appointment);
    await mockStorage.setItem(MOCK_KEYS.APPOINTMENTS, list);
    return appointment;
  },

  async update(id: string, data: Partial<Appointment>): Promise<Appointment | null> {
    const list = await getAll();
    const idx = list.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...data, updated_at: new Date().toISOString() };
    await mockStorage.setItem(MOCK_KEYS.APPOINTMENTS, list);
    return list[idx];
  },

  async cancel(id: string): Promise<Appointment | null> {
    return this.update(id, { status: 'cancelled' });
  },

  async delete(id: string): Promise<boolean> {
    const list = await getAll();
    const next = list.filter((a) => a.id !== id);
    if (next.length === list.length) return false;
    await mockStorage.setItem(MOCK_KEYS.APPOINTMENTS, next);
    return true;
  },
};
