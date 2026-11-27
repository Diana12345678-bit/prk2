// НАСТРОЙКИ ЧИТАЛКИ

// Получаем элементы на странице
const textBlock = document.querySelector('.content__text'); // Блок с текстом
const fontSelect = document.querySelector('.settings__form select'); // Выпадающий список шрифтов
const fontSizeInput = document.getElementById('fontSize'); // Поле размера шрифта
const fontColorInput = document.querySelector('input[type="color"]'); // Выбор цвета текста
const intervalInput = document.querySelector('input[type="range"]'); // Ползунок интервала
const radioBackgrounds = document.querySelectorAll('.settings__font-color'); // Кружки цвета фона

// --- 1. Смена шрифта ---
fontSelect.addEventListener('change', () => {
    let fontName = fontSelect.value;
    if (fontName === 'OpenSans') {
        fontName = 'Open Sans';
    }
    textBlock.style.fontFamily = fontName;
});

// --- 2. Смена размера шрифта ---
fontSizeInput.addEventListener('input', () => {
    textBlock.style.fontSize = fontSizeInput.value + 'px';
});

// --- 3. Смена цвета текста ---
fontColorInput.addEventListener('input', () => {
    textBlock.style.color = fontColorInput.value;
});

// --- 4. Смена межстрочного интервала (и между абзацами) ---
intervalInput.addEventListener('input', () => {
    const val = intervalInput.value;
    
    // Меняем расстояние между строками внутри абзацев
    textBlock.style.lineHeight = val + '%';
    
    // Меняем расстояние между самими абзацами (gap в .content__text)
    textBlock.style.gap = val + 'px';
    
    // Чтобы текст был читаемым при большом интервале, 
    // можно также чуть менять отступы у самих абзацев
    const paragraphs = textBlock.querySelectorAll('.text');
    paragraphs.forEach(p => {
        p.style.marginBottom = (val / 10) + 'px';
    });
});

// --- 5. Смена цвета фона ---
radioBackgrounds.forEach((radio) => {
    radio.addEventListener('change', () => {
        const label = radio.parentElement;
        
        if (label.classList.contains('white')) {
            document.body.style.backgroundColor = 'white';
        } else if (label.classList.contains('bisque')) {
            document.body.style.backgroundColor = 'bisque';
        } else if (label.classList.contains('grey')) {
            document.body.style.backgroundColor = 'grey';
        } else if (label.classList.contains('black')) {
            document.body.style.backgroundColor = 'black';
        }
    });
});

// ==========================================
// КНОПКА "ВОЙТИ" (Всплывающее окно)
// ==========================================
const authBtn = document.querySelector('.auth__btn');

function togglePopup() {
    const popup = document.createElement('div');
    popup.textContent = 'Вы успешно вошли!';
    
    popup.style.position = 'fixed';
    popup.style.top = '20px';
    popup.style.left = '50%';
    popup.style.transform = 'translateX(-50%)';
    popup.style.backgroundColor = '#8D39C0';
    popup.style.color = 'white';
    popup.style.padding = '15px 30px';
    popup.style.borderRadius = '8px';
    popup.style.fontSize = '20px';
    popup.style.zIndex = '1000';
    popup.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 3000);
}

authBtn.addEventListener('click', (e) => {
    e.preventDefault();
    togglePopup();
});

// ==========================================
// КРЕСТИК (Закрыть/Открыть настройки)
// ==========================================
const closeBtn = document.querySelector('.settings__close');
const settingsPanel = document.querySelector('.content__settings');

closeBtn.addEventListener('click', () => {
    if (settingsPanel.style.display === 'none') {
        settingsPanel.style.display = 'flex';
    } else {
        settingsPanel.style.display = 'none';
    }
});