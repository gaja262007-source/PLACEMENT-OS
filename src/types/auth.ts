export type UserRole = 'Admin' | 'Trainer' | 'Student' | 'User';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  bio?: string;
}
