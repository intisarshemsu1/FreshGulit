let lang = "en";
let category = "All";
let cart = [];

const $ = (id) => document.getElementById(id);

const productList = $("product-list");
const categoryButtons = document.querySelectorAll(".category");
const products = document.querySelectorAll(".product-card");

function showProducts() {
    const search = $("search").value.toLowerCase().trim();
    let visibleCount = 0;

    products.forEach((product) => {
        const name = product.querySelector("h3");
        const englishName = name.dataset.en.toLowerCase();
        const amharicName = name.dataset.am || "";

        const matchesCategory =
            category === "All" ||
            product.dataset.category === category;

        const matchesSearch =
            englishName.includes(search) ||
            amharicName.includes(search);

        product.hidden = !(matchesCategory && matchesSearch);

        if (!product.hidden) {
            visibleCount++;
        }
    });

    $("no-results").hidden = visibleCount > 0;
}

function showCart() {
    const cartItems = $("cart-items");

    if (cart.length === 0) {
        cartItems.textContent =
            lang === "en"
                ? "Your cart is empty."
                : "ቅርጫትዎ ባዶ ነው።";
    } else {
        cartItems.innerHTML = "";

        cart.forEach((product, index) => {
            const row = document.createElement("div");
            row.className = "cart-row";

            const name = document.createElement("span");
            name.textContent =
                lang === "en" ? product.name : product.am;

            const price = document.createElement("span");
            price.textContent = product.price + " ETB";

            const removeButton = document.createElement("button");
            removeButton.textContent = "×";
            removeButton.setAttribute("aria-label", "Remove " + product.name);
            removeButton.addEventListener("click", () => {
                cart.splice(index, 1);
                showCart();
            });

            row.append(name, price, removeButton);
            cartItems.appendChild(row);
        });
    }

    $("count").textContent = cart.length;

    const total = cart.reduce(
        (sum, product) => sum + product.price,
        0
    );

    $("total").textContent = total;
}

function updateLanguage() {
    document.querySelectorAll("[data-en]").forEach((element) => {
        element.textContent = element.dataset[lang];
    });

    $("search").placeholder =
        lang === "en"
            ? $("search").dataset.placeholderEn
            : $("search").dataset.placeholderAm;

    showProducts();
    showCart();
}

$("language").addEventListener("change", (event) => {
    lang = event.target.value;
    updateLanguage();
});

$("search").addEventListener("input", showProducts);

$("category-list").addEventListener("click", (event) => {
    const button = event.target.closest(".category");

    if (!button) return;

    category = button.dataset.category;

    categoryButtons.forEach((item) => {
        item.classList.toggle("active", item === button);
    });

    showProducts();
});

productList.addEventListener("click", (event) => {
    const button = event.target.closest(".add-button");

    if (!button) return;

    cart.push({
        name: button.dataset.name,
        am: button.dataset.amName,
        price: Number(button.dataset.price)
    });

    showCart();
});

$("cart-btn").addEventListener("click", () => {
    $("cart").scrollIntoView({
        behavior: "smooth"
    });
});

$("clear-cart").addEventListener("click", () => {
    cart = [];
    showCart();
});

updateLanguage();
