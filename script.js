// Dados do cardápio
const menuItems = [
    {
        id: 1,
        name: "Iphone 17 Pro Max",
        description: "IPhone 17 Pro Max - 256GB, cor laranja, tela de 6.7 polegadas, câmera tripla de 12MP",
        price: 11999.00 ,
        category: "Iphones",
        image: "iph17.webp"
    },
    {
        id: 2,
        name: "Iphone 16 Pro",
        description: "IPhone 16 Pro - 128GB, cor prata, tela de 6.1 polegadas, câmera dupla de 12MP",
        price: 8999.00,
        category: "Iphones",
        image: "iphone16.jpeg.jpeg"
    },
    {
        id: 3,
        name: "Iphone 17 Pro Max",
        description: "Iphone 17 Pro Max - 512GB, cor preta, tela de 6.7 polegadas, câmera tripla de 12MP",
        price: 13999.00,
        category: "Iphones",
        image: "iphone17blue.webp"
    },
    {
        id: 4,
        name: "Iphone 15 Pro Max",
        description: "Iphone 15 Pro Max - 256GB, cor dourada, tela de 6.7 polegadas, câmera tripla de 12MP",
        price: 5999.00,
        category: "Iphones",
        image: "iphone15.webp"
    },
    {
        id: 5,
        name: "AirPods Pro",
        description: "AirPods Pro com som de alta qualidade, cancelamento de ruído, estojo de carga, compatibilidade com iPhone, iPad e Mac",
        price: 2499.00,
        category: "AirPods",
        image: "podispro.webp"
    },
    {
        id: 6,
        name: "AirPods 3ª Geração",
        description: "AirPods de 3ª geração com design inovador, som de alta qualidade, resistência à água e compatibilidade com iPhone, iPad e Mac",
        price: 1499.00,
        category: "AirPods",
        image: "pods3.jpeg"
    },
    {
        id: 7,
        name: "AirPods 2ª Geração",
        description: "AirPods de 2ª geração com design clássico, som de alta qualidade, compatibilidade com iPhone, iPad e Mac",
        price: 999.00,
        category: "AirPods",
        image: "pods2.webp"
    },
    {
        id: 8,
        name: "Apple Watch Series 11",
        description: "Relógio inteligente com monitoramento de saúde, atividades físicas e conectividade com iPhone",
        price: 3499.00,
        category: "Apple Watchs",
        image: "watc11.webp"
    },
    {
        id: 9,
        name: "Apple Watch SE",
        description: "Apple Watch SE, smartwatch com monitoramento de atividades, saúde e tela Retina com integração ao iPhone.",
        price: 2499.00,
        category: "Apple Watchs",
        image: "watchSE.webp"
    },
    {
        id: 10,
        name: "MacBook Pro",
        description: "MacBook Pro de 14, M5, CPU de 10 núcleos, GPU de 10 núcleos, 16GB RAM, SSD 512GB, Preto Espacial",
        price: 12990.00,
        category: "MacBook",
        image: "macpro.webp"
    }

];

// Estado do carrinho
let cart = [];

// Elementos DOM
const menuGrid = document.getElementById('menuGrid');
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const orderForm = document.getElementById('orderForm');
const filterButtons = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    displayMenuItems('all');
    updateCartDisplay();
});

// Exibir itens do menu
function displayMenuItems(category) {
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <div class="item-image" style="background-image: url('${item.image}')">
                <span class="item-category">${getCategoryName(item.category)}</span>
            </div>
            <div class="item-info">
                <h3>${item.name}</h3>
                <p class="item-description">${item.description}</p>
                <p class="item-price">R$ ${item.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-cart-plus"></i> Adicionar
                </button>
            </div>
        </div>
    `).join('');
}

// Função auxiliar para nome da categoria
function getCategoryName(category) {
    const categories = {
        lanches: 'Lanches',
        bebidas: 'Bebidas',
        doces: 'Doces',
        saladas: 'Saladas'
    };
    return categories[category] || category;
}

// Adicionar ao carrinho
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showToast('Item adicionado ao carrinho!');
}

// Atualizar exibição do carrinho
function updateCartDisplay() {
    // Atualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Atualizar itens no carrinho
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        cartTotal.textContent = 'R$ 0,00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="btn-quantity" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="btn-quantity" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Atualizar total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `R$ ${total.toFixed(2)}`;
}

// Atualizar quantidade
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
        }
    }
}

// Remover do carrinho
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    showToast('Item removido do carrinho');
}

// Limpar carrinho
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
        cart = [];
        updateCartDisplay();
        showToast('Carrinho limpo!');
    }
}

// Mostrar notificação
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Abrir modal do carrinho
cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
});

// Fechar modal do carrinho
closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Fechar modal clicando fora
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Limpar carrinho
clearCartBtn.addEventListener('click', clearCart);

// Abrir modal de finalização
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Carrinho vazio!');
        return;
    }
    
    displayOrderSummary();
    checkoutModal.classList.add('active');
    cartModal.classList.remove('active');
});

// Exibir resumo do pedido
function displayOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    orderSummary.innerHTML = `
        <h4>Resumo do Pedido:</h4>
        ${cart.map(item => `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>R$ ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('')}
        <div class="order-total">
            <span>Total:</span>
            <span>R$ ${total.toFixed(2)}</span>
        </div>
    `;
}

// Fechar modal de finalização
function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
}

// Processar pedido
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        studentName: document.getElementById('studentName').value,
        class: document.getElementById('class').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        observations: document.getElementById('observations').value,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toLocaleString()
    };
    
    // Aqui você pode enviar os dados para um servidor
    console.log('Pedido realizado:', formData);
    
    showToast('Pedido realizado com sucesso!');
    
    // Limpar carrinho e fechar modal
    cart = [];
    updateCartDisplay();
    orderForm.reset();
    closeCheckoutModal();
    
    // Salvar no localStorage (opcional)
    saveOrderToHistory(formData);
});

// Salvar pedido no histórico
function saveOrderToHistory(order) {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Filtros de categoria
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Atualizar botão ativo
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filtrar itens
        const category = button.dataset.category;
        displayMenuItems(category);
    });
});

// Fechar modais com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cartModal.classList.remove('active');
        checkoutModal.classList.remove('active');
    }
});

// Tornar funções globais
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.closeCheckoutModal = closeCheckoutModal;