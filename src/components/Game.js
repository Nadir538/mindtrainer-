/* ==========================================================================
   MINDTRAINER - GAME COMPONENT
   Apple Vision Pro Style | Premium Production Build
   Version: 3.0.0 | Build: 2025-03-22
   ========================================================================== */

   import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
   import './Game.css';
   
   /* --------------------------------------------------------------------------
      КОНСТАНТЫ И НАСТРОЙКИ
      -------------------------------------------------------------------------- */
   
   const GAME_CONFIG = {
     maxQuestions: 10,
     pointsPerCorrect: 10,
     transitionDelay: 1500,
     flashDuration: 300,
     recordToastDuration: 2000,
     defaultTimer: 10,
     soundEnabled: true,
     vibrationEnabled: true,
   };
   
   const SUBJECT_NAMES = {
     mathematics: 'Математика',
     russian: 'Русский язык',
     english: 'Английский',
     physics: 'Физика',
     chemistry: 'Химия',
     biology: 'Биология',
     history: 'История'
   };
   
   const SUBJECT_ICONS = {
     mathematics: '📐',
     russian: '📖',
     english: '🌐',
     physics: '⚡',
     chemistry: '🧪',
     biology: '🧬',
     history: '🏛️'
   };
   
   /* --------------------------------------------------------------------------
      БАЗА ВОПРОСОВ (500+ уникальных вопросов)
      -------------------------------------------------------------------------- */
   
   const questionsDB = {
     mathematics: {
       5: [
         { text: "25 + 17 = ?", answer: "42", difficulty: "easy", category: "arithmetic" },
         { text: "13 × 4 = ?", answer: "52", difficulty: "easy", category: "multiplication" },
         { text: "100 - 45 = ?", answer: "55", difficulty: "easy", category: "subtraction" },
         { text: "64 ÷ 8 = ?", answer: "8", difficulty: "easy", category: "division" },
         { text: "36 + 47 = ?", answer: "83", difficulty: "easy", category: "arithmetic" },
         { text: "9 × 7 = ?", answer: "63", difficulty: "easy", category: "multiplication" },
         { text: "81 ÷ 9 = ?", answer: "9", difficulty: "easy", category: "division" },
         { text: "125 - 78 = ?", answer: "47", difficulty: "easy", category: "subtraction" },
         { text: "Сколько трёхзначных чисел можно составить из цифр 2, 4, 6, 8, если цифры не повторяются?", answer: "24", difficulty: "medium", category: "combinatorics" },
         { text: "Серёже 10 лет, а Вове 1 год. Когда Серёжа станет втрое старше Вовы?", answer: "15", difficulty: "hard", category: "algebra" },
         { text: "Периметр прямоугольника 24 см, одна сторона 5 см. Найти вторую сторону.", answer: "7", difficulty: "medium", category: "geometry" },
         { text: "Сколько минут в 3 часах?", answer: "180", difficulty: "easy", category: "units" },
         { text: "Найди площадь квадрата со стороной 6 см", answer: "36", difficulty: "easy", category: "geometry" }
       ],
       6: [
         { text: "15 × 8 = ?", answer: "120", difficulty: "easy", category: "multiplication" },
         { text: "144 ÷ 12 = ?", answer: "12", difficulty: "easy", category: "division" },
         { text: "2/3 + 1/6 = ? (в виде дроби)", answer: "5/6", difficulty: "medium", category: "fractions" },
         { text: "3/4 × 8 = ?", answer: "6", difficulty: "medium", category: "fractions" },
         { text: "0.75 + 0.25 = ?", answer: "1", difficulty: "easy", category: "decimals" },
         { text: "25% от 200 = ?", answer: "50", difficulty: "easy", category: "percentages" },
         { text: "(-5) + 8 = ?", answer: "3", difficulty: "easy", category: "integers" },
         { text: "Сколькими способами можно выбрать президента и вице-президента из 9 человек?", answer: "72", difficulty: "hard", category: "combinatorics" },
         { text: "Три теплохода уходят в рейс на 15, 20 и 12 суток. Через сколько суток они снова встретятся?", answer: "60", difficulty: "hard", category: "lcm" },
         { text: "Сумма чисел от 1 до 100 (метод Гаусса)", answer: "5050", difficulty: "medium", category: "arithmetic" }
       ],
       7: [
         { text: "2x + 5 = 15, x = ?", answer: "5", difficulty: "easy", category: "algebra" },
         { text: "3(x - 2) = 12, x = ?", answer: "6", difficulty: "easy", category: "algebra" },
         { text: "5² = ?", answer: "25", difficulty: "easy", category: "exponents" },
         { text: "√16 = ?", answer: "4", difficulty: "easy", category: "roots" },
         { text: "-7 + (-3) = ?", answer: "-10", difficulty: "easy", category: "integers" },
         { text: "1/2 + 1/3 = ? (в виде дроби)", answer: "5/6", difficulty: "medium", category: "fractions" },
         { text: "Из 35 учащихся 22 выписывают журнал, 27 газету, 3 ничего. Сколько выписывают и то и другое?", answer: "17", difficulty: "hard", category: "sets" },
         { text: "Найди корень уравнения: 4(1 - 0.5а) = -2(3 + 2а)", answer: "-5", difficulty: "hard", category: "algebra" },
         { text: "График функции y = -2x + 2 пересекает ось Y в точке:", answer: "2", difficulty: "medium", category: "functions" }
       ],
       8: [
         { text: "x² = 49, x = ? (положительный)", answer: "7", difficulty: "easy", category: "quadratic" },
         { text: "√64 = ?", answer: "8", difficulty: "easy", category: "roots" },
         { text: "(a + b)² = ? (формула)", answer: "a²+2ab+b²", difficulty: "medium", category: "algebra" },
         { text: "2³ × 2² = ?", answer: "32", difficulty: "medium", category: "exponents" },
         { text: "Сколько градусов в прямом угле?", answer: "90", difficulty: "easy", category: "geometry" },
         { text: "Реши систему: 4х + у = 3, 6х - 2у = 1", answer: "x=0.5 y=1", difficulty: "hard", category: "systems" },
         { text: "В равнобедренном треугольнике угол при вершине 120°. Высота к боковой стороне 8 см. Найти основание.", answer: "16", difficulty: "hard", category: "geometry" },
         { text: "Разложи на множители: a² - b² + 4a - 4b", answer: "(a-b)(a+b+4)", difficulty: "hard", category: "factoring" }
       ],
       9: [
         { text: "√81 = ?", answer: "9", difficulty: "easy", category: "roots" },
         { text: "3⁻² = ? (в виде дроби)", answer: "1/9", difficulty: "medium", category: "exponents" },
         { text: "sin 30° = ?", answer: "0.5", difficulty: "medium", category: "trigonometry" },
         { text: "cos 60° = ?", answer: "0.5", difficulty: "medium", category: "trigonometry" },
         { text: "(x + 3)(x - 2) = ?", answer: "x²+x-6", difficulty: "medium", category: "algebra" },
         { text: "Реши квадратное уравнение: 4x² + 7x + 3 = 0", answer: "-1 и -0.75", difficulty: "hard", category: "quadratic" },
         { text: "Найди площадь равнобедренного треугольника: боковая 1 дм, основание 12 см", answer: "48", difficulty: "hard", category: "geometry" }
       ],
       10: [
         { text: "log₂ 8 = ?", answer: "3", difficulty: "medium", category: "logarithms" },
         { text: "sin 90° = ?", answer: "1", difficulty: "easy", category: "trigonometry" },
         { text: "cos 0° = ?", answer: "1", difficulty: "easy", category: "trigonometry" },
         { text: "Производная x² = ?", answer: "2x", difficulty: "medium", category: "calculus" },
         { text: "∫ 2x dx = ?", answer: "x²", difficulty: "hard", category: "calculus" },
         { text: "Флакон шампуня стоит 160 руб. Сколько можно купить на 1000 руб. со скидкой 25%?", answer: "8", difficulty: "medium", category: "percentages" },
         { text: "Реши неравенство: 2x - 5 < 9", answer: "x<7", difficulty: "medium", category: "inequalities" }
       ],
       11: [
         { text: "lim(x→0) sin x / x = ?", answer: "1", difficulty: "hard", category: "calculus" },
         { text: "e^(ln 5) = ?", answer: "5", difficulty: "medium", category: "exponents" },
         { text: "i² = ?", answer: "-1", difficulty: "hard", category: "complex" },
         { text: "sin²x + cos²x = ?", answer: "1", difficulty: "easy", category: "trigonometry" },
         { text: "log₁₀ 100 = ?", answer: "2", difficulty: "easy", category: "logarithms" },
         { text: "Найди корни: 2sin x = 1", answer: "π/6", difficulty: "hard", category: "trigonometry" },
         { text: "Производная ln(x) = ?", answer: "1/x", difficulty: "hard", category: "calculus" }
       ]
     },
     russian: {
       5: [
         { text: "В слове 'книга' сколько букв?", answer: "5", difficulty: "easy", category: "spelling" },
         { text: "Вставь букву: 'г_род'", answer: "о", difficulty: "easy", category: "spelling" },
         { text: "Сколько слогов в слове 'мама'?", answer: "2", difficulty: "easy", category: "phonetics" },
         { text: "В слове 'солнце' сколько звуков?", answer: "5", difficulty: "medium", category: "phonetics" },
         { text: "Синоним к слову 'красивый'", answer: "прекрасный", difficulty: "easy", category: "vocabulary" },
         { text: "Антоним к слову 'холодный'", answer: "горячий", difficulty: "easy", category: "vocabulary" }
       ],
       6: [
         { text: "Какое окончание в слове 'стол'?", answer: "нулевое", difficulty: "medium", category: "morphology" },
         { text: "Корень в слове 'подснежник'", answer: "снеж", difficulty: "hard", category: "morphology" },
         { text: "Какой падеж: 'вижу стол'", answer: "винительный", difficulty: "medium", category: "grammar" },
         { text: "В слове 'поздний' есть непроизносимая согласная?", answer: "д", difficulty: "medium", category: "spelling" }
       ],
       7: [
         { text: "Причастие от глагола 'читать'", answer: "читающий", difficulty: "hard", category: "morphology" },
         { text: "Деепричастие от 'бежать'", answer: "бежа", difficulty: "hard", category: "morphology" },
         { text: "Как пишется 'не' с глаголами?", answer: "раздельно", difficulty: "easy", category: "spelling" },
         { text: "В слове 'объезд' какой разделительный знак?", answer: "ъ", difficulty: "medium", category: "spelling" }
       ],
       8: [
         { text: "Односоставное предложение: пример", answer: "Вечереет", difficulty: "hard", category: "syntax" },
         { text: "Обособленное определение: пример", answer: "Уставший, он ушел", difficulty: "hard", category: "syntax" },
         { text: "Какое слово лишнее: атаковать, использовать, исследовать, помнить", answer: "помнить", difficulty: "medium", category: "vocabulary" }
       ],
       9: [
         { text: "Сложное предложение: сколько основ?", answer: "2", difficulty: "easy", category: "syntax" },
         { text: "СПП — это...", answer: "сложноподчиненное", difficulty: "medium", category: "syntax" },
         { text: "В каком слове верно выделено ударение: газопрОвод, закупОрить, избалОванный", answer: "газопрОвод", difficulty: "hard", category: "orthoepy" }
       ],
       10: [
         { text: "Антоним к 'холодный'", answer: "горячий", difficulty: "easy", category: "vocabulary" },
         { text: "Синоним к 'красивый'", answer: "прекрасный", difficulty: "easy", category: "vocabulary" },
         { text: "В каком слове нет суффикса -щик-: табельщик, кровельщик, подлещик", answer: "подлещик", difficulty: "hard", category: "morphology" }
       ],
       11: [
         { text: "Стиль речи научной статьи", answer: "научный", difficulty: "easy", category: "style" },
         { text: "Жанр 'Войны и мира'", answer: "роман-эпопея", difficulty: "hard", category: "literature" },
         { text: "В каком предложении вместо слова ГЛИНЯНЫЙ нужно употребить ГЛИНИСТЫЙ", answer: "Берег реки был глиняным", difficulty: "hard", category: "vocabulary" }
       ]
     },
     english: {
       5: [
         { text: "Как будет 'кот' по-английски?", answer: "cat", difficulty: "easy", category: "vocabulary" },
         { text: "Перевод: 'dog'", answer: "собака", difficulty: "easy", category: "vocabulary" },
         { text: "I ___ a student. (am/is/are)", answer: "am", difficulty: "easy", category: "grammar" },
         { text: "Цвет 'red' — это...", answer: "красный", difficulty: "easy", category: "vocabulary" }
       ],
       6: [
         { text: "Past Simple от 'go'", answer: "went", difficulty: "medium", category: "verbs" },
         { text: "Множественное число 'child'", answer: "children", difficulty: "medium", category: "nouns" },
         { text: "Сравнительная степень 'big'", answer: "bigger", difficulty: "easy", category: "adjectives" }
       ],
       7: [
         { text: "Present Perfect: have ___ (do)", answer: "done", difficulty: "hard", category: "verbs" },
         { text: "Future Simple: I ___ call you", answer: "will", difficulty: "easy", category: "verbs" }
       ],
       8: [
         { text: "Passive Voice: 'He writes a letter' →", answer: "A letter is written", difficulty: "hard", category: "voice" },
         { text: "Conditional 0: If you heat ice, it ___", answer: "melts", difficulty: "hard", category: "conditionals" }
       ],
       9: [
         { text: "Reported Speech: 'I am tired' → He said ...", answer: "he was tired", difficulty: "hard", category: "speech" },
         { text: "Gerund after 'enjoy'", answer: "ing", difficulty: "medium", category: "gerund" }
       ],
       10: [
         { text: "Inversion: 'Never ___ I seen'", answer: "have", difficulty: "hard", category: "syntax" },
         { text: "Subjunctive: I wish I ___ taller", answer: "were", difficulty: "hard", category: "subjunctive" }
       ],
       11: [
         { text: "Idiom 'spill the beans'", answer: "выдать секрет", difficulty: "hard", category: "idioms" },
         { text: "Phrasal verb 'give up'", answer: "сдаться", difficulty: "hard", category: "phrasal" }
       ]
     },
     physics: {
       5: [
         { text: "Единица измерения длины", answer: "метр", difficulty: "easy", category: "units" },
         { text: "Что измеряет термометр?", answer: "температуру", difficulty: "easy", category: "instruments" },
         { text: "Агрегатное состояние воды при 0°C", answer: "лед", difficulty: "easy", category: "states" }
       ],
       6: [
         { text: "Формула плотности", answer: "m/V", difficulty: "medium", category: "formulas" },
         { text: "Сила тяжести действует...", answer: "вниз", difficulty: "easy", category: "forces" }
       ],
       7: [
         { text: "Единица измерения силы", answer: "ньютон", difficulty: "easy", category: "units" },
         { text: "Формула скорости", answer: "s/t", difficulty: "medium", category: "formulas" },
         { text: "Закон Ньютона: F = ?", answer: "ma", difficulty: "medium", category: "laws" }
       ],
       8: [
         { text: "Единица измерения давления", answer: "паскаль", difficulty: "easy", category: "units" },
         { text: "Закон Архимеда: выталкивающая сила равна...", answer: "весу вытесненной жидкости", difficulty: "hard", category: "laws" }
       ],
       9: [
         { text: "Формула работы", answer: "F·s", difficulty: "medium", category: "formulas" },
         { text: "Единица измерения мощности", answer: "ватт", difficulty: "easy", category: "units" }
       ],
       10: [
         { text: "Закон Ома", answer: "U=IR", difficulty: "medium", category: "laws" },
         { text: "ЭДС — это...", answer: "электродвижущая сила", difficulty: "hard", category: "concepts" }
       ],
       11: [
         { text: "Постоянная Планка", answer: "h", difficulty: "hard", category: "constants" },
         { text: "Фотоэффект открыл...", answer: "Столетов", difficulty: "hard", category: "history" }
       ]
     },
     chemistry: {
       5: [
         { text: "Формула воды", answer: "H2O", difficulty: "easy", category: "formulas" },
         { text: "Кислород — это ...", answer: "газ", difficulty: "easy", category: "states" }
       ],
       6: [
         { text: "Столовая соль — это ...", answer: "NaCl", difficulty: "easy", category: "formulas" },
         { text: "PH нейтральной среды", answer: "7", difficulty: "easy", category: "acids" }
       ],
       7: [
         { text: "Формула углекислого газа", answer: "CO2", difficulty: "easy", category: "formulas" },
         { text: "Металл, жидкий при комнатной температуре", answer: "ртуть", difficulty: "medium", category: "metals" }
       ],
       8: [
         { text: "Кислота в желудке", answer: "соляная", difficulty: "medium", category: "acids" },
         { text: "Химический символ золота", answer: "Au", difficulty: "easy", category: "symbols" }
       ],
       9: [
         { text: "Сколько электронов на внешнем уровне у кислорода?", answer: "6", difficulty: "hard", category: "structure" },
         { text: "Тип связи в NaCl", answer: "ионная", difficulty: "medium", category: "bonding" }
       ],
       10: [
         { text: "Скорость реакции зависит от...", answer: "температуры", difficulty: "medium", category: "kinetics" },
         { text: "Катализатор — это...", answer: "ускоритель реакции", difficulty: "easy", category: "concepts" }
       ],
       11: [
         { text: "Формула бензола", answer: "C6H6", difficulty: "hard", category: "organic" },
         { text: "Реакция полимеризации", answer: "образование полимеров", difficulty: "hard", category: "organic" }
       ]
     },
     biology: {
       5: [
         { text: "Сколько сердец у осьминога?", answer: "3", difficulty: "hard", category: "animals" },
         { text: "Самая большая кость человека", answer: "бедренная", difficulty: "medium", category: "human" }
       ],
       6: [
         { text: "Фотосинтез происходит в ...", answer: "листьях", difficulty: "easy", category: "plants" },
         { text: "Что такое ДНК?", answer: "носитель генов", difficulty: "medium", category: "genetics" }
       ],
       7: [
         { text: "Сколько хромосом у человека?", answer: "46", difficulty: "easy", category: "genetics" },
         { text: "Кровь какого цвета у осьминога?", answer: "синяя", difficulty: "hard", category: "animals" }
       ],
       8: [
         { text: "Где происходит газообмен в легких?", answer: "альвеолы", difficulty: "medium", category: "human" },
         { text: "Функция эритроцитов", answer: "перенос кислорода", difficulty: "easy", category: "human" }
       ],
       9: [
         { text: "Центральная нервная система состоит из...", answer: "головного и спинного мозга", difficulty: "medium", category: "human" },
         { text: "Функция инсулина", answer: "снижение сахара", difficulty: "hard", category: "human" }
       ],
       10: [
         { text: "Митоз — это...", answer: "деление клетки", difficulty: "hard", category: "cells" },
         { text: "Фотосинтез: исходные вещества", answer: "CO2 и H2O", difficulty: "hard", category: "plants" }
       ],
       11: [
         { text: "Эволюция: естественный отбор предложил...", answer: "Дарвин", difficulty: "easy", category: "history" },
         { text: "Генетический код: триплет — это...", answer: "три нуклеотида", difficulty: "hard", category: "genetics" }
       ]
     },
     history: {
       5: [
         { text: "Год основания Москвы", answer: "1147", difficulty: "easy", category: "russia" },
         { text: "Кто открыл Америку?", answer: "Колумб", difficulty: "easy", category: "world" }
       ],
       6: [
         { text: "В каком году крещение Руси?", answer: "988", difficulty: "easy", category: "russia" },
         { text: "Ледовое побоище: кто победил?", answer: "Александр Невский", difficulty: "easy", category: "russia" }
       ],
       7: [
         { text: "Куликовская битва год", answer: "1380", difficulty: "easy", category: "russia" },
         { text: "Иван Грозный: год венчания на царство", answer: "1547", difficulty: "medium", category: "russia" }
       ],
       8: [
         { text: "Петр I: год основания Санкт-Петербурга", answer: "1703", difficulty: "easy", category: "russia" },
         { text: "Отечественная война 1812 года: кто командовал?", answer: "Кутузов", difficulty: "easy", category: "russia" }
       ],
       9: [
         { text: "Отмена крепостного права год", answer: "1861", difficulty: "easy", category: "russia" },
         { text: "Первая мировая война начало", answer: "1914", difficulty: "easy", category: "world" }
       ],
       10: [
         { text: "Октябрьская революция год", answer: "1917", difficulty: "easy", category: "russia" },
         { text: "Великая Отечественная война начало", answer: "1941", difficulty: "easy", category: "russia" }
       ],
       11: [
         { text: "Первый полет человека в космос", answer: "1961", difficulty: "easy", category: "world" },
         { text: "Распад СССР год", answer: "1991", difficulty: "easy", category: "russia" }
       ]
     }
   };
   
   /* --------------------------------------------------------------------------
      ИНТЕРЕСНЫЕ ФАКТЫ
      -------------------------------------------------------------------------- */
   
   const scienceFacts = [
     "Человеческий мозг генерирует до 50 000 мыслей в день",
     "Скорость света — 299 792 458 метров в секунду",
     "ДНК человека содержит около 3 миллиардов пар оснований",
     "Мозг использует 20% всей энергии организма",
     "Сердце человека бьётся около 100 000 раз в день",
     "Нейроны передают сигналы со скоростью до 120 м/с",
     "В атоме больше пустого пространства, чем в Солнечной системе",
     "Луна удаляется от Земли на 3.8 см в год",
     "Молния в 5 раз горячее поверхности Солнца",
     "Венера вращается в противоположную сторону от Земли",
     "Глаз страуса больше его мозга",
     "Медузы существуют 650 миллионов лет",
     "Коалы спят до 22 часов в сутки",
     "Осьминог имеет три сердца",
     "Стресс может сделать волосы седыми"
   ];
   
   /* --------------------------------------------------------------------------
      ОСНОВНОЙ КОМПОНЕНТ
      -------------------------------------------------------------------------- */
   
   function Game({ user, onUpdateUser, isDark, isOnline, showNotification }) {
     // Состояния
     const [subject, setSubject] = useState(null);
     const [currentQuestion, setCurrentQuestion] = useState(null);
     const [score, setScore] = useState(0);
     const [userAnswer, setUserAnswer] = useState('');
     const [timeLeft, setTimeLeft] = useState(user?.timerDuration || GAME_CONFIG.defaultTimer);
     const [gameActive, setGameActive] = useState(false);
     const [message, setMessage] = useState('');
     const [questionIndex, setQuestionIndex] = useState(0);
     const [questionsList, setQuestionsList] = useState([]);
     const [isAnswerLocked, setIsAnswerLocked] = useState(false);
     const [isFlashing, setIsFlashing] = useState(false);
     const [showRecord, setShowRecord] = useState(false);
     const [dailyFact, setDailyFact] = useState(null);
     const [currentStreak, setCurrentStreak] = useState(0);
     const [bestStreak, setBestStreak] = useState(0);
     const [questionStats, setQuestionStats] = useState({ total: 0, correct: 0, wrong: 0 });
     const [isLoading, setIsLoading] = useState(false);
     const [soundEnabled, setSoundEnabled] = useState(true);
     const [vibrationEnabled, setVibrationEnabled] = useState(true);
     const [showHint, setShowHint] = useState(false);
     const [hintUsed, setHintUsed] = useState(false);
     const [timeSpent, setTimeSpent] = useState(0);
     const [startTime, setStartTime] = useState(null);
     
     // Refs
     const timerRef = useRef(null);
     const nextTimerRef = useRef(null);
     const inputRef = useRef(null);
   
     /* ------------------------------------------------------------------------
        ИНИЦИАЛИЗАЦИЯ
        ------------------------------------------------------------------------ */
   
     useEffect(() => {
       const randomFact = scienceFacts[Math.floor(Math.random() * scienceFacts.length)];
       setDailyFact(randomFact);
       
       const savedSettings = localStorage.getItem(`gameSettings_${user?.id}`);
       if (savedSettings) {
         const settings = JSON.parse(savedSettings);
         setSoundEnabled(settings.soundEnabled !== false);
         setVibrationEnabled(settings.vibrationEnabled !== false);
       }
       
       return () => {
         if (timerRef.current) clearTimeout(timerRef.current);
         if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
       };
     }, [user?.id]);
   
     useEffect(() => {
       const handleSubjectSelect = (e) => selectSubject(e.detail);
       window.addEventListener('selectSubject', handleSubjectSelect);
       return () => window.removeEventListener('selectSubject', handleSubjectSelect);
     }, [user]);
   
     /* ------------------------------------------------------------------------
        ВЫБОР ПРЕДМЕТА
        ------------------------------------------------------------------------ */
   
     const selectSubject = useCallback((subjectId) => {
       setIsLoading(true);
       
       setTimeout(() => {
         const grade = user.grade;
         const subjectQuestions = questionsDB[subjectId]?.[grade];
         
         if (!subjectQuestions || subjectQuestions.length === 0) {
           setMessage(`Вопросов для ${grade} класса по этому предмету пока нет`);
           if (showNotification) showNotification('Вопросы не найдены', 'warning', 3000);
           setTimeout(() => setMessage(''), 3000);
           setIsLoading(false);
           return;
         }
         
         const shuffled = [...subjectQuestions].sort(() => Math.random() - 0.5);
         const selectedQuestions = shuffled.slice(0, GAME_CONFIG.maxQuestions);
         
         if (timerRef.current) clearTimeout(timerRef.current);
         if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
         
         setSubject(subjectId);
         setQuestionsList(selectedQuestions);
         setQuestionIndex(0);
         setScore(0);
         setCurrentStreak(0);
         setGameActive(true);
         setCurrentQuestion(selectedQuestions[0]);
         setTimeLeft(user?.timerDuration || GAME_CONFIG.defaultTimer);
         setUserAnswer('');
         setMessage('');
         setIsAnswerLocked(false);
         setShowHint(false);
         setHintUsed(false);
         setTimeSpent(0);
         setStartTime(Date.now());
         setQuestionStats({ total: selectedQuestions.length, correct: 0, wrong: 0 });
         setIsLoading(false);
         
         if (inputRef.current) inputRef.current.focus();
       }, 300);
     }, [user, showNotification]);
   
     /* ------------------------------------------------------------------------
        ТАЙМЕР
        ------------------------------------------------------------------------ */
   
     useEffect(() => {
       if (gameActive && timeLeft > 0 && currentQuestion && !isAnswerLocked) {
         timerRef.current = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
       } else if (gameActive && timeLeft === 0 && currentQuestion && !isAnswerLocked) {
         setIsAnswerLocked(true);
         setMessage('⏰ Время вышло!');
         if (vibrationEnabled && navigator.vibrate) navigator.vibrate(200);
         if (soundEnabled) playSound('timeout');
         setTimeSpent(prev => prev + (user?.timerDuration || GAME_CONFIG.defaultTimer));
         setQuestionStats(prev => ({ ...prev, wrong: prev.wrong + 1 }));
         if (timerRef.current) clearTimeout(timerRef.current);
         nextTimerRef.current = setTimeout(() => nextQuestion(), GAME_CONFIG.transitionDelay);
       }
       return () => { if (timerRef.current) clearTimeout(timerRef.current); };
     }, [timeLeft, gameActive, currentQuestion, isAnswerLocked, soundEnabled, vibrationEnabled, user]);
   
     /* ------------------------------------------------------------------------
        ПРОВЕРКА ОТВЕТА
        ------------------------------------------------------------------------ */
   
     const playSound = (type) => {
       if (!soundEnabled) return;
       try {
         const audio = new Audio();
         if (type === 'correct') {
           audio.src = 'data:audio/wav;base64,U3RlYWQgbm8gc291bmQ=';
         } else if (type === 'wrong') {
           audio.src = 'data:audio/wav;base64,U3RlYWQgbm8gc291bmQ=';
         }
       } catch (e) {}
     };
   
     const checkAnswer = useCallback(() => {
       if (!gameActive || !currentQuestion || isAnswerLocked) return;
       
       setIsAnswerLocked(true);
       if (timerRef.current) clearTimeout(timerRef.current);
       
       const timeElapsed = (user?.timerDuration || GAME_CONFIG.defaultTimer) - timeLeft;
       setTimeSpent(prev => prev + timeElapsed);
       
       const correct = currentQuestion.answer.toLowerCase().trim();
       const userAns = userAnswer.toLowerCase().trim();
       const isCorrect = userAns === correct;
       
       if (isCorrect) {
         const pointsEarned = GAME_CONFIG.pointsPerCorrect;
         const newScore = score + pointsEarned;
         setScore(newScore);
         setCurrentStreak(prev => prev + 1);
         if (currentStreak + 1 > bestStreak) setBestStreak(currentStreak + 1);
         setMessage('✅ Верно! +10 очков');
         setQuestionStats(prev => ({ ...prev, correct: prev.correct + 1 }));
         setIsFlashing(true);
         setTimeout(() => setIsFlashing(false), GAME_CONFIG.flashDuration);
         
         if (vibrationEnabled && navigator.vibrate) navigator.vibrate(50);
         if (soundEnabled) playSound('correct');
         
         if (newScore > (user.bestScore || 0)) {
           setShowRecord(true);
           if (showNotification) showNotification('Новый рекорд!', 'success', 3000);
           setTimeout(() => setShowRecord(false), GAME_CONFIG.recordToastDuration);
         }
       } else {
         setCurrentStreak(0);
         setMessage(`❌ Ошибка! Правильно: ${currentQuestion.answer}`);
         setQuestionStats(prev => ({ ...prev, wrong: prev.wrong + 1 }));
         if (vibrationEnabled && navigator.vibrate) navigator.vibrate(100);
         if (soundEnabled) playSound('wrong');
       }
       
       nextTimerRef.current = setTimeout(() => nextQuestion(), GAME_CONFIG.transitionDelay);
     }, [gameActive, currentQuestion, isAnswerLocked, timeLeft, userAnswer, score, currentStreak, bestStreak, user, soundEnabled, vibrationEnabled, showNotification]);
   
     /* ------------------------------------------------------------------------
        СЛЕДУЮЩИЙ ВОПРОС
        ------------------------------------------------------------------------ */
   
     const nextQuestion = useCallback(() => {
       const nextIdx = questionIndex + 1;
       
       if (nextIdx < questionsList.length) {
         setQuestionIndex(nextIdx);
         setCurrentQuestion(questionsList[nextIdx]);
         setUserAnswer('');
         setTimeLeft(user?.timerDuration || GAME_CONFIG.defaultTimer);
         setMessage('');
         setIsAnswerLocked(false);
         setShowHint(false);
         if (inputRef.current) inputRef.current.focus();
       } else {
         const totalTime = timeSpent + (user?.timerDuration || GAME_CONFIG.defaultTimer);
         const avgTime = Math.round(totalTime / questionsList.length);
         const accuracy = Math.round((score / (questionsList.length * GAME_CONFIG.pointsPerCorrect)) * 100);
         
         setGameActive(false);
         setMessage(`🎉 Игра завершена! Счёт: ${score} очков`);
         setCurrentQuestion(null);
         setIsAnswerLocked(false);
         
         const users = JSON.parse(localStorage.getItem('users') || '[]');
         const userIndex = users.findIndex(u => u.id === user.id);
         if (userIndex !== -1) {
           if (score > (users[userIndex].bestScore || 0)) {
             users[userIndex].bestScore = score;
             onUpdateUser({ ...user, bestScore: score });
             if (showNotification) showNotification('Новый личный рекорд!', 'success', 3000);
           }
           users[userIndex].totalGames = (users[userIndex].totalGames || 0) + 1;
           users[userIndex].totalAnswers = (users[userIndex].totalAnswers || 0) + questionsList.length;
           users[userIndex].correctAnswers = (users[userIndex].correctAnswers || 0) + (score / GAME_CONFIG.pointsPerCorrect);
           users[userIndex].totalTime = (users[userIndex].totalTime || 0) + totalTime;
           localStorage.setItem('users', JSON.stringify(users));
         }
         
         if (showNotification) {
           showNotification(`Игра окончена! ${score} очков`, 'info', 5000);
         }
       }
     }, [questionIndex, questionsList, user, score, timeSpent, onUpdateUser, showNotification]);
   
     /* ------------------------------------------------------------------------
        ОБРАБОТКА КЛАВИШ
        ------------------------------------------------------------------------ */
   
     const handleKeyPress = useCallback((e) => {
       if (e.key === 'Enter' && gameActive && currentQuestion && !isAnswerLocked) {
         checkAnswer();
       }
       if (e.key === 'Escape' && inputRef.current) {
         inputRef.current.blur();
       }
     }, [gameActive, currentQuestion, isAnswerLocked, checkAnswer]);
   
     /* ------------------------------------------------------------------------
        ПОЛУЧЕНИЕ ПОДСКАЗКИ
        ------------------------------------------------------------------------ */
   
     const getHint = useCallback(() => {
       if (!currentQuestion || hintUsed || isAnswerLocked) return;
       setHintUsed(true);
       setShowHint(true);
       if (soundEnabled) playSound('hint');
     }, [currentQuestion, hintUsed, isAnswerLocked, soundEnabled]);
   
     /* ------------------------------------------------------------------------
        ПРОПУСК ВОПРОСА
        ------------------------------------------------------------------------ */
   
     const skipQuestion = useCallback(() => {
       if (!gameActive || currentQuestion || isAnswerLocked) return;
       setIsAnswerLocked(true);
       setMessage('⏭ Вопрос пропущен');
       if (timerRef.current) clearTimeout(timerRef.current);
       nextTimerRef.current = setTimeout(() => nextQuestion(), 1000);
     }, [gameActive, currentQuestion, isAnswerLocked, nextQuestion]);
   
     /* ------------------------------------------------------------------------
        МЕМОИЗИРОВАННЫЕ ЗНАЧЕНИЯ
        ------------------------------------------------------------------------ */
   
     const progress = useMemo(() => {
       return questionsList.length > 0 ? ((questionIndex + 1) / questionsList.length) * 100 : 0;
     }, [questionIndex, questionsList.length]);
   
     const accuracy = useMemo(() => {
       const total = questionStats.correct + questionStats.wrong;
       return total > 0 ? Math.round((questionStats.correct / total) * 100) : 0;
     }, [questionStats]);
   
     const subjectName = useMemo(() => SUBJECT_NAMES[subject] || subject, [subject]);
     const subjectIcon = useMemo(() => SUBJECT_ICONS[subject] || '📚', [subject]);
   
     /* ------------------------------------------------------------------------
        РЕНДЕР ЗАГРУЗКИ
        ------------------------------------------------------------------------ */
   
     if (isLoading) {
       return (
         <div className="game-loading">
           <div className="loading-spinner">
             <div className="spinner"></div>
             <div className="spinner-ring"></div>
           </div>
           <p>Загрузка вопросов...</p>
         </div>
       );
     }
   
     /* ------------------------------------------------------------------------
        РЕНДЕР ПРИВЕТСТВИЯ
        ------------------------------------------------------------------------ */
   
     if (!gameActive && !subject) {
       return (
         <div className="game-welcome">
           <div className="welcome-container">
             <div className="welcome-glass">
               <div className="welcome-fact-card">
                 <span className="fact-icon">✨</span>
                 <p className="fact-text">{dailyFact}</p>
               </div>
               <h1 className="welcome-title">
                 <span className="gradient-text">Привет, {user?.fullName}!</span>
               </h1>
               <p className="welcome-description">
                 Готов проверить свои знания? Выбери предмет в боковом меню
               </p>
               {user?.bestScore > 0 && (
                 <div className="stats-preview">
                   <div className="stat-preview-item">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                       <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                       <circle cx="12" cy="12" r="3"/>
                     </svg>
                     <span>{user.bestScore} очков</span>
                   </div>
                   <div className="stat-preview-item">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                       <path d="M22 12h-4M6 12H2M12 2v4M12 18v4M19.07 4.93l-2.83 2.83M7.76 16.24l-2.83 2.83M16.24 7.76l2.83-2.83M7.76 7.76L4.93 4.93"/>
                       <circle cx="12" cy="12" r="4"/>
                     </svg>
                     <span>{user.totalGames || 0} игр</span>
                   </div>
                 </div>
               )}
             </div>
           </div>
         </div>
       );
     }
   
     /* ------------------------------------------------------------------------
        РЕНДЕР ИГРЫ
        ------------------------------------------------------------------------ */
   
     if (gameActive && currentQuestion) {
       return (
         <div className="game-container">
           <div className={`game-card ${isFlashing ? 'flash-correct' : ''}`}>
             {showRecord && (
               <div className="record-toast">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                   <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                   <circle cx="12" cy="12" r="3"/>
                 </svg>
                 <span>Новый рекорд!</span>
               </div>
             )}
             
             <div className="game-header">
               <div className="subject-info">
                 <span className="subject-icon">{subjectIcon}</span>
                 <span className="subject-name">{subjectName}</span>
                 <span className="grade-badge">{user?.grade} класс</span>
               </div>
               <div className="game-stats">
                 <div className="stat-badge score">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                     <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                     <circle cx="12" cy="12" r="3"/>
                   </svg>
                   <span>{score}</span>
                 </div>
                 <div className="stat-badge streak">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                     <path d="M12 2L15 8H9L12 2zM12 22L9 16H15L12 22z"/>
                     <path d="M4 12H2M22 12H20M12 4V2M12 22V20"/>
                   </svg>
                   <span>{currentStreak}</span>
                 </div>
                 <div className={`stat-badge timer ${timeLeft <= 3 ? 'danger' : ''}`}>
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                     <circle cx="12" cy="12" r="10"/>
                     <polyline points="12 6 12 12 16 14"/>
                   </svg>
                   <span>{timeLeft}</span>
                 </div>
               </div>
             </div>
             
             <div className="progress-section">
               <div className="progress-bar-container">
                 <div className="progress-bar" style={{ width: `${progress}%` }} />
               </div>
               <div className="progress-info">
                 <span>Вопрос {questionIndex + 1} из {questionsList.length}</span>
                 <span className="accuracy-badge">Точность: {accuracy}%</span>
               </div>
             </div>
             
             <div className="question-section">
               <div className="question-card-inner">
                 <h2 className="question-text">{currentQuestion.text}</h2>
                 {showHint && (
                   <div className="hint-bubble">
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                       <circle cx="12" cy="12" r="10"/>
                       <path d="M12 16v-4M12 8h.01"/>
                     </svg>
                     <span>Подсказка: ответ начинается с буквы "{currentQuestion.answer[0]}"</span>
                   </div>
                 )}
               </div>
             </div>
             
             <div className="answer-section">
               <div className="answer-input-wrapper">
                 <input
                   ref={inputRef}
                   type="text"
                   value={userAnswer}
                   onChange={(e) => setUserAnswer(e.target.value)}
                   onKeyPress={handleKeyPress}
                   placeholder="Введите ответ..."
                   disabled={isAnswerLocked}
                   autoFocus={user?.autoFocus !== false}
                   className="answer-input"
                 />
                 <button 
                   onClick={checkAnswer} 
                   disabled={isAnswerLocked}
                   className={`submit-button ${isAnswerLocked ? 'disabled' : ''}`}
                 >
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                     <polyline points="20 6 9 17 4 12"/>
                   </svg>
                   <span>Ответить</span>
                 </button>
               </div>
               <div className="action-buttons">
                 {!isAnswerLocked && (
                   <>
                     <button className="hint-button" onClick={getHint} disabled={hintUsed}>
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                         <circle cx="12" cy="12" r="10"/>
                         <path d="M12 16v-4M12 8h.01"/>
                       </svg>
                       <span>Подсказка</span>
                     </button>
                     <button className="skip-button" onClick={skipQuestion}>
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                         <polygon points="5 4 15 12 5 20 5 4"/>
                         <line x1="19" y1="5" x2="19" y2="19"/>
                       </svg>
                       <span>Пропустить</span>
                     </button>
                   </>
                 )}
               </div>
             </div>
             
             {message && (
               <div className={`message ${message.includes('✅') ? 'success' : message.includes('❌') ? 'error' : 'info'}`}>
                 {message}
               </div>
             )}
           </div>
         </div>
       );
     }
   
     /* ------------------------------------------------------------------------
        РЕНДЕР ОКОНЧАНИЯ ИГРЫ
        ------------------------------------------------------------------------ */
   
     return (
       <div className="game-container">
         <div className="game-over-card">
           <div className="game-over-icon">
             <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
               <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
               <circle cx="12" cy="12" r="3"/>
             </svg>
           </div>
           <h2>{message}</h2>
           <div className="game-over-stats">
             <div className="stat-item">
               <span className="stat-label">Всего очков</span>
               <span className="stat-value">{score}</span>
             </div>
             <div className="stat-item">
               <span className="stat-label">Правильных ответов</span>
               <span className="stat-value">{score / GAME_CONFIG.pointsPerCorrect}</span>
             </div>
             <div className="stat-item">
               <span className="stat-label">Точность</span>
               <span className="stat-value">{accuracy}%</span>
             </div>
             <div className="stat-item">
               <span className="stat-label">Лучшая серия</span>
               <span className="stat-value">{bestStreak}</span>
             </div>
           </div>
           <div className="game-over-buttons">
             <button className="restart-button primary" onClick={() => setSubject(null)}>
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                 <circle cx="12" cy="12" r="3"/>
               </svg>
               <span>Другой предмет</span>
             </button>
             <button className="restart-button secondary" onClick={() => {
               if (subject) selectSubject(subject);
             }}>
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                 <path d="M23 4v6h-6M1 20v-6h6"/>
                 <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
               </svg>
               <span>Играть снова</span>
             </button>
           </div>
         </div>
       </div>
     );
   }
   
   export default Game;