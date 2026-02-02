export interface User {
  id?: string;
  name: string;
  email: string;
  phoneNumber: string;
  gender: 'Male' | 'Female';
  interests: string[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends User {
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
