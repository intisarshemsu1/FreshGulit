
let lang = "en", category = "All", cart = [];

const $ = id => document.getElementById(id);
const products = document.querySelectorAll(".product-card");
const categories = document.querySelectorAll(".category");

function showProducts() {
    let search = $("search").value.toLowerCase();
    let extra = JSON.parse(localStorage.getItem("products")) || [];

    products.forEach(p => {
        let n = p.querySelector("h3").dataset;
        p.hidden = !((category === "All" || p.dataset.category === category) &&
            (n.en.toLowerCase().includes(search) || n.am.includes(search)));
    });

    document.querySelectorAll(".admin-product").forEach(p => p.remove());

    extra.forEach(p => {
        let card = document.createElement("article");
        card.className = "product-card admin-product";
        card.dataset.category = p.category;
        card.hidden = !((category === "All" || category === p.category) &&
            p.name.toLowerCase().includes(search));

        let img = (p.image || "img/Avocado.jpeg").replace(/^(\.\.\/)+/, "");

        card.innerHTML = `
            <img src="${img}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="product-bottom">
                    <span class="price">${p.price} ETB</span>
                    <button class="add-button" data-name="${p.name}" data-price="${p.price}">+</button>
                </div>
            </div>`;

        $("product-list").appendChild(card);
    });
}

function showCart() {
    $("cart-items").innerHTML = cart.map(p =>
        `<div class="cart-row">${lang === "en" ? p.name : p.am || p.name}
        <span>${p.price} ETB</span></div>`
    ).join("") || (lang === "en" ? "Your cart is empty." : "ቅርጫትዎ ባዶ ነው።");

    $("count").textContent = cart.length;
    $("total").textContent = cart.reduce((sum, p) => sum + p.price, 0);
}

function update() {
    document.querySelectorAll("[data-en]").forEach(el =>
        el.textContent = el.dataset[lang]
    );

    $("search").placeholder =
        $("search").dataset[lang === "en" ? "placeholderEn" : "placeholderAm"];

    showProducts();
    showCart();
}

$("language").onchange = e => {
    lang = e.target.value;
    update();
};

$("search").oninput = showProducts;

$("categories").onclick = e => {
    if (!e.target.matches(".category")) return;
    category = e.target.dataset.category;
    categories.forEach(b => b.classList.toggle("active", b === e.target));
    showProducts();
};

$("product-list").onclick = e => {
    let b = e.target.closest(".add-button");
    if (!b) return;

    cart.push({
        name: b.dataset.name,
        am: b.dataset.amName,
        price: Number(b.dataset.price)
    });

    showCart();
};

$("cart-btn").onclick = () =>
    $("cart").scrollIntoView({ behavior: "smooth" });

window.addEventListener("storage", showProducts);

update();
