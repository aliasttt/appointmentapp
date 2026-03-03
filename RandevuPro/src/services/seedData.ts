import type { Business, Service, Staff, Customer, Appointment } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

const BIZ_ID = 'biz-1';
const STAFF_ID = 'staff-1';
const SVC_ID = 'svc-1';
const CUST_ID = 'cust-1';

export async function seedMockDataIfNeeded(): Promise<void> {
  const existing = await mockStorage.getItem<Appointment[]>(MOCK_KEYS.APPOINTMENTS);
  if (existing && existing.length > 0) return;

  const businesses: Business[] = [
    { id: BIZ_ID, name: 'RandevuPro Demo İşletme', address: 'Örnek Mah. No:1', phone: '+90 212 000 00 00', email: 'info@randevupro.com' },
  ];
  const services: Service[] = [
    { id: SVC_ID, business: BIZ_ID, name: 'Saç Kesimi', duration_minutes: 30, price: 150 },
    { id: 'svc-2', business: BIZ_ID, name: 'Sakal Tıraşı', duration_minutes: 15, price: 50 },
    { id: 'svc-3', business: BIZ_ID, name: 'Komple Bakım', duration_minutes: 60, price: 250 },
  ];
  const staff: Staff[] = [
    { id: STAFF_ID, business: BIZ_ID, first_name: 'Ahmet', last_name: 'Yılmaz', email: 'ahmet@randevupro.com' },
    { id: 'staff-2', business: BIZ_ID, first_name: 'Mehmet', last_name: 'Kaya', email: 'mehmet@randevupro.com' },
  ];
  const customers: Customer[] = [
    { id: CUST_ID, business: BIZ_ID, first_name: 'Ayşe', last_name: 'Demir', email: 'ayse@test.com', phone: '0532 111 22 33', notes: 'Düzenli müşteri', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: 'cust-2', business: BIZ_ID, first_name: 'Fatma', last_name: 'Öz', email: 'fatma@test.com', phone: '0533 444 55 66', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  ];
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const appointments: Appointment[] = [
    { id: 'apt-1', business: BIZ_ID, customer: CUST_ID, service: SVC_ID, staff: STAFF_ID, start_at: tomorrow.toISOString(), end_at: new Date(tomorrow.getTime() + 30 * 60 * 1000).toISOString(), status: 'scheduled', created_at: now.toISOString(), updated_at: now.toISOString() },
  ];

  await mockStorage.setItem(MOCK_KEYS.BUSINESSES, businesses);
  await mockStorage.setItem(MOCK_KEYS.SERVICES, services);
  await mockStorage.setItem(MOCK_KEYS.STAFF, staff);
  await mockStorage.setItem(MOCK_KEYS.CUSTOMERS, customers);
  await mockStorage.setItem(MOCK_KEYS.APPOINTMENTS, appointments);
}
