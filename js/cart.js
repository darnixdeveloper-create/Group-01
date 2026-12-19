// FOODLY shopping cart functions

document.addEventListener("DOMContentLoaded", function () {
    foodlyUpdateCartCount();

    const cartItems = document.getElementById("cartItems");
    const cartSummary = document.getElementById("cartSummary");

    // Draw the cart items and calculate the order total.
    function showCart() {
        const cart = foodlyGetCart();

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-state">
                    <strong>Your cart is feeling lonely.</strong>
                    <p>Add something delicious from our menu.</p>
                    <a class="btn" href="menu.html">Explore menu →</a>
                </div>
            `;
            cartSummary.innerHTML = "";
            return;
        }

        cartItems.innerHTML = cart.map(function (cartItem) {
            const food = FOODLY_PRODUCTS.find(function (item) {
                return item.id === cartItem.id;
            });

            if (!food) return "";

            return `
                <div class="cart-row">
                    <img src="${food.image}" alt="${food.name}">

                    <div>
                        <h3>${food.name}</h3>
                        <small>${foodlyMoney(food.price)} each</small>

                        <div class="quantity">
                            <button data-dec="${food.id}">−</button>
                            <b>${cartItem.qty}</b>
                            <button data-inc="${food.id}">+</button>
                        </div>
                    </div>

                    <div>
                        <strong>${foodlyMoney(food.price * cartItem.qty)}</strong>
                        <br>
                        <button class="remove-btn" data-remove="${food.id}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");

        const subtotal = getSubtotal(cart);
        const deliveryFee = subtotal >= 50000 ? 0 : 3000;
        const total = subtotal + deliveryFee;

        cartSummary.innerHTML = `
            <h2>Order summary</h2>

            <div class="summary-line">
                <span>Subtotal</span>
                <b>${foodlyMoney(subtotal)}</b>
            </div>

            <div class="summary-line">
                <span>Delivery fee</span>
                <b>${deliveryFee === 0 ? "FREE" : foodlyMoney(deliveryFee)}</b>
            </div>

            <div class="summary-line total">
                <span>Total</span>
                <b>${foodlyMoney(total)}</b>
            </div>

            <p class="form-note">
                Free delivery for orders of TSh 50,000 or more.
            </p>

            <a class="btn" href="checkout.html">Continue to checkout →</a>
        `;

        addCartButtonEvents();
    }

    // Calculate the price of all food items in the cart.
    function getSubtotal(cart) {
        let subtotal = 0;

        cart.forEach(function (cartItem) {
            const food = FOODLY_PRODUCTS.find(function (item) {
                return item.id === cartItem.id;
            });

            if (food) {
                subtotal += food.price * cartItem.qty;
            }
        });

        return subtotal;
    }

    // Add events to increase, decrease, and remove cart items.
    function addCartButtonEvents() {
        cartItems.querySelectorAll("[data-inc]").forEach(function (button) {
            button.addEventListener("click", function () {
                changeQuantity(Number(button.dataset.inc), 1);
            });
        });

        cartItems.querySelectorAll("[data-dec]").forEach(function (button) {
            button.addEventListener("click", function () {
                changeQuantity(Number(button.dataset.dec), -1);
            });
        });

        cartItems.querySelectorAll("[data-remove]").forEach(function (button) {
            button.addEventListener("click", function () {
                const foodId = Number(button.dataset.remove);
                const updatedCart = foodlyGetCart().filter(function (item) {
                    return item.id !== foodId;
                });

                foodlySaveCart(updatedCart);
                showCart();
            });
        });
    }

    // Change the quantity of one food item.
    function changeQuantity(foodId, amount) {
        const cart = foodlyGetCart();

        const cartItem = cart.find(function (item) {
            return item.id === foodId;
        });

        if (cartItem) {
            cartItem.qty += amount;
        }

        const updatedCart = cart.filter(function (item) {
            return item.qty > 0;
        });

        foodlySaveCart(updatedCart);
        showCart();
    }

    showCart();
});
