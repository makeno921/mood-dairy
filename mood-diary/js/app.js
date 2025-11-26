// Данные настроений
const moods = [
    { emoji: '😊', label: 'Счастливый' },
    { emoji: '😄', label: 'Радостный' },
    { emoji: '😌', label: 'Спокойный' },
    { emoji: '😐', label: 'Нейтральный' },
    { emoji: '😔', label: 'Грустный' },
    { emoji: '😠', label: 'Злой' },
    { emoji: '😴', label: 'Уставший' },
    { emoji: '😍', label: 'Влюблённый' },
    { emoji: '🤔', label: 'Задумчивый' },
    { emoji: '😎', label: 'Крутой' },
    { emoji: '🤩', label: 'Восхищённый' },
    { emoji: '🥳', label: 'Праздничный' }
];

// Элементы DOM
const currentDateElement = document.getElementById('currentDate');
const moodsGrid = document.getElementById('moodsGrid');
const selectedMoodElement = document.getElementById('selectedMood');
const selectedEmojiElement = document.getElementById('selectedEmoji');
const historyList = document.getElementById('historyList');
const clearHistoryButton = document.getElementById('clearHistory');

// Загрузка истории из localStorage
let moodHistory = JSON.parse(localStorage.getItem('moodHistory')) || [];

// Инициализация приложения
function initApp() {
    // Установка текущей даты
    currentDateElement.textContent = formatDate(new Date());
    
    // Создание кнопок настроений
    createMoodButtons();
    
    // Отображение истории
    renderHistory();
    
    // Настройка обработчиков событий
    setupEventListeners();
    
    // Показываем сегодняшнее настроение если оно есть
    showTodaysMood();
}

// Форматирование даты
function formatDate(date) {
    return date.toLocaleDateString('ru-RU', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Форматирование даты для отображения в истории
function formatHistoryDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Сегодня';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Вчера';
    } else {
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
}

// Создание кнопок настроений
function createMoodButtons() {
    moodsGrid.innerHTML = '';
    
    moods.forEach((mood, index) => {
        const button = document.createElement('button');
        button.className = 'mood-button';
        button.setAttribute('data-mood', mood.emoji);
        button.innerHTML = `
            <span class="emoji">${mood.emoji}</span>
            <span class="label">${mood.label}</span>
        `;
        button.addEventListener('click', () => selectMood(mood.emoji));
        moodsGrid.appendChild(button);
    });
}

// Показать сегодняшнее настроение
function showTodaysMood() {
    const today = new Date().toISOString().split('T')[0];
    const todaysEntry = moodHistory.find(entry => entry.date === today);
    
    if (todaysEntry) {
        const moodButton = document.querySelector(`[data-mood="${todaysEntry.mood}"]`);
        if (moodButton) {
            moodButton.classList.add('selected');
        }
    }
}

// Выбор настроения
function selectMood(mood) {
    const today = new Date().toISOString().split('T')[0];
    
    // Убираем выделение со всех кнопок
    document.querySelectorAll('.mood-button').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Выделяем выбранную кнопку
    const selectedButton = document.querySelector(`[data-mood="${mood}"]`);
    if (selectedButton) {
        selectedButton.classList.add('selected');
    }
    
    // Проверяем, есть ли уже запись на сегодня
    const existingEntryIndex = moodHistory.findIndex(entry => entry.date === today);
    
    if (existingEntryIndex !== -1) {
        // Обновляем существующую запись
        moodHistory[existingEntryIndex].mood = mood;
    } else {
        // Добавляем новую запись
        moodHistory.unshift({ date: today, mood });
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
    
    // Показываем выбранное настроение
    selectedEmojiElement.textContent = mood;
    selectedMoodElement.style.display = 'block';
    
    // Обновляем историю
    renderHistory();
    
    // Сбрасываем сообщение через 3 секунды
    setTimeout(() => {
        selectedMoodElement.style.display = 'none';
    }, 3000);
}

// Отображение истории
function renderHistory() {
    historyList.innerHTML = '';
    
    if (moodHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-history">История настроений пуста</div>';
        return;
    }
    
    moodHistory.forEach(entry => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span class="history-date">${formatHistoryDate(entry.date)}</span>
            <span class="history-mood">${entry.mood}</span>
        `;
        historyList.appendChild(historyItem);
    });
}

// Настройка обработчиков событий
function setupEventListeners() {
    clearHistoryButton.addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите очистить всю историю настроений?')) {
            moodHistory = [];
            localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
            renderHistory();
            
            // Убираем выделение с кнопок
            document.querySelectorAll('.mood-button').forEach(btn => {
                btn.classList.remove('selected');
            });
        }
    });
}

// Запуск приложения когда DOM загружен
document.addEventListener('DOMContentLoaded', initApp);