$(document).ready(function() {
    // Инициализация VanillaTilt
    if (typeof VanillaTilt === 'function') {
        VanillaTilt.init(document.querySelectorAll('.card'), {
            max: 15,
            speed: 400,
            glare: true,
            'max-glare': 0.2
        });
    }

    // Элементы для поиска
    const searchableElements = $('.specialization, .surname, .experience, .description, .link');
    const searchInput = $('#searchInput');
    const searchResults = $('#searchResults');

    // Данные для поиска (текст и соответствующий элемент)
    const searchData = [];
    searchableElements.each(function() {
        const $element = $(this);
        const text = $element.text().trim();
        if (text) {
            searchData.push({
                text: text,
                element: $element
            });
        }
    });

    // Функция для очистки подсветки
    function clearHighlights() {
        $('.search-highlight').each(function() {
            const $this = $(this);
            $this.replaceWith($this.text());
        });
    }

    // Функция для поиска и подсветки
    function performSearch() {
        const searchTerm = searchInput.val().trim().toLowerCase();

        // Скрываем результаты, если поисковый запрос пуст
        if (searchTerm.length === 0) {
            searchResults.hide();
            clearHighlights();
            return;
        }

        // Очищаем предыдущие результаты
        searchResults.empty();
        clearHighlights();

        // Ищем совпадения
        const matches = [];
        const regex = new RegExp('(' + searchTerm + ')', 'gi');

        searchData.forEach(item => {
            const matchIndex = item.text.toLowerCase().indexOf(searchTerm);
            if (matchIndex !== -1) {
                matches.push({
                    text: item.text,
                    element: item.element
                });

                // Подсвечиваем найденный текст
                const highlightedText = item.text.replace(regex, '<span class="search-highlight">$1</span>');
                item.element.html(highlightedText);
            }
        });

        // Показываем результаты
        if (matches.length > 0) {
            matches.slice(0, 5).forEach(match => {
                const truncatedText = match.text.length > 30 ?
                    match.text.substring(0, 30) + '...' : match.text;

                const resultItem = $('<div class="search-result-item"></div>')
                    .text(truncatedText)
                    .click(function() {
                        // Прокручиваем к найденному элементу
                        $('html, body').animate({
                            scrollTop: match.element.offset().top - 100
                        }, 500);
                    });

                searchResults.append(resultItem);
            });

            searchResults.show();
        } else {
            // Показываем сообщение, если ничего не найдено
            searchResults.html('<div class="no-results">Ничего не найдено</div>').show();
        }
    }

    // Обработчик ввода с задержкой
    let searchTimeout;
    searchInput.on('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(performSearch, 300);
    });

    // Очистка при нажатии ESC
    searchInput.on('keydown', function(e) {
        if (e.key === 'Escape') {
            searchInput.val('');
            searchResults.hide();
            clearHighlights();
        }
    });

    // Скрываем результаты при клике вне поля поиска
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.search').length) {
            searchResults.hide();
        }
    });

    // Обработчики для изменения описания
    $('.link1').click(function () {
        $('.description1').html('Привет! Я специалист с опытом в разработке на платформе 1С и создании современных веб-интерфейсов. Обладаю навыками полного цикла: от проектирования конфигураций в 1С до реализации удобных пользовательских интерфейсов.');
        $('.description2').html('Моя цель - развиваться в профессиональной команде, участвовать в интересных проектах и прокачивать навыки как в 1С, так и в веб-разработке.');
    });

    $('.link2').click(function () {
        $('.description1').html('<span style="animation: textP 2s infinite ease">1С-программирование</span><br>' +
            '- Конфигурирование и доработка типовых решений (1С:Предприятие 8.3)<br>' +
            '- Написание запросов (Query), отчетов (СКД, Табличные документы)<br>' +
            '- Интеграция 1С с внешними системами');
        $('.description2').html('<span style="animation: textP 2s infinite ease">Web-разработка</span><br>' +
            '- Frontend: JavaScript/JQuery, React, HTML5/CSS3 (адаптивная верстка)<br>' +
            '- Backend: DJango<br>' +
            '- Инструменты: Git, Docker (базовые знания)');
    });

    $('.link3').click(function () {
        $('.description1').html('<span style="animation: textP 2s infinite ease">Опыт работы</span><br>' +
            '- 3 года в 1С-разработке<br>' +
            '- 2 года в веб-разработке<br>' +
            '- Участие в 10+ проектах');
        $('.description2').html('<span style="animation: textP 2s infinite ease">Достижения</span><br>' +
            '- Оптимизировал процессы, что сократило время выполнения задач на 30%<br>' +
            '- Разработал систему отчетности с нуля<br>' +
            '- Внедрил новые технологии в существующие проекты');
    });
});