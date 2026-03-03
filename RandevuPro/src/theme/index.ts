export const lightTheme = {
  colors: {
    primary: '#2563eb',
    primaryDark: '#1d4ed8',
    background: '#f8fafc',
    surface: '#ffffff',
    border: '#e2e8f0',
    text: '#0f172a',
    textSecondary: '#64748b',
    error: '#dc2626',
    success: '#16a34a',
  },
};

export const darkTheme = {
  colors: {
    primary: '#3b82f6',
    primaryDark: '#2563eb',
    background: '#0f172a',
    surface: '#1e293b',
    border: '#334155',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    error: '#ef4444',
    success: '#22c55e',
  },
};

export type AppTheme = typeof lightTheme;
