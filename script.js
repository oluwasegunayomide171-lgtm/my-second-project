document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.display = 'none';
    });

    // --- 2. Navbar & Mobile Menu ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- 3. Cart Logic ---
    let cart = JSON.parse(localStorage.getItem('anu_cart')) || [];
    const cartBtn = document.getElementById('cart-btn');
    const closeCart = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');

    // Open/Close Cart
    cartBtn.addEventListener('click', () => cartSidebar.classList.add('active'));
    closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));

    // Add to Cart
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const name = e.target.dataset.name;
            const price = parseInt(e.target.dataset.price);

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCart();
            cartSidebar.classList.add('active');
        });
    });

    function updateCart() {
        localStorage.setItem('anu_cart', JSON.stringify(cart));
        renderCart();
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₦${item.price} x ${item.quantity}</p>
                </div>
                <div class="cart-item-btns">
                    <button onclick="changeQty('${item.id}', -1)">-</button>
                    <button onclick="changeQty('${item.id}', 1)">+</button>
                    <button onclick="removeItem('${item.id}')"><i class="fas fa-trash"></i></button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotal.innerText = `₦${total.toLocaleString()}`;
        cartCount.innerText = count;
    }

    // Window global functions for the dynamic HTML buttons
    window.changeQty = (id, change) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) removeItem(id);
            else updateCart();
        }
    };

    window.removeItem = (id) => {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    };

    // --- 4. Menu Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            menuItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 5. WhatsApp Integration ---
    const whatsappBtn = document.getElementById('whatsapp-btn');
    whatsappBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        let message = "Hello ANU Kitchen, I want to order:%0a";
        let total = 0;
        cart.forEach(item => {
            message += `- ${item.name} (x${item.quantity}) - ₦${item.price * item.quantity}%0a`;
            total += item.price * item.quantity;
        });
        message += `%0a*Total Amount: ₦${total}*`;

        const phone = "2348000000000"; // Replace with real phone number
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    });

    // --- 6. Checkout Modal Logic ---
    const checkoutBtn = document.getElementById('checkout-btn');
    const modal = document.getElementById('checkout-modal');
    const closeModal = document.getElementById('close-modal');
    const deliveryForm = document.getElementById('delivery-form');

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return alert('Cart is empty');
        modal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => modal.style.display = 'none');

    deliveryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Order placed successfully! We will contact you shortly.');
        cart = [];
        updateCart();
        modal.style.display = 'none';
        cartSidebar.classList.remove('active');
    });

    // --- 7. Testimonial Slider ---
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-card');
    
    function showTestimonial() {
        testimonials.forEach((t, i) => {
            t.style.display = i === currentTestimonial ? 'block' : 'none';
        });
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    }
    setInterval(showTestimonial, 3000);
    showTestimonial();

    // --- 8. Scroll Top Button ---
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) scrollTopBtn.style.display = 'block';
        else scrollTopBtn.style.display = 'none';
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Initialize cart on load
    renderCart();
});