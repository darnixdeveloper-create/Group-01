// FOODLY checkout and order placement

document.addEventListener("DOMContentLoaded", function () {
    foodlyUpdateCartCount();

    const cart = foodlyGetCart();
    const summary = document.getElementById("checkoutSummary");
    const checkoutForm = document.getElementById("checkoutForm");

    // Calculate subtotal and delivery fee.
    let subtotal = 0;

    cart.forEach(function (cartItem) {
        const food = FOODLY_PRODUCTS.find(function (item) {
            return item.id === cartItem.id;
        });

        if (food) {
            subtotal += food.price * cartItem.qty;
        }
    });

    const deliveryFee = subtotal >= 50000 ? 0 : 3000;
    const total = subtotal + deliveryFee;

    // Show the customer's order summary.
    if (cart.length > 0) {
        let orderItemsHTML = "";

        cart.forEach(function (cartItem) {
            const food = FOODLY_PRODUCTS.find(function (item) {
                return item.id === cartItem.id;
            });

            if (food) {
                orderItemsHTML += `
                    <div class="summary-line">
                        <span>${food.name} × ${cartItem.qty}</span>
                        <b>${foodlyMoney(food.price * cartItem.qty)}</b>
                    </div>
                `;
            }
        });

        summary.innerHTML = `
            <h2>Your order</h2>
            ${orderItemsHTML}

            <div class="summary-line">
                <span>Delivery</span>
                <b>${deliveryFee === 0 ? "FREE" : foodlyMoney(deliveryFee)}</b>
            </div>

            <div class="summary-line total">
                <span>Total</span>
                <b>${foodlyMoney(total)}</b>
            </div>
        `;
    } else {
        summary.innerHTML = `
            <p>Your cart is empty. <a href="menu.html">Browse menu</a></p>
        `;

        checkoutForm.querySelector("button").disabled = true;
    }

    // Save the order when the customer submits the form.
    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (cart.length === 0) return;

        const customerDetails = Object.fromEntries(
            new FormData(checkoutForm).entries()
        );

        const newOrder = {
            id: "FD" + Date.now().toString().slice(-7),
            customer: customerDetails,
            items: cart,
            total: total,
            status: "Order received",
            created: new Date().toISOString()
        };

        const orders = JSON.parse(
            localStorage.getItem("foodly_orders") || "[]"
        );

        orders.unshift(newOrder);

        localStorage.setItem("foodly_orders", JSON.stringify(orders));
        localStorage.setItem("foodly_last_order", JSON.stringify(newOrder));

        foodlySaveCart([]);

        // Open the order tracking page.
        window.location.href = "tracking.html";
    });
});
