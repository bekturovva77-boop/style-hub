// Мокапы данных
const productsData = [
    { id: 1, name: "Мужская куртка", category: "men", price: 5990, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.5, badge: "Хит" },
    { id: 2, name: "Женское платье", category: "women", price: 4590, image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.8, badge: "Новинка" },
    { id: 3, name: "Детская футболка", category: "kids", price: 1290, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.2, badge: "" },
    { id: 4, name: "Мужские джинсы", category: "men", price: 3890, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.3, badge: "Скидка" },
    { id: 5, name: "Женская блузка", category: "women", price: 2890, image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.6, badge: "" },
    { id: 6, name: "Сумка кожаная", category: "accessories", price: 6990, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.9, badge: "Премиум" },
    { id: 7, name: "Детские кроссовки", category: "kids", price: 3290, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.4, badge: "" },
    { id: 8, name: "Мужская рубашка", category: "men", price: 2490, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.1, badge: "" },
    { id: 9, name: "Женские брюки", category: "women", price: 3590, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.7, badge: "Хит" },
    { id: 10, name: "Шарф шерстяной", category: "accessories", price: 1890, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4.0, badge: "" }
];

// Глобальные переменные
let currentUser = null;
let cart = [];
let favorites = [1, 4]; // ID избранных товаров
let currentProducts = [...productsData];
let sortAscending = true;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Основная функция инициализации
function initializeApp() {
    // Инициализация всех компонентов
    initEventListeners();
    initProducts();
    initFavorites();
    initCart();
    initAnimations();
    initStatsCounter();
    initSmoothScroll();
    
    // Симулируем загрузку данных
    simulateDataLoading();
}

// Инициализация слушателей событий
function initEventListeners() {
    // Мобильное меню
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);
    document.getElementById('mobile-login-btn').addEventListener('click', function(e) {
        e.preventDefault();
        toggleMobileMenu();
        showLoginModal();
    });
    
    // Поиск
    document.getElementById('search-btn').addEventListener('click', toggleSearchPanel);
    document.getElementById('search-close').addEventListener('click', toggleSearchPanel);
    document.getElementById('search-submit').addEventListener('click', performSearch);
    document.getElementById('catalog-search').addEventListener('input', filterProducts);
    
    // Модальные окна
    document.getElementById('user-btn').addEventListener('click', showUserModal);
    document.getElementById('login-close').addEventListener('click', hideLoginModal);
    document.getElementById('profile-close').addEventListener('click', hideProfileModal);
    
    // Корзина
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.getElementById('cart-close').addEventListener('click', toggleCart);
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Авторизация
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', switchAuthTab);
    });
    
    document.getElementById('loginForm').addEventListener('submit', loginUser);
    document.getElementById('registerForm').addEventListener('submit', registerUser);
    document.getElementById('logout-btn').addEventListener('click', logoutUser);
    
    // Фильтры и сортировка
    document.getElementById('category-filter').addEventListener('change', filterProducts);
    document.getElementById('price-filter').addEventListener('change', filterProducts);
    document.getElementById('sort-price').addEventListener('click', sortProductsByPrice);
    
    // Слайдер
    document.querySelector('.slider-prev').addEventListener('click', prevSlide);
    document.querySelector('.slider-next').addEventListener('click', nextSlide);
    
    // Отзывы
    document.getElementById('add-review-btn').addEventListener('click', addReview);
    
    // Загрузка товаров
    document.getElementById('load-more').addEventListener('click', loadMoreProducts);
    
    // Подсказки
    initTooltips();
}

// Инициализация товаров
function initProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    // Показываем скелетоны загрузки
    document.getElementById('skeleton-loader').style.display = 'grid';
    
    // Имитируем задержку загрузки
    setTimeout(() => {
        renderProducts(currentProducts.slice(0, 6));
        document.getElementById('skeleton-loader').style.display = 'none';
    }, 1000);
}

// Рендеринг товаров
function renderProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card fade-in';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <button class="favorite-btn ${favorites.includes(product.id) ? 'active' : ''}" data-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <a href="#" class="product-category">${getCategoryName(product.category)}</a>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price} руб.</div>
                <div class="product-rating">
                    ${renderRating(product.rating)}
                    <span>${product.rating}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">В корзину</button>
                    <button class="quick-view" data-id="${product.id}" title="Быстрый просмотр">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
        
        // Анимация появления
        setTimeout(() => {
            productCard.classList.add('visible');
        }, 100);
    });
    
    // Добавляем обработчики для новых товаров
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', toggleFavorite);
    });
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
    
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', quickView);
    });
}

// Инициализация избранного
function initFavorites() {
    updateFavoritesCount();
    renderFavorites();
}

