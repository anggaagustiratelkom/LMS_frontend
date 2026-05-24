export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData extends LoginData {
  email: string;
  role: 'ADMIN' | 'INSTRUCTOR' | 'STUDENT';
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  token?: string;
}
