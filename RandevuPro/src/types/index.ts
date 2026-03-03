/**
 * Data models aligned with Django DRF backend.
 * Used by both API client and mock services.
 */

export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  is_staff?: boolean;
  business?: string; // business id
}

export interface Business {
  id: string;
  name: string;
  slug?: string;
  address?: string;
  phone?: string;
  email?: string;
  owner?: string; // user id
}

export interface Service {
  id: string;
  business: string;
  name: string;
  duration_minutes: number;
  price?: number;
  description?: string;
}

export interface Staff {
  id: string;
  business: string;
  user?: string; // user id if linked
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
}

export interface Customer {
  id: string;
  business: string;
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
  id: string;
  business: string;
  customer: string;
  service: string;
  staff: string;
  start_at: string; // ISO datetime
  end_at: string;
  status: AppointmentStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthTokens {
  access: string;
  refresh?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}