// Рендеринг избранного
function renderFavorites() {
    const favoritesGrid = document.getElementById('favorites-grid');
    const emptyFavorites = document.getElementById('favorites-empty');
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '';
        emptyFavorites.style.display = 'block';
        return;
    }
    
    emptyFavorites.style.display = 'none';
    favoritesGrid.innerHTML = '';
    
    const favoriteProducts = productsData.filter(product => favorites.includes(product.id));
    
    favoriteProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <button class="favorite-btn active" data-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <a href="#" class="product-category">${getCategoryName(product.category)}</a>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price} руб.</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">В корзину</button>
                    <button class="btn" onclick="removeFromFavorites(${product.id})">Удалить</button>
                </div>
            </div>
        `;
        
        favoritesGrid.appendChild(productCard);
    });
}

// Инициализация корзины
function initCart() {
    // Загружаем корзину из localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    updateCartCount();
    renderCart();
}

// Рендеринг корзины
function renderCart() {
    const cartBody = document.getElementById('cart-body');
    const cartTotalPrice = document.getElementById('cart-total-price');
    
    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
        cartTotalPrice.textContent = '0 руб.';
        return;
    }
    
    cartBody.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const product = productsData.find(p => p.id === item.id);
        if (product) {
            total += product.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${product.name}</div>
                    <div class="cart-item-price">${product.price} руб. × ${item.quantity}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn minus" data-id="${product.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${product.id}">+</button>
                        </div>
                        <button class="remove-item" data-id="${product.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            cartBody.appendChild(cartItem);
        }
    });
    
    cartTotalPrice.textContent = total + ' руб.';
    
    // Добавляем обработчики для элементов корзины
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.dataset.id), -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.dataset.id), 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            removeFromCart(parseInt(this.dataset.id));
        });
    });
}

// Инициализация анимаций
function initAnimations() {
    // Анимация появления при скролле
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(el => observer.observe(el));
}

// Инициализация счетчиков статистики
function initStatsCounter() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Инициализация плавной прокрутки
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Инициализация подсказок
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    const tooltip = document.getElementById('tooltip');
    
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', function(e) {
            const title = this.getAttribute('title');
            if (!title) return;
            
            tooltip.textContent = title;
            tooltip.style.left = e.pageX + 'px';
            tooltip.style.top = (e.pageY + 15) + 'px';
            tooltip.style.opacity = '1';
            
            this.removeAttribute('title');
        });
        
        el.addEventListener('mouseleave', function() {
            tooltip.style.opacity = '0';
        });
    });
}

// Функции управления UI
function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('active');
}

function toggleSearchPanel() {
    document.getElementById('search-panel').classList.toggle('active');
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.add('active');
}

function hideLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
}

function showUserModal() {
    if (currentUser) {
        document.getElementById('profile-modal').classList.add('active');
    } else {
        showLoginModal();
    }
}

function hideProfileModal() {
    document.getElementById('profile-modal').classList.remove('active');
}

function switchAuthTab(e) {
    const tab = e.target;
    const tabName = tab.dataset.tab;
    
    // Убираем активный класс у всех вкладок
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    // Добавляем активный класс выбранной вкладке
    tab.classList.add('active');
    document.getElementById(tabName + '-form').classList.add('active');
}

// Функции работы с товарами
function performSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query) {
        const filteredProducts = productsData.filter(product => 
            product.name.toLowerCase().includes(query) ||
            getCategoryName(product.category).toLowerCase().includes(query)
        );
        
        currentProducts = filteredProducts;
        document.getElementById('products-grid').innerHTML = '';
        renderProducts(filteredProducts);
        
        // Прокручиваем к каталогу
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
    
    toggleSearchPanel();
    searchInput.value = '';
}

function filterProducts() {
    const category = document.getElementById('category-filter').value;
    const price = document.getElementById('price-filter').value;
    const search = document.getElementById('catalog-search').value.toLowerCase();
    
    let filtered = productsData;
    
    // Фильтр по категории
    if (category !== 'all') {
        filtered = filtered.filter(product => product.category === category);
    }
    
    // Фильтр по цене
    if (price !== 'all') {
        if (price === 'low') {
            filtered = filtered.filter(product => product.price < 3000);
        } else if (price === 'medium') {
            filtered = filtered.filter(product => product.price >= 3000 && product.price <= 8000);
        } else if (price === 'high') {
            filtered = filtered.filter(product => product.price > 8000);
        }
    }
    
    // Фильтр по поиску
    if (search) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(search) ||
            getCategoryName(product.category).toLowerCase().includes(search)
        );
    }
    
    currentProducts = filtered;
    document.getElementById('products-grid').innerHTML = '';
    renderProducts(filtered.slice(0, 6));
}

function sortProductsByPrice() {
    sortAscending = !sortAscending;
    
    currentProducts.sort((a, b) => {
        return sortAscending ? a.price - b.price : b.price - a.price;
    });
    
    document.getElementById('products-grid').innerHTML = '';
    renderProducts(currentProducts.slice(0, 6));
    
    // Обновляем текст кнопки
    const sortBtn = document.getElementById('sort-price');
    sortBtn.innerHTML = `Сортировка по цене <i class="fas fa-sort-${sortAscending ? 'up' : 'down'}"></i>`;
}

function loadMoreProducts() {
    const currentCount = document.querySelectorAll('.product-card').length;
    const nextProducts = currentProducts.slice(currentCount, currentCount + 3);
    
    if (nextProducts.length > 0) {
        renderProducts(nextProducts);
    } else {
        document.getElementById('load-more').disabled = true;
        document.getElementById('load-more').textContent = 'Все товары загружены';
    }
}

// Функции работы с избранным
function toggleFavorite(e) {
    const productId = parseInt(e.currentTarget.dataset.id);
    const btn = e.currentTarget;
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        btn.classList.remove('active');
    } else {
        favorites.push(productId);
        btn.classList.add('active');
        
        // Анимация "подпрыгивания"
        btn.style.animation = 'none';
        setTimeout(() => {
            btn.style.animation = 'bounce 0.5s';
        }, 10);
    }
    
    updateFavoritesCount();
    saveToLocalStorage();
}

function removeFromFavorites(productId) {
    favorites = favorites.filter(id => id !== productId);
    updateFavoritesCount();
    renderFavorites();
    saveToLocalStorage();
}

function updateFavoritesCount() {
    const favoritesCount = document.querySelector('.favorites-count');
    favoritesCount.textContent = favorites.length;
}

// Функции работы с корзиной
function addToCart(e) {
    const productId = parseInt(e.currentTarget.dataset.id);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    
    updateCartCount();
    renderCart();
    saveToLocalStorage();
    
    // Анимация пульсации кнопки
    e.currentTarget.style.animation = 'none';
    setTimeout(() => {
        e.currentTarget.style.animation = 'pulse 0.5s';
    }, 10);
}

function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        
        updateCartCount();
        renderCart();
        saveToLocalStorage();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
    saveToLocalStorage();
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    
    if (!currentUser) {
        alert('Для оформления заказа необходимо авторизоваться!');
        showLoginModal();
        return;
    }
    
    alert('Заказ оформлен! Спасибо за покупку!');
    cart = [];
    updateCartCount();
    renderCart();
    toggleCart();
    saveToLocalStorage();
}

// Функции авторизации
function loginUser(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Простая валидация
    if (!email || !password) {
        alert('Заполните все поля!');
        return;
    }
    
    // Имитация авторизации
    currentUser = {
        name: 'Иван Иванов',
        email: email,
        orders: 5
    };
    
    // Обновляем профиль
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-orders').textContent = currentUser.orders;
    
    hideLoginModal();
    alert('Вы успешно авторизовались!');
    saveToLocalStorage();
}

function registerUser(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    
    // Валидация
    if (!name || !email || !password || !confirm) {
        alert('Заполните все поля!');
        return;
    }
    
    if (password !== confirm) {
        alert('Пароли не совпадают!');
        return;
    }
    
    // Имитация регистрации
    currentUser = {
        name: name,
        email: email,
        orders: 0
    };
    
    // Обновляем профиль
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-orders').textContent = currentUser.orders;
    
    // Переключаемся на вкладку входа
    document.querySelector('.auth-tab[data-tab="login"]').click();
    
    // Заполняем поля входа
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = password;
    
    alert('Регистрация успешна! Теперь вы можете войти.');
    saveToLocalStorage();
}

function logoutUser() {
    currentUser = null;
    hideProfileModal();
    alert('Вы вышли из аккаунта');
    saveToLocalStorage();
}

// Функции слайдера
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

function prevSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Автопереключение слайдов
setInterval(nextSlide, 5000);

// Функции отзывов
function addReview() {
    if (!currentUser) {
        alert('Чтобы оставить отзыв, необходимо авторизоваться!');
        showLoginModal();
        return;
    }
    
    const reviewText = prompt('Оставьте ваш отзыв:');
    if (reviewText) {
        alert('Спасибо за ваш отзыв! После модерации он будет опубликован.');
    }
}

// Функция быстрого просмотра
function quickView(e) {
    const productId = parseInt(e.currentTarget.dataset.id);
    const product = productsData.find(p => p.id === productId);
    
    if (product) {
        alert(`Быстрый просмотр: ${product.name}\nЦена: ${product.price} руб.\nРейтинг: ${product.rating}/5`);
    }
}

// Вспомогательные функции
function getCategoryName(category) {
    const categories = {
        'men': 'Мужская одежда',
        'women': 'Женская одежда',
        'kids': 'Детская одежда',
        'accessories': 'Аксессуары'
    };
    
    return categories[category] || category;
}

function renderRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('favorites', JSON.stringify(favorites));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

function simulateDataLoading() {
    // Загружаем сохраненные данные
    const savedFavorites = localStorage.getItem('favorites');
    const savedUser = localStorage.getItem('currentUser');
    
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-email').textContent = currentUser.email;
        document.getElementById('profile-orders').textContent = currentUser.orders;
    }
    
    // Обновляем UI
    updateFavoritesCount();
    updateCartCount();
}
