document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.buy-btn');
    
    if (button) {
        button.addEventListener('click', function() {
            const name = document.querySelector('h1').textContent;
            const priceText = document.querySelector('.product-cost').textContent;
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const product = {
                name: name,
                price: parseInt(priceText.replace(/\D/g, '')),
                id: window.location.pathname.split('/').pop().replace('.html', '')
            };
            
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            
            alert('Товар добавлен!');
        });
    }
});