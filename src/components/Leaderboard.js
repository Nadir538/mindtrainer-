import React, { useState, useEffect } from 'react';
import './Leaderboard.css';

function Leaderboard({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [sortBy, setSortBy] = useState('score');

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('users') || '[]');
    const sorted = [...all].sort((a, b) => sortBy === 'score' ? (b.bestScore || 0) - (a.bestScore || 0) : new Date(b.registeredAt) - new Date(a.registeredAt));
    setUsers(sorted);
  }, [sortBy]);

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-card">
        <h1>Рейтинг</h1>
        <div className="tabs"><button className={sortBy === 'score' ? 'active' : ''} onClick={() => setSortBy('score')}>По очкам</button><button className={sortBy === 'date' ? 'active' : ''} onClick={() => setSortBy('date')}>По дате</button></div>
        <div className="list">
          {users.map((u, i) => (
            <div key={u.id} className={`item ${currentUser && u.id === currentUser.id ? 'current' : ''}`}>
              <div className="rank">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</div>
              <div className="user"><div className="name">{u.fullName}</div><div className="nick">@{u.nickname}</div><div className="grade">{u.grade} класс</div></div>
              <div className="score">{u.bestScore || 0}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;