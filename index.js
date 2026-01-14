document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.add-to-cart');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.stopPropagation();
            const card = this.closest('.product-card');
            const name = card.querySelector('.product-name').textContent;
            const price = card.querySelector('.product-price').textContent;
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const product = {
                name: name,
                price: parseInt(price.replace(/\D/g, '')),
                id: name.toLowerCase().replace(/\s+/g, '')
            };
            
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            
            alert('Товар добавлен!');
        });
    });
});