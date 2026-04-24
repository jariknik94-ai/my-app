// src/App.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RegistrationForm } from './components';
import Header from './components/Header';
import { registerUser } from './api/auth';

const App: React.FC = () => {
  // Обработчик регистрации
  const handleRegister = async (data: any) => {
    await registerUser(data);
    console.log('Registered:', data);
  };

  return (
    <Router>
      <Header />

      <Routes>
        <Route
          path="/register"
          element={<RegistrationForm onSubmit={handleRegister} />}
        />
      </Routes>
    </Router>
  );
};

export default App;