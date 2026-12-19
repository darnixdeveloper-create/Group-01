// FOODLY order tracking page

document.addEventListener("DOMContentLoaded", function () {
    const trackingContent = document.getElementById("trackingContent");

    const order = JSON.parse(
        localStorage.getItem("foodly_last_order") || "null"
    );

    // Show a message when the customer has not placed an order.
    if (!order) {
        trackingContent.innerHTML = `
            <div class="empty-state">
                <strong>No recent order found.</strong>
                <p>Place a demo order to see its progress here.</p>
                <a class="btn" href="menu.html">Order food →</a>
            </div>
        `;
        return;
    }

    const orderSteps = [
        "Order received",
        "Preparing food",
        "Ready for delivery",
        "Delivered"
    ];

    const currentStep = orderSteps.indexOf(order.status);

    // Create the progress steps shown to the customer.
    let stepsHTML = "";

    orderSteps.forEach(function (step, index) {
        let stepMessage = "Waiting for previous step";

        if (index === currentStep) {
            stepMessage = "Current status";
        } else if (index < currentStep) {
            stepMessage = "Completed";
        }

        const isComplete = index <= currentStep ? "done" : "";
        const stepNumber = index <= currentStep ? "✓" : index + 1;

        stepsHTML += `
            <div class="tracking-step ${isComplete}">
                <span class="step-dot">${stepNumber}</span>

                <div>
                    <strong>${step}</strong>
                    <small>${stepMessage}</small>
                </div>
            </div>
        `;
    });

    trackingContent.innerHTML = `
        <div class="eyebrow">ORDER #${order.id}</div>

        <h2 style="font-family: Outfit; margin: 8px 0">
            Thanks, ${order.customer.name}!
        </h2>

        <p style="color: var(--muted); font-size: 12px">
            Your order has been saved in this browser as a demonstration.
        </p>

        <div class="summary-line total">
            <span>Order total</span>
            <b>${foodlyMoney(order.total)}</b>
        </div>

        ${stepsHTML}

        <p class="form-note">
            For this student demo, order progress is updated by the admin
            dashboard on the same browser.
        </p>

        <a class="btn" href="index.html">Back to home →</a>
    `;
});
