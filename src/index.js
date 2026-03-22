/* ==========================================================================
   MINDTRAINER - ENTRY POINT (ИСПРАВЛЕННАЯ ВЕРСИЯ)
   ========================================================================== */

   import React from 'react';
   import ReactDOM from 'react-dom';
   import App from './App';
   import './index.css';
   
   /* --------------------------------------------------------------------------
      ВЕРСИЯ ПРИЛОЖЕНИЯ
      -------------------------------------------------------------------------- */
   
   const APP_VERSION = '3.0.0';
   const BUILD_DATE = '2025-03-22';
   
   /* --------------------------------------------------------------------------
      ОПРЕДЕЛЕНИЕ ПЛАТФОРМЫ
      -------------------------------------------------------------------------- */
   
   const platform = {
     isMac: /Mac/i.test(navigator.platform),
     isWindows: /Win/i.test(navigator.platform),
     isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent),
     isAndroid: /Android/i.test(navigator.userAgent),
     isMobile: /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
     isTouch: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
     isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
   };
   
   // Добавляем классы платформы на body (только если класс не пустой)
   const platformClasses = [
     platform.isMac && 'platform-mac',
     platform.isWindows && 'platform-windows',
     platform.isMobile && 'platform-mobile',
     platform.isTouch && 'platform-touch'
   ].filter(Boolean); // Убираем пустые значения
   
   if (platformClasses.length > 0) {
     document.body.classList.add(...platformClasses);
   }
   
   // Определение предпочтений пользователя по анимациям
   const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (prefersReducedMotion) {
     document.body.classList.add('reduce-motion');
   }
   
   /* --------------------------------------------------------------------------
      ИНИЦИАЛИЗАЦИЯ ТЕМЫ
      -------------------------------------------------------------------------- */
   
   const initTheme = () => {
     const savedTheme = localStorage.getItem('theme');
     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
     const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
     document.body.className = isDark ? 'dark-theme' : 'light-theme';
     localStorage.setItem('theme', isDark ? 'dark' : 'light');
     return isDark;
   };
   
   initTheme();
   
   /* --------------------------------------------------------------------------
      МИГРАЦИЯ ДАННЫХ
      -------------------------------------------------------------------------- */
   
   const migrateOldData = () => {
     const version = localStorage.getItem('app_version');
     if (!version) {
       localStorage.setItem('app_version', APP_VERSION);
       console.log('[Migration] Fresh install');
       return;
     }
     
     if (version !== APP_VERSION) {
       console.log(`[Migration] Updating from ${version} to ${APP_VERSION}`);
       localStorage.setItem('app_version', APP_VERSION);
     }
   };
   
   migrateOldData();
   
   /* --------------------------------------------------------------------------
      ОФФЛАЙН-ИНДИКАТОР
      -------------------------------------------------------------------------- */
   
   class OfflineIndicator {
     constructor() {
       this.element = null;
       this.isOnline = navigator.onLine;
       this.init();
     }
   
     init() {
       this.createElement();
       this.bindEvents();
       this.update();
     }
   
     createElement() {
       this.element = document.createElement('div');
       this.element.className = 'offline-indicator';
       this.element.innerHTML = `
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
           <circle cx="12" cy="12" r="10"/>
           <line x1="2" y1="2" x2="22" y2="22"/>
         </svg>
         <span>Нет подключения к интернету</span>
       `;
       document.body.appendChild(this.element);
     }
   
     bindEvents() {
       window.addEventListener('online', () => this.update(true));
       window.addEventListener('offline', () => this.update(false));
     }
   
     update(forceOnline = null) {
       const isOnline = forceOnline !== null ? forceOnline : navigator.onLine;
       this.isOnline = isOnline;
       
       if (!isOnline) {
         this.element.classList.add('show');
       } else {
         this.element.classList.remove('show');
       }
     }
   }
   
   // Запускаем оффлайн-индикатор только в production
   if (process.env.NODE_ENV === 'production') {
     new OfflineIndicator();
   }
   
   /* --------------------------------------------------------------------------
      ГЛОБАЛЬНЫЕ ХОТКЕИ
      -------------------------------------------------------------------------- */
   
   const globalShortcuts = {
     init() {
       window.addEventListener('keydown', this.handleKeydown.bind(this));
     },
   
     handleKeydown(e) {
       // Esc - сброс фокуса
       if (e.key === 'Escape') {
         if (document.activeElement && document.activeElement.tagName === 'INPUT') {
           document.activeElement.blur();
         }
       }
       
       // / - фокус на поиск (если есть)
       if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
         const searchInput = document.querySelector('[data-search]');
         if (searchInput) {
           e.preventDefault();
           searchInput.focus();
         }
       }
     }
   };
   
   globalShortcuts.init();
   
   /* --------------------------------------------------------------------------
      CSS-ПЕРЕМЕННЫЕ (динамические)
      -------------------------------------------------------------------------- */
   
   const setCSSVariables = () => {
     const root = document.documentElement;
     const vh = window.innerHeight * 0.01;
     root.style.setProperty('--vh', `${vh}px`);
     root.style.setProperty('--window-height', `${window.innerHeight}px`);
     root.style.setProperty('--window-width', `${window.innerWidth}px`);
   };
   
   window.addEventListener('resize', () => {
     requestAnimationFrame(setCSSVariables);
   });
   setCSSVariables();
   
   /* --------------------------------------------------------------------------
      БЛОКИРОВКА СКРОЛЛА
      -------------------------------------------------------------------------- */
   
   let scrollLockCount = 0;
   
   export const lockScroll = () => {
     scrollLockCount++;
     if (scrollLockCount === 1) {
       document.body.style.overflow = 'hidden';
       const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
       if (scrollbarWidth > 0) {
         document.body.style.paddingRight = `${scrollbarWidth}px`;
       }
     }
   };
   
   export const unlockScroll = () => {
     scrollLockCount--;
     if (scrollLockCount === 0) {
       document.body.style.overflow = '';
       document.body.style.paddingRight = '';
     }
   };
   
   /* --------------------------------------------------------------------------
      РЕНДЕР ПРИЛОЖЕНИЯ
      -------------------------------------------------------------------------- */
   
   const rootElement = document.getElementById('root');
   
   if (!rootElement) {
     console.error('[Critical] Root element not found!');
     throw new Error('Root element #root not found');
   }
   
   rootElement.setAttribute('role', 'main');
   rootElement.setAttribute('aria-label', 'MindTrainer приложение');
   
   const renderApp = () => {
     ReactDOM.render(
       <React.StrictMode>
         <App />
       </React.StrictMode>,
       rootElement
     );
   };
   
   if (document.readyState === 'loading') {
     document.addEventListener('DOMContentLoaded', renderApp);
   } else {
     renderApp();
   }
   
   /* --------------------------------------------------------------------------
      ВЫВОД ИНФОРМАЦИИ В КОНСОЛЬ
      -------------------------------------------------------------------------- */
   
   console.log(`
   %c🧠 MindTrainer v${APP_VERSION}
   %c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   %c📱 Platform: ${platform.isMac ? 'macOS' : platform.isWindows ? 'Windows' : platform.isMobile ? 'Mobile' : 'Desktop'}
   %c🎨 Theme: ${initTheme() ? 'Dark' : 'Light'}
   %c🌐 Online: ${navigator.onLine ? 'Yes' : 'No'}
   %c🔧 Build: ${BUILD_DATE}
   %c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     `,
     'color: #6366f1; font-size: 14px; font-weight: bold;',
     'color: #8e8e93;',
     'color: #10b981;',
     'color: #f59e0b;',
     'color: #ef4444;',
     'color: #6b7280;',
     'color: #8e8e93;'
   );
   
   /* --------------------------------------------------------------------------
      ЭКСПОРТ ДЛЯ ТЕСТИРОВАНИЯ
      -------------------------------------------------------------------------- */
   
   export { platform, APP_VERSION, BUILD_DATE };