document.addEventListener('DOMContentLoaded', () => {
            const btnToggle = document.getElementById('show-menu-btn');
            const menuGrid = document.getElementById('pizza-menu');

            if (btnToggle && menuGrid) {
                btnToggle.addEventListener('click', () => {
                    menuGrid.classList.add('show');
                    menuGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            }

            let currentBasketSum = 0;
            const cartDisplayBtn = document.getElementById('cart-btn');
            const itemAddButtons = document.querySelectorAll('.btn-add');

            if (cartDisplayBtn && itemAddButtons.length > 0) {
                itemAddButtons.forEach(buttonElement => {
                    buttonElement.addEventListener('click', () => {
                        const itemPrice = parseFloat(buttonElement.getAttribute('data-price'));
                        currentBasketSum += itemPrice;
                        cartDisplayBtn.textContent = `Корзина: ${currentBasketSum.toFixed(2)} BYN`;
                    });
                });
            }
        });