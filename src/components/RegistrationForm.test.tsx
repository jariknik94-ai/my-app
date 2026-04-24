// src/components/RegistrationForm.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import RegistrationForm from './RegistrationForm';

// Создаём mock-функцию для проверки вызова onSubmit
const mockSubmit = jest.fn();

describe('RegistrationForm', () => {
  // Сбрасываем mock перед каждым тестом
  beforeEach(() => {
    mockSubmit.mockClear();
  });

  // Snapshot тест
  test('renders correctly and matches snapshot', () => {
    const { asFragment } = render(
      <RegistrationForm onSubmit={mockSubmit} />
    );

    // Проверяем, что разметка не изменилась
    expect(asFragment()).toMatchSnapshot();
  });

  // Тест валидации формы
  test('validates inputs and enables submit button when valid', () => {
    render(<RegistrationForm onSubmit={mockSubmit} />);

    // Получаем элементы формы по label (важно: htmlFor должен совпадать с id)
    const loginInput = screen.getByLabelText(/login/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    const submitButton = screen.getByRole('button', {
      name: /register/i,
    });

    // 🔹 1. Кнопка изначально отключена
    expect(submitButton).toBeDisabled();

    // 🔹 2. Вводим корректные данные

    fireEvent.change(loginInput, {
      target: { value: 'TestUser' },
    });
    fireEvent.blur(loginInput);

    fireEvent.change(emailInput, {
      target: { value: 'test@example.com' },
    });
    fireEvent.blur(emailInput);

    fireEvent.change(passwordInput, {
      target: { value: 'password123' },
    });
    fireEvent.blur(passwordInput);

    // 🔹 3. Кнопка должна стать активной
    expect(submitButton).not.toBeDisabled();
  });

  // Дополнительный тест
  test('calls onSubmit when form is valid and submitted', () => {
    render(<RegistrationForm onSubmit={mockSubmit} />);

    const loginInput = screen.getByLabelText(/login/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', {
      name: /register/i,
    });

    // Ввод валидных данных
    fireEvent.change(loginInput, {
      target: { value: 'TestUser' },
    });

    fireEvent.change(emailInput, {
      target: { value: 'test@example.com' },
    });

    fireEvent.change(passwordInput, {
      target: { value: 'password123' },
    });

    // Отправка формы
    fireEvent.click(submitButton);

    // Проверяем, что onSubmit вызвался с правильными данными
    expect(mockSubmit).toHaveBeenCalledWith({
      login: 'TestUser',
      email: 'test@example.com',
      password: 'password123',
    });
  });
});