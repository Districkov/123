// Данные продуктов из Excel
const products = [
    {
        id: '581132622042',
        sku: 'ТА2П',
        category: 'Термоконт-ТА2 переносной',
        title: 'Термоконт-ТА2П',
        description: 'Переносной пирометр для измерения температуры алюминиевых сплавов',
        image: 'https://static.tildacdn.com/stor3530-3939-4561-a537-646666633664/17756142.png',
        price: 208000,
        characteristics: {
            визирование: '40:1',
            диапазон: '200-1200°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-4,5 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Al и его сплавы',
            исполнение: 'Переносной (базовый)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 200,
            температураМакс: 1200
        }
    },
    {
        id: '863140827982',
        sku: 'ТА2П1',
        category: 'Термоконт-ТА2 переносной',
        title: 'Термоконт-ТА2П1',
        description: 'Переносной пирометр с математической обработкой',
        image: 'https://static.tildacdn.com/stor6437-3639-4565-a333-653463396265/84458897.png',
        price: 208700,
        characteristics: {
            визирование: '40:1',
            диапазон: '200-1200°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-4,5 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Al и его сплавы',
            исполнение: 'Переносной (с матобработкой)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 200,
            температураМакс: 1200
        }
    },
    {
        id: '457849769922',
        sku: 'ТА2П2',
        category: 'Термоконт-ТА2 переносной',
        title: 'Термоконт-ТА2П2',
        description: 'Переносной пирометр с памятью на 510 результатов',
        image: 'https://static.tildacdn.com/stor3963-3335-4437-b135-343638653337/90659040.png',
        price: 212000,
        characteristics: {
            визирование: '40:1',
            диапазон: '200-1200°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-4,5 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Al и его сплавы',
            исполнение: 'Переносной (с памятью на 510 результатов)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 200,
            температураМакс: 1200
        }
    },
    {
        id: '978790023482',
        sku: 'ТА2С',
        category: 'Термоконт-ТА2 стационарный',
        title: 'Термоконт-ТА2С',
        description: 'Стационарный пирометр с выходом 0-20 мА',
        image: 'https://static.tildacdn.com/stor3562-6539-4666-a434-646365366438/28666198.png',
        price: 197500,
        characteristics: {
            визирование: '40:1',
            диапазон: '200-1200°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-4,5 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Al и его сплавы',
            исполнение: 'Стационарный, выход 0-20 мА',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Два лазера',
            госреестр: 'да',
            температураМин: 200,
            температураМакс: 1200,
            выходнойСигнал: 'Токовый 0-20 мА'
        }
    },
    {
        id: '762465881702',
        sku: 'ТН5П',
        category: 'Термоконт-ТН5 переносной',
        title: 'Термоконт-ТН5П',
        description: 'Универсальный переносной пирометр',
        price: 163000,
        characteristics: {
            визирование: '80:1',
            диапазон: '250-2000°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-1,6 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Универсальный',
            исполнение: 'Переносной (базовый)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 250,
            температураМакс: 2000
        }
    },
    {
        id: '585477869262',
        sku: 'ТВ2П',
        category: 'Термоконт-ТВ2 переносной',
        title: 'Термоконт-ТВ2П',
        description: 'Переносной пирометр для высоких температур',
        price: 152000,
        characteristics: {
            визирование: '80:1',
            диапазон: '500-1800°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,9-1,1 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Универсальный',
            исполнение: 'Переносной (базовый)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 500,
            температураМакс: 1800
        }
    },
    {
        id: '783737880332',
        sku: 'ТВ4П',
        category: 'Термоконт-ТВ4 переносной',
        title: 'Термоконт-ТВ4П',
        description: 'Переносной пирометр повышенной точности',
        price: 170000,
        characteristics: {
            визирование: '80:1',
            диапазон: '500-1800°С',
            погрешность: '0.005',
            спектральныйДиапазон: '0,9-1,1 мкм',
            принципДействия: 'Энергетический (яркостной)',
            материалы: 'Универсальный',
            исполнение: 'Переносной (базовый)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Повышенная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            температураМин: 500,
            температураМакс: 1800
        }
    },
    {
        id: '109177322162',
        sku: 'ТЦ2П',
        category: 'Термоконт-ТЦ2 переносной',
        title: 'Термоконт-ТЦ2П',
        description: 'Переносной пирометр спектрального отношения',
        price: 172000,
        characteristics: {
            визирование: '80:1',
            диапазон: '600-1800°С',
            погрешность: '0.01',
            спектральныйДиапазон: '0,6-0,9 и 0,9-1,1 мкм',
            принципДействия: 'Спектрального отношения',
            материалы: 'Универсальный',
            исполнение: 'Переносной (базовый)',
            быстродействие: 'Стандартное (0,3 с)',
            точность: 'Обычная',
            устройствоВизирования: 'Прицельная планка',
            госреестр: 'да',
            дляМалыхОбъектов: 'да',
            температураМин: 600,
            температураМакс: 1800
        }
    }
];

