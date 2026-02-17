/** Тело запроса POST /auth/login */
export interface LoginRequest {
  username: string;
  password: string;
  expiresInMins?: number;
}

/** Ответ POST /auth/login и POST /auth/refresh */
export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

/** Данные пользователя, хранимые в контексте (без токенов) */
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}
