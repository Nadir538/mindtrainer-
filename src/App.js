/* ==========================================================================
   MINDTRAINER - MAIN APPLICATION COMPONENT
   Apple Vision Pro Style | Premium Production Build
   Version: 3.0.0 | Build: 2025-03-22
   ========================================================================== */

   import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
   import './App.css';
   import Login from './components/Login';
   import Register from './components/Register';
   import Game from './components/Game';
   import Header from './components/Header';
   import Sidebar from './components/Sidebar';
   import Profile from './components/Profile';
   import Settings from './components/Settings';
   import Leaderboard from './components/Leaderboard';
   import { useTheme, ThemeProvider } from './context/ThemeContext';
   
   /* --------------------------------------------------------------------------
      КОНСТАНТЫ ПРИЛОЖЕНИЯ
      -------------------------------------------------------------------------- */
   
   const APP_CONFIG = {
     version: '3.0.0',
     buildDate: '2025-03-22',
     maxRetries: 3,
     debounceDelay: 300,
     cacheTimeout: 3600000, // 1 час
     maxRecentUsers: 10,
     localStorageKeys: {
       user: 'currentUser',
       users: 'users',
       theme: 'theme',
       settings: 'settings',
       lastSubject: 'lastSubject',
       appVersion: 'app_version'
     }
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ ДЕБАУНСА
      -------------------------------------------------------------------------- */
   
   const useDebounce = (value, delay) => {
     const [debouncedValue, setDebouncedValue] = useState(value);
   
     useEffect(() => {
       const handler = setTimeout(() => {
         setDebouncedValue(value);
       }, delay);
   
       return () => {
         clearTimeout(handler);
       };
     }, [value, delay]);
   
     return debouncedValue;
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ LOCALSTORAGE
      -------------------------------------------------------------------------- */
   
   const useLocalStorage = (key, initialValue) => {
     const [storedValue, setStoredValue] = useState(() => {
       try {
         const item = localStorage.getItem(key);
         return item ? JSON.parse(item) : initialValue;
       } catch (error) {
         console.error(`Error reading localStorage key "${key}":`, error);
         return initialValue;
       }
     });
   
     const setValue = useCallback((value) => {
       try {
         const valueToStore = value instanceof Function ? value(storedValue) : value;
         setStoredValue(valueToStore);
         localStorage.setItem(key, JSON.stringify(valueToStore));
       } catch (error) {
         console.error(`Error setting localStorage key "${key}":`, error);
       }
     }, [key, storedValue]);
   
     return [storedValue, setValue];
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ ОПРЕДЕЛЕНИЯ СЕТИ
      -------------------------------------------------------------------------- */
   
   const useNetworkStatus = () => {
     const [isOnline, setIsOnline] = useState(navigator.onLine);
     const [networkType, setNetworkType] = useState('unknown');
   
     useEffect(() => {
       const handleOnline = () => {
         setIsOnline(true);
         console.log('[Network] Online');
       };
       
       const handleOffline = () => {
         setIsOnline(false);
         console.log('[Network] Offline');
       };
   
       window.addEventListener('online', handleOnline);
       window.addEventListener('offline', handleOffline);
   
       // Определение типа сети (если поддерживается)
       if ('connection' in navigator) {
         const connection = navigator.connection;
         const updateNetworkType = () => {
           setNetworkType(connection.effectiveType || connection.type || 'unknown');
         };
         updateNetworkType();
         connection.addEventListener('change', updateNetworkType);
       }
   
       return () => {
         window.removeEventListener('online', handleOnline);
         window.removeEventListener('offline', handleOffline);
       };
     }, []);
   
     return { isOnline, networkType };
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ ПРЕДОТВРАЩЕНИЯ ДВОЙНОГО КЛИКА
      -------------------------------------------------------------------------- */
   
   const usePreventDoubleClick = () => {
     const [isLoading, setIsLoading] = useState(false);
     const timeoutRef = useRef(null);
   
     const handleClick = useCallback((callback) => {
       if (isLoading) return;
       
       setIsLoading(true);
       callback();
       
       timeoutRef.current = setTimeout(() => {
         setIsLoading(false);
       }, 1000);
     }, [isLoading]);
   
     useEffect(() => {
       return () => {
         if (timeoutRef.current) clearTimeout(timeoutRef.current);
       };
     }, []);
   
     return { isLoading, handleClick };
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ АНАЛИТИКИ
      -------------------------------------------------------------------------- */
   
   const useAnalytics = () => {
     const trackEvent = useCallback((eventName, eventData = {}) => {
       console.log(`[Analytics] ${eventName}:`, {
         timestamp: new Date().toISOString(),
         ...eventData
       });
       
       // Здесь можно добавить отправку на сервер
       if (process.env.NODE_ENV === 'production') {
         // fetch('/api/analytics', { method: 'POST', body: JSON.stringify({ eventName, eventData }) });
       }
     }, []);
   
     const trackPageView = useCallback((pageName) => {
       trackEvent('page_view', { page: pageName });
     }, [trackEvent]);
   
     const trackUserAction = useCallback((action, details = {}) => {
       trackEvent('user_action', { action, ...details });
     }, [trackEvent]);
   
     return { trackEvent, trackPageView, trackUserAction };
   };
   
   /* --------------------------------------------------------------------------
      ХУК ДЛЯ УВЕДОМЛЕНИЙ
      -------------------------------------------------------------------------- */
   
   const useNotification = () => {
     const [notification, setNotification] = useState(null);
     const timeoutRef = useRef(null);
   
     const showNotification = useCallback((message, type = 'info', duration = 3000) => {
       if (timeoutRef.current) clearTimeout(timeoutRef.current);
       
       setNotification({ message, type, id: Date.now() });
       
       timeoutRef.current = setTimeout(() => {
         setNotification(null);
       }, duration);
     }, []);
   
     const hideNotification = useCallback(() => {
       if (timeoutRef.current) clearTimeout(timeoutRef.current);
       setNotification(null);
     }, []);
   
     useEffect(() => {
       return () => {
         if (timeoutRef.current) clearTimeout(timeoutRef.current);
       };
     }, []);
   
     return { notification, showNotification, hideNotification };
   };
   
   /* --------------------------------------------------------------------------
      ОСНОВНОЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
      -------------------------------------------------------------------------- */
   
   function AppContent() {
     // Состояния
     const [user, setUser] = useState(null);
     const [showRegister, setShowRegister] = useState(false);
     const [sidebarOpen, setSidebarOpen] = useState(false);
     const [currentView, setCurrentView] = useState('game');
     const [isInitializing, setIsInitializing] = useState(true);
     const [recentUsers, setRecentUsers] = useLocalStorage('recentUsers', []);
     const [appError, setAppError] = useState(null);
     
     // Хуки
     const { isDark, toggleTheme } = useTheme();
     const { isOnline, networkType } = useNetworkStatus();
     const { trackPageView, trackUserAction } = useAnalytics();
     const { notification, showNotification, hideNotification } = useNotification();
     const { isLoading: isActionLoading, handleClick: preventDoubleClick } = usePreventDoubleClick();
   
     /* ------------------------------------------------------------------------
        ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ
        ------------------------------------------------------------------------ */
   
     useEffect(() => {
       const initializeApp = async () => {
         try {
           // Загрузка сохранённого пользователя
           const savedUser = localStorage.getItem(APP_CONFIG.localStorageKeys.user);
           if (savedUser) {
             const parsedUser = JSON.parse(savedUser);
             setUser(parsedUser);
             
             // Добавляем в список недавних пользователей
             setRecentUsers(prev => {
               const filtered = prev.filter(u => u.id !== parsedUser.id);
               return [parsedUser, ...filtered].slice(0, APP_CONFIG.maxRecentUsers);
             });
             
             trackUserAction('auto_login', { userId: parsedUser.id });
           }
           
           // Проверка версии приложения
           const savedVersion = localStorage.getItem(APP_CONFIG.localStorageKeys.appVersion);
           if (savedVersion !== APP_CONFIG.version) {
             console.log(`[App] Version update: ${savedVersion} -> ${APP_CONFIG.version}`);
             localStorage.setItem(APP_CONFIG.localStorageKeys.appVersion, APP_CONFIG.version);
             showNotification(`Обновлено до версии ${APP_CONFIG.version}`, 'info', 5000);
           }
           
         } catch (error) {
           console.error('[App] Initialization error:', error);
           setAppError(error.message);
         } finally {
           setIsInitializing(false);
         }
       };
       
       initializeApp();
     }, [setRecentUsers, trackUserAction, showNotification]);
   
     // Отслеживание просмотров страниц
     useEffect(() => {
       if (!isInitializing) {
         trackPageView(currentView);
       }
     }, [currentView, isInitializing, trackPageView]);
   
     // Обработка ошибок
     useEffect(() => {
       const handleError = (event) => {
         console.error('[Global Error]', event.error);
         showNotification('Произошла ошибка. Попробуйте перезагрузить страницу.', 'error', 5000);
       };
       
       window.addEventListener('error', handleError);
       window.addEventListener('unhandledrejection', handleError);
       
       return () => {
         window.removeEventListener('error', handleError);
         window.removeEventListener('unhandledrejection', handleError);
       };
     }, [showNotification]);
   
     /* ------------------------------------------------------------------------
        ОБРАБОТЧИКИ СОБЫТИЙ
        ------------------------------------------------------------------------ */
   
     const handleLogin = useCallback((userData) => {
       setUser(userData);
       localStorage.setItem(APP_CONFIG.localStorageKeys.user, JSON.stringify(userData));
       
       // Обновляем список недавних пользователей
       setRecentUsers(prev => {
         const filtered = prev.filter(u => u.id !== userData.id);
         return [userData, ...filtered].slice(0, APP_CONFIG.maxRecentUsers);
       });
       
       trackUserAction('login', { userId: userData.id });
       showNotification(`Добро пожаловать, ${userData.fullName}!`, 'success', 3000);
     }, [setRecentUsers, trackUserAction, showNotification]);
   
     const handleLogout = useCallback(() => {
       if (user) {
         trackUserAction('logout', { userId: user.id });
       }
       
       setUser(null);
       localStorage.removeItem(APP_CONFIG.localStorageKeys.user);
       setCurrentView('game');
       showNotification('Вы вышли из аккаунта', 'info', 2000);
     }, [user, trackUserAction, showNotification]);
   
     const handleRegister = useCallback((userData) => {
       const users = JSON.parse(localStorage.getItem(APP_CONFIG.localStorageKeys.users) || '[]');
       users.push(userData);
       localStorage.setItem(APP_CONFIG.localStorageKeys.users, JSON.stringify(users));
       
       handleLogin(userData);
       trackUserAction('register', { userId: userData.id });
     }, [handleLogin, trackUserAction]);
   
     const updateUser = useCallback((updatedUser) => {
       setUser(updatedUser);
       localStorage.setItem(APP_CONFIG.localStorageKeys.user, JSON.stringify(updatedUser));
       
       const users = JSON.parse(localStorage.getItem(APP_CONFIG.localStorageKeys.users) || '[]');
       const index = users.findIndex(u => u.id === updatedUser.id);
       if (index !== -1) {
         users[index] = updatedUser;
         localStorage.setItem(APP_CONFIG.localStorageKeys.users, JSON.stringify(users));
       }
       
       // Обновляем в недавних пользователях
       setRecentUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
       
       trackUserAction('profile_update', { userId: updatedUser.id });
       showNotification('Профиль обновлён', 'success', 2000);
     }, [setRecentUsers, trackUserAction, showNotification]);
   
     const handleViewChange = useCallback((view) => {
       setCurrentView(view);
       trackUserAction('view_change', { from: currentView, to: view });
     }, [currentView, trackUserAction]);
   
     const handleSidebarToggle = useCallback(() => {
       setSidebarOpen(prev => !prev);
       trackUserAction('sidebar_toggle', { open: !sidebarOpen });
     }, [sidebarOpen, trackUserAction]);
   
     const handleThemeToggle = useCallback(() => {
       toggleTheme();
       trackUserAction('theme_toggle', { mode: isDark ? 'light' : 'dark' });
       showNotification(isDark ? 'Светлая тема' : 'Тёмная тема', 'info', 1500);
     }, [toggleTheme, isDark, trackUserAction, showNotification]);
   
     /* ------------------------------------------------------------------------
        МЕМОИЗИРОВАННЫЕ ЗНАЧЕНИЯ
        ------------------------------------------------------------------------ */
   
     const appContext = useMemo(() => ({
       user,
       isOnline,
       networkType,
       isDark,
       currentView,
       sidebarOpen
     }), [user, isOnline, networkType, isDark, currentView, sidebarOpen]);
   
     const handlers = useMemo(() => ({
       onLogin: handleLogin,
       onLogout: handleLogout,
       onRegister: handleRegister,
       onUpdateUser: updateUser,
       onViewChange: handleViewChange,
       onSidebarToggle: handleSidebarToggle,
       onThemeToggle: handleThemeToggle
     }), [handleLogin, handleLogout, handleRegister, updateUser, handleViewChange, handleSidebarToggle, handleThemeToggle]);
   
     /* ------------------------------------------------------------------------
        ОТОБРАЖЕНИЕ ЗАГРУЗКИ
        ------------------------------------------------------------------------ */
   
     if (isInitializing) {
       return (
         <div className="app-loading">
           <div className="loading-spinner-large">
             <div className="spinner-ring"></div>
             <div className="spinner-ring"></div>
             <div className="spinner-ring"></div>
           </div>
           <p className="loading-text">Загрузка MindTrainer...</p>
           <p className="loading-version">v{APP_CONFIG.version}</p>
         </div>
       );
     }
   
     /* ------------------------------------------------------------------------
        ОТОБРАЖЕНИЕ ОШИБКИ
        ------------------------------------------------------------------------ */
   
     if (appError) {
       return (
         <div className="app-error">
           <div className="error-icon">⚠️</div>
           <h1>Ошибка загрузки приложения</h1>
           <p>{appError}</p>
           <button onClick={() => window.location.reload()} className="error-reload-btn">
             Перезагрузить страницу
           </button>
         </div>
       );
     }
   
     /* ------------------------------------------------------------------------
        СТРАНИЦЫ АВТОРИЗАЦИИ
        ------------------------------------------------------------------------ */
   
     if (!user) {
       return showRegister ? (
         <Register 
           onRegister={handleRegister}
           onBackToLogin={() => setShowRegister(false)}
           isDark={isDark}
         />
       ) : (
         <Login 
           onLogin={handleLogin}
           onSwitchToRegister={() => setShowRegister(true)}
           isDark={isDark}
           recentUsers={recentUsers}
         />
       );
     }
   
     /* ------------------------------------------------------------------------
        ОСНОВНОЕ ПРИЛОЖЕНИЕ
        ------------------------------------------------------------------------ */
   
     return (
       <div className="app" data-theme={isDark ? 'dark' : 'light'} data-online={isOnline}>
         {/* Индикатор сети */}
         {!isOnline && (
           <div className="offline-banner">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
               <circle cx="12" cy="12" r="10"/>
               <line x1="2" y1="2" x2="22" y2="22"/>
             </svg>
             <span>Работа в офлайн-режиме. Некоторые функции могут быть недоступны.</span>
           </div>
         )}
         
         {/* Уведомления */}
         {notification && (
           <div className={`notification notification-${notification.type}`}>
             <span className="notification-message">{notification.message}</span>
             <button className="notification-close" onClick={hideNotification}>×</button>
           </div>
         )}
         
         {/* Боковое меню */}
         <Sidebar 
           isOpen={sidebarOpen} 
           onClose={() => setSidebarOpen(false)}
           currentView={currentView}
           onViewChange={handleViewChange}
           user={user}
           onLogout={handleLogout}
           isDark={isDark}
         />
         
         {/* Верхняя панель */}
         <Header 
           user={user} 
           onMenuClick={handleSidebarToggle}
           onLogout={handleLogout}
           onThemeToggle={handleThemeToggle}
           isDark={isDark}
           isOnline={isOnline}
         />
         
         {/* Основной контент */}
         <main className="main">
           <div className="main-content-wrapper">
             {currentView === 'game' && (
               <Game 
                 key="game"
                 user={user} 
                 onUpdateUser={updateUser} 
                 isDark={isDark}
                 isOnline={isOnline}
                 showNotification={showNotification}
               />
             )}
             {currentView === 'profile' && (
               <Profile 
                 key="profile"
                 user={user} 
                 onUpdateUser={updateUser} 
                 isDark={isDark}
               />
             )}
             {currentView === 'settings' && (
               <Settings 
                 key="settings"
                 user={user} 
                 onUpdateUser={updateUser} 
                 isDark={isDark}
                 showNotification={showNotification}
               />
             )}
             {currentView === 'leaderboard' && (
               <Leaderboard 
                 key="leaderboard"
                 currentUser={user} 
                 isDark={isDark}
               />
             )}
           </div>
         </main>
         
         {/* Кнопка "Наверх" */}
         <ScrollToTopButton />
         
         {/* Статус-бар */}
         <div className="status-bar">
           <div className="status-item">
             <span className="status-dot online"></span>
             <span>{isOnline ? 'Online' : 'Offline'}</span>
           </div>
           {networkType !== 'unknown' && (
             <div className="status-item">
               <span>📶 {networkType}</span>
             </div>
           )}
           <div className="status-item">
             <span>🎮 {user.bestScore || 0} pts</span>
           </div>
           <div className="status-item">
             <span>v{APP_CONFIG.version}</span>
           </div>
         </div>
       </div>
     );
   }
   
   /* --------------------------------------------------------------------------
      КОМПОНЕНТ КНОПКИ "НАВЕРХ"
      -------------------------------------------------------------------------- */
   
   const ScrollToTopButton = () => {
     const [isVisible, setIsVisible] = useState(false);
   
     useEffect(() => {
       const toggleVisibility = () => {
         setIsVisible(window.pageYOffset > 300);
       };
   
       window.addEventListener('scroll', toggleVisibility);
       return () => window.removeEventListener('scroll', toggleVisibility);
     }, []);
   
     const scrollToTop = () => {
       window.scrollTo({
         top: 0,
         behavior: 'smooth'
       });
     };
   
     if (!isVisible) return null;
   
     return (
       <button className="scroll-to-top" onClick={scrollToTop} aria-label="Наверх">
         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
           <polyline points="18 15 12 9 6 15"/>
         </svg>
       </button>
     );
   };
   
   /* --------------------------------------------------------------------------
      ОБЁРТКА С ПРОВАЙДЕРОМ ТЕМЫ
      -------------------------------------------------------------------------- */
   
   function App() {
     return (
       <ThemeProvider>
         <AppContent />
       </ThemeProvider>
     );
   }
   
   export default App;