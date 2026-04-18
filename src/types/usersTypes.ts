export interface User {
  id: string;
  name?: string;
  email?: string;
  Role?: 'admin' | 'user';
}
