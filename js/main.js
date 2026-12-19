// FOODLY main page and menu functions

document.addEventListener("DOMContentLoaded", function () {
    foodlyUpdateCartCount();

    const foodGrid = document.getElementById("foodGrid");
    const searchInput = document.getElementById("foodSearch");
    const categoryButtons = document.querySelectorAll(".category-chip");

    let selectedCategory = "All";

    // Show food that matches the selected category and search word.
    function showFoods() {
        if (!foodGrid) return;

        const searchWord = searchInput ? searchInput.value.toLowerCase() : "";

        const matchingFoods = FOODLY_PRODUCTS.filter(function (food) {
            const matchesCategory =
                selectedCategory === "All" || food.category === selectedCategory;

            const matchesSearch =
                food.name.toLowerCase().includes(searchWord) ||
                food.description.toLowerCase().includes(searchWord);

            return matchesCategory && matchesSearch;
        });

        if (matchingFoods.length === 0) {
            foodGrid.innerHTML =
                '<div class="no-results">No dishes found. Try another search.</div>';
            return;
        }

        foodGrid.innerHTML = matchingFoods.map(function (food) {
            return `
                <article class="food-card">
                    <div class="food-photo">
                        <img src="${food.image}" alt="${food.name}" loading="lazy">
                        <span class="food-tag">${food.tag}</span>
                    </div>

                    <div class="food-info">
                        <h3>${food.name}</h3>
                        <p class="food-desc">${food.description}</p>

                        <div class="food-bottom">
                            <span class="food-price">${foodlyMoney(food.price)}</span>
                            <button
                                class="add-btn"
                                data-add="${food.id}"
                                aria-label="Add ${food.name} to cart"
                            >+</button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        // Add click events to the Add to Cart buttons.
        foodGrid.querySelectorAll("[data-add]").forEach(function (button) {
            button.addEventListener("click", function () {
                const productId = Number(button.dataset.add);
                foodlyAddToCart(productId);
            });
        });
    }

    // Change the selected food category.
    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedCategory = button.dataset.category;

            categoryButtons.forEach(function (item) {
                item.classList.toggle("selected", item === button);
            });

            showFoods();
        });
    });

    // Search food as the customer types.
    if (searchInput) {
        searchInput.addEventListener("input", showFoods);
    }

    showFoods();

    // Open and close the mobile navigation menu.
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }
});
