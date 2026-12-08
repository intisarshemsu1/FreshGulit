
let lang = localStorage.getItem("freshGulitLanguage") || "en";
let category = "All";
let cart = JSON.parse(localStorage.getItem("freshGulitCart")) || [];

const $ = (id) => document.getElementById(id);

const productList = $("product-list");
const categoryList = $("category-list");
const categoryButtons = document.querySelectorAll(".category");
const products = document.querySelectorAll(".product-card");
const search = $("search");
const suggestions = $("search-suggestions");

function saveCart() {
    localStorage.setItem("freshGulitCart", JSON.stringify(cart));
}

function showProducts() {
    if (!search || products.length === 0) return;

    const value = search.value.toLowerCase().trim();
    let visibleCount = 0;

    products.forEach((product) => {
        const name = product.querySelector("h3");
        const english = (name?.dataset.en || "").toLowerCase();
        const amharic = name?.dataset.am || "";

        const matchesCategory =
            category === "All" ||
            product.dataset.category === category;

        const matchesSearch =
            english.includes(value) || amharic.includes(value);

        product.hidden = !(matchesCategory && matchesSearch);

        if (!product.hidden) visibleCount++;
    });

    const noResults = $("no-results");

    if (noResults) {
        noResults.hidden = visibleCount > 0;
    }
}

function showSuggestions() {
    if (!search || !suggestions) return;

    const value = search.value.toLowerCase().trim();
    suggestions.innerHTML = "";

    if (!value) {
        suggestions.hidden = true;
        return;
    }

    products.forEach((product) => {
        const name = product.querySelector("h3");
        const english = name?.dataset.en || "";
        const amharic = name?.dataset.am || "";

        if (
            english.toLowerCase().includes(value) ||
            amharic.includes(value)
        ) {
            const item = document.createElement("div");
            item.className = "search-suggestion";

            const image = document.createElement("img");
            image.src = product.querySelector("img")?.src || "";
            image.alt = english;

            const text = document.createElement("span");
            text.textContent = lang === "am" ? amharic : english;

            item.append(image, text);

            item.addEventListener("click", () => {
                search.value = english;
                showProducts();
                suggestions.hidden = true;

                const section = $("products");

                if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                }
            });

            suggestions.appendChild(item);
        }
    });

    if (
        "special offer".includes(value) ||
        "offer".includes(value) ||
        "fresh10".includes(value)
    ) {
        const offer = document.createElement("div");
        offer.className = "search-suggestion";
        offer.textContent =
            lang === "am" ? "ልዩ ቅናሽ" : "Special Offer";

        offer.addEventListener("click", () => {
            suggestions.hidden = true;

            const section = $("offers");

            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        });

        suggestions.appendChild(offer);
    }

    suggestions.hidden = suggestions.children.length === 0;
}

function showCart() {
    const cartItems = $("cart-items");

    if (cartItems) {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.textContent =
                lang === "en"
                    ? "Your cart is empty."
                    : "ቅርጫትዎ ባዶ ነው።";
        } else {
            cart.forEach((product, index) => {
                const row = document.createElement("div");
                row.className = "cart-row";

                const name = document.createElement("span");
                name.textContent =
                    lang === "am" ? product.am : product.name;

                const price = document.createElement("span");
                price.textContent = product.price + " ETB";

                const removeButton = document.createElement("button");
                removeButton.textContent = "×";

                removeButton.addEventListener("click", () => {
                    cart.splice(index, 1);
                    saveCart();
                    showCart();
                });

                row.append(name, price, removeButton);
                cartItems.appendChild(row);
            });
        }
    }

    const count = $("count");
    if (count) count.textContent = cart.length;

    const total = cart.reduce(
        (sum, product) => sum + Number(product.price),
        0
    );

    const totalElement = $("total");
    if (totalElement) totalElement.textContent = total;
}

function updateLanguage() {
    document.querySelectorAll("[data-en]").forEach((element) => {
        element.textContent =
            lang === "am"
                ? element.dataset.am || element.dataset.en
                : element.dataset.en;
    });

    if (search) {
        search.placeholder =
            lang === "am"
                ? search.dataset.placeholderAm || "ትኩስ ምርቶችን ይፈልጉ..."
                : search.dataset.placeholderEn || "Search fresh groceries...";
    }

    showProducts();
    showCart();
}

const language = $("language");

if (language) {
    language.value = lang;

    language.addEventListener("change", (event) => {
        lang = event.target.value;
        localStorage.setItem("freshGulitLanguage", lang);
        updateLanguage();
        showSuggestions();
    });
}

if (search) {
    search.addEventListener("input", () => {
        showProducts();
        showSuggestions();
    });
}

if (suggestions) {
    document.addEventListener("click", (event) => {
        if (
            !event.target.closest(".search-box")
        ) {
            suggestions.hidden = true;
        }
    });
}

if (categoryList) {
    categoryList.addEventListener("click", (event) => {
        const button = event.target.closest(".category");
        if (!button) return;

        category = button.dataset.category;

        categoryButtons.forEach((item) => {
            item.classList.toggle("active", item === button);
        });

        showProducts();
    });
}

if (productList) {
    productList.addEventListener("click", (event) => {
        const button = event.target.closest(".add-button");
        if (!button) return;

        cart.push({
            name: button.dataset.name,
            am: button.dataset.amName || button.dataset.name,
            price: Number(button.dataset.price)
        });

        saveCart();
        showCart();
    });
}

const clearCart = $("clear-cart");

if (clearCart) {
    clearCart.addEventListener("click", () => {
        cart = [];
        saveCart();
        showCart();
    });
}

updateLanguage();

const signInForm = document.getElementById("sign-in-form");
const registerForm = document.getElementById("register-form");
const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");

showRegister?.addEventListener("click", function(e) {
    e.preventDefault();
    signInForm.hidden = true;
    registerForm.hidden = false;
});

showLogin?.addEventListener("click", function(e) {
    e.preventDefault();
    registerForm.hidden = true;
    signInForm.hidden = false;
});
