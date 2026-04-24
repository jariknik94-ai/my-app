// src/api/auth.ts

// Тип данных для регистрации
export interface RegisterData {
  login: string;
  email: string;
  password: string;
}

// Функция-заглушка для отправки данных на сервер
export async function registerUser(
  data: RegisterData
): Promise<Response> {
  return fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}