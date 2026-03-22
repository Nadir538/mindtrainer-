import React, { useState } from 'react';
import './Register.css';

function Register({ onRegister, onBackToLogin, isDark }) {
  const [fullName, setFullName] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [grade, setGrade] = useState('5');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      setIsLoading(false);
      return;
    }
    
    if (password.length < 4) {
      setError('Пароль должен быть не менее 4 символов');
      setIsLoading(false);
      return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.nickname === nickname)) {
      setError('Пользователь с таким ником уже существует');
      setIsLoading(false);
      return;
    }
    
    const newUser = {
      id: Date.now(),
      fullName,
      nickname,
      password,
      grade: parseInt(grade),
      bestScore: 0,
      totalGames: 0,
      totalAnswers: 0,
      correctAnswers: 0,
      avatarId: 'avatar1',
      registeredAt: new Date().toISOString()
    };
    
    onRegister(newUser);
  };

  return (
    <div className={`register-container ${isDark ? 'dark' : 'light'}`}>
      <div className="register-card">
        <div className="register-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <h1>Создать аккаунт</h1>
        <p className="register-subtitle">Присоединяйся к MindTrainer</p>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-field">
            <label>Имя и фамилия</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Иван Иванов"
              required
              disabled={isLoading}
            />
          </div>
          
          <div className="input-field">
            <label>Никнейм</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="ivan_2024"
              required
              disabled={isLoading}
            />
          </div>
          
          <div className="input-field">
            <label>Класс</label>
            <select 
              value={grade} 
              onChange={(e) => setGrade(e.target.value)}
              disabled={isLoading}
              className="grade-select"
            >
              {[5,6,7,8,9,10,11].map(g => (
                <option key={g} value={g}>{g} класс</option>
              ))}
            </select>
          </div>
          
          <div className="input-field">
            <label>Пароль</label>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 4 символа"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                    <line x1="2" y1="2" x2="22" y2="22"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
          
          <div className="input-field">
            <label>Подтвердите пароль</label>
            <div className="password-field">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Повторите пароль"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                    <line x1="2" y1="2" x2="22" y2="22"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="register-button" disabled={isLoading}>
            {isLoading ? (
              <span className="loading-spinner">◌</span>
            ) : 'Зарегистрироваться'}
          </button>
        </form>
        
        <div className="register-footer">
          <p>
            Уже есть аккаунт?{' '}
            <button onClick={onBackToLogin} className="link-button">
              Войти
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;