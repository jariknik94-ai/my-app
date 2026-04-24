import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Header компонента
 * Отвечает за верхнюю навигацию приложения
 * Содержит ссылку на страницу регистрации
 */
const Header: React.FC = () => {
  return (
    <header
      style={{
        width: '100%',
        padding: '16px 0',
        background: 'linear-gradient(135deg, #0f172a, #1e293b)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      }}
    >
      <nav
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Ссылка на страницу регистрации */}
        <Link
          to="/register"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            fontWeight: 600,
            padding: '10px 18px',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.3)',
            transition: '0.2s ease',
          }}
        >
          Register
        </Link>
      </nav>
    </header>
  );
};

export default Header;