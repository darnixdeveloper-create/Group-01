// FOODLY admin dashboard

document.addEventListener("DOMContentLoaded", function () {
    const adminStats = document.getElementById("adminStats");
    const ordersTable = document.getElementById("ordersTable");
    const resetButton = document.getElementById("resetDemo");

    const orderStatuses = [
        "Order received",
        "Preparing food",
        "Ready for delivery",
        "Delivered"
    ];

    // Read saved orders from this browser.
    function getOrders() {
        return JSON.parse(localStorage.getItem("foodly_orders") || "[]");
    }

    // Display order statistics and the list of orders.
    function showDashboard() {
        const orders = getOrders();

        let totalSales = 0;
        let pendingOrders = 0;

        orders.forEach(function (order) {
            totalSales += order.total;

            if (order.status !== "Delivered") {
                pendingOrders++;
            }
        });

        adminStats.innerHTML = `
            <div class="stat-card">
                <small>Total orders</small>
                <strong>${orders.length}</strong>
            </div>

            <div class="stat-card">
                <small>Demo revenue</small>
                <strong>${foodlyMoney(totalSales)}</strong>
            </div>

            <div class="stat-card">
                <small>Pending orders</small>
                <strong>${pendingOrders}</strong>
            </div>
        `;

        if (orders.length === 0) {
            ordersTable.innerHTML = `
                <tr>
                    <td colspan="5">
                        No orders yet. Place a test order on the customer website.
                    </td>
                </tr>
            `;
            return;
        }

        ordersTable.innerHTML = orders.map(function (order) {
            const statusOptions = orderStatuses.map(function (status) {
                const selected = order.status === status ? "selected" : "";

                return `<option ${selected}>${status}</option>`;
            }).join("");

            return `
                <tr>
                    <td>#${order.id}</td>
                    <td>${order.customer.name}</td>
                    <td>${foodlyMoney(order.total)}</td>
                    <td>${order.status}</td>
                    <td>
                        <select data-status="${order.id}">
                            ${statusOptions}
                        </select>
                    </td>
                </tr>
            `;
        }).join("");

        addStatusEvents();
    }

    // Save a new status when the admin changes the select box.
    function addStatusEvents() {
        ordersTable.querySelectorAll("[data-status]").forEach(function (select) {
            select.addEventListener("change", function () {
                const orders = getOrders();

                const selectedOrder = orders.find(function (order) {
                    return order.id === select.dataset.status;
                });

                if (!selectedOrder) return;

                selectedOrder.status = select.value;

                localStorage.setItem("foodly_orders", JSON.stringify(orders));

                // Update the latest order used by the tracking page.
                const lastOrder = JSON.parse(
                    localStorage.getItem("foodly_last_order") || "null"
                );

                if (lastOrder && lastOrder.id === selectedOrder.id) {
                    lastOrder.status = selectedOrder.status;

                    localStorage.setItem(
                        "foodly_last_order",
                        JSON.stringify(lastOrder)
                    );
                }

                showDashboard();
            });
        });
    }

    // Clear demo orders after the admin confirms.
    resetButton.addEventListener("click", function () {
        const shouldReset = confirm(
            "Clear all FOODLY demo orders from this browser?"
        );

        if (shouldReset) {
            localStorage.removeItem("foodly_orders");
            localStorage.removeItem("foodly_last_order");
            showDashboard();
        }
    });

    showDashboard();
});
