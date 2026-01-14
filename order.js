document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('cartItems');
    const form = document.getElementById('orderForm');
    const totalEl = document.getElementById('totalPrice');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    showCart();
    
    function showCart() {
        if (cart.length === 0) {
            container.innerHTML = '<p>Корзина пустая</p>';
            form.style.display = 'none';
            return;
        }
        
        let total = 0;
        let html = '';
        
        cart.forEach((item, i) => {
            if (!item.qty) item.qty = 1;
            total += item.price * item.qty;
            
            html += `
                <div class="cart-item">
                    ${item.name} - ${item.price} ₽
                    <button onclick="cart[${i}].qty--; saveCart()">-</button>
                    <span>${item.qty}</span>
                    <button onclick="cart[${i}].qty++; saveCart()">+</button>
                    <button onclick="cart.splice(${i}, 1); saveCart()">Удалить</button>
                </div>
            `;
        });
        
        container.innerHTML = html;
        totalEl.textContent = total;
        form.style.display = 'block';
        
        window.cart = cart;
        window.saveCart = function() {
            localStorage.setItem('cart', JSON.stringify(cart));
            showCart();
        };
    }
    
    document.getElementById('placeOrderBtn').addEventListener('click', function() {
        const name = document.getElementById('orderName').value;
        const phone = document.getElementById('orderPhone').value;
        const address = document.getElementById('orderAddress').value;
        
        if (name && phone && address) {
            alert('Заказ оформлен!');
            localStorage.removeItem('cart');
            window.location.reload();
        } else {
            alert('Заполните все поля');
        }
    });
});