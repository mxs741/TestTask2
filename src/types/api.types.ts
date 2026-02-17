/** Структура ошибки от DummyJSON */
export interface ApiError {
  message: string;
  name?: string;
}

/** Тип ошибки Axios с DummyJSON-телом */
export interface ApiErrorResponse {
  response?: {
    data?: ApiError;
    status?: number;
  };
  message: string;
}
