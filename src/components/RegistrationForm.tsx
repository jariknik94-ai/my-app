import React, { useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import '../styles/registration.css';

/**
 * Форма регистрации пользователя
 * - содержит валидацию
 * - отправляет данные через onSubmit
 */
interface RegistrationFormProps {
  onSubmit: (data: { login: string; email: string; password: string }) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit }) => {
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [validator] = useState(new SimpleReactValidator());
  const [submitted, setSubmitted] = useState(false);

  /**
   * Обработка отправки формы
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validator.allValid()) {
      onSubmit({ login, email, password });
      setSubmitted(true);
    } else {
      validator.showMessages();
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        
        {/* LOGIN */}
        <div>
          <label htmlFor="login">Login</label>
          <input
            id="login"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            onBlur={() => validator.showMessageFor('login')}
          />
          {validator.message('login', login, 'required')}
        </div>

        {/* EMAIL */}
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => validator.showMessageFor('email')}
          />
          {validator.message('email', email, 'required|email')}
        </div>

        {/* PASSWORD */}
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => validator.showMessageFor('password')}
          />
          {validator.message('password', password, 'required|min:8')}
        </div>

        {/* BUTTON */}
        <button type="submit" disabled={!validator.allValid()}>
          Register
        </button>

        {/* SUCCESS */}
        {submitted && <p className="success">Registration Successful!</p>}
      </form>
    </div>
  );
};

export default RegistrationForm;