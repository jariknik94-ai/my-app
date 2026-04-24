import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-router-dom');

test('renders register text in header', () => {
  render(<App />);


  const header = screen.getByRole('banner');
  expect(header).toHaveTextContent(/register/i);
});