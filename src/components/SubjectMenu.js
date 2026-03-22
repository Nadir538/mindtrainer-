import React from 'react';
import './SubjectMenu.css';

const subjects = [
  { id: 'mathematics', name: 'Математика', icon: '📐', color: '#3b82f6', gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
  { id: 'russian', name: 'Русский язык', icon: '📖', color: '#10b981', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
  { id: 'english', name: 'Английский', icon: '🇬🇧', color: '#ef4444', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' },
  { id: 'physics', name: 'Физика', icon: '⚡', color: '#f59e0b', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
  { id: 'chemistry', name: 'Химия', icon: '🧪', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' },
  { id: 'biology', name: 'Биология', icon: '🧬', color: '#14b8a6', gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)' },
  { id: 'history', name: 'История', icon: '🏛️', color: '#ec489a', gradient: 'linear-gradient(135deg, #ec489a 0%, #db2777 100%)' }
];

function SubjectMenu({ onSelectSubject }) {
  return (
    <div className="subject-menu">
      <div className="subjects-header">
        <h2>Выбери предмет для тренировки</h2>
        <p>Каждый правильный ответ — +10 очков. У тебя 10 секунд на вопрос!</p>
      </div>
      
      <div className="subjects-grid">
        {subjects.map(subject => (
          <button
            key={subject.id}
            className="subject-card"
            onClick={() => onSelectSubject(subject.id)}
            style={{ '--card-color': subject.color }}
          >
            <div className="card-glow" style={{ background: subject.gradient }}></div>
            <div className="card-content">
              <span className="subject-icon">{subject.icon}</span>
              <h3 className="subject-name">{subject.name}</h3>
              <div className="subject-stats">
                <span className="stat-badge">🎯 10 сек</span>
                <span className="stat-badge">⭐ +10 очков</span>
              </div>
            </div>
            <div className="card-arrow">→</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default SubjectMenu;