class CatalogManager {
    constructor() {
        this.products = products;
        this.filteredProducts = [...products];
        this.currentFilters = {
            temperature: [],
            визирование: [],
            погрешность: [],
            спектральныйДиапазон: [],
            принципДействия: [],
            исполнение: [],
            быстродействие: [],
            точность: [],
            госреестр: []
        };
        this.searchQuery = '';
        this.sortBy = 'name_asc';
        this.currentProduct = null;
        
        this.init();
    }

    init() {
        this.renderProducts();
        this.setupEventListeners();
        this.hideLoading();
        this.updateResultsCount();
    }

    setupEventListeners() {
        // Чекбоксы фильтров
        document.querySelectorAll('.filter-checkbox input').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const filterType = e.target.getAttribute('data-filter');
                const value = e.target.value;
                
                if (e.target.checked) {
                    this.currentFilters[filterType].push(value);
                } else {
                    this.currentFilters[filterType] = this.currentFilters[filterType].filter(v => v !== value);
                }
                
                this.applyFilters();
            });
        });

        // Поиск
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.applyFilters();
        });

        // Сортировка
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.applyFilters();
        });

        // Сброс фильтров
        document.getElementById('resetFilters').addEventListener('click', () => {
            this.resetFilters();
        });

        // Мобильные фильтры
        document.getElementById('toggleFilters').addEventListener('click', () => {
            this.toggleMobileFilters();
        });

        // Закрытие мобильных фильтров
        document.addEventListener('click', (e) => {
            const filtersMain = document.querySelector('.filters__main');
            const toggleBtn = document.getElementById('toggleFilters');
            
            if (window.innerWidth <= 1024 && 
                !filtersMain.contains(e.target) && 
                !toggleBtn.contains(e.target) &&
                filtersMain.classList.contains('active')) {
                this.toggleMobileFilters();
            }
        });

        // Закрытие попапа продукта
        document.querySelector('.product-popup__close').addEventListener('click', () => {
            this.closeProductPopup();
        });

        document.querySelector('.product-popup__overlay').addEventListener('click', () => {
            this.closeProductPopup();
        });

        // Закрытие по ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeProductPopup();
            }
        });
    }

    applyFilters() {
        let filtered = this.products.filter(product => {
            // Поиск
            if (this.searchQuery) {
                const searchStr = `${product.title} ${product.sku} ${product.description}`.toLowerCase();
                if (!searchStr.includes(this.searchQuery)) {
                    return false;
                }
            }

            // Фильтры по характеристикам
            for (const [filterType, selectedValues] of Object.entries(this.currentFilters)) {
                if (selectedValues.length > 0) {
                    if (filterType === 'temperature') {
                        if (!this.checkTemperatureFilter(product, selectedValues)) {
                            return false;
                        }
                    } else if (filterType === 'госреестр') {
                        if (product.characteristics[filterType] !== 'да') {
                            return false;
                        }
                    } else {
                        const productValue = product.characteristics[filterType];
                        if (!selectedValues.some(value => productValue.includes(value))) {
                            return false;
                        }
                    }
                }
            }

            return true;
        });

        // Сортировка
        filtered = this.sortProducts(filtered);

        this.filteredProducts = filtered;
        this.renderProducts();
        this.updateResultsCount();
    }

    checkTemperatureFilter(product, selectedRanges) {
        return selectedRanges.some(range => {
            const [min, max] = range.split('-').map(Number);
            return product.characteristics.температураМин >= min && 
                   product.characteristics.температураМакс <= max;
        });
    }

    sortProducts(products) {
        return products.sort((a, b) => {
            switch (this.sortBy) {
                case 'name_asc':
                    return a.title.localeCompare(b.title);
                case 'name_desc':
                    return b.title.localeCompare(a.title);
                case 'price_asc':
                    return a.price - b.price;
                case 'price_desc':
                    return b.price - a.price;
                case 'temp_asc':
                    return a.characteristics.температураМин - b.characteristics.температураМин;
                case 'temp_desc':
                    return b.characteristics.температураМакс - a.characteristics.температураМакс;
                default:
                    return 0;
            }
        });
    }

    resetFilters() {
        // Сброс чекбоксов
        document.querySelectorAll('.filter-checkbox input').forEach(checkbox => {
            checkbox.checked = false;
        });

        // Сброс поиска и сортировки
        document.getElementById('searchInput').value = '';
        document.getElementById('sortSelect').value = 'name_asc';

        // Сброс состояния
        this.currentFilters = {
            temperature: [],
            визирование: [],
            погрешность: [],
            спектральныйДиапазон: [],
            принципДействия: [],
            исполнение: [],
            быстродействие: [],
            точность: [],
            госреестр: []
        };
        this.searchQuery = '';
        this.sortBy = 'name_asc';

        this.filteredProducts = [...this.products];
        this.renderProducts();
        this.updateResultsCount();
    }

    toggleMobileFilters() {
        const filtersMain = document.querySelector('.filters__main');
        const overlay = document.querySelector('.filters__overlay') || this.createOverlay();
        
        filtersMain.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    createOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'filters__overlay';
        overlay.addEventListener('click', () => this.toggleMobileFilters());
        document.body.appendChild(overlay);
        return overlay;
    }

    renderProducts() {
        const grid = document.getElementById('catalogGrid');
        
        if (this.filteredProducts.length === 0) {
            grid.innerHTML = `
                <div class="catalog__empty">
                    <i class="fas fa-search"></i>
                    <h3>Товары не найдены</h3>
                    <p>Попробуйте изменить параметры фильтрации</p>
                    <button class="btn btn--primary" onclick="catalog.resetFilters()">Сбросить фильтры</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.filteredProducts.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-card__image">
                    ${product.image ? 
                        `<img src="${product.image}" alt="${product.title}" onerror="this.src='images/product-placeholder.jpg'">` : 
                        `<div class="product-card__no-image">
                            <i class="fas fa-camera"></i>
                            <span>Изображение отсутствует</span>
                         </div>`
                    }
                    <div class="product-card__overlay">
                        <button class="btn btn--primary product-card__detail-btn" onclick="catalog.openProductPopup('${product.id}')">
                            <i class="fas fa-eye"></i>
                            Подробнее
                        </button>
                    </div>
                </div>
                <div class="product-card__content">
                    <h3 class="product-card__title">${product.title}</h3>
                    <p class="product-card__sku">Артикул: ${product.sku}</p>
                    <p class="product-card__description">${product.description}</p>
                    
                    <div class="product-card__characteristics">
                        <div class="characteristic">
                            <span class="characteristic__label">Диапазон:</span>
                            <span class="characteristic__value">${product.characteristics.диапазон}</span>
                        </div>
                        <div class="characteristic">
                            <span class="characteristic__label">Погрешность:</span>
                            <span class="characteristic__value">${product.characteristics.погрешность}</span>
                        </div>
                        <div class="characteristic">
                            <span class="characteristic__label">Визирование:</span>
                            <span class="characteristic__value">${product.characteristics.визирование}</span>
                        </div>
                        <div class="characteristic">
                            <span class="characteristic__label">Исполнение:</span>
                            <span class="characteristic__value">${product.characteristics.исполнение}</span>
                        </div>
                    </div>
                    
                    <div class="product-card__footer">
                        <div class="product-card__price">
                            ${this.formatPrice(product.price)} ₽
                        </div>
                        <div class="product-card__actions">
                            <button class="btn btn--outline product-card__detail" onclick="catalog.openProductPopup('${product.id}')">
                                <i class="fas fa-info-circle"></i>
                                Подробнее
                            </button>
                            <button class="btn btn--primary product-card__order" 
                                    onclick="openChatWithProduct('${product.title}', '${product.sku}')">
                                <i class="fas fa-shopping-cart"></i>
                                Заказать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    openProductPopup(productId) {
        const product = this.getProductById(productId);
        if (!product) return;

        this.currentProduct = product;
        const popupBody = document.getElementById('productPopupBody');
        
        popupBody.innerHTML = `
            <div class="product-popup__images">
                <div class="product-popup__main-image">
                    ${product.image ? 
                        `<img src="${product.image}" alt="${product.title}">` : 
                        `<div class="product-popup__no-image">
                            <i class="fas fa-camera"></i>
                            <span>Изображение отсутствует</span>
                         </div>`
                    }
                </div>
            </div>
            <div class="product-popup__info">
                <h1 class="product-popup__title">${product.title}</h1>
                <p class="product-popup__sku">Артикул: ${product.sku}</p>
                <p class="product-popup__category">Категория: ${product.category}</p>
                <p class="product-popup__description">${product.description}</p>
                
                <div class="product-popup__price-section">
                    <div class="product-popup__price">${this.formatPrice(product.price)} ₽</div>
                    <button class="btn btn--primary btn--lg" onclick="openChatWithProduct('${product.title}', '${product.sku}')">
                        <i class="fas fa-shopping-cart"></i>
                        Заказать
                    </button>
                </div>

                <div class="product-popup__characteristics">
                    <h3>Технические характеристики</h3>
                    <div class="characteristics-grid">
                        <div class="characteristic-item">
                            <span class="characteristic-label">Диапазон измерений:</span>
                            <span class="characteristic-value">${product.characteristics.диапазон}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Погрешность:</span>
                            <span class="characteristic-value">${product.characteristics.погрешность}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Показатель визирования:</span>
                            <span class="characteristic-value">${product.characteristics.визирование}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Спектральный диапазон:</span>
                            <span class="characteristic-value">${product.characteristics.спектральныйДиапазон}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Принцип действия:</span>
                            <span class="characteristic-value">${product.characteristics.принципДействия}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Измеряемые материалы:</span>
                            <span class="characteristic-value">${product.characteristics.материалы}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Исполнение:</span>
                            <span class="characteristic-value">${product.characteristics.исполнение}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Быстродействие:</span>
                            <span class="characteristic-value">${product.characteristics.быстродействие}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Точность:</span>
                            <span class="characteristic-value">${product.characteristics.точность}</span>
                        </div>
                        <div class="characteristic-item">
                            <span class="characteristic-label">Устройство визирования:</span>
                            <span class="characteristic-value">${product.characteristics.устройствоВизирования}</span>
                        </div>
                        ${product.characteristics.выходнойСигнал ? `
                        <div class="characteristic-item">
                            <span class="characteristic-label">Выходной сигнал:</span>
                            <span class="characteristic-value">${product.characteristics.выходнойСигнал}</span>
                        </div>
                        ` : ''}
                        <div class="characteristic-item">
                            <span class="characteristic-label">Госреестр:</span>
                            <span class="characteristic-value">${product.characteristics.госреестр === 'да' ? 'Внесен' : 'Не внесен'}</span>
                        </div>
                        ${product.characteristics.дляМалыхОбъектов ? `
                        <div class="characteristic-item">
                            <span class="characteristic-label">Для малых объектов:</span>
                            <span class="characteristic-value">${product.characteristics.дляМалыхОбъектов === 'да' ? 'Да' : 'Нет'}</span>
                        </div>
                        ` : ''}
                    </div>
                </div>

                <div class="product-popup__actions">
                    <button class="btn btn--primary" onclick="openChatWithProduct('${product.title}', '${product.sku}')">
                        <i class="fas fa-shopping-cart"></i>
                        Заказать
                    </button>
                    <button class="btn btn--outline" onclick="catalog.closeProductPopup()">
                        <i class="fas fa-times"></i>
                        Закрыть
                    </button>
                </div>
            </div>
        `;

        document.getElementById('productPopup').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeProductPopup() {
        document.getElementById('productPopup').classList.remove('active');
        document.body.style.overflow = '';
        this.currentProduct = null;
    }

    updateResultsCount() {
        const countElement = document.getElementById('resultsCount');
        countElement.textContent = `Найдено товаров: ${this.filteredProducts.length}`;
    }

    formatPrice(price) {
        return new Intl.NumberFormat('ru-RU').format(price);
    }

    hideLoading() {
        const loadingElement = document.getElementById('catalogLoading');
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
    }

    getProductById(id) {
        return this.products.find(product => product.id === id);
    }

    getProductsByCategory(category) {
        return this.products.filter(product => product.category.includes(category));
    }
}

// Глобальные функции
function openChatWithProduct(productName, productSku) {
    const chatForm = document.querySelector('.chat-widget__form');
    const productInput = chatForm.querySelector('input[placeholder="Какие товары"]');
    
    if (productInput) {
        productInput.value = `${productName} (${productSku})`;
    }
    
    // Закрываем попап продукта если открыт
    if (catalog.currentProduct) {
        catalog.closeProductPopup();
    }
    
    openChat();
}

function openChat() {
    const chatWidget = document.querySelector('.chat-widget');
    const popup = chatWidget.querySelector('.chat-widget__popup');
    
    popup.classList.add('active');
    
    setTimeout(() => {
        document.addEventListener('click', function closeChat(e) {
            if (!popup.contains(e.target) && !e.target.closest('.chat-widget__button')) {
                popup.classList.remove('active');
                document.removeEventListener('click', closeChat);
            }
        });
    }, 100);
}

// Инициализация каталога
let catalog;

document.addEventListener('DOMContentLoaded', function() {
    catalog = new CatalogManager();
    
    // Закрытие чата
    document.querySelector('.chat-widget__close').addEventListener('click', function() {
        document.querySelector('.chat-widget__popup').classList.remove('active');
    });
    
    // Отправка формы чата
    document.querySelector('.chat-widget__form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Здесь можно добавить AJAX отправку
        const formData = new FormData(this);
        const productName = formData.get('Какие товары') || 'товар';
        
        alert(`Заказ на ${productName} отправлен! Мы свяжемся с вами в ближайшее время.`);
        this.reset();
        document.querySelector('.chat-widget__popup').classList.remove('active');
    });

    // Предотвращаем закрытие попапа при клике на контент
    document.querySelector('.product-popup__content').addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

// Утилиты
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Экспорт для глобального использования
window.CatalogManager = CatalogManager;
window.openChatWithProduct = openChatWithProduct;
window.openChat = openChat;