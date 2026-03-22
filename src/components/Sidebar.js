import React from 'react';
import './Sidebar.css';

const subjects = [
  { id: 'mathematics', name: 'Математика' },
  { id: 'russian', name: 'Русский язык' },
  { id: 'english', name: 'Английский' },
  { id: 'physics', name: 'Физика' },
  { id: 'chemistry', name: 'Химия' },
  { id: 'biology', name: 'Биология' },
  { id: 'history', name: 'История' }
];

const avatars = {
  avatar1: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>),
  avatar2: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><path d="M8 14c.5 1 2 2 4 2s3.5-1 4-2"/></svg>),
  avatar3: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/><circle cx="12" cy="12" r="3"/></svg>),
  avatar4: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M9 9 L15 9 M9 15 L15 15"/><circle cx="12" cy="12" r="2"/></svg>),
  avatar5: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 15c1 1 3 1 4 1s3 0 4-1"/><circle cx="9" cy="9" r="1.5"/><circle cx="15" cy="9" r="1.5"/></svg>),
  avatar6: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>),
  avatar7: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M7 10l5 2 5-2M12 12v5"/></svg>),
  avatar8: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 9l4 4 4-4"/><path d="M8 15l4-4 4 4"/></svg>)
};

function Sidebar({ isOpen, onClose, currentView, onViewChange, user, onLogout }) {
  const handleSubjectSelect = (subjectId) => {
    onViewChange('game');
    window.dispatchEvent(new CustomEvent('selectSubject', { detail: subjectId }));
    onClose();
  };

  const handleViewChange = (view) => {
    onViewChange(view);
    onClose();
  };

  const getAvatar = (id) => avatars[id] || avatars.avatar1;

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <span>MindTrainer</span>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-avatar">{getAvatar(user.avatarId)}</div>
          <div>
            <div className="sidebar-user-name">{user.fullName}</div>
            <div className="sidebar-user-grade">{user.grade} класс</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Предметы</div>
          {subjects.map(s => (
            <button key={s.id} className="sidebar-item" onClick={() => handleSubjectSelect(s.id)}>
              <span className="sidebar-item-dot" style={{ background: getSubjectColor(s.id) }} />
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className={`sidebar-item ${currentView === 'leaderboard' ? 'active' : ''}`} onClick={() => handleViewChange('leaderboard')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>
            <span>Рейтинг</span>
          </button>
          <button className={`sidebar-item ${currentView === 'profile' ? 'active' : ''}`} onClick={() => handleViewChange('profile')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Профиль</span>
          </button>
          <button className={`sidebar-item ${currentView === 'settings' ? 'active' : ''}`} onClick={() => handleViewChange('settings')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H5.78a1.65 1.65 0 0 0-1.51 1 1.65 1.65 0 0 0 .33 1.82l.04.04A10 10 0 0 0 12 17.66a10 10 0 0 0 6.36-2.62l.04-.04Z"/></svg>
            <span>Настройки</span>
          </button>
          <button className="sidebar-item logout" onClick={onLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Выйти</span>
          </button>
        </div>
      </div>
    </>
  );
}

function getSubjectColor(s) {
  const colors = { mathematics: '#3b82f6', russian: '#10b981', english: '#ef4444', physics: '#f59e0b', chemistry: '#8b5cf6', biology: '#14b8a6', history: '#ec489a' };
  return colors[s] || '#6b7280';
}

export default Sidebar;