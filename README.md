# FOODLY – Online Food Ordering System

FOODLY is a student demonstration website built with HTML, CSS and JavaScript.

## How to open the project

1. Extract the ZIP file.
2. Open the `FOODLY` folder in Visual Studio Code.
3. Open `index.html` with Live Server, or open it in a browser.

## Project structure

- `index.html` – homepage
- `menu.html` – food menu and search
- `cart.html` – shopping cart
- `checkout.html` – customer delivery form
- `tracking.html` – order progress
- `admin/dashboard.html` – demo admin dashboard
- `css/style.css` – main website design
- `css/responsive.css` – mobile and smaller-screen design
- `js/products.js` – food list and shared cart helper functions
- `js/main.js` – homepage and menu behaviour
- `js/cart.js` – cart behaviour
- `js/checkout.js` – checkout and order saving
- `js/tracking.js` – order progress display
- `js/admin.js` – demo admin dashboard behaviour

## How the pages work together

The pages use the same CSS files so they share one design. JavaScript files control the features on each page. The shopping cart and demo orders are saved in the browser using `localStorage`.

## Important demo limitations

- Orders are saved only in the current browser and device.
- The admin dashboard has no login protection.
- Payment choices are demonstrations only. No real payment is processed.
- This project does not use a shared online database.
- Do not use this demo to collect or store real customer information.

## Currency

Prices are displayed in Tanzanian shillings (TSh).
