import React, { useState, useEffect } from 'react';
import './Settings.css';

function Settings({ user, onUpdateUser }) {
  const [settings, setSettings] = useState({
    timerDuration: user.timerDuration || 10,
    autoFocus: user.autoFocus !== false
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(`settings_${user.id}`);
    if (saved) setSettings(JSON.parse(saved));
  }, [user.id]);

  const handleSave = () => {
    const updated = { ...user, ...settings };
    onUpdateUser(updated);
    localStorage.setItem(`settings_${user.id}`, JSON.stringify(settings));
    setMessage('Настройки сохранены');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="settings-container">
      <div className="settings-card">
        <h1>Настройки</h1>
        <div className="settings-group">
          <div className="setting">
            <div><div className="setting-label">Время на вопрос</div><div className="setting-desc">Секунд для ответа</div></div>
            <select value={settings.timerDuration} onChange={e => setSettings({ ...settings, timerDuration: parseInt(e.target.value) })}>
              <option value={5}>5 сек</option><option value={10}>10 сек</option><option value={15}>15 сек</option><option value={20}>20 сек</option><option value={30}>30 сек</option>
            </select>
          </div>
          <div className="setting">
            <div><div className="setting-label">Автофокус</div><div className="setting-desc">Автоматический фокус на поле ввода</div></div>
            <label className="toggle"><input type="checkbox" checked={settings.autoFocus} onChange={e => setSettings({ ...settings, autoFocus: e.target.checked })} /><span className="toggle-slider"></span></label>
          </div>
        </div>
        {message && <div className="settings-message">{message}</div>}
        <button className="save-settings" onClick={handleSave}>Сохранить</button>
      </div>
    </div>
  );
}

export default Settings;