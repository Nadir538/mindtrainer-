import React, { useState } from 'react';
import './Profile.css';

const avatars = [
  { id: 'avatar1', name: 'Мудрец', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>) },
  { id: 'avatar2', name: 'Улыбка', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><path d="M8 14c.5 1 2 2 4 2s3.5-1 4-2"/></svg>) },
  { id: 'avatar3', name: 'Фокус', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/><circle cx="12" cy="12" r="3"/></svg>) },
  { id: 'avatar4', name: 'Спокойствие', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M9 9 L15 9 M9 15 L15 15"/><circle cx="12" cy="12" r="2"/></svg>) },
  { id: 'avatar5', name: 'Энергия', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 15c1 1 3 1 4 1s3 0 4-1"/><circle cx="9" cy="9" r="1.5"/><circle cx="15" cy="9" r="1.5"/></svg>) },
  { id: 'avatar6', name: 'Дзен', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>) },
  { id: 'avatar7', name: 'Звезда', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M7 10l5 2 5-2M12 12v5"/></svg>) },
  { id: 'avatar8', name: 'Гармония', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 9l4 4 4-4"/><path d="M8 15l4-4 4 4"/></svg>) }
];

function Profile({ user, onUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [grade, setGrade] = useState(user.grade);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatarId || 'avatar1');
  const [message, setMessage] = useState('');

  const totalGames = user.totalGames || 0;
  const accuracy = user.totalAnswers ? Math.round((user.correctAnswers || 0) / user.totalAnswers * 100) : 0;

  const handleSave = () => {
    const updatedUser = { ...user, fullName, grade: parseInt(grade), avatarId: selectedAvatar };
    onUpdateUser(updatedUser);
    setIsEditing(false);
    setMessage('Профиль обновлён');
    setTimeout(() => setMessage(''), 3000);
  };

  const getAvatar = (id) => avatars.find(a => a.id === id) || avatars[0];

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">{getAvatar(user.avatarId || 'avatar1').svg}</div>
            {!isEditing && (
              <button className="change-avatar-btn" onClick={() => setIsEditing(true)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"/><polygon points="18 2 22 6 12 16 8 16 8 12 18 2"/></svg>
              </button>
            )}
          </div>
          <h1>{user.fullName}</h1>
          <div className="profile-badges">
            <span className="badge grade">{user.grade} класс</span>
            <span className="badge avatar-name">{getAvatar(user.avatarId || 'avatar1').name}</span>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat"><span className="stat-value">{user.bestScore || 0}</span><span className="stat-label">Рекорд</span></div>
          <div className="stat"><span className="stat-value">{totalGames}</span><span className="stat-label">Игр</span></div>
          <div className="stat"><span className="stat-value">{accuracy}%</span><span className="stat-label">Точность</span></div>
          <div className="stat"><span className="stat-value">{new Date(user.registeredAt).toLocaleDateString('ru-RU')}</span><span className="stat-label">С нами</span></div>
        </div>

        <div className="profile-info">
          <div className="info-row"><span className="info-label">Никнейм</span><span className="info-value">@{user.nickname}</span></div>
          {isEditing ? (
            <>
              <div className="info-row editable"><span className="info-label">Имя</span><input value={fullName} onChange={e => setFullName(e.target.value)} /></div>
              <div className="info-row editable"><span className="info-label">Класс</span><select value={grade} onChange={e => setGrade(e.target.value)}>{[5,6,7,8,9,10,11].map(g => <option key={g} value={g}>{g}</option>)}</select></div>
              <div className="info-row full"><span className="info-label">Аватар</span><div className="avatar-grid">{avatars.map(a => (<button key={a.id} className={`avatar-option ${selectedAvatar === a.id ? 'selected' : ''}`} onClick={() => setSelectedAvatar(a.id)}><div className="avatar-preview">{a.svg}</div><span>{a.name}</span></button>))}</div></div>
            </>
          ) : (
            <>
              <div className="info-row"><span className="info-label">Имя</span><span className="info-value">{user.fullName}</span></div>
              <div className="info-row"><span className="info-label">Класс</span><span className="info-value">{user.grade} класс</span></div>
            </>
          )}
        </div>

        {message && <div className="profile-message">{message}</div>}

        <div className="profile-actions">
          {isEditing ? (
            <div className="action-buttons"><button className="save" onClick={handleSave}>Сохранить</button><button className="cancel" onClick={() => { setIsEditing(false); setFullName(user.fullName); setGrade(user.grade); setSelectedAvatar(user.avatarId || 'avatar1'); }}>Отмена</button></div>
          ) : (
            <button className="edit" onClick={() => setIsEditing(true)}>Редактировать</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;