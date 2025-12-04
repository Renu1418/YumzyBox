document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const totalPriceElement = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    //  get cart from local storage
    function getCart() {
        const cart = localStorage.getItem('yumzyboxCart');
        return cart ? JSON.parse(cart) : [];
    }

    // 2. save cart to localstorage
    function saveCart(cart) {
        localStorage.setItem('yumzyboxCart', JSON.stringify(cart));
        updateCartCount(cart); 
    }

    //  item quantity functionality on cart Button
    function updateCartCount(cart) {
        const cartButton = document.getElementById('cart');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartButton) {
            cartButton.innerHTML = totalItems > 0 ? `🛒 <span style="font-size: 0.9em;">${totalItems}</span>` : `🛒`;
        }
    }

    //  function to remove item from cart
    function removeItem(itemId) {
        let cart = getCart();
        const updatedCart = cart.filter(item => item.id !== parseInt(itemId));
        saveCart(updatedCart);
        renderCart(); 
    }

    // 5. change quantity
    function updateQuantity(itemId, change) {
        let cart = getCart();
        const item = cart.find(i => i.id === parseInt(itemId));

        if (item) {
            item.quantity += change;
            
            // Quantity should more than 1
            if (item.quantity <= 0) {
                // remove item if quantity is 0
                removeItem(itemId);
                return; 
            }
        }
        saveCart(cart);
        renderCart(); 
    }

    // to Render cart item
    function renderCart() {
        const cart = getCart();
        cartContainer.innerHTML = ''; 
        let total = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p style="text-align: center; padding: 50px; color: #666;">Your cart is empty. Please add items from the <a href="menu.html" style="color: #ff5722; text-decoration: none;">Menu</a>.</p>';
            checkoutBtn.style.display = 'none';
        } else {
            checkoutBtn.style.display = 'block';

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.setAttribute('data-id', item.id);
                
                //  Cart HTML structure
                itemElement.innerHTML = `
                    <div class="item-info" style="display: flex; align-items: center; width: 40%;">
                         <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; margin-right: 15px;">
                        <div>
                            <strong>${item.name}</strong> 
                            <span style="display: block; color: #666; font-size: 0.9em;">₹${item.price}</span>
                        </div>
                    </div>

                    <div class="quantity-controls" style="display: flex; align-items: center; width: 30%; justify-content: center;">
                        <button class="qty-btn" data-id="${item.id}" data-change="-1" style="background: #eee; border: 1px solid #ddd; padding: 5px 10px; cursor: pointer; border-radius: 4px;">-</button>
                        <span class="item-quantity" style="margin: 0 10px;">${item.quantity}</span>
                        <button class="qty-btn" data-id="${item.id}" data-change="1" style="background: #eee; border: 1px solid #ddd; padding: 5px 10px; cursor: pointer; border-radius: 4px;">+</button>
                    </div>

                    <span class="item-total" style="width: 15%;">₹${itemTotal.toFixed(2)}</span>
                    
                    <button class="remove-btn" data-id="${item.id}" style="background: none; border: none; color: red; font-size: 1.2em; cursor: pointer;">&times;</button>
                `;
                
                cartContainer.appendChild(itemElement);
            });

            //  Event Listener on Quantity  and Remove Button
            document.querySelectorAll('.qty-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    const change = parseInt(e.target.getAttribute('data-change'));
                    updateQuantity(id, change);
                });
            });

            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    removeItem(id);
                });
            });
        }

        // Update  total price display
        totalPriceElement.textContent = `₹${total.toFixed(2)}`;
        updateCartCount(cart); 
    }


    // Initial render when  cart page loads
    renderCart();

    // Checkout button logic
    checkoutBtn.addEventListener('click', () => {
        if (getCart().length > 0) {
            alert('Proceeding to Order page! (Next step: Implement Order.html form)');
        }
    });
});