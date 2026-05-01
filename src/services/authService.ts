import { User, UserRole } from '../types/auth';

const USER_STORAGE_KEY = 'sleek_user_auth';

export const getRoleFromEmail = (email: string): UserRole => {
  const e = email.toLowerCase();
  if (e.includes('admin')) return 'Admin';
  if (e.includes('trainer')) return 'Trainer';
  if (e.includes('student')) return 'Student';
  return 'User';
};

export const login = (email: string, name: string): User => {
  const role = getRoleFromEmail(email);
  const user: User = {
    id: Math.random().toString(36).substr(2, 9),
    email,
    name,
    role,
  };
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem(USER_STORAGE_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
};

export const updateUser = (updates: Partial<User>): User | null => {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;
  
  const updatedUser = { ...currentUser, ...updates };
  
  // Recalculate role if email is updated
  if (updates.email) {
    updatedUser.role = getRoleFromEmail(updates.email);
  }
  
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
  return updatedUser;
};